import * as fs from 'fs';
import { SubeParser } from '../domain/SubeParser';
import { SubeService } from '../services/SubeService';
import { TransactionService } from '../services/TransactionService';
import { PrismaTransactionRepository } from '../infra/repositories/PrismaTransactionRepository';
import { prisma } from '../infra/prisma';

async function main() {
  const args = process.argv.slice(2);
  const pdfPath = args.find(a => !a.startsWith('--'));
  const accountFlag = args.find(a => a.startsWith('--account='));
  const userFlag = args.find(a => a.startsWith('--user='));

  if (!pdfPath || !accountFlag) {
    console.error('Usage: tsx src/scripts/process-sube-pdf.ts <pdf-path> --account=<accountId> [--user=<userId>]');
    console.error('  If --user is omitted, uses the first user found in DB');
    process.exit(1);
  }

  const accountId = accountFlag.split('=')[1];
  const userId = userFlag?.split('=')[1] || await getFirstUserId();

  if (!userId) {
    console.error('No user found. Create a user first or provide --user=<userId>');
    process.exit(1);
  }

  const pdfBuffer = fs.readFileSync(pdfPath);
  const fileName = pdfPath.split(/[/\\]/).pop() || 'unknown.pdf';

  const transactionRepo = new PrismaTransactionRepository();
  const transactionService = new TransactionService(transactionRepo);
  const subeService = new SubeService(transactionService, transactionRepo);

  const result = await subeService.processPdf({
    pdfBuffer,
    fileName,
    userId,
    accountId,
  });

  console.log(`\n✅ PDF procesado: ${fileName}`);
  console.log(`   Tarjeta: ${(await SubeParser.extractFromPdf(new Uint8Array(pdfBuffer))).substring(0, 100)}`);
  console.log(`   Gastos creados: ${result.created}`);
  console.log(`   Ignorados: ${result.skipped}`);

  for (const w of result.warnings) {
    console.log(`   ⚠️  ${w}`);
  }

  console.log(`\nTransacciones creadas:`);
  for (const tx of result.transactions) {
    console.log(`   - \$${tx.amount.toFixed(2)} | ${tx.description} | ${new Date(tx.date).toLocaleDateString('es-AR')}`);
  }

  await prisma.$disconnect();
}

async function getFirstUserId(): Promise<string | null> {
  const user = await prisma.user.findFirst({ select: { id: true } });
  return user?.id || null;
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
