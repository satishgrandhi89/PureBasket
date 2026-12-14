// All product data lives here. Prices are in Indian rupees (₹).
// 'price' is the original price (MRP); 'discount' is a percentage.
// Images are stored in src/assets/images/products/. Each product uses an 'imageKey'
// (the file name without .svg). Admin-added products can use a custom 'image' instead.

export const categories = [
  { id: 'dairy-eggs', name: 'Dairy & Eggs', image: 'dairy-eggs' },
  { id: 'rice-grains', name: 'Rice & Grains', image: 'rice-grains' },
  { id: 'snacks', name: 'Snacks', image: 'snacks' },
  { id: 'beverages', name: 'Beverages', image: 'beverages' },
  { id: 'oil-spices', name: 'Oil & Spices', image: 'oil-spices' },
  { id: 'household', name: 'Household Essentials', image: 'household' },
]

export const defaultProducts = [
  { id: 1, name: 'Milk', category: 'Dairy & Eggs', price: 60, weight: '1 L', discount: 10, imageKey: 'milk', featured: true },
  { id: 2, name: 'Eggs', category: 'Dairy & Eggs', price: 90, weight: '12 pieces', discount: 13, imageKey: 'eggs', featured: true },
  { id: 3, name: 'Butter', category: 'Dairy & Eggs', price: 270, weight: '500 g', discount: 8, imageKey: 'butter', featured: false },
  { id: 4, name: 'Cheese', category: 'Dairy & Eggs', price: 120, weight: '200 g', discount: 12, imageKey: 'cheese', featured: false },
  { id: 5, name: 'Paneer', category: 'Dairy & Eggs', price: 95, weight: '250 g', discount: 10, imageKey: 'paneer', featured: false },
  { id: 6, name: 'Curd', category: 'Dairy & Eggs', price: 40, weight: '400 g', discount: 5, imageKey: 'curd', featured: false },
  { id: 7, name: 'Rice', category: 'Rice & Grains', price: 140, weight: '1 kg', discount: 16, imageKey: 'rice', featured: true },
  { id: 8, name: 'Wheat Flour', category: 'Rice & Grains', price: 260, weight: '5 kg', discount: 12, imageKey: 'wheat-flour', featured: false },
  { id: 9, name: 'Toor Dal', category: 'Rice & Grains', price: 165, weight: '1 kg', discount: 10, imageKey: 'toor-dal', featured: false },
  { id: 10, name: 'Moong Dal', category: 'Rice & Grains', price: 150, weight: '1 kg', discount: 8, imageKey: 'moong-dal', featured: false },
  { id: 11, name: 'Chickpeas', category: 'Rice & Grains', price: 130, weight: '1 kg', discount: 15, imageKey: 'chickpeas', featured: false },
  { id: 12, name: 'Oats', category: 'Rice & Grains', price: 210, weight: '1 kg', discount: 20, imageKey: 'oats', featured: false },
  { id: 13, name: 'Chips', category: 'Snacks', price: 30, weight: '90 g', discount: 10, imageKey: 'chips', featured: false },
  { id: 14, name: 'Biscuits', category: 'Snacks', price: 40, weight: '250 g', discount: 15, imageKey: 'biscuits', featured: true },
  { id: 15, name: 'Popcorn', category: 'Snacks', price: 50, weight: '100 g', discount: 10, imageKey: 'popcorn', featured: false },
  { id: 16, name: 'Chocolates', category: 'Snacks', price: 150, weight: '150 g', discount: 18, imageKey: 'chocolates', featured: true },
  { id: 17, name: 'Namkeen', category: 'Snacks', price: 70, weight: '200 g', discount: 12, imageKey: 'namkeen', featured: false },
  { id: 18, name: 'Cookies', category: 'Snacks', price: 120, weight: '300 g', discount: 20, imageKey: 'cookies', featured: false },
  { id: 19, name: 'Tea', category: 'Beverages', price: 180, weight: '250 g', discount: 15, imageKey: 'tea', featured: true },
  { id: 20, name: 'Coffee', category: 'Beverages', price: 320, weight: '200 g', discount: 20, imageKey: 'coffee', featured: false },
  { id: 21, name: 'Fruit Juice', category: 'Beverages', price: 110, weight: '1 L', discount: 18, imageKey: 'fruit-juice', featured: true },
  { id: 22, name: 'Soft Drinks', category: 'Beverages', price: 95, weight: '2 L', discount: 10, imageKey: 'soft-drinks', featured: false },
  { id: 23, name: 'Coconut Water', category: 'Beverages', price: 40, weight: '200 ml', discount: 5, imageKey: 'coconut-water', featured: false },
  { id: 24, name: 'Mineral Water', category: 'Beverages', price: 20, weight: '1 L', discount: 0, imageKey: 'mineral-water', featured: false },
  { id: 25, name: 'Sunflower Oil', category: 'Oil & Spices', price: 165, weight: '1 L', discount: 12, imageKey: 'sunflower-oil', featured: true },
  { id: 26, name: 'Turmeric', category: 'Oil & Spices', price: 45, weight: '100 g', discount: 10, imageKey: 'turmeric', featured: false },
  { id: 27, name: 'Chilli Powder', category: 'Oil & Spices', price: 55, weight: '100 g', discount: 8, imageKey: 'chilli-powder', featured: false },
  { id: 28, name: 'Cumin', category: 'Oil & Spices', price: 70, weight: '100 g', discount: 10, imageKey: 'cumin', featured: false },
  { id: 29, name: 'Salt', category: 'Oil & Spices', price: 25, weight: '1 kg', discount: 0, imageKey: 'salt', featured: false },
  { id: 30, name: 'Garam Masala', category: 'Oil & Spices', price: 85, weight: '100 g', discount: 15, imageKey: 'garam-masala', featured: false },
  { id: 31, name: 'Detergent', category: 'Household Essentials', price: 150, weight: '1 kg', discount: 20, imageKey: 'detergent', featured: true },
  { id: 32, name: 'Dishwash Liquid', category: 'Household Essentials', price: 110, weight: '500 ml', discount: 15, imageKey: 'dishwash-liquid', featured: false },
  { id: 33, name: 'Floor Cleaner', category: 'Household Essentials', price: 190, weight: '1 L', discount: 25, imageKey: 'floor-cleaner', featured: false },
  { id: 34, name: 'Tissue Paper', category: 'Household Essentials', price: 120, weight: '4 rolls', discount: 10, imageKey: 'tissue-paper', featured: false },
  { id: 35, name: 'Soap', category: 'Household Essentials', price: 35, weight: '100 g', discount: 10, imageKey: 'soap', featured: false },
  { id: 36, name: 'Garbage Bags', category: 'Household Essentials', price: 99, weight: '30 pieces', discount: 12, imageKey: 'garbage-bags', featured: false },
]

