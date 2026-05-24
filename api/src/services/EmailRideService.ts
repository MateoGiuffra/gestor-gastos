import { ImapFlow } from 'imapflow';
import { simpleParser } from 'mailparser';
import { logger } from '../lib/logger';

const SENDERS = {
  DIDI: 'didi@ar.didiglobal.com',
  UBER: 'noreply@uber.com',
};

export interface RideEmail {
  id: string;
  sender: 'DiDi' | 'Uber';
  subject: string;
  date: string;
  amount: number;
  description: string;
}

const config = () => ({
  host: process.env.IMAP_HOST || 'imap.gmail.com',
  port: Number(process.env.IMAP_PORT) || 993,
  user: process.env.IMAP_USER || '',
  password: process.env.IMAP_PASSWORD || '',
});

function hash(s: string): string {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) - h) + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h).toString(36);
}

function extractAmount(text: string, pattern: RegExp): number | null {
  const m = text.match(pattern);
  if (!m) return null;
  return parseFloat(m[1].replace(/,/g, ''));
}

function stripHtml(html: string): string {
  return html
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseDiDi(html: string, subject: string, emailDate: Date): RideEmail | null {
  const amount = extractAmount(html, /Total[\s\S]{0,200}?\$([0-9,]+\.\d{2})/);
  if (!amount) return null;

  const text = stripHtml(html);
  const dateMatch = text.match(/(?:[a-z]{3},\s*)?(\d{1,2}\s+[a-z]+\s+\d{4})/i);
  const date = dateMatch ? parseDateText(dateMatch[1]) : emailDate.toISOString();

  return {
    id: hash(`didi-${emailDate.toISOString()}-${amount}`),
    sender: 'DiDi',
    subject,
    date: typeof date === 'string' ? date : date.toISOString(),
    amount,
    description: subject || 'Viaje DiDi',
  };
}

function parseUber(html: string, subject: string, emailDate: Date): RideEmail | null {
  const amount = extractAmount(html, /Total[\s\S]{0,200}?ARS(?:\s|&nbsp;)*([0-9,]+\.\d{2})/);
  if (!amount) return null;

  const text = stripHtml(html);
  const dateMatch = text.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  const date = dateMatch
    ? new Date(`${dateMatch[3]}-${dateMatch[2]}-${dateMatch[1]}`).toISOString()
    : emailDate.toISOString();

  return {
    id: hash(`uber-${emailDate.toISOString()}-${amount}`),
    sender: 'Uber',
    subject,
    date,
    amount,
    description: subject || 'Viaje Uber',
  };
}

function parseDateText(dateStr: string): Date {
  const meses: Record<string, number> = {
    ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5,
    jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11,
  };
  const parts = dateStr.trim().split(/\s+/);
  if (parts.length !== 3) return new Date();
  const day = parseInt(parts[0], 10);
  const month = meses[parts[1].toLowerCase().slice(0, 3)] ?? 0;
  const year = parseInt(parts[2], 10);
  return new Date(year, month, day);
}

export class EmailRideService {
  async fetchRides(options?: { limit?: number; from?: Date; to?: Date }): Promise<RideEmail[]> {
    const limit = options?.limit ?? 10;
    const from = options?.from;
    const to = options?.to;
    const { host, port, user, password } = config();

    logger.info({ host, port, user, limit, from, to }, 'fetchRides started');

    if (!user || !password) {
      logger.error('IMAP credentials missing');
      throw new Error('IMAP_USER and IMAP_PASSWORD must be configured');
    }

    const client = new ImapFlow({
      host,
      port,
      secure: true,
      auth: { user, pass: password },
      logger: false,
    });

    let lock: { release: () => void } | null = null;

    try {
      logger.debug('Connecting to IMAP server...');
      await client.connect();

      lock = await client.getMailboxLock('INBOX');
      logger.debug('INBOX locked');

      // -- Pass 1: server-side search by FROM + SUBJECT (IMAP SEARCH) ---
      const uidToSender = new Map<number, string>();

      const searchArgs = (from?: Date, to?: Date) => {
        const args: Record<string, unknown> = {};
        if (from) args.since = from;
        if (to) args.before = to;
        return args;
      };

      const didiUids = await client.search({
        from: SENDERS.DIDI,
        or: [{ subject: 'viaje' }, { subject: 'express' }],
        ...searchArgs(from, to),
      });
      if (didiUids !== false) {
        for (const uid of didiUids) uidToSender.set(uid, 'DiDi');
      }

      const uberUids = await client.search({
        from: SENDERS.UBER,
        or: [{ subject: 'viaje' }, { subject: 'uber' }],
        ...searchArgs(from, to),
      });
      if (uberUids !== false) {
        for (const uid of uberUids) uidToSender.set(uid, 'Uber');
      }

      logger.info({ candidates: uidToSender.size }, `Total potential receipt emails found`);

      if (uidToSender.size === 0) {
        logger.warn('No receipt-like emails found with current filters');
        return [];
      }

      const sortedUids = [...uidToSender.keys()].sort((a, b) => a - b);
      const batch = sortedUids.slice(-limit * 5);

      const results: RideEmail[] = [];

      for (const uid of batch) {
        const label = uidToSender.get(uid)!;

        try {
          const msg = await client.fetchOne(uid, { source: true });
          if (!msg) {
            logger.warn({ uid, sender: label }, 'Message not found');
            continue;
          }
          if (!msg.source) {
            logger.warn({ uid, sender: label }, 'No source for email');
            continue;
          }

          const parsed = await simpleParser(msg.source);
          const html = parsed.html as string | undefined;
          const subject = parsed.subject || '';
          const emailDate = parsed.date || new Date();

          logger.debug({ uid, sender: label, subject, date: emailDate.toISOString() }, `Parsing email`);

          if (!html) {
            logger.debug({ uid, sender: label, subject }, 'No HTML body — skip');
            continue;
          }

          const ride = label === 'DiDi'
            ? parseDiDi(html, subject, emailDate)
            : parseUber(html, subject, emailDate);

          if (ride) {
            logger.debug({ ride }, `Parsed OK`);
            results.push(ride);
          } else {
            logger.debug({ uid, sender: label, subject }, 'Amount not found — skip');
          }
        } catch (err) {
          logger.error({ err, uid, sender: label }, 'Error processing email');
        }
      }

      results.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

      logger.info({ total: results.length, returned: Math.min(results.length, limit) }, 'fetchRides completed');
      return results.slice(0, limit);
    } catch (err) {
      logger.error({ err }, 'IMAP operation failed');
      throw err;
    } finally {
      if (lock) {
        try { lock.release(); } catch { /* ignore */ }
      }
      try { await client.logout(); } catch { /* ignore */ }
    }
  }
}
