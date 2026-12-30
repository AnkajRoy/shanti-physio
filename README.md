# Shanti Physiotherapy Centre — Raniganj

Production website for **Shanti Physiotherapy Centre** (Raniganj, West Bengal), led by **Ranjeet Kumar, DPT (Dhakuria, Kolkata)**, practicing since 2006.

- **Live V1 Demo:** https://ankajroy.github.io/shanti-physiotherapy-raniganj/
- **Repository:** https://github.com/AnkajRoy/shanti-physiotherapy-raniganj
- **Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Lucide React

## Local Development

```bash
npm install
npm run dev
```

To create a production build locally and preview it:

```bash
npm run build
npm run preview
```

To build with a root base path (for example, when previewing or deploying to a custom domain):

```bash
VITE_BASE_PATH=/ npm run build
```

## Editing Clinic Data

All verified clinic data lives in a single source of truth:

- [`src/data/clinic.ts`](src/data/clinic.ts)

From that file, you can update:

- Contact numbers, WhatsApp number, and email
- Operating hours, senior hours, and home-visit hours
- Fees and accepted payment methods
- Ratings counts and `featuredQuotes: []` (append verified real patient quotes here; the UI automatically renders them with no component edits needed)
- Accessibility details
- Conditions treated, electrotherapy modalities, and exercise/manual therapy equipment

### Adding a Real Practitioner Photo

1. Place the verified headshot at `public/images/ranjeet-kumar.jpg`.
2. In `src/data/clinic.ts`, update `CLINIC.practitioner.photoPath` from `null` to:

```ts
photoPath: `${import.meta.env.BASE_URL}images/ranjeet-kumar.jpg`,
```

## Deployment & GitHub Pages

Deployment is automated via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`:

1. `actions/checkout@v4`
2. `actions/setup-node@v4` (Node 22, npm cache)
3. `npm ci`
4. `npm run build`
5. `actions/upload-pages-artifact@v3`
6. `actions/deploy-pages@v4`

`vite.config.ts` uses:

```ts
base: process.env.VITE_BASE_PATH ?? '/shanti-physiotherapy-raniganj/',
```

## Switching to a Custom Domain (`shantiphysio.in`)

Zero code changes are required for routing or assets:

1. In GitHub repo **Settings → Pages → Custom domain**, enter `shantiphysio.in` and enforce HTTPS.
2. Add the DNS records (`A` records for apex domain pointing to GitHub Pages IPs and/or `CNAME` for `www`).
3. Add a `public/CNAME` file containing `shantiphysio.in`.
4. Set `VITE_BASE_PATH: /` in the build step of `.github/workflows/deploy.yml` (or pass it as an env variable).
5. Update `<link rel="canonical">`, `og:url`, `public/robots.txt`, and `public/sitemap.xml` to `https://shantiphysio.in/`.

## V2 Upgrade Path: Supabase + Razorpay Checkout

V1 is intentionally zero-backend: booking requests validate locally and open a pre-formatted WhatsApp message via `submitBookingV1()` in [`src/services/booking.ts`](src/services/booking.ts).

To enable online booking storage and Razorpay payments in V2:

1. Create a Supabase project with tables for `appointments` and `payment_orders` (protected with Row Level Security).
2. Add a Supabase Edge Function that accepts `V2BookingPaymentPayload`, creates an order via Razorpay's server-side Orders API using secret keys stored in Edge Function secrets (never in frontend code), and verifies payment signatures via webhook.
3. Implement `createV2OnlineBookingOrder()` in `src/services/booking.ts` to call that Edge Function and launch Razorpay Checkout.
4. Review and update the pre-built **Privacy Policy**, **Terms & Conditions**, and **Appointment & Cancellation Policy** modals (`src/components/PolicyModal.tsx`) for Razorpay Live KYC approval.
5. Set up custom email notifications or WhatsApp Business API confirmation receipts after verified payment capture.

## Accuracy Note

All clinic details, ratings counts, accessibility items, equipment lists, and condition lists are strictly limited to verified clinic data. No fabricated quotes, fake doctor photos, or invented directory URLs are included.
