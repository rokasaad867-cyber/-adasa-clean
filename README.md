# عدسة | Adasa

An Arabic, RTL photography blog built with React and Vite for a Route Academy assignment. The interface follows the supplied homepage screenshot and the [reference site](https://adasa-psi.vercel.app/).

## Features

- Responsive home, blog, article, about, privacy, terms, and 404 pages
- Client-side routing with dynamic article URLs
- Instant search across titles, summaries, authors, categories, and article content
- Category filtering, six articles per page, numbered pagination, and previous/next controls
- Grid and list views that keep the current search and category
- Related articles and accessible navigation
- Vercel SPA rewrite for refreshing nested routes

## Technologies

React, Vite, JavaScript, React Router DOM, Tailwind CSS, Lucide React, and local JSON.

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. For a production check, run `npm run build` and `npm run preview`.

## Adding the original article data

The supplied `src/data/posts.json` contains 28 original Arabic posts in a root `posts` array, plus categories and site information. `src/data/posts.js` prepares those fields for the UI. Article content stays in JSON, not in page components. Original image URLs remain in the JSON; optimized local copies used by the site live in `public/images`.

## Project structure

```text
src/
  assets/       Static assets
  components/   Shared UI controls and cards
  data/         Local JSON and data adapter
  hooks/        Scroll-to-top hook
  layouts/      Shared navbar/footer layout
  pages/        Routed pages
```

Deploy the repository to Vercel with the Vite preset. `vercel.json` routes all paths to the React app.
