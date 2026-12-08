/* eslint-disable react/prop-types */
import { useEffect, useId, useRef, useState } from 'react';
import servicesData from '../servicesData.json';
import FaqChat from '../home/FaqChat';
import { ReelVideo, Stat, Work, mediaCls } from '../components/Portfolio';
import {
  BrandPage, H1, Lead,
} from '../components/brand';
import { CREATIVES as ALL_CREATIVES } from '../creatives';

const serviceConfig = servicesData['social-media'];

const VECTORS = [
  { num: '01', title: 'Content Planning & Calendar', desc: 'Structured blueprints mapping every post and execution cycle. No guesswork — just a clear roadmap that keeps your brand consistent and active across every platform.', icon: '/social-media/vector_calendar.webp', tags: ['Strategy', 'Planning', 'Execution'] },
  { num: '02', title: 'Reels, Carousels & Creatives', desc: 'High-retention scroll stoppers custom tailored for each platform. Every frame designed to hold attention, trigger saves, and drive shares.', icon: '/social-media/vector_creatives.webp', tags: ['Reels', 'Design', 'Creatives'] },
  { num: '03', title: 'Captions & Copywriting', desc: 'Hook-driven text optimized for conversation and conversions. Words that stop the scroll, spark emotion, and move your audience to act.', icon: '/social-media/vector_copywriting.webp', tags: ['Copy', 'Hooks', 'CTA'] },
  { num: '04', title: 'Posting & Scheduling', desc: 'Precision posting aligned with your peak audience activity cycles. Right content, right time — every single day without fail.', icon: '/social-media/vector_scheduling.webp', tags: ['Scheduling', 'Timing', 'Automation'] },
  { num: '05', title: 'Community Management', desc: 'Automated & active comment and DM nurturing to scale trust. Every reply, reaction, and conversation is an opportunity to deepen brand loyalty.', icon: '/social-media/vector_community.webp', tags: ['Engagement', 'DMs', 'Trust'] },
  { num: '06', title: 'Trend-Based Content', desc: 'Agile piggybacking on active memes, audios, and subcultures. We move fast so your brand stays culturally relevant and always in the conversation.', icon: '/social-media/vector_trends.webp', tags: ['Trends', 'Culture', 'Viral'] },
  { num: '07', title: 'Performance & Insights', desc: "Data-backed reports explaining engagement metrics and growth. Clear numbers that tell the story of what's working and where to push harder.", icon: '/social-media/vector_insights.webp', tags: ['Analytics', 'Reports', 'Growth'] },
  { num: '08', title: 'Platform Management', desc: "Complete channel oversight on Instagram, YouTube, and beyond. We handle every aspect of your digital presence so you never have to worry about what's going live.", icon: '/social-media/vector_platforms.webp', tags: ['Instagram', 'YouTube', 'LinkedIn'] },
];

const TENT = [1, 2, 3, 4, 5, 6].map((n) => `/SERICES CONTENTS/TENT CINEMIA CAPMGAIN ARTICALE/insta_DXWr1E_FNzZ_${n}.jpg`);

const CASES = [
  { title: 'WMN Doctors', image: '/creatives/hero/wmn.webp', metric: '+2.4M Views', tag: 'Healthcare', strategy: 'Strategic medical infotainment loops.' },
  { title: 'Tent Cinema', image: '/SERICES CONTENTS/TENT CINEMIA CAPMGAIN ARTICALE/insta_DXWr1E_FNzZ_1.jpg', metric: '+65K Followers', tag: 'Entertainment', strategy: 'Cinematic student-actor journeys.' },
  { title: 'Kovedaa', image: '/case-studies/thumbs/kovedaa.webp', metric: '+450K Reach', tag: 'Ayurveda', strategy: 'Modernizing traditional wellness content.' },
];

const FAQS = [
  { q: 'What services does Buzziwah Studio offer?', a: 'We offer end-to-end social media management including content strategy, reel creation, carousel design, Instagram stories, special day creatives, and performance analytics.' },
  { q: 'Which platforms do you manage?', a: 'We primarily focus on Instagram, but also manage Facebook, YouTube Shorts, and LinkedIn depending on your brand needs.' },
  { q: 'How long does it take to see results?', a: 'Most clients see measurable engagement growth within 30–60 days. Viral results like our Samrat campaign can happen much faster with the right strategy.' },
  { q: 'Do you work with small businesses?', a: 'Absolutely. We work with everyone from local restaurants and pre-schools to production houses and celebrity pages. Every brand deserves great content.' },
  { q: 'What makes Buzziwah different from other agencies?', a: "We combine deep cultural understanding, meme-driven creativity, and data-backed strategy. We don't just post — we craft content that resonates and converts." },
  { q: 'How do I get started with Buzziwah?', a: 'Simply click "Get Started" or reach out via our contact page. We\'ll schedule a discovery call to understand your brand and build a custom strategy.' },
];

/* ── helpers ── */
const useCycle = (n, ms) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(t);
  }, [n, ms]);
  return [i, setI];
};

/* ── Socials that we made popular: editorial portfolio — big title on the left, intro on the right,
   then a staggered four-column grid of work tiles with "Brand — what we did" captions underneath ── */