// Image helpers. import.meta.glob loads every image file and gives us its final URL,
// so images work in both "npm run dev" and "npm run build".
const productFiles = import.meta.glob('../assets/images/products/*.{svg,jpg}', { eager: true, query: '?url', import: 'default' })
const categoryFiles = import.meta.glob('../assets/images/categories/*.{svg,jpg}', { eager: true, query: '?url', import: 'default' })
const bannerFiles = import.meta.glob('../assets/images/banners/*.{svg,jpg}', { eager: true, query: '?url', import: 'default' })

// Prefers a real photo (name.jpg, made by "npm run fetch-images") and falls back to the drawn name.svg.
export const productImageByKey = (key) =>
  productFiles[`../assets/images/products/${key}.jpg`] || productFiles[`../assets/images/products/${key}.svg`] || ''

// A product uses its own 'image' (URL or upload from admin) or the bundled image for its imageKey.
export const productImage = (product) => product.image || productImageByKey(product.imageKey)

export const categoryImage = (key) =>
  categoryFiles[`../assets/images/categories/${key}.jpg`] || categoryFiles[`../assets/images/categories/${key}.svg`] || ''

export const bannerImage = (key) =>
  bannerFiles[`../assets/images/banners/${key}.jpg`] || bannerFiles[`../assets/images/banners/${key}.svg`] || ''

// Selling price after discount, rounded to whole rupees.
export const sellingPrice = (product) =>
  Math.round(product.price - (product.price * product.discount) / 100)
