import { PDFParse } from 'pdf-parse';
import {
  SubeMovementType,
  SubeParsedLine,
  SubePdfResult,
  PairedRocaEntry,
  RocaPairingResult,
} from './SubeTypes';

const AMOUNT_RE = /^\$\s?(.+)$/;
const DATE_RE = /^(\d{2})\/(\d{2})\/(\d{4})\s(\d{2}):(\d{2})$/;
const CARD_RE = /tarjeta SUBE N[°]\s+(\d+)/i;

export class SubeParser {
  static async extractFromPdf(buffer: Uint8Array): Promise<string> {
    const pdf = new PDFParse(buffer);
    const result = await pdf.getText();
    return result.text;
  }

  static parseAmount(raw: string): number {
    const match = raw.match(AMOUNT_RE);
    if (!match) return 0;
    const numStr = match[1].replace(/\./g, '').replace(',', '.');
    return parseFloat(numStr);
  }

  static parseDate(raw: string): Date | null {
    const trimmed = raw.trim();
    const match = trimmed.match(DATE_RE);
    if (!match) return null;
    const [, day, month, year, hour, minute] = match;
    return new Date(
      parseInt(year),
      parseInt(month) - 1,
      parseInt(day),
      parseInt(hour),
      parseInt(minute),
    );
  }

  static normalize(str: string): string {
    return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  static classifyMovement(rawTipo: string, medio: string): SubeMovementType {
    const t = SubeParser.normalize(rawTipo);
    const m = SubeParser.normalize(medio);

    if (t.startsWith('carga')) return 'CARGA_VIRTUAL';
    if (t.includes('ingreso sin salida')) return 'INGRESO_SIN_SALIDA';

    if (m.includes('ffcc roca')) {
      if (t.includes('devolucion')) {
        if (t.includes('red sube')) return 'DEVOLUCION_RED_SUBE';
        return 'DEVOLUCION_SALIDA';
      }
      if (t.includes('ingreso')) {
        if (t.includes('red sube')) return 'INGRESO_RED_SUBE';
        return 'INGRESO';
      }
    }

    return 'USO';
  }

  static extractCardNumber(text: string): string | null {
    const match = text.match(CARD_RE);
    return match ? match[1] : null;
  }

  static parsePdfText(text: string): SubePdfResult {
    const cardNumber = SubeParser.extractCardNumber(text) || '';
    const cardLast4 = cardNumber.slice(-4);

    const rawLines = text.split('\n').map(l => l.trim()).filter(l => l.length > 0);

    const parsed: SubeParsedLine[] = [];

    for (const line of rawLines) {
      if (line.startsWith('VALOR') || line.startsWith('Movimientos') || line.startsWith('Página') || line.startsWith('--')) continue;

      const cols = line.split('\t').map(c => c.trim()).filter(c => c.length > 0);
      if (cols.length < 2) continue;

      const firstCol = cols[0];
      const lastCol = cols[cols.length - 1];

      if (AMOUNT_RE.test(firstCol)) {
        const amount = SubeParser.parseAmount(firstCol);
        const fecha = SubeParser.parseDate(lastCol) || new Date(0);

        let detail = '';
        let medio = '';
        let rawTipo = '';

        if (cols.length === 5) {
          detail = cols[1];
          medio = cols[2];
          rawTipo = cols[3];
        } else if (cols.length === 4) {
          medio = cols[1];
          rawTipo = cols[2];
        } else if (cols.length === 3) {
          rawTipo = cols[1];
        }

        parsed.push({
          amount,
          detail,
          medio,
          tipo: SubeParser.classifyMovement(rawTipo, medio),
          rawTipo,
          fecha,
        });
      } else {
        const fecha = SubeParser.parseDate(lastCol) || new Date(0);
        const rawTipo = cols.slice(0, -1).join(' ');

        parsed.push({
          amount: null,
          detail: '',
          medio: '',
          tipo: SubeParser.classifyMovement(rawTipo, ''),
          rawTipo,
          fecha,
        });
      }
    }

    return { cardNumber, cardLast4, lines: parsed };
  }

  static getTagsFromLine(line: SubeParsedLine, cardLast4: string): string[] {
    const tags = [cardLast4];
    const medio = SubeParser.normalize(line.medio);

    if (medio.includes('ffcc roca')) {
      tags.push('Tren', 'Roca');
    } else if (medio.includes('linea ')) {
      tags.push('Colectivo');
      const rest = line.medio.replace(/LINEA\s+/i, '').replace(/\s+RAMAL\s+/i, '');
      if (rest) tags.push(rest);
    }

    return tags;
  }

  static pairRocaEntries(lines: SubeParsedLine[]): RocaPairingResult {
    const paired: PairedRocaEntry[] = [];
    const standalone: SubeParsedLine[] = [];
    const cargaVirtual: SubeParsedLine[] = [];
    const skipped: SubeParsedLine[] = [];

    for (const line of lines) {
      if (line.tipo === 'CARGA_VIRTUAL') {
        cargaVirtual.push(line);
      } else if (line.tipo === 'INGRESO_SIN_SALIDA') {
        skipped.push(line);
      } else if (line.medio === 'FFCC ROCA') {
        standalone.push(line);
      } else {
        standalone.push(line);
      }
    }

    const isRedSube = (t: SubeMovementType) =>
      t === 'INGRESO_RED_SUBE' || t === 'DEVOLUCION_RED_SUBE';
    const isIngreso = (t: SubeMovementType) =>
      t === 'INGRESO' || t === 'INGRESO_RED_SUBE';
    const isDevolucion = (t: SubeMovementType) =>
      t === 'DEVOLUCION_SALIDA' || t === 'DEVOLUCION_RED_SUBE';

    const rocaLines = standalone.filter(l => l.medio === 'FFCC ROCA');
    const nonRocaLines = standalone.filter(l => l.medio !== 'FFCC ROCA');
    standalone.length = 0;

    const dayGroups = new Map<string, { red: SubeParsedLine[]; regular: SubeParsedLine[] }>();

    for (const line of rocaLines) {
      const dayKey = line.fecha.toISOString().slice(0, 10);
      if (!dayGroups.has(dayKey)) dayGroups.set(dayKey, { red: [], regular: [] });
      const group = dayGroups.get(dayKey)!;
      if (isRedSube(line.tipo)) group.red.push(line);
      else group.regular.push(line);
    }

    for (const [, group] of dayGroups) {
      for (const items of [group.red, group.regular]) {
        const sorted = [...items].sort((a, b) => a.fecha.getTime() - b.fecha.getTime());
        const ingresos = sorted.filter(l => isIngreso(l.tipo));
        const devoluciones = sorted.filter(l => isDevolucion(l.tipo));

        let devIdx = 0;
        for (const ingreso of ingresos) {
          if (!ingreso.amount) { standalone.push(ingreso); continue; }
          const dev = devIdx < devoluciones.length ? devoluciones[devIdx++] : undefined;
          if (dev && dev.amount) {
            const netAmount = ingreso.amount + dev.amount;
            const subeType = isRedSube(ingreso.tipo) ? 'RED SUBE 1' : '';
            paired.push({
              ingreso,
              devolucion: dev,
              netAmount,
              description: `FFCC ROCA${subeType ? ' ' + subeType : ''}`,
            });
          } else {
            standalone.push(ingreso);
          }
        }
        for (let i = devIdx; i < devoluciones.length; i++) {
          standalone.push(devoluciones[i]);
        }
      }
    }

    standalone.push(...nonRocaLines);

    return { paired, standalone, cargaVirtual, skipped };
  }
}
