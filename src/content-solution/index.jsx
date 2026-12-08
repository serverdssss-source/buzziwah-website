/* eslint-disable react/prop-types */
import { lazy, Suspense, useEffect, useState } from 'react';
import servicesData from '../servicesData.json';
import { BrandPage, H1, Lead, useCountUp } from '../components/brand';
import { LiveSite, ReelVideo, Stat, Work, YouTubeTile, mediaCls, riseIn, useInView } from '../components/Portfolio';

const ReviewsDeck = lazy(() => import('../home/ReviewsDeck'));

const serviceConfig = servicesData['content-solution'];

const STATS = [
  { end: 2400, suffix: '+', label: 'Content pieces delivered' },
  { end: 18, suffix: 'M+', label: 'Total content views' },
  { end: 320, suffix: '%', label: 'Avg engagement lift' },
  { end: 96, suffix: '%', label: 'Client satisfaction' },
  { end: 4, suffix: 'x', label: 'Conversion boost' },
];

const BOXES = [
  { num: '01', title: 'Content Scale', text: 'Over 65K+ active subscribers scaled across custom brand blogs, editorial substacks, and premium newsletters.', tone: 'bg-[#7c3aed] text-white', sub: 'text-white/80', tilt: '-rotate-[3deg]' },
  { num: '02', title: 'Engagement', text: 'Securing an elite 48% average newsletter open rate and a 4x increase in high-intent commercial clicks.', tone: 'bg-white text-[#1a0b3d]', sub: 'text-[#4e4e63]', tilt: 'rotate-[2deg]' },
  { num: '03', title: 'Lead Flows', text: 'Engineered compelling messaging frameworks and automated lead flows for Hybrid Energy, Delta Coffee, and Swift Academy.', tone: 'bg-[#ddd6fe] text-[#1a0b3d]', sub: 'text-[#3b2a63]', tilt: 'rotate-[3deg]' },
  { num: '04', title: 'Psychology', text: 'Utilizing deep psychological triggers to drive high conversion rates across landing pages, blogs, and marketing assets.', tone: 'bg-[#4c1d95] text-white', sub: 'text-white/75', tilt: '-rotate-[2deg]' },
];

const STORY_QA = [
  { q: 'What to say?', a: 'Defining your core narrative and value proposition.' },
  { q: 'How to say?', a: 'Crafting the unique voice, tone, and visual messaging.' },
  { q: 'Where to say?', a: 'Deploying across high-impact platforms strategically.' },
];

const BUCKETS = [
  { num: '01', title: 'Content Strategy', details: 'Core positioning, content pillars, calendar structures, and brand narrative blueprints.' },
  { num: '02', title: 'Website Content', details: 'High-conversion landing pages, structured layout copy, and micro-copy systems.' },
  { num: '03', title: 'Social Media Content', details: 'Highly shareable reels, multi-slide carousels, and high-impact static creatives.' },
  { num: '04', title: 'Video Content', details: 'Dynamic performance ads, high-production brand films, and visual explainers.' },
  { num: '05', title: 'Performance Ad Copy', details: 'Direct-response copy, hook variations, and conversion-focused creative assets.' },
  { num: '06', title: 'Campaign Copywriting', details: 'Promotional strategies, product launch text, and narrative copywriting frameworks.' },
  { num: '07', title: 'SEO & Search Content', details: 'Search-driven content strategy, key-phrase-optimized articles, and informational resources.' },
  { num: '08', title: 'Platform-Specific Layouts', details: 'Tailored content for Instagram, YouTube, Google, and emerging digital channels.' },
];

const TENT = [1, 2, 3, 4, 5, 6].map((n) => `/SERICES CONTENTS/TENT CINEMIA CAPMGAIN ARTICALE/insta_DXWr1E_FNzZ_${n}.jpg`);

