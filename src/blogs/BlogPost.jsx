/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import { BLOGS_DATA } from './index';
import { optimizedBlogImage, fallbackToOriginal } from './blogImage';
import { BlogCard, BLOG_CARD_CSS } from '../home/BlogsSection';

const FALLBACK_ID = 'why-you-need-paid-media-marketing';

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 60);

// A single blog article, in the homepage theme: purple hero panel with the title + cover, then the article
// with a sticky "On this page" sidebar, then related posts as the homepage blog cards.
export default function BlogPost({ id }) {
  const blogId = BLOGS_DATA[id] ? id : FALLBACK_ID;
  const data = BLOGS_DATA[blogId];
  const articleRef = useRef(null);
  const [toc, setToc] = useState([]);
  const [activeId, setActiveId] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [blogId]);

  // light page: dark navbar logo/icons
  useEffect(() => {
    document.body.classList.add('nav-on-light');
    return () => document.body.classList.remove('nav-on-light');
  }, []);

  // Build "On this page" from the article's h2 headings
  useEffect(() => {
    const heads = [...(articleRef.current?.querySelectorAll('h2') || [])];
    heads.forEach((h, i) => {
      if (!h.id) h.id = `${slugify(h.textContent) || 'section'}-${i}`;
    });
    setToc(heads.map((h) => ({ id: h.id, text: h.textContent })));

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { rootMargin: '-20% 0px -70% 0px' }
    );
    heads.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [blogId]);

  // Reading progress bar
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = articleRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight * 0.6;
      setProgress(Math.min(Math.max(-r.top / Math.max(total, 1), 0), 1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [blogId]);

  const related = Object.keys(BLOGS_DATA)
    .filter((k) => k !== blogId)
    .sort((a, b) => {
      // same category first, then newest
      const sa = BLOGS_DATA[a].category === data.category ? 1 : 0;
      const sb = BLOGS_DATA[b].category === data.category ? 1 : 0;
      return sb - sa || new Date(BLOGS_DATA[b].date) - new Date(BLOGS_DATA[a].date);
    })
    .slice(0, 3);

  return (
    <div className="bp-root">
      <style>{`
        .bp-root {
          min-height: 100vh;
          padding: 110px 4vw 90px;
          background: #f5f5f3;
          color: #0b0b0f;
        }

        .bp-progress {
          position: fixed;
          top: 0;
          left: 0;
          z-index: 1000;
          height: 4px;
          width: 100%;
          background: #adfa3b;
          transform-origin: left;
        }

        .bp-wrap {
          max-width: 1240px;
          margin: 0 auto;
        }

        /* ── Hero ── */
        .bp-hero {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 40px;
          padding: 40px 44px;
          border-radius: 36px;
          background: #8b5cf6;
          color: #fff;
        }

        .bp-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 26px;
          padding: 9px 16px;
          border-radius: 999px;
          background: #fff;
          color: #0b0b0f;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
          transition: background 0.2s;
        }

        .bp-back:hover {
          background: #adfa3b;
        }

        .bp-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 18px;
        }

        .bp-tag {
          padding: 6px 13px;
          border-radius: 999px;
          background: #1b0a3f;
          color: #adfa3b;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .bp-tag.is-soft {
          background: rgba(255, 255, 255, 0.2);
          color: #fff;
        }

        .bp-title {
          margin: 0 0 26px;
          font-size: clamp(32px, 3.6vw, 56px);
          font-weight: 900;
          line-height: 1.02;
          letter-spacing: -0.035em;
        }

        .bp-by {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.85);
        }

        .bp-by b {
          color: #fff;
        }

        .bp-avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #1b0a3f;
          color: #adfa3b;
          font-size: 18px;
          font-weight: 900;
        }

        .bp-cover {
          position: relative;
          border-radius: 22px;
          overflow: hidden;
          background: #fff;
          padding: 8px;
          transform: rotate(2.5deg);
          box-shadow: 0 30px 60px -30px rgba(27, 10, 63, 0.75);
        }

        .bp-cover img {
          display: block;
          width: 100%;
          aspect-ratio: 16 / 10;
          object-fit: cover;
          border-radius: 15px;
        }

        /* ── Article + sidebar ── */
        .bp-body {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 300px;
          gap: 60px;
          align-items: start;
          margin-top: 64px;
        }

        .bp-article {
          max-width: 760px;
        }

        .bp-article .blog-content-body {
          font-size: 18px;
          font-weight: 400;
          line-height: 1.75;
          color: #2b2b3a;
        }

        .bp-article .blog-content-body p {
          margin: 0 0 24px;
        }

        .bp-article .blog-content-body h2 {
          position: relative;
          margin: 52px 0 18px;
          padding: 0 0 0 20px;
          border: none;
          font-size: clamp(24px, 2.4vw, 34px);
          font-weight: 900;
          line-height: 1.12;
          letter-spacing: -0.025em;
          text-transform: none;
          color: #0b0b0f;
          scroll-margin-top: 110px;
        }

        .bp-article .blog-content-body h2::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0.12em;
          bottom: 0.12em;
          width: 6px;
          border-radius: 6px;
          background: #adfa3b;
        }

        .bp-article .blog-content-body h3 {
          margin: 34px 0 12px;
          font-size: 22px;
          font-weight: 800;
          color: #6d28d9;
        }

        .bp-article .blog-content-body strong {
          color: #0b0b0f;
          font-weight: 800;
        }

        .bp-article .blog-content-body ul li::before {
          color: #8b5cf6;
        }

        .bp-article .blog-content-body ol li::marker {
          color: #8b5cf6;
        }

        .bp-article .blog-content-body a {
          color: #6d28d9;
          border-bottom: 2px solid #adfa3b;
        }

        .bp-article .blog-content-body a:hover {
          color: #0b0b0f;
          border-bottom-color: #8b5cf6;
        }

        .bp-article .blog-content-body blockquote {
          margin: 34px 0;
          padding: 22px 26px;
          border: none;
          border-radius: 22px 22px 22px 6px;
          background: #ece6fb;
          color: #1b0a3f;
          font-style: normal;
          font-weight: 600;
        }

        .bp-article .blog-content-body table {
          margin: 32px 0;
          border-radius: 18px;
          overflow: hidden;
          background: #fff;
        }

        .bp-article .blog-content-body th {
          background: #1b0a3f;
          color: #adfa3b;
        }

        .bp-article .blog-content-body th,
        .bp-article .blog-content-body td {
          border: 1px solid #ece6fb;
        }

        .bp-article .blog-content-body tr:nth-child(even) {
          background: #faf8ff;
        }

        .bp-article .blog-content-body hr {
          margin: 40px 0;
          border: 0;
          height: 2px;
          background: #ece6fb;
        }

        .bp-side {
          position: sticky;
          top: 110px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .bp-toc {
          padding: 22px 22px 18px;
          border-radius: 24px;
          background: #fff;
        }

        .bp-side-label {
          margin: 0 0 12px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: #8888a8;
        }

        .bp-toc ol {
          margin: 0;
          padding: 0;
          list-style: none;
          max-height: 46vh;
          overflow-y: auto;
        }

        .bp-toc a {
          display: block;
          padding: 8px 12px;
          border-radius: 12px;
          color: #4e4e63;
          font-size: 14px;
          font-weight: 600;
          line-height: 1.35;
          text-decoration: none;
          transition: background 0.2s, color 0.2s;
        }

        .bp-toc a:hover {
          background: #f3effe;
          color: #0b0b0f;
        }

        .bp-toc a.is-on {
          background: #ece6fb;
          color: #6d28d9;
        }

        .bp-cta {
          padding: 24px 22px;
          border-radius: 24px;
          background: #1b0a3f;
          color: #fff;
        }

        .bp-cta h3 {
          margin: 0 0 8px;
          font-size: 22px;
          font-weight: 900;
          line-height: 1.1;
          letter-spacing: -0.02em;
        }

        .bp-cta p {
          margin: 0 0 18px;
          font-size: 14px;
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.75);
        }

        .bp-cta a {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border-radius: 999px;
          background: #adfa3b;
          color: #0b0b0f;
          font-size: 14px;
          font-weight: 800;
          text-decoration: none;
          transition: background 0.2s;
        }

        .bp-cta a:hover {
          background: #fff;
        }

        /* ── Related ── */
        .bp-related {
          margin-top: 90px;
        }

        .bp-related h2 {
          margin: 0 0 36px;
          font-size: clamp(34px, 4vw, 60px);
          font-weight: 900;
          letter-spacing: -0.04em;
        }

        .bp-hl {
          position: relative;
          z-index: 0;
        }

        .bp-hl::before {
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

        .bp-related-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 34px 30px;
        }

        ${BLOG_CARD_CSS}

        @media (max-width: 1000px) {
          .bp-body {
            grid-template-columns: 1fr;
            gap: 40px;
          }

          .bp-side {
            position: static;
            order: -1;
          }

          .bp-toc {
            display: none;
          }

          .bp-related-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .bp-root {
            padding: 94px 14px 60px;
          }

          .bp-hero {
            grid-template-columns: 1fr;
            gap: 28px;
            padding: 24px 20px 28px;
            border-radius: 24px;
          }

          .bp-title {
            font-size: 8.5vw;
          }

          .bp-body {
            margin-top: 40px;
          }

          .bp-article .blog-content-body {
            font-size: 16.5px;
          }

          .bp-related-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="bp-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <div className="bp-wrap">
        <header className="bp-hero">
          <div>
            <a href="/blogs" className="bp-back">
              ← All articles
            </a>
            <div className="bp-tags">
              {data.category && <span className="bp-tag">{data.category}</span>}
              <span className="bp-tag is-soft">{data.readTime}</span>
            </div>
            <h1 className="bp-title">{data.title}</h1>
            <div className="bp-by">
              <span className="bp-avatar" aria-hidden="true">
                B
              </span>
              <span>
                By <b>{data.author || 'Buzziwah'}</b> · {data.date}
              </span>
            </div>
          </div>
          <div className="bp-cover">
            <img
              src={optimizedBlogImage(data.image)}
              onError={fallbackToOriginal(data.image)}
              alt={data.title}
              fetchPriority="high"
            />
          </div>
        </header>

        <div className="bp-body">
          <article className="bp-article" ref={articleRef}>
            {data.content}
          </article>

          <aside className="bp-side">
            {toc.length > 1 && (
              <div className="bp-toc" role="navigation" aria-label="On this page">
                <p className="bp-side-label">On this page</p>
                <ol>
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className={activeId === t.id ? 'is-on' : ''}>
                        {t.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            <div className="bp-cta">
              <h3>Want results like this?</h3>
              <p>We build campaigns, content and websites that actually convert.</p>
              <a href="/contact">Let&apos;s talk →</a>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="bp-related" aria-labelledby="bp-related-title">
            <h2 id="bp-related-title">
              Keep <span className="bp-hl">reading</span>
            </h2>
            <div className="bp-related-grid">
              {related.map((key, i) => (
                <BlogCard key={key} id={key} data={BLOGS_DATA[key]} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
