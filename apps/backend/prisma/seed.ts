import { PrismaClient, ConsentType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.upsert({
    where: { openId: 'demo-user' },
    update: {},
    create: {
      openId: 'demo-user',
      authProvider: 'GUEST',
      nickname: 'Demo 用户',
      ageConfirmed: true
    }
  });

  await prisma.consentRecord.createMany({
    data: [
      { userId: user.id, consentType: ConsentType.FACE_PROCESSING, accepted: true, version: 'v1' },
      { userId: user.id, consentType: ConsentType.PRIVACY_POLICY, accepted: true, version: 'v1' },
      { userId: user.id, consentType: ConsentType.DISCLAIMER, accepted: true, version: 'v1' }
    ],
    skipDuplicates: true
  });
}

main()
  .catch((error) => {
    console.error('Seed failed', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
