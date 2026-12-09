/* eslint-disable react/prop-types */
import { useState, useEffect, useRef } from "react";
import { CASE_STUDIES_DATA } from "./data";
import { creativeFor } from "./creatives";

// Map case study categories to the filter pills
const getFilterCategory = (category) => {
  const cat = category.toLowerCase();
  if (cat === "healthcare") return "healthcare";
  if (cat === "cosmetics" || cat === "ornament") return "cosmetics";
  if (cat === "public figure" || cat === "education" || cat === "entertainment") return "cinema";
  return "other";
};

const FILTERS = [
  { key: "all", label: "All work" },
  { key: "healthcare", label: "Healthcare" },
  { key: "cosmetics", label: "Cosmetics & Jewellery" },
  { key: "cinema", label: "Cinema & Entertainment" },
];

// Poster frames (public/case-studies/thumbs); SEO variants reuse the main one
const thumbFor = (id) => `/case-studies/thumbs/${id.replace(/-seo$/, "")}.webp`;

const fanImgFor = (id) => creativeFor(id) || thumbFor(id);
// Hero fan order, left to right (the grid below keeps the data order)
const FAN_ORDER = ["aanya-hospital", "hearfon", "wmn-healthcare", "ramesh-arvind", "tent-cinema", "kovedaa", "cini-mini", "lavi-farm-stay", "sindoor-collection"];

// Headline: "Stories" stays, the ending is typed, deleted and retyped
const ENDINGS = ["in Motion", "that Sell", "that Scale"];

function useTyped(words) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    let word = 0;
    let len = words[0].length;
    let deleting = true;
    let timer;
    const tick = () => {
      const target = words[word];
      if (deleting) {
        len -= 1;
        if (len === 0) {
          deleting = false;
          word = (word + 1) % words.length;
        }
        setText(words[word].slice(0, len));
        timer = setTimeout(tick, len === 0 ? 300 : 45);
      } else {
        len += 1;
        setText(target.slice(0, len));
        if (len === target.length) {
          deleting = true;
          timer = setTimeout(tick, 2600);
        } else {
          timer = setTimeout(tick, 95);
        }
      }
    };
    timer = setTimeout(tick, 2600);
    return () => clearTimeout(timer);
  }, [words]);
  return text;
}

// One card in the hero fan
const FanCard = ({ id, data, t, shown }) => (
  <a
    href={`/case-study/${id}`}
    aria-label={data.client}
    className="absolute bottom-0 left-1/2 block w-[clamp(110px,13.5vw,196px)] origin-bottom transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.2,0.9,0.3,1)]"
    style={{
      transform: shown
        ? `translateX(calc(-50% + ${t} * min(11.5vw, 160px))) translateY(calc(${t * t} * 12px + 22%)) rotate(${t * 7}deg)`
        : "translateX(-50%) translateY(70%) rotate(0deg)",
      opacity: shown ? 1 : 0,
      transitionDelay: `${Math.abs(t) * 70}ms`,
      zIndex: 10 - Math.round(Math.abs(t) * 2),
    }}
  >
    <span className="group block transition-transform duration-300 hover:-translate-y-8">
      <span className="relative block aspect-[4/5] overflow-hidden rounded-[18px] border-[3px] border-[#0b0b0f] bg-[#120924] shadow-[6px_6px_0_#0b0b0f] transition-shadow duration-300 group-hover:shadow-[8px_8px_0_#2e1065]">
        <img src={fanImgFor(id)} alt="" decoding="async" className="h-full w-full object-contain" />
        <span className="absolute inset-x-2 top-2 truncate rounded-full bg-white/90 px-2.5 py-1 text-center text-[11px] font-bold uppercase tracking-[0.1em] text-[#0b0b0f] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          {data.client}
        </span>
      </span>
    </span>
  </a>
);

// Stacked panel themes, cycled in brand colours
const THEMES = [
  { bg: "#efe7ff", fg: "#0b0b0f", muted: "#4e4e63", accent: "#6d28d9", pill: "#2e1065", pillFg: "#ddd0ff" },
  { bg: "#ffffff", fg: "#0b0b0f", muted: "#4e4e63", accent: "#6d28d9", pill: "#8b5cf6", pillFg: "#ffffff" },
  { bg: "#2e1065", fg: "#ffffff", muted: "rgba(255,255,255,0.72)", accent: "#cbb8ff", pill: "#cbb8ff", pillFg: "#2e1065" },
  { bg: "#0b0b0f", fg: "#ffffff", muted: "rgba(255,255,255,0.68)", accent: "#c4b5fd", pill: "#ffffff", pillFg: "#0b0b0f" },
];

