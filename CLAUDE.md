# Buzziwah website

React 18 + Vite 5 SPA, deployed on Vercel. Tailwind 3 is installed (`src/index.css`); most styling is still plain CSS files per page.

## Layout
- Routing: custom switch on `window.location.pathname` in `src/App.jsx` (no React Router). A new route must also be added to `STATIC_PAGES` in `scripts/prerender.js` and `PAGE_SEO` in `src/seo/useSEO.js`, or the build fails.
- Pages: one folder per page in `src/` (`about/`, `seo/`, `social-media/`, ...), entry `index.jsx`.
- Homepage: `src/home/index.jsx` composes the section components in `src/home/`.
- `src/home/Home.css` is a shared stylesheet, also used by About, Video Production and other pages. Don't assume a rule there is homepage-only.
- Build: `npm run build` = image optimisation, `vite build`, then `scripts/prerender.js` (static HTML, sitemap.xml, llms.txt).

## Adding a blog post
1. Copy any file in `src/blogs/posts/` to `src/blogs/posts/<slug>.jsx` and edit it (title, seoTitle, slug, date, readTime, category, image, description, content).
2. Import it at the top of `src/blogs/posts/index.js` and add it to `BLOGS_DATA` as the first entry (order = homepage order, newest first).
3. Put the image in `public/blog_imgs/`.
Don't read the other posts; `BlogPost.jsx`, `BlogsList.jsx` and `prerender.js` pick it up automatically.

## Styling direction
- New or rewritten sections: use Tailwind utility classes in the JSX, not new CSS files.
- When converting a section to Tailwind, delete its old CSS rules afterwards.
