import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const nodes = [
  {
    name: 'Inversor Central Mixco',
    location: 'Techo A1',
    firmwareVersion: 'v2.1.0',
    status: 'online',
  },
  {
    name: 'Nodo Solar Zona 10',
    location: 'Azotea B2',
    firmwareVersion: 'v2.0.5',
    status: 'online',
  },
  {
    name: 'Arreglo Villa Nueva',
    location: 'Panel Oeste C3',
    firmwareVersion: 'v1.9.8',
    status: 'alert',
  },
  {
    name: 'Microgrid Fraijanes',
    location: 'Torres Norte',
    firmwareVersion: 'v2.2.1',
    status: 'offline',
  },
];

async function main() {
  await prisma.metricLog.deleteMany();
  await prisma.node.deleteMany();
  await prisma.node.createMany({ data: nodes });

  const allNodes = await prisma.node.findMany();
  console.log(`Seed completado. Nodos creados: ${allNodes.length}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
