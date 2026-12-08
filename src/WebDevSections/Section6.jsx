import { Hl, Title } from './ui';

// A glimpse into our work: website screenshots scrolling past in outlined frames
const SHOTS = ['/corsal/image.webp', '/corsal/2.webp', '/corsal/3.webp', '/corsal/4.webp', '/corsal/5.webp', '/corsal/6.webp', '/corsal/7.webp'];

const Section6 = () => (
  <section className="overflow-hidden bg-[#f5f5f3] py-[clamp(70px,9vw,130px)] text-[#0b0b0f]">
    <Title className="mx-auto max-w-[1200px] px-[5vw] text-center">
      <span className="block sm:whitespace-nowrap">A glimpse into our</span>
      <span className="block sm:whitespace-nowrap">
        <Hl>impactful</Hl> solutions
      </span>
    </Title>
    <div className="mt-[clamp(36px,4.4vw,64px)] flex w-max animate-[wd-glimpse_40s_linear_infinite] gap-[clamp(16px,2vw,28px)] px-3">
      {[...SHOTS, ...SHOTS].map((src, i) => (
        <div
          key={i}
          aria-hidden={i >= SHOTS.length}
          className={`aspect-[9/16] w-[clamp(220px,22vw,320px)] shrink-0 overflow-hidden rounded-[22px] border-2 border-[#0b0b0f] bg-white shadow-[5px_5px_0_#0b0b0f] ${i % 2 ? 'rotate-[1.5deg]' : '-rotate-[1.5deg]'}`}
        >
          <img src={src} alt={i < SHOTS.length ? `Website built by Buzziwah ${i + 1}` : ''} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
        </div>
      ))}
    </div>
    <style>{`
      @keyframes wd-glimpse { to { transform: translateX(-50%); } }
      @media (prefers-reduced-motion: reduce) { .animate-\\[wd-glimpse_40s_linear_infinite\\] { animation: none; } }
    `}</style>
  </section>
);

export default Section6;
