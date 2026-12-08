import { FiArrowUpRight } from 'react-icons/fi';
import { BLOGS_DATA } from '../blogs/index';
import { optimizedBlogImage, fallbackToOriginal } from '../blogs/blogImage';

// Sticker labels slapped on each card (playful, Gen Z editorial)
const STICKERS = ['fresh drop ✦', 'must read', 'hot take 🔥'];
const CARD_TILTS = [-1.6, 1.2, -0.8];
const ACCENTS = ['#adfa3b', '#8b5cf6', '#ffffff'];

export const BlogCard = ({ id, data, index }) => (
  <a
    href={`/blog/${id}`}
    className="bz-card"
    style={{ '--tilt': `${CARD_TILTS[index % CARD_TILTS.length]}deg`, '--accent': ACCENTS[index % ACCENTS.length] }}
  >
    <div className="bz-media">
      <img src={optimizedBlogImage(data.image)} onError={fallbackToOriginal(data.image)} alt={data.title} loading="lazy" decoding="async" />
      <span className="bz-sticker">{STICKERS[index % STICKERS.length]}</span>
    </div>
    <div className="bz-body">
      <div className="bz-meta">
        {data.category && <span className="bz-chip">{data.category}</span>}
        <span>{data.readTime}</span>
      </div>
      <h3 className="bz-title">{data.title}</h3>
      <p className="bz-desc">{data.description}</p>
      <div className="bz-foot">
        <span className="bz-date">{data.date}</span>
        <span className="bz-go" aria-hidden="true">
          <FiArrowUpRight />
        </span>
      </div>
    </div>
  </a>
);

// Card styles, shared with the /blogs listing page
export const BLOG_CARD_CSS = `
        .bz-card {
          display: flex;
          flex-direction: column;
          border: 2.5px solid #0b0b0f;
          border-radius: 24px;
          background: #fff;
          color: #0b0b0f;
          text-decoration: none;
          overflow: hidden;
          box-shadow: 7px 7px 0 #0b0b0f;
          transform: rotate(var(--tilt));
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease;
        }

        .bz-card:hover {
          transform: rotate(0deg) translate(-4px, -6px);
          box-shadow: 12px 13px 0 #8b5cf6;
        }

        .bz-media {
          position: relative;
          aspect-ratio: 16 / 10;
          border-bottom: 2.5px solid #0b0b0f;
          overflow: hidden;
        }

        .bz-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }

        .bz-card:hover .bz-media img {
          transform: scale(1.06);
        }

        .bz-sticker {
          position: absolute;
          top: 14px;
          right: 14px;
          padding: 7px 13px;
          border: 2px solid #0b0b0f;
          border-radius: 999px;
          background: var(--accent);
          color: #0b0b0f;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.02em;
          transform: rotate(6deg);
          box-shadow: 3px 3px 0 #0b0b0f;
        }

        .bz-card:hover .bz-sticker {
          animation: bz-wiggle 0.45s ease;
        }

        .bz-body {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: 22px 24px 22px;
        }

        .bz-meta {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 14px;
          font-size: 13px;
          font-weight: 600;
          color: #4e4e63;
        }

        .bz-chip {
          padding: 4px 10px;
          border-radius: 8px;
          background: #0b0b0f;
          color: #adfa3b;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .bz-title {
          margin: 0 0 12px;
          font-size: clamp(20px, 1.6vw, 25px);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.02em;
        }

        .bz-desc {
          margin: 0 0 22px;
          font-size: 15px;
          line-height: 1.55;
          color: #4e4e63;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .bz-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
          padding-top: 16px;
          border-top: 2px dashed rgba(11, 11, 15, 0.25);
        }

        .bz-date {
          font-size: 13px;
          font-weight: 600;
          color: #4e4e63;
        }

        .bz-go {
          width: 44px;
          height: 44px;
          border: 2px solid #0b0b0f;
          border-radius: 50%;
          display: grid;
          place-items: center;
          background: #adfa3b;
          font-size: 20px;
          transition: transform 0.3s ease, background 0.2s;
        }

        .bz-card:hover .bz-go {
          transform: rotate(45deg);
          background: #8b5cf6;
          color: #fff;
        }

        @keyframes bz-wiggle {
          0%, 100% { transform: rotate(6deg); }
          30% { transform: rotate(-6deg) scale(1.08); }
          60% { transform: rotate(10deg); }
        }

`;

