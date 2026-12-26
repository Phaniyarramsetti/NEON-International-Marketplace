# NEON – International Export & Import Marketplace

A responsive Products-page marketplace project based on the Klanvision internship assignment. The project includes a React frontend and an Express REST API with JSON-file persistence for product listings and buyer enquiries.

## Technology
- React 18 + Vite
- CSS (responsive layouts)
- Node.js + Express REST API
- JSON file storage for the demo API
- Lucide React icons

## Run locally

Requirements: Node.js 18+ and npm.

```bash
# from the project root
npm run install:all
npm run dev
```

Open the Vite URL shown in the terminal (normally http://localhost:5173). The API runs at http://localhost:5000.

Alternatively, install dependencies separately:

```bash
npm install
cd client && npm install
cd ../server && npm install
```

Then run the server (`npm run dev` inside `server`) and frontend (`npm run dev` inside `client`) in two terminals.

## API endpoints
- `GET /api/health` – API health check
- `GET /api/categories` – product categories
- `GET /api/products` – list products; supports `q`, `category`, `origin`, `sort`
- `GET /api/products/:id` – product detail
- `POST /api/enquiries` – validate and save a buyer enquiry
- `GET /api/enquiries?email=...` – retrieve enquiries for an email address
- `POST /api/products` – add a product (demo endpoint; protect it before production)

Data is stored in `server/data/products.json` and `server/data/enquiries.json`.

## Included assignment coverage
The Products page includes the 64 numbered content areas described in the assignment, product categories, featured/popular/trending/new product cards, search, category/origin filters, sorting, product details, wishlist, comparison, recently viewed products, RFQ form, enquiry session view, currency selector, language selector, supplier discovery concepts, trade information, FAQ and footer.

## Important implementation notes
This is a working internship/demo foundation, not a production-ready international marketplace. Product and supplier entries are sample data. Sample prices are indicative only. Supplier verification, certifications, testimonials, shipment statistics and business claims are not fabricated or presented as verified.

Some advanced requirements in the assignment are represented as clearly identified UI entry points and require real external services or additional backend work: AI product discovery/matching, image recognition, document extraction, real translation, live FX rates, file storage, email notifications, buyer/supplier authentication and dashboards, role-based access control, product approval workflow, verified supplier onboarding, and live shipping/trade integrations. Do not describe these as completed until implemented and tested.

## Before submission
1. Replace sample data with accurate project data or keep the sample-data notices.
2. Test all interactions and API endpoints.
3. Add screenshots and a short setup/demo video to the README if requested.
4. Confirm with the internship coordinator whether a frontend/API prototype is acceptable or whether full authentication, database and all integrations are mandatory.
5. Do not publish real personal data, API keys, credentials or unverified business claims.
