## Next Shop – Fake Store Demo

Small Next.js storefront using the Fake Store API. Features static generation
for product details, responsive UI with TailwindCSS, shared components, and SEO
tags.

## Stack
- Next.js 16 (Pages Router) + React 19
- TailwindCSS v4
- TypeScript

## Getting Started
1) Install dependencies  
```bash
npm install
```

2) Run the dev server  
```bash
npm run dev
```
Visit http://localhost:3000

3) Production build  
```bash
npm run build
npm start
```

## Project Structure
- `src/pages` – `/` home + `/products/[id]` product detail (SSG with fallback)
- `src/components` – Hero, SEO, product grid/cards
- `src/services` – Fake Store API helpers
- `src/styles` – global Tailwind setup

## API
- List: https://fakestoreapi.com/products
- Detail: https://fakestoreapi.com/products/:id

## Notes
- Uses `getStaticPaths` + `getStaticProps` for product detail, hourly ISR
- Next/Image configured for `fakestoreapi.com`
- Loading skeletons shown during fallback/static fetches
