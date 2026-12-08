/* eslint-disable react/prop-types */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import servicesData from '../servicesData.json';
import { BrandPage, H1, Lead, useCountUp } from '../components/brand';
import { ReelVideo, riseIn, useInView } from '../components/Portfolio';
import FaqChat from '../home/FaqChat';

const serviceConfig = servicesData['performance-marketing'];
const IMG = (n) => `https://demo.sripadastudios.com/wp-content/uploads/2026/03/SSD_Performance-Marketing-Webpage-${n}.png`;

const STATS = [
  { end: 10, suffix: 'x', label: 'Avg ROAS delivered' },
  { end: 3, suffix: 'M+', label: 'Ad spend managed' },
  { end: 420, suffix: '%', label: 'Avg CTR improvement' },
  { end: 95, suffix: '%', label: 'Client retention' },
  { end: 180, suffix: '+', label: 'Campaigns launched' },
];

const HIGHLIGHT = {
  intro: "Creative + data + continuous optimization. Knowing what works, what doesn't, and refining every step along the way from targeting the right audience to optimising creatives and tracking real outcomes.",
  points: [
    'We build and manage campaigns that are designed to deliver outcomes, not just impressions, in both Meta and Google Ads.',
    'From targeting the right audience to optimising campaigns in real-time, everything is focused on performance.',
    'Track results, analyse, and get insight into what ad is working best for your target audience.',
  ],
};

// the funnel every campaign is built around (stages, not numbers)
const FUNNEL = [
  { stage: 'Reach', text: 'The right audience, by behaviour and intent', w: '100%', tone: 'bg-[#2e1065] text-white' },
  { stage: 'Click', text: 'Scroll-stopping creative and copy', w: '82%', tone: 'bg-[#5b21b6] text-white' },
  { stage: 'Lead', text: 'Landing pages built to convert', w: '64%', tone: 'bg-[#8b5cf6] text-white' },
  { stage: 'Customer', text: 'Tracked, optimised, scaled', w: '46%', tone: 'bg-[#ddd6fe] text-[#2e1065]' },
];

const CASES = [
  {
    brand: 'Fitness Factory',
    category: 'Gym & Fitness · Bengaluru',
    badge: '10x ROAS Delivered',
    subtitle: 'From ad strategy to creative production, we helped Fitness Factory build an engaged fitness community in Bengaluru and convert casual viewers into active gym members.',
    heading: "How We Scaled Fitness Factory's Growth with Performance Marketing.",
    highlights: [
      {
        num: '01',
        title: 'Target Precision',
        desc: "Strategically crafted to engage Bengaluru's health and fitness-conscious audience.",
      },
      {
        num: '02',
        title: 'Creative Direction',
        desc: 'Focused on compelling creative direction, video hooks, and targeted ad placement.',
      },
      {
        num: '03',
        title: 'Lead Optimization',
        desc: 'Used real-time performance tracking to drive high-quality leads and membership sign-ups.',
      },
      {
        num: '04',
        title: 'Measurable ROI',
        desc: 'Exceeded expectations with measurable results, improved ROI, and scalable growth potential.',
      },
    ],
    stats: [
      { label: 'Avg ROAS', val: '10x' },
      { label: 'Conversions', val: '+180%' },
      { label: 'Format', val: 'Reels + Funnel' },
    ],
    video: 'https://demo.sripadastudios.com/wp-content/uploads/2025/05/gym1-mp4.mp4',
    poster: '/social-media/posters/pm-fitness-factory.webp',
    logo: '/CLIENTS/fitness-factory.png',
  },
  {
    brand: 'Lilbeez Pre-school',
    category: 'Education & Admissions · Bengaluru',
    badge: 'Admissions Scaled',
    subtitle: 'From admissions funnels to targeted localized ads, we helped Lilbeez Pre-school reach prospective parents and fill classroom batches with predictability.',
    heading: "How We Scaled Lilbeez's Growth with Performance Marketing.",
    highlights: [
      {
        num: '01',
        title: 'Parent Demographics',
        desc: "Precisely engineered for Bengaluru's target education and young parent audience.",
      },
      {
        num: '02',
        title: 'Creative Precision',
        desc: 'Built with a clear focus on creative direction, ad precision, and consistent monitoring.',
      },
      {
        num: '03',
        title: 'Lead Quality',
        desc: 'Delivered strong lead quality, campus inquiries, and better campaign profitability.',
      },
      {
        num: '04',
        title: 'Scalable Impact',
        desc: 'Surpassed expectations with measurable, repeatable, and scalable performance results.',
      },
    ],
    stats: [
      { label: 'Ad ROI', val: '4.8x' },
      { label: 'Inquiries', val: '320+' },
      { label: 'Format', val: 'Admissions Funnel' },
    ],
    video: 'https://demo.sripadastudios.com/wp-content/uploads/2025/05/lilbeez1-mp4-2.mp4',
    poster: '/social-media/posters/pm-lilbeez.webp',
    logo: '/CLIENTS/lil-beez.png',
  },
];

const BRANDS = [
  { name: 'Tent Cinema', stat: '+180%', unit: 'Registrations', description: 'Scaled local awareness and drove direct enrollments via hyper-local Meta ad campaigns.', logo: '/CLIENTS/tent-cinema.png', img: '/case-studies/thumbs/tent-cinema.webp', tone: 'bg-[#8b5cf6] text-white' },
  { name: 'WMN', stat: '1.2M+', unit: 'Reach', description: 'Created high-impact social ad creatives paired with target-lookalike audience funnels.', logo: '/CLIENTS/wmn-doctors.png', img: '/creatives/hero/wmn.webp', tone: 'bg-[#adfa3b] text-[#0b0b0f]' },
  { name: 'Svatantra', stat: '+400%', unit: 'Attendance', description: 'Engineered buzz and retargeting ads that sold out cultural events across cities.', img: '/creatives/hero/svatantra.webp', tone: 'bg-[#6d28d9] text-white' },
  { name: 'The Copper Edge', stat: '+210%', unit: 'Direct sales', description: 'Built conversion-optimized sales landing pages paired with dynamic catalog ad retargeting.', logo: '/CLIENTS/the-copper-edge-eco-resort.png', tone: 'bg-[#0b0b0f] text-white' },
];

