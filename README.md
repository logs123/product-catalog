# Product Catalog MVP

## Approach

**Stack overview:** Vue.js as JS framework, TypeScript for type checking, Firebase for database and storage, and Pinia for state management. Vite as the build tool.

1. **Firebase setup & seeding.** I pre-seeded images into Firebase **Storage** and then the **Firestore** database with the respective `imageUrl`s plus the data provided in the Excel. The `products` collection is publicly **readable** so anyone can view items; **writes are private**.
2. **Configuration.** The Firebase client config is provided via **Vite environment variables** (see “Run Locally”).
3. **Product display.** In `App.vue`, products are queried on mount and passed into `ProductCard` components to render name, description, price, stock, and image.
4. **Cart state.** Pinia manages quantities and exposes derived line items and subtotal. `OrderSummary` displays the cart with remove (×) actions and order submit (console/debug).
5. **UI/UX & a11y.** Simple, responsive UI without a CSS framework to keep dependencies slim. Added appropriate labels and ARIA where useful.

## Assumptions / Trade-Offs

-   I assumed the product model directly from the Excel rows (`name`, `description`, `price`, `stock`, `category`, `imageUrl`).
-   As requested (no backend processing), there are **no client writes** to Firestore for orders—submitting an order logs to console/shows debug only.
-   **Client-side validation** (e.g., quantity ≤ stock) is sufficient for this MVP.

## How to Improve

-   Add testing (unit with Vitest, e2e with Playwright).
-   For larger catalogs, implement **virtualization** or **pagination**.
-   Image optimization (thumbnails via Cloud Functions), skeleton loading, and richer error states.
-   Authenticated checkout that writes orders to Firestore with server-side validation.

---

## Run Locally

### 1) Prerequisites

-   Node.js **18+** (Node 20+ recommended)
-   npm (or pnpm/yarn)

### 2) Install dependencies

```bash
npm install
```

### 3) Create your environment file

Create a .env in the project root with the Firebase Config

```env
VITE_FIREBASE_API_KEY=AIzaSyAro-7bT5RLDmV5AXBrR33jLfYPZckPgyg
VITE_FIREBASE_AUTH_DOMAIN=aterra-designs.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=aterra-designs
VITE_FIREBASE_STORAGE_BUCKET=aterra-designs.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=17289905566
VITE_FIREBASE_APP_ID=1:17289905566:web:2911a6b7d92aad3cab028f
```

### 4) Start the dev server

```bash
npm run dev
```
