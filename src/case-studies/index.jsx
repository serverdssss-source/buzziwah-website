/* eslint-disable react/prop-types */
import { useEffect } from "react";
import { CASE_STUDIES_DATA } from "./data";
import { creativeFor } from "./creatives";

export { CASE_STUDIES_DATA };

const stripLabel = (s) => s.replace(/^(Solution|What We Did|The result)\s*:\s*/i, "");

// Section heading on the purple page
const Heading = ({ kicker, children }) => (
  <div className="mb-8">
    <span className="inline-block -rotate-2 rounded-full bg-[#2e1065] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#ddd0ff]">
      ✦ {kicker}
    </span>
    <h2 className="m-0 mt-4 max-w-4xl text-[length:clamp(30px,4.2vw,58px)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
      {children}
    </h2>
  </div>
);

const Panel = ({ className = "", children }) => (
  <div className={`rounded-[clamp(20px,2.2vw,28px)] p-[clamp(22px,3vw,40px)] shadow-[0_24px_48px_-24px_rgba(46,16,101,0.55)] ${className}`}>
    {children}
  </div>
);

const Label = ({ children, className = "" }) => (
  <span className={`text-[12px] font-bold uppercase tracking-[0.16em] ${className}`}>{children}</span>
);

export default function CaseStudyPage({ id }) {
  const caseId = CASE_STUDIES_DATA[id] ? id : "aanya-hospital";
  const data = CASE_STUDIES_DATA[caseId];
  const others = Object.keys(CASE_STUDIES_DATA).filter((k) => k !== caseId);
  const name = data.client.split(" — ")[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [caseId]);

  return (
    <div className="bg-[#8b5cf6] px-[clamp(12px,2vw,28px)] pb-[clamp(56px,7vw,100px)] pt-[clamp(84px,8vw,110px)] font-['Geom','Montserrat',sans-serif] text-[#0b0b0f]">
      <div className="mx-auto max-w-[1300px]">
        <a
          href="/case-studies"
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[12px] font-bold uppercase tracking-[0.14em] text-[#0b0b0f] no-underline transition-transform duration-150 hover:-translate-x-1"
        >
          <span aria-hidden="true">←</span> All case studies
        </a>

        {/* ── HERO ── */}
        <section className="mt-5 grid items-center gap-[clamp(28px,4vw,56px)] rounded-[clamp(20px,2.4vw,32px)] bg-[#fbfaff] p-[clamp(22px,3.6vw,56px)] shadow-[0_24px_48px_-24px_rgba(46,16,101,0.55)] lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="-rotate-2 rounded-full bg-[#efe7ff] px-3 py-1 text-[#6d28d9] text-[11px] font-bold uppercase tracking-[0.14em]">
                {data.category}
              </span>
              <span className="rounded-full bg-[#2e1065] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#ddd0ff]">
                {data.subCategory}
              </span>
            </div>
            <h1 className="m-0 mt-5 text-[length:clamp(44px,7vw,104px)] font-bold leading-[0.95] tracking-[-0.045em]">
              {name}
            </h1>
            <p className="mt-4 max-w-2xl text-[length:clamp(17px,1.6vw,22px)] leading-snug text-[#4e4e63]">{data.tagline}</p>

            <div className="mt-8 grid grid-cols-3 gap-[clamp(8px,1.2vw,16px)]">
              {data.stats.map((st, i) => (
                <div
                  key={st.label}
                  className={`rounded-[16px] p-[clamp(10px,1.4vw,18px)] ${
                    ["bg-[#e4d8ff]", "bg-[#f3eeff]", "bg-[#2e1065] text-white"][i % 3]
                  }`}
                >
                  <div className={`text-[length:clamp(17px,2.8vw,40px)] font-bold leading-none tracking-[-0.03em] max-sm:text-[length:4.6vw] ${i % 3 === 1 ? "text-[#6d28d9]" : ""}`}>
                    {st.value}
                  </div>
                  <div className={`mt-2 text-[length:clamp(9px,0.85vw,12px)] font-bold uppercase tracking-[0.08em] ${i % 3 === 2 ? "text-white/75" : "text-[#4e4e63]"}`}>
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[380px]">
            <div className="rotate-2 overflow-hidden rounded-[22px] bg-[#0b0b0f] shadow-[0_24px_48px_-20px_rgba(46,16,101,0.6)]">
              {data.video ? (
                <video src={data.video} poster={data.image} autoPlay muted loop playsInline className="block aspect-[4/5] w-full object-cover" />
              ) : (
                <img src={data.image} alt={`${name} campaign`} className="block aspect-[4/5] w-full object-cover" />
              )}
            </div>
            <span className="absolute -left-4 -top-4 -rotate-12 rounded-full bg-white px-4 py-2 text-[#6d28d9] shadow-[0_8px_20px_-8px_rgba(46,16,101,0.5)] text-[12px] font-bold uppercase tracking-[0.12em]">
              {data.video ? "▶ Live work" : "✦ Live work"}
            </span>
          </div>
        </section>

        {/* ── CHALLENGE ── */}
        <section className="mt-[clamp(64px,8vw,110px)]">
          <Heading kicker="The challenge">Where {name} was stuck</Heading>
          <div className="grid gap-7 md:grid-cols-2">
            <Panel className="bg-white">
              <Label className="text-[#6d28d9]">01 · The problem</Label>
              <p className="mt-4 text-[length:clamp(16px,1.3vw,19px)] leading-relaxed text-[#2a2a36]">{data.problem}</p>
            </Panel>
            <Panel className="bg-[#efe7ff] md:translate-y-8">
              <Label>02 · What we found</Label>
              <p className="mt-4 text-[length:clamp(16px,1.3vw,19px)] leading-relaxed">{data.assessment}</p>
            </Panel>
          </div>
        </section>

        {/* ── PLAN ── */}
        <section className="mt-[clamp(80px,9vw,130px)]">
          <Heading kicker="The plan">{stripLabel(data.actionTitle)}</Heading>
          <div className={`grid gap-6 sm:grid-cols-2 ${data.actions.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {data.actions.map((act, i) => (
              <div
                key={act.num}
                className={`rounded-[22px] bg-white p-6 text-[#0b0b0f] shadow-[0_20px_40px_-24px_rgba(46,16,101,0.55)] transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 ${
                  i % 2 ? "rotate-[1.2deg]" : "-rotate-[1.2deg]"
                }`}
              >
                <span className="text-[length:clamp(40px,4vw,60px)] font-bold leading-none tracking-[-0.04em] text-[#8b5cf6]">{act.num}</span>
                <h3 className="m-0 mt-4 text-[20px] font-bold leading-tight">{act.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4e4e63]">{act.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── RESULT ── */}
        <section className="mt-[clamp(80px,9vw,130px)]">
          <Panel className="relative overflow-hidden bg-[#2e1065] text-white">
            <span aria-hidden="true" className="pointer-events-none absolute -top-[0.2em] right-[0.05em] select-none text-[length:clamp(160px,22vw,320px)] font-bold leading-none text-[#cbb8ff]/20">
              &rdquo;
            </span>
            <Label className="text-[#cbb8ff]">✦ The result</Label>
            <blockquote className="relative m-0 mt-5 max-w-4xl text-[length:clamp(22px,2.8vw,40px)] font-semibold leading-[1.2] tracking-[-0.02em]">
              &ldquo;{stripLabel(data.result)}&rdquo;
            </blockquote>
            <div className="mt-8 flex flex-wrap gap-3">
              {data.stats.map((st) => (
                <span key={st.label} className="rounded-full border border-[#cbb8ff]/50 bg-white/5 px-4 py-1.5 text-[13px] font-bold">
                  <span className="text-[#ddd0ff]">{st.value}</span> <span className="text-white/80">{st.label}</span>
                </span>
              ))}
            </div>
          </Panel>
        </section>

        {/* ── EXTRA DETAILS (only for case studies that have them) ── */}
        {(data.keywordRankings || data.projectOverview || data.funnelPerformance || data.aboutClient || data.servicesList || data.keyResultsList || data.visuals?.palette) && (
          <section className="mt-[clamp(80px,9vw,130px)]">
            <Heading kicker="The details">Behind the numbers</Heading>
            <div className="grid gap-7 md:grid-cols-2">
              {data.keywordRankings && (
                <Panel className="bg-white md:col-span-2">
                  <Label className="text-[#6d28d9]">Keyword rankings</Label>
                  <div className="mt-5 divide-y-2 divide-[#0b0b0f]/10">
                    {data.keywordRankings.map((kw) => (
                      <div key={kw.keyword} className="flex flex-wrap items-center gap-x-5 gap-y-2 py-4">
                        <span className="rounded-full bg-[#efe7ff] px-3 py-1 text-[13px] font-bold text-[#6d28d9]">{kw.ranking}</span>
                        <span className="text-[18px] font-bold">{kw.keyword}</span>
                        <span className="text-[14px] text-[#4e4e63] sm:ml-auto">{kw.intent}</span>
                      </div>
                    ))}
                  </div>
                </Panel>
              )}

              {data.projectOverview && (
                <Panel className="bg-white md:col-span-2">
                  <Label className="text-[#6d28d9]">Project overview</Label>
                  <dl className="m-0 mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                    {Object.entries(data.projectOverview).map(([k, v]) => (
                      <div key={k}>
                        <dt className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#4e4e63]">{k}</dt>
                        <dd className="m-0 mt-1 text-[16px] font-bold leading-snug">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </Panel>
              )}

              {data.funnelPerformance && (
                <Panel className="bg-[#efe7ff] md:col-span-2">
                  <Label>Funnel performance</Label>
                  <p className="mt-4 max-w-4xl text-[length:clamp(16px,1.3vw,19px)] leading-relaxed">{data.funnelPerformance}</p>
                </Panel>
              )}

              {data.aboutClient && (
                <Panel className="bg-white">
                  <Label className="text-[#6d28d9]">About the client</Label>
                  <p className="mt-4 text-[16px] leading-relaxed text-[#2a2a36]">{data.aboutClient}</p>
                </Panel>
              )}

              {(data.servicesList || data.keyResultsList) && (
                <Panel className="bg-[#efe7ff]">
                  <Label>{data.servicesList ? "Services offered" : "Key results"}</Label>
                  <ul className="m-0 mt-4 list-none space-y-2.5 p-0">
                    {(data.servicesList || data.keyResultsList).map((item) => (
                      <li key={item} className="flex gap-3 text-[16px] font-medium leading-snug">
                        <span aria-hidden="true">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </Panel>
              )}

              {data.visuals?.palette && (
                <Panel className="bg-white md:col-span-2">
                  <Label className="text-[#6d28d9]">Brand palette</Label>
                  <div className="mt-5 flex flex-wrap gap-4">
                    {data.visuals.palette.map((c) => (
                      <div key={c} className="text-center">
                        <span className="block h-20 w-20 rounded-[16px] ring-1 ring-black/10" style={{ background: c }} />
                        <span className="mt-2 block text-[12px] font-bold uppercase tracking-[0.08em] text-[#4e4e63]">{c}</span>
                      </div>
                    ))}
                  </div>
                </Panel>
              )}
            </div>
          </section>
        )}

        {/* ── MORE WORK ── */}
        <section className="mt-[clamp(80px,9vw,130px)]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Heading kicker="Keep scrolling">More stories</Heading>
            <a href="/case-studies" className="mb-8 text-[13px] font-bold uppercase tracking-[0.14em] text-white no-underline hover:underline">
              View all →
            </a>
          </div>
          <div className="-mx-[clamp(12px,2vw,28px)] flex snap-x gap-5 overflow-x-auto px-[clamp(12px,2vw,28px)] pb-4 pt-1 [scrollbar-width:none]">
            {others.map((k) => {
              const item = CASE_STUDIES_DATA[k];
              return (
                <a
                  key={k}
                  href={`/case-study/${k}`}
                  className="group w-[clamp(180px,20vw,240px)] shrink-0 snap-start text-[#0b0b0f] no-underline"
                >
                  <span className="block aspect-[3/4] overflow-hidden rounded-[18px] bg-[#ddd] transition-transform duration-200 group-hover:-translate-y-1">
                    <img src={creativeFor(k) || item.image} alt={item.client} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </span>
                  <span className="mt-3 block text-[17px] font-bold leading-tight text-white">{item.client.split(" — ")[0]}</span>
                  <span className="block text-[13px] text-white/75">{item.subCategory}</span>
                </a>
              );
            })}
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="mt-[clamp(64px,8vw,110px)] rounded-[28px] bg-[#2e1065] px-6 py-[clamp(40px,5vw,64px)] shadow-[0_24px_48px_-24px_rgba(46,16,101,0.55)] text-center text-white">
          <h2 className="m-0 text-[length:clamp(28px,3.6vw,48px)] font-bold leading-tight tracking-[-0.02em]">
            Want results like {name}?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[length:clamp(15px,1.3vw,18px)] text-white/90">
            Let&rsquo;s build creative campaigns that demand attention.
          </p>
          <a
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-[14px] font-bold uppercase tracking-[0.12em] text-[#2e1065] no-underline transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5"
          >
            Kickstart a project <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </div>
  );
}
