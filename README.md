# PureBasket – Online Grocery Store (React + Vite)

A beginner-friendly grocery store website with a customer shop and a simple admin product manager.
Built with React 18, React Router DOM, Context API, plain CSS and localStorage. No backend.

## 1. Folder structure

```
PureBasket/
├── public/                 favicon
├── src/
│   ├── assets/images/      products/ (36 images), categories/, banners/
│   ├── components/         Carousel, Navbar, Footer, ProductCard, CategoryCard, OpeningAnimation,
│   │                       SearchBar, ProductFilter, Toast, ProtectedRoute
│   ├── pages/              Home, Products, Cart, Checkout, PaymentSuccess, Login, Register, About, Contact
│   ├── admin/              AdminDashboard, AddProduct, EditProduct
│   ├── context/            CartContext, ProductContext, AuthContext, ThemeContext, ToastContext
│   ├── data/products.js    all 36 products + categories
│   ├── styles/             global.css, animations.css, responsive.css, admin.css
│   ├── App.jsx             routes
│   └── main.jsx            starts the app
├── index.html
├── package.json
└── vite.config.js
```

## 2. Run it in Visual Studio Code

1. Install **Node.js 20.19 or newer (the LTS version)** from https://nodejs.org (check with `node -v`)
2. Unzip the project, then in VS Code choose **File → Open Folder → PureBasket**
3. Open the terminal (**Terminal → New Terminal**) and run:

```bash
npm install
npm run dev
```

4. Open the link shown (usually http://localhost:5173).

To make a production build: `npm run build` (output goes to `dist/`).

## 3. How to test

**Customer**
- Watch the opening animation (about 3.8 seconds), then the home page appears.
- Search in the navbar (e.g. "milk", "MILK" – it is case-insensitive).
- Click a category card, use the price slider and the sort menu together with search.
- Press **Add to cart**: the product image flies to the cart and the cart count updates.
- Open the cart, change quantities, remove items, then **Proceed to payment**. If you are not logged in you are sent to the login page first, and brought back to the payment page after logging in.
- On the payment page try the coupon codes (see section 3b).
- Enter a name and address (empty fields show errors) → **Payment Successful!** page, cart is cleared.
- Customers and admin use one login page (`/login`). Register a new account, then log in. Demo account: `demo@purebasket.com` / `Demo@123`.
- Use the moon/sun button for dark mode (saved in localStorage).

**Admin**
- Go to `/login` (the footer has a login link; `/admin` redirects there). Use the same form: admin details open the dashboard. Demo login: `admin@freshmart.com` / `Admin@123`.
- Add a product (it appears on the Products page), edit a product, refresh the page – changes stay.
- Opening `/admin/dashboard` without logging in sends you back to the admin login.

> **Security note:** the logins here are demonstrations only. Front-end code can be read by anyone,
> so real websites must check passwords on a secure server. Registered customers are kept only in
> memory (they disappear on refresh) and no password is stored in localStorage.

## 3b. Coupon codes (payment page)

| Code | Offer | Minimum order | Maximum saving |
|---|---|---|---|
| `FRESH10` | 10% off | ₹300 | ₹100 |
| `SAVE50` | Flat ₹50 off | ₹500 | ₹50 |
| `PURE20` | 20% off | ₹800 | ₹200 |

Type a code or press **Apply** on a coupon card. If the cart is below the minimum, the card shows how much more to add.
To change or add coupons, edit `src/data/coupons.js`.

## 3c. Orders, tracking and the admin dashboard

- Every confirmed checkout is saved as an order (ID like `PB1001`) in localStorage.
- Customers see their orders and a delivery tracker on **My orders** (box icon in the navbar, or `/orders`).
- The admin dashboard has three tabs:
  - **Overview**: total orders, revenue, profit, profit margin, average order, orders in progress, delivered, coupon savings, a 7-day revenue/profit chart, orders by status, best sellers and recent orders.
  - **Orders and tracking**: search and filter orders, change the status (Placed, Packed, Shipped, Out for delivery, Delivered, Cancelled) and open the tracker for any order. If there are no orders yet, **Add sample orders** fills the dashboard with example data.
  - **Products**: view, add and edit products.
- Profit = amount paid minus estimated cost. The cost is 70% of each product's original price (`COST_RATIO` in `src/context/OrdersContext.jsx`). Cancelled orders are not counted.

## 3d. Icons

Icons come from Font Awesome Free (`@fortawesome/fontawesome-free`, installed by `npm install`).
Use them like this: `<i className="fa-solid fa-cart-shopping" />`. Browse icons at https://fontawesome.com/icons

## 4. Adding or changing products

**Easy way:** use the admin dashboard (Add product / Edit).

**In code:** open `src/data/products.js` and copy one line inside `defaultProducts`:

```js
{ id: 37, name: 'Ghee', category: 'Dairy & Eggs', price: 550, weight: '500 ml', discount: 5, imageKey: 'ghee', featured: false },
```

Then put `ghee.svg` (or .png/.jpg – change the extension in `productImage`) in `src/assets/images/products/`.
Because products are saved in the browser (localStorage), use **Reset to defaults** in the admin dashboard (or clear
site data in the browser) to see changes made directly in `products.js`.

## 5. Product photographs

All 36 products use the real photos you supplied (`src/assets/images/products/<name>.jpg`).
Category cards and the home banner are collages made from the same photos.
The drawn `.svg` files in the same folders are only a fallback: the site always prefers a `.jpg`.

To change a photo: replace the file with the same name (e.g. `milk.jpg`), or edit the product in the
admin dashboard (image URL or upload). The optional script `npm run fetch-images -- PEXELS_KEY --force`
can download stock photos instead (it skips files that already exist unless you add `--force`).

## 5b. Home page carousel

`src/components/Carousel.jsx` shows five promotional slides (auto-plays every 5 seconds, pauses on hover,
has arrows, dots and swipe on mobile). To change slides, edit the `SLIDES` list at the top of that file.

## 6. Important React ideas used (simple words)

- **Component**: a small function that returns JSX (HTML-like code), e.g. `ProductCard`.
- **useState**: remembers a value inside a component (e.g. the quantity on a card).
- **useEffect**: runs code after the screen updates (e.g. saving the cart to localStorage).
- **Context API**: shares data with every component without passing props (cart, products, theme, login).
- **React Router**: shows a different page for each URL without reloading the whole site.

## 7. Troubleshooting

| Problem | Fix |
|---|---|
| `npm install` shows an engine / Node version warning | Install the latest Node.js LTS from nodejs.org, then run `npm install` again |
| `npm is not recognized` | Install Node.js, then restart VS Code |
| Blank page / red errors | Run `npm install` again; check the terminal for the error line |
| Port 5173 already used | Vite picks another port, use the link it prints |
| Old products still showing | Admin dashboard → Reset to defaults |
| Image upload fails | Keep images under 300 KB or use an image URL |
| Refreshing a page shows 404 after deploying | Host must redirect all routes to `index.html` |

## 8. If images do not show

1. Stop the server (Ctrl+C) and run `npm run dev` again.
2. Hard refresh the page (Ctrl+Shift+R).
3. Clear old data: browser DevTools (F12) → Application → Local storage → *Clear all*, then refresh.
4. Make sure the folder `src/assets/images/products/` contains the 36 `.svg` files.
