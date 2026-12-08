/* eslint-disable react/prop-types */
import { useEffect, useState } from 'react';
import servicesData from '../servicesData.json';
import { BrandPage, H1, Lead, useCountUp } from '../components/brand';
import { riseIn, useInView } from '../components/Portfolio';

const serviceConfig = servicesData['seo'];

const STATS = [
  { end: 1200, suffix: '+', label: 'Keywords in top 3' },
  { end: 4.2, decimals: 1, suffix: 'M+', label: 'Monthly impressions' },
  { end: 145, suffix: 'K+', label: 'Organic clicks / mo' },
  { end: 97, suffix: '%', label: 'Client satisfaction' },
  { end: 3, suffix: 'x', label: 'Traffic increase' },
];

const KEY_POINTS = [
  'Laser-focused target intent modeling that aligns every organic impression directly to revenue-generating buyer pathways.',
  'Ethical domain siphoning strategies that identify competitor organic traffic gaps and funnel their buyers to your site.',
  'Zero-latency page speed optimizations and clean indexation hygiene to maximize search engine crawl budgets.',
  'Semantic content clustering and comprehensive authority networks that position your brand as the absolute expert in your niche.',
];

const MAIN_SERVICES = [
  { title: 'Keyword Research & Strategy', body: 'In-depth competitor analysis, precision keyword identification, and high-value target selection.' },
  { title: 'On-page SEO', body: 'Fully custom copywriting, optimized meta title structure, schema markup, and header tags.' },
  { title: 'Technical SEO', body: 'Resolving duplicate content, canonical fixes, optimizing speed metrics, and crawl depth.' },
  { title: 'Website Optimization', body: 'Comprehensive structural upgrades, semantic code refinements, and mobile responsive validation.' },
  { title: 'Content Optimization', body: 'Fine-tuning page copy, strategic link density layout, and semantic content updates.' },
  { title: 'SEO for Blogs & Pages', body: 'Structuring articles for rich snippets, long-tail keyword indexing, and visual link building.' },
  { title: 'Performance Tracking & Reporting', body: 'Deep GSC audits, real-time rank tracking dashboards, and granular weekly insights.' },
];

const DETAILED = [
  { title: 'Search-Ready Websites', tag: 'built to rank', chips: ['Site health check', 'Tech performance audit', 'Infrastructure review', 'SEO foundations'] },
  { title: 'Targeted Keyword Optimization', tag: 'find the words', chips: ['Competitor keywords', 'Precision research', 'Hyperlocal targeting', 'Rank tracking'] },
  { title: 'On-Page SEO', tag: 'every page', chips: ['Content built to rank', 'Meta titles & tags', 'Smart internal links', 'Rich search look'] },
  { title: 'Regional SEO Solutions', tag: 'near me', chips: ['Google Business Profile', 'Local directories', 'Reputation management', 'Geo-targeted listings'] },
  { title: 'Backlink Strategy', tag: 'authority', chips: ['Power domain links', 'Content outreach', 'Trusted page links', 'Backlink gap analysis'] },
];

const WHY = [
  { title: 'Climb to Page 1', desc: "Dominate your industry's search terms. Climbing to the top of Google page 1 claims your authority and secures your space before competitors even notice." },
  { title: 'Siphon Traffic', desc: 'Funnel highly motivated, high-intent prospective buyers directly to your digital doorsteps. Get high-converting traffic without paying a single dime for CPC ad networks.' },
  { title: 'Establish Compounding Authority', desc: 'Position your brand as the ultimate trusted industry leader. Organic search rankings provide an unmatched stamp of industry validation, building continuous, long-term brand equity and customer trust.' },
];

const HOW = [
  { number: '01', title: 'In-Depth Search Audit', description: 'We specialize in conducting in-depth evaluations that help identify critical search bot blocks, analyse semantic correlations, and develop high-value target keyword strategies for stable growth.' },
  { number: '02', title: 'Action-Driven Strategy', description: 'Along with creative content strategies, we at Buzziwah deliver and execute comprehensive on-page and technical solutions that fix all critical crawl issues and fuel organic search visibility.' },
  { number: '03', title: 'Continuous Enhancement', description: 'Through continuous real-time tracking, insightful weekly reporting, and ongoing strategy refinements, we secure and expand your organic search engine dominance.' },
];

