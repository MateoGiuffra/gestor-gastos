import crypto from 'crypto';
import { SubeParser } from '../domain/SubeParser';
import { SubeCreateResult } from '../domain/SubeTypes';
import { TransactionRepository } from '../domain/TransactionRepository';
import { TransactionService } from './TransactionService';
import { AppException } from '../domain/exceptions/AppException';
import { HTTP_STATUS, ERROR_CODES } from '../constants/errorCodes';

const TRANSPORTE_CATEGORY_ID = '00000001-0000-4000-8000-00000000000a';

export class SubeService {
  constructor(
    private transactionService: TransactionService,
    private transactionRepo: TransactionRepository,
  ) {}

  async processPdf(params: {
    pdfBuffer: Buffer;
    fileName: string;
    userId: string;
    accountId: string;
  }): Promise<SubeCreateResult> {
    const { pdfBuffer, fileName, userId, accountId } = params;

    const pdfHash = crypto.createHash('md5').update(fileName).digest('hex');

    const existing = await this.transactionRepo.findByMetadata(userId, 'sube_pdf_hash', pdfHash);
    if (existing.length > 0) {
      throw new AppException(
        'Este PDF ya fue procesado anteriormente',
        HTTP_STATUS.CONFLICT,
        ERROR_CODES.SUBE_DUPLICATE,
      );
    }

    const text = await SubeParser.extractFromPdf(new Uint8Array(pdfBuffer));
    const pdfData = SubeParser.parsePdfText(text);
    const pairing = SubeParser.pairRocaEntries(pdfData.lines);

    const warnings: string[] = [];
    for (const s of pairing.skipped) {
      warnings.push(
        `"${s.rawTipo}" sin monto el ${s.fecha.toLocaleDateString('es-AR')} a las ${s.fecha.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}`,
      );
    }

    const created: SubeCreateResult['transactions'] = [];

    for (const pair of pairing.paired) {
      const tx = await this.transactionService.createTransaction(userId, {
        amount: Math.abs(pair.netAmount),
        type: 'EXPENSE',
        categoryId: TRANSPORTE_CATEGORY_ID,
        accountId,
        date: pair.ingreso.fecha.toISOString(),
        description: pair.description,
        metadata: {
          sube_pdf_hash: pdfHash,
          sube_card: pdfData.cardLast4,
          sube_type: 'paired_roca',
        },
        tags: SubeParser.getTagsFromLine(pair.ingreso, pdfData.cardLast4),
      });
      created.push({
        id: tx.id,
        amount: Math.abs(pair.netAmount),
        date: tx.date,
        description: pair.description,
      });
    }

    for (const line of pairing.standalone) {
      if (!line.amount || line.amount >= 0) continue;

      const description = line.detail
        ? `${line.medio} / ${line.detail}`
        : line.medio;

      const tx = await this.transactionService.createTransaction(userId, {
        amount: Math.abs(line.amount),
        type: 'EXPENSE',
        categoryId: TRANSPORTE_CATEGORY_ID,
        accountId,
        date: line.fecha.toISOString(),
        description,
        metadata: {
          sube_pdf_hash: pdfHash,
          sube_card: pdfData.cardLast4,
          sube_type: 'uso',
        },
        tags: SubeParser.getTagsFromLine(line, pdfData.cardLast4),
      });
      created.push({
        id: tx.id,
        amount: Math.abs(line.amount),
        date: tx.date,
        description,
      });
    }

    for (const carga of pairing.cargaVirtual) {
      if (!carga.amount) continue;

      const tx = await this.transactionService.createTransaction(userId, {
        amount: Math.abs(carga.amount),
        type: 'EXPENSE',
        categoryId: TRANSPORTE_CATEGORY_ID,
        accountId,
        date: carga.fecha.toISOString(),
        description: 'Carga virtual SUBE',
        metadata: {
          sube_pdf_hash: pdfHash,
          sube_card: pdfData.cardLast4,
          sube_type: 'carga',
        },
        tags: [...SubeParser.getTagsFromLine(carga, pdfData.cardLast4), 'CARGA'],
      });
      created.push({
        id: tx.id,
        amount: Math.abs(carga.amount),
        date: tx.date,
        description: 'Carga virtual SUBE',
      });
    }

    return {
      created: created.length,
      skipped: pairing.skipped.length,
      warnings,
      transactions: created,
    };
  }

  async deleteByPdfHash(userId: string, pdfHash: string): Promise<number> {
    const count = await this.transactionRepo.deleteByMetadata(userId, 'sube_pdf_hash', pdfHash);
    if (count > 0) {
      console.log(`   Eliminadas ${count} transacciones SUBE con hash ${pdfHash.slice(0, 8)}...`);
    }
    return count;
  }
}
