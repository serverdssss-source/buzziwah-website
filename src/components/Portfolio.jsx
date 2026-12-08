/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';

// Editorial portfolio pieces shared by service pages (Social Media, Content Solutions):
// a work tile with a "Brand — what we did" caption, a stat pill for the media, and a click-to-play video.

export const Stat = ({ children }) => (
  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#2e1065] backdrop-blur">
    {children}
  </span>
);

export const Work = ({ brand, title, desc, children, className = '' }) => (
  <figure className={`group m-0 ${className}`}>
    <div className="relative overflow-hidden rounded-[clamp(18px,1.8vw,26px)] bg-[#2e1065] shadow-[0_22px_44px_-30px_rgba(20,6,50,0.6)]">
      {children}
    </div>
    <figcaption className="mt-3 max-w-[440px] text-[14px] leading-snug text-[#6b6b7b]">
      <span className="font-extrabold text-[#0b0b0f]">{brand}</span> — {title}. {desc}
    </figcaption>
  </figure>
);

export const mediaCls = 'w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]';

// click-to-play video: shows a poster frame and loads nothing until played; pauses itself when scrolled away.
// Reels stay 9:16 so the whole frame shows; landscape videos (vertical=false) keep 16:9.
export const ReelVideo = ({ src, poster, label, vertical = true }) => {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      // only one video plays at a time
      document.querySelectorAll('video[data-reel]').forEach((o) => o !== v && o.pause());
      v.play().catch(() => {});
    } else v.pause();
  };
  return (
    <div className={`relative w-full bg-black ${vertical ? 'aspect-[9/16]' : 'aspect-video'}`}>
      <video
        ref={ref}
        data-reel
        src={src}
        poster={poster}
        preload="none"
        playsInline
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onClick={toggle}
        className="h-full w-full cursor-pointer object-contain"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}
        className={`absolute grid place-items-center rounded-full bg-white/90 text-[#2e1065] shadow-[0_10px_24px_-10px_rgba(20,6,50,0.7)] backdrop-blur transition-all duration-300 hover:scale-105 hover:bg-white ${
          playing ? 'bottom-3 right-3 h-10 w-10' : 'left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2'
        }`}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg>
        )}
      </button>
    </div>
  );
};


// YouTube video: thumbnail + play button, loads the player only once clicked
export const YouTubeTile = ({ id, title }) => {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video w-full bg-black">
      {on ? (
        <iframe
          title={title}
          src={`https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
          className="h-full w-full border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} aria-label={`Play ${title}`} className="absolute inset-0 cursor-pointer border-none bg-transparent p-0">
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" className={`h-full ${mediaCls}`} />
          <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#2e1065] shadow-[0_10px_24px_-10px_rgba(20,6,50,0.7)] backdrop-blur transition-transform duration-300 hover:scale-105">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
};

// a live website in a light browser frame; the iframe loads by itself as it scrolls near the screen
export const LiveSite = ({ src, title }) => (
  <div className="bg-white">
    <div className="flex items-center gap-1.5 bg-[#f3eeff] px-3 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-[#8b5cf6]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#c4b5fd]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#ddd6fe]" />
      <span className="ml-2 truncate text-[11px] font-semibold text-[#6b6b7b]">{src.replace(/^https?:\/\//, '')}</span>
    </div>
    <div className="relative h-[clamp(240px,24vw,330px)] bg-[#fbfaff]">
      <iframe title={title} src={src} loading="lazy" className="h-full w-full border-none" />
    </div>
  </div>
);

// true once (and while) the element is on screen; reduced-motion users get true straight away
export const useInView = (threshold = 0.25) => {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, on];
};

// rise from below into place, staggered by i
export const riseIn = (on, i, dist = 80) => ({
  translate: on ? '0 0' : `0 ${dist}px`,
  opacity: on ? 1 : 0,
  transition: `translate 800ms cubic-bezier(0.22,1,0.36,1) ${on ? i * 90 : 0}ms, opacity 500ms ease ${on ? i * 90 : 0}ms, transform 300ms`,
});
