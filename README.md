# Uttar Siri — Customer Storefront

Multilingual grocery shopping (English, Kannada, Hindi) with catalogue browsing, customer auth, server cart, checkout and order history.

## Stack

- Next.js 16 App Router
- Locale routing via `src/proxy.ts` (`/en`, `/kn`, `/hi`)
- Guest cart in localStorage; authenticated cart synced to `/api/cart`
- JWT Bearer auth (`uttarsiri_access_token`)
- Catalogue + commerce APIs via `NEXT_PUBLIC_API_URL`

## Scripts

```bash
npm run dev      # http://localhost:5104
npm run build
npm start
```

## Environment

Copy `.env.example` and set:

- `NEXT_PUBLIC_API_URL` — backend API base (default `http://localhost:5004/api`)
- `NEXT_PUBLIC_SITE_URL` — public site URL
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — WhatsApp digits for contact

## Shop routes

| Path | Purpose |
|------|---------|
| `/[locale]` | Homepage |
| `/[locale]/shop` | Product listing |
| `/[locale]/categories` | Categories |
| `/[locale]/product/[slug]` | Product detail |
| `/[locale]/search` | Multilingual search |
| `/[locale]/cart` | Cart + coupons (signed-in) |
| `/[locale]/checkout` | Address, delivery, payment method, place order |
| `/[locale]/login` · `register` · `forgot-password` · `reset-password` | Auth |
| `/[locale]/account` | Account hub |
| `/[locale]/account/profile` | Profile + language |
| `/[locale]/account/addresses` | Address book |
| `/[locale]/account/orders` | Order history |
| `/[locale]/account/orders/[id]` | Order detail / cancel |

Checkout shows payment methods and creates orders with **pending** payment status. No card capture or fake paid confirmation in this phase.
