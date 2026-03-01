import { BusinessSeedData } from '../types';

const PASSWORD_HASH = '$2b$12$LJ3a4FkH3Z9sQ5Y1v7QJOO5DlCbqR1NpKxR7Nz5v3QjF8k9Ks5XAq';

const img = (id: string, w = 400, h = 400) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80`;

export const anadoluSofrasi: BusinessSeedData = {
  tenant: {
    name: 'Anadolu Sofrasi',
    slug: 'anadolu-sofrasi',
    subscriptionTier: 'premium',
  },
  user: {
    email: 'anadolu@demo.qrmenu.com',
    firstName: 'Mehmet',
    lastName: 'Demir',
    passwordHash: PASSWORD_HASH,
  },
  profile: {
    businessName: 'Anadolu Sofrasi',
    description: 'Geleneksel Turk mutfaginin en guzel lezzetleri, anneannenizin tariflerinden ilhamla',
    logoUrl: img('1555396273-367ea4eb4db5', 200, 200),
    coverImageUrl: img('1414235077428-338989a2e8c0', 1200, 400),
    phone: '+90 212 555 0202',
    email: 'info@anadolusofrasi.com',
    website: 'https://anadolusofrasi.com',
    currency: 'TRY',
    defaultLocale: 'tr',
    operatingHours: [
      { day: 0, open: '11:00', close: '22:00', isClosed: false },
      { day: 1, open: '11:00', close: '22:00', isClosed: false },
      { day: 2, open: '11:00', close: '22:00', isClosed: false },
      { day: 3, open: '11:00', close: '22:00', isClosed: false },
      { day: 4, open: '11:00', close: '23:00', isClosed: false },
      { day: 5, open: '11:00', close: '23:00', isClosed: false },
      { day: 6, open: '11:00', close: '22:00', isClosed: false },
    ],
    socialLinks: {
      instagram: 'https://instagram.com/anadolusofrasi',
      facebook: 'https://facebook.com/anadolusofrasi',
    },
  },
  templateSlug: 'classic',
  categories: [
    {
      name: { tr: 'Baslangiclar', en: 'Starters' },
      description: { tr: 'Soguk ve sicak mezeler', en: 'Cold and hot appetizers' },
      imageUrl: img('1540914124281-342587941389'),
      products: [
        {
          name: { tr: 'Humus', en: 'Hummus' },
          description: { tr: 'Nohut ezme, tahin, limon, zeytinyagi', en: 'Chickpea paste, tahini, lemon, olive oil' },
          price: 80,
          imageUrl: img('1540914124281-342587941389'),
          allergens: ['susam'],
        },
        {
          name: { tr: 'Babagannuc', en: 'Baba Ghanoush' },
          description: { tr: 'Kozlenmis patlican, tahin, sarimsak', en: 'Roasted eggplant, tahini, garlic' },
          price: 85,
          imageUrl: img('1563379926898-05f4575a45d8'),
          allergens: ['susam'],
        },
        {
          name: { tr: 'Sigara Boregi', en: 'Cheese Rolls' },
          description: { tr: 'Beyaz peynirli, citir yufka', en: 'White cheese in crispy phyllo' },
          price: 90,
          imageUrl: img('1519864600265-abb23847ef2c'),
          isFeatured: true,
          allergens: ['sut', 'gluten'],
        },
        {
          name: { tr: 'Mercimek Corbasi', en: 'Lentil Soup' },
          description: { tr: 'Kirmizi mercimek, limon ile servis', en: 'Red lentil soup, served with lemon' },
          price: 70,
          imageUrl: img('1547592166-23ac45744acd'),
        },
        {
          name: { tr: 'Cacik', en: 'Cacik (Yogurt Dip)' },
          description: { tr: 'Suzme yogurt, salatalik, nane, sarimsak', en: 'Strained yogurt, cucumber, mint, garlic' },
          price: 60,
          imageUrl: img('1563379926898-05f4575a45d8'),
          allergens: ['sut'],
        },
        {
          name: { tr: 'Yaprak Sarma', en: 'Stuffed Grape Leaves' },
          description: { tr: 'Zeytinyagli, pirinc dolgulu', en: 'Olive oil, rice stuffed' },
          price: 85,
          imageUrl: img('1534422298391-e4f8c172dddb'),
        },
      ],
    },
    {
      name: { tr: 'Ana Yemekler', en: 'Main Courses' },
      description: { tr: 'Geleneksel Anadolu lezzetleri', en: 'Traditional Anatolian flavors' },
      imageUrl: img('1544025162-d76694265947'),
      products: [
        {
          name: { tr: 'Iskender Kebap', en: 'Iskender Kebab' },
          description: { tr: 'Doner et, pide ekmek, tereyagli domates sosu, yogurt', en: 'Sliced doner, flatbread, butter tomato sauce, yogurt' },
          price: 240,
          imageUrl: img('1544025162-d76694265947'),
          isFeatured: true,
          allergens: ['sut', 'gluten'],
        },
        {
          name: { tr: 'Adana Kebap', en: 'Adana Kebab' },
          description: { tr: 'Acili el kiymasi, lavasa sarili, közlenmis biber-domates', en: 'Spicy hand-minced meat, lavash wrap, grilled pepper-tomato' },
          price: 220,
          imageUrl: img('1529006557810-274b9b2fc783'),
          allergens: ['gluten'],
          variants: [
            { name: { tr: 'Tek', en: 'Single' }, priceModifier: 0 },
            { name: { tr: 'Buçuk', en: '1.5x' }, priceModifier: 60 },
            { name: { tr: 'Cift', en: 'Double' }, priceModifier: 110 },
          ],
        },
        {
          name: { tr: 'Kuzu Tandir', en: 'Lamb Tandir' },
          description: { tr: '6 saat yavas pisirilen kuzu, pirinc pilavi ile', en: '6-hour slow-cooked lamb, with rice pilaf' },
          price: 280,
          imageUrl: img('1504674900247-0877df9cc836'),
          isFeatured: true,
        },
        {
          name: { tr: 'Karisik Izgara', en: 'Mixed Grill' },
          description: { tr: 'Adana, urfa, pirzola, tavuk kanat, közlenmisler', en: 'Adana, urfa, lamb chop, chicken wing, grilled veggies' },
          price: 350,
          imageUrl: img('1555939594-58d7cb561ad1'),
          allergens: ['gluten'],
        },
        {
          name: { tr: 'Hunkar Begendi', en: 'Sultan\'s Delight' },
          description: { tr: 'Kusbasi et, patlican bechanel yatagi', en: 'Cubed meat on smoky eggplant bechamel' },
          price: 230,
          imageUrl: img('1574484284002-952d92456975'),
          allergens: ['sut', 'gluten'],
        },
        {
          name: { tr: 'Manti', en: 'Turkish Ravioli' },
          description: { tr: 'El acmasi manti, yogurt-sarimsak, nane tereyag', en: 'Handmade dumplings, garlic yogurt, mint butter' },
          price: 180,
          imageUrl: img('1563379926898-05f4575a45d8'),
          allergens: ['sut', 'gluten', 'yumurta'],
        },
      ],
    },
    {
      name: { tr: 'Pide & Lahmacun', en: 'Pide & Lahmacun' },
      description: { tr: 'Tas firin lezzetleri', en: 'Stone oven specialties' },
      imageUrl: img('1565299624946-b28f40a0ae38'),
      products: [
        {
          name: { tr: 'Kiymali Pide', en: 'Minced Meat Pide' },
          description: { tr: 'Kiyma, biber, domates, maydanoz', en: 'Minced meat, pepper, tomato, parsley' },
          price: 160,
          imageUrl: img('1565299624946-b28f40a0ae38'),
          allergens: ['gluten'],
        },
        {
          name: { tr: 'Kasarli Pide', en: 'Cheese Pide' },
          description: { tr: 'Bol kasarli, yumurtali veya yumurtasiz', en: 'Extra cheese, with or without egg' },
          price: 150,
          imageUrl: img('1565299624946-b28f40a0ae38'),
          allergens: ['sut', 'gluten'],
          variants: [
            { name: { tr: 'Yumurtali', en: 'With Egg' }, priceModifier: 15 },
            { name: { tr: 'Yumurtasiz', en: 'Without Egg' }, priceModifier: 0 },
          ],
        },
        {
          name: { tr: 'Lahmacun', en: 'Lahmacun' },
          description: { tr: 'Ince hamur, baharatli et harcı, limon', en: 'Thin crust, spiced meat, lemon' },
          price: 80,
          imageUrl: img('1590846083693-f23fdede4d9b'),
          allergens: ['gluten'],
          isFeatured: true,
          variants: [
            { name: { tr: '1 Adet', en: '1 Piece' }, priceModifier: 0 },
            { name: { tr: '2 Adet', en: '2 Pieces' }, priceModifier: 70 },
          ],
        },
        {
          name: { tr: 'Kusbasi Pide', en: 'Cubed Meat Pide' },
          description: { tr: 'Kusbasi dana et, biber', en: 'Cubed beef, peppers' },
          price: 190,
          imageUrl: img('1565299624946-b28f40a0ae38'),
          allergens: ['gluten'],
        },
      ],
    },
    {
      name: { tr: 'Salatalar', en: 'Salads' },
      products: [
        {
          name: { tr: 'Coban Salata', en: 'Shepherd\'s Salad' },
          description: { tr: 'Domates, salatalik, biber, sogan, maydanoz', en: 'Tomato, cucumber, pepper, onion, parsley' },
          price: 65,
          imageUrl: img('1540420773420-3366772f4999'),
        },
        {
          name: { tr: 'Sezar Salata', en: 'Caesar Salad' },
          description: { tr: 'Marul, parmesan, kruton, sezar sos', en: 'Lettuce, parmesan, crouton, caesar dressing' },
          price: 110,
          imageUrl: img('1550304943-4f24f54ddde9'),
          allergens: ['sut', 'gluten', 'yumurta'],
        },
        {
          name: { tr: 'Gavurdagi Salatasi', en: 'Gavurdagi Salad' },
          description: { tr: 'Cevizli, narli, domates', en: 'With walnuts, pomegranate, tomato' },
          price: 85,
          imageUrl: img('1512621776951-a57141f2eefd'),
          allergens: ['ceviz'],
        },
      ],
    },
    {
      name: { tr: 'Tatlilar', en: 'Desserts' },
      description: { tr: 'Geleneksel Turk tatlilari', en: 'Traditional Turkish desserts' },
      imageUrl: img('1519676867240-f03562e64548'),
      products: [
        {
          name: { tr: 'Kunefe', en: 'Kunefe' },
          description: { tr: 'Tel kadayif, peynir, antep fistikli', en: 'Shredded phyllo, cheese, with pistachios' },
          price: 140,
          imageUrl: img('1519676867240-f03562e64548'),
          isFeatured: true,
          allergens: ['sut', 'gluten', 'fistik'],
        },
        {
          name: { tr: 'Baklava', en: 'Baklava' },
          description: { tr: 'Antep fistikli, 40 kat yufka', en: 'Pistachio, 40-layer phyllo' },
          price: 130,
          imageUrl: img('1519676867240-f03562e64548'),
          allergens: ['fistik', 'gluten'],
          variants: [
            { name: { tr: '2 Dilim', en: '2 Slices' }, priceModifier: 0 },
            { name: { tr: '4 Dilim', en: '4 Slices' }, priceModifier: 100 },
          ],
        },
        {
          name: { tr: 'Sutlac', en: 'Rice Pudding' },
          description: { tr: 'Firin sutlac, tarcinli', en: 'Baked rice pudding with cinnamon' },
          price: 80,
          imageUrl: img('1488477181946-6428a0291777'),
          allergens: ['sut'],
        },
        {
          name: { tr: 'Kazandibi', en: 'Kazandibi' },
          description: { tr: 'Karamelize muhallebi', en: 'Caramelized milk pudding' },
          price: 85,
          imageUrl: img('1488477181946-6428a0291777'),
          allergens: ['sut'],
        },
        {
          name: { tr: 'Turk Kahvesi', en: 'Turkish Coffee' },
          description: { tr: 'Geleneksel cezve kahvesi, lokum ile', en: 'Traditional cezve coffee with lokum' },
          price: 60,
          imageUrl: img('1544787219-7f47ccb76574'),
          isFeatured: true,
        },
      ],
    },
  ],
  qrCodes: [
    { label: 'Giris', location: 'Ana Giris' },
    { label: 'Masa 1', tableNumber: '1', location: 'Salon' },
    { label: 'Masa 2', tableNumber: '2', location: 'Bahce' },
  ],
};
