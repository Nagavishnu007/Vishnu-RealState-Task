# 🏠 VishnuNest — Premium Real Estate Platform

> A fully client-side, premium real estate management web application built with **React 19 + TypeScript + Vite + Tailwind CSS v4**. Users can register, log in, and manage their own private portfolio of property listings with full CRUD operations, lazy-loaded images, advanced filtering, and a glassmorphic design.

---

## 📋 Table of Contents

- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Reusable Components](#-reusable-components)
- [Image Optimization](#-image-optimization)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Running the App](#-running-the-app)
- [Build for Production](#-build-for-production)
- [Authentication & Data](#-authentication--data)
- [Theming System](#-theming-system)
- [SEO](#-seo)

---

## 🛠 Tech Stack

| Category | Technology | Version |
|---|---|---|
| **Framework** | [React](https://react.dev/) | ^19.2.7 |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | ~6.0.2 |
| **Build Tool** | [Vite](https://vitejs.dev/) | ^8.1.1 |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | ^4.3.2 |
| **CSS Engine** | PostCSS + `@tailwindcss/postcss` | ^4.3.2 |
| **UI Primitives** | [Radix UI](https://www.radix-ui.com/) | Dialog ^1.1.18 / Select ^2.3.2 |
| **Icons** | [Lucide React](https://lucide.dev/) | ^1.23.0 |
| **Routing** | [React Router DOM v7](https://reactrouter.com/) | ^7.18.1 |
| **Class Merging** | [clsx](https://github.com/lukeed/clsx) + [tailwind-merge](https://github.com/dcastil/tailwind-merge) | ^2.1.1 / ^3.6.0 |
| **Linting** | [OXLint](https://oxc.rs/docs/guide/usage/linter.html) | ^1.71.0 |
| **Storage** | Browser `localStorage` | — |

---

## ✨ Features

- 🔐 **Multi-user Authentication** — Signup / Login with per-user property isolation via `localStorage`
- 🏡 **Property CRUD** — Create, Read, Update, Delete listings with modal dialogs
- 🔍 **Search & Filter** — Live search by title/location, filter by type, price range, and bedrooms
- 📊 **Dashboard Stats** — Total listings, For Sale, For Rent, Avg Price cards
- 🖼️ **Lazy Image Loading** — `IntersectionObserver`-based image loading with skeleton placeholder
- 📱 **Responsive Layout** — Works across mobile, tablet, and desktop
- 🎨 **Glassmorphic Design** — Dark gradient backgrounds, glass panels, animated modals
- 🗂️ **404 Error Page** — Custom not-found UI matching the app theme
- ⚡ **Fast Build** — Production bundle built in ~1.3s via Vite + Rolldown

---

## 📁 Project Structure

```
property/
├── public/
│   ├── favicon.svg          # Custom real-estate SVG favicon
│   └── images/              # Compressed WebP property images
│       ├── villa.webp
│       ├── penthouse.webp
│       ├── lakehouse.webp
│       └── loft.webp
│
├── src/
│   ├── theme.ts             # 🎨 Central color palette (single source of truth)
│   ├── index.css            # Tailwind v4 @theme, keyframes, component classes
│   ├── main.tsx             # React entry point
│   ├── App.tsx              # Router + ProtectedRoute + theme CSS variable injection
│   │
│   ├── types/
│   │   └── property.ts      # Strict TypeScript types (no `any` used)
│   │
│   ├── hooks/
│   │   └── useProperties.ts # Custom CRUD hook with per-user localStorage persistence
│   │
│   ├── components/
│   │   ├── ui/              # ──── REUSABLE UI PRIMITIVES ────
│   │   │   ├── Logo.tsx     # Branded logo (size + variant props)
│   │   │   ├── Input.tsx    # Form input with icon, label, right element
│   │   │   ├── Select.tsx   # Radix UI select dropdown
│   │   │   ├── Dialog.tsx   # Radix UI modal dialog
│   │   │   ├── StatsCard.tsx# Dashboard stat widget
│   │   │   └── LazyImage.tsx# IntersectionObserver lazy image
│   │   │
│   │   └── property/
│   │       ├── PropertyCard.tsx # Listing card with hover actions
│   │       └── PropertyForm.tsx # Add/Edit property form
│   │
│   └── pages/
│       ├── Login.tsx        # Auth: sign-in page
│       ├── Signup.tsx       # Auth: registration page
│       ├── Dashboard.tsx    # Main: property management
│       └── NotFound.tsx     # 404 error page
│
├── index.html               # Full SEO meta, Open Graph, JSON-LD, Favicon
├── vite.config.ts           # Vite + @tailwindcss/vite plugin
├── postcss.config.js        # @tailwindcss/postcss
├── tsconfig.json            # verbatimModuleSyntax + strict mode
└── package.json
```

---

## ♻️ Reusable Components

All reusable components live under `src/components/ui/`. They are used across **all pages** so a single change propagates everywhere.

| Component | Props | Used In |
|---|---|---|
| `<Logo />` | `size?: 'sm' \| 'lg'`, `variant?: 'light' \| 'dark'` | Login, Signup, Dashboard, NotFound |
| `<Input />` | `label`, `id`, `icon?`, `rightElement?` + all HTML input attrs | Login, Signup, Dashboard, PropertyForm |
| `<Select />` | `value`, `onChange`, `options[]`, `placeholder`, `label` | Dashboard filter |
| `<Dialog />` | `isOpen`, `onClose`, `title`, `description?`, `children` | Dashboard (Add/Edit/Delete modals) |
| `<StatsCard />` | `label`, `value`, `icon`, `color` | Dashboard stats row |
| `<LazyImage />` | `src`, `alt`, `className` | PropertyCard |

### Benefit
> Changing a color, spacing, or animation in any of these components updates **every** page instantly.

---

## 🖼 Image Optimization

All seed property images are stored as **WebP** format (modern compressed format) in `public/images/`:

```
public/images/
├── villa.webp       # ~80-120 KB (vs 400+ KB JPEG)
├── penthouse.webp
├── lakehouse.webp
└── loft.webp
```

### LazyImage Component (`src/components/ui/LazyImage.tsx`)
- Uses the **`IntersectionObserver` API** to detect when an image is near the viewport (`rootMargin: '100px'`)
- Shows an animated **shimmer skeleton** placeholder while loading
- Smooth **opacity fade-in** transition when the image loads
- Falls back to native `loading="lazy"` for unsupported browsers
- Accepts WebP, AVIF, JPEG, PNG uploads in the Add/Edit property form

---

## 📦 Prerequisites

Make sure the following are installed on your machine:

| Tool | Version | Download |
|---|---|---|
| **Node.js** | v18+ recommended | [nodejs.org](https://nodejs.org/) |
| **Yarn** | v1.22+ (Classic) | `npm install -g yarn` |
| **Git** | Any | [git-scm.com](https://git-scm.com/) |

---

## 🚀 Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd property

# 2. Install all dependencies
yarn install
```

> All required packages are defined in `package.json`. No manual configuration needed.

---

## ▶️ Running the App

```bash
# Start the development server (with Hot Module Replacement)
yarn dev
```

The app will be available at:

```
http://localhost:5173/
```

> On first load, the app redirects to `/login`. Register a new account to get started.

---

## 🏗 Build for Production

```bash
# Type-check + bundle the app
yarn build

# Preview the production build locally
yarn preview
```

**Build output:**
```
dist/index.html                  ~4 KB
dist/assets/index-*.css         ~41 KB  (gzip: ~8 KB)
dist/assets/index-*.js         ~307 KB  (gzip: ~97 KB)
✓ Built in ~1.3s
```

---

## 🔐 Authentication & Data

VishnuNest is fully **client-side** — no backend or API required.

### How it works

```
SIGNUP  → stores to localStorage['realestate_users']   (array of {name, email, password})
LOGIN   → matches against localStorage['realestate_users'], saves session
SESSION → localStorage['realestate_session']            ({name, email})
GUARD   → ProtectedRoute checks session before rendering /dashboard
LOGOUT  → removes localStorage['realestate_session']
```

### Multi-user Property Isolation

Each user's property data is stored under a **unique, per-user key**:

```
localStorage['realestate_properties_data_<encoded-email>']
```

This means:
- User A's listings are **never visible** to User B
- Each account gets the default seed properties on first login
- Data persists across browser sessions automatically

---

## 🎨 Theming System

All colors are defined **once** in [`src/theme.ts`](./src/theme.ts):

```ts
export const theme = {
  colors: {
    brand500: '#22c55e',   // Primary brand color
    brand600: '#16a34a',   // Hover state
    danger:   '#f43f5e',   // Delete actions
    backdrop: 'rgba(15,23,42,0.55)',  // Modal overlay
    // ...all other colors
  }
} as const;
```

On app load (`App.tsx`), these values are injected as **CSS Custom Properties** onto `document.documentElement`:

```
--color-brand-500: #22c55e
--color-brand-600: #16a34a
...
```

`index.css` uses `var(--color-*)` throughout — so **changing one value in `theme.ts` updates the entire UI**.

---

## 🔍 SEO

`index.html` includes comprehensive SEO coverage:

| Tag | Description |
|---|---|
| `<title>` | Descriptive page title |
| `<meta description>` | Long-form description for Google |
| `<meta keywords>` | Real estate related search terms |
| **Open Graph** | Facebook, LinkedIn, WhatsApp rich preview |
| **Twitter Card** | X/Twitter share card |
| **JSON-LD** | Structured data (`WebApplication` schema) for Google Rich Results |
| **Favicon** | Custom SVG house icon with emerald gradient |
| **PWA Tags** | Apple touch icon, mobile-web-app-capable |
| **theme-color** | Browser toolbar color on mobile |

---

## 📝 License

This project is for personal/educational use by **Vishnu**.
