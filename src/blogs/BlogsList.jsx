/* eslint-disable react/prop-types */
import { useEffect, useMemo, useState } from 'react';
import { BLOGS_DATA } from './index';
import { BlogCard, BLOG_CARD_CSS } from '../home/BlogsSection';
import { optimizedBlogImage, fallbackToOriginal } from './blogImage';

// Page numbers to show: first, last, and the current page's neighbours; null marks a "…" gap
const pageList = (current, count) => {
  if (count <= 7) return Array.from({ length: count }, (_, n) => n);
  const keep = new Set([0, count - 1, current - 1, current, current + 1]);
  const out = [];
  for (let n = 0; n < count; n++) {
    if (keep.has(n)) out.push(n);
    else if (out[out.length - 1] !== null) out.push(null);
  }
  return out;
};

export default function BlogsList() {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(0);
  const [cols, setCols] = useState(3);

  // 3 rows per page: page size follows the grid's column count (3 / 2 / 1)
  useEffect(() => {
    const update = () => setCols(window.innerWidth <= 768 ? 1 : window.innerWidth <= 1000 ? 2 : 3);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    // light page: switch the navbar's white logo/icons to the dark versions
    document.body.classList.add('nav-on-light');
    return () => document.body.classList.remove('nav-on-light');
  }, []);

  const sorted = useMemo(
    () => Object.keys(BLOGS_DATA).sort((a, b) => new Date(BLOGS_DATA[b].date) - new Date(BLOGS_DATA[a].date)),
    []
  );

  const q = query.trim().toLowerCase();
  const filtered = sorted.filter((key) => {
    const b = BLOGS_DATA[key];
    const inQuery =
      !q ||
      b.title.toLowerCase().includes(q) ||
      b.description.toLowerCase().includes(q) ||
      b.category.toLowerCase().includes(q);
    return inQuery;
  });

  const perPage = cols * 2; // 2 rows per page
  const pageCount = Math.max(1, Math.ceil(filtered.length / perPage));
  const current = Math.min(page, pageCount - 1);
  const pageItems = filtered.slice(current * perPage, current * perPage + perPage);

  // back to page 1 whenever the search changes
  useEffect(() => setPage(0), [query, cols]);

  const goTo = (n) => {
    setPage(n);
    document.getElementById('articles')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const latestKey = sorted[0];
  const latest = BLOGS_DATA[latestKey];

  return (
    <div className="pb-root">
      <style>{`
        .pb-root {
          min-height: 100vh;
          padding: 110px 4vw 90px;
          background: #f5f5f3;
          color: #0b0b0f;
        }

        .pb-wrap {
          max-width: 1320px;
          margin: 0 auto;
        }

        /* ── Hero: brand-purple panel, latest post on the left, headline card on the right ── */
        .pb-hero {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
          padding: 22px;
          border-radius: 36px;
          background: #8b5cf6;
        }

        .pb-feature {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px 26px;
        }

        .pb-feature-card {
          position: relative;
          display: block;
          width: min(100%, 380px);
          border-radius: 22px;
          overflow: hidden;
          background: #fff;
          transform: rotate(-3deg);
          box-shadow: 0 30px 60px -30px rgba(27, 10, 63, 0.7);
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        .pb-feature-card:hover {
          transform: rotate(0deg) translateY(-6px);
        }

        .pb-feature-card img {
          display: block;
          width: 100%;
          aspect-ratio: 16 / 10;
          object-fit: cover;
        }

        .pb-feature-sticker {
          position: absolute;
          top: 14px;
          right: 14px;
          padding: 7px 13px;
          border-radius: 999px;
          background: #adfa3b;
          color: #0b0b0f;
          font-size: 12px;
          font-weight: 800;
          transform: rotate(6deg);
        }

        .pb-feature-title {
          margin: 0;
          padding: 16px 20px 18px;
          font-size: 17px;
          font-weight: 800;
          line-height: 1.25;
          color: #0b0b0f;
        }

        /* chat bubbles around the featured post */
        .pb-bubble {
          position: absolute;
          z-index: 2;
          max-width: 250px;
          padding: 12px 16px;
          border-radius: 18px 18px 18px 4px;
          background: #fff;
          color: #0b0b0f;
          font-size: 14px;
          font-weight: 600;
          line-height: 1.4;
          box-shadow: 0 14px 30px -18px rgba(27, 10, 63, 0.6);
          animation: pb-float 5s ease-in-out infinite;
        }

        .pb-bubble-1 {
          top: 4%;
          left: 2%;
        }

        .pb-bubble-2 {
          right: 2%;
          bottom: 6%;
          border-radius: 18px 18px 4px 18px;
          background: #1b0a3f;
          color: #fff;
          animation-delay: 1.5s;
        }

        .pb-bubble-2 b {
          color: #adfa3b;
        }

        .pb-head {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 20px;
          padding: 24px 30px 22px;
          border-radius: 26px;
          background: #ffffff;
        }

        .pb-brand {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .pb-brand img {
          width: 140px;
          height: auto;
          filter: brightness(0);
        }

        .pb-brand span {
          padding: 9px 18px;
          border-radius: 999px;
          background: #1b0a3f;
          color: #adfa3b;
          font-size: 13px;
          font-weight: 800;
        }

        /* headline words as pills, like chat replies */
        .pb-headline {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          margin: 0;
          font-size: clamp(32px, 3.4vw, 54px);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -0.035em;
          text-transform: uppercase;
        }

        .pb-headline > span {
          padding: 0.1em 0.32em 0.14em;
          border-radius: 999px;
          background: #ece6fb;
        }

        .pb-headline > span.is-lime {
          background: #adfa3b;
        }

        .pb-headline > span.is-ink {
          background: #1b0a3f;
          color: #fff;
        }

        .pb-headline .pb-go {
          display: grid;
          place-items: center;
          width: 1.08em;
          height: 1.08em;
          padding: 0;
          background: #8b5cf6;
          color: #adfa3b;
          font-size: 0.7em;
        }

        .pb-actions {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .pb-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 15px 26px;
          border-radius: 999px;
          background: #0b0b0f;
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s, color 0.2s;
        }

        .pb-btn:hover {
          background: #adfa3b;
          color: #0b0b0f;
        }

        .pb-link {
          color: #6d28d9;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          border-bottom: 2px solid #adfa3b;
          padding-bottom: 2px;
        }

        .pb-buzz {
          display: flex;
          align-items: center;
          cursor: pointer;
          user-select: none;
          padding: 4px 0;
        }

        .pb-buzz span {
          width: 48px;
          height: 48px;
          margin-left: -10px;
          border: 3.5px solid #ffffff;
          border-radius: 50%;
          display: grid;
          place-items: center;
          font-family: inherit;
          font-size: 19px;
          font-weight: 900;
          letter-spacing: -0.02em;
          box-shadow: 0 4px 14px rgba(11, 11, 15, 0.12);
          position: relative;
          cursor: pointer;
          transform-origin: center center;
          transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease, filter 0.2s ease;
        }

        /* 4 distinct vibrant brand colors for B - U - Z - Z */
        .pb-buzz span:nth-child(1) {
          margin-left: 0;
          background: #adfa3b;
          color: #0b0b0f;
          z-index: 1;
        }

        .pb-buzz span:nth-child(2) {
          background: #8b5cf6;
          color: #ffffff;
          z-index: 2;
        }

        .pb-buzz span:nth-child(3) {
          background: #ff3b69;
          color: #ffffff;
          z-index: 3;
        }

        .pb-buzz span:nth-child(4) {
          background: #0b0b0f;
          color: #adfa3b;
          z-index: 4;
        }

        /* Hovering the group triggers a wave wiggle across all letters */
        .pb-buzz:hover span {
          animation: pb-wiggle 0.75s ease-in-out infinite;
        }

        .pb-buzz:hover span:nth-child(1) { animation-delay: 0s; }
        .pb-buzz:hover span:nth-child(2) { animation-delay: 0.1s; }
        .pb-buzz:hover span:nth-child(3) { animation-delay: 0.2s; }
        .pb-buzz:hover span:nth-child(4) { animation-delay: 0.3s; }

        /* Direct hover on an individual letter lifts it with tailored colorful glow and active wiggle */
        .pb-buzz span:hover {
          z-index: 10 !important;
          animation: pb-wiggle 0.45s ease-in-out infinite !important;
          filter: brightness(1.05);
        }

        .pb-buzz span:nth-child(1):hover {
          box-shadow: 0 10px 24px rgba(173, 250, 59, 0.65);
        }

        .pb-buzz span:nth-child(2):hover {
          box-shadow: 0 10px 24px rgba(139, 92, 246, 0.6);
        }

        .pb-buzz span:nth-child(3):hover {
          box-shadow: 0 10px 24px rgba(255, 59, 105, 0.6);
        }

        .pb-buzz span:nth-child(4):hover {
          box-shadow: 0 10px 24px rgba(11, 11, 15, 0.55);
        }

        @keyframes pb-wiggle {
          0%, 100% {
            transform: translateY(0) rotate(0deg) scale(1);
          }
          18% {
            transform: translateY(-6px) rotate(-16deg) scale(1.14);
          }
          36% {
            transform: translateY(2px) rotate(14deg) scale(1.1);
          }
          54% {
            transform: translateY(-4px) rotate(-10deg) scale(1.08);
          }
          72% {
            transform: translateY(1px) rotate(8deg) scale(1.04);
          }
          88% {
            transform: translateY(-1px) rotate(-3deg) scale(1.01);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .pb-buzz:hover span {
            animation: none;
          }
        }

        /* ── Intro + search + filters ── */
        .pb-intro {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 30px;
          margin: 64px 0 40px;
        }

        .pb-intro h2 {
          margin: 0;
          max-width: 760px;
          font-size: clamp(34px, 4vw, 64px);
          font-weight: 900;
          line-height: 0.98;
          letter-spacing: -0.04em;
        }

        .pb-hl {
          position: relative;
          z-index: 0;
          white-space: nowrap;
        }

        .pb-hl::before {
          content: '';
          position: absolute;
          left: -0.05em;
          right: -0.05em;
          bottom: 0.06em;
          height: 0.4em;
          z-index: -1;
          border-radius: 6px;
          background: #adfa3b;
          transform: rotate(-1.5deg);
        }

        .pb-purple {
          color: #8b5cf6;
        }

        .pb-search {
          position: relative;
          flex-shrink: 0;
          width: min(330px, 100%);
        }

        .pb-search input {
          width: 100%;
          padding: 15px 46px 15px 22px;
          border: none;
          border-radius: 999px;
          background: #ffffff;
          color: #0b0b0f;
          font-size: 15px;
          outline: none;
          box-shadow: 0 14px 30px -24px rgba(40, 20, 73, 0.5);
        }

        .pb-search input:focus {
          box-shadow: 0 0 0 3px #8b5cf6;
        }

        .pb-search svg {
          position: absolute;
          right: 18px;
          top: 50%;
          transform: translateY(-50%);
          color: #8b5cf6;
        }

        /* cards: same as the homepage "Latest from Buzziwah" section */
        .pb-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 34px 30px;
        }

        ${BLOG_CARD_CSS}

        .pb-side {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 14px;
          flex-shrink: 0;
        }

        .pb-pages {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          justify-content: flex-end;
        }

        .pb-page {
          min-width: 40px;
          height: 40px;
          padding: 0 14px;
          border: none;
          border-radius: 999px;
          background: #ece6fb;
          color: #0b0b0f;
          font-size: 15px;
          font-weight: 800;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }

        .pb-page:hover:not(:disabled) {
          background: #e3dafa;
        }

        .pb-page.is-on {
          background: #8b5cf6;
          color: #fff;
        }

        .pb-page-step {
          background: #0b0b0f;
          color: #fff;
        }

        .pb-page-step:hover:not(:disabled) {
          background: #adfa3b;
          color: #0b0b0f;
        }

        .pb-gap {
          display: grid;
          place-items: center;
          min-width: 24px;
          color: #8888a8;
          font-weight: 800;
        }

        .pb-page:disabled {
          opacity: 0.35;
          cursor: default;
        }

        .pb-empty {
          padding: 60px 20px;
          text-align: center;
          color: #4e4e63;
        }

        @keyframes pb-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }

        @media (max-width: 1000px) {
          .pb-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .pb-root {
            padding: 94px 14px 60px;
          }

          .pb-hero {
            grid-template-columns: 1fr;
            padding: 12px;
            border-radius: 24px;
          }

          .pb-feature {
            padding: 54px 8px 60px;
          }

          .pb-head {
            padding: 24px 20px;
            gap: 24px;
          }

          .pb-headline {
            font-size: 10.5vw;
          }

          .pb-side {
            align-items: stretch;
          }

          .pb-pages {
            justify-content: flex-start;
          }

          .pb-intro {
            flex-direction: column;
            align-items: stretch;
            margin-top: 56px;
          }

          .pb-intro h2 {
            font-size: 10vw;
          }

          .pb-grid {
            grid-template-columns: 1fr;
            gap: 26px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .pb-bubble {
            animation: none;
          }
        }
      `}</style>

      <div className="pb-wrap">
        <section className="pb-hero">
          <div className="pb-feature">
            <span className="pb-bubble pb-bubble-1" aria-hidden="true">
              Any new reads this week? 👀
            </span>
            <a className="pb-feature-card" href={`/blog/${latestKey}`}>
              <img src={optimizedBlogImage(latest.image)} onError={fallbackToOriginal(latest.image)} alt={latest.title} decoding="async" />
              <span className="pb-feature-sticker">fresh drop ✦</span>
              <p className="pb-feature-title">{latest.title}</p>
            </a>
          </div>

          <div className="pb-head">
            <div className="pb-brand">
              <img src="/buzziwah-logo-wordmark.webp" alt="Buzziwah" width="1200" height="298" />
              <span>Journal</span>
            </div>

            <h1 className="pb-headline">
              <span>Read.</span>
              <span className="is-lime">Learn.</span>
              <span className="pb-go" aria-hidden="true">→</span>
              <span className="is-ink">Grow.</span>
              <span>Repeat.</span>
              <span className="sr-only"> — the Buzziwah digital marketing blog</span>
            </h1>

            <div className="pb-actions">
              <a className="pb-btn" href={`/blog/${latestKey}`}>
                Read the latest →
              </a>
              <a className="pb-link" href="#articles">
                Browse all
              </a>
            </div>

            <div className="pb-buzz" aria-hidden="true">
              <span>B</span>
              <span>U</span>
              <span>Z</span>
              <span>Z</span>
            </div>
          </div>
        </section>

        <div className="pb-intro" id="articles">
          <h2>
            We write about <span className="pb-hl">growth</span> &amp; <span className="pb-purple">content</span>.
          </h2>
          <div className="pb-side">
          <label className="pb-search">
            <span className="sr-only">Search articles</span>
            <input type="search" placeholder="Search articles…" value={query} onChange={(e) => setQuery(e.target.value)} />
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </label>
            {filtered.length > perPage && (
              <div className="pb-pages" role="navigation" aria-label="Blog pages">
                <button type="button" className="pb-page pb-page-step" onClick={() => goTo(current - 1)} disabled={current === 0}>
                  ← Prev
                </button>
                {pageList(current, pageCount).map((n, k) =>
                  n === null ? (
                    <span key={`gap-${k}`} className="pb-gap" aria-hidden="true">
                      …
                    </span>
                  ) : (
                    <button
                      key={n}
                      type="button"
                      className={`pb-page ${n === current ? 'is-on' : ''}`}
                      aria-current={n === current ? 'page' : undefined}
                      onClick={() => goTo(n)}
                    >
                      {n + 1}
                    </button>
                  )
                )}
                <button
                  type="button"
                  className="pb-page pb-page-step"
                  onClick={() => goTo(current + 1)}
                  disabled={current === pageCount - 1}
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>


        {filtered.length ? (
          <div className="pb-grid">
            {pageItems.map((key, i) => (
              <BlogCard key={key} id={key} data={BLOGS_DATA[key]} index={current * perPage + i} />
            ))}
          </div>
        ) : null}


        {filtered.length ? null : (
          <p className="pb-empty">
            No articles match &ldquo;{query}&rdquo;. Try another word.
          </p>
        )}
      </div>
    </div>
  );
}
