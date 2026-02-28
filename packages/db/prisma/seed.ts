import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Create subscription plans
  const plans = await Promise.all([
    prisma.subscriptionPlan.upsert({
      where: { slug: 'basic' },
      update: {},
      create: {
        name: 'Basic',
        slug: 'basic',
        priceMonthly: 0,
        priceYearly: 0,
        maxProducts: 30,
        maxCategories: 5,
        maxQrCodes: 3,
        maxScansMonth: 500,
        features: ['basic_templates', 'basic_analytics'],
        sortOrder: 0,
      },
    }),
    prisma.subscriptionPlan.upsert({
      where: { slug: 'pro' },
      update: {},
      create: {
        name: 'Pro',
        slug: 'pro',
        priceMonthly: 149.99,
        priceYearly: 1499.90,
        maxProducts: 200,
        maxCategories: 30,
        maxQrCodes: 20,
        maxScansMonth: 10000,
        features: ['basic_templates', 'custom_templates', 'full_analytics', 'csv_export', 'priority_support'],
        sortOrder: 1,
      },
    }),
    prisma.subscriptionPlan.upsert({
      where: { slug: 'premium' },
      update: {},
      create: {
        name: 'Premium',
        slug: 'premium',
        priceMonthly: 349.99,
        priceYearly: 3499.90,
        maxProducts: 1000,
        maxCategories: 100,
        maxQrCodes: 100,
        maxScansMonth: 100000,
        features: ['basic_templates', 'custom_templates', 'custom_css', 'custom_fonts', 'full_analytics', 'csv_export', 'pdf_export', 'api_access', 'priority_support', 'white_label'],
        sortOrder: 2,
      },
    }),
  ]);

  console.log(`Created ${plans.length} subscription plans`);

  // 2. Create super admin user
  const passwordHash = await bcrypt.hash('admin123456', 12);
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@qrmenu.com' },
    update: {},
    create: {
      email: 'admin@qrmenu.com',
      passwordHash,
      role: 'super_admin',
      firstName: 'Super',
      lastName: 'Admin',
      isEmailVerified: true,
    },
  });

  console.log(`Created super admin: ${adminUser.email}`);

  // 3. Create system templates
  const classicConfig = {
    layout: 'classic',
    header: { showLogo: true, logoPosition: 'center', showBusinessName: true, showDescription: true, coverImage: { enabled: false, height: '200px', overlay: 0.3 } },
    colors: { primary: '#E63946', secondary: '#457B9D', background: '#FFFFFF', surface: '#F8F9FA', text: '#1D3557', textSecondary: '#6C757D', accent: '#F4A261', headerBackground: '#1D3557', headerText: '#FFFFFF' },
    typography: { fontFamily: 'Inter', headingFont: 'Playfair Display', baseFontSize: '16px', headingWeight: '700' },
    categories: { layout: 'horizontal-scroll', showImages: true, showCounts: false },
    products: { layout: 'card', showImages: true, showDescription: true, showPrice: true, showBadges: true, imageAspectRatio: '1:1', columns: { mobile: 1, tablet: 2, desktop: 3 } },
    footer: { showSocialLinks: true, showOperatingHours: true, showAddress: true, poweredByVisible: true },
    animations: { enabled: true, type: 'fade-up' },
  };

  const modernConfig = {
    ...classicConfig,
    layout: 'modern',
    colors: { ...classicConfig.colors, primary: '#6C63FF', secondary: '#2D2B55', background: '#FAFAFA', surface: '#FFFFFF', text: '#2D2B55', headerBackground: '#2D2B55', headerText: '#FFFFFF' },
    typography: { fontFamily: 'Poppins', headingFont: 'Poppins', baseFontSize: '15px', headingWeight: '600' },
    categories: { layout: 'tabs', showImages: false, showCounts: true },
    products: { ...classicConfig.products, layout: 'card', imageAspectRatio: '4:3' },
  };

  const minimalConfig = {
    ...classicConfig,
    layout: 'minimal',
    colors: { ...classicConfig.colors, primary: '#000000', secondary: '#666666', background: '#FFFFFF', surface: '#F5F5F5', text: '#000000', textSecondary: '#999999', headerBackground: '#FFFFFF', headerText: '#000000' },
    typography: { fontFamily: 'DM Sans', headingFont: 'DM Sans', baseFontSize: '14px', headingWeight: '500' },
    categories: { layout: 'vertical-list', showImages: false, showCounts: false },
    products: { ...classicConfig.products, layout: 'list', showImages: false, showBadges: false },
    animations: { enabled: false, type: 'none' },
  };

  const templates = await Promise.all([
    prisma.menuTemplate.upsert({
      where: { id: '00000000-0000-0000-0000-000000000001' },
      update: { config: classicConfig },
      create: {
        id: '00000000-0000-0000-0000-000000000001',
        name: 'Klasik Restoran',
        slug: 'classic',
        config: classicConfig,
        isSystem: true,
        minPlan: 'basic',
      },
    }),
    prisma.menuTemplate.upsert({
      where: { id: '00000000-0000-0000-0000-000000000002' },
      update: { config: modernConfig },
      create: {
        id: '00000000-0000-0000-0000-000000000002',
        name: 'Modern Kafe',
        slug: 'modern',
        config: modernConfig,
        isSystem: true,
        minPlan: 'basic',
      },
    }),
    prisma.menuTemplate.upsert({
      where: { id: '00000000-0000-0000-0000-000000000003' },
      update: { config: minimalConfig },
      create: {
        id: '00000000-0000-0000-0000-000000000003',
        name: 'Minimal Bistro',
        slug: 'minimal',
        config: minimalConfig,
        isSystem: true,
        minPlan: 'basic',
      },
    }),
  ]);

  console.log(`Created ${templates.length} system templates`);
  console.log('Seed completed successfully!');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
