import { BusinessSeedData } from '../types';

// Bcrypt hash for 'Demo1234' with 12 rounds
const PASSWORD_HASH = '$2b$12$LJ3a4FkH3Z9sQ5Y1v7QJOO5DlCbqR1NpKxR7Nz5v3QjF8k9Ks5XAq';

const img = (id: string, w = 400, h = 400) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80`;

export const kafeIstanbul: BusinessSeedData = {
  tenant: {
    name: 'Kafe Istanbul',
    slug: 'kafe-istanbul',
    subscriptionTier: 'pro',
  },
  user: {
    email: 'kafe@demo.qrmenu.com',
    firstName: 'Ayse',
    lastName: 'Yilmaz',
    passwordHash: PASSWORD_HASH,
  },
  profile: {
    businessName: 'Kafe Istanbul',
    description: 'Specialty coffee & homemade pastries in the heart of Kadikoy',
    logoUrl: img('1509042239860-f550ce710b93', 200, 200),
    coverImageUrl: img('1501339847302-ac426a4a7cbb', 1200, 400),
    phone: '+90 216 555 0101',
    email: 'info@kafeistanbul.com',
    website: 'https://kafeistanbul.com',
    currency: 'TRY',
    defaultLocale: 'tr',
    operatingHours: [
      { day: 0, open: '09:00', close: '23:00', isClosed: false },
      { day: 1, open: '07:30', close: '23:00', isClosed: false },
      { day: 2, open: '07:30', close: '23:00', isClosed: false },
      { day: 3, open: '07:30', close: '23:00', isClosed: false },
      { day: 4, open: '07:30', close: '23:00', isClosed: false },
      { day: 5, open: '07:30', close: '00:00', isClosed: false },
      { day: 6, open: '09:00', close: '00:00', isClosed: false },
    ],
    socialLinks: {
      instagram: 'https://instagram.com/kafeistanbul',
      facebook: 'https://facebook.com/kafeistanbul',
    },
  },
  templateSlug: 'modern',
  categories: [
    {
      name: { tr: 'Espresso Bar', en: 'Espresso Bar' },
      description: { tr: 'Ozel kavrulmus cekirdeklerle hazirlanir', en: 'Made with specialty roasted beans' },
      imageUrl: img('1510707577719-ae7c14805e3a'),
      products: [
        {
          name: { tr: 'Espresso', en: 'Espresso' },
          description: { tr: 'Tek shot, yogun ve kremali', en: 'Single shot, intense and creamy' },
          price: 55,
          imageUrl: img('1510707577719-ae7c14805e3a'),
          isFeatured: true,
          variants: [
            { name: { tr: 'Tek', en: 'Single' }, priceModifier: 0 },
            { name: { tr: 'Cift', en: 'Double' }, priceModifier: 20 },
          ],
        },
        {
          name: { tr: 'Americano', en: 'Americano' },
          description: { tr: 'Espresso ve sicak su', en: 'Espresso with hot water' },
          price: 65,
          imageUrl: img('1521302200778-33500795e128'),
        },
        {
          name: { tr: 'Cappuccino', en: 'Cappuccino' },
          description: { tr: 'Espresso, buharli sut, sut kopugu', en: 'Espresso, steamed milk, foam' },
          price: 80,
          imageUrl: img('1572442388796-11668a67e53d'),
          isFeatured: true,
          allergens: ['sut'],
          variants: [
            { name: { tr: 'Kucuk', en: 'Small' }, priceModifier: 0 },
            { name: { tr: 'Buyuk', en: 'Large' }, priceModifier: 15 },
          ],
        },
        {
          name: { tr: 'Latte', en: 'Latte' },
          description: { tr: 'Kremali espresso ve ipeksi sut', en: 'Creamy espresso with silky milk' },
          price: 85,
          imageUrl: img('1461023058943-07fcbe16d735'),
          allergens: ['sut'],
          variants: [
            { name: { tr: 'Kucuk', en: 'Small' }, priceModifier: 0 },
            { name: { tr: 'Buyuk', en: 'Large' }, priceModifier: 15 },
          ],
        },
        {
          name: { tr: 'Flat White', en: 'Flat White' },
          description: { tr: 'Ince kopuklu, yogun kahve tadinda', en: 'Micro-foam, intense coffee flavor' },
          price: 85,
          imageUrl: img('1577968897966-3d4325b36b61'),
          allergens: ['sut'],
        },
        {
          name: { tr: 'Mocha', en: 'Mocha' },
          description: { tr: 'Espresso, cikolata ve buharli sut', en: 'Espresso, chocolate and steamed milk' },
          price: 95,
          imageUrl: img('1578314675249-a6910f80cc4e'),
          allergens: ['sut', 'kakao'],
        },
      ],
    },
    {
      name: { tr: 'Soguk Kahveler', en: 'Cold Coffees' },
      description: { tr: 'Sicak gunlerin vazgecilmezi', en: 'Perfect for hot days' },
      imageUrl: img('1517701550927-30cf4ba1dba5'),
      products: [
        {
          name: { tr: 'Iced Latte', en: 'Iced Latte' },
          description: { tr: 'Buzlu sut ve espresso', en: 'Cold milk and espresso over ice' },
          price: 90,
          imageUrl: img('1517701550927-30cf4ba1dba5'),
          isFeatured: true,
          allergens: ['sut'],
        },
        {
          name: { tr: 'Cold Brew', en: 'Cold Brew' },
          description: { tr: '18 saat soguk demleme', en: '18-hour cold extraction' },
          price: 95,
          imageUrl: img('1461023058943-07fcbe16d735'),
        },
        {
          name: { tr: 'Frappe', en: 'Frappe' },
          description: { tr: 'Buzlu, kremali ve tatli', en: 'Icy, creamy and sweet' },
          price: 100,
          imageUrl: img('1551024709-8f23befc6f87'),
          allergens: ['sut'],
          variants: [
            { name: { tr: 'Karamel', en: 'Caramel' }, priceModifier: 10 },
            { name: { tr: 'Vanilya', en: 'Vanilla' }, priceModifier: 10 },
            { name: { tr: 'Cikolata', en: 'Chocolate' }, priceModifier: 10 },
          ],
        },
        {
          name: { tr: 'Affogato', en: 'Affogato' },
          description: { tr: 'Vanilya dondurma uzerine espresso', en: 'Espresso poured over vanilla ice cream' },
          price: 110,
          imageUrl: img('1579888944880-d98341245702'),
          allergens: ['sut'],
        },
      ],
    },
    {
      name: { tr: 'Cay & Diger', en: 'Tea & Others' },
      description: { tr: 'Kahve disinda secenekler', en: 'Non-coffee alternatives' },
      products: [
        {
          name: { tr: 'Turk Cayi', en: 'Turkish Tea' },
          description: { tr: 'Geleneksel demlik cay', en: 'Traditional brewed tea' },
          price: 30,
          imageUrl: img('1576092768241-dec231879fc3'),
        },
        {
          name: { tr: 'Matcha Latte', en: 'Matcha Latte' },
          description: { tr: 'Japon matcha tozu ve buharli sut', en: 'Japanese matcha and steamed milk' },
          price: 100,
          imageUrl: img('1515823064-d6e0c04616a7'),
          allergens: ['sut'],
          isFeatured: true,
        },
        {
          name: { tr: 'Sicak Cikolata', en: 'Hot Chocolate' },
          description: { tr: 'Belcika cikolatasi ile', en: 'Made with Belgian chocolate' },
          price: 90,
          imageUrl: img('1542990253-0d0f5be5f0ed'),
          allergens: ['sut', 'kakao'],
        },
        {
          name: { tr: 'Taze Portakal Suyu', en: 'Fresh Orange Juice' },
          price: 70,
          imageUrl: img('1621506289937-a8e4df240d0b'),
        },
        {
          name: { tr: 'Limonata', en: 'Lemonade' },
          description: { tr: 'Ev yapimi nane limonata', en: 'Homemade mint lemonade' },
          price: 65,
          imageUrl: img('1523371054106-bbf80586c38c'),
        },
      ],
    },
    {
      name: { tr: 'Kahvalti', en: 'Breakfast' },
      description: { tr: 'Gune iyi basla', en: 'Start your day right' },
      imageUrl: img('1525351484163-7529414344d8'),
      products: [
        {
          name: { tr: 'Avokadolu Tost', en: 'Avocado Toast' },
          description: { tr: 'Eksi maya ekmegi, avokado, cherry domates, microgreen', en: 'Sourdough, avocado, cherry tomato, microgreen' },
          price: 130,
          imageUrl: img('1525351484163-7529414344d8'),
          isFeatured: true,
          allergens: ['gluten'],
        },
        {
          name: { tr: 'Granola Bowl', en: 'Granola Bowl' },
          description: { tr: 'Yogurt, granola, mevsim meyveleri, bal', en: 'Yogurt, granola, seasonal fruits, honey' },
          price: 110,
          imageUrl: img('1511690743698-d9d18f7e20f1'),
          allergens: ['sut', 'gluten', 'fistik'],
        },
        {
          name: { tr: 'Eggs Benedict', en: 'Eggs Benedict' },
          description: { tr: 'Posesi yumurta, hollandaise sos, pastirma', en: 'Poached eggs, hollandaise sauce, cured beef' },
          price: 150,
          imageUrl: img('1608039829572-25e8182a7890'),
          allergens: ['yumurta', 'sut', 'gluten'],
        },
        {
          name: { tr: 'Serpme Kahvalti (2 Kisilik)', en: 'Turkish Breakfast (For 2)' },
          description: { tr: 'Peynir tabagi, zeytin, bal-kaymak, sucuk, menemen, taze ekmek', en: 'Cheese plate, olives, honey-cream, sausage, menemen, fresh bread' },
          price: 450,
          imageUrl: img('1504674900247-0877df9cc836'),
          isFeatured: true,
          allergens: ['sut', 'yumurta', 'gluten'],
        },
      ],
    },
    {
      name: { tr: 'Tatlilar & Pastalar', en: 'Desserts & Cakes' },
      description: { tr: 'Gunluk taze yapilir', en: 'Freshly made daily' },
      imageUrl: img('1578985545062-69928b1d9587'),
      products: [
        {
          name: { tr: 'San Sebastian Cheesecake', en: 'Basque Cheesecake' },
          description: { tr: 'Kremali, yanmis ust, dilim', en: 'Creamy, burnt top, slice' },
          price: 120,
          imageUrl: img('1533134242443-d4fd215305ad'),
          isFeatured: true,
          allergens: ['sut', 'yumurta', 'gluten'],
        },
        {
          name: { tr: 'Tiramisu', en: 'Tiramisu' },
          description: { tr: 'Italyan klasigi, mascarpone ve espresso', en: 'Italian classic, mascarpone and espresso' },
          price: 110,
          imageUrl: img('1571877227200-a85c196e3ef0'),
          allergens: ['sut', 'yumurta', 'gluten', 'kakao'],
        },
        {
          name: { tr: 'Brownie', en: 'Brownie' },
          description: { tr: 'Sicak servis, dondurma ile', en: 'Served warm with ice cream' },
          price: 100,
          imageUrl: img('1564355808539-22fda35bed7e'),
          allergens: ['sut', 'yumurta', 'gluten', 'kakao'],
        },
        {
          name: { tr: 'Cookie', en: 'Cookie' },
          description: { tr: 'Cikolata parcali, yari yumusak', en: 'Chocolate chip, semi-soft' },
          price: 55,
          imageUrl: img('1499636136210-6f4ee915583e'),
          allergens: ['sut', 'yumurta', 'gluten'],
        },
        {
          name: { tr: 'Magnolia', en: 'Magnolia Pudding' },
          description: { tr: 'Muzlu magnolia, biscuit tabani', en: 'Banana pudding with biscuit base' },
          price: 90,
          imageUrl: img('1488477181946-6428a0291777'),
          allergens: ['sut', 'yumurta', 'gluten'],
        },
      ],
    },
  ],
  qrCodes: [
    { label: 'Giris', location: 'Giris Kapisi' },
    { label: 'Masa 1', tableNumber: '1', location: 'Ic Mekan' },
    { label: 'Masa 2', tableNumber: '2', location: 'Ic Mekan' },
  ],
};
