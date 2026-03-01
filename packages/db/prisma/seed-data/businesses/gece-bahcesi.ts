import { BusinessSeedData } from '../types';

const PASSWORD_HASH = '$2b$12$LJ3a4FkH3Z9sQ5Y1v7QJOO5DlCbqR1NpKxR7Nz5v3QjF8k9Ks5XAq';

const img = (id: string, w = 400, h = 400) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80`;

export const geceBahcesi: BusinessSeedData = {
  tenant: {
    name: 'Gece Bahcesi',
    slug: 'gece-bahcesi',
    subscriptionTier: 'premium',
  },
  user: {
    email: 'gece@demo.qrmenu.com',
    firstName: 'Can',
    lastName: 'Ozturk',
    passwordHash: PASSWORD_HASH,
  },
  profile: {
    businessName: 'Gece Bahcesi',
    description: 'Craft cocktails & curated wine selection in an intimate garden setting',
    logoUrl: img('1514362545857-3bc16c8c7f1b', 200, 200),
    phone: '+90 216 555 0404',
    email: 'info@gecebahcesi.com',
    currency: 'TRY',
    defaultLocale: 'tr',
    operatingHours: [
      { day: 0, open: '00:00', close: '00:00', isClosed: true },
      { day: 1, open: '17:00', close: '01:00', isClosed: false },
      { day: 2, open: '17:00', close: '01:00', isClosed: false },
      { day: 3, open: '17:00', close: '01:00', isClosed: false },
      { day: 4, open: '17:00', close: '02:00', isClosed: false },
      { day: 5, open: '17:00', close: '03:00', isClosed: false },
      { day: 6, open: '17:00', close: '03:00', isClosed: false },
    ],
    socialLinks: {
      instagram: 'https://instagram.com/gecebahcesi',
    },
  },
  templateSlug: 'minimal',
  categories: [
    {
      name: { tr: 'Signature Kokteyller', en: 'Signature Cocktails' },
      description: { tr: 'Barmeniimizin ozel yaratımlari', en: 'Our bartender\'s original creations' },
      products: [
        {
          name: { tr: 'Istanbul Sunset', en: 'Istanbul Sunset' },
          description: { tr: 'Vodka, nar suyu, lavanta surubu, limon', en: 'Vodka, pomegranate, lavender syrup, lemon' },
          price: 220,
          isFeatured: true,
        },
        {
          name: { tr: 'Bosphorus Breeze', en: 'Bosphorus Breeze' },
          description: { tr: 'Cin, salatalik, elderflower, tonik', en: 'Gin, cucumber, elderflower, tonic' },
          price: 200,
          isFeatured: true,
        },
        {
          name: { tr: 'Smoky Palace', en: 'Smoky Palace' },
          description: { tr: 'Mezcal, mango, jalapeno, lime', en: 'Mezcal, mango, jalapeno, lime' },
          price: 240,
        },
        {
          name: { tr: 'Spice Garden', en: 'Spice Garden' },
          description: { tr: 'Bourbon, tarçın surubu, bitter, portakal kabugu', en: 'Bourbon, cinnamon syrup, bitters, orange peel' },
          price: 230,
        },
        {
          name: { tr: 'Midnight Rose', en: 'Midnight Rose' },
          description: { tr: 'Gin, gül suyu, limon, yumurta aki', en: 'Gin, rose water, lemon, egg white' },
          price: 210,
          allergens: ['yumurta'],
        },
      ],
    },
    {
      name: { tr: 'Klasik Kokteyller', en: 'Classic Cocktails' },
      description: { tr: 'Zamansiz klasikler', en: 'Timeless classics' },
      products: [
        {
          name: { tr: 'Old Fashioned', en: 'Old Fashioned' },
          description: { tr: 'Bourbon, seker, angostura bitter, portakal', en: 'Bourbon, sugar, Angostura bitters, orange' },
          price: 200,
          isFeatured: true,
        },
        {
          name: { tr: 'Negroni', en: 'Negroni' },
          description: { tr: 'Gin, sweet vermouth, Campari', en: 'Gin, sweet vermouth, Campari' },
          price: 200,
        },
        {
          name: { tr: 'Margarita', en: 'Margarita' },
          description: { tr: 'Tequila, triple sec, lime, tuz', en: 'Tequila, triple sec, lime, salt' },
          price: 190,
        },
        {
          name: { tr: 'Espresso Martini', en: 'Espresso Martini' },
          description: { tr: 'Vodka, kahve likorü, taze espresso', en: 'Vodka, coffee liqueur, fresh espresso' },
          price: 210,
        },
        {
          name: { tr: 'Mojito', en: 'Mojito' },
          description: { tr: 'Beyaz rom, nane, lime, seker, soda', en: 'White rum, mint, lime, sugar, soda' },
          price: 180,
        },
        {
          name: { tr: 'Aperol Spritz', en: 'Aperol Spritz' },
          description: { tr: 'Aperol, prosecco, soda', en: 'Aperol, prosecco, soda' },
          price: 190,
        },
      ],
    },
    {
      name: { tr: 'Saraplar', en: 'Wines' },
      description: { tr: 'Secilmis Turk ve dunya saraplari', en: 'Curated Turkish and world wines' },
      products: [
        {
          name: { tr: 'Evin Beyaz Sarabi', en: 'House White Wine' },
          description: { tr: 'Narince, Kapadokya', en: 'Narince, Cappadocia' },
          price: 140,
          variants: [
            { name: { tr: 'Kadeh', en: 'Glass' }, priceModifier: 0 },
            { name: { tr: 'Sise', en: 'Bottle' }, priceModifier: 320 },
          ],
        },
        {
          name: { tr: 'Evin Kirmizi Sarabi', en: 'House Red Wine' },
          description: { tr: 'Okuzgozu-Bogazkere, Elazig', en: 'Okuzgozu-Bogazkere, Elazig' },
          price: 150,
          variants: [
            { name: { tr: 'Kadeh', en: 'Glass' }, priceModifier: 0 },
            { name: { tr: 'Sise', en: 'Bottle' }, priceModifier: 350 },
          ],
        },
        {
          name: { tr: 'Rose', en: 'Rosé' },
          description: { tr: 'Kalecik Karasi, Ankara', en: 'Kalecik Karasi, Ankara' },
          price: 130,
          variants: [
            { name: { tr: 'Kadeh', en: 'Glass' }, priceModifier: 0 },
            { name: { tr: 'Sise', en: 'Bottle' }, priceModifier: 280 },
          ],
        },
        {
          name: { tr: 'Prosecco', en: 'Prosecco' },
          description: { tr: 'Italyan kopuklu sarap', en: 'Italian sparkling wine' },
          price: 170,
          variants: [
            { name: { tr: 'Kadeh', en: 'Glass' }, priceModifier: 0 },
            { name: { tr: 'Sise', en: 'Bottle' }, priceModifier: 450 },
          ],
        },
      ],
    },
    {
      name: { tr: 'Bar Bites', en: 'Bar Bites' },
      description: { tr: 'Ickilerinize eslik edecek lezzetler', en: 'Flavors to accompany your drinks' },
      products: [
        {
          name: { tr: 'Truffle Fries', en: 'Truffle Fries' },
          description: { tr: 'Truffle yagi, parmesan, maydanoz', en: 'Truffle oil, parmesan, parsley' },
          price: 130,
          allergens: ['sut', 'gluten'],
          isFeatured: true,
        },
        {
          name: { tr: 'Peynir Tabagi', en: 'Cheese Board' },
          description: { tr: '4 cesit peynir, ceviz, bal, grissini', en: '4 cheeses, walnut, honey, grissini' },
          price: 280,
          allergens: ['sut', 'gluten', 'ceviz'],
        },
        {
          name: { tr: 'Bruschetta', en: 'Bruschetta' },
          description: { tr: 'Domates, fesle gen, sarimsak, zeytinyagi', en: 'Tomato, basil, garlic, olive oil' },
          price: 110,
          allergens: ['gluten'],
        },
        {
          name: { tr: 'Karides Tempura', en: 'Shrimp Tempura' },
          description: { tr: 'Citir karides, tatli biber sos', en: 'Crispy shrimp, sweet chili sauce' },
          price: 180,
          allergens: ['kabuklu', 'gluten'],
        },
        {
          name: { tr: 'Edamame', en: 'Edamame' },
          description: { tr: 'Tuzlu soya fasulyesi', en: 'Salted soybeans' },
          price: 80,
          allergens: ['soya'],
        },
        {
          name: { tr: 'Zeytinli Focaccia', en: 'Olive Focaccia' },
          description: { tr: 'Ev yapimi, biberiyeli', en: 'Homemade, with rosemary' },
          price: 90,
          allergens: ['gluten'],
        },
      ],
    },
  ],
  qrCodes: [
    { label: 'Bar', location: 'Bar Tezgahi' },
    { label: 'Bahce 1', tableNumber: '1', location: 'Bahce' },
    { label: 'Bahce 2', tableNumber: '2', location: 'Bahce' },
  ],
};
