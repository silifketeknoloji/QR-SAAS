import { BusinessSeedData } from '../types';

const PASSWORD_HASH = '$2b$12$LJ3a4FkH3Z9sQ5Y1v7QJOO5DlCbqR1NpKxR7Nz5v3QjF8k9Ks5XAq';

const img = (id: string, w = 400, h = 400) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80`;

export const pizzaRoma: BusinessSeedData = {
  tenant: {
    name: 'Pizza Roma',
    slug: 'pizza-roma',
    subscriptionTier: 'pro',
  },
  user: {
    email: 'pizza@demo.qrmenu.com',
    firstName: 'Ali',
    lastName: 'Kaya',
    passwordHash: PASSWORD_HASH,
  },
  profile: {
    businessName: 'Pizza Roma',
    description: 'Napoli usulu odun firinda pizza, taze Italyan malzemeleri',
    logoUrl: img('1565299624946-b28f40a0ae38', 200, 200),
    coverImageUrl: img('1513104890138-7c749659a591', 1200, 400),
    phone: '+90 232 555 0303',
    email: 'info@pizzaroma.com',
    currency: 'TRY',
    defaultLocale: 'tr',
    operatingHours: [
      { day: 0, open: '12:00', close: '23:00', isClosed: false },
      { day: 1, open: '11:00', close: '23:00', isClosed: false },
      { day: 2, open: '11:00', close: '23:00', isClosed: false },
      { day: 3, open: '11:00', close: '23:00', isClosed: false },
      { day: 4, open: '11:00', close: '00:00', isClosed: false },
      { day: 5, open: '11:00', close: '00:00', isClosed: false },
      { day: 6, open: '12:00', close: '00:00', isClosed: false },
    ],
    socialLinks: {
      instagram: 'https://instagram.com/pizzaroma',
    },
  },
  templateSlug: 'modern',
  categories: [
    {
      name: { tr: 'Klasik Pizzalar', en: 'Classic Pizzas' },
      description: { tr: 'Napoli hamuru, San Marzano sos', en: 'Neapolitan dough, San Marzano sauce' },
      imageUrl: img('1565299624946-b28f40a0ae38'),
      products: [
        {
          name: { tr: 'Margherita', en: 'Margherita' },
          description: { tr: 'Domates sos, mozzarella, fesle gen, zeytinyagi', en: 'Tomato sauce, mozzarella, basil, olive oil' },
          price: 160,
          imageUrl: img('1574071318508-1cdbab80d002'),
          isFeatured: true,
          allergens: ['sut', 'gluten'],
        },
        {
          name: { tr: 'Pepperoni', en: 'Pepperoni' },
          description: { tr: 'Domates sos, mozzarella, pepperoni dilim', en: 'Tomato sauce, mozzarella, pepperoni slices' },
          price: 190,
          imageUrl: img('1628840042765-356cda07504e'),
          allergens: ['sut', 'gluten'],
          isFeatured: true,
        },
        {
          name: { tr: 'Quattro Formaggi', en: 'Four Cheese' },
          description: { tr: 'Mozzarella, gorgonzola, parmesan, ricotta', en: 'Mozzarella, gorgonzola, parmesan, ricotta' },
          price: 210,
          imageUrl: img('1513104890138-7c749659a591'),
          allergens: ['sut', 'gluten'],
        },
        {
          name: { tr: 'Diavola', en: 'Diavola' },
          description: { tr: 'Acili sosis, jalapeno, domates sos', en: 'Spicy sausage, jalapeno, tomato sauce' },
          price: 200,
          imageUrl: img('1565299624946-b28f40a0ae38'),
          allergens: ['sut', 'gluten'],
        },
        {
          name: { tr: 'Prosciutto e Rucola', en: 'Prosciutto & Arugula' },
          description: { tr: 'Parmajambon, roka, parmesan tiras, balzamik', en: 'Prosciutto, arugula, shaved parmesan, balsamic' },
          price: 230,
          imageUrl: img('1574071318508-1cdbab80d002'),
          allergens: ['sut', 'gluten'],
        },
        {
          name: { tr: 'Napoli', en: 'Napoli' },
          description: { tr: 'Hamsi, kapari, siyah zeytin, domates', en: 'Anchovy, capers, black olives, tomato' },
          price: 200,
          imageUrl: img('1565299624946-b28f40a0ae38'),
          allergens: ['sut', 'gluten', 'balik'],
        },
      ],
    },
    {
      name: { tr: 'Ozel Pizzalar', en: 'Specialty Pizzas' },
      description: { tr: 'Sefin ozel tarifleri', en: 'Chef\'s special recipes' },
      imageUrl: img('1513104890138-7c749659a591'),
      products: [
        {
          name: { tr: 'Truffle Pizza', en: 'Truffle Pizza' },
          description: { tr: 'Truffle kremasi, mantar, mozzarella, roka', en: 'Truffle cream, mushroom, mozzarella, arugula' },
          price: 280,
          imageUrl: img('1513104890138-7c749659a591'),
          isFeatured: true,
          allergens: ['sut', 'gluten'],
        },
        {
          name: { tr: 'BBQ Tavuk', en: 'BBQ Chicken' },
          description: { tr: 'BBQ sos, tavuk, sogan, misir, mozzarella', en: 'BBQ sauce, chicken, onion, corn, mozzarella' },
          price: 210,
          imageUrl: img('1565299624946-b28f40a0ae38'),
          allergens: ['sut', 'gluten'],
        },
        {
          name: { tr: 'Vegetariana', en: 'Vegetariana' },
          description: { tr: 'Kozlenmis sebze, pesto, mozzarella', en: 'Grilled veggies, pesto, mozzarella' },
          price: 190,
          imageUrl: img('1574071318508-1cdbab80d002'),
          allergens: ['sut', 'gluten', 'fistik'],
        },
        {
          name: { tr: 'Calzone', en: 'Calzone' },
          description: { tr: 'Katlanmis pizza, jambon, mantar, mozzarella', en: 'Folded pizza, ham, mushroom, mozzarella' },
          price: 200,
          imageUrl: img('1536964549204-cce9eab227bd'),
          allergens: ['sut', 'gluten'],
        },
      ],
    },
    {
      name: { tr: 'Makarna', en: 'Pasta' },
      description: { tr: 'El yapimi taze makarna', en: 'Handmade fresh pasta' },
      imageUrl: img('1563379926898-05f4575a45d8'),
      products: [
        {
          name: { tr: 'Spaghetti Bolognese', en: 'Spaghetti Bolognese' },
          description: { tr: 'Kiymali domates sos, parmesan', en: 'Meat tomato sauce, parmesan' },
          price: 170,
          imageUrl: img('1563379926898-05f4575a45d8'),
          allergens: ['sut', 'gluten'],
        },
        {
          name: { tr: 'Penne Arrabiata', en: 'Penne Arrabiata' },
          description: { tr: 'Acili domates sos, sarimsak, maydanoz', en: 'Spicy tomato sauce, garlic, parsley' },
          price: 150,
          imageUrl: img('1563379926898-05f4575a45d8'),
          allergens: ['gluten'],
        },
        {
          name: { tr: 'Fettuccine Alfredo', en: 'Fettuccine Alfredo' },
          description: { tr: 'Kremali parmesan sos, tereyagi', en: 'Creamy parmesan sauce, butter' },
          price: 180,
          imageUrl: img('1563379926898-05f4575a45d8'),
          allergens: ['sut', 'gluten'],
          isFeatured: true,
        },
        {
          name: { tr: 'Lasagna', en: 'Lasagna' },
          description: { tr: 'Katmanli, bolognese sos, beshamel', en: 'Layered, bolognese sauce, bechamel' },
          price: 190,
          imageUrl: img('1574894709920-11b28e7367e3'),
          allergens: ['sut', 'gluten', 'yumurta'],
        },
      ],
    },
    {
      name: { tr: 'Icecekler', en: 'Drinks' },
      products: [
        {
          name: { tr: 'Ev Yapimi Limonata', en: 'Homemade Lemonade' },
          price: 55,
          imageUrl: img('1523371054106-bbf80586c38c'),
        },
        {
          name: { tr: 'Coca-Cola', en: 'Coca-Cola' },
          price: 40,
          variants: [
            { name: { tr: 'Kutu', en: 'Can' }, priceModifier: 0 },
            { name: { tr: 'Sise', en: 'Bottle' }, priceModifier: 10 },
          ],
        },
        {
          name: { tr: 'Ayran', en: 'Ayran' },
          price: 30,
          allergens: ['sut'],
        },
        {
          name: { tr: 'Bira (Draft)', en: 'Draft Beer' },
          description: { tr: 'Sogumus taze cekme bira', en: 'Cold fresh draft beer' },
          price: 90,
          variants: [
            { name: { tr: 'Kucuk', en: 'Small' }, priceModifier: 0 },
            { name: { tr: 'Buyuk', en: 'Large' }, priceModifier: 30 },
          ],
        },
        {
          name: { tr: 'Italyan Soda', en: 'Italian Soda' },
          price: 65,
          variants: [
            { name: { tr: 'Cilek', en: 'Strawberry' }, priceModifier: 0 },
            { name: { tr: 'Mango', en: 'Mango' }, priceModifier: 0 },
            { name: { tr: 'Seftali', en: 'Peach' }, priceModifier: 0 },
          ],
        },
      ],
    },
  ],
  qrCodes: [
    { label: 'Bar', location: 'Bar Tezgahi' },
    { label: 'Masa 1', tableNumber: '1', location: 'Ic Mekan' },
  ],
};
