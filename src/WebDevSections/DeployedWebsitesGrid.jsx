/* eslint-disable react/prop-types */
import { PillLink } from './ui';

const DeployedWebsitesGrid = () => {
  const deployedSites = [
    {
      name: "Kovedaa",
      url: "https://kovedaa.com/",
      image: "/creatives/web/kovedaa-site.webp",
      domain: "Wellness & Ayurvedic Skincare",
      outcome: "Seamless Ecommerce Integration",
      stat: "+240% Order Volume",
      description: "A gorgeous, high-conversion online store blending holistic Ayurvedic heritage with advanced modern shopping UX."
    },
    {
      name: "Aanya Hospital",
      featured: true, // purple card
      url: "https://aanyahospital.com/",
      image: "/creatives/web/lg/aanya-web-mockup.webp",
      pos: "object-[50%_45%]",
      domain: "Healthcare & Patient Services",
      outcome: "Integrated Patient Booking",
      stat: "Instant Appointments",
      description: "Clean, ultra-secure hospital portal engineered for swift emergency contacts, appointments, and medical service listings."
    },
    {
      name: "WMN",
      url: "https://wmnhealthcareservices.com/",
      image: "/creatives/web/wmn.webp",
      domain: "Womens Healthcare & Diagnostics",
      outcome: "Interactive Symptom Assessment",
      stat: "1.5M+ Digital Queries",
      description: "A premium, compassionate digital medical space customized for specialized women's health consulting and virtual check-ins."
    },
    {
      name: "New Samrat Restaurant",
      url: "https://samratrestaurantsheshadripuram.com/",
      image: "/creatives/web/samrat.webp",
      domain: "Gastronomy & Online Ordering",
      outcome: "Dynamic Visual Food Menu",
      stat: "3.5x More Deliveries",
      description: "Slick, responsive digital showcase featuring high-res imagery, table booking workflows, and instant delivery ordering integration."
    },
    {
      name: "Crime Stoppers",
      url: "https://crimestopper.in/",
      image: "/branding/crime-stopper-2.webp",
      domain: "Public Safety & Incident Alerts",
      outcome: "Encrypted Secure Anonymity",
      stat: "Zero-Trace Security",
      description: "A vital, state-grade emergency and secure anonymous reporting platform built to strict cybersecurity guidelines."
    },
    {
      name: "SVNI",
      url: "https://svnps.srividyaniketangroup.com/",
      image: "/branding/svni-3.webp",
      domain: "Educational Institute Portal",
      outcome: "LMS & Student Enrolment",
      stat: "12,000+ Active Students",
      description: "Academic powerhouse website organizing course directories, student portals, online registration systems, and curriculum archives."
    },
    {
      name: "MR Constructions",
      featured: true, // purple card
      url: "https://mrconstruction.in/",
      image: "/creatives/web/lg/mrc-web-mockup.webp",
      pos: "object-[50%_25%]",
      domain: "Construction & Real Estate",
      outcome: "Project Portfolio & Enquiries",
      stat: "Lead-Ready Project Showcase",
      description: "A clean, trustworthy site that showcases completed and ongoing projects and turns visitors into site-visit enquiries."
    }
  ];

  const Arrow = ({ className = '' }) => (
    <span
      aria-hidden="true"
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-[20px] leading-none transition-transform duration-300 group-hover:rotate-45 ${className}`}
    >
      ↗
    </span>
  );

  return (
    <section className="bg-[#f5f5f3] px-[4vw] py-[clamp(56px,7vw,110px)]">
      <div className="mx-auto max-w-[1360px] rounded-[clamp(24px,3vw,40px)] bg-[#0b0b0f] p-[clamp(20px,3.4vw,56px)] text-white">
        {/* header */}
        <div className="mb-[clamp(28px,3.6vw,52px)] flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#adfa3b]">Digital portfolio</span>
            <h2 className="m-0 mt-3 text-[length:clamp(30px,4.4vw,64px)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em]">
              Websites that <br className="hidden sm:block" />
              we&rsquo;ve <span className="text-[#adfa3b]">deployed</span>
            </h2>
          </div>
          <p className="m-0 max-w-[380px] text-[15px] leading-relaxed text-white/60 md:text-right">
            Crafted to perfection. From responsive layouts to lightning-fast interactions, we build websites that turn
            traffic into brand trust.
          </p>
        </div>

        {/* cards */}
        <div className="grid gap-[clamp(14px,1.6vw,22px)] sm:grid-cols-2 lg:grid-cols-4">
          {deployedSites.map((site) => {
            const { featured } = site;
            return (
              <a
                key={site.name}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit the ${site.name} website (opens in a new tab)`}
                className={`group flex flex-col rounded-[22px] no-underline p-[clamp(18px,1.8vw,24px)] transition-colors duration-300 ${
                  featured ? 'bg-[#8b5cf6]' : 'bg-[#1b1b22] hover:bg-[#8b5cf6]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3
                    className={`m-0 text-[length:clamp(22px,2vw,30px)] font-extrabold leading-[1.02] tracking-[-0.02em] transition-colors duration-300 ${
                      featured ? 'text-white' : 'text-[#adfa3b] group-hover:text-white'
                    }`}
                  >
                    {site.name}
                  </h3>
                  <Arrow className="border border-white/25 text-white" />
                </div>
                <span className="mt-3 block text-[11px] font-bold uppercase tracking-[0.1em] text-white/80">{site.domain}</span>
                <p className="mb-4 mt-2 text-[13px] leading-relaxed text-white/60 group-hover:text-white/85">
                  {site.description}
                </p>
                <span
                  className={`mb-4 mt-auto inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-bold ${
                    featured ? 'bg-white/15 text-white' : 'bg-white/[0.07] text-white/80 group-hover:bg-white/15'
                  }`}
                >
                  {site.stat}
                </span>

                <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] bg-[#2a2a33]">
                  {site.image ? (
                    <img
                      src={site.image}
                      alt={`${site.name} website project by Buzziwah`}
                      loading="lazy"
                      className={`h-full w-full object-cover ${site.pos || 'object-top'} transition-transform duration-500 group-hover:scale-105`}
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center bg-[#2a2a33] text-[54px] font-extrabold uppercase tracking-[-0.04em] text-white/20 group-hover:text-[#adfa3b]">
                      {site.name.split(' ').map((w) => w[0]).join('').slice(0, 3)}
                    </div>
                  )}
                  {featured && (
                    <Arrow className="absolute bottom-3 left-3 h-12 w-12 bg-[#adfa3b] text-[22px] font-bold text-[#0b0b0f]" />
                  )}
                </div>
              </a>
            );
          })}

          {/* your brand here */}
          <a
            href="/contact"
            className="group flex flex-col justify-between rounded-[22px] bg-[#adfa3b] p-[clamp(18px,1.8vw,24px)] text-[#0b0b0f] no-underline"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="m-0 text-[length:clamp(22px,2vw,30px)] font-extrabold leading-[1.02] tracking-[-0.02em]">
                Your brand here
              </h3>
              <Arrow className="bg-[#0b0b0f] text-[#adfa3b]" />
            </div>
            <p className="mb-0 mt-6 text-[14px] leading-relaxed text-[#0b0b0f]/75">
              Let&rsquo;s co-author the perfect digital home for your brand story.
            </p>
            <span className="mt-6 text-[13px] font-extrabold uppercase tracking-[0.12em]">Launch now →</span>
          </a>
        </div>

        {/* case studies banner */}
        <div className="mt-[clamp(20px,2.4vw,32px)] flex flex-col items-start justify-between gap-5 rounded-[22px] border border-white/10 bg-[#1b1b22] p-[clamp(20px,2.6vw,36px)] md:flex-row md:items-center">
          <div>
            <h3 className="m-0 text-[length:clamp(20px,2vw,28px)] font-extrabold leading-tight tracking-[-0.02em]">
              Explore complete deployed site audits
            </h3>
            <p className="mb-0 mt-2 max-w-[520px] text-[14px] leading-relaxed text-white/60">
              Custom architectures, performance results and design structures we implemented.
            </p>
          </div>
          <PillLink href="/case-studies" tone="lime" className="shrink-0 border-[#adfa3b] shadow-none">
            Know more
          </PillLink>
        </div>
      </div>
    </section>
  );
};

export default DeployedWebsitesGrid;
