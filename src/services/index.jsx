import { FiBarChart2, FiEdit3, FiFilm, FiMonitor, FiPenTool, FiSearch, FiSmartphone, FiUsers } from 'react-icons/fi';
import { Accent, BrandPage, Button, CARD, Lead, Pill, Section, Sticker } from '../components/brand';

const services = [
  { num: '01', title: 'Social Media Management', text: 'Content, community, and growth strategies to keep your brand active and loved.', href: '/social-media', icon: FiSmartphone },
  { num: '02', title: 'Performance Marketing', text: 'ROI-first paid campaigns across search, social, and display with transparent reporting.', href: '/performance-marketing', icon: FiBarChart2 },
  { num: '03', title: 'Branding & Identity', text: 'Build memorable brands with naming, visual systems, and clear messaging.', href: '/branding', icon: FiPenTool },
  { num: '04', title: 'Website Development', text: 'Fast, beautiful, conversion-focused websites engineered for growth.', href: '/website-development', icon: FiMonitor },
  { num: '05', title: 'Video Production', text: 'Cinematic storytelling, ads, and product films that stop the scroll.', href: '/video-production', icon: FiFilm },
  { num: '06', title: 'Search Engine Optimization', text: 'Technical and on-page optimization to keep your brand discoverable.', href: '/seo', icon: FiSearch },
  { num: '07', title: 'Influencer Marketing', text: 'Creator partnerships that build trust and amplify reach.', href: '/influencer-marketing', icon: FiUsers },
  { num: '08', title: 'Content Solutions', text: 'Strategy, copy, and creative assets tailored to your brand voice.', href: '/content-solution', icon: FiEdit3 },
  // Outdoor Marketing is switched off
  // { num: '09', title: 'Outdoor Marketing', text: 'Command attention and build immense brand trust in high-traffic real-world zones.', href: '/outdoor-marketing', icon: '🏙️' },
];

// card colours cycle like the Case Studies list
const TONES = ['bg-white', 'bg-[#f3eeff]', 'bg-[#2e1065] text-white', 'bg-white', 'bg-[#adfa3b]', 'bg-[#f3eeff]'];

const Services = () => (
  <BrandPage>
    {/* hero: outlined card on purple (Case Studies style) */}
    <section className="bg-[#8b5cf6] px-[clamp(12px,3vw,40px)] pb-[clamp(40px,5vw,72px)] pt-[clamp(96px,8vw,120px)]">
      <div className={`relative mx-auto max-w-[1280px] bg-[#fbfaff] px-[clamp(20px,4vw,64px)] py-[clamp(36px,5vw,72px)] text-center ${CARD}`}>
        <Sticker className="absolute left-[4%] top-[10%] -rotate-6 max-md:hidden">✦ Strategy</Sticker>
        <Sticker tone="purple" className="absolute right-[4%] top-[14%] rotate-6 max-md:hidden">✦ Production</Sticker>
        <Sticker tone="white" className="absolute bottom-[12%] right-[8%] -rotate-3 max-md:hidden">✦ Performance</Sticker>
        <Pill>✦ Buzziwah ✦</Pill>
        <h1 className="m-0 mt-5 text-[length:clamp(38px,6.6vw,104px)] font-extrabold uppercase leading-[0.9] tracking-[-0.045em]">
          <span className="sr-only">Digital Marketing Services in Bengaluru: </span>
          <span className="block">Everything you need</span>
          <span className="block text-[#8b5cf6]">to grow online</span>
        </h1>
        <Lead className="mx-auto mt-5 max-w-[640px]">
          We design integrated service stacks that connect your brand story with measurable outcomes. Choose a single
          service or combine them into a tailored growth plan.
        </Lead>
        <ul className="m-0 mt-6 flex list-none flex-wrap justify-center gap-x-6 gap-y-2 p-0 text-[13px] font-extrabold uppercase tracking-[0.12em] md:hidden">
          {['Strategy', 'Production', 'Performance'].map((f) => (
            <li key={f}>
              <span className="text-[#8b5cf6]">✦</span> {f}
            </li>
          ))}
        </ul>
      </div>
    </section>

    {/* services */}
    <Section>
      <div className="grid gap-[clamp(18px,2.2vw,30px)] sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const tone = TONES[i % TONES.length];
          const dark = tone.includes('#2e1065');
          const Icon = s.icon;
          return (
            <a
              key={s.num}
              href={s.href}
              className={`group flex flex-col p-[clamp(22px,2.4vw,32px)] no-underline transition-transform duration-200 hover:-translate-y-1 ${tone} ${dark ? '' : 'text-[#0b0b0f]'} ${CARD}`}
            >
              <div className="flex items-start justify-between">
                <span className={`grid h-14 w-14 place-items-center rounded-[16px] border-2 border-[#0b0b0f] text-[26px] text-[#0b0b0f] shadow-[3px_3px_0_#0b0b0f] ${i % 2 ? 'rotate-6' : '-rotate-6'} ${dark ? 'bg-[#adfa3b]' : 'bg-white'}`}>
                  <Icon aria-hidden="true" strokeWidth={1.75} />
                </span>
                <span className="text-[13px] font-extrabold tracking-[0.12em] opacity-60">({s.num})</span>
              </div>
              <h2 className="m-0 mt-6 text-[length:clamp(22px,2vw,28px)] font-extrabold uppercase leading-[1] tracking-[-0.025em]">{s.title}</h2>
              <p className={`mb-6 mt-3 text-[15px] leading-relaxed ${dark ? 'text-white/75' : 'text-[#4e4e63]'}`}>{s.text}</p>
              <span
                className={`mt-auto inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#0b0b0f] px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.1em] text-[#0b0b0f] transition-colors ${dark ? 'bg-[#adfa3b]' : 'bg-white group-hover:bg-[#adfa3b]'}`}
              >
                View service <span aria-hidden="true">→</span>
              </span>
            </a>
          );
        })}
      </div>
      <div className="mt-[clamp(40px,5vw,64px)] text-center">
        <Button href="/contact">
          Build my growth plan <Accent light>→</Accent>
        </Button>
      </div>
    </Section>
  </BrandPage>
);

export default Services;
