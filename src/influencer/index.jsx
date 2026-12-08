/* eslint-disable react/prop-types */
import { useEffect, useRef, useState } from 'react';
import servicesData from '../servicesData.json';
import { BrandPage, H2, InViewVideo, Pill, StatsStrip } from '../components/brand';

const serviceConfig = servicesData['influencer'];

const STATS = [
  { end: 500, suffix: '+', label: 'Creator Partnerships' },
  { end: 45, suffix: 'M+', label: 'Total Reach' },
  { end: 8, suffix: 'x', label: 'Avg ROI for Brands' },
  { end: 92, suffix: '%', label: 'Campaign Accuracy' },
  { end: 3, suffix: 'x', label: 'Viral Rate' },
];

const PILLARS = [
  { icon: '🎯', label: 'Relevance First', desc: 'We match creators by niche, audience fit, and brand values — not just follower count.' },
  { icon: '🤝', label: 'End-to-End Managed', desc: 'From discovery and outreach to contracts, briefs, content review, and reporting.' },
  { icon: '📈', label: 'ROI Tracked', desc: 'Every collaboration is measured — reach, saves, clicks, and conversions.' },
];

// tiles loop a short, small preview; the full reel opens in the player
const VAIBHAV_REELS = [
  { label: 'High-Energy Workout', src: '/SERICES CONTENTS/VAIBHAV_FITNESS_1.mp4', preview: '/influencer/previews/vaibhav-1.mp4', views: '1.2M+' },
  { label: 'Form & Science', src: '/SERICES CONTENTS/VAIBHAV_FITNESS_2.mp4', preview: '/influencer/previews/vaibhav-2.mp4', views: '840K+' },
  { label: 'Routine Breakdown', src: '/SERICES CONTENTS/VAIBHAV_FITNESS_3.mp4', preview: '/influencer/previews/vaibhav-3.mp4', views: '1.5M+' },
  { label: 'Community Challenge', src: '/SERICES CONTENTS/VAIBHAV_FITNESS_4.mp4', preview: '/influencer/previews/vaibhav-4.mp4', views: '920K+' },
];

// creators shown as profile cards (no video)
const CREATORS = [
  {
    code: 'ST-03 // Tech & Adventure',
    brand: 'Buzziwah Collabs',
    name: 'Nikhil Goal',
    handle: 'nikhilgoal',
    role: 'Tech & Travel Explorer',
    stats: [['Reach', '480K+'], ['Engagement', '9.2%'], ['Saves', '12K+']],
    initials: 'N',
    tone: 'bg-white',
  },
  {
    code: 'ST-04 // Fashion',
    brand: 'Buzziwah Collabs',
    name: 'Mahira',
    handle: 'mahira',
    role: 'Fashion & Creative Director',
    stats: [['Total reach', '620K+'], ['Engagement', '12.8%']],
    initials: 'M',
    tone: 'bg-[#f3eeff]',
  },
  {
    code: 'ST-05 // Celebrity Wellness',
    brand: 'Fitness Factory',
    name: 'Shwetha Prasad',
    handle: 'shwethaprasad',
    role: 'Actor & Wellness Influencer',
    stats: [['Reach', '2.4M+'], ['Engagement', '11.5%'], ['Type', 'Celebrity']],
    initials: 'SP',
    tone: 'bg-[#2e1065] text-white',
  },
];

const SAMRAT_VIDEO = 'https://demo.sripadastudios.com/wp-content/uploads/2025/05/Samrat-food.mp4.mp4';

// the Buzziwah arrowhead (as in the logo / homepage arrow), drawn in code: two facets for a folded, 3D-ish look
const BuzzArrow = ({ className = '', light = '#a78bfa', dark = '#6d28d9' }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
    <path d="M21.5 2.5L2.5 9.2l8.6 3.7z" fill={light} />
    <path d="M21.5 2.5L11.1 12.9l3.7 8.6z" fill={dark} />
  </svg>
);

// creator card in the page's poster style: colour block with the big name on top, details and big stats below
const INFO_TONES = {
  purple: { top: 'bg-[#8b5cf6] text-white', pill: 'bg-white/20 text-white', arrow: ['#ffffff', '#d8ccff'] },
  lime: { top: 'bg-[#dff7bd] text-[#2e1065]', pill: 'bg-[#2e1065]/10 text-[#2e1065]', arrow: ['#8b5cf6', '#4c1d95'] },
  deep: { top: 'bg-[#4c1d95] text-white', pill: 'bg-white/15 text-white', arrow: ['#ecfccb', '#c6ef8c'] },
};

