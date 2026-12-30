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

## 2026-12-24 - Amin - Login

- Used Claude to generate the Login component, its state and its `/login` route, and to convert it to TypeScript.
- Reviewed and tested: ran the app and tried the login page.
- Also used Claude for AuthContext, protected routes, the login service and tests. Reviewed and ran the tests.
- Also used Claude for the login page styling, matched to the restaurant menu page. Reviewed and tested.
