/* eslint-disable react/prop-types */
import { PillLink, Sticker } from './ui';

// Featured case study: Kovedaa, in a big purple card (homepage service-card style)
const HIGHLIGHTS = [
  'User-focused website structure',
  'Showcases acting courses & faculty',
  'Clean visual storytelling',
  'Responsive design for mobile users',
  'Minimalistic UI that reflects artistic values',
];

const OUTCOMES = [
  'Boosted visibility among aspiring actors',
  'Stronger digital brand presence',
  'Lasting impression in performing arts education',
  'Easy navigation & CTA engagement',
  'Reflects artistic values',
];

const List = ({ title, items }) => (
  <div className="rounded-[clamp(18px,2vw,26px)] bg-white/10 p-[clamp(18px,2vw,26px)]">
    <h4 className="m-0 mb-4 text-[12px] font-extrabold uppercase tracking-[0.16em] text-[#adfa3b]">{title}</h4>
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[length:clamp(15px,1.15vw,17px)] font-medium leading-snug text-white/90">
          <span aria-hidden="true" className="text-[#adfa3b]">✦</span>
          {t}
        </li>
      ))}
    </ul>
  </div>
);

const Section3 = () => (
  <section className="bg-[#8b5cf6] px-[5vw] py-[clamp(80px,9vw,140px)] text-white">
    <div className="mx-auto max-w-[1320px]">
      <div className="grid items-center gap-[clamp(36px,6vw,96px)] lg:grid-cols-[0.85fr_1.15fr]">
        <div className="overflow-hidden rounded-[clamp(20px,2.2vw,32px)] shadow-[0_40px_80px_-40px_rgba(20,6,50,0.8)]">
          <img src="/creatives/web/kovedaa-site.webp" alt="Kovedaa eCommerce website on desktop and mobile" width="1080" height="1350" loading="lazy" className="block h-auto w-full" />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <Sticker tone="lime">Case study</Sticker>
            <span className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-white/70">Ecommerce website</span>
          </div>
          <h2 className="m-0 mt-6 text-[length:clamp(34px,4.4vw,68px)] font-extrabold uppercase leading-[0.92] tracking-[-0.035em]">
            Kovedaa skincare website
          </h2>
          <p className="mb-0 mt-5 max-w-[620px] text-[length:clamp(16px,1.4vw,20px)] leading-relaxed text-white/85">
            Designed and developed a modern eCommerce website for Kovedaa, blending Ayurvedic heritage with a clean,
            conversion-focused user experience.
          </p>
          <div className="mt-[clamp(28px,3vw,44px)] grid gap-[clamp(14px,1.6vw,22px)] md:grid-cols-2">
            <List title="Project highlights" items={HIGHLIGHTS} />
            <List title="Outcome" items={OUTCOMES} />
          </div>
          <PillLink href="/case-studies" tone="lime" className="mt-[clamp(28px,3vw,44px)]">
            Know more
          </PillLink>
        </div>
      </div>
    </div>
  </section>
);

export default Section3;
