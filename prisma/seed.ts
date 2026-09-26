
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Iniciando seed...');

  // Limpiar datos existentes
  await prisma.child.deleteMany();
  await prisma.parent.deleteMany();

  // Crear padres
  const parents = await prisma.parent.createMany({
    data: [
      {
        name: 'Laura Gómez',
        email: 'laura.gomez@example.com',
        phone: '3001234567',
      },
      {
        name: 'Carlos Rodríguez',
        email: 'carlos.rodriguez@example.com',
        phone: '3012345678',
      },
      {
        name: 'Ana Martínez',
        email: 'ana.martinez@example.com',
        phone: '3023456789',
      },
      {
        name: 'Diego Pérez',
        email: 'diego.perez@example.com',
        phone: '3034567890',
      },
    ],
  });

  console.log(`✅ ${parents.count} padres creados`);

  // Obtener los padres para relacionarlos con los niños
  const laura = await prisma.parent.findUniqueOrThrow({
    where: { email: 'laura.gomez@example.com' },
  });

  const carlos = await prisma.parent.findUniqueOrThrow({
    where: { email: 'carlos.rodriguez@example.com' },
  });

  const ana = await prisma.parent.findUniqueOrThrow({
    where: { email: 'ana.martinez@example.com' },
  });

  const diego = await prisma.parent.findUniqueOrThrow({
    where: { email: 'diego.perez@example.com' },
  });

  // Crear niños
  const children = await prisma.child.createMany({
    data: [
      {
        registrationCode: 'JIP-001',
        name: 'Sofía Rodríguez',
        age: 4,
        classroom: 'Prejardín A',
        enrollmentStatus: 'active',
        parentId: carlos.id,
      },
      {
        registrationCode: 'JIP-002',
        name: 'Mateo Gómez',
        age: 5,
        classroom: 'Jardín A',
        enrollmentStatus: 'active',
        parentId: laura.id,
      },
      {
        registrationCode: 'JIP-003',
        name: 'Valentina Martínez',
        age: 3,
        classroom: 'Párvulos A',
        enrollmentStatus: 'active',
        parentId: ana.id,
      },
      {
        registrationCode: 'JIP-004',
        name: 'Samuel Pérez',
        age: 5,
        classroom: 'Jardín B',
        enrollmentStatus: 'active',
        parentId: diego.id,
      },
      {
        registrationCode: 'JIP-005',
        name: 'Isabella Gómez',
        age: 4,
        classroom: 'Prejardín A',
        enrollmentStatus: 'active',
        parentId: laura.id,
      },
    ],
  });

  console.log(`✅ ${children.count} niños creados`);
  console.log('🌱 Seed completado correctamente');
}

main()
  .catch((error: unknown) => {
    console.error('❌ Error ejecutando seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
