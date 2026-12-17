# Camber Media

Landing page for Camber Media — sustainable growth infrastructure for premium publishers.

Built with Next.js, React, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project structure

```
src/
├── app/
│   ├── globals.css      # Brand colors & global styles
│   ├── layout.tsx       # Root layout, fonts, metadata
│   └── page.tsx         # Landing page composition
└── components/
    ├── brand/           # Logo & hero graphic
    ├── layout/          # Header & footer
    └── sections/        # Page sections
```

## Scripts

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Production build         |
| `npm run lint`  | Run ESLint               |

`npm run build` writes the finished site as plain files to `out/`. To preview it locally, run `npx serve out`.

## Hosting

The site is hosted on GitHub Pages. Every change to `main` is built and published automatically by `.github/workflows/deploy.yml`.
