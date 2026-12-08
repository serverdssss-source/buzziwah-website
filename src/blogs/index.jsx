/* eslint-disable react/prop-types */
import { useEffect } from "react";
import "./Blogs.css";
import { optimizedBlogImage, fallbackToOriginal } from "./blogImage";

import { BLOGS_DATA } from "./posts";

export { BLOGS_DATA };


export default function BlogPage({ id }) {
  const blogId = id || "why-you-need-paid-media-marketing";
  const data = BLOGS_DATA[blogId] || BLOGS_DATA["why-you-need-paid-media-marketing"];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [blogId]);

  useEffect(() => {
    const originalBg = document.body.style.background;
    document.body.style.background = "#060811";
    return () => {
      document.body.style.background = originalBg;
    };
  }, []);

  return (
    <div className="blog-detail-root">
      {/* Background elements */}
      <div className="blogs-bg-glows">
        <div className="blogs-glow-primary" />
        <div className="blogs-glow-secondary" />
        <div className="blogs-grid-lines" />
      </div>

      <div className="blog-detail-container">
        {/* Back Button */}
        <div className="blog-back-bar">
          <a href="/blogs" className="blog-back-btn">
            <span className="blog-back-arrow">←</span> BACK TO ALL BLOGS
          </a>
        </div>

        {/* Header Block */}
        <header className="blog-detail-header">
          <div className="blog-detail-tags">
            <span className="blog-detail-time">{data.readTime}</span>
          </div>
          <h1 className="blog-detail-title">{data.title}</h1>

          {/* Author info */}
          <div className="blog-detail-author-row">
            <div>
              Published by <span className="blog-detail-author-name">{data.author}</span> on {data.date}
            </div>
          </div>
        </header>

        {/* Featured Image */}
        <div className="blog-detail-hero-frame">
          <div className="blog-detail-hero-glow" />
          <img src={optimizedBlogImage(data.image)} onError={fallbackToOriginal(data.image)} alt={data.title} className="blog-detail-hero-img" fetchpriority="high" />
        </div>

        {/* Article Body Content */}
        <article className="blog-content-body-wrap">
          {data.content}
        </article>

        {/* Bottom CTA Block */}
        <div className="blog-cta-box">
          <h3 className="blog-cta-title">Want to scale your digital presence?</h3>
          <p className="blog-cta-desc">
            Let&apos;s collaborate to build high-performance creative campaigns and paid media strategies that demand attention and drive real conversions.
          </p>
          <a href="/contact" className="blog-cta-btn">
            GET STARTED NOW
          </a>
        </div>

        {/* Related Posts */}
        {Object.keys(BLOGS_DATA).filter((key) => key !== blogId).length > 0 && (
          <section className="blogs-related-section">
            <h3>Related Articles</h3>
            <div className="blogs-grid">
              {Object.keys(BLOGS_DATA)
                .sort((a, b) => new Date(BLOGS_DATA[b].date) - new Date(BLOGS_DATA[a].date))
                .filter((key) => key !== blogId)
                .slice(0, 3)
                .map((key) => {
                  const item = BLOGS_DATA[key];
                  return (
                    <a href={`/blog/${key}`} key={key} className="blog-card">
                      <div className="blog-card-glow" />
                      <div className="blog-media-frame">
                        <span className="blog-category-pill">{item.category}</span>
                        <img src={optimizedBlogImage(item.image)} onError={fallbackToOriginal(item.image)} alt={item.title} className="blog-media" loading="lazy" decoding="async" />
                        <div className="blog-media-overlay" />
                      </div>
                      <div className="blog-card-content">
                        <div className="blog-card-meta">
                          <span>{item.date}</span>
                          <span className="dot" />
                          <span>{item.readTime}</span>
                        </div>
                        <h4 className="blog-card-title">{item.title}</h4>
                        <p className="blog-card-desc">{item.description}</p>
                        <div className="blog-card-link">
                          READ ARTICLE <span className="blog-card-link-arrow">→</span>
                        </div>
                      </div>
                    </a>
                  );
                })}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
