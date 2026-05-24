import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const defaultCategories = [
  // EXPENSE
  { id: '00000001-0000-4000-8000-000000000001', name: 'Salud', type: 'EXPENSE', icon: 'Heart', color: '#ef4444' },
  { id: '00000001-0000-4000-8000-000000000002', name: 'Ocio', type: 'EXPENSE', icon: 'Gamepad2', color: '#f59e0b' },
  { id: '00000001-0000-4000-8000-000000000003', name: 'Casa', type: 'EXPENSE', icon: 'Home', color: '#3b82f6' },
  { id: '00000001-0000-4000-8000-000000000004', name: 'Café', type: 'EXPENSE', icon: 'Coffee', color: '#92400e' },
  { id: '00000001-0000-4000-8000-000000000005', name: 'Educación', type: 'EXPENSE', icon: 'GraduationCap', color: '#6366f1' },
  { id: '00000001-0000-4000-8000-000000000006', name: 'Regalos', type: 'EXPENSE', icon: 'Gift', color: '#ec4899' },
  { id: '00000001-0000-4000-8000-000000000007', name: 'Alimentación', type: 'EXPENSE', icon: 'Utensils', color: '#22c55e' },
  { id: '00000001-0000-4000-8000-000000000008', name: 'Familia', type: 'EXPENSE', icon: 'Users', color: '#06b6d4' },
  { id: '00000001-0000-4000-8000-000000000009', name: 'Rutina', type: 'EXPENSE', icon: 'Repeat', color: '#64748b' },
  { id: '00000001-0000-4000-8000-00000000000a', name: 'Transporte', type: 'EXPENSE', icon: 'Bus', color: '#f97316' },
  { id: '00000001-0000-4000-8000-00000000000b', name: 'Gimnasio', type: 'EXPENSE', icon: 'Dumbbell', color: '#f43f5e' },
  { id: '00000001-0000-4000-8000-00000000000c', name: 'Monotributo', type: 'EXPENSE', icon: 'FileText', color: '#10b981' },
  { id: '00000001-0000-4000-8000-00000000000d', name: 'Celular', type: 'EXPENSE', icon: 'Smartphone', color: '#8b5cf6' },
  { id: '00000001-0000-4000-8000-00000000000e', name: 'Otros', type: 'EXPENSE', icon: 'MoreHorizontal', color: '#94a3b8' },

  // INCOME
  { id: '00000002-0000-4000-8000-000000000001', name: 'Salario', type: 'INCOME', icon: 'Wallet', color: '#22c55e' },
  { id: '00000002-0000-4000-8000-000000000002', name: 'Interés', type: 'INCOME', icon: 'TrendingUp', color: '#14b8a6' },
  { id: '00000002-0000-4000-8000-000000000003', name: 'Otros', type: 'INCOME', icon: 'MoreHorizontal', color: '#94a3b8' },
] as const;

async function main() {
  console.log('🌱 Seeding default categories...');

  for (const category of defaultCategories) {
    const existing = await prisma.category.findUnique({
      where: { id: category.id },
    });

    if (existing) {
      console.log(`  ✓ Category "${category.name}" already exists`);
      continue;
    }

    await prisma.category.create({
      data: {
        id: category.id,
        name: category.name,
        type: category.type as any,
        icon: category.icon,
        color: category.color,
        userId: null,
      },
    });

    console.log(`  ✓ Created category "${category.name}"`);
  }

  console.log('✅ Seeding completed');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