// hero: creatives fanned out of a deep-purple capsule, with the kinds of copy we write floating around them
const HERO_FAN = [
  { src: '/creatives/hero/aryamba.webp', alt: 'Aryamba IVF creative', cls: 'left-[6%] bottom-[8%] -rotate-[12deg] w-[19%]' },
  { src: '/creatives/hero/samrat.webp', alt: 'Samrat creative', cls: 'left-[22%] bottom-[16%] -rotate-[6deg] w-[21%]' },
  { src: '/creatives/hero/svatantra.webp', alt: 'Svatantra creative', cls: 'left-1/2 -translate-x-1/2 bottom-[22%] w-[23%] z-10' },
  { src: '/creatives/hero/aanya.webp', alt: 'Aanya Hospitals creative', cls: 'right-[22%] bottom-[16%] rotate-[6deg] w-[21%]' },
  { src: '/creatives/hero/hearfon.webp', alt: 'HearFon creative', cls: 'right-[6%] bottom-[8%] rotate-[12deg] w-[19%]' },
];
const HERO_TAGS = [
  { label: 'Hooks', cls: 'left-[2%] top-[14%] -rotate-[6deg] bg-[#7c3aed] text-white' },
  { label: 'Scripts', cls: 'left-[16%] top-[2%] rotate-[4deg] bg-white text-[#2e1065]' },
  { label: 'Captions', cls: 'right-[15%] top-[0%] -rotate-[4deg] bg-[#ddd6fe] text-[#2e1065]' },
  { label: 'Blogs', cls: 'right-[3%] top-[16%] rotate-[6deg] bg-[#9333ea] text-white' },
];

const CountStat = ({ s, i }) => {
  const [ref, n] = useCountUp(s.end, 1400 + i * 150);
  return (
    <div ref={ref} className="px-3 text-center">
      <div className="text-[length:clamp(26px,2.8vw,42px)] font-extrabold leading-none tracking-[-0.03em] text-[#6d28d9]">
        {Math.floor(n)}
        {s.suffix}
      </div>
      <div className="mt-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#6b6b7b]">{s.label}</div>
    </div>
  );
};

const Kicker = ({ children, className = '' }) => (
  <span className={`inline-block rounded-full bg-[#8b5cf6] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white ${className}`}>{children}</span>
);

const Title = ({ children, className = '' }) => (
  <h2 className={`m-0 text-[length:clamp(30px,4.2vw,62px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] ${className}`}>{children}</h2>
);

/* ── 1. hero ── */
const Hero = () => {
  const [ref, on] = useInView(0.2);
  return (
    <section className="overflow-hidden bg-[#fbfaff] px-[5vw] pb-[clamp(40px,5vw,72px)] pt-[clamp(120px,10vw,160px)] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1280px] text-center">
        <H1 className="!text-[length:clamp(34px,5.4vw,92px)] sm:whitespace-nowrap">
          {serviceConfig.title} <span className="text-[#8b5cf6]">{serviceConfig.accentTitle}</span>
          <span className="sr-only"> Services in Bengaluru</span>
        </H1>
        <Lead className="mx-auto mt-5 max-w-[640px]">{serviceConfig.subtitle}</Lead>
      </div>

      {/* desktop scene */}
      <div ref={ref} className="relative mx-auto mt-[clamp(28px,3vw,48px)] hidden aspect-[2.6/1] w-full max-w-[1180px] md:block">
        <div className="absolute inset-x-[10%] bottom-0 top-[34%] rounded-full bg-gradient-to-b from-[#6d28d9] to-[#2e1065] shadow-[0_40px_80px_-40px_rgba(46,16,101,0.8)]" />
        {HERO_FAN.map((c, i) => (
          <img
            key={c.src}
            src={c.src}
            alt={c.alt}
            loading={i === 2 ? 'eager' : 'lazy'}
            className={`absolute aspect-[4/5] rounded-[clamp(14px,1.4vw,20px)] object-cover shadow-[0_22px_44px_-18px_rgba(20,6,50,0.8)] transition-transform duration-300 hover:-translate-y-2 ${c.cls}`}
            style={riseIn(on, [2, 1, 0, 1, 2][i], 140)}
          />
        ))}
        {HERO_TAGS.map((t, i) => (
          <span
            key={t.label}
            className={`absolute rounded-[16px] px-[clamp(14px,1.4vw,20px)] py-[clamp(9px,0.9vw,12px)] text-[length:clamp(15px,1.4vw,20px)] font-extrabold tracking-[-0.02em] shadow-[0_22px_44px_-22px_rgba(20,6,50,0.7)] transition-transform duration-300 hover:rotate-0 ${t.cls}`}
            style={riseIn(on, 3 + i)}
          >
            {t.label}
          </span>
        ))}
      </div>

      {/* phones */}
      <div className="relative mx-auto mt-8 h-[300px] max-w-[420px] md:hidden">
        <div className="absolute inset-x-0 bottom-0 top-[30%] rounded-[40px] bg-gradient-to-b from-[#6d28d9] to-[#2e1065]" />
        {HERO_FAN.slice(1, 4).map((c, i) => (
          <img
            key={c.src}
            src={c.src}
            alt={c.alt}
            className={`absolute bottom-[10%] aspect-[4/5] w-[36%] rounded-[14px] object-cover shadow-[0_18px_36px_-16px_rgba(20,6,50,0.8)] ${['left-[4%] -rotate-[8deg]', 'left-1/2 z-10 -translate-x-1/2 bottom-[16%]', 'right-[4%] rotate-[8deg]'][i]}`}
          />
        ))}
      </div>

      {/* numbers */}
      <div className="mx-auto mt-[clamp(36px,4vw,60px)] grid max-w-[1100px] grid-cols-2 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[#e4dcf7]">
        {STATS.map((s, i) => (
          <CountStat key={s.label} s={s} i={i} />
        ))}
      </div>
    </section>
  );
};

