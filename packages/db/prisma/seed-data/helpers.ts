import { PrismaClient } from '@prisma/client';
import { BusinessSeedData } from './types';

const SYSTEM_TEMPLATE_IDS: Record<string, string> = {
  classic: '00000000-0000-0000-0000-000000000001',
  modern: '00000000-0000-0000-0000-000000000002',
  minimal: '00000000-0000-0000-0000-000000000003',
};

const DEVICES = ['mobile', 'tablet', 'desktop'] as const;
const BROWSERS = ['Chrome', 'Safari', 'Firefox', 'Samsung Internet', 'Edge'] as const;
const OS_LIST = ['iOS', 'Android', 'Windows', 'macOS'] as const;

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomPick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

export async function createBusiness(prisma: PrismaClient, data: BusinessSeedData): Promise<void> {
  const { tenant: tenantData, user: userData, profile: profileData, templateSlug, categories, qrCodes } = data;

  console.log(`  Creating business: ${profileData.businessName}...`);

  // 1. Upsert Tenant
  const tenant = await prisma.tenant.upsert({
    where: { slug: tenantData.slug },
    update: {
      name: tenantData.name,
      subscriptionTier: tenantData.subscriptionTier,
    },
    create: {
      name: tenantData.name,
      slug: tenantData.slug,
      subscriptionTier: tenantData.subscriptionTier,
      status: 'active',
    },
  });

  // 2. Upsert User
  const user = await prisma.user.upsert({
    where: { email: userData.email },
    update: {},
    create: {
      email: userData.email,
      passwordHash: userData.passwordHash,
      role: 'owner',
      firstName: userData.firstName,
      lastName: userData.lastName,
      isEmailVerified: true,
    },
  });

  // 3. Upsert UserTenant junction
  await prisma.userTenant.upsert({
    where: {
      userId_tenantId: { userId: user.id, tenantId: tenant.id },
    },
    update: {},
    create: {
      userId: user.id,
      tenantId: tenant.id,
      role: 'owner',
      isPrimary: true,
    },
  });

  // 4. Upsert BusinessProfile
  await prisma.businessProfile.upsert({
    where: { tenantId: tenant.id },
    update: {
      businessName: profileData.businessName,
      description: profileData.description,
      logoUrl: profileData.logoUrl,
      coverImageUrl: profileData.coverImageUrl,
      phone: profileData.phone,
      email: profileData.email,
      website: profileData.website,
      currency: profileData.currency,
      defaultLocale: profileData.defaultLocale,
      operatingHours: profileData.operatingHours,
      socialLinks: profileData.socialLinks,
    },
    create: {
      tenantId: tenant.id,
      businessName: profileData.businessName,
      description: profileData.description,
      logoUrl: profileData.logoUrl,
      coverImageUrl: profileData.coverImageUrl,
      phone: profileData.phone,
      email: profileData.email,
      website: profileData.website,
      currency: profileData.currency,
      defaultLocale: profileData.defaultLocale,
      operatingHours: profileData.operatingHours,
      socialLinks: profileData.socialLinks,
    },
  });

  // 5. Copy system template for tenant
  const systemTemplateId = SYSTEM_TEMPLATE_IDS[templateSlug];
  if (!systemTemplateId) {
    throw new Error(`Unknown template slug: ${templateSlug}`);
  }

  const systemTemplate = await prisma.menuTemplate.findUnique({
    where: { id: systemTemplateId },
  });

  if (systemTemplate) {
    // Deactivate existing tenant templates
    await prisma.menuTemplate.updateMany({
      where: { tenantId: tenant.id },
      data: { isActive: false },
    });

    // Check if tenant already has a template with this slug
    const existing = await prisma.menuTemplate.findFirst({
      where: { tenantId: tenant.id, slug: templateSlug },
    });

    if (existing) {
      await prisma.menuTemplate.update({
        where: { id: existing.id },
        data: {
          config: systemTemplate.config,
          isActive: true,
        },
      });
    } else {
      await prisma.menuTemplate.create({
        data: {
          tenantId: tenant.id,
          name: systemTemplate.name,
          slug: templateSlug,
          config: systemTemplate.config,
          isSystem: false,
          isActive: true,
          minPlan: systemTemplate.minPlan,
        },
      });
    }
  }

  // 6. Delete existing categories/products for this tenant (clean slate)
  await prisma.productVariant.deleteMany({ where: { tenantId: tenant.id } });
  await prisma.product.deleteMany({ where: { tenantId: tenant.id } });
  await prisma.category.deleteMany({ where: { tenantId: tenant.id } });

  // 7. Create categories + products + variants
  for (let catIdx = 0; catIdx < categories.length; catIdx++) {
    const catSeed = categories[catIdx]!;
    const category = await prisma.category.create({
      data: {
        tenantId: tenant.id,
        name: catSeed.name,
        description: catSeed.description,
        imageUrl: catSeed.imageUrl,
        sortOrder: catIdx,
        isVisible: true,
      },
    });

    for (let prodIdx = 0; prodIdx < catSeed.products.length; prodIdx++) {
      const prodSeed = catSeed.products[prodIdx]!;
      const product = await prisma.product.create({
        data: {
          tenantId: tenant.id,
          categoryId: category.id,
          name: prodSeed.name,
          description: prodSeed.description,
          price: prodSeed.price,
          imageUrl: prodSeed.imageUrl,
          isFeatured: prodSeed.isFeatured || false,
          isAvailable: true,
          allergens: prodSeed.allergens || [],
          tags: prodSeed.tags || [],
          sortOrder: prodIdx,
        },
      });

      if (prodSeed.variants) {
        for (let varIdx = 0; varIdx < prodSeed.variants.length; varIdx++) {
          const varSeed = prodSeed.variants[varIdx]!;
          await prisma.productVariant.create({
            data: {
              tenantId: tenant.id,
              productId: product.id,
              name: varSeed.name,
              priceModifier: varSeed.priceModifier,
              isAvailable: true,
              sortOrder: varIdx,
            },
          });
        }
      }
    }
  }

  // 8. Delete existing QR codes for this tenant, then create new ones
  await prisma.qrScanDailyStat.deleteMany({ where: { tenantId: tenant.id } });
  await prisma.qrScan.deleteMany({ where: { tenantId: tenant.id } });
  await prisma.qrCode.deleteMany({ where: { tenantId: tenant.id } });

  const createdQrCodes: Array<{ id: string; code: string }> = [];
  for (let i = 0; i < qrCodes.length; i++) {
    const qrSeed = qrCodes[i]!;
    const code = `${tenantData.slug}-${i + 1}`;

    const qr = await prisma.qrCode.upsert({
      where: { code },
      update: {
        label: qrSeed.label,
        tableNumber: qrSeed.tableNumber,
        location: qrSeed.location,
        isActive: true,
      },
      create: {
        tenantId: tenant.id,
        code,
        label: qrSeed.label,
        tableNumber: qrSeed.tableNumber,
        location: qrSeed.location,
        isActive: true,
      },
    });
    createdQrCodes.push({ id: qr.id, code: qr.code });
  }

  // 9. Create mock QR scans + daily stats (last 30 days)
  const now = new Date();
  const scanBatchSize = randomInt(30, 80);

  for (let dayOffset = 0; dayOffset < 30; dayOffset++) {
    const date = new Date(now);
    date.setDate(date.getDate() - dayOffset);
    date.setHours(0, 0, 0, 0);

    const dailyScans = Math.max(1, Math.floor(scanBatchSize / 30 * (1 + Math.random())));

    for (const qr of createdQrCodes) {
      const mobileCount = Math.floor(dailyScans * 0.7);
      const tabletCount = Math.floor(dailyScans * 0.1);
      const desktopCount = dailyScans - mobileCount - tabletCount;

      // Daily stat
      await prisma.qrScanDailyStat.create({
        data: {
          tenantId: tenant.id,
          qrCodeId: qr.id,
          date,
          scanCount: dailyScans,
          uniqueDevices: Math.max(1, Math.floor(dailyScans * 0.8)),
          mobileCount,
          tabletCount,
          desktopCount,
        },
      });

      // Individual scans (fewer to keep DB small)
      const scansToProduce = Math.min(dailyScans, 3);
      for (let s = 0; s < scansToProduce; s++) {
        const scanDate = new Date(date);
        scanDate.setHours(randomInt(10, 22), randomInt(0, 59));

        await prisma.qrScan.create({
          data: {
            tenantId: tenant.id,
            qrCodeId: qr.id,
            scannedAt: scanDate,
            ipHash: `hash_${tenant.id.slice(0, 8)}_${dayOffset}_${s}`,
            userAgent: `Mozilla/5.0 (${randomPick(OS_LIST)}) ${randomPick(BROWSERS)}`,
            deviceType: randomPick(DEVICES),
            os: randomPick(OS_LIST),
            browser: randomPick(BROWSERS),
            country: 'TR',
            city: randomPick(['Istanbul', 'Ankara', 'Izmir', 'Antalya', 'Bursa']),
            tableNumber: qrCodes[createdQrCodes.indexOf({ id: qr.id, code: qr.code })]?.tableNumber,
          },
        });
      }

      // Update QR code total scans
      await prisma.qrCode.update({
        where: { id: qr.id },
        data: {
          totalScans: { increment: dailyScans },
          lastScannedAt: now,
        },
      });
    }
  }

  const totalProducts = categories.reduce((sum, cat) => sum + cat.products.length, 0);
  console.log(`  -> ${categories.length} categories, ${totalProducts} products, ${createdQrCodes.length} QR codes`);
}
