# Pawan Enterprises

Website for a construction materials supplier in Udgir, Maharashtra: white cement, putty, primer, paint, tile adhesive, grout and waterproofing.

Live: https://www.pawanenterprises.com

## What it does

- **Real catalogue**: 39 products from the company brochure with pack photos, sizes and specs.
- **Search and filters** by job and brand, kept in the URL so a filtered view can be shared.
- **Price enquiries** open WhatsApp with the product and chosen pack size filled in.
- **Contact form** opens WhatsApp with the message and saves the enquiry to Supabase.
- Keyboard and screen reader support, reduced motion support, and a fixed call bar on phones.

## Built with

React 18, TypeScript, Vite, Tailwind CSS, React Router, Supabase, Vitest.

## Run it

```sh
npm install
npm run dev     # http://localhost:8080
npm test
npm run build
```

To save enquiries, set these in `.env`. Without them the form still works through WhatsApp.

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

## Where to change things

| What | File |
| --- | --- |
| Phone, email, address, hours | `src/data/site.ts` |
| Products, categories, specs | `src/data/products.ts` |
| Pack photos | `src/assets/products/<product id>.webp` |
| Colours and type | `src/index.css` |

Pack photos come from the company brochure, enlarged for screens. To replace one, save the new photo as a transparent `.webp` with the same file name. Product names and logos belong to their brands. The typeface is Sora (SIL Open Font License).