const SERVICES = [
  { title: 'Campaign Strategy & Planning', category: 'Funnel blueprint', headline: 'Every rupee spent with a plan', desc: 'We map out your campaign goals, audience, and funnel strategy to ensure every ad dollar is spent with purpose and precision.' },
  { title: 'Paid Ads (Google, Meta, YouTube)', category: 'Google · Meta · YouTube', headline: 'Ads that show up where buyers scroll', desc: 'We create and manage high-performing ad campaigns across Google, Meta, and YouTube to maximize reach and conversions.' },
  { title: 'Audience Targeting & Segmentation', category: 'Intent mapping', headline: 'The right people, at the right moment', desc: 'We identify and target the right audience segments based on behavior, demographics, and intent for better campaign performance.' },
  { title: 'Ad Creatives & Copy', category: 'Scroll-stopping creative', headline: 'Hooks that stop the thumb', desc: 'We design scroll-stopping visuals and write compelling ad copy that captures attention and drives action.' },
  { title: 'Landing Page Optimisation', category: 'Click to customer', headline: 'Pages that turn clicks into customers', desc: 'We optimize your landing pages for conversions, ensuring seamless user experience from click to conversion.' },
  { title: 'A/B Testing & Experimentation', category: 'Creative testing', headline: 'Test fast, scale what wins', desc: 'We continuously test ad variations, creatives, and messaging to identify what works best and scale winning campaigns.' },
  { title: 'Conversion Tracking & Analytics', category: 'Attribution & analytics', headline: 'Every click counted, every sale traced', desc: 'We implement precise tracking systems to measure every conversion, click, and customer action across all platforms.' },
  { title: 'Performance Monitoring & Reporting', category: 'Transparent reporting', headline: 'Reports you can actually read', desc: 'We provide transparent, data-driven reports that show exactly how your campaigns are performing and where to improve.' },
];

const WHY = [
  { num: '01', title: 'Deep-Funnel Strategy', description: 'We design and map every single touchpoint of your customer journey, stopping capital leaks and driving premium conversion yields.', metric: '100%', metricLabel: 'Funnel optimization' },
  { num: '02', title: 'Dynamic Creative Scaling', description: 'Running hundreds of hyper-focused ad variations, hooks, and content blocks concurrently to uncover high-converting campaigns instantly.', metric: '4.5x', metricLabel: 'CTR surge' },
  { num: '03', title: 'AI Bid Algorithms', description: 'Deploying automated routing scripts that dynamically shift budget to highest-ROAS ad sets in real-time, maximizing budget efficiency.', metric: 'Max', metricLabel: 'Capital efficiency' },
  { num: '04', title: 'Live Net-Profit Dashboard', description: 'Complete transparent reporting. Real-time metrics tracking actual net cash flow, customer acquisition cost, and recurring client lifetime value.', metric: '100%', metricLabel: 'Live metrics' },
];

const STEPS = [
  { title: 'Strategy Planning', desc: 'Define goals, KPIs, audience, and funnel direction. We map out every stage of your customer journey so campaigns launch with clarity and purpose.', img: IMG(47) },
  { title: 'Channel Selection', desc: 'Select platforms like Google Ads, Meta, YouTube, and more. We match each channel to your audience behaviour and business objectives.', img: IMG(46) },
  { title: 'Ad Creative', desc: 'Create engaging visuals and ad copy that convert. Every asset is designed to stop the scroll and drive meaningful action.', img: IMG(41) },
  { title: 'Campaign Execution', desc: 'Launch optimized campaigns with proper targeting and budgets. We set precise parameters to maximise reach and minimise waste.', img: IMG(42) },
  { title: 'Tracking & Analytics', desc: 'Use pixels, UTM tracking, and tools like GA4, Meta Pixel. Every click and conversion is measured to guide smarter decisions.', img: IMG(43) },
  { title: 'Optimization', desc: 'Test creatives, refine bids, and enhance audience targeting. Continuous improvement turns good campaigns into great ones.', img: IMG(44) },
  { title: 'Scaling', desc: "Scale high-performing campaigns for growth and profit. We expand what works and cut what doesn't — driving predictable returns.", img: IMG(45) },
];

const FAQS = [
  { q: 'What is Buzziwah?', a: 'Buzziwah is a Bengaluru-based conglomerate specializing in filmmaking, digital marketing, and research. We deliver creative and strategic solutions across three core verticals to help brands and individuals connect meaningfully with their audiences.' },
  { q: 'What services does Buzziwah offer?', a: 'Filmmaking: Short films, documentaries, promotional videos, and corporate films. Digital Marketing: Social media management, performance marketing, content creation, branding, and online reputation management. Research & Reach: Data-driven audience analysis, campaign planning, and customized strategies for better outreach.' },
  { q: 'Who are your clients?', a: 'We cater to small businesses, multinational corporations, startups, personal branding clients, and large-scale brands across industries.' },
  { q: 'What makes Buzziwah unique?', a: 'We combine creativity with strategy to deliver innovative solutions tailored to each project. Our young, dynamic team excels at breaking monotony and crafting imaginative campaigns that resonate deeply with the target audience.' },
  { q: 'Do you specialize in Kannada film promotions?', a: 'Yes. Under Sripada Studios Designs, we focus exclusively on Kannada films, handling logo creation, promotional videos, posters, social media management, event coverage, and more to align with filmmakers’ vision and audience.' },
  { q: 'Can you handle end-to-end digital marketing campaigns?', a: 'Absolutely. From social media marketing and performance ads to website design and content marketing, we provide end-to-end digital marketing solutions customized to your goals.' },
  { q: 'How experienced is your team?', a: 'Our team includes creative writers, editors, filmmakers, and digital marketing professionals with years of experience, all driven by a shared passion for storytelling and impactful campaigns.' },
  { q: 'Do you have examples of your past work?', a: 'Yes. We’ve completed 500+ projects for 100+ clients. Check out our portfolio for case studies and success stories that showcase our expertise.' },
];

const Kicker = ({ children, className = '' }) => (
  <span className={`inline-block rounded-full bg-[#8b5cf6] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white ${className}`}>{children}</span>
);
const Title = ({ children, className = '' }) => (
  <h2 className={`m-0 text-[length:clamp(30px,4.2vw,62px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] ${className}`}>{children}</h2>
);
const Count = ({ s, i, className = '' }) => {
  const [ref, n] = useCountUp(s.end, 1300 + i * 150);
  return (
    <span ref={ref} className={className}>
      {Math.floor(n)}
      {s.suffix}
    </span>
  );
};

