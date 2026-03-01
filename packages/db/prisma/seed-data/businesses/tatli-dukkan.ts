import { BusinessSeedData } from '../types';

const PASSWORD_HASH = '$2b$12$LJ3a4FkH3Z9sQ5Y1v7QJOO5DlCbqR1NpKxR7Nz5v3QjF8k9Ks5XAq';

const img = (id: string, w = 400, h = 400) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80`;

export const tatliDukkan: BusinessSeedData = {
  tenant: {
    name: 'Tatli Dukkan',
    slug: 'tatli-dukkan',
    subscriptionTier: 'basic',
  },
  user: {
    email: 'tatli@demo.qrmenu.com',
    firstName: 'Zeynep',
    lastName: 'Arslan',
    passwordHash: PASSWORD_HASH,
  },
  profile: {
    businessName: 'Tatli Dukkan',
    description: 'Butik pastane & el yapimi tatlilar - Her lokma bir sanaat eseri',
    logoUrl: img('1578985545062-69928b1d9587', 200, 200),
    coverImageUrl: img('1464305795204-6f5bbfc7fb81', 1200, 400),
    phone: '+90 312 555 0505',
    email: 'info@tatlidukkan.com',
    currency: 'TRY',
    defaultLocale: 'tr',
    operatingHours: [
      { day: 0, open: '10:00', close: '20:00', isClosed: false },
      { day: 1, open: '09:00', close: '20:00', isClosed: false },
      { day: 2, open: '09:00', close: '20:00', isClosed: false },
      { day: 3, open: '09:00', close: '20:00', isClosed: false },
      { day: 4, open: '09:00', close: '21:00', isClosed: false },
      { day: 5, open: '09:00', close: '21:00', isClosed: false },
      { day: 6, open: '10:00', close: '20:00', isClosed: false },
    ],
    socialLinks: {
      instagram: 'https://instagram.com/tatlidukkan',
      facebook: 'https://facebook.com/tatlidukkan',
    },
  },
  templateSlug: 'classic',
  categories: [
    {
      name: { tr: 'Pastalar', en: 'Cakes' },
      description: { tr: 'Gunluk taze, dilim veya butun', en: 'Daily fresh, slice or whole' },
      imageUrl: img('1578985545062-69928b1d9587'),
      products: [
        {
          name: { tr: 'San Sebastian Cheesecake', en: 'Basque Cheesecake' },
          description: { tr: 'Kremali, karamelize ust', en: 'Creamy, caramelized top' },
          price: 120,
          imageUrl: img('1533134242443-d4fd215305ad'),
          isFeatured: true,
          allergens: ['sut', 'yumurta', 'gluten'],
          variants: [
            { name: { tr: 'Dilim', en: 'Slice' }, priceModifier: 0 },
            { name: { tr: 'Butun (8 dilim)', en: 'Whole (8 slices)' }, priceModifier: 780 },
          ],
        },
        {
          name: { tr: 'Red Velvet', en: 'Red Velvet' },
          description: { tr: 'Cream cheese frosting, 3 kat', en: 'Cream cheese frosting, 3 layers' },
          price: 130,
          imageUrl: img('1586788680434-30d324b2d46f'),
          allergens: ['sut', 'yumurta', 'gluten'],
          variants: [
            { name: { tr: 'Dilim', en: 'Slice' }, priceModifier: 0 },
            { name: { tr: 'Butun', en: 'Whole' }, priceModifier: 850 },
          ],
        },
        {
          name: { tr: 'Cikolatali Mousse Pasta', en: 'Chocolate Mousse Cake' },
          description: { tr: 'Koyu cikolata, hafif mousse, kakao tozu', en: 'Dark chocolate, light mousse, cocoa powder' },
          price: 140,
          imageUrl: img('1578985545062-69928b1d9587'),
          isFeatured: true,
          allergens: ['sut', 'yumurta', 'kakao'],
        },
        {
          name: { tr: 'Havuc Kek', en: 'Carrot Cake' },
          description: { tr: 'Ceviz, tarcin, cream cheese sos', en: 'Walnut, cinnamon, cream cheese frosting' },
          price: 110,
          imageUrl: img('1621303837174-89787a7d4729'),
          allergens: ['sut', 'yumurta', 'gluten', 'ceviz'],
        },
        {
          name: { tr: 'Limonlu Pasta', en: 'Lemon Cake' },
          description: { tr: 'Taze limon, merenk susleme', en: 'Fresh lemon, meringue topping' },
          price: 115,
          imageUrl: img('1519869325930-281384150729'),
          allergens: ['sut', 'yumurta', 'gluten'],
        },
      ],
    },
    {
      name: { tr: 'Kurabiyeler & Tartlar', en: 'Cookies & Tarts' },
      description: { tr: 'El yapimi, kucuk mutluluklar', en: 'Handmade, little joys' },
      imageUrl: img('1499636136210-6f4ee915583e'),
      products: [
        {
          name: { tr: 'Cikolata Parcali Cookie', en: 'Chocolate Chip Cookie' },
          description: { tr: 'Belcika cikolatali, yari yumusak', en: 'Belgian chocolate, semi-soft' },
          price: 55,
          imageUrl: img('1499636136210-6f4ee915583e'),
          allergens: ['sut', 'yumurta', 'gluten', 'kakao'],
        },
        {
          name: { tr: 'Macaron (6\'li)', en: 'Macarons (6 pcs)' },
          description: { tr: 'Gunun cesitleri: vanilya, cikolata, frambuaz, fistik, limon, karamel', en: 'Today\'s flavors: vanilla, chocolate, raspberry, pistachio, lemon, caramel' },
          price: 180,
          imageUrl: img('1558326567-98ae2405596b'),
          isFeatured: true,
          allergens: ['sut', 'yumurta', 'fistik'],
        },
        {
          name: { tr: 'Meyveli Tart', en: 'Fruit Tart' },
          description: { tr: 'Muhallebi kremasi, mevsim meyveleri', en: 'Pastry cream, seasonal fruits' },
          price: 95,
          imageUrl: img('1519869325930-281384150729'),
          allergens: ['sut', 'yumurta', 'gluten'],
        },
        {
          name: { tr: 'Brownie', en: 'Brownie' },
          description: { tr: 'Yogun cikolatali, cevizli', en: 'Rich chocolate with walnuts' },
          price: 70,
          imageUrl: img('1564355808539-22fda35bed7e'),
          allergens: ['sut', 'yumurta', 'gluten', 'kakao', 'ceviz'],
        },
        {
          name: { tr: 'Kurabiye Kutusu (12\'li)', en: 'Cookie Box (12 pcs)' },
          description: { tr: 'Karisik kurabiye secimi, hediye paketi', en: 'Mixed cookie selection, gift wrapped' },
          price: 250,
          imageUrl: img('1499636136210-6f4ee915583e'),
          allergens: ['sut', 'yumurta', 'gluten'],
        },
      ],
    },
    {
      name: { tr: 'Turk Tatlilari', en: 'Turkish Desserts' },
      description: { tr: 'Geleneksel lezzetler, modern dokunuslar', en: 'Traditional flavors, modern touches' },
      imageUrl: img('1519676867240-f03562e64548'),
      products: [
        {
          name: { tr: 'Ev Baklavasi', en: 'Homemade Baklava' },
          description: { tr: 'Antep fistikli, el acmasi', en: 'Pistachio, hand-rolled' },
          price: 150,
          imageUrl: img('1519676867240-f03562e64548'),
          isFeatured: true,
          allergens: ['fistik', 'gluten'],
          variants: [
            { name: { tr: '4 Dilim', en: '4 Slices' }, priceModifier: 0 },
            { name: { tr: '1 Tepsi (20 dilim)', en: '1 Tray (20 slices)' }, priceModifier: 600 },
          ],
        },
        {
          name: { tr: 'Sutlac', en: 'Rice Pudding' },
          description: { tr: 'Firin sutlac, tarcinli', en: 'Oven-baked, with cinnamon' },
          price: 75,
          imageUrl: img('1488477181946-6428a0291777'),
          allergens: ['sut'],
        },
        {
          name: { tr: 'Trilece', en: 'Tres Leches' },
          description: { tr: 'Uc sut, karamel sos', en: 'Three milks, caramel sauce' },
          price: 90,
          imageUrl: img('1488477181946-6428a0291777'),
          allergens: ['sut', 'yumurta'],
        },
        {
          name: { tr: 'Lokma', en: 'Lokma (Fried Dough Balls)' },
          description: { tr: 'Serbet, tarçın, fistik tozu (10 adet)', en: 'Syrup, cinnamon, pistachio dust (10 pcs)' },
          price: 85,
          imageUrl: img('1519676867240-f03562e64548'),
          allergens: ['gluten', 'fistik'],
        },
      ],
    },
    {
      name: { tr: 'Icecekler', en: 'Drinks' },
      description: { tr: 'Tatlinizin yaninda', en: 'Alongside your dessert' },
      products: [
        {
          name: { tr: 'Turk Kahvesi', en: 'Turkish Coffee' },
          description: { tr: 'Orta sekerli, lokum ile', en: 'Medium sweet, with lokum' },
          price: 50,
          imageUrl: img('1544787219-7f47ccb76574'),
        },
        {
          name: { tr: 'Filtre Kahve', en: 'Filter Coffee' },
          price: 60,
          imageUrl: img('1510707577719-ae7c14805e3a'),
        },
        {
          name: { tr: 'Cay', en: 'Tea' },
          price: 25,
          imageUrl: img('1576092768241-dec231879fc3'),
        },
        {
          name: { tr: 'Sicak Cikolata', en: 'Hot Chocolate' },
          description: { tr: 'Belcika cikolatasi, kremali', en: 'Belgian chocolate, with cream' },
          price: 80,
          imageUrl: img('1542990253-0d0f5be5f0ed'),
          allergens: ['sut', 'kakao'],
        },
        {
          name: { tr: 'Taze Meyve Suyu', en: 'Fresh Juice' },
          description: { tr: 'Portakal, nar veya havuc', en: 'Orange, pomegranate or carrot' },
          price: 65,
          variants: [
            { name: { tr: 'Portakal', en: 'Orange' }, priceModifier: 0 },
            { name: { tr: 'Nar', en: 'Pomegranate' }, priceModifier: 10 },
            { name: { tr: 'Havuc', en: 'Carrot' }, priceModifier: 0 },
          ],
        },
        {
          name: { tr: 'Limonata', en: 'Lemonade' },
          price: 55,
        },
      ],
    },
  ],
  qrCodes: [
    { label: 'Vitrin', location: 'Giris Vitrini' },
    { label: 'Masa 1', tableNumber: '1', location: 'Ic Mekan' },
  ],
};
