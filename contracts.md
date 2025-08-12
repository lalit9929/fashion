# API Contracts and Integration Plan

Scope: Replace frontend mocks with FastAPI+MongoDB endpoints under /api. Frontend uses process.env.REACT_APP_BACKEND_URL only. Backend uses MONGO_URL and DB_NAME from backend/.env.

Entities
- Product
  - id: string (UUID)
  - name: string
  - category: enum [Electronics, Apparel, Home & Decor]
  - price: number
  - rating: number (0-5, one decimal)
  - images: string[] (URLs)
  - description: string
  - inventory: number
  - tags: string[]
  - created_at: ISO datetime
- Contact
  - id: string (UUID)
  - name: string
  - email: string
  - message: string
  - timestamp: ISO datetime

Endpoints (all prefixed with /api)
1) GET /api/
   - 200 { message: "Hello World" }

2) GET /api/categories
   - 200 { categories: string[] }

3) GET /api/products
   - Query: q?: string, category?: string (default "All"), min_price?: number (0), max_price?: number (10000), limit?: number (24), offset?: number (0)
   - 200 { items: Product[], total: number }

4) GET /api/products/{id}
   - 200 Product
   - 404 { detail: "Product not found" }

5) POST /api/contact
   - Body: { name: string, email: string, message: string }
   - 201 { id, name, email, message, timestamp }

Backend Implementation Notes
- Mongo collections: products, contacts, status_checks (existing)
- Startup seed: if products.count()==0, insert 24 demo products matching current mock set
- Text search: case-insensitive regex on name and description
- Category filter: ignored when "All" or missing
- Price filter: min_price<=price<=max_price
- Projection: map _id -> id string
- Validation: pydantic v2 models for responses; error handling with HTTPException

Frontend ↔ Backend Integration
- Replace src/mock.js usages with src/api.js:
  - getCategories() -> GET /api/categories
  - getProducts({q, category, price:[min,max]}) -> GET /api/products
  - getFeaturedProducts() -> GET /api/products?limit=8
  - getProductById(id) -> GET /api/products/{id}
- Keep hero image and currency formatter in a small util (no backend dependency)
- Remove mock.js imports from App.js

Mocked Data Being Replaced Later
- Product catalog in mock.js (names, images, prices, etc.) => moved to Mongo seed on backend
- Category list from mock.js => derived from products collection
- Product detail from mock.js => served by backend
- Contact form: previously toast-only => now POST /api/contact persists

Testing
- First: backend tests (deep_testing_backend_v2) for all endpoints, filters, and error paths
- Then (only on approval): automated frontend testing to validate API integration and UI flows

Notes
- All backend routes must start with /api
- Do not hardcode URLs in frontend; only use REACT_APP_BACKEND_URL
- Do not modify .env values