/* ── 2. writing words that convert ── */
/* copywriter's draft card: the flat line gets struck out and a stronger hook types in, then the next brief */
const REWRITES = [
  { brief: 'Skincare launch', before: 'We sell quality skincare products.', after: 'Your skin, finally on your side.', notes: ['Hook', 'Benefit-led'] },
  { brief: 'Restaurant reel', before: 'Visit our restaurant for good food.', after: 'The biryani Bengaluru queues for.', notes: ['Curiosity', 'Local'] },
  { brief: 'Fitness ad', before: 'Join our gym today.', after: 'Your strongest year starts Monday.', notes: ['Urgency', 'CTA'] },
];

const DraftCard = () => {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0); // characters of the new line typed so far
  const r = REWRITES[i];
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(r.after.length);
      const t = setTimeout(() => setI((x) => (x + 1) % REWRITES.length), 4000);
      return () => clearTimeout(t);
    }
    // wait while the old line is struck out, type the new one, hold, then next brief
    const t = n === 0
      ? setTimeout(() => setN(1), 1300)
      : n < r.after.length
        ? setTimeout(() => setN(n + 1), 45)
        : setTimeout(() => { setN(0); setI((x) => (x + 1) % REWRITES.length); }, 2600);
    return () => clearTimeout(t);
  }, [i, n, r.after.length]);
  const done = n >= r.after.length;

  return (
    <div className="mt-8 max-w-[520px] rounded-[24px] bg-white p-[clamp(20px,2.2vw,28px)] shadow-[0_30px_60px_-30px_rgba(46,16,101,0.55)]">
      <style>{`
        @keyframes cs-strike { from { transform: scaleX(0) } to { transform: scaleX(1) } }
        @keyframes cs-caret { 50% { opacity: 0 } }
        @keyframes cs-pop { from { opacity: 0; transform: translateY(6px) scale(.9) } to { opacity: 1; transform: none } }
      `}</style>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8b5cf6]">Brief · {r.brief}</span>
        <span className="flex gap-1">
          {REWRITES.map((x, k) => (
            <span key={x.brief} className={`h-1.5 rounded-full transition-all duration-300 ${k === i ? 'w-5 bg-[#8b5cf6]' : 'w-1.5 bg-[#e4dcf7]'}`} />
          ))}
        </span>
      </div>

      {/* the flat first draft, struck through */}
      <p key={`b${i}`} className="relative mb-0 mt-5 w-fit text-[15px] text-[#a3a1b3]">
        {r.before}
        <span aria-hidden="true" className="absolute inset-x-0 top-1/2 h-[2px] origin-left bg-[#c4b5fd] [animation:cs-strike_600ms_400ms_ease-out_both]" />
      </p>

      {/* the rewrite, typing in */}
      <p className="mb-0 mt-3 min-h-[2.3em] text-[length:clamp(22px,2vw,30px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#2e1065]" aria-label={r.after}>
        <span aria-hidden="true">
          {r.after.slice(0, n)}
          <span className="ml-0.5 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] bg-[#8b5cf6] [animation:cs-caret_0.8s_step-end_infinite]" />
        </span>
      </p>

      <div className="mt-4 flex min-h-[30px] flex-wrap gap-2">
        {done
          ? [...r.notes, '✓ Approved'].map((t, k) => (
              <span
                key={`${i}-${t}`}
                className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.1em] [animation:cs-pop_350ms_both] ${k === r.notes.length ? 'bg-[#2e1065] text-white' : 'bg-[#f3eeff] text-[#6d28d9]'}`}
                style={{ animationDelay: `${k * 90}ms` }}
              >
                {t}
              </span>
            ))
          : null}
      </div>
    </div>
  );
};

const WordsThatConvert = () => {
  const [ref, on] = useInView(0.2);
  return (
    <section className="bg-[#f3eeff] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="mx-auto grid max-w-[1280px] items-center gap-[clamp(36px,5vw,72px)] lg:grid-cols-[1fr_1.15fr]">
        <div>
          <Kicker>✦ Copy that sells ✦</Kicker>
          <Title className="mt-5">
            Writing words <span className="text-[#8b5cf6]">that convert</span>
          </Title>
          <p className="mb-0 mt-5 max-w-[520px] text-[length:clamp(16px,1.3vw,19px)] leading-relaxed text-[#4e4e63]">
            Words are the ultimate sales asset. We design viral storytelling frameworks, high-engagement newsletters, and persuasive marketing copy that builds deep loyalty and converts traffic.
          </p>

          <DraftCard />
        </div>

        <div ref={ref} className="grid gap-[clamp(16px,2vw,26px)] sm:grid-cols-2 sm:pt-6">
          {BOXES.map((b, i) => (
            <div
              key={b.num}
              className={`flex min-h-[230px] flex-col rounded-[24px] p-[clamp(20px,2.2vw,28px)] shadow-[0_22px_44px_-22px_rgba(20,6,50,0.6)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 max-sm:rotate-0 ${b.tone} ${b.tilt} ${i % 2 ? 'sm:translate-y-8' : ''}`}
              style={riseIn(on, i)}
            >
              <span className="text-[length:clamp(40px,3.8vw,58px)] font-extrabold leading-none tracking-[-0.04em] opacity-80" style={{ WebkitTextStroke: '1.5px currentColor', WebkitTextFillColor: 'transparent' }}>{b.num}</span>
              <h3 className="m-0 mt-auto pt-6 text-[length:clamp(20px,1.7vw,24px)] font-extrabold tracking-[-0.02em]">{b.title}</h3>
              <p className={`mb-0 mt-2 text-[14px] leading-relaxed ${b.sub}`}>{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── 3. we tell your brand's story + the Buzziwah approach ── */
const BrandStory = () => {
  const [ref, on] = useInView(0.2);
  return (
    <section className="bg-[#fbfaff] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1280px]">
        <div className="mx-auto max-w-[900px] text-center">
          <Kicker>✦ Storytelling framework ✦</Kicker>
          <Title className="mt-5">
            We tell your <span className="text-[#8b5cf6]">brand&rsquo;s story</span>
          </Title>
          <p className="mx-auto mb-0 mt-4 max-w-[640px] text-[length:clamp(16px,1.3vw,19px)] leading-relaxed text-[#4e4e63]">
            Content is not just what is written. It&rsquo;s how a brand speaks, shows up, and stays relevant.
          </p>
        </div>

        <div ref={ref} className="mt-[clamp(36px,4.4vw,64px)] grid gap-[clamp(14px,1.8vw,24px)] md:grid-cols-3">
          {STORY_QA.map((x, i) => (
            <div key={x.q} className="relative overflow-hidden rounded-[28px] bg-[#f3eeff] p-[clamp(22px,2.6vw,36px)]" style={riseIn(on, i)}>
              <span className="pointer-events-none absolute -right-2 -top-6 select-none text-[length:clamp(110px,11vw,170px)] font-extrabold leading-none tracking-[-0.06em] text-[#e4d8ff]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="relative m-0 mt-[clamp(40px,5vw,72px)] text-[length:clamp(26px,2.6vw,40px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-[#2e1065]">{x.q}</h3>
              <p className="relative mb-0 mt-3 text-[15px] leading-relaxed text-[#4e4e63]">{x.a}</p>
            </div>
          ))}
        </div>

        {/* the approach */}
        <div className="relative mt-[clamp(16px,2vw,26px)] overflow-hidden rounded-[32px] bg-gradient-to-br from-[#6d28d9] to-[#2e1065] p-[clamp(26px,4vw,60px)] text-white shadow-[0_40px_80px_-40px_rgba(46,16,101,0.8)]" style={riseIn(on, 3)}>
          <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#ddd0ff]">The Buzziwah approach</span>
              <p className="mb-0 mt-5 text-[length:clamp(28px,3.4vw,52px)] font-extrabold leading-[1] tracking-[-0.03em]">&ldquo;We don&rsquo;t treat content as isolated pieces.&rdquo;</p>
            </div>
            <p className="m-0 text-[length:clamp(15px,1.2vw,17px)] leading-relaxed text-white/80">
              We build it as an interconnected system where premium production, beautiful design, persuasive copy, and clear distribution strategy work together perfectly to build real authority.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── 4. content buckets: a grid of folder-style cards, each with a numbered tab ── */
const BUCKET_TONES = [
  { body: 'bg-[#2e1065] text-white', tab: 'bg-[#2e1065] text-[#cbb8ff]', sub: 'text-white/75', tilt: 'lg:-rotate-[1.5deg]' },
  { body: 'bg-white text-[#1a0b3d] ring-1 ring-[#e4dcf7]', tab: 'bg-white text-[#7c3aed] ring-1 ring-[#e4dcf7]', sub: 'text-[#4e4e63]', tilt: 'lg:rotate-[1deg]' },
  { body: 'bg-[#ddd6fe] text-[#1a0b3d]', tab: 'bg-[#ddd6fe] text-[#5b21b6]', sub: 'text-[#3b2a63]', tilt: 'lg:-rotate-[1deg]' },
  { body: 'bg-[#7c3aed] text-white', tab: 'bg-[#7c3aed] text-[#ede4ff]', sub: 'text-white/80', tilt: 'lg:rotate-[1.5deg]' },
];

const Buckets = () => {
  const [ref, on] = useInView(0.15);
  return (
    <section className="bg-[#f5f3ee] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <Kicker>✦ Narrative buckets ✦</Kicker>
            <Title className="mt-5">
              What&rsquo;s in a <span className="text-[#8b5cf6]">content bucket?</span>
            </Title>
          </div>
          <p className="m-0 max-w-[460px] text-[length:clamp(15px,1.2vw,17px)] leading-relaxed text-[#4e4e63] md:justify-self-end">
            A content bucket is not just a list of items. It&rsquo;s the visual taxonomy and modular framework behind how your brand messaging is structured and scaled.
          </p>
        </div>

        <ul ref={ref} className="m-0 mt-[clamp(40px,5vw,72px)] grid list-none grid-cols-2 gap-x-3 gap-y-8 p-0 sm:gap-x-[clamp(14px,1.6vw,22px)] sm:gap-y-[clamp(30px,3vw,40px)] lg:grid-cols-4">
          {BUCKETS.map((x, i) => {
            // checkerboard the tones so neighbours never match, row to row as well
            const t = BUCKET_TONES[(i + Math.floor(i / 4) * 2) % 4];
            return (
              <li key={x.num} className={`group relative transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-0 ${t.tilt}`} style={riseIn(on, i)}>
                {/* folder tab */}
                <span className={`absolute -top-[23px] left-0 inline-flex h-[26px] items-center rounded-t-[10px] px-2.5 text-[10px] font-extrabold uppercase tracking-[0.1em] sm:-top-[26px] sm:h-[30px] sm:rounded-t-[14px] sm:px-4 sm:text-[12px] sm:tracking-[0.16em] ${t.tab}`}>
                  Bucket {x.num}
                </span>
                <div className={`relative flex h-full min-h-[190px] flex-col overflow-hidden rounded-[18px] rounded-tl-none p-3.5 shadow-[0_22px_44px_-26px_rgba(20,6,50,0.55)] transition-shadow duration-300 group-hover:shadow-[0_30px_54px_-24px_rgba(91,33,182,0.6)] sm:min-h-[clamp(200px,17vw,250px)] sm:rounded-[22px] sm:rounded-tl-none sm:p-[clamp(20px,2vw,26px)] ${t.body}`}>
                  <h3 className="relative m-0 text-[15px] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[length:clamp(20px,1.7vw,25px)] sm:leading-[1.05]">{x.title}</h3>
                  <p className={`relative mb-0 mt-auto pt-3 text-[12px] leading-relaxed sm:pt-6 sm:text-[14px] ${t.sub}`}>{x.details}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

/* ── 5. brand stories we have narrated: editorial portfolio (same as Social Media) ── */
const TentCarousel = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % TENT.length), 3000);
    return () => clearInterval(t);
  }, []);
  return (
    <>
      <img src={TENT[i]} alt={`Tent Cinema campaign post ${i + 1}`} loading="lazy" decoding="async" className={`aspect-[4/5] ${mediaCls}`} />
      <Stat>PR & campaign posts</Stat>
      <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
        {TENT.map((src, k) => (
          <button key={src} type="button" onClick={() => setI(k)} aria-label={`Show post ${k + 1}`} className={`h-2 rounded-full transition-all ${k === i ? 'w-5 bg-white' : 'w-2 bg-white/50'}`} />
        ))}
      </div>
    </>
  );
};

const VisitLink = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" className="font-bold text-[#8b5cf6] no-underline hover:underline">
    {children}
  </a>
);

const Narrated = () => (
  <section className="bg-[#fbfaff] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
    <div className="mx-auto max-w-[1320px]">
      <div className="grid items-start gap-6 md:grid-cols-[1.3fr_1fr]">
        <div>
          <Kicker>✦ Narrative archive ✦</Kicker>
          <h2 className="m-0 mt-5 text-[length:clamp(34px,5vw,76px)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
            Brand stories
            <br />
            <span className="text-[#8b5cf6]">we have narrated</span>
          </h2>
        </div>
        <p className="m-0 max-w-[420px] text-[length:clamp(15px,1.2vw,17px)] leading-relaxed text-[#4e4e63] md:justify-self-end md:pt-[clamp(40px,5vw,72px)]">
          Showreels, brand films, scripts, website copy, campaign posts and SEO blogs — the words and stories behind brands we&apos;ve grown.
        </p>
      </div>

      <div className="mt-[clamp(40px,5vw,72px)] grid items-start gap-x-[clamp(16px,2vw,28px)] gap-y-[clamp(28px,3vw,44px)] md:grid-cols-2 lg:grid-cols-[1.2fr_0.75fr_1fr]">
        <div className="flex flex-col gap-[clamp(28px,3vw,44px)]">
          <Work brand="Deepthi Prashanth" title="Banner showreel" desc="A curated compilation of storytelling and cinematic visuals that elevates her digital presence.">
            <YouTubeTile id="eeeSFNzyk7s" title="Deepthi Prashanth Showreel" />
          </Work>
          <Work brand="MR Constructions" title="Web content" desc={<>Website copy and structure that showcases completed and ongoing projects and turns visitors into site-visit enquiries. <VisitLink href="https://mrconstruction.in/">Visit live site ↗</VisitLink></>}>
            <LiveSite src="https://mrconstruction.in/" title="MR Constructions website" />
          </Work>
          <Work brand="LilBeez" title="SEO articles" desc={<>High-value blogs optimised for target search-intent queries. <VisitLink href="https://lilbeez.com/blog/">Read the blog ↗</VisitLink></>}>
            <LiveSite src="https://lilbeez.com/" title="LilBeez website" />
          </Work>
        </div>

        <div className="flex flex-col gap-[clamp(28px,3vw,44px)] lg:pt-[clamp(60px,7vw,120px)]">
          <Work brand="WMN Doctors" title="Women's Day brand film" desc="An emotional film on female leadership, resilience and empowerment.">
            <ReelVideo src="/SERICES CONTENTS/WMN .mp4" poster="/social-media/posters/wmn.webp" label="WMN Women's Day film" />
            <Stat>Brand film</Stat>
          </Work>
          <Work brand="Fitness Factory" title="Influencer collab script" desc="A high-energy influencer reel, scripted and executed end to end.">
            <ReelVideo src="/SERICES CONTENTS/FITNESS.mp4" poster="/social-media/posters/fitness-collab.webp" label="Fitness Factory influencer reel" />
            <Stat>Influencer collab</Stat>
          </Work>
        </div>

        <div className="flex flex-col gap-[clamp(28px,3vw,44px)] md:col-span-2 md:grid md:grid-cols-2 lg:col-span-1 lg:flex lg:pt-[clamp(140px,15vw,240px)]">
          <Work brand="BodhiAble" title="YouTube explainer" desc="A search-optimised, high-production informational video built to capture intent.">
            <YouTubeTile id="Jg7Doera2LE" title="BodhiAble YouTube video" />
          </Work>
          <Work brand="Tent Cinema" title="Campaign posts" desc="A multi-slide storytelling campaign on course highlights, student journeys and craft.">
            <TentCarousel />
          </Work>
        </div>
      </div>
    </div>
  </section>
);

/* ── 6. call to action ── */
const Cta = () => (
  <section className="bg-[#f3eeff] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
    <div className="relative mx-auto max-w-[1100px] overflow-hidden rounded-[clamp(28px,3vw,44px)] bg-gradient-to-br from-[#6d28d9] to-[#2e1065] px-[clamp(22px,5vw,80px)] py-[clamp(44px,6vw,90px)] text-center text-white shadow-[0_40px_80px_-40px_rgba(46,16,101,0.8)]">
      <span aria-hidden="true" className="absolute left-[6%] top-[14%] -rotate-[10deg] rounded-[16px] bg-[#ddd6fe] px-4 py-2 text-[15px] font-extrabold text-[#2e1065] max-md:hidden">Hooks</span>
      <span aria-hidden="true" className="absolute right-[6%] bottom-[16%] rotate-[8deg] rounded-[16px] bg-white px-4 py-2 text-[15px] font-extrabold text-[#2e1065] max-md:hidden">Scripts</span>
      <h2 className="m-0 text-[length:clamp(32px,4.6vw,68px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
        Let&rsquo;s get your brand <span className="text-[#c4b5fd]">right.</span>
      </h2>
      <p className="mx-auto mb-0 mt-5 max-w-[600px] text-[length:clamp(15px,1.3vw,18px)] leading-relaxed text-white/80">
        Ready to craft a coherent system that positions your business, scaling your trust, and maximizing your market choice metrics?
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="/contact" className="rounded-full bg-white px-7 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.1em] text-[#2e1065] no-underline transition-transform hover:-translate-y-0.5">
          Get in touch →
        </a>
        <a href="/case-studies" className="rounded-full bg-white/15 px-7 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.1em] text-white no-underline transition-colors hover:bg-white/25">
          Know more
        </a>
      </div>
    </div>
  </section>
);

const ContentMarketingPage = () => (
  <BrandPage lightTop>
    <Hero />
    <WordsThatConvert />
    <BrandStory />
    <Buckets />
    <Narrated />
    <Cta />
    <Suspense fallback={null}>
      <ReviewsDeck />
    </Suspense>
  </BrandPage>
);

export default ContentMarketingPage;