// SEO result for a client: its own `seo` field in data.js, else taken from its SEO case study ("<id>-seo")
const seoStatFor = (id) => {
  if (id.endsWith("-seo")) return null;
  if (CASE_STUDIES_DATA[id].seo) return CASE_STUDIES_DATA[id].seo;
  const seo = CASE_STUDIES_DATA[`${id}-seo`];
  return seo ? seo.stats.find((st) => /organic|conversion/i.test(st.label)) || seo.stats[0] : null;
};

const headlineFor = (data) => data.actionTitle.replace(/^(Solution|What We Did)\s*:\s*/i, "");

// One full-width case study panel in the sticky stack
const StackCard = ({ id, data, index, innerRef, videoRef }) => {
  const th = THEMES[index % THEMES.length];
  // SEO variants reuse the main case study's video
  const video = data.video || CASE_STUDIES_DATA[id.replace(/-seo$/, "")]?.video;
  return (
    <a
      ref={innerRef}
      href={`/case-study/${id}`}
      className="group flex h-full origin-top flex-col overflow-hidden rounded-[clamp(20px,2.4vw,30px)] border-[3px] border-[#0b0b0f] p-[clamp(20px,3vw,40px)] no-underline shadow-[8px_8px_0_#0b0b0f] will-change-transform"
      style={{ background: th.bg, color: th.fg }}
    >
      <div className="flex items-start justify-between gap-6">
        <div className="max-w-[760px]">
          <span
            className="inline-block -rotate-2 rounded-full border-2 border-[#0b0b0f] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]"
            style={{ background: th.pill, color: th.pillFg }}
          >
            {data.client}
          </span>
          <h3 className="m-0 mt-3 text-[length:clamp(26px,3.6vw,52px)] font-bold leading-[1.02] tracking-[-0.03em]">
            {headlineFor(data)}
          </h3>
          <p className="mt-3 line-clamp-3 max-w-[620px] text-[length:clamp(14px,1.1vw,16px)] leading-relaxed" style={{ color: th.muted }}>
            {data.problem}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-3">
          <span className="text-[length:clamp(14px,1.3vw,18px)] font-medium" style={{ color: th.muted }}>
            ({String(index + 1).padStart(2, "0")})
          </span>
          <span className="whitespace-nowrap rounded-full border-[3px] border-[#0b0b0f] bg-white px-4 py-2 text-[12px] font-bold uppercase tracking-[0.1em] text-[#2e1065] transition-transform duration-200 group-hover:-translate-y-0.5 max-sm:px-3 max-sm:text-[10px]">
            See case study <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>

      <div className="mt-auto grid items-end gap-6 pt-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,2fr)]">
        {/* result as the quote */}
        <div className="max-md:hidden">
          <p className="line-clamp-4 text-[14px] font-medium leading-snug">&ldquo;{data.result.replace(/^The result:\s*/i, "")}&rdquo;</p>
          <div className="mt-3 flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#0b0b0f] text-[15px] font-bold"
              style={{ background: th.pill, color: th.pillFg }}
            >
              {data.client[0]}
            </span>
            <span className="leading-tight">
              <span className="block text-[13px] font-bold">{data.client.split(" — ")[0]}</span>
              <span className="block text-[12px]" style={{ color: th.muted }}>{data.subCategory}</span>
            </span>
          </div>
        </div>

        {/* media row: creative, video, numbers */}
        <div className="relative grid h-[clamp(175px,22vw,285px)] grid-cols-3 gap-[clamp(8px,1vw,14px)] max-sm:h-[170px]">
          <div className="overflow-hidden rounded-[16px] border-[3px] border-[#0b0b0f] bg-[#120924]">
            <img src={fanImgFor(id)} alt={data.client} loading="lazy" decoding="async" className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
          <div className="overflow-hidden rounded-[16px] border-[3px] border-[#0b0b0f] bg-[#0b0b0f]">
            {video ? (
              <video ref={videoRef} src={video} poster={thumbFor(id)} muted loop playsInline preload="none" className="h-full w-full object-cover" />
            ) : (
              <img src={thumbFor(id)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            )}
          </div>
          <div className="flex flex-col justify-center gap-[clamp(6px,1vw,14px)] rounded-[16px] border-[3px] border-[#0b0b0f] bg-[#f3eeff] p-[clamp(10px,1.4vw,18px)] text-[#0b0b0f]">
            {data.stats.slice(0, 2).map((st) => (
              <div key={st.label}>
                <div className="text-[length:clamp(20px,2.4vw,34px)] font-bold leading-none tracking-[-0.02em] text-[#6d28d9]">{st.value}</div>
                <div className="mt-1 text-[length:clamp(9px,0.8vw,11px)] font-bold uppercase tracking-[0.08em] text-[#4e4e63]">{st.label}</div>
              </div>
            ))}
            {seoStatFor(id) && (
              <div className="border-t-2 border-dashed border-[#0b0b0f]/20 pt-[clamp(6px,0.8vw,10px)] max-sm:hidden">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#2e1065] px-2 py-0.5 text-[length:clamp(8px,0.7vw,10px)] font-bold uppercase tracking-[0.12em] text-[#ddd0ff]">SEO</span>
                  <span className="text-[length:clamp(16px,1.8vw,26px)] font-bold leading-none tracking-[-0.02em] text-[#6d28d9]">{seoStatFor(id).value}</span>
                </div>
                <div className="mt-1 text-[length:clamp(9px,0.8vw,11px)] font-bold uppercase tracking-[0.08em] text-[#4e4e63]">{seoStatFor(id).label}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </a>
  );
};

// Sticky stack: each panel tilts back and dims as the next one slides over it; the visible one plays its video
function useStack(count) {
  const wraps = useRef([]);
  const inners = useRef([]);
  const videos = useRef([]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    let raf = 0;
    const update = () => {
      raf = 0;
      for (let i = 0; i < count; i++) {
        const el = inners.current[i];
        if (!el) continue;
        const next = wraps.current[i + 1];
        let p = 0;
        if (desktop.matches && next) {
          const cur = wraps.current[i].getBoundingClientRect();
          const nr = next.getBoundingClientRect();
          p = Math.min(1, Math.max(0, (cur.bottom - nr.top) / cur.height));
        }
        el.style.transform = p ? `perspective(1400px) rotateX(${p * 16}deg) scale(${1 - p * 0.08})` : "";
        el.style.filter = p ? `brightness(${1 - p * 0.35})` : "";
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const v = videos.current[Number(e.target.dataset.i)];
        if (!v) return;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      });
    }, { threshold: 0.6 });
    wraps.current.slice(0, count).forEach((w) => w && io.observe(w));
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [count]);
  return { wraps, inners, videos };
}

export default function CaseStudiesList() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [shown, setShown] = useState(false);
  const ending = useTyped(ENDINGS);

  useEffect(() => {
    window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Cini Mini and Lavi Farm Stay lead the list; the rest keep their order from data.js
  const LEAD = ["cini-mini", "lavi-farm-stay"];
  const ids = [...LEAD, ...Object.keys(CASE_STUDIES_DATA).filter((id) => !LEAD.includes(id))].filter((id) => CASE_STUDIES_DATA[id]);
  const fanIds = [...FAN_ORDER.filter((id) => CASE_STUDIES_DATA[id]), ...ids.filter((id) => !id.endsWith("-seo") && !FAN_ORDER.includes(id))];
  const filtered = ids.filter(
    (key) => selectedFilter === "all" || getFilterCategory(CASE_STUDIES_DATA[key].category) === selectedFilter
  );
  const stack = useStack(filtered.length);

  return (
    <div className="bg-[#8b5cf6] px-[clamp(12px,2vw,28px)] pb-[clamp(56px,7vw,100px)] pt-[clamp(84px,8vw,110px)] font-['Geom','Montserrat',sans-serif] text-[#0b0b0f]">
      {/* ── HERO FRAME ── */}
      <section className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[clamp(20px,2.4vw,32px)] border-[3px] border-[#0b0b0f] bg-[#fbfaff] shadow-[8px_8px_0_#0b0b0f]">
        <div className="relative z-[20] px-6 pt-[clamp(28px,3.4vw,52px)] text-center">
          <span className="inline-block -rotate-2 rounded-full border-[3px] border-[#0b0b0f] bg-[#2e1065] px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#ddd0ff]">
            ✦ Case studies
          </span>
          <h1 className="m-0 mt-4 whitespace-nowrap text-[length:clamp(50px,8.4vw,128px)] font-medium leading-none tracking-[-0.045em] max-sm:whitespace-normal">
            <span className="sr-only">Buzziwah case studies: stories in motion</span>
            <span aria-hidden="true">
              Stories {ending}
              {/* cursor with the stickers riding on it */}
              <span className="relative ml-[0.04em] inline-block h-[0.82em] w-[0.06em] translate-y-[0.08em] animate-pulse bg-[#8b5cf6] align-baseline">
                <svg viewBox="0 0 24 24" className="absolute -top-[0.42em] left-[0.18em] h-[0.34em] w-[0.34em] -rotate-12 fill-[#8b5cf6]">
                  <path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.1 5 6.6 5c2.1 0 3.6 1.2 4.4 2.6h2C13.8 6.2 15.3 5 17.4 5 20.9 5 23 8.3 21.5 11.8 19.5 16.4 12 21 12 21z" />
                </svg>
                <span className="absolute left-[0.2em] top-[0.12em] flex h-[0.34em] w-[0.86em] rotate-[4deg] items-center justify-center rounded-full border-[0.03em] border-[#cbb8ff] bg-[#2e1065] shadow-[0.04em_0.04em_0_#8b5cf6]">
                  <span className="text-[0.15em] font-bold uppercase tracking-[0.12em] text-[#ddd0ff]">wins</span>
                </span>
              </span>
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-[length:clamp(15px,1.3vw,18px)] leading-relaxed text-[#4e4e63]">
            Real brands, real numbers. How we build identity, content and campaigns that move people.
          </p>
        </div>

        {/* fan of case study cards rising from the bottom edge */}
        <div className="relative mt-[clamp(14px,1.6vw,24px)] h-[clamp(140px,15.5vw,220px)]">
          {fanIds.map((id, i) => (
            <FanCard key={id} id={id} data={CASE_STUDIES_DATA[id]} t={i - (fanIds.length - 1) / 2} shown={shown} />
          ))}
        </div>
      </section>

      {/* ── ALL WORK ── */}
      <section className="mx-auto mt-[clamp(56px,7vw,96px)] max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="m-0 text-[length:clamp(32px,4vw,52px)] font-bold leading-none tracking-[-0.03em] text-white [text-shadow:3px_3px_0_#0b0b0f]">
            All the <span className="text-[#ddd0ff]">work</span>
          </h2>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setSelectedFilter(f.key)}
              className={`rounded-full border-[3px] border-[#0b0b0f] px-5 py-2 text-[13px] font-bold uppercase tracking-[0.1em] transition-[transform,box-shadow,background-color] duration-150 ${
                selectedFilter === f.key
                  ? "bg-[#2e1065] text-white shadow-[3px_3px_0_#0b0b0f]"
                  : "bg-white text-[#0b0b0f] hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#0b0b0f]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-10">
          {filtered.map((key, i) => (
            <div
              key={key}
              data-i={i}
              ref={(el) => (stack.wraps.current[i] = el)}
              className="mb-[clamp(20px,6vh,60px)] h-[min(640px,calc(100vh-130px))] last:mb-0 md:sticky max-md:h-auto"
              style={{ top: `${96 + Math.min(i, 5) * 12}px` }}
            >
              <StackCard
                id={key}
                data={CASE_STUDIES_DATA[key]}
                index={i}
                innerRef={(el) => (stack.inners.current[i] = el)}
                videoRef={(el) => (stack.videos.current[i] = el)}
              />
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-[24px] border-[3px] border-dashed border-[#0b0b0f] bg-white p-10 text-center">
            <h3 className="m-0 text-[22px] font-bold">No case studies found</h3>
            <p className="mt-2 text-[#4e4e63]">
              Nothing in this category yet. Try another filter.
            </p>
          </div>
        )}

        {/* ── CTA ── */}
        <div className="mt-[clamp(64px,8vw,110px)] rounded-[28px] border-[3px] border-[#0b0b0f] bg-[#2e1065] px-6 py-[clamp(40px,5vw,64px)] text-center text-white shadow-[8px_8px_0_#0b0b0f]">
          <h2 className="m-0 text-[length:clamp(28px,3.6vw,48px)] font-bold leading-tight tracking-[-0.02em] [text-shadow:3px_3px_0_#0b0b0f]">
            Ready to write your growth story?
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-[length:clamp(15px,1.3vw,18px)] text-white/90">
            Let&rsquo;s build creative campaigns that demand attention.
          </p>
          <a
            href="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-full border-[3px] border-[#0b0b0f] bg-white px-7 py-3.5 text-[14px] font-bold uppercase tracking-[0.12em] text-[#2e1065] no-underline shadow-[5px_5px_0_#0b0b0f] transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#0b0b0f]"
          >
            Kickstart a project <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </div>
  );
}
