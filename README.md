# 🛒 Campus MarketPlace 2.O

A student-focused campus marketplace for buying, selling, donating, and exchanging books, electronics, furniture, and other campus essentials. Users can register, post listings, browse and filter items, save favorites, and send enquiries or price offers to sellers.

## Features

- User registration, login, logout with `bcryptjs` password hashing and httpOnly JWT sessions
- Listing creation, editing, deletion, status changes, and owner-only access
- Product catalogue with search, filters, sorting, and pagination
- Product detail page with image gallery, seller contact, favorites, and enquiry modal
- Buyer enquiries with accept/reject actions for the listing owner
- Seller dashboard with listing and enquiry metrics
- Local favorites and light/dark/system theme
- All prices displayed in Indian Rupees (₹) with `en-IN` formatting

## Tech Stack

Next.js 14 App Router · React 18 · Tailwind CSS 3 · MongoDB · Mongoose 8 · `jose` JWT cookies · `bcryptjs` · lucide-react

Architecture: client pages → Next.js route handlers → validation/auth helpers → Mongoose models → MongoDB.

## Quick Start

Requirements: Node.js 18+, npm, and MongoDB running locally or a MongoDB Atlas URI.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000), then register at `/register`.

`.env.local`:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/campusmarketplace2o
AUTH_SECRET=replace-with-a-long-random-string
```

Public visitors can browse products and save local favorites. Login is required to create listings, send enquiries, manage listings, and view the dashboard.

## Main Pages

| Route | Purpose |
| :--- | :--- |
| `/` | Welcome page with recent listings |
| `/products` | Search, filter, sort, and browse listings |
| `/products/[id]` | Product details, gallery, seller contact, enquiry modal |
| `/sell`, `/edit/[id]`, `/my-listings` | Create, edit, and manage owned listings |
| `/enquiries` | Seller inbox for enquiries and offers |
| `/dashboard` | Seller KPIs and recent activity |
| `/favorites` | Locally saved products |
| `/login`, `/register` | Authentication |

## API Overview

| Endpoint | Use |
| :--- | :--- |
| `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, `/api/auth/me` | Session management |
| `/api/products` | List (`GET`) and create (`POST`) products; `mine=true` scopes to owner |
| `/api/products/[id]` | Get, update, or delete a product |
| `/api/products/[id]/status` | Change listing status |
| `/api/enquiries` | List seller enquiries (`GET`) and submit an enquiry (`POST`) |
| `/api/enquiries/[id]` | Accept/reject or delete an enquiry |
| `/api/dashboard` | Owner-scoped dashboard metrics |

Writes and seller-only reads check ownership and return `401` or `403` when unauthorized.

## Scripts

```bash
npm run dev     # start development server
npm run build   # production build
npm run start   # run production build
npm run lint    # run ESLint
```

No sample-data seeder is included; listings are created through the application.
