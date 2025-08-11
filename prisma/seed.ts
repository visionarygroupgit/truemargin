import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // 1. Create a Financial Institution
  const institution = await prisma.financialInstitution.create({
    data: {
      name: 'First State Bank',
      adminUserId: 'admin_clerk_123',
      plan: 'TEAM',
      seatCount: 5,
    },
  });

  // 2. Create Admin UserProfile
  const adminUser = await prisma.userProfile.create({
    data: {
      clerkId: 'admin_clerk_123',
      email: 'admin@fsb.com',
      fullName: 'Jane Admin',
      role: 'ADMIN',
      financialInstitutionId: institution.id,
    },
  });

  // 3. Institution Settings
  await prisma.institutionSettings.create({
    data: {
      institutionId: institution.id,
      taxRate: 0.21,
      targetROE: 0.15,
      targetROA: 0.012,
      pdDefault: 0.01,
      lgdDefault: 0.45,
      breakEvenThreshold: 0.07,
    },
  });

  // 4. Product Default
  await prisma.productDefault.create({
    data: {
      institutionId: institution.id,
      name: 'CRE Term Loan',
      capitalRequirement: 0.1,
      fundingCurve: 'Prime',
      defaultRate: 0.065,
      amortizationTerm: 300,
      expectedLife: 60,
      originationCost: 2500,
      servicingCost: 1500,
      riskPremium: 0.01,
    },
  });

  // 5. Credit Risk Tier
  await prisma.creditRiskTier.createMany({
    data: [
      {
        institutionId: institution.id,
        riskRating: 1,
        probabilityDefault: 0.001,
        lossGivenDefault: 0.2,
      },
      {
        institutionId: institution.id,
        riskRating: 5,
        probabilityDefault: 0.015,
        lossGivenDefault: 0.45,
      },
      {
        institutionId: institution.id,
        riskRating: 10,
        probabilityDefault: 0.09,
        lossGivenDefault: 0.85,
      },
    ],
  });

  // 6. Cost Matrix
  await prisma.costMatrix.create({
    data: {
      institutionId: institution.id,
      productName: 'CRE Term Loan',
      dealType: 'new',
      sizeTier: '<1MM',
      originationCost: 2500,
      servicingCost: 1500,
    },
  });

  // 7. Annual Loss Rate
  await prisma.annualLossRate.create({
    data: {
      institutionId: institution.id,
      riskRating: 5,
      loanDurationYears: 5,
      annualLossRate: 0.02,
    },
  });

  // 8. Customer
  const customer = await prisma.customer.create({
    data: {
      name: 'ACME Holdings LLC',
      email: 'ceo@acmeholdings.com',
      ownerId: adminUser.id,
      averageLoanBalance: 500000,
      averageDepositBalance: 300000,
    },
  });

  // 9. Deal
  await prisma.deal.create({
    data: {
      customerId: customer.id,
      institutionId: institution.id,
      userId: adminUser.id,
      loanAmount: 500000,
      interestRate: 0.065,
      termMonths: 60,
      amortization: 300,
      feesPercent: 0.01,
      feesFlat: 1000,
      prepaymentPenalty: 0.02,
      expectedLife: 60,
      dateOpened: new Date('2024-01-01'),
      riskRating: 5,
      dealType: 'new',
      sizeTier: '<1MM',
    },
  });
}

main()
  .then(() => {
    console.log('Seed data created.');
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