// "Latest from Buzziwah": header + three article cards. Chunky outlines, hard offset shadows, sticker tags
// and a wiggle on hover — the playful Gen Z editorial look, in the brand palette.
export default function BlogsSection() {
  const blogKeys = Object.keys(BLOGS_DATA).slice(0, 3);

  return (
    <section className="bz-section" aria-labelledby="bz-title">
      <style>{`
        .bz-section {
          position: relative;
          padding: 110px 5vw 120px;
          background: #f5f5f3;
          color: #0b0b0f;
          overflow: hidden;
        }

        .bz-inner {
          max-width: 1320px;
          margin: 0 auto;
        }

        .bz-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: 56px;
        }

        .bz-heading {
          margin: 0;
          font-size: clamp(42px, 6vw, 96px);
          font-weight: 800;
          line-height: 0.95;
          letter-spacing: -0.045em;
        }

        /* highlighter swipe behind a word */
        .bz-heading mark {
          position: relative;
          background: none;
          color: inherit;
          white-space: nowrap;
        }

        .bz-heading mark::before {
          content: '';
          position: absolute;
          left: -0.06em;
          right: -0.06em;
          bottom: 0.06em;
          height: 0.42em;
          z-index: -1;
          border-radius: 6px;
          background: #adfa3b;
          transform: rotate(-1.5deg);
        }

        .bz-heading .bz-spark {
          display: inline-block;
          margin-left: 0.12em;
          color: #8b5cf6;
          font-size: 0.6em;
          vertical-align: top;
          animation: bz-spin 6s linear infinite;
        }

        .bz-all {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 22px;
          border: 2.5px solid #0b0b0f;
          border-radius: 14px;
          background: #8b5cf6;
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
          box-shadow: 5px 5px 0 #0b0b0f;
          transition: transform 0.18s ease, box-shadow 0.18s ease;
        }

        .bz-all:hover {
          transform: translate(-2px, -2px);
          box-shadow: 7px 7px 0 #0b0b0f;
        }

        .bz-all:active {
          transform: translate(3px, 3px);
          box-shadow: 2px 2px 0 #0b0b0f;
        }

        .bz-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        ${BLOG_CARD_CSS}
        @keyframes bz-spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 1000px) {
          .bz-grid {
            grid-template-columns: 1fr;
            gap: 28px;
            max-width: 560px;
            margin: 0 auto;
          }
        }

        @media (max-width: 768px) {
          .bz-section {
            padding: 84px 18px 90px;
          }

          .bz-head {
            flex-direction: column;
            align-items: flex-start;
            margin-bottom: 36px;
          }

          .bz-heading {
            font-size: 12.5vw;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .bz-card,
          .bz-media img,
          .bz-go {
            transition: none;
          }

          .bz-heading .bz-spark,
          .bz-card:hover .bz-sticker {
            animation: none;
          }
        }
      `}</style>

      <div className="bz-inner">
        <header className="bz-head">
          <h2 id="bz-title" className="bz-heading">
            Latest from
            <br />
            <mark>Buzziwah</mark>
            <span className="bz-spark" aria-hidden="true">✦</span>
          </h2>
          <a href="/blogs" className="bz-all">
            View all articles <FiArrowUpRight />
          </a>
        </header>

        <div className="bz-grid">
          {blogKeys.map((key, i) => (
            <BlogCard key={key} id={key} data={BLOGS_DATA[key]} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