// Gen Z kit (matches "What we do"): a rotated sticker label, and a lavender highlighter swipe for accent words
const Kicker = ({ children, className = '', dark = false }) => (
  <span className={`inline-block -rotate-2 rounded-lg px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] ${dark ? 'bg-white text-[#2e1065]' : 'bg-[#2e1065] text-[#ddd0ff]'} ${className}`}>{children}</span>
);
const Swipe = ({ children, tone = '#c4b5fd', className = '' }) => (
  <span className={`relative inline-block ${className}`}>
    <span aria-hidden="true" className="absolute inset-x-[-0.08em] bottom-[0.04em] h-[0.42em] -rotate-1 rounded-[6px]" style={{ background: tone }} />
    <span className="relative">{children}</span>
  </span>
);
const Title = ({ children, className = '' }) => (
  <h2 className={`m-0 text-[length:clamp(30px,4.2vw,62px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] ${className}`}>{children}</h2>
);
const Count = ({ s, i, className = '' }) => {
  const [ref, n] = useCountUp(s.end, 1300 + i * 150);
  return (
    <span ref={ref} className={className}>
      {s.decimals ? n.toFixed(s.decimals) : Math.floor(n)}
      {s.suffix}
    </span>
  );
};

/* ── 1. hero: a search page — the query types in, then "your brand" climbs from #5 to #1 ── */
const QUERY = 'best marketing agency in bengaluru';
const RESULTS = [
  { id: 'you', site: 'yourbrand.com', title: 'Your Brand — the name people trust in Bengaluru', you: true },
  { id: 'a', site: 'competitor-one.in', title: 'Top 10 agencies in Bengaluru (2026 list)' },
  { id: 'b', site: 'directory.co', title: 'Marketing agencies near you — compare & review' },
  { id: 'c', site: 'competitor-two.com', title: 'Digital marketing services, Bengaluru' },
  { id: 'd', site: 'forum.example', title: 'Which agency did you hire? Ask the community' },
];