const InfoCard = ({ name, role, stats, tone = 'purple', children }) => {
  const t = INFO_TONES[tone];
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[clamp(20px,2.4vw,32px)] bg-white shadow-[0_24px_50px_-30px_rgba(46,16,101,0.6)]">
      <div className={`relative overflow-hidden px-[clamp(20px,2.4vw,30px)] pb-[clamp(18px,2vw,26px)] pt-[clamp(16px,1.8vw,22px)] ${t.top}`}>
        {/* soft blob in the corner */}
        <span aria-hidden="true" className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/10" />
        <h3 className="relative m-0 mt-[clamp(10px,1.4vw,18px)] flex items-end justify-between gap-3 text-[length:clamp(28px,3vw,42px)] font-extrabold leading-[0.92] tracking-[-0.04em]">
          <span>{name}</span>
          <BuzzArrow className="h-[0.8em] w-[0.8em] shrink-0" light={t.arrow[0]} dark={t.arrow[1]} />
        </h3>
      </div>
      <div className="flex flex-1 flex-col px-[clamp(20px,2.4vw,30px)] pb-[clamp(20px,2.4vw,30px)] pt-[clamp(16px,1.8vw,22px)]">
        <p className="m-0 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#8b5cf6]">{role}</p>
        {children}
        <div className="mt-auto grid gap-3 pt-5" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(118px, 1fr))' }}>
          {stats.map(([k, v]) => (
            <div key={k} className="min-w-0 rounded-[16px] bg-[#f1ecff] px-3 py-3">
              <span className={`block font-extrabold leading-none tracking-[-0.03em] text-[#4c1d95] ${stats.length > 2 ? 'text-[length:clamp(17px,1.5vw,22px)]' : 'text-[length:clamp(20px,2vw,28px)]'}`}>{v}</span>
              <span className="mt-1 block break-words text-[10px] font-bold uppercase tracking-[0.06em] text-[#6b6b7b]">{k}</span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};

// pop-up player for a reel
const VideoModal = ({ video, onClose }) => {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  return (
    <div role="dialog" aria-modal="true" aria-label={video.label} className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="relative w-full max-w-[min(420px,48vh)]" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-3 text-white">
          <span className="text-[18px] font-extrabold">{video.label}</span>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full border-none bg-[#adfa3b] text-[18px] font-bold text-[#0b0b0f]">✕</button>
        </div>
        <video src={video.src} className="block aspect-[9/16] w-full rounded-[20px] bg-black object-contain" controls autoPlay playsInline />
      </div>
    </div>
  );
};

const Collaborations = () => {
  const [playing, setPlaying] = useState(null);
  const reelsRef = useRef(null);
  const [ribbonIn, setRibbonIn] = useState(false);
  useEffect(() => {
    const el = reelsRef.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRibbonIn(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setRibbonIn(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="overflow-hidden bg-[#f1ecff] px-[5vw] py-[clamp(64px,8vw,120px)] text-[#4c1d95]">
      <div className="mx-auto max-w-[1200px]">
        {/* poster: headline in two halves around the photos */}
        <div className="grid items-center gap-[clamp(16px,2.4vw,32px)] sm:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="inline-block rounded-full bg-[#4c1d95] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">✦ Creator network ✦</span>
            <h2 className="m-0 mt-4 text-[length:clamp(48px,8vw,124px)] font-extrabold leading-[0.9] tracking-[-0.05em]">
              Collaborations
              <br />
              we did.
              <BuzzArrow className="ml-[0.15em] inline-block h-[0.6em] w-[0.6em] align-baseline" />
            </h2>
          </div>
          <div className="overflow-hidden rounded-[clamp(16px,1.8vw,24px)]">
            <img src={HERO_IMG} alt="Creators from the Buzziwah network" loading="lazy" className="block aspect-[16/10] w-full object-cover" />
          </div>
        </div>

        {/* Vaibhav's four co-brand reels: rounded tiles in a gentle arc; click to play in the pop-up */}
        <div ref={reelsRef} className="relative mt-[clamp(24px,3.4vw,48px)]">
        {/* full-width purple arched ribbon behind the reels (like the homepage ribbon) */}
        <svg aria-hidden="true" viewBox="0 0 1440 440" fill="none" className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[30.56vw] w-screen -translate-x-1/2 -translate-y-[42%]">
          {/* drawn from right to left each time the reels come into view */}
          <path
            d="M 1580 400 C 1110 90, 330 90, -140 400"
            stroke="#8b5cf6"
            strokeWidth="150"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1.1"
            style={{ strokeDashoffset: ribbonIn ? 0 : 1.1, transition: 'stroke-dashoffset 1.4s cubic-bezier(0.65,0,0.35,1)' }}
          />
        </svg>
        <div className="relative z-10 grid grid-cols-2 gap-[clamp(10px,1.6vw,22px)] sm:grid-cols-4">
          {VAIBHAV_REELS.map((r, i) => (
            <button
              key={r.src}
              type="button"
              onClick={() => setPlaying(r)}
              aria-label={`Play ${r.label}`}
              className={`group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-[clamp(16px,1.8vw,24px)] border-none bg-black p-0 shadow-[0_20px_44px_-26px_rgba(46,16,101,0.7)] ${['sm:translate-y-6', 'sm:translate-y-0', 'sm:translate-y-0', 'sm:translate-y-6'][i]}`}
            >
              <InViewVideo src={r.preview || r.src} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute bottom-3 right-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#8b5cf6] text-white transition-transform group-hover:scale-110">
                  <svg viewBox="0 0 24 24" className="h-[42%] w-[42%] fill-current" aria-hidden="true">
                    <path d="M8.5 5.2v13.6a1 1 0 0 0 1.5.86l10.5-6.8a1 1 0 0 0 0-1.72L10 4.34a1 1 0 0 0-1.5.86z" transform="translate(-2.2 0)" />
                  </svg>
                </span>
              </span>
            </button>
          ))}
        </div>
        </div>

        {/* description beside the food video */}
        <div className="mt-[clamp(40px,5vw,72px)] grid items-center gap-[clamp(16px,2.4vw,32px)] sm:grid-cols-[1fr_1.2fr]">
          <div className="overflow-hidden rounded-[clamp(16px,1.8vw,24px)] bg-black max-sm:order-last">
            <InViewVideo src={SAMRAT_VIDEO} className="block aspect-[16/10] w-full object-cover" />
          </div>
          <div>
            <p className="m-0 max-w-[460px] text-[length:clamp(15px,1.3vw,18px)] leading-relaxed text-[#4e4e63]">
              We scout, contract, and manage top-tier regional and national creators to weave your brand story directly into community culture.
            </p>
            <span className="mt-4 inline-block rounded-full bg-[#adfa3b] px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.12em] text-[#0b0b0f]">Active roster: 350+ creators</span>
          </div>
        </div>

        {/* the creators */}
        <div className="mt-[clamp(40px,5vw,72px)] grid gap-[clamp(16px,2vw,24px)] md:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-3">
            <InfoCard
              name="Vaibhav Srinivas"
              role="Fitness & Lifestyle Creator"
              stats={[['Aggregate reach', '4.8M+'], ['Engagement rate', '14.2%']]}
              tone="purple"
            />
          </div>
          <div className="lg:col-span-3">
            <InfoCard
              name="Bakasura Brahmana"
              role="Food & Culinary Storyteller"
              stats={[['Campaign reach', '850K+'], ['Engagement rate', '18.9%']]}
              tone="lime"
            >
              <div className="mb-4" />
            </InfoCard>
          </div>
          {CREATORS.map((c, k) => (
            <div key={c.name} className="lg:col-span-2">
              <InfoCard name={c.name} role={`${c.role} · @${c.handle}`} stats={c.stats} tone={['deep', 'purple', 'lime'][k]} />
            </div>
          ))}
        </div>

      </div>
      {playing && <VideoModal video={playing} onClose={() => setPlaying(null)} />}
    </section>
  );
};

// Reel wall: vertical reels in a tilted grid (columns × rows) on a purple band.
// Tiles show a still; hover plays the reel, click opens the player.
const SC = '/SERICES CONTENTS';
const PJ = '/PROJECTS HOME PAGE ';
const DS = 'https://demo.sripadastudios.com/wp-content/uploads/2025/05';
const REEL_WALL = [
  { label: 'Fitness Factory', src: `${SC}/FITNESS_INFOTAINMENT.mp4`, poster: 'fitness-infotainment' },
  { label: 'Samrat Restaurant', src: SAMRAT_VIDEO, poster: 'samrat-food' },
  { label: 'HearFon', src: `${PJ}/hearphon.mp4`, poster: 'hearphon' },
  { label: 'Photoshoot reel', src: `${SC}/PHOTOSHOOT_REEL.mp4`, poster: 'photoshoot-reel' },
  { label: 'Kovedaa', src: `${PJ}/kovedaa.mp4`, poster: 'kovedaa' },
  { label: 'WMN', src: `${PJ}/wmn.mp4`, poster: 'wmn' },
  { label: 'Explainer reel', src: `${SC}/EXPLAINER_REEL.mp4`, poster: 'explainer-reel' },
  { label: 'Tent Cinema', src: `${PJ}/tent cenima.mp4`, poster: 'tent-cenima' },
  { label: 'Aanya Hospital', src: `${PJ}/aanya.mp4`, poster: 'aanya' },
  { label: 'AI content reel', src: `${SC}/AI_CONTENT.mp4`, poster: 'ai-content' },
  { label: 'Fitness Factory: 64 plus', src: `${DS}/gym1-mp4.mp4`, poster: 'gym1' },
  { label: 'Lil Beez', src: `${DS}/lilbeez1-mp4-2.mp4`, poster: 'lilbeez1' },
  { label: 'Studio shoot', src: '/home page join .mp4', poster: 'home-join' },
  { label: 'Vaibhav: Form & Science', src: `${SC}/VAIBHAV_FITNESS_2.mp4`, poster: 'vaibhav-fitness-2' },
  { label: 'Vaibhav: Routine Breakdown', src: `${SC}/VAIBHAV_FITNESS_3.mp4`, poster: 'vaibhav-fitness-3' },
  { label: 'Vaibhav: Community Challenge', src: `${SC}/VAIBHAV_FITNESS_4.mp4`, poster: 'vaibhav-fitness-4' },
].map((r) => ({ ...r, poster: `/influencer/reels/${r.poster}.webp` }));
const WALL_COLS = Array.from({ length: REEL_WALL.length / 2 }, (_, c) => REEL_WALL.slice(c * 2, c * 2 + 2)); // 8 columns × 2 rows

const WallTile = ({ reel, onPlay }) => {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      onClick={() => onPlay(reel)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label={`Play ${reel.label}`}
      className="group relative block aspect-[9/16] w-[clamp(104px,10.5vw,170px)] cursor-pointer overflow-hidden rounded-[clamp(14px,1.6vw,24px)] border-none bg-black p-0 shadow-[0_30px_60px_-30px_rgba(20,6,50,0.8)] transition-transform duration-300 hover:-translate-y-1.5 max-sm:w-[27vw]"
    >
      <img src={reel.poster} alt="" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      {hover && <video src={reel.src} autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover" />}
      <span className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
      <span className="absolute bottom-2.5 left-2.5 grid h-8 w-8 place-items-center rounded-full bg-[#adfa3b] text-[#0b0b0f] transition-transform group-hover:scale-110">
        <svg viewBox="0 0 24 24" className="h-[42%] w-[42%] fill-current" aria-hidden="true">
          <path d="M8.5 5.2v13.6a1 1 0 0 0 1.5.86l10.5-6.8a1 1 0 0 0 0-1.72L10 4.34a1 1 0 0 0-1.5.86z" transform="translate(-1.4 0)" />
        </svg>
      </span>
    </button>
  );
};

const ReelWall = () => {
  const [playing, setPlaying] = useState(null);
  const sectionRef = useRef(null);
  const colRefs = useRef([]);

  // As the page scrolls, alternate columns slide opposite ways (one rises while its neighbour sinks).
  // The offset eases toward the scroll position, so the motion stays smooth; frames run only while
  // the section is on screen and the columns are still catching up.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const section = sectionRef.current;
    let raf = 0;
    let current = 0;
    let visible = false;
    const travel = () => (window.innerWidth < 640 ? 130 : 240); // total travel (px) across the scroll
    const target = () => {
      const r = section.getBoundingClientRect();
      const p = (window.innerHeight - r.top) / (window.innerHeight + r.height) - 0.5; // -0.5 → 0.5 while on screen
      return Math.max(-0.5, Math.min(0.5, p)) * travel();
    };
    const apply = () => {
      colRefs.current.forEach((el, c) => {
        if (el) el.style.transform = `translate3d(0, ${(c % 2 ? -1 : 1) * current}px, 0)`;
      });
    };
    const tick = () => {
      const t = target();
      current += (t - current) * 0.09;
      if (Math.abs(t - current) < 0.05) current = t;
      apply();
      raf = current !== t ? requestAnimationFrame(tick) : 0;
    };
    const start = () => { if (visible && !raf) raf = requestAnimationFrame(tick); };
    current = target();
    apply();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(section);
    window.addEventListener('scroll', start, { passive: true });
    window.addEventListener('resize', start);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', start);
      window.removeEventListener('resize', start);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[clamp(400px,40vw,580px)] overflow-hidden bg-[#8b5cf6] max-sm:h-[460px]">
      <h2 className="sr-only">Reels we made with creators</h2>

      {/* the wall: columns of reels, tilted, alternate columns dropped half a tile */}
      <div className="absolute left-1/2 top-1/2 flex w-max -translate-x-1/2 -translate-y-1/2 -rotate-[8deg] gap-[clamp(10px,1.2vw,20px)]">
        {WALL_COLS.map((col, c) => (
          <div key={c} className={c % 2 ? 'pt-[clamp(80px,8vw,130px)]' : ''}>
            <div ref={(el) => (colRefs.current[c] = el)} className="flex flex-col gap-[clamp(10px,1.2vw,20px)] will-change-transform">
              {col.map((r) => (
                <WallTile key={r.src} reel={r} onPlay={setPlaying} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {playing && <VideoModal video={playing} onClose={() => setPlaying(null)} />}
    </section>
  );
};

// Case studies banner, below the reel wall
const CaseStudiesBanner = () => (
  <section className="bg-[#f1ecff] px-[5vw] py-[clamp(40px,5vw,72px)]">
    <div className="mx-auto max-w-[1200px] flex flex-col items-start justify-between gap-6 rounded-[clamp(20px,2.4vw,32px)] bg-[#4c1d95] p-[clamp(24px,3.4vw,52px)] text-white md:flex-row md:items-center">
      <div>
        <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#adfa3b]">Measurable impact</span>
        <h3 className="m-0 mt-2 text-[length:clamp(24px,2.8vw,40px)] font-extrabold leading-none tracking-[-0.03em]">Case Studies & Creator ROI</h3>
        <p className="mb-0 mt-3 max-w-[520px] text-[15px] leading-relaxed text-white/75">
          See how our targeted influencer collaborations turned social clout into pure brand conversions and business scale.
        </p>
      </div>
      <a href="/case-studies" className="shrink-0 rounded-full bg-[#adfa3b] px-7 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.1em] text-[#0b0b0f] no-underline transition-transform hover:-translate-y-0.5">
        Know More →
      </a>
    </div>
  </section>
);

const HERO_IMG = '/creatives/web/lg/influencers-hero.webp';
const InfluencerHero = () => (
  <section className="relative overflow-hidden px-[5vw] pb-[clamp(36px,4vw,60px)] pt-[clamp(96px,8vw,116px)]">
    <img src={HERO_IMG} alt="" aria-hidden="true" fetchPriority="high" className="absolute inset-0 h-full w-full scale-110 object-cover" />
    <span aria-hidden="true" className="absolute inset-0 bg-[#2e1065]/15" />
    <div className="relative mx-auto max-w-[620px] -rotate-[1.5deg] rounded-[clamp(22px,2.6vw,36px)] bg-[#ede9fe] p-[clamp(12px,1.6vw,20px)] shadow-[0_40px_80px_-30px_rgba(20,6,50,0.6)]">
      <img src={HERO_IMG} alt="Creators from the Buzziwah network" width="1366" height="768" className="block aspect-[2/1] w-full rounded-[clamp(16px,2vw,26px)] object-cover" />
      <div className="px-[clamp(8px,1.6vw,22px)] pb-[clamp(6px,1vw,12px)] pt-[clamp(14px,1.8vw,22px)]">
        <Pill>✦ {serviceConfig.badge} ✦</Pill>
        <h1 className="m-0 mt-3 text-[length:clamp(34px,4.6vw,64px)] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#6d28d9]">
          {serviceConfig.title} {serviceConfig.accentTitle}
          <span className="sr-only"> Services in Bengaluru</span>
        </h1>
        <p className="mb-0 mt-3 max-w-[560px] text-[length:clamp(14px,1.2vw,17px)] font-medium leading-relaxed text-[#2e1065]">{serviceConfig.subtitle}</p>
      </div>
    </div>
  </section>
);

const InfluencerPage = () => (
  <BrandPage>
    <InfluencerHero />
    <StatsStrip stats={STATS} centered />

    {/* Credible collaborations: poster style, organic blob art with a phone up top, solid purple band below */}
    <section className="bg-[#f5f3ee] px-[clamp(12px,3vw,40px)] py-[clamp(36px,4.4vw,64px)]">
      <div className="mx-auto max-w-[1240px] overflow-hidden rounded-[clamp(24px,3vw,40px)]">
        {/* art panel */}
        <div className="relative h-[clamp(260px,24vw,340px)] overflow-hidden bg-[#adfa3b] max-sm:h-auto max-sm:py-10">
          <svg aria-hidden="true" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
            <g fill="#8b5cf6">
              <path d="M-40 140C60 40 210 20 300 90s60 190 170 220 250-60 300 30-40 210-170 250-330 30-430-40S-140 240-40 140z" />
              <path d="M760 -60c130-20 260 40 300 150s-30 170 40 240 190 40 200 160-120 170-260 150-170-120-270-170-200-90-180-220 40-290 170-310z" />
              <path d="M110 470c60-50 160-40 200 20s10 150-60 170-170-10-190-80 0-70 50-110z" />
            </g>
            <g fill="#6d28d9" opacity="0.55">
              <path d="M520 40c70-40 170-20 200 50s-20 140-90 150-150-20-170-80 0-90 60-120z" />
              <path d="M980 430c50-30 120-10 140 40s-10 110-70 120-110-20-120-70 10-60 50-90z" />
            </g>
            <g fill="none" stroke="#adfa3b" strokeWidth="26" strokeLinecap="round" opacity="0.9">
              <path d="M60 300c80-60 160 40 240-10s90-140 180-120" />
              <path d="M820 120c60 60 150 20 190 90s-20 140 50 190" />
            </g>
          </svg>

          {/* three cards with the pillars */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(14px,2vw,26px)] px-[4vw] max-sm:relative max-sm:inset-auto">
            <ul className="m-0 grid w-full max-w-[980px] list-none gap-[clamp(12px,1.8vw,24px)] p-0 sm:grid-cols-3">
              {PILLARS.map((p, i) => (
                <li
                  key={p.label}
                  className={`flex min-h-[clamp(160px,14vw,200px)] flex-col justify-between gap-4 rounded-[clamp(18px,2vw,26px)] bg-white p-[clamp(18px,2vw,26px)] max-sm:min-h-0 shadow-[0_30px_60px_-30px_rgba(20,6,50,0.7)] ${['sm:-rotate-3 sm:translate-y-3', 'sm:rotate-1 sm:-translate-y-3', 'sm:rotate-3 sm:translate-y-4'][i]}`}
                >
                  <span className="block text-[length:clamp(17px,1.6vw,22px)] font-extrabold uppercase leading-tight tracking-[-0.01em] text-[#0b0b0f]">{p.label}</span>
                  <span className="block text-[length:clamp(13px,1.1vw,15px)] leading-relaxed text-[#4e4e63]">{p.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* headline band */}
        <div className="grid items-end gap-[clamp(20px,3vw,48px)] bg-[#6d28d9] px-[clamp(22px,4.4vw,72px)] pb-[clamp(26px,3vw,44px)] pt-[clamp(24px,2.8vw,40px)] text-white lg:grid-cols-[1fr_1fr]">
          <div>
            <span className="inline-block rounded-full bg-[#adfa3b] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0b0b0f]">✦ Let&apos;s Make Some Buzzz ✦</span>
            <H2 className="mt-4 !text-[length:clamp(36px,4.4vw,64px)]">
              Credible
              <br />
              collaborations.
            </H2>
          </div>
          <div>
            <p className="m-0 text-[length:clamp(17px,1.5vw,21px)] font-semibold leading-relaxed">
              People trust people more than brands. And the right voice can make your brand feel{' '}
              <span className="text-[#adfa3b]">real, relatable and trusted.</span>
            </p>
            <p className="mb-0 mt-4 text-[15px] leading-relaxed text-white/80">
              We connect your brand with the right creators — not just based on reach, but <strong className="text-white">relevance and alignment.</strong> From
              identifying influencers to managing collaborations and content, we handle everything end-to-end.
            </p>
          </div>
        </div>
      </div>
    </section>

    <Collaborations />
    <ReelWall />
    <CaseStudiesBanner />
  </BrandPage>
);

export default InfluencerPage;
