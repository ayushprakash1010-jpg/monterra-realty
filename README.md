# MONTERRA REALTY

Static web platform for **MONTERRA REALTY**, a Mumbai-based real estate and property development advisory specialising in agricultural land, farmhouse development, and second homes across **Karjat**, **Pali**, and nearby Maharashtra countryside destinations.

## Tech Stack

- **React 19 + TypeScript + Vite 8**
- **Tailwind CSS v4** (`Cormorant Garamond` display serif + `Plus Jakarta Sans` UI/body)
- **React Router DOM** (`/`, `/services`, `/properties`, `/contact`, `/privacy`)
- **Hostinger Static Hosting + FormSubmit Email Delivery** (`public/.htaccess`, `public/robots.txt`, `public/sitemap.xml`)

## Key Configuration Files

- **Contact & Office Details:** [`src/data/siteConfig.ts`](src/data/siteConfig.ts)
- **Editorial Copy & Services:** [`src/data/content.ts`](src/data/content.ts)
- **Property Listings:** [`src/data/properties.ts`](src/data/properties.ts)

## Local Development

```bash
npm install
npm run dev       # Start local dev server
npm run lint      # Run Oxlint checks
npm run build     # Type-check and build production bundle to dist/
npm run preview   # Preview production build locally
```