const SearchHero = () => {
  const [ref, on] = useInView(0.3);
  const [typed, setTyped] = useState(0);
  const [ranked, setRanked] = useState(false);
  useEffect(() => {
    if (!on) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped(QUERY.length);
      setRanked(true);
      return undefined;
    }
    if (typed < QUERY.length) {
      const t = setTimeout(() => setTyped((n) => n + 1), 45);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setRanked(true), 700);
    return () => clearTimeout(t);
  }, [on, typed]);

  // before ranking, "you" sits 5th; after, it moves to the top and everyone else drops one
  const order = ranked ? RESULTS : [...RESULTS.slice(1), RESULTS[0]];
  const ROW = 76;

  return (
    <section className="overflow-hidden bg-[#fbfaff] px-[5vw] pb-[clamp(56px,6vw,96px)] pt-[clamp(120px,10vw,160px)] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1280px] text-center">
        <H1 className="!text-[length:clamp(30px,5vw,84px)] lg:whitespace-nowrap">
          {serviceConfig.title} <span className="text-[#8b5cf6]">{serviceConfig.accentTitle}</span>
          <span className="sr-only"> (SEO) Services in Bengaluru</span>
        </H1>
        <Lead className="mx-auto mt-5 max-w-[640px]">{serviceConfig.subtitle}</Lead>
      </div>

      <div ref={ref} className="relative mx-auto mt-[clamp(32px,4vw,56px)] max-w-[760px]">
        {/* search bar */}
        <div className="flex items-center gap-3 rounded-full bg-white px-5 py-4 shadow-[0_24px_50px_-28px_rgba(46,16,101,0.6)] ring-1 ring-[#e4dcf7]">
          <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-[#8b5cf6]" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" strokeLinecap="round" />
          </svg>
          <span className="truncate text-left text-[length:clamp(15px,1.4vw,19px)] font-semibold text-[#2e1065]">
            {QUERY.slice(0, typed)}
            <span className={`ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.15em] bg-[#8b5cf6] ${typed < QUERY.length ? '' : 'animate-pulse'}`} />
          </span>
        </div>

        {/* results */}
        <div className="relative mt-4 rounded-[28px] bg-white p-3 shadow-[0_30px_60px_-34px_rgba(46,16,101,0.6)] ring-1 ring-[#efeaf8]" style={{ height: RESULTS.length * ROW + 24 }}>
          {RESULTS.map((r) => {
            const pos = order.findIndex((x) => x.id === r.id);
            return (
              <div
                key={r.id}
                className={`absolute inset-x-3 flex items-center gap-4 rounded-[18px] px-4 transition-[top,background-color,box-shadow] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  r.you && ranked ? 'z-10 bg-gradient-to-r from-[#7c3aed] to-[#4c1d95] text-white shadow-[0_18px_36px_-16px_rgba(46,16,101,0.8)]' : r.you ? 'bg-[#f3eeff]' : ''
                }`}
                style={{ top: 12 + pos * ROW, height: ROW - 8 }}
              >
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[13px] font-extrabold ${r.you && ranked ? 'bg-white text-[#6d28d9]' : 'bg-[#f3eeff] text-[#8b5cf6]'}`}>#{pos + 1}</span>
                <span className="min-w-0 text-left">
                  <span className={`block truncate text-[12px] ${r.you && ranked ? 'text-white/70' : 'text-[#6b6b7b]'}`}>{r.site}</span>
                  <span className={`block truncate text-[length:clamp(14px,1.3vw,17px)] font-bold ${r.you && ranked ? '' : r.you ? 'text-[#6d28d9]' : 'text-[#2e1065]'}`}>{r.title}</span>
                </span>
                {r.you ? (
                  <span className={`ml-auto shrink-0 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.1em] transition-opacity duration-500 max-sm:hidden ${ranked ? 'bg-white/20 opacity-100' : 'opacity-0'}`}>↑ 4 spots</span>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>

      {/* numbers */}
      <div className="mx-auto mt-[clamp(40px,5vw,72px)] flex max-w-[1100px] flex-wrap justify-center gap-x-[clamp(28px,4vw,64px)] gap-y-6">
        {STATS.map((s, i) => (
          <div key={s.label} className="text-center">
            <Count s={s} i={i} className="block text-[length:clamp(26px,2.8vw,42px)] font-extrabold leading-none tracking-[-0.03em] text-[#6d28d9]" />
            <span className="mt-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-[#6b6b7b]">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ── 2. unlocking organic authority: heading on the left; the four statements as tilted colour-block stickers on the right ── */
const AUTH_CARDS = [
  'bg-[#8b5cf6] text-white lg:-rotate-[2deg]',
  'bg-white text-[#1a0b3d] ring-1 ring-[#e4dcf7] lg:rotate-[1.5deg] lg:translate-y-6',
  'bg-[#2e1065] text-white lg:rotate-[1.5deg]',
  'bg-[#e4d8ff] text-[#1a0b3d] lg:-rotate-[1.5deg] lg:translate-y-6',
];

const Authority = () => {
  const [ref, on] = useInView(0.2);
  return (
    <section className="bg-[#f3eeff] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="mx-auto grid max-w-[1280px] items-start gap-[clamp(32px,5vw,80px)] lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Kicker>Search engine optimization</Kicker>
          <Title className="mt-5">
            Unlocking organic <Swipe className="text-[#2e1065]">authority</Swipe>
          </Title>
          <p className="mb-0 mt-5 max-w-[500px] text-[length:clamp(16px,1.3vw,19px)] leading-relaxed text-[#4e4e63]">
            We scale organic clicks and establish absolute dominance over Google search results. Driving high-quality customer traffic that keeps growing even when your ad budget stops.
          </p>
          <span className="mt-6 inline-block rotate-[3deg] rounded-full bg-[#8b5cf6] px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_12px_24px_-12px_rgba(46,16,101,0.7)]">
            Works even when ads stop
          </span>
        </div>
        <ol ref={ref} className="m-0 grid list-none gap-[clamp(12px,1.4vw,20px)] p-0 sm:grid-cols-2 lg:pb-6">
          {KEY_POINTS.map((k, i) => (
            <li
              key={k}
              className={`rounded-[clamp(20px,2vw,26px)] p-[clamp(18px,2vw,26px)] shadow-[0_22px_44px_-28px_rgba(20,6,50,0.6)] transition-transform duration-300 hover:rotate-0 ${AUTH_CARDS[i % AUTH_CARDS.length]}`}
              style={riseIn(on, i, 30)}
            >
              <span className="text-[length:clamp(34px,3.2vw,48px)] font-extrabold leading-none tracking-[-0.05em] opacity-90" style={{ WebkitTextStroke: '1.5px currentColor', WebkitTextFillColor: 'transparent' }}>{String(i + 1).padStart(2, '0')}</span>
              <p className="m-0 mt-4 text-[length:clamp(14px,1.1vw,16px)] font-semibold leading-relaxed">{k}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

/* ── 3. SEO in action: an audit checklist that ticks itself off as it scrolls in — styled as a sticker-covered notepad ── */
const Checklist = () => {
  const [ref, on] = useInView(0.25);
  return (
    <section className="bg-gradient-to-br from-[#6d28d9] to-[#2e1065] px-[5vw] py-[clamp(64px,7vw,110px)] text-white">
      <div className="mx-auto grid max-w-[1280px] gap-[clamp(32px,5vw,72px)] lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Kicker dark>Your SEO audit</Kicker>
          <Title className="mt-5">
            SEO in <Swipe tone="#8b5cf6">action</Swipe>
          </Title>
          <p className="mb-0 mt-5 max-w-[420px] text-[length:clamp(16px,1.3vw,18px)] leading-relaxed text-white/75">
            Everything we check, fix and keep improving on your site — one line at a time, until every box is ticked.
          </p>
          <div className="mt-8 w-fit -rotate-3 rounded-[22px] bg-white px-6 py-4 text-[#2e1065] shadow-[0_20px_40px_-20px_rgba(10,0,30,0.8)]">
            <span className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8b5cf6]">Audit progress</span>
            <span className="mt-1 block text-[44px] font-extrabold leading-none tracking-[-0.04em]">
              {on ? MAIN_SERVICES.length : 0}/{MAIN_SERVICES.length}
            </span>
          </div>
        </div>

        <div className="relative lg:rotate-[1deg]">
          <span className="absolute -top-4 right-6 z-10 rotate-[6deg] rounded-full bg-[#c4b5fd] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#2e1065] shadow-[0_10px_20px_-10px_rgba(10,0,30,0.7)]">
            All fixed in-house
          </span>
          <ul ref={ref} className="m-0 list-none rounded-[clamp(24px,2.6vw,36px)] bg-white p-[clamp(10px,1.4vw,18px)] text-[#0b0b0f] shadow-[10px_10px_0_#8b5cf6]">
            {MAIN_SERVICES.map((s, i) => (
              <li key={s.title} className="flex gap-4 rounded-[18px] px-[clamp(12px,1.6vw,20px)] py-4 transition-colors hover:bg-[#f7f3ff]">
                <span
                  className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-[9px] text-[14px] font-extrabold transition-all duration-300"
                  style={{
                    background: on ? '#8b5cf6' : '#f3eeff',
                    color: on ? '#fff' : 'transparent',
                    transform: on ? `scale(1) rotate(${i % 2 ? 6 : -6}deg)` : 'scale(0.8)',
                    transitionDelay: on ? `${300 + i * 160}ms` : '0ms',
                  }}
                >
                  ✓
                </span>
                <span>
                  <span className="block text-[length:clamp(16px,1.4vw,19px)] font-extrabold leading-tight text-[#2e1065]">{s.title}</span>
                  <span className="mt-1 block text-[14px] leading-relaxed text-[#4e4e63]">{s.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

/* ── 4. what is SEO today: one big line, "found" gets circled; stickers scattered around it ── */
const TODAY_STICKERS = [
  { label: 'No ad spend', cls: 'left-[4%] top-[8%] -rotate-[8deg] bg-[#8b5cf6] text-white' },
  { label: 'Page 1', cls: 'right-[6%] top-[4%] rotate-[7deg] bg-[#2e1065] text-[#ddd0ff]' },
  { label: 'Works 24/7', cls: 'left-[10%] bottom-[6%] rotate-[5deg] bg-[#e4d8ff] text-[#2e1065]' },
  { label: 'Free clicks', cls: 'right-[9%] bottom-[10%] -rotate-[6deg] bg-white text-[#5b21b6] ring-1 ring-[#e4dcf7]' },
];

const Today = () => {
  const [ref, on] = useInView(0.5);
  return (
    <section className="relative overflow-hidden bg-[#fbfaff] px-[5vw] py-[clamp(72px,9vw,140px)] text-center text-[#0b0b0f]">
      {TODAY_STICKERS.map((t, i) => (
        <span
          key={t.label}
          aria-hidden="true"
          className={`absolute hidden rounded-full px-4 py-2 text-[13px] font-extrabold uppercase tracking-[0.08em] shadow-[0_14px_28px_-14px_rgba(46,16,101,0.6)] transition-all duration-700 md:inline-block ${t.cls}`}
          style={{ opacity: on ? 1 : 0, scale: on ? '1' : '0.6', transitionDelay: `${0.6 + i * 0.12}s` }}
        >
          {t.label}
        </span>
      ))}
      <Kicker>The discovery shift</Kicker>
      <p ref={ref} className="relative mx-auto mb-0 mt-8 max-w-[1100px] text-[length:clamp(30px,5vw,76px)] font-extrabold uppercase leading-[1.02] tracking-[-0.035em]">
        SEO is how your brand gets{' '}
        <span className="relative inline-block whitespace-nowrap px-[0.12em] text-[#8b5cf6]">
          found
          <svg viewBox="0 0 220 90" preserveAspectRatio="none" className="pointer-events-none absolute -left-[10%] -top-[26%] h-[152%] w-[120%]" aria-hidden="true">
            <path
              d="M18 52 C 20 18, 120 6, 190 22 C 222 30, 214 70, 160 80 C 100 90, 20 82, 12 54 C 8 40, 40 22, 70 18"
              fill="none"
              stroke="#8b5cf6"
              strokeWidth="4"
              strokeLinecap="round"
              pathLength="1"
              style={{ strokeDasharray: 1, strokeDashoffset: on ? 0 : 1, transition: 'stroke-dashoffset 1.1s cubic-bezier(0.65,0,0.35,1) 0.3s' }}
            />
          </svg>
        </span>{' '}
        without paying for <Swipe>every click.</Swipe>
      </p>
      <p className="relative mx-auto mb-0 mt-6 max-w-[560px] text-[length:clamp(16px,1.3vw,19px)] leading-relaxed text-[#4e4e63]">
        When someone searches, your brand should show up. That&rsquo;s what SEO does.
      </p>
    </section>
  );
};

/* ── 5. our SEO services: Gen Z sticker wall — tilted colour-block cards, a rotated sticker tag on each,
   and the work inside as scattered pill stickers. No images or icons. ── */
const SVC_CARDS = [
  { card: 'bg-[#8b5cf6] text-white', tag: 'bg-white text-[#5b21b6]', chip: 'bg-white/15 text-white ring-1 ring-white/25', tilt: 'lg:-rotate-[1.5deg]' },
  { card: 'bg-[#2e1065] text-white', tag: 'bg-[#c4b5fd] text-[#2e1065]', chip: 'bg-white/10 text-[#ddd0ff] ring-1 ring-white/15', tilt: 'lg:rotate-[1.5deg]' },
  { card: 'bg-[#e4d8ff] text-[#1a0b3d]', tag: 'bg-[#2e1065] text-white', chip: 'bg-white text-[#2e1065]', tilt: 'lg:rotate-[1deg]' },
  { card: 'bg-white text-[#1a0b3d] ring-1 ring-[#e4dcf7]', tag: 'bg-[#8b5cf6] text-white', chip: 'bg-[#f3eeff] text-[#5b21b6]', tilt: 'lg:-rotate-[1.5deg]' },
  { card: 'bg-[#6d28d9] text-white', tag: 'bg-[#2e1065] text-[#ddd0ff]', chip: 'bg-white/15 text-white ring-1 ring-white/25', tilt: 'lg:rotate-[1deg]' },
];
const CHIP_TILTS = ['-rotate-[3deg]', 'rotate-[2deg]', 'rotate-[-1deg]', 'rotate-[3deg]'];

const Services = () => {
  const [ref, on] = useInView(0.15);
  return (
    <section className="bg-[#f5f3ee] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid items-end gap-6 md:grid-cols-[1.25fr_1fr]">
          <div className="relative">
            <span className="inline-block -rotate-2 rounded-lg bg-[#2e1065] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#ddd0ff]">What we do</span>
            <h2 className="m-0 mt-5 text-[length:clamp(30px,4.2vw,62px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
              Our SEO services that drive{' '}
              <span className="relative inline-block text-[#2e1065]">
                <span aria-hidden="true" className="absolute inset-x-[-0.08em] bottom-[0.04em] h-[0.42em] -rotate-1 rounded-[6px] bg-[#c4b5fd]" />
                <span className="relative">success</span>
              </span>
            </h2>
            <span className="mt-4 inline-block rotate-[4deg] rounded-full bg-[#8b5cf6] px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.1em] text-white shadow-[0_12px_24px_-12px_rgba(46,16,101,0.7)] md:absolute md:-top-2 md:right-[6%] md:mt-0">
              100% in-house
            </span>
          </div>
          <p className="m-0 max-w-[420px] text-[length:clamp(15px,1.2vw,17px)] leading-relaxed text-[#4e4e63] md:justify-self-end">
            From the first audit to the last backlink, every part of ranking is handled in-house.
          </p>
        </div>

        <div ref={ref} className="mt-[clamp(36px,4.4vw,64px)] grid gap-[clamp(14px,1.8vw,24px)] sm:grid-cols-2 lg:grid-cols-6">
          {DETAILED.map((s, i) => {
            const t = SVC_CARDS[i % SVC_CARDS.length];
            const big = i < 2;
            return (
              <article
                key={s.title}
                className={`group relative flex min-h-[clamp(240px,22vw,300px)] flex-col rounded-[clamp(22px,2.4vw,30px)] p-[clamp(20px,2.4vw,34px)] shadow-[0_26px_50px_-30px_rgba(20,6,50,0.6)] transition-transform duration-300 hover:-translate-y-1.5 hover:rotate-0 ${big ? 'lg:col-span-3' : 'lg:col-span-2'} ${i === 4 ? 'sm:col-span-2 lg:col-span-2' : ''} ${t.card} ${t.tilt}`}
                style={riseIn(on, i, 50)}
              >
                <span className={`absolute -top-3 right-5 rotate-[5deg] rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] shadow-[0_10px_20px_-10px_rgba(20,6,50,0.6)] transition-transform duration-300 group-hover:rotate-[-3deg] ${t.tag}`}>
                  {s.tag}
                </span>
                <h3 className={`m-0 max-w-[16ch] font-extrabold leading-[1] tracking-[-0.03em] ${big ? 'text-[length:clamp(28px,3vw,44px)]' : 'text-[length:clamp(22px,2vw,28px)]'}`}>{s.title}</h3>
                <ul className="m-0 mt-auto flex list-none flex-wrap gap-2 p-0 pt-7">
                  {s.chips.map((c, k) => (
                    <li key={c} className={`rounded-full px-3.5 py-1.5 text-[13px] font-bold transition-transform duration-300 group-hover:rotate-0 ${t.chip} ${CHIP_TILTS[(k + i) % CHIP_TILTS.length]}`}>
                      {c}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ── 6. why it matters: three steps that literally climb — tilted colour blocks with sticker step labels ── */
const Why = () => {
  const [ref, on] = useInView(0.2);
  const steps = [
    'bg-white text-[#1a0b3d] ring-1 ring-[#e4dcf7] lg:mt-[clamp(120px,12vw,180px)] lg:-rotate-[2deg]',
    'bg-[#e4d8ff] text-[#1a0b3d] lg:mt-[clamp(60px,6vw,90px)] lg:rotate-[1.5deg]',
    'bg-[#6d28d9] text-white lg:-rotate-[1.5deg]',
  ];
  const tags = ['bg-[#2e1065] text-[#ddd0ff]', 'bg-[#8b5cf6] text-white', 'bg-white text-[#5b21b6]'];
  return (
    <section className="bg-[#fbfaff] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1280px]">
        <div className="max-w-[760px]">
          <Kicker>The impact</Kicker>
          <Title className="mt-5">
            Why it <Swipe className="text-[#2e1065]">matters?</Swipe>
          </Title>
          <p className="mb-0 mt-4 text-[length:clamp(18px,1.6vw,24px)] font-semibold italic text-[#4e4e63]">&ldquo;Because if you&rsquo;re not showing up, you&rsquo;re missing out.&rdquo;</p>
        </div>

        <div ref={ref} className="mt-[clamp(40px,5vw,64px)] grid items-start gap-[clamp(28px,2.4vw,30px)] lg:grid-cols-3">
          {WHY.map((w, i) => {
            const dark = i === 2;
            return (
              <article key={w.title} className={`relative flex flex-col rounded-[clamp(24px,2.4vw,34px)] p-[clamp(22px,2.6vw,36px)] pt-[clamp(30px,3vw,42px)] shadow-[0_26px_50px_-30px_rgba(20,6,50,0.6)] transition-transform duration-300 hover:rotate-0 ${steps[i]}`} style={riseIn(on, i, 60)}>
                <span className={`absolute -top-3.5 left-6 rotate-[-4deg] rounded-full px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.14em] shadow-[0_10px_20px_-10px_rgba(20,6,50,0.6)] ${tags[i]}`}>Step {i + 1} ↑</span>
                <h3 className="m-0 text-[length:clamp(24px,2.3vw,34px)] font-extrabold leading-[1] tracking-[-0.02em]">{w.title}</h3>
                <p className={`mb-0 mt-3 text-[14px] leading-relaxed ${dark ? 'text-white/80' : 'text-[#4e4e63]'}`}>{w.desc}</p>
                {dark ? (
                  <div className="mt-6 rotate-[2deg] rounded-[20px] bg-white p-5 text-[#2e1065] shadow-[0_16px_30px_-16px_rgba(10,0,30,0.7)]">
                    <span className="block text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#8b5cf6]">Domain rating</span>
                    <span className="mt-1 block text-[48px] font-extrabold leading-none tracking-[-0.04em]">DR 89</span>
                    <span className="mt-2 block text-[12px] font-bold text-[#4e4e63]">Top 1.2% nationally · 104K indexed · 2.1M backlinks</span>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ── 7. ads vs SEO: two lines on one chart, on a card with a hard purple shadow and stickers ── */
const AdsVsSeo = () => {
  const [ref, on] = useInView(0.4);
  const draw = (delay) => ({ strokeDasharray: 1, strokeDashoffset: on ? 0 : 1, transition: `stroke-dashoffset 1.6s cubic-bezier(0.65,0,0.35,1) ${delay}s` });
  return (
    <section className="bg-[#f3eeff] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="relative mx-auto max-w-[1280px]">
        <span className="absolute -top-4 left-[clamp(20px,4vw,64px)] z-10 -rotate-[4deg] rounded-full bg-[#2e1065] px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#ddd0ff] shadow-[0_10px_20px_-10px_rgba(20,6,50,0.6)]">
          Sustainable momentum
        </span>
        <div className="grid items-center gap-[clamp(32px,5vw,72px)] overflow-hidden rounded-[clamp(28px,3vw,44px)] bg-white p-[clamp(24px,4vw,64px)] shadow-[12px_12px_0_#8b5cf6] lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h3 className="m-0 text-[length:clamp(28px,3.4vw,50px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
              And unlike ads — it <Swipe className="text-[#2e1065]">keeps working</Swipe> over time.
            </h3>
            <p className="mb-0 mt-4 max-w-[480px] text-[15px] leading-relaxed text-[#4e4e63]">
              Paid ads stop delivering the second your budget hits zero. Organic search authority delivers compounding dividends forever.
            </p>
            <a href="/case-studies" className="mt-7 inline-flex rounded-xl bg-[#8b5cf6] px-6 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.1em] text-white no-underline shadow-[5px_5px_0_#2e1065] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#2e1065] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[2px_2px_0_#2e1065]">
              Know more →
            </a>
          </div>
          <div ref={ref} className="relative">
            <span className="absolute -top-2 right-0 rotate-[6deg] rounded-full bg-[#8b5cf6] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-white">Compounding ↗</span>
            <svg viewBox="0 0 480 260" className="w-full" aria-label="Traffic from ads drops when the budget stops; traffic from SEO keeps growing">
              {[60, 120, 180].map((y) => (
                <line key={y} x1="0" x2="480" y1={y} y2={y} stroke="#efeaf8" />
              ))}
              <line x1="250" x2="250" y1="20" y2="240" stroke="#c4b5fd" strokeDasharray="5 6" />
              <text x="258" y="34" fill="#8b5cf6" fontSize="12" fontWeight="800">Ad budget stops</text>
              {/* ads */}
              <path d="M0 200 C40 120 90 110 140 108 S220 104 250 108 L260 230 L480 232" fill="none" stroke="#c9c5d6" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" style={draw(0)} />
              {/* seo */}
              <path d="M0 236 C80 232 140 220 200 196 S320 130 370 96 S450 40 480 26" fill="none" stroke="#8b5cf6" strokeWidth="6" strokeLinecap="round" pathLength="1" style={draw(0.4)} />
              <circle cx="480" cy="26" r="7" fill="#8b5cf6" style={{ opacity: on ? 1 : 0, transition: 'opacity .3s ease 1.9s' }} />
            </svg>
            <div className="mt-4 flex flex-wrap gap-2.5 text-[12px] font-extrabold uppercase tracking-[0.06em]">
              <span className="-rotate-2 rounded-full bg-[#8b5cf6] px-3 py-1.5 text-white">Organic (SEO)</span>
              <span className="rotate-2 rounded-full bg-[#ecebf2] px-3 py-1.5 text-[#6b6b7b]">Paid ads only</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── 8. process: three tilted number stickers joined by a dashed path ── */
const PROCESS_TONES = [
  'bg-[#8b5cf6] text-white -rotate-[6deg]',
  'bg-[#2e1065] text-[#ddd0ff] rotate-[5deg]',
  'bg-[#e4d8ff] text-[#2e1065] -rotate-[4deg]',
];

const Process = () => {
  const [ref, on] = useInView(0.25);
  return (
    <section className="bg-white px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1280px]">
        <div className="mx-auto max-w-[820px] text-center">
          <Kicker>Process</Kicker>
          <Title className="mt-5">
            How we make SEO <Swipe className="text-[#2e1065]">work for you</Swipe>
          </Title>
          <p className="mx-auto mb-0 mt-4 text-[length:clamp(16px,1.3vw,19px)] leading-relaxed text-[#4e4e63]">We don&apos;t follow trends. We set the standard.</p>
        </div>
        <ol ref={ref} className="relative m-0 mt-[clamp(40px,5vw,72px)] grid list-none gap-[clamp(28px,3vw,44px)] p-0 md:grid-cols-3">
          <span aria-hidden="true" className="absolute left-[16%] right-[16%] top-[clamp(40px,4.5vw,64px)] hidden border-t-[3px] border-dashed border-[#c4b5fd] md:block" />
          {HOW.map((s, i) => (
            <li key={s.number} className="group relative text-center" style={riseIn(on, i, 40)}>
              <span className={`relative mx-auto grid h-[clamp(80px,9vw,128px)] w-[clamp(80px,9vw,128px)] place-items-center rounded-[28%] text-[length:clamp(28px,3vw,44px)] font-extrabold tracking-[-0.04em] shadow-[0_24px_44px_-20px_rgba(46,16,101,0.7)] ring-[10px] ring-white transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105 ${PROCESS_TONES[i % PROCESS_TONES.length]}`}>
                {s.number}
              </span>
              <h3 className="m-0 mt-6 text-[length:clamp(22px,2.2vw,30px)] font-extrabold leading-none tracking-[-0.02em] text-[#2e1065]">{s.title}</h3>
              <p className="mx-auto mb-0 mt-3 max-w-[360px] text-[15px] leading-relaxed text-[#4e4e63]">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default function SEOPage() {
  return (
    <BrandPage lightTop>
      <SearchHero />
      <Authority />
      <Checklist />
      <Today />
      <Services />
      <Why />
      <AdsVsSeo />
      <Process />
    </BrandPage>
  );
}
