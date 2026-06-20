# 🛒 Production-Ready E-commerce Platform

A modern, production-ready e-commerce platform built with Next.js, TypeScript, Tailwind CSS, Zustand, and SWR. The application demonstrates advanced rendering strategies including Static Site Generation (SSG), Server-Side Rendering (SSR), Incremental Static Regeneration (ISR), and Client-Side Rendering (CSR).

## 🚀 Features

### Home Page (SSG)

* Hero section
* Featured products
* Responsive product grid
* Fast static page generation

### Product Listing Page (SSR)

* Server-side rendered products
* Category filtering
* Price sorting
* Rating sorting

### Product Detail Page (SSG + ISR)

* Dynamic product pages
* Product description
* Product images
* Ratings and pricing
* Incremental Static Regeneration

### Shopping Cart (CSR)

* Add products to cart
* Remove products
* Increase/decrease quantity
* Persistent cart using Zustand and Local Storage

### Wishlist

* Add products to wishlist
* Persistent wishlist storage
* Dedicated wishlist page

### Search

* Product search
* Server-rendered search results
* Search page integration

### User Account

* Profile section
* Wishlist management
* Order history section

### Checkout Flow

* Multi-step checkout process
* Shipping information
* Billing information
* Payment information

### SEO

* Dynamic metadata
* Sitemap generation
* Robots.txt
* JSON-LD structured data

---

## 🏗️ Rendering Strategy

| Page             | Strategy  |
| ---------------- | --------- |
| Home             | SSG       |
| Products Listing | SSR       |
| Product Detail   | SSG + ISR |
| Cart             | CSR       |
| Checkout         | CSR       |
| Search           | SSR       |
| Account          | SSR       |

---

## 🛠️ Tech Stack

### Frontend

* Next.js 16
* React
* TypeScript
* Tailwind CSS

### State Management

* Zustand

### Data Fetching

* SWR
* Axios

### Testing

* Jest
* React Testing Library
* Playwright

### SEO & Performance

* Next.js Metadata API
* Sitemap
* Robots.txt
* JSON-LD

---

## 📁 Project Structure

```text
app/
├── account
├── cart
├── checkout
├── products
│   └── [id]
├── search
├── layout.tsx
└── page.tsx

components/
features/
hooks/
lib/
services/
store/
tests/
types/
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone <repository-url>
cd ecommerce-platform
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Application URL:

```text
http://localhost:3000
```

---

## 🧪 Testing

Run Jest tests:

```bash
npm test
```

Run Playwright tests:

```bash
npx playwright test
```

---

## 📦 Production Build

Build the application:

```bash
npm run build
```

Start production server:

```bash
npm start
```

---

## 📈 Performance Goals

* Lighthouse Performance Score ≥ 90
* Accessibility Score ≥ 90
* SEO Score ≥ 90
* Best Practices Score ≥ 90

---

## 🔮 Future Improvements

* Authentication (NextAuth.js)
* Payment Gateway Integration
* Product Reviews API
* Advanced Search Autocomplete
* Order Management System
* Admin Dashboard

---

## 👩‍💻 Author

Lakshmi Visalakshi

B.Tech Computer Science & Engineering

Aditya University