const TentCarousel = () => {
  const [t, setT] = useCycle(TENT.length, 3000);
  return (
    <>
      <img src={TENT[t]} alt={`Tent Cinema carousel slide ${t + 1}`} loading="lazy" className={`aspect-[4/5] ${mediaCls}`} />
      <Stat>6-slide arc</Stat>
      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
        {TENT.map((src, k) => (
          <button key={src} type="button" onClick={() => setT(k)} aria-label={`Slide ${k + 1}`} className={`h-2 rounded-full transition-all ${k === t ? 'w-5 bg-white' : 'w-2 bg-white/50'}`} />
        ))}
      </div>
    </>
  );
};

const PopularSocials = () => (
  <section className="bg-[#fbfaff] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
    <div className="mx-auto max-w-[1320px]">
      {/* header: title + count left, intro right */}
      <div className="grid items-start gap-6 md:grid-cols-[1.3fr_1fr]">
        <div>
          <span className="inline-block rounded-full bg-[#8b5cf6] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">✦ Portfolio showcase ✦</span>
          <h2 className="m-0 mt-5 text-[length:clamp(34px,5vw,76px)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
            Socials that
            <br />
            <span className="text-[#8b5cf6]">we made popular</span>
          </h2>
        </div>
        <p className="m-0 max-w-[420px] text-[length:clamp(15px,1.2vw,17px)] leading-relaxed text-[#4e4e63] md:justify-self-end md:pt-[clamp(40px,5vw,72px)]">
          Brands we&apos;ve grown on Instagram, YouTube and beyond — viral reels, carousels people save, posters that fill seats and trend posts that get everyone talking.
        </p>
      </div>

      {/* staggered work grid: four columns, each starting at a different height */}
      <div className="mt-[clamp(40px,5vw,72px)] grid items-start gap-x-[clamp(16px,1.8vw,26px)] gap-y-[clamp(28px,3vw,44px)] sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-[clamp(28px,3vw,44px)]">
          <Work brand="WMN Doctors" title="Viral health campaign" desc="Expert medical advice turned into scroll-stopping reels with multi-million organic views.">
            <ReelVideo src="/SERICES CONTENTS/WMN .mp4" poster="/social-media/posters/wmn.webp" label="WMN Doctors reel" />
            <Stat>4.2M+ views</Stat>
          </Work>
          <Work brand="Durandhar" title="Trendy posts" desc="Meme-led posts that ride culture and spark comments and shares.">
            <div className="flex aspect-square flex-col justify-between bg-[#ddd6fe] p-[clamp(20px,2.4vw,32px)] text-[#2e1065]">
              <span className="w-fit -rotate-3 rounded-full bg-[#8b5cf6] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">Meme</span>
              <span className="text-[length:clamp(22px,1.9vw,30px)] font-extrabold leading-[1.02] tracking-[-0.03em]">&ldquo;Agile marketing that triggers massive comments.&rdquo;</span>
              <span className="flex gap-4 text-[13px] font-extrabold">
                <span>♥ 4.8K likes</span>
                <span>💬 382 comments</span>
              </span>
            </div>
          </Work>
        </div>

        <div className="flex flex-col gap-[clamp(28px,3vw,44px)] lg:pt-[clamp(80px,9vw,140px)]">
          <Work brand="Little Kidz" title="Announcement posters" desc="Playful admission creatives that drive enquiries from parents.">
            <img src="/creatives/hero/little-kidz.webp" alt="Little Kidz admissions poster" loading="lazy" className={`aspect-[4/5] ${mediaCls}`} />
            <Stat>Admissions</Stat>
          </Work>
          <Work brand="Tent Cinema" title="High-concept carousels" desc="Multi-slide stories where every swipe flows into the next.">
            <TentCarousel />
          </Work>
        </div>

        <div className="flex flex-col gap-[clamp(28px,3vw,44px)] lg:pt-[clamp(24px,3vw,48px)]">
          <Work brand="Fitness Factory" title="Authority-building guides" desc="Sports-science reels edited for retention, saves and profile visits.">
            <ReelVideo src="/SERICES CONTENTS/FITNESS_INFOTAINMENT.mp4" poster="/social-media/posters/fitness.webp" label="Fitness Factory reel" />
            <Stat>High saves</Stat>
          </Work>
          <Work brand="Celeb Pages" title="Special wishes" desc="Stylised milestone and festival greetings that build personal connections.">
            <div className="flex aspect-square flex-col justify-between bg-gradient-to-br from-[#6d28d9] to-[#2e1065] p-[clamp(20px,2.4vw,32px)] text-white">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#ddd0ff]">Celeb milestones · VIP</span>
              <span className="text-[length:clamp(24px,2vw,34px)] font-extrabold uppercase leading-[0.95] [overflow-wrap:anywhere] tracking-[-0.03em] transition-transform duration-500 group-hover:-rotate-2">
                Celebrating
                <br />
                excellence ✦
              </span>
            </div>
          </Work>
        </div>

        <div className="flex flex-col gap-[clamp(28px,3vw,44px)] lg:pt-[clamp(140px,15vw,240px)]">
          <Work brand="Buzziwah Labs" title="AI-powered reels" desc="Next-gen video built with custom AI rendering and audio-reactive visuals.">
            <ReelVideo src="/SERICES CONTENTS/AI_CONTENT.mp4" poster="/social-media/posters/ai.webp" label="AI-powered reel" />
            <Stat>AI creative</Stat>
          </Work>
        </div>
      </div>

      {/* case studies */}
      <div className="mt-[clamp(56px,6vw,96px)] border-t border-[#e4dcf7] pt-[clamp(32px,4vw,56px)]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="m-0 text-[length:clamp(24px,2.8vw,40px)] font-extrabold uppercase leading-none tracking-[-0.03em]">
            Social media <span className="text-[#8b5cf6]">case studies</span>
          </h3>
          <a href="/case-studies" className="rounded-full bg-[#2e1065] px-5 py-2.5 text-[13px] font-extrabold uppercase tracking-[0.08em] text-white no-underline transition-colors hover:bg-[#8b5cf6]">
            Explore case studies →
          </a>
        </div>
        <div className="mt-[clamp(24px,3vw,40px)] grid gap-[clamp(16px,2vw,28px)] md:grid-cols-3">
          {CASES.map((c) => (
            <a key={c.title} href="/case-studies" className="group block text-[#0b0b0f] no-underline">
              <div className="relative overflow-hidden rounded-[clamp(18px,1.8vw,26px)] shadow-[0_22px_44px_-30px_rgba(20,6,50,0.6)]">
                <img src={c.image} alt={`${c.title} social media creative`} loading="lazy" className={`aspect-[4/5] object-top ${mediaCls}`} />
                <Stat>{c.metric}</Stat>
              </div>
              <p className="mb-0 mt-3 text-[14px] leading-snug text-[#6b6b7b]">
                <span className="font-extrabold text-[#0b0b0f]">{c.title}</span> — {c.strategy} <span className="font-bold text-[#8b5cf6] transition-transform group-hover:translate-x-1">View →</span>
              </p>
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ── hero: off-white, with a drifting strip of creatives that open into a full card on hover ── */
// compressed copies of public/creatives/*.png (4:5 posters — the hover card shows them in full)
// the Kovedaa 'effortless' poster is left out of this page's hero strip
const HERO_CREATIVES = ALL_CREATIVES.filter((c) => !c.hero.includes('kovedaa-effortless')).map((c) => ({ name: c.name, src: c.hero }));
const HERO_LOOP = [...HERO_CREATIVES, ...HERO_CREATIVES];

// corner radii as [h1,h2,h3,h4,v1,v2,v3,v4] in %: every creative is the same stadium
const STADIUM = [28, 28, 28, 28, 50, 50, 50, 50];
// hovered creative opens into an upright card so the whole image shows
const CARD_R = [7, 7, 7, 7, 5.5, 5.5, 5.5, 5.5];
const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
const radius = (v) => `${v.slice(0, 4).map((n) => `${n.toFixed(1)}%`).join(' ')} / ${v.slice(4).map((n) => `${n.toFixed(1)}%`).join(' ')}`;

// classic symmetric heart, filled with a glossy brand-purple gradient + highlight
const HEART_PATH = 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z';
const Heart = ({ className = '' }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id={`hf${id}`} cx="35%" cy="28%" r="80%">
          <stop offset="0" stopColor="#9b7af7" />
          <stop offset="0.45" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#4c1d95" />
        </radialGradient>
        <linearGradient id={`hg${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`hc${id}`}>
          <path d={HEART_PATH} />
        </clipPath>
      </defs>
      <path d={HEART_PATH} fill={`url(#hf${id})`} />
      <g clipPath={`url(#hc${id})`}>
        <ellipse cx="8" cy="6.6" rx="4.1" ry="2.4" transform="rotate(-28 8 6.6)" fill={`url(#hg${id})`} />
        <ellipse cx="16.6" cy="6.2" rx="1.6" ry="0.9" transform="rotate(20 16.6 6.2)" fill="#fff" opacity="0.1" />
      </g>
      <path d={HEART_PATH} fill="none" stroke="#2e1065" strokeOpacity="0.35" strokeWidth="0.5" />
    </svg>
  );
};

const SmmHero = () => {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const cursorRef = useRef(null);
  const lastTap = useRef({ k: -1, t: 0 });
  const [pops, setPops] = useState({}); // loop slot -> pop count, re-keys the big heart so it replays

  // double-tap / double-click like Instagram
  const onTap = (k) => {
    const now = performance.now();
    if (lastTap.current.k === k && now - lastTap.current.t < 350) {
      lastTap.current = { k: -1, t: 0 };
      setPops((p) => ({ ...p, [k]: (p[k] || 0) + 1 }));
    } else {
      lastTap.current = { k, t: now };
    }
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return undefined;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const noHover = window.matchMedia('(hover: none)').matches; // phones have no cursor: hint sits on the creative nearest the centre
    let x = 0;
    let last = 0;
    let raf = 0;
    let pointerX = null; // pointer position inside the strip, null when outside
    let pointerY = 0;
    const hover = itemRefs.current.map(() => 0); // eased 0..1 hover progress per item
    const onMove = (e) => {
      const r = viewport.getBoundingClientRect();
      pointerX = e.clientX - r.left;
      pointerY = e.clientY - r.top;
    };
    const onLeave = () => { pointerX = null; };
    viewport.addEventListener('pointermove', onMove);
    viewport.addEventListener('pointerleave', onLeave);

    const frame = (ts) => {
      const dt = last ? Math.min(ts - last, 50) : 0;
      last = ts;
      const half = track.scrollWidth / 2;
      if (!still) x = (x + dt * 0.045) % half;
      track.style.transform = `translate3d(${-x}px,0,0)`;

      const ease = Math.min(1, dt / 120);
      const mid = viewport.clientWidth / 2;
      let nearest = -1;
      let nearestDist = Infinity;
      const hints = [];
      let overCreative = false;
      itemRefs.current.forEach((el, k) => {
        if (!el) return;
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const c = el.offsetLeft + w / 2 - x;
        const isHover = pointerX !== null && Math.abs(pointerX - c) < w / 2;
        if (isHover) overCreative = true;
        hover[k] += ((isHover ? 1 : 0) - hover[k]) * (dt ? ease : 1);
        const hp = hover[k] * hover[k] * (3 - 2 * hover[k]);

        const shapeR = mix(STADIUM, CARD_R, hp);

        const cardH = h * 1.6;
        const shape = el.firstChild;
        shape.style.width = `${w + (cardH * 0.8 - w) * hp}px`;
        shape.style.height = `${h + (cardH - h) * hp}px`;
        shape.style.borderRadius = radius(shapeR);
        shape.style.transform = 'translate(-50%,-50%)';
        shape.style.zIndex = hp > 0.01 ? '2' : '1';

        if (Math.abs(c - mid) < nearestDist) {
          nearestDist = Math.abs(c - mid);
          nearest = k;
        }
        hints[k] = shape.querySelector('[data-hint]');
      });
      hints.forEach((hint, k) => {
        if (!hint) return;
        const show = noHover && k === nearest;
        hint.style.opacity = show ? '1' : '0';
        hint.style.transform = `translate(-50%, ${show ? '0' : '-8px'})`;
      });

      // desktop hint: a pill that follows the cursor while it's over a creative
      const pill = cursorRef.current;
      if (pill) {
        const show = !noHover && overCreative;
        const flip = pointerX !== null && pointerX + pill.offsetWidth + 24 > viewport.clientWidth;
        const px = pointerX === null ? 0 : flip ? pointerX - pill.offsetWidth - 14 : pointerX + 18;
        pill.style.opacity = show ? '1' : '0';
        pill.style.transform = `translate(${px}px, ${pointerY + 16}px) scale(${show ? 1 : 0.85})`;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      viewport.removeEventListener('pointermove', onMove);
      viewport.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#fbfaff] pb-[clamp(40px,5vw,72px)] pt-[clamp(120px,10vw,160px)] text-[#0b0b0f]">
      <div className="relative mx-auto max-w-[1280px] px-4 text-center">
        <H1 className="!text-[length:clamp(34px,5.4vw,92px)] sm:whitespace-nowrap">
          Social Media <span className="text-[#8b5cf6]">Marketing</span>
          <span className="sr-only"> Agency in Bengaluru</span>
        </H1>
        <Lead className="mx-auto mt-5 max-w-[640px]">{serviceConfig.subtitle}</Lead>
      </div>

      <style>{`
        @keyframes smm-heart-pop {
          /* pops in straight, holds, then tilts and drifts up like it's flying off */
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(0); opacity: 0; }
          12% { transform: translate(-50%, -50%) rotate(0deg) scale(1.25); opacity: 1; }
          24% { transform: translate(-50%, -50%) rotate(0deg) scale(0.95); }
          36%, 48% { transform: translate(-50%, -50%) rotate(0deg) scale(1); opacity: 1; }
          70% { transform: translate(-45%, -70%) rotate(-12deg) scale(0.95); opacity: 1; }
          100% { transform: translate(-35%, -120%) rotate(-22deg) scale(0.75); opacity: 0; }
        }
        @keyframes smm-heart-beat {
          0%, 60%, 100% { transform: scale(1); }
          20% { transform: scale(1.3); }
          40% { transform: scale(0.95); }
        }
        @media (prefers-reduced-motion: reduce) {
          .smm-pop, .smm-beat { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; }
        }
      `}</style>

      {/* creatives strip */}
      <div ref={viewportRef} className="relative mt-[clamp(4px,1vw,16px)] select-none overflow-hidden py-[clamp(48px,5vw,80px)]">
        <div ref={trackRef} className="flex w-max will-change-transform">
          {HERO_LOOP.map((c, k) => {
            return (
              <div key={`${c.name}-${k}`} className="shrink-0 px-[clamp(10px,1.4vw,22px)]">
                <div ref={(el) => { itemRefs.current[k] = el; }} className="relative h-[clamp(130px,15vw,230px)] w-[clamp(230px,27vw,400px)]">
                  <div
                    onPointerUp={() => onTap(k)}
                    className="absolute left-1/2 top-1/2 h-full w-full -translate-x-1/2 -translate-y-1/2 cursor-pointer touch-manipulation overflow-hidden bg-[#6d28d9] will-change-[border-radius,transform,width,height]"
                  >
                    <img src={c.src} alt={`${c.name} social media creative`} draggable="false" loading={k < 4 ? 'eager' : 'lazy'} className="h-full w-full object-cover" />
                    {pops[k] ? (
                      <Heart
                        key={pops[k]}
                        className="smm-pop pointer-events-none absolute left-1/2 top-1/2 w-[clamp(64px,7vw,110px)] opacity-0 drop-shadow-[0_8px_20px_rgba(46,16,101,0.45)] [animation:smm-heart-pop_1.4s_cubic-bezier(0.33,0,0.25,1)_forwards]"
                      />
                    ) : null}
                    <span
                      data-hint
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-[calc(50%-12px)] flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#0b0b0f] bg-white px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#0b0b0f] opacity-0 shadow-[2px_2px_0_#0b0b0f] transition-[opacity,transform] duration-300 [@media(hover:hover)]:hidden"
                    >
                      <Heart className="smm-beat h-3.5 w-3.5 [animation:smm-heart-beat_1.6s_ease-in-out_infinite]" />
                      Double tap
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <span
          ref={cursorRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-20 flex items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#0b0b0f] bg-white px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#0b0b0f] opacity-0 shadow-[3px_3px_0_#0b0b0f] transition-opacity duration-200 [@media(hover:none)]:hidden"
        >
          <Heart className="smm-beat h-3.5 w-3.5 [animation:smm-heart-beat_1.6s_ease-in-out_infinite]" />
          Double tap
        </span>
      </div>

    </section>
  );
};

/* ── Being present vs. being positioned — in the style of web dev "Types of websites we do": lavender section,
   purple kicker, big uppercase title, deep-purple block with tilted colour-block cards rising in on scroll ── */
const PRESENT = ['Simple posting', 'Static noise', 'Basic layouts', 'Waiting for the algorithm'];
// the cards fall in (bottom ones first) and pile up at the bottom of the purple block.
// pos = where each one lands on wide screens (two rows); narrower screens wrap them bottom-up so the first to fall sits lowest; r = resting tilt
const POSITIONED = [
  { label: 'Hyper-retention editing', tone: 'bg-[#8b5cf6] text-white', r: -3, pos: 'lg:left-0 lg:bottom-0' },
  { label: 'Cultural relevance', tone: 'bg-white text-[#2e1065]', r: 4, pos: 'lg:left-[36%] lg:bottom-0' },
  { label: 'High-impact visuals', tone: 'bg-[#ddd6fe] text-[#2e1065]', r: -5, pos: 'lg:left-[64%] lg:bottom-0' },
  { label: 'Scroll-stopping hooks', tone: 'bg-[#9333ea] text-white', r: 6, pos: 'lg:left-[14%] lg:bottom-[50px]' },
  { label: 'Strategic narratives', tone: 'bg-[#7c3aed] text-white', r: -6, pos: 'lg:left-[47%] lg:bottom-[52px]' },
];
const POSITIONED_CREATIVES = ['/creatives/hero/samrat.webp', '/creatives/hero/svatantra.webp'];

const riseIn = (on, i) => ({
  translate: on ? '0 0' : '0 80px',
  opacity: on ? 1 : 0,
  transition: `translate 800ms cubic-bezier(0.22,1,0.36,1) ${on ? i * 90 : 0}ms, opacity 500ms ease ${on ? i * 90 : 0}ms, transform 300ms`,
});

const PositioningSection = () => {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOn(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#f3eeff] px-[5vw] py-[clamp(56px,6vw,96px)] text-[#0b0b0f]">
      <style>{`
        /* gravity: speeds up as it falls, lands tilted, bounces twice and settles */
        @keyframes smm-fall {
          0% { transform: translateY(-700px) rotate(0deg); opacity: 1; animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45); }
          55% { transform: translateY(0) rotate(var(--r)); animation-timing-function: cubic-bezier(0, 0.55, 0.45, 1); }
          70% { transform: translateY(-26px) rotate(calc(var(--r) * 0.6)); animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45); }
          84% { transform: translateY(0) rotate(var(--r)); animation-timing-function: cubic-bezier(0, 0.55, 0.45, 1); }
          92% { transform: translateY(-7px) rotate(var(--r)); animation-timing-function: cubic-bezier(0.55, 0, 1, 0.45); }
          100% { transform: translateY(0) rotate(var(--r)); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .smm-fall-pill { animation: none !important; transform: rotate(var(--r)) !important; opacity: 1 !important; }
        }
      `}</style>
      <div className="mx-auto max-w-[1320px]">
        <div className="mx-auto max-w-[1100px] text-center">
          <span className="inline-block rounded-full bg-[#8b5cf6] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">✦ Positioning strategy ✦</span>
          <h2 className="m-0 mt-5 text-[length:clamp(30px,4.2vw,62px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] lg:whitespace-nowrap">
            Being present <span className="text-[#8b5cf6]">vs. being positioned</span>
          </h2>
          <p className="mx-auto mb-0 mt-4 max-w-[720px] text-[length:clamp(16px,1.4vw,20px)] leading-relaxed text-[#4e4e63]">
            Social media management is a continuous process of telling your audience who you are and positioning your brand in their minds.
          </p>
        </div>

        <div ref={ref} className="relative mt-[clamp(48px,6vw,88px)] grid gap-[clamp(20px,2.4vw,32px)] md:grid-cols-[0.8fr_1.2fr]">
          {/* the usual: flat, grey, forgettable */}
          <div className="flex flex-col rounded-[36px] bg-white p-[clamp(24px,2.8vw,40px)] shadow-[0_22px_44px_-30px_rgba(20,6,50,0.35)] ring-1 ring-[#e4dcf7]" style={riseIn(on, 0)}>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8a8a99]">The usual</span>
            {/* a placeholder post: no idea, no hook */}
            <div aria-hidden="true" className="mx-auto mt-6 w-[min(200px,60%)] rounded-[18px] bg-[#f4f3f7] p-3 ring-1 ring-[#e8e6ee]">
              <div className="flex items-center gap-2">
                <span className="h-6 w-6 rounded-full bg-[#dedce5]" />
                <span className="h-2 w-16 rounded-full bg-[#dedce5]" />
              </div>
              <div className="mt-3 grid aspect-square place-items-center rounded-[12px] bg-[#e9e8ee]">
                <svg viewBox="0 0 24 24" className="h-9 w-9 text-[#c9c7d2]" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <circle cx="9" cy="10" r="1.6" />
                  <path d="M4 18l5-5 4 4 3-3 4 4" />
                </svg>
              </div>
              <span className="mt-3 block h-2 w-[80%] rounded-full bg-[#dedce5]" />
              <span className="mt-1.5 block h-2 w-[55%] rounded-full bg-[#e6e4ec]" />
            </div>
            <h3 className="m-0 mt-auto pt-7 text-[length:clamp(26px,2.4vw,36px)] font-extrabold uppercase leading-none tracking-[-0.02em] text-[#a3a1b3]">Being present</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {PRESENT.map((p) => (
                <span key={p} className="rounded-full bg-[#f1f0f5] px-3 py-1.5 text-[13px] font-bold text-[#8a8a99]">{p}</span>
              ))}
            </div>
            <p className="mb-0 mt-4 text-[15px] leading-relaxed text-[#8a8a99]">Just another account on the list.</p>
          </div>

          {/* vs */}
          <span
            aria-hidden="true"
            className="z-10 mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-[18px] font-extrabold uppercase tracking-[-0.02em] text-[#8b5cf6] shadow-[0_14px_30px_-14px_rgba(46,16,101,0.6)] ring-[6px] ring-[#f3eeff] max-md:-my-9 md:absolute md:left-[40%] md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
          >
            vs
          </span>

          {/* the Buzziwah way: a deep-purple block, real creatives, tilted cards */}
          <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-b from-[#6d28d9] to-[#2e1065] p-[clamp(24px,2.8vw,40px)] text-white shadow-[0_40px_80px_-40px_rgba(46,16,101,0.8)]">
            <div className="grid items-center gap-6 lg:grid-cols-[1fr_auto]">
              <div style={riseIn(on, 1)}>
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#ddd0ff]">Buzziwah style</span>
                <h3 className="m-0 mt-4 text-[length:clamp(30px,3.2vw,48px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
                  Being
                  <br />
                  positioned
                </h3>
                <p className="mb-0 mt-4 max-w-[380px] text-[15px] leading-relaxed text-white/80">
                  Every post is part of a story your audience remembers — so your brand is the one they think of first.
                </p>
              </div>
              {/* fanned creatives */}
              <div aria-hidden="true" className="relative mx-auto h-[clamp(240px,22vw,340px)] w-[clamp(240px,21vw,310px)]">
                {POSITIONED_CREATIVES.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    loading="lazy"
                    className={`absolute top-0 aspect-[4/5] w-[72%] rounded-[18px] object-cover shadow-[0_22px_44px_-18px_rgba(20,6,50,0.8)] transition-transform duration-300 hover:rotate-0 ${i === 0 ? 'left-0 -rotate-[8deg]' : 'right-0 top-[14%] rotate-[7deg]'}`}
                    style={riseIn(on, 2 + i)}
                  />
                ))}
              </div>
            </div>

            {/* the pile */}
            <div className="relative mt-[clamp(20px,2.4vw,32px)] flex flex-wrap-reverse justify-center gap-x-1.5 gap-y-2 lg:block lg:h-[118px]">
              {POSITIONED.map((p, i) => (
                <span
                  key={p.label}
                  className={`smm-fall-pill whitespace-nowrap lg:absolute rounded-[14px] px-3 py-2 text-[13px] font-extrabold leading-tight tracking-[-0.02em] shadow-[0_18px_30px_-16px_rgba(20,6,50,0.9)] sm:rounded-[16px] sm:px-[clamp(14px,1.4vw,20px)] sm:py-[clamp(10px,1vw,13px)] sm:text-[length:clamp(15px,1.3vw,19px)] ${p.tone} ${p.pos}`}
                  style={
                    on
                      ? { '--r': `${p.r}deg`, animation: `smm-fall 1.25s ${200 + i * 170}ms both` }
                      : { '--r': `${p.r}deg`, transform: 'translateY(-700px)', opacity: 0 }
                  }
                >
                  {p.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── How you look is how you're seen: the 8 core vectors as a pinned deck of colour-block cards.
   Scrolling lifts the top card up with a half flip and fades it out, revealing the next one underneath. ── */
// Line art for the vector cards (drawn in the card's text colour, one lime accent dot), in place of illustrations
const DOT = (cx, cy, r = 16) => <circle cx={cx} cy={cy} r={r} fill="#adfa3b" stroke="none" />;
const VECTOR_ART = {
  // calendar with a ticked day
  '01': (
    <>
      {DOT(150, 52)}
      <rect x="40" y="56" width="120" height="104" rx="14" />
      <path d="M40 86h120M72 44v24M128 44v24" />
      <path d="M62 108h12M94 108h12M126 108h12M62 134h12M94 134h12" />
      <path d="M122 132l8 8 16-18" />
    </>
  ),
  // phone playing a reel, with a carousel card behind
  '02': (
    <>
      {DOT(52, 56)}
      <rect x="116" y="58" width="52" height="92" rx="10" />
      <rect x="64" y="38" width="66" height="124" rx="14" />
      <path d="M88 82l24 18-24 18z" />
      <path d="M86 150h22" />
    </>
  ),
  // pen nib writing a line, with quote marks
  '03': (
    <>
      {DOT(148, 150)}
      <path d="M118 42l40 40-58 58-44 6 6-44z" />
      <path d="M62 102l40 40M104 76a8 8 0 1 0 0.1 0" />
      <path d="M40 168c20-10 40 6 60-2s30-6 44 0" />
      <path d="M44 48c-8 4-10 12-8 20M58 48c-8 4-10 12-8 20" />
    </>
  ),
  // clock with a send arrow
  '04': (
    <>
      {DOT(150, 50)}
      <circle cx="92" cy="106" r="54" />
      <path d="M92 72v36l22 14" />
      <path d="M140 150l26-26M146 124h20v20" />
    </>
  ),
  // three people in a circle of conversation
  '05': (
    <>
      {DOT(100, 44, 14)}
      <circle cx="100" cy="88" r="16" />
      <path d="M72 140c0-18 12-28 28-28s28 10 28 28" />
      <circle cx="50" cy="108" r="12" />
      <path d="M28 152c0-14 9-22 22-22 8 0 14 3 18 8" />
      <circle cx="150" cy="108" r="12" />
      <path d="M172 152c0-14-9-22-22-22-8 0-14 3-18 8" />
    </>
  ),
  // a wave rising into an arrow, with sparks
  '06': (
    <>
      {DOT(52, 54)}
      <path d="M30 150c22 0 26-30 48-30s22 20 42 14 26-50 46-80" />
      <path d="M144 52h22v22" />
      <path d="M118 52l6-10M100 62l-4-10M148 110l10 4" />
    </>
  ),
  // bar chart with a trend line
  '07': (
    <>
      {DOT(156, 46)}
      <path d="M36 164h132" />
      <rect x="48" y="120" width="22" height="44" rx="4" />
      <rect x="88" y="96" width="22" height="68" rx="4" />
      <rect x="128" y="72" width="22" height="92" rx="4" />
      <path d="M46 98l40-26 26 12 40-34" />
    </>
  ),
  // stacked app tiles: camera, play, profile
  '08': (
    <>
      {DOT(48, 150)}
      <rect x="40" y="40" width="64" height="64" rx="18" />
      <circle cx="72" cy="72" r="14" />
      <path d="M90 52h.1" strokeWidth="6" />
      <rect x="104" y="64" width="64" height="64" rx="18" />
      <path d="M128 84l18 12-18 12z" />
      <rect x="72" y="112" width="64" height="56" rx="16" />
      <circle cx="104" cy="132" r="8" />
      <path d="M88 158c2-8 8-12 16-12s14 4 16 12" />
    </>
  ),
};

const VECTOR_TONES = [
  { card: 'bg-[#5b21b6] text-white', sub: 'text-white/75', tag: 'bg-white/15 text-white' },
  { card: 'bg-[#8b5cf6] text-white', sub: 'text-white/80', tag: 'bg-white/20 text-white' },
  { card: 'bg-[#2e1065] text-white', sub: 'text-white/70', tag: 'bg-white/15 text-[#ddd0ff]' },
  { card: 'bg-[#ddd6fe] text-[#1a0b3d]', sub: 'text-[#3b2a63]', tag: 'bg-white text-[#2e1065]' },
  { card: 'bg-[#7c3aed] text-white', sub: 'text-white/75', tag: 'bg-white/15 text-white' },
  { card: 'bg-[#4c1d95] text-white', sub: 'text-white/70', tag: 'bg-white/15 text-white' },
  { card: 'bg-[#9333ea] text-white', sub: 'text-white/80', tag: 'bg-white/20 text-white' },
  { card: 'bg-[#6d28d9] text-white', sub: 'text-white/75', tag: 'bg-white/15 text-white' },
];

const VectorDeck = () => {
  const wrapRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;
    const n = VECTORS.length;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

    const update = () => {
      raf = 0;
      const r = wrap.getBoundingClientRect();
      const travel = wrap.offsetHeight - window.innerHeight;
      const p = clamp(-r.top / Math.max(travel, 1), 0, 1) * (n - 1); // 0 .. n-1: how many cards have gone

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const t = p - i;
        if (t >= 0) {
          // leaving: flies up and half flips — hinged at the top, the bottom edge swings forward toward you — and fades
          const k = clamp(t, 0, 1);
          const e = k * k * (3 - 2 * k);
          el.style.transform = still ? 'none' : `translateY(${-e * 90}vh) rotateX(${e * 80}deg)`;
          el.style.opacity = String(1 - clamp((k - 0.45) / 0.45, 0, 1));
        } else {
          // waiting underneath: peeks out below, a little smaller
          const d = Math.min(-t, 3);
          el.style.transform = `translateY(${d * 24}px) scale(${1 - d * 0.04})`;
          el.style.opacity = -t > 2.6 ? '0' : '1';
        }
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="relative bg-[#f5f3ee] px-[5vw] text-[#0b0b0f]">
      {/* tall track; heading + deck stay pinned while you scroll through it */}
      <div ref={wrapRef} className="relative" style={{ height: `${VECTORS.length * 60 + 40}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col items-center pb-[clamp(28px,5vh,56px)] pt-[clamp(84px,12vh,124px)]">
          <div className="relative z-0 mx-auto max-w-[1000px] shrink-0 text-center">
            <span className="inline-block rounded-full bg-[#8b5cf6] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white">✦ Brand perception ✦</span>
            <h2 className="m-0 mt-4 text-[length:clamp(26px,3.6vw,54px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
              How you look <span className="text-[#8b5cf6]">is how you&rsquo;re seen</span>
            </h2>
            <p className="mx-auto mb-0 mt-3 max-w-[680px] text-[length:clamp(14px,1.2vw,17px)] leading-relaxed text-[#4e4e63]">
              Your brand&apos;s social presence is shaped by 8 core vectors — each one a deliberate lever that moves perception, builds authority, and compounds your digital growth over time.
            </p>
          </div>

          <div className="flex min-h-0 w-full flex-1 items-start justify-center pt-[clamp(28px,5vh,56px)]">
          <div className="relative h-full max-h-[420px] w-full max-w-[880px] [perspective:1400px] [perspective-origin:50%_0%]">
            {VECTORS.map((v, i) => {
              const tone = VECTOR_TONES[i % VECTOR_TONES.length];
              return (
                <article
                  key={v.num}
                  ref={(el) => { cardRefs.current[i] = el; }}
                  style={{ zIndex: VECTORS.length - i }}
                  className={`absolute inset-0 grid origin-[50%_0%] grid-rows-[1fr_auto] gap-[clamp(14px,1.8vw,24px)] overflow-hidden rounded-[clamp(22px,2.2vw,30px)] p-[clamp(18px,2.4vw,34px)] shadow-[0_30px_60px_-30px_rgba(20,6,50,0.7)] will-change-transform md:grid-cols-[1fr_auto] md:grid-rows-1 ${tone.card}`}
                >
                  <div className="flex min-h-0 flex-col">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="m-0 max-w-[520px] text-[length:clamp(22px,2.7vw,40px)] font-extrabold leading-[0.98] tracking-[-0.03em]">{v.title}</h3>
                      <span className={`shrink-0 pt-1 text-[length:clamp(14px,1.2vw,18px)] font-bold md:hidden ${tone.sub}`}>({v.num})</span>
                    </div>
                    <p className={`mb-0 mt-[clamp(10px,1.1vw,16px)] max-w-[440px] text-[length:clamp(13px,1vw,15px)] leading-relaxed ${tone.sub}`}>{v.desc}</p>
                    <div className="mt-auto flex flex-wrap gap-2 pt-4">
                      {v.tags.map((t) => (
                        <span key={t} className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.1em] ${tone.tag}`}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex min-h-0 flex-col items-end justify-between gap-3 max-md:items-start">
                    <span className={`text-[length:clamp(14px,1.2vw,18px)] font-bold max-md:hidden ${tone.sub}`}>({v.num})</span>
                    <div className="grid aspect-square w-[clamp(120px,22vw,240px)] place-items-center rounded-[clamp(14px,1.4vw,20px)] bg-white/10 ring-1 ring-inset ring-white/20">
                      <svg
                        viewBox="0 0 200 200"
                        aria-hidden="true"
                        className="h-[80%] w-[80%] fill-none stroke-current"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {VECTOR_ART[v.num]}
                      </svg>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialMediaPage = () => {
  return (
    <BrandPage lightTop>
      <SmmHero />

      <PositioningSection />

      <VectorDeck />

      <PopularSocials />

      {/* FAQ — same chat-style design as the homepage */}
      <FaqChat
        items={FAQS.map((f) => ({ question: f.q, answer: f.a }))}
        title={
          <>
            Any questions?
            <br />
            <span>We got you.</span>
          </>
        }
        intro="Have something on your mind? Whether it's about our services, process, timelines, or pricing — we've answered the most common questions to help you move forward with clarity and confidence."
      />
    </BrandPage>
  );
};

export default SocialMediaPage;
