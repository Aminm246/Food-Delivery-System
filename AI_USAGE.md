# AI Usage

## 2026-12-23 - Shared project setup (Freyja)

- **Tool:** Claude
- **Asked for:** Move the components to TypeScript with shared types, add a veg/non-veg field and test users to the mock data, run the mock API on port 3001, and put all routes in one shared `App.tsx`.
- **Generated or changed:**
  - Replaced `App.jsx` and `Home.jsx` with `App.tsx` and `Home.tsx`; Home's content is unchanged.
  - Added `src/types/index.ts` with `Restaurant`, `Dish` and `User`.
  - Added `Placeholder` for pages not built yet, and a `NotFound` page.
  - Added `veg` to each dish and two fake test users in `db.json`.
  - Added `react-router-dom` and set json-server to port 3001 in `package.json`.
  - Rewrote `App.test.tsx` to check the Home and Not Found routes.
  - Fixed the test setup so Jest 27 works with React Router 7: a `moduleNameMapper` entry in `package.json` and `TextEncoder` in `src/setupTests.ts`.
- **Checked:** Type check, both tests and the production build pass. The mock API returned restaurants, vegetarian dishes and users on port 3001. The React app loads on port 3000, with webpack warnings about output paths. The tests failed at first until the test setup was fixed.
- **Review:** Freyja's review is pending.


## 2026-12-23 - Cart page (Anishka)

- **Tool:** Claude
- **Asked for:** Give step-by-step instructions and exact code to build the Cart page in React and TypeScript: add a shared `CartItem` type, keep the cart in a `CartContext` saved to localStorage, show items with quantity and remove buttons and a total, and connect the Cart and a simple Checkout page to their routes in `App.tsx`. For existing files, show only where to insert code. Frontend only, with no CSS or backend.
- **Generated or changed:** `CartItem` type, `CartContext`, the `Cart` page, a simple `Checkout` page, and their routes in `App.tsx`.
- **Checked:** Ran the app and added a test pizza through the browser console. The cart showed the item and total, the +, - and Remove buttons worked, and the cart was still there after a refresh. `npm test` and `npm run build` both passed.
- **Review:** Anishka's review is pending.