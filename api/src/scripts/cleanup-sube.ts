import { SubeService } from '../services/SubeService';
import { TransactionService } from '../services/TransactionService';
import { PrismaTransactionRepository } from '../infra/repositories/PrismaTransactionRepository';
import { prisma } from '../infra/prisma';

async function main() {
  const args = process.argv.slice(2);
  const hashFlag = args.find(a => a.startsWith('--hash='));
  const allFlag = args.find(a => a === '--all');
  const userFlag = args.find(a => a.startsWith('--user='));

  if (!allFlag && !hashFlag) {
    console.error('Usage: tsx src/scripts/cleanup-sube.ts --hash=<pdfHash> | --all [--user=<userId>]');
    console.error('  --hash=<hash>  Delete SUBE transactions with a specific PDF hash');
    console.error('  --all          Delete ALL SUBE transactions for the user');
    console.error('  --user=<id>    User ID (defaults to first user in DB)');
    process.exit(1);
  }

  const userId = userFlag?.split('=')[1] || await getFirstUserId();
  if (!userId) {
    console.error('No user found. Create a user first or provide --user=<userId>');
    process.exit(1);
  }

  const transactionRepo = new PrismaTransactionRepository();
  const transactionService = new TransactionService(transactionRepo);
  const subeService = new SubeService(transactionService, transactionRepo);

  if (hashFlag) {
    const pdfHash = hashFlag.split('=')[1];
    console.log(`\nBuscando transacciones SUBE con hash ${pdfHash.slice(0, 8)}...`);
    const count = await subeService.deleteByPdfHash(userId, pdfHash);
    console.log(`\n✅ Eliminadas ${count} transacciones`);
  } else {
    const rawRows: { hash: string }[] = await prisma.$queryRaw`
      SELECT DISTINCT metadata->>'sube_pdf_hash' AS hash
      FROM transactions t
      JOIN financial_accounts fa ON fa.id = t.account_id
      WHERE fa.user_id = ${userId}
        AND metadata->>'sube_pdf_hash' IS NOT NULL
    `;

    if (rawRows.length === 0) {
      console.log('\nNo hay transacciones SUBE para eliminar.');
      await prisma.$disconnect();
      return;
    }

    console.log(`\nHashes encontrados: ${rawRows.length}`);
    let total = 0;
    for (const { hash } of rawRows) {
      total += await subeService.deleteByPdfHash(userId, hash);
    }
    console.log(`\n✅ Eliminadas ${total} transacciones SUBE en total`);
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
