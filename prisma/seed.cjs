/* Simple seed: inserts a demo user with credentials from env or defaults */
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  const email = process.env.DEMO_EMAIL || 'demo@luxeboutique.test';
  const password = process.env.DEMO_PASSWORD || 'demo1234';
  const hash = await bcrypt.hash(password, 10);
  await prisma.user.upsert({
    where: { email },
    create: { email, password: hash, name: 'Demo User', role: 'admin' },
    update: { password: hash, role: 'admin' }
  });
  console.log('Seed complete:', email);
}

main().finally(() => prisma.$disconnect());
