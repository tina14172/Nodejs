


<div align="center">

<!-- Animated Wave Header Banner -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f2027,50:203a43,100:2c5364&height=220&section=header&text=SHOPROM&fontSize=70&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Modern%20Wholesale%20E-Commerce%20Storefront&descAlignY=60&descSize=20" width="100%" />

<!-- Animated Typing Effect -->
<a href="https://git.io/typing-svg">
  <img src="https://readme-typing-svg.demolab.com?font=Montserrat&weight=600&size=22&duration=3000&pause=1000&color=61DAFB&center=true&vCenter=true&width=700&lines=Welcome+to+Shoprom+Wholesale+Marketplace+%F0%9F%9B%92;Built+with+React%2C+Vite+%26+React+Router+%E2%9A%A1;13+Collections+%7C+Multi-Currency+%7C+Live+Cart+%F0%9F%9A%80;Designed+%26+Developed+by+Tina+Thummar+%E2%9C%A8" alt="Typing SVG" />
</a>

<br />

<!-- Tech Stack & Author Badges -->
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![React Router](https://img.shields.io/badge/React_Router-7.1-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)](https://reactrouter.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Author](https://img.shields.io/badge/Author-Tina%20Thummar-FF69B4?style=for-the-badge)](#%E2%80%8D-author)

<br /><br />

<!-- Quick Navigation Bar -->
<p align="center">
  <a href="#-overview">🌟 Overview</a> •
  <a href="#-project-demo-video">🎬 Demo</a> •
  <a href="#-features">✨ Features</a> •
  <a href="#%EF%B8%8F-pages--routes">🗺️ Routes</a> •
  <a href="#%EF%B8%8F-tech-stack">🛠️ Tech Stack</a> •
  <a href="#-project-structure">📁 Structure</a> •
  <a href="#-output-screenshots">📸 Screenshots</a> •
  <a href="#-getting-started">🚀 Setup</a> •
  <a href="#%E2%80%8D-author">👩‍💻 Author</a>
</p>

</div>

---

## 🌟 Overview

> **Shoprom** is a full-featured, responsive e-commerce web application designed around a clean wholesale marketplace experience. It brings together **13 product collections**, interactive catalog filtering & sorting, product quick-view modals, slide-over cart & wishlist drawers, multi-currency pricing, persistent client-side user accounts, a blog with live comments, and an About Us showcase.

---

## 🎬 Project Demo Video

Watch the complete walkthrough and demo of the **Shoprom** project:

<div align="center">

[![Watch Full Project Demo Video](https://img.shields.io/badge/▶%20Watch%20Full%20Project%20Demo%20Video-Google%20Drive-4285F4?style=for-the-badge&logo=googledrive&logoColor=white)](https://drive.google.com/file/d/1UylSLsQplhnPnYkIOTOe0rJvoatzi04G/view?usp=sharing)

</div>

---

## ✨ Features

| Category | Highlights |
| :--- | :--- |
| 🏠 **Home Storefront** | Auto-advancing 6-slide hero banner, category directory cards, **Today's Deals**, **Best Sellers**, **Most-Viewed Items**, gift collage, promo banners, and a 12-brand showcase. |
| 🗂️ **Collections & Catalog** | Dedicated **Collections Directory** (`/collection`) for all 13 collections plus filterable **Catalog** (`/collection?category=all`) and **Sale** (`/collection?category=sale`) pages. |
| 🎛️ **Smart Filters & Views** | Filter by **Category**, **Size** (`L`, `XL`, `XXL`), **Color**, and **Search Query** (`?q=...`), with removable filter chips, **Grid / List** toggle, sorting, and pagination. |
| 🔍 **Quick View Modal** | Preview product vendor, category/type, compare-at pricing, choose size & color variants, adjust quantity, and add straight to Cart or Wishlist. |
| 🛍️ **Cart & Wishlist Drawers** | Slide-over **My Cart** drawer with live header badge count, quantity controls, subtotal calculation, and simulated checkout, plus a **Wishlist** drawer with one-click move-to-cart. |
| 💱 **Multi-Currency Switcher** | Instant currency conversion across the storefront in **USD (`$`)**, **EUR (`€`)**, and **GBP (`£`)**. |
| 👤 **User Account & Orders** | Registration, login, and session persistence via `localStorage` with **My Profile**, **My Orders**, **My Addresses**, and **Password** tabs. |
| 📝 **Blog & Comments** | Store articles with category links, tag filtering, full post reader (`/blog/:slug`), and interactive comment posting. |
| ℹ️ **About & UX Polish** | Company story, **Store events**, **Our team** cards, **Testimonials**, sticky header, newsletter subscription bar, and smooth scroll-to-top button. |

---

## 🗺️ Pages & Routes

| Route | Page | Description |
| :--- | :--- | :--- |
| `/` | 🏠 **Home** | Hero slider, categories, deals, gift collage, best sellers, most-viewed items, and brands |
| `/collection` | 🗂️ **Collections** | Directory grid displaying all 13 collections with product counts |
| `/collection?category=all` | 📦 **Catalog** | Complete product catalog with sidebar filters, sorting, and grid/list views |
| `/collection?category=sale` | 🏷️ **Sale** | Filtered discounted items displaying compare-at strikethrough pricing |
| `/collection?q=<query>` | 🔎 **Search** | Instant keyword filtering across product titles, types, and tags |
| `/blog` | 📰 **Blog** | Article listing with categories, tags, and live sidebar comments |
| `/blog/:slug` | 📖 **Blog Detail** | Full article view with interactive comment submission |
| `/about` | 🏢 **About Us** | Store mission, highlight blocks, team profiles, and testimonials |
| `/account` | 👤 **My Account** | Login/Register authentication and account management dashboard |

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| ⚛️ **UI Library** | React `^19.0.0`, React DOM `^19.0.0` |
| 🧭 **Routing** | React Router DOM `^7.1.5` |
| ⚡ **Build Tool** | Vite `^6.2.0` (`@vitejs/plugin-react`) |
| 📘 **Languages** | TypeScript `~5.7.2` & JavaScript/JSX |
| 🧠 **State & Persistence** | React Context API (`StoreContext`) + Browser `localStorage` |
| 🎨 **Styling & Typography** | Custom CSS (`src/assets/styles.css`) + Google Fonts (`Montserrat`) |
| 🧹 **Linting** | ESLint `^9.21.0` with React Hooks & Refresh plugins |

---

## 📁 Project Structure

```text
shoprom website/
├── 📂 public/
│   └── 📂 images/                # Local blog & team photos (blog-1..3.jpg, team-1..4.jpg)
├── 📂 screenshots/               # Output screenshots & animated SVG assets for README
│   ├── 🎬 banner.svg             # Animated hero SVG banner
│   ├── 🌊 footer-wave.svg        # Animated footer SVG wave
│   ├── 🖼️ home.jpg
│   ├── 🖼️ collections.jpg
│   ├── 🖼️ catalog.jpg
│   ├── 🖼️ sale.jpg
│   ├── 🖼️ blog.jpg
│   ├── 🖼️ about.jpg
│   ├── 🖼️ account.png
│   └── 🖼️ account-dashboard.png
├── 📂 src/
│   ├── 📂 assets/
│   │   ├── ProductCard.jsx       # Product card with Add to Cart, Quick View & Wishlist actions
│   │   ├── ProductCarousel.jsx   # Reusable horizontal product carousel
│   │   ├── StoreContext.jsx      # Global state (cart, wishlist, currency, auth, orders)
│   │   ├── StoreModals.jsx       # Slide-over Cart, Wishlist & Quick View modal
│   │   ├── shopData.js           # Store catalog, collections, slides, brands & blog data
│   │   └── styles.css            # Global responsive storefront styles
│   ├── 📂 components/
│   │   ├── Brand.jsx             # Shop by brand logo grid
│   │   ├── Category.jsx          # Homepage category directory blocks
│   │   ├── Dealstoday.jsx        # Today's Deals carousel
│   │   ├── Footer.jsx            # Newsletter bar, footer links & scroll-to-top button
│   │   ├── Gift.jsx              # Find the perfect gift collage
│   │   ├── Header.jsx            # Top bar, search, currency selector, cart & sticky nav
│   │   ├── Herosection.jsx       # Auto-playing hero slider
│   │   ├── Mostview.jsx          # Most-viewed items carousel
│   │   └── Seller.jsx            # Best sellers carousel & promo banners
│   ├── 📂 pages/
│   │   ├── About.jsx             # About Us page
│   │   ├── Account.jsx           # Auth & customer account dashboard
│   │   ├── Blog.jsx              # Blog listing, post detail & comments
│   │   ├── Collection.jsx        # Collections directory & filterable catalog/sale pages
│   │   └── Home.jsx              # Home storefront layout
│   ├── App.tsx                   # Route definitions & modal mount
│   └── main.tsx                  # React root entry point
├── index.html                    # HTML template with Montserrat Google Font
├── package.json                  # Project dependencies & scripts
└── vite.config.ts                # Vite configuration

```

---

## 📸 Output Screenshots

### 1. 👤 Account / Login & Registration Page
![account / login & registration page](screenshots/about.jpg)

### 2. ✅ My Account Dashboard (After Account Creation / Login)
![My Account Dashboard](screenshots/account-dashboard.png)

### 3. 🏠 Home Page
![Home Page](screenshots/home.jpg)

### 4. 🗂️ Collections Directory
![Collections Directory](screenshots/collections.jpg)

### 5. 📦 Product Catalog & Filters
![Product Catalog & Filters](screenshots/catalog.jpg)

### 6. 🏷️ Sale Page
![Sale Page](screenshots/sale.jpg)

### 7. 📰 Blog Page
![Blog Page](screenshots/blog.jpg)

### 8. 🏢 About Us Page
![About Us Page](screenshots/about.jpg)

---

## 🚀 Getting Started

### 📋 Prerequisites

* **Node.js** `v18+` recommended
* **npm** (included with Node.js)

### ⚙️ Installation & Local Run

```bash
# 1. Clone the repository
git clone [https://github.com/your-username/shoprom-website.git](https://github.com/your-username/shoprom-website.git)

# 2. Navigate to the project directory
cd shoprom-website

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev

```

Visit `http://localhost:5173` in your browser.

---

## 📜 Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | ⚡ Start the Vite development server with HMR |
| `npm run build` | 📦 Run TypeScript check and build production bundle to `dist/` |
| `npm run preview` | 👀 Preview the production `dist/` build locally |
| `npm run lint` | 🧹 Run ESLint checks across the codebase |

---

## 👩‍💻 Author

### **Tina Thummar**

🛒 Designer & Developer of the **Shoprom Wholesale E-Commerce Website**