/* ── 1. hero: reference bento layout with giant typography, card deck, and 3-card bottom bento ── */
const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f8f5ff] via-[#fbfaff] to-[#f3eeff] px-[1.5vw] sm:px-[2.5vw] pb-[clamp(50px,6vw,90px)] pt-[clamp(90px,8vw,125px)] text-[#0b0b0f]">
      {/* Background ambient radial glow */}
      <div className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 h-[450px] w-[85vw] max-w-[1300px] rounded-full bg-gradient-to-r from-[#ddd6fe]/35 via-[#c4b5fd]/25 to-[#fbcfe8]/25 blur-[90px]" />

      <h1 className="sr-only">Performance Marketing Services Bengaluru - Buzziwah</h1>

      {/* Main sleek rounded canvas container - extra wide, permanently visible */}
      <div 
        className="relative mx-auto max-w-[1560px] overflow-hidden rounded-[32px] sm:rounded-[44px] border border-[#ece7f6] bg-white p-6 sm:p-10 md:p-12 lg:p-14 shadow-[0_20px_60px_-20px_rgba(46,16,101,0.08)]"
      >
        {/* Giant Typographic Title + Overlapping Center Card Deck */}
        <div className="relative my-3 sm:my-6 md:my-8 flex min-h-[170px] sm:min-h-[220px] md:min-h-[270px] w-full items-center justify-center">
          {/* Background Giant Text: SVG guaranteed to stay 100% inside the card box */}
          <div className="w-full px-1 sm:px-3">
            <svg
              viewBox="0 0 1100 145"
              className="block h-auto w-full max-w-full select-none pointer-events-none"
              aria-hidden="true"
            >
              <text
                x="550"
                y="80"
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-[#1c1236]"
                style={{
                  fontFamily: "'Geom', 'Montserrat', sans-serif",
                  fontSize: '122px',
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                PERFORMANCE
              </text>
            </svg>
          </div>

          {/* Overlapping Center Tilted Card Deck */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="pointer-events-auto relative transition-transform duration-300 hover:scale-[1.03]">
              {/* Back Card 1 */}
              <div className="absolute inset-0 -rotate-[10deg] -translate-x-3 translate-y-2 rounded-[24px] border border-[#c4b5fd]/60 bg-[#d8b4fe]/50 shadow-lg" />
              {/* Middle Card 2 */}
              <div className="absolute inset-0 -rotate-[5deg] -translate-x-1.5 translate-y-1 rounded-[24px] border border-[#ddd6fe] bg-[#ede9fe] shadow-md" />
              {/* Front Main Card 3 */}
              <div className="relative flex aspect-[3/4] w-[145px] sm:w-[195px] md:w-[235px] rotate-[5deg] flex-col justify-between overflow-hidden rounded-[22px] md:rounded-[26px] border-2 border-white bg-[#1e1038] p-3.5 sm:p-4 shadow-[0_25px_50px_-12px_rgba(46,16,101,0.35)]">
                <img
                  src="/creatives/hero/fitness-factory.webp"
                  alt="Fitness Factory Ad Creative"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e1038]/95 via-transparent to-black/25" />

                {/* Top-right arrow circular button */}
                <div className="relative z-10 self-end">
                  <span className="grid h-7 w-7 sm:h-8 sm:w-8 place-items-center rounded-full bg-white/95 text-[13px] font-bold text-[#1e1038] shadow-md">
                    ↗
                  </span>
                </div>

                {/* Bottom Card Copy */}
                <div className="relative z-10">
                  <span className="block text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#ddd0ff]">
                    Capacity
                  </span>
                  <span className="block text-[17px] sm:text-[21px] font-black leading-tight text-white">
                    10x ROAS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Supporting Row: Left Description & Right Customer Reviews */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-8 pt-2">
          {/* Middle Left */}
          <div className="max-w-[440px]">
            <a
              href="#funnel"
              className="group inline-flex items-center gap-1.5 text-[13px] sm:text-[14px] font-extrabold text-[#6d28d9] no-underline transition-colors hover:text-[#5b21b6]"
            >
              <span className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              <span>Learn more</span>
            </a>
            <p className="m-0 mt-2 text-[13px] sm:text-[14px] font-medium leading-relaxed text-[#55526e]">
              {serviceConfig.subtitle}
            </p>
          </div>

          {/* Middle Right */}
          <div className="flex flex-col items-start sm:items-end">
            <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-wider text-[#6b6b7b]">
              Customer reviews
            </span>
            <div className="mt-2 flex items-center -space-x-2.5">
              <img
                src="/about page/team/WEBSITE-PAGE-7.webp"
                alt="Client review"
                className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <img
                src="/about page/team/WEBSITE-PAGE-8.webp"
                alt="Client review"
                className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <img
                src="/about page/team/WEBSITE-PAGE-9.webp"
                alt="Client review"
                className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <span className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full bg-[#ede9fe] text-[12px] font-black text-[#6d28d9] ring-2 ring-white shadow-sm">
                +
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bento Row: 3 Distinct Cards */}
        <div className="mt-8 sm:mt-11 grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {/* Card 1 (Left): Visual with star badge + numbered stats */}
          <div className="flex flex-col justify-between rounded-[24px] sm:rounded-[28px] border border-[#ede9fe] bg-white p-5 sm:p-6 shadow-[0_10px_30px_-15px_rgba(46,16,101,0.06)]">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[18px] bg-gradient-to-br from-[#8b5cf6]/20 via-[#ddd6fe]/30 to-[#f3eeff]">
              <img
                src="/creatives/hero/hearfon.webp"
                alt="Campaign growth preview"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-[#1e1038] text-white shadow-md">
                <span className="text-[13px]">✦</span>
              </div>
            </div>

            <div className="mt-5 flex flex-col divide-y divide-[#f0ebf8]">
              <div className="flex items-center justify-between py-2.5">
                <span className="font-mono text-[12px] font-bold text-[#8b5cf6]">01/</span>
                <span className="text-[13px] sm:text-[14px] font-bold text-[#1e1038]">
                  <Count s={STATS[0]} i={0} /> {STATS[0].label}
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="font-mono text-[12px] font-bold text-[#8b5cf6]">02/</span>
                <span className="text-[13px] sm:text-[14px] font-bold text-[#1e1038]">
                  <Count s={STATS[2]} i={1} /> {STATS[2].label}
                </span>
              </div>
              <div className="flex items-center justify-between py-2.5">
                <span className="font-mono text-[12px] font-bold text-[#8b5cf6]">03/</span>
                <span className="text-[13px] sm:text-[14px] font-bold text-[#1e1038]">
                  <Count s={STATS[4]} i={2} /> {STATS[4].label}
                </span>
              </div>
            </div>
          </div>

          {/* Card 2 (Center): Quote icon + Pill CTA + Bold statement with Deep-Funnel Strategy brand colors */}
          <div className="flex flex-col justify-between rounded-[24px] sm:rounded-[28px] border border-[#7c3aed]/40 bg-gradient-to-br from-[#7c3aed] to-[#4c1d95] p-6 sm:p-7 text-white shadow-[0_20px_45px_-20px_rgba(76,29,149,0.5)]">
            <div className="flex items-center justify-between">
              <svg className="h-10 w-10 fill-white text-white opacity-85 drop-shadow-sm" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              <a
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 py-1.5 pl-4 pr-1.5 text-[12px] font-extrabold uppercase tracking-wider text-white no-underline backdrop-blur-sm transition-all hover:bg-white hover:text-[#4c1d95]"
              >
                <span>Learn more</span>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[#4c1d95] transition-transform group-hover:scale-105">
                  <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </span>
              </a>
            </div>

            <div className="mt-8 sm:mt-10">
              <p className="m-0 text-[length:clamp(19px,1.9vw,24px)] font-bold leading-[1.25] tracking-tight text-white">
                We build and manage campaigns designed to deliver outcomes, not just impressions.
              </p>
            </div>
          </div>

          {/* Card 3 (Right): 4 stacked feature items with thumbnails */}
          <div className="relative flex flex-col justify-center rounded-[24px] sm:rounded-[28px] border border-[#ede9fe] bg-white p-5 sm:p-6 shadow-[0_10px_30px_-15px_rgba(46,16,101,0.06)]">
            <div className="flex flex-col gap-3.5">
              {/* Item 1 */}
              <div className="flex items-start gap-3">
                <div className="h-12 w-12 sm:h-13 sm:w-13 shrink-0 overflow-hidden rounded-[12px] border border-[#e4dcf7] bg-[#f3eeff]">
                  <img
                    src="/creatives/hero/little-kidz.webp"
                    alt="Strategy & Audience"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="m-0 text-[13px] sm:text-[14px] font-extrabold tracking-tight text-[#1e1038]">
                    Strategy & Audience
                  </h4>
                  <p className="m-0 mt-0.5 text-[11px] sm:text-[12px] leading-relaxed text-[#55526e]">
                    From targeting the right audience to optimising campaigns in real-time, everything is focused on performance.
                  </p>
                </div>
              </div>

              <div className="h-px w-full bg-[#f0ebf8]" />

              {/* Item 2 */}
              <div className="flex items-start gap-3">
                <div className="h-12 w-12 sm:h-13 sm:w-13 shrink-0 overflow-hidden rounded-[12px] border border-[#e4dcf7] bg-[#f3eeff]">
                  <img
                    src="/creatives/hero/aanya.webp"
                    alt="Paid Ads & Channels"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="m-0 text-[13px] sm:text-[14px] font-extrabold tracking-tight text-[#1e1038]">
                    Paid Ads & Channels
                  </h4>
                  <p className="m-0 mt-0.5 text-[11px] sm:text-[12px] leading-relaxed text-[#55526e]">
                    High-performing ad campaigns across Google, Meta, and YouTube to maximize reach and conversions.
                  </p>
                </div>
              </div>

              <div className="h-px w-full bg-[#f0ebf8]" />

              {/* Item 3 */}
              <div className="flex items-start gap-3">
                <div className="h-12 w-12 sm:h-13 sm:w-13 shrink-0 overflow-hidden rounded-[12px] border border-[#e4dcf7] bg-[#f3eeff]">
                  <img
                    src="/creatives/hero/hearfon.webp"
                    alt="Creative & Copy Testing"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="m-0 text-[13px] sm:text-[14px] font-extrabold tracking-tight text-[#1e1038]">
                    Creative & Copy Testing
                  </h4>
                  <p className="m-0 mt-0.5 text-[11px] sm:text-[12px] leading-relaxed text-[#55526e]">
                    Scroll-stopping visuals and high-converting copy tested continuously to scale winning hooks.
                  </p>
                </div>
              </div>

              <div className="h-px w-full bg-[#f0ebf8]" />

              {/* Item 4 */}
              <div className="flex items-start gap-3">
                <div className="h-12 w-12 sm:h-13 sm:w-13 shrink-0 overflow-hidden rounded-[12px] border border-[#e4dcf7] bg-[#f3eeff]">
                  <img
                    src="/creatives/hero/fitness-factory.webp"
                    alt="Measurable Outcomes"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="m-0 text-[13px] sm:text-[14px] font-extrabold tracking-tight text-[#1e1038]">
                    Measurable Outcomes
                  </h4>
                  <p className="m-0 mt-0.5 text-[11px] sm:text-[12px] leading-relaxed text-[#55526e]">
                    Track results, analyse, and get insight into what ad is working best for your target audience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ── 2. campaigns that pay off: the funnel ── */
const Funnel = () => {
  const [ref, on] = useInView(0.3);
  return (
    <section id="funnel" className="scroll-mt-24 bg-[#f3eeff] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="mx-auto grid max-w-[1280px] items-center gap-[clamp(36px,5vw,80px)] lg:grid-cols-[1fr_1.05fr]">
        <div>
          <Kicker>✦ Performance marketing ✦</Kicker>
          <Title className="mt-5">
            Campaigns that <span className="text-[#8b5cf6]">pay off</span>
          </Title>
          <p className="mb-0 mt-5 max-w-[540px] text-[length:clamp(16px,1.3vw,19px)] leading-relaxed text-[#4e4e63]">{HIGHLIGHT.intro}</p>
          <ul className="m-0 mt-7 flex list-none flex-col gap-4 p-0">
            {HIGHLIGHT.points.map((p, i) => (
              <li key={p} className="flex gap-4 text-[15px] leading-relaxed text-[#2e1065]">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white text-[13px] font-extrabold text-[#8b5cf6] shadow-[0_8px_18px_-10px_rgba(46,16,101,0.5)]">{i + 1}</span>
                <span className="pt-1 font-semibold">{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div ref={ref} className="flex flex-col items-center gap-2.5">
          {FUNNEL.map((f, i) => (
            <div
              key={f.stage}
              className={`flex min-h-[clamp(70px,7vw,92px)] flex-col items-center justify-center rounded-[22px] px-5 text-center shadow-[0_22px_40px_-26px_rgba(20,6,50,0.7)] ${f.tone}`}
              style={{ width: on ? f.w : '30%', opacity: on ? 1 : 0, transition: `width 900ms cubic-bezier(0.22,1,0.36,1) ${i * 140}ms, opacity 500ms ease ${i * 140}ms` }}
            >
              <span className="text-[length:clamp(20px,2vw,28px)] font-extrabold uppercase leading-none tracking-[-0.02em]">{f.stage}</span>
              <span className="mt-1 text-[12px] font-semibold opacity-80 max-sm:hidden">{f.text}</span>
            </div>
          ))}
          <span className="mt-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#6d28d9]">Every rupee tracked from first view to sale</span>
        </div>
      </div>
    </section>
  );
};

/* ── 3. growth stories: one big purple panel per client (white heading, results pills) holding a row of tilted
   white "pinned" cards — the reel plus the four things we did, each with a paperclip and a flat brand-colour object. ── */
const CASE_PANELS = ['bg-[#8b5cf6]', 'bg-[#6d28d9]'];
const CARD_TILTS = ['-rotate-[2deg]', 'rotate-[1.5deg]', '-rotate-[1deg]', 'rotate-[2deg]'];

const Paperclip = () => (
  <svg aria-hidden="true" viewBox="0 0 24 52" className="absolute -top-5 right-6 h-12 w-6 rotate-[14deg]">
    <path d="M8 16v22a6 6 0 0 0 12 0V12a9 9 0 0 0-18 0v28" fill="none" stroke="#a9a7bd" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

// flat objects for the four highlight cards (targeting, creative, leads, growth)
const CARD_ART = [
  <svg key="t" viewBox="0 0 80 80" className="h-full w-full">
    <circle cx="36" cy="44" r="30" fill="#8b5cf6" />
    <circle cx="36" cy="44" r="20" fill="#fff" />
    <circle cx="36" cy="44" r="11" fill="#adfa3b" />
    <path d="M36 44 70 10" stroke="#0b0b0f" strokeWidth="4" strokeLinecap="round" />
    <path d="M62 8h10v10" fill="none" stroke="#0b0b0f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="c" viewBox="0 0 80 80" className="h-full w-full">
    <rect x="18" y="8" width="44" height="66" rx="10" fill="#6d28d9" transform="rotate(10 40 41)" />
    <rect x="12" y="10" width="44" height="64" rx="10" fill="#8b5cf6" />
    <path d="M27 30v24l20-12z" fill="#adfa3b" />
  </svg>,
  <svg key="l" viewBox="0 0 80 80" className="h-full w-full">
    <path d="M8 12h64L48 42v22l-16 10V42z" fill="#8b5cf6" />
    <path d="M8 12h64l-8 9H16z" fill="#6d28d9" />
    <circle cx="62" cy="62" r="11" fill="#adfa3b" />
    <path d="m57 62 4 4 7-8" fill="none" stroke="#0b0b0f" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="g" viewBox="0 0 80 80" className="h-full w-full">
    <rect x="8" y="48" width="16" height="26" rx="4" fill="#ddd6fe" />
    <rect x="30" y="34" width="16" height="40" rx="4" fill="#8b5cf6" />
    <rect x="52" y="16" width="16" height="58" rx="4" fill="#6d28d9" />
    <path d="M10 36 30 20l12 8L68 6" fill="none" stroke="#adfa3b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
];

const PinCard = ({ tilt, children, className = '' }) => (
  <div className={`relative rounded-[22px] bg-white p-[clamp(16px,1.6vw,22px)] text-[#0b0b0f] shadow-[0_24px_40px_-22px_rgba(20,6,50,0.75)] transition-transform duration-300 hover:-translate-y-2 hover:rotate-0 ${tilt} ${className}`}>
    <Paperclip />
    {children}
  </div>
);

const Cases = () => {
  const [ref, on] = useInView(0.1);
  return (
    <section className="bg-[#f5f5f3] px-[3vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f] max-sm:px-4">
      <div className="mx-auto max-w-[1520px]">
        <div className="text-center">
          <span className="inline-block -rotate-2 rounded-lg bg-[#0b0b0f] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#adfa3b]">Growth stories</span>
          <h2 className="m-0 mt-5 whitespace-nowrap text-[length:clamp(28px,6.4vw,96px)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">
            Brands we{' '}
            <span className="relative inline-block text-[#6d28d9]">
              <span aria-hidden="true" className="absolute inset-x-[-0.08em] bottom-[0.06em] h-[0.38em] -rotate-1 rounded-[6px] bg-[#adfa3b]" />
              <span className="relative">scaled</span>
            </span>
          </h2>
          <p className="mx-auto mb-0 mt-5 max-w-[680px] text-balance text-[length:clamp(15px,1.2vw,18px)] font-semibold leading-relaxed text-[#4e4e63]">
            Real ad spends, real customer acquisition. Here is how we engineered campaigns that turned ad money into compounding business growth.
          </p>
        </div>

        <div ref={ref} className="mt-[clamp(44px,5vw,80px)] flex flex-col gap-[clamp(28px,3.4vw,48px)]">
          {CASES.map((c, ci) => (
            <article key={c.brand} className={`overflow-hidden rounded-[clamp(28px,3vw,44px)] px-[clamp(14px,3.4vw,52px)] pb-[clamp(28px,4vw,60px)] pt-[clamp(26px,3.4vw,48px)] text-white ${CASE_PANELS[ci % CASE_PANELS.length]}`} style={riseIn(on, ci)}>
              {/* panel header */}
              <div className="grid items-start gap-6 lg:grid-cols-[1.25fr_1fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    {c.logo ? (
                      <span className="inline-flex items-center rounded-xl bg-white px-3 py-1.5">
                        <img src={c.logo} alt={c.brand} loading="lazy" className="h-6 w-auto object-contain" />
                      </span>
                    ) : null}
                    <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white/90">{c.category}</span>
                  </div>
                  <h3 className="m-0 mt-4 text-[length:clamp(26px,3.2vw,48px)] font-extrabold leading-[1] tracking-[-0.03em]">{c.heading}</h3>
                </div>
                <div className="lg:pt-12">
                  <p className="m-0 text-[length:clamp(14px,1.1vw,16px)] leading-relaxed text-white/80">{c.subtitle}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {c.stats.map((s, si) => (
                      <span key={s.label} className={`inline-flex items-baseline gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-bold ${si === 0 ? 'bg-[#adfa3b] text-[#0b0b0f]' : 'bg-white text-[#2e1065]'}`}>
                        <span className="text-[15px] font-extrabold">{s.val}</span>
                        <span className="uppercase tracking-[0.08em] opacity-70">{s.label}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* pinned cards: a big reel card beside a 2x2 of highlight cards (reel swaps sides per client) */}
              <div className="mt-[clamp(30px,3.6vw,52px)] grid items-stretch gap-[clamp(22px,2.4vw,36px)] pb-8 pt-4 lg:grid-cols-[auto_1fr]">
                <PinCard tilt={ci % 2 ? 'rotate-[2deg]' : '-rotate-[2deg]'} className={`mx-auto w-[min(260px,70vw)] lg:w-[clamp(250px,21vw,320px)] ${ci % 2 ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden rounded-[14px]">
                    <ReelVideo src={c.video} poster={c.poster} label={`${c.brand} ad`} />
                  </div>
                  <span className="mt-3 inline-block rounded-full bg-[#adfa3b] px-3 py-1 text-[11px] font-extrabold uppercase tracking-[0.06em]">{c.badge}</span>
                </PinCard>
                <div className="grid grid-cols-2 gap-[clamp(12px,2vw,28px)] lg:grid-rows-2">
                  {c.highlights.map((h, hi) => (
                    <PinCard key={h.num} tilt={CARD_TILTS[hi % CARD_TILTS.length]} className="flex flex-col max-sm:!p-3.5 sm:min-h-[200px]">
                      <h4 className="m-0 pr-5 text-[length:clamp(15px,1.6vw,24px)] font-extrabold leading-[1.1] tracking-[-0.02em]">{h.title}</h4>
                      <p className="m-0 mt-1.5 text-[12px] leading-snug text-[#4e4e63] sm:mt-2 sm:text-[length:clamp(13px,1vw,15px)]">{h.desc}</p>
                      <div className="mt-auto flex items-end justify-between gap-2 pt-3">
                        <span className="rounded-full bg-[#ede9fe] px-2 py-1 text-[10px] font-extrabold tracking-[0.1em] text-[#6d28d9] sm:px-2.5 sm:text-[11px]">Step {h.num}</span>
                        <span className="block h-[clamp(48px,8vw,120px)] w-[clamp(48px,8vw,120px)] shrink-0">{CARD_ART[hi % CARD_ART.length]}</span>
                      </div>
                    </PinCard>
                  ))}
                </div>
              </div>

              <a
                href="/case-studies"
                className="inline-flex items-center gap-2 rounded-xl bg-[#adfa3b] px-6 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#0b0b0f] no-underline shadow-[5px_5px_0_#0b0b0f] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#0b0b0f] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[2px_2px_0_#0b0b0f]"
              >
                Explore case study <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ── 4. brands we have marketed: a coverflow. The centre card shows the brand's work with its name over it;
   the cards peeking out either side are solid colour blocks with the result. Arrows, dots, swipe, auto-advance. ── */
const BOARD_MS = 4500;

const Board = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView(0.3);
  const startX = useRef(null);
  const n = BRANDS.length;
  const go = (d) => setActive((a) => (a + d + n) % n);

  useEffect(() => {
    if (paused || !inView) return undefined;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), BOARD_MS);
    return () => clearTimeout(t);
  }, [active, paused, inView, n]);

  const b = BRANDS[active];

  return (
    <section className="overflow-hidden bg-[#f5f5f3] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1280px]">
        <div className="text-center">
          <span className="inline-block rotate-2 rounded-lg bg-[#0b0b0f] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#adfa3b]">Success stories</span>
          <h2 className="m-0 mt-5 text-[length:clamp(30px,5vw,80px)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
            Brands we have <span className="text-[#6d28d9]">marketed</span>
          </h2>
          <p className="mx-auto mb-0 mt-5 max-w-[620px] text-balance text-[length:clamp(15px,1.2vw,18px)] font-semibold leading-relaxed text-[#4e4e63]">
            We turn ad spends into pure customer acquisition. Here is how we scaled metrics for brands that demand real business growth.
          </p>
        </div>

        {/* stage */}
        <div
          ref={ref}
          role="region"
          aria-roledescription="carousel"
          aria-label="Brands we have marketed"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onPointerDown={(e) => { startX.current = e.clientX; }}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            const dx = e.clientX - startX.current;
            startX.current = null;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          }}
          className="relative mx-auto mt-[clamp(36px,4.4vw,64px)] h-[clamp(300px,40vw,520px)] max-w-[1100px] touch-pan-y select-none"
        >
          {BRANDS.map((x, i) => {
            let off = (i - active + n) % n;
            if (off > n / 2) off -= n;
            const center = off === 0;
            const hidden = Math.abs(off) > 1;
            return (
              <button
                key={x.name}
                type="button"
                tabIndex={hidden ? -1 : 0}
                aria-hidden={hidden}
                aria-label={center ? `${x.name}: ${x.stat} ${x.unit}` : `Show ${x.name}`}
                onClick={() => !center && setActive(i)}
                className={`absolute left-1/2 top-1/2 aspect-square w-[clamp(220px,40vw,500px)] overflow-hidden rounded-[clamp(18px,2vw,28px)] border-0 p-0 text-left outline-none focus-visible:ring-4 focus-visible:ring-[#adfa3b] shadow-[0_34px_60px_-30px_rgba(20,6,50,0.6)] transition-all duration-[650ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] ${center ? 'cursor-default' : 'cursor-pointer'} ${x.tone}`}
                style={{
                  transform: `translate(-50%, -50%) translateX(${off * 68}%) scale(${center ? 1 : 0.74})`,
                  zIndex: center ? 3 : hidden ? 1 : 2,
                  opacity: hidden ? 0 : 1,
                  pointerEvents: hidden ? 'none' : 'auto',
                }}
              >
                {/* colour face: what the side cards show */}
                <span className={`absolute inset-0 flex flex-col p-[clamp(18px,2.4vw,32px)] transition-[align-items] ${off > 0 ? 'items-end text-right' : 'items-start text-left'}`}>
                  <span className="text-[length:clamp(11px,1vw,14px)] font-extrabold">The {x.name} effect</span>
                  <span className="mt-2 text-[length:clamp(36px,5.4vw,80px)] font-extrabold leading-[0.9] tracking-[-0.04em]">{x.stat}</span>
                  <span className="mt-1 text-[length:clamp(18px,2.4vw,34px)] font-extrabold leading-[1] tracking-[-0.03em]">{x.unit}</span>
                  <span className="mt-auto text-[length:clamp(14px,1.5vw,20px)] font-extrabold uppercase tracking-[0.02em]">{x.name}</span>
                </span>

                {/* photo face: what the centre card shows */}
                <span className={`absolute inset-0 transition-opacity duration-500 ${center ? 'opacity-100' : 'opacity-0'}`}>
                  {x.img ? (
                    <img src={x.img} alt="" loading="lazy" draggable="false" className="h-full w-full object-cover" />
                  ) : (
                    <span className="grid h-full w-full place-items-center bg-white">
                      <img src={x.logo} alt="" loading="lazy" draggable="false" className="h-[55%] w-[55%] object-contain" />
                    </span>
                  )}
                  {x.img ? <span className="absolute inset-0 bg-[#0b0b0f]/35" /> : null}
                  {x.img ? (
                    <span className="absolute inset-0 grid place-items-center px-6 text-center text-[length:clamp(30px,5vw,72px)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-white">
                      {x.name}
                    </span>
                  ) : null}
                  <span className="absolute left-4 top-4 inline-flex items-baseline gap-1.5 rounded-full bg-[#adfa3b] px-3.5 py-1.5 text-[#0b0b0f] sm:left-5 sm:top-5">
                    <span className="text-[15px] font-extrabold">{x.stat}</span>
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.1em]">{x.unit}</span>
                  </span>
                </span>
              </button>
            );
          })}

          {/* arrows */}
          {[-1, 1].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => go(d)}
              aria-label={d < 0 ? 'Previous brand' : 'Next brand'}
              className={`absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full border-0 bg-white text-[#2e1065] shadow-[0_10px_24px_-12px_rgba(20,6,50,0.6)] transition-colors hover:bg-[#adfa3b] ${d < 0 ? 'left-0' : 'right-0'}`}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
              </svg>
            </button>
          ))}
        </div>

        {/* dots */}
        <div className="mt-6 flex justify-center gap-2">
          {BRANDS.map((x, i) => (
            <button
              key={x.name}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${x.name}`}
              aria-current={i === active}
              className={`h-2 cursor-pointer rounded-full border-0 p-0 transition-all duration-300 ${i === active ? 'w-6 bg-[#6d28d9]' : 'w-2 bg-[#c9c4d8] hover:bg-[#8b5cf6]'}`}
            />
          ))}
        </div>

        {/* what we did for the brand in the centre */}
        <div aria-live="polite" className="mx-auto mt-8 max-w-[560px] text-center">
          <p key={b.name} className="m-0 text-[length:clamp(15px,1.2vw,18px)] leading-relaxed text-[#4e4e63] [animation:pm-fade_500ms_ease]">
            <strong className="text-[#0b0b0f]">{b.name}.</strong> {b.description}
          </p>
          <style>{`@keyframes pm-fade { from { opacity: 0; transform: translateY(8px) } to { opacity: 1; transform: none } }`}</style>
          <a href="/case-studies" className="mt-6 inline-flex rounded-full bg-[#0b0b0f] px-6 py-3 text-[13px] font-extrabold uppercase tracking-[0.1em] text-white no-underline transition-colors hover:bg-[#6d28d9]">
            See full campaign breakdowns →
          </a>
        </div>
      </div>
    </section>
  );
};

/* ── 5. ad plans that kick off: heading, then the eight services as plain cards — 2 rows x 4 columns
   (homepage services palette, italic line). ── */
const SVC_THEMES = [
  { bg: 'linear-gradient(150deg, #6d28d9 0%, #5b21b6 60%, #2e1065 130%)', text: 'text-white', accent: 'text-[#adfa3b]', desc: 'text-white/80' },
  { bg: '#ffffff', text: 'text-[#0b0b0f]', accent: 'text-[#6d28d9]', desc: 'text-[#4e4e63]' },
  { bg: '#e4d8ff', text: 'text-[#1a0b3d]', accent: 'text-[#6d28d9]', desc: 'text-[#3b2a63]' },
  { bg: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)', text: 'text-white', accent: 'text-[#adfa3b]', desc: 'text-white/85' },
];
// second row shifts the colours by two so no column repeats a colour
const SVC_THEME_ORDER = [0, 1, 2, 3, 2, 3, 0, 1];

const Rail = () => {
  const [ref, on] = useInView(0.15);
  return (
    <section className="bg-[#f5f5f3] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1320px]">
        <div className="text-center">
          <span className="inline-block -rotate-2 rounded-lg bg-[#0b0b0f] px-3.5 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#adfa3b]">What we run</span>
          <h2 className="m-0 mt-5 text-[length:clamp(30px,5vw,80px)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em]">
            Ad plans that <span className="text-[#6d28d9]">kick off</span>
          </h2>
        </div>

        <div ref={ref} className="mt-[clamp(36px,4.4vw,64px)] grid grid-cols-2 gap-[clamp(10px,1.4vw,20px)] lg:grid-cols-4">
          {SERVICES.map((s, i) => {
            const t = SVC_THEMES[SVC_THEME_ORDER[i % SVC_THEME_ORDER.length]];
            return (
              <article
                key={s.title}
                className={`flex flex-col rounded-[clamp(16px,1.8vw,22px)] p-[clamp(14px,1.8vw,26px)] shadow-[0_22px_50px_-28px_rgba(20,6,50,0.55)] ring-1 ring-black/5 transition-transform duration-300 hover:-translate-y-1 ${t.text}`}
                style={{ background: t.bg, ...riseIn(on, i, 40) }}
              >
                <h3 className="m-0 text-[length:clamp(15px,1.5vw,22px)] font-extrabold leading-[1.1] tracking-[-0.02em]">{s.title}</h3>
                <p className={`m-0 mt-2 font-serif text-[length:clamp(13px,1.1vw,16px)] italic leading-snug ${t.accent}`}>&ldquo;{s.headline}&rdquo;</p>
                <p className={`m-0 mt-2.5 text-[length:clamp(12px,0.95vw,14px)] leading-relaxed ${t.desc}`}>{s.desc}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-[clamp(28px,3vw,44px)] text-center">
          <a href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-[#adfa3b] px-6 py-3.5 text-[13px] font-extrabold uppercase tracking-[0.08em] text-[#0b0b0f] no-underline shadow-[5px_5px_0_#0b0b0f] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#0b0b0f] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[2px_2px_0_#0b0b0f]">
            Plan my campaign <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

/* ── 6. why choose us: bento ── */
const Why = () => {
  const [ref, on] = useInView(0.2);
  const tones = [
    'bg-gradient-to-br from-[#7c3aed] to-[#4c1d95] text-white lg:col-span-2',
    'bg-[#ddd6fe] text-[#1a0b3d]',
    'bg-white text-[#1a0b3d] ring-1 ring-[#e4dcf7]',
    'bg-[#2e1065] text-white lg:col-span-2',
  ];
  return (
    <section className="bg-[#fbfaff] px-[5vw] py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1280px]">
        <div className="grid items-end gap-6 md:grid-cols-[1fr_1fr]">
          <div>
            <Kicker>✦ The Buzziwah edge ✦</Kicker>
            <Title className="mt-5">
              Why <span className="text-[#8b5cf6]">choose us</span>
            </Title>
          </div>
          <p className="m-0 max-w-[440px] text-[length:clamp(15px,1.2vw,17px)] leading-relaxed text-[#4e4e63] md:justify-self-end">
            Four things that make every rupee of your ad budget work harder.
          </p>
        </div>
        <div ref={ref} className="mt-[clamp(32px,4vw,56px)] grid gap-[clamp(14px,1.6vw,22px)] sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w, i) => {
            const light = i === 1 || i === 2;
            return (
              <article key={w.num} className={`flex min-h-[clamp(240px,22vw,300px)] flex-col rounded-[clamp(24px,2.4vw,34px)] p-[clamp(22px,2.6vw,36px)] shadow-[0_26px_50px_-34px_rgba(20,6,50,0.7)] ${tones[i]}`} style={riseIn(on, i, 50)}>
                <div className="flex items-start justify-between gap-4">
                  <span className={`text-[12px] font-extrabold tracking-[0.16em] ${light ? 'text-[#8b5cf6]' : 'text-[#ddd0ff]'}`}>{w.num}</span>
                  <span className="text-right">
                    <span className="block text-[length:clamp(36px,4vw,64px)] font-extrabold leading-none tracking-[-0.05em]">{w.metric}</span>
                    <span className={`mt-1 block text-[11px] font-extrabold uppercase tracking-[0.14em] ${light ? 'text-[#6d28d9]' : 'text-white/70'}`}>{w.metricLabel}</span>
                  </span>
                </div>
                <h3 className="m-0 mt-auto pt-6 text-[length:clamp(22px,2.1vw,30px)] font-extrabold leading-none tracking-[-0.02em]">{w.title}</h3>
                <p className={`mb-0 mt-3 max-w-[560px] text-[14px] leading-relaxed ${light ? 'text-[#4e4e63]' : 'text-white/75'}`}>{w.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ── 7. process: a winding road (like "Meet the Mad Crew" on About). Steps snake left→right, right→left;
   each stop is a round image with a shape behind it; a line draws along the road as you scroll ── */
const ROAD_SHAPES = [
  (c) => <g fill={c}>{[0, 45, 90, 135].map((d) => <rect key={d} x="39" y="0" width="22" height="100" rx="3" transform={`rotate(${d} 50 50)`} />)}</g>,
  (c) => (
    <g stroke={c} strokeWidth="5">
      {Array.from({ length: 28 }, (_, i) => {
        const a = (i / 28) * Math.PI * 2;
        return <line key={i} x1={50 + Math.cos(a) * 30} y1={50 + Math.sin(a) * 30} x2={50 + Math.cos(a) * 50} y2={50 + Math.sin(a) * 50} />;
      })}
    </g>
  ),
  (c) => (
    <g fill={c}>
      {Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2;
        const cx = 50 + Math.cos(a) * 28;
        const cy = 50 + Math.sin(a) * 28;
        return <ellipse key={i} cx={cx} cy={cy} rx="17" ry="22" transform={`rotate(${(a * 180) / Math.PI + 90} ${cx} ${cy})`} />;
      })}
    </g>
  ),
  (c) => <path fill={c} d="M50 0 C54 34 66 46 100 50 C66 54 54 66 50 100 C46 66 34 54 0 50 C34 46 46 34 50 0 Z" />,
];
const ROAD_COLORS = ['#c4b5fd', '#8b5cf6', '#ddd6fe', '#a78bfa'];
const STEP_TONES = [
  'bg-gradient-to-br from-[#8b5cf6] to-[#4c1d95] text-white',
  'bg-white text-[#2e1065] ring-1 ring-[#e4dcf7]',
  'bg-[#2e1065] text-white',
  'bg-[#ddd6fe] text-[#2e1065]',
];

const roadPath = (pts) => {
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    d += ` C ${p1.x + (p2.x - p0.x) / 6} ${p1.y + (p2.y - p0.y) / 6}, ${p2.x - (p3.x - p1.x) / 6} ${p2.y - (p3.y - p1.y) / 6}, ${p2.x} ${p2.y}`;
  }
  return d;
};

// desktop: 3-wide snake; phones: one column that zig-zags left/right (circles hold the text, so they need room)
const roadLayout = (width) => {
  const mobile = width < 640;
  if (mobile) {
    const size = Math.min(width * 0.74, 270);
    const top = size / 2 + 20;
    const swing = (width - size) / 2 - 4;
    const points = STEPS.map((_, i) => ({ x: width / 2 + (i % 2 ? swing : -swing), y: top + i * (size * 0.92) }));
    const last = points[points.length - 1];
    const end = { x: width / 2, y: last.y + size / 2 + 60 };
    return { mobile, size, points, end, height: end.y + 270 };
  }
  const cols = 3;
  const size = Math.min(270, width * 0.25);
  const rowH = size + 90;
  const stagger = 60;
  const padX = size / 2 + 40;
  const top = size / 2 + 30;
  const points = STEPS.map((_, i) => {
    const row = Math.floor(i / cols);
    const k = i % cols;
    const col = row % 2 === 0 ? k : cols - 1 - k;
    return { x: padX + (col * (width - 2 * padX)) / (cols - 1), y: top + row * rowH + (col % 2 === 1 ? stagger : 0) };
  });
  const last = points[points.length - 1];
  // the "Ready to scale?" card sits in the free space of the last row, beside the final step
  const end = { x: Math.min(width - 270, last.x + (width - 2 * padX) * 0.78), y: last.y };
  return { mobile, size, points, end, height: last.y + size / 2 + 80 };
};

const Process = () => {
  const boxRef = useRef(null);
  const lineRef = useRef(null);
  const tipRef = useRef(null);
  const [width, setWidth] = useState(1000);
  const { mobile, size, points, end, height } = useMemo(() => roadLayout(width), [width]);
  const d = useMemo(() => roadPath([...points, end]), [points, end]);

  useLayoutEffect(() => {
    const ro = new ResizeObserver(([e]) => setWidth(Math.round(e.contentRect.width)));
    ro.observe(boxRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const line = lineRef.current;
    const tip = tipRef.current;
    const total = line.getTotalLength();
    line.style.strokeDasharray = `${total}`;
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = boxRef.current.getBoundingClientRect();
      const p = Math.min(Math.max((window.innerHeight * 0.6 - box.top - points[0].y) / (end.y - points[0].y || 1), 0), 1);
      line.style.strokeDashoffset = `${total * (1 - p)}`;
      const pt = line.getPointAtLength(total * p);
      tip.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
      tip.style.opacity = p > 0 ? '1' : '0';
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [d, points, end]);

  return (
    <section className="overflow-hidden bg-[#f5f3ee] px-4 py-[clamp(64px,7vw,110px)] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1100px]">
        <div className="mx-auto max-w-[820px] text-center">
          <Kicker>✦ Our workflow ✦</Kicker>
          <Title className="mt-5">
            Performance marketing <span className="text-[#8b5cf6]">process</span>
          </Title>
          <p className="mx-auto mb-0 mt-4 max-w-[620px] text-[length:clamp(16px,1.3vw,19px)] leading-relaxed text-[#4e4e63]">
            A clean, data-led system that takes campaigns from planning to scale without losing clarity, speed, or performance.
          </p>
        </div>

        <div ref={boxRef} className="relative mt-[clamp(36px,4vw,56px)] w-full" style={{ height }}>
          <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
            <path d={d} fill="none" stroke="#fbfaff" strokeWidth={size * 1.12} strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} fill="none" stroke="#2e1065" strokeOpacity="0.14" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
            <path ref={lineRef} d={d} fill="none" stroke="#8b5cf6" strokeWidth="4" strokeLinecap="round" />
            <g ref={tipRef} style={{ opacity: 0 }}>
              <circle r="11" fill="#8b5cf6" stroke="#fff" strokeWidth="4" />
            </g>
          </svg>

          {STEPS.map((s, i) => {
            const { x, y } = points[i];
            const flip = i % 2 === 0 ? 1 : -1;
            const light = i % STEP_TONES.length === 1 || i % STEP_TONES.length === 3;
            return (
              <div key={s.title} className="group absolute" style={{ left: x - size / 2, top: y - size / 2, width: size, height: size }}>
                <svg
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                  className="absolute transition-transform duration-500 group-hover:rotate-[25deg]"
                  style={{ width: size * 0.62, height: size * 0.62, left: flip > 0 ? -size * 0.14 : size * 0.52, top: -size * 0.12 }}
                >
                  {ROAD_SHAPES[i % ROAD_SHAPES.length](ROAD_COLORS[i % ROAD_COLORS.length])}
                </svg>
                <div
                  className={`absolute inset-0 z-[1] flex flex-col items-center justify-center rounded-full text-center shadow-[0_22px_44px_-22px_rgba(46,16,101,0.7)] transition-transform duration-300 group-hover:scale-[1.04] ${STEP_TONES[i % STEP_TONES.length]}`}
                  style={{ padding: `${size * 0.13}px ${size * 0.15}px` }}
                >
                  <h3 className="m-0 font-extrabold leading-[1.05] tracking-[-0.02em]" style={{ fontSize: Math.max(16, size * 0.078) }}>
                    {s.title}{'\u00a0'}<span className={light ? 'text-[#8b5cf6]' : 'text-[#c4b5fd]'}>•</span>
                  </h3>
                  <p className={`mb-0 mt-2 leading-snug ${light ? 'text-[#4e4e63]' : 'text-white/80'}`} style={{ fontSize: Math.max(12, size * 0.05) }}>
                    {s.desc}
                  </p>
                </div>
              </div>
            );
          })}

          {/* last stop */}
          <div
            className="absolute z-[2] w-[min(520px,calc(100%-8px))] -translate-x-1/2 -rotate-1 rounded-[28px] bg-gradient-to-br from-[#7c3aed] to-[#2e1065] px-[clamp(20px,4vw,40px)] pb-8 pt-10 text-center text-white shadow-[0_30px_60px_-30px_rgba(46,16,101,0.8)]"
            style={{ left: end.x, top: mobile ? end.y - 12 : end.y - 60 }}
          >
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 -rotate-3 whitespace-nowrap rounded-full bg-white px-4 py-1.5 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#6d28d9] shadow-[0_10px_20px_-10px_rgba(46,16,101,0.6)]">
              ✦ Final stop
            </span>
            <h3 className="m-0 text-[length:clamp(28px,3.4vw,42px)] font-extrabold leading-[1.02] tracking-[-0.02em]">
              Ready to <span className="text-[#c4b5fd]">scale?</span>
            </h3>
            <p className="mx-auto mb-0 mt-3 max-w-md text-[15px] leading-relaxed text-white/80">Let&rsquo;s map your funnel and launch campaigns that pay for themselves.</p>
            <a href="/contact" className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-[13px] font-extrabold uppercase tracking-[0.1em] text-[#2e1065] no-underline transition-transform hover:-translate-y-0.5">
              Get in touch →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const PerformanceMarketing = () => (
  <BrandPage lightTop>
    <Hero />
    <Funnel />
    <Cases />
    <Board />
    <Rail />
    <Why />
    <Process />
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

export default PerformanceMarketing;
