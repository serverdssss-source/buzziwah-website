import { useEffect, useRef, useState, type ReactNode } from "react"

// Careers page in the homepage's Gen Z language: off-white, heavy tight headings with a lime highlighter swipe,
// spinning purple spark, tilted photo cards, coloured blocks with soft shadows. The application form itself is the
// shared PageEnding form (id="contact"), rendered by App.jsx below this page.

const IMG = (n: string) => `/careers/${n}.webp`

const openings = [
    { role: "Social Media Manager", dept: "Strategy", type: "Full-time", location: "Bengaluru", blurb: "Lead motion systems for India's fastest-growing brand campaigns. You'll define the language of movement across digital and broadcast." },
    { role: "Reel Content Creators", dept: "Creative", type: "Full-time", location: "Remote", blurb: "Decode culture, map audiences, build brand frameworks that outlast trends. Strategy here means having a real point of view." },
    { role: "3D Visualisation Artist", dept: "Creative", type: "Contract", location: "Hybrid", blurb: "Bring concepts to life in three dimensions. Product viz, environments, abstract brand worlds — you decide what's possible." },
    { role: "Creative Project Manager", dept: "Operations", type: "Full-time", location: "Bengaluru", blurb: "Keep extraordinary creative work moving. You'll work across teams to ship bold campaigns on time without dimming the spark." },
    { role: "UI/UX Designer", dept: "Product", type: "Full-time", location: "Remote", blurb: "Design digital products where craft and usability are inseparable. Every screen should feel like it was made by someone who cares." },
]
const DEPTS = ["All", "Creative", "Strategy", "Operations", "Product"]

const SKILLS = ["Social Media Management", "Web Development", "Video Editing", "Ad Execution", "Content Writing", "Creative Design", "Photography", "Film Making"]

// Line art for the "How can you be selected?" cards: drawn in the card's text colour, with one accent blob
const ART: Record<string, ReactNode> = {
    // magnifying glass over a question mark
    Curious: (
        <>
            <circle cx="150" cy="38" r="18" fill="var(--art-accent)" stroke="none" />
            <circle cx="88" cy="68" r="34" />
            <path d="M113 93l30 30" strokeWidth="7" />
            <path d="M77 58c0-9 6-14 12-14s12 5 12 12c0 8-10 9-10 17" />
            <circle cx="91" cy="84" r="1.5" />
            <path d="M40 30l6 6M36 46h8M150 104l8 4M156 92l9-1" />
        </>
    ),
    // light bulb with a pencil stroke and sparkles
    Creative: (
        <>
            <circle cx="56" cy="40" r="20" fill="var(--art-accent)" stroke="none" />
            <path d="M100 26c-20 0-34 15-34 33 0 13 7 21 14 28 4 4 6 8 6 13h28c0-5 2-9 6-13 7-7 14-15 14-28 0-18-14-33-34-33z" />
            <path d="M88 110h24M91 119h18" />
            <path d="M92 87l8-18 8 18" />
            <path d="M150 40l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" />
            <path d="M40 112c20-14 36 6 52-4" />
            <path d="M44 74l-10-4M150 98l10 6" />
        </>
    ),
    // two speech bubbles sharing a heart
    Respectful: (
        <>
            <circle cx="152" cy="36" r="18" fill="var(--art-accent)" stroke="none" />
            <path d="M30 34h74a10 10 0 0 1 10 10v30a10 10 0 0 1-10 10H62l-16 14V84H30a10 10 0 0 1-10-10V44a10 10 0 0 1 10-10z" />
            <path d="M170 66H96a10 10 0 0 0-10 10v30a10 10 0 0 0 10 10h42l16 14v-14h16a10 10 0 0 0 10-10V76a10 10 0 0 0-10-10z" />
            <path d="M133 101c-9-6-15-11-15-17 0-4 3-7 7-7 3 0 6 2 8 5 2-3 5-5 8-5 4 0 7 3 7 7 0 6-6 11-15 17z" />
            <path d="M42 52h48M42 64h30" />
        </>
    ),
    // steps climbing to a flag
    Consistent: (
        <>
            <circle cx="46" cy="40" r="18" fill="var(--art-accent)" stroke="none" />
            <path d="M24 128h34v-24h34V80h34V56h34v72H24" />
            <path d="M143 56V20l24 9-24 9" />
            <path d="M40 104l10-10M74 80l10-10M108 56l10-10" />
            <path d="M24 128h152" />
        </>
    ),
}

const PILLARS = [
    { title: "Curious", body: "You ask better questions, stay close to context, and care deeply about why something works.", artBg: "bg-white/10", accent: "#adfa3b", bg: "#8b5cf6", fg: "text-white", sub: "text-white/80" },
    { title: "Creative", body: "You can turn references, ideas, and rough thoughts into sharper visual possibilities.", artBg: "bg-black/[0.06]", accent: "#8b5cf6", bg: "#adfa3b", fg: "text-[#0b0b0f]", sub: "text-[#0b0b0f]/70" },
    { title: "Respectful", body: "You work with an open mind, value people, and bring professionalism across every interaction.", artBg: "bg-white", accent: "#adfa3b", bg: "#ede5ff", fg: "text-[#0b0b0f]", sub: "text-[#4e4e63]" },
    { title: "Consistent", body: "You believe in step-by-step progress and keep learning instead of waiting for perfect conditions.", artBg: "bg-white/10", accent: "#8b5cf6", bg: "#2e1065", fg: "text-white", sub: "text-white/75" },
]

const MATRIX = [
    { title: "Cinema Enthusiast", desc: "If you are deep into movies, framing, and visual storytelling." },
    { title: "Digital Native", desc: "If you thrive in the digital realm and understand modern cultures." },
    { title: "Visual Storyteller", desc: "If you can visualize, draft, and assemble high-retention reels." },
    { title: "High-Concept Thinker", desc: "A creative mindset is essential to comprehend and expand on our ideas." },
    { title: "The 5W & 1H", desc: "Keep your investigative curiosity locked on the 5W & 1H mechanics." },
    { title: "Result Catalyst", desc: "Belief in tangible creative outcomes that can make a real difference." },
    { title: "Continuous Learner", desc: "If you are driven to learn daily and acquire fresh perspectives." },
    { title: "Step-by-Step Progress", desc: "If you fully embrace the concept of iterative, consistent growth." },
    { title: "Inclusivity & Respect", desc: "Maintain an open mind, respect all genders, and value individuals." },
]
const NOTE_COLORS = ["#ffffff", "#ede5ff", "#e6fbc4", "#ffffff", "#ddd0ff", "#ffffff", "#e6fbc4", "#ede5ff", "#ffffff"]

const BENEFITS = [
    "Competitive salaries commensurate with experience.",
    "Opportunities for professional development and growth.",
    "Dynamic and inclusive work culture emphasizing collaboration and creativity.",
    "Flexible and friendly work environment.",
]
const SPECIAL = [
    "Empower employees to make decisions.",
    "Share information openly, broadly, and intentionally.",
    "Communicate candidly and directly.",
    "Retain only our most effective team members.",
    "Minimize rules, but respect essential guidelines.",
]

const TILTS = ["-rotate-[2deg]", "rotate-[1.5deg]", "-rotate-[1deg]", "rotate-[2deg]"]

// lime highlighter swipe behind a word (same as the homepage headings)
const Mark = ({ children }: { children: ReactNode }) => (
    <mark className="relative whitespace-nowrap bg-transparent text-inherit before:absolute before:-inset-x-[0.06em] before:bottom-[0.06em] before:-z-10 before:h-[0.42em] before:-rotate-[1.5deg] before:rounded-md before:bg-[#adfa3b] before:content-['']">
        {children}
    </mark>
)
const Spark = () => (
    <span aria-hidden="true" className="ml-[0.12em] inline-block animate-[spin_6s_linear_infinite] align-top text-[0.6em] text-[#8b5cf6]">✦</span>
)
const H2 = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
    <h2 className={`isolate m-0 text-[length:clamp(40px,5.6vw,88px)] font-extrabold leading-[0.95] tracking-[-0.045em] ${className}`}>{children}</h2>
)
const Pill = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
    <span className={`inline-block -rotate-2 rounded-full px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] ${className}`}>{children}</span>
)
const PressButton = ({ children, onClick, href }: { children: ReactNode; onClick?: () => void; href?: string }) => {
    const cls =
        "inline-flex items-center gap-2 rounded-[14px] border-[2.5px] border-[#0b0b0f] bg-[#8b5cf6] px-6 py-3.5 text-[15px] font-bold text-white no-underline shadow-[5px_5px_0_#0b0b0f] transition-[transform,box-shadow] duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#0b0b0f] active:translate-x-[3px] active:translate-y-[3px] active:shadow-[2px_2px_0_#0b0b0f]"
    return href ? (
        <a href={href} className={cls}>{children}</a>
    ) : (
        <button type="button" onClick={onClick} className={cls}>{children}</button>
    )
}
const Photo = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
    <img
        src={src}
        alt={alt}
        width="1000"
        height="1250"
        loading="lazy"
        decoding="async"
        className={`block aspect-[4/5] w-full rounded-[20px] bg-[#ddd] object-cover shadow-[0_22px_44px_-24px_rgba(46,16,101,0.6)] ${className}`}
    />
)

const Strip = ({ className = "", reverse = false }: { className?: string; reverse?: boolean }) => (
    <div className={`absolute -inset-x-6 py-3 shadow-[0_10px_24px_-14px_rgba(46,16,101,0.6)] ${className}`}>
        <div className="flex w-max animate-aaaa-scroll whitespace-nowrap" style={reverse ? { animationDirection: "reverse" } : undefined}>
            {[0, 1].map((r) =>
                SKILLS.map((t) => (
                    <span key={`${r}-${t}`} className="flex items-center">
                        <span className="mx-6">{t}</span>
                        <span className="text-[#adfa3b]">✦</span>
                    </span>
                ))
            )}
        </div>
    </div>
)

export default function Careers() {
    const [filter, setFilter] = useState("All")
    const [selectedJob, setSelectedJob] = useState(0)
    const filtered = filter === "All" ? openings : openings.filter((o) => o.dept === filter)
    const job = filtered[selectedJob]
    const rootRef = useRef<HTMLElement>(null)

    // light page: dark navbar logo while it sits under the navbar
    useEffect(() => {
        const io = new IntersectionObserver(([e]) => document.body.classList.toggle("nav-on-light", e.isIntersecting), {
            rootMargin: "0px 0px -90% 0px",
        })
        if (rootRef.current) io.observe(rootRef.current)
        return () => {
            io.disconnect()
            document.body.classList.remove("nav-on-light")
        }
    }, [])

    const toOpenings = () => document.getElementById("openings")?.scrollIntoView({ behavior: "smooth" })

    return (
        <main ref={rootRef} className="overflow-hidden bg-[#f5f5f3] font-['Geom','Montserrat',sans-serif] text-[#0b0b0f]">
            {/* ── HERO ── */}
            <section className="mx-auto grid max-w-[1320px] items-center gap-[clamp(40px,5vw,80px)] px-[5vw] pb-[clamp(56px,6vw,90px)] pt-[clamp(130px,13vw,180px)] lg:grid-cols-[1.1fr_1fr]">
                <div>
                    <Pill className="bg-[#8b5cf6] text-white">✦ Careers at Buzziwah</Pill>
                    <h1 className="relative isolate m-0 mt-6 text-[length:clamp(56px,8vw,128px)] font-extrabold leading-[0.92] tracking-[-0.05em]">
                        Don&rsquo;t apply.
                        <br />
                        <Mark>Belong.</Mark>
                        <Spark />
                    </h1>
                    <p className="mt-6 max-w-[520px] text-[length:clamp(16px,1.35vw,19px)] leading-relaxed text-[#4e4e63]">
                        We&rsquo;re assembling a room full of obsessive makers who challenge briefs, challenge clients, and challenge each
                        other — to make creativity world-class.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-5">
                        <PressButton onClick={toOpenings}>See open roles ↓</PressButton>
                        <a href="mailto:connect@sripadastudios.com" className="text-[15px] font-bold text-[#0b0b0f] underline decoration-[#8b5cf6] decoration-2 underline-offset-4">
                            Or just say hello
                        </a>
                    </div>
                </div>

                {/* scattered team photos */}
                <div className="relative mx-auto h-[clamp(380px,40vw,560px)] w-full max-w-[560px]">
                    <img src={IMG("meeting")} alt="Buzziwah team in a meeting" width="1000" height="1250" decoding="async" className="absolute left-0 top-[6%] w-[44%] -rotate-[8deg] rounded-[20px] shadow-[0_26px_50px_-24px_rgba(46,16,101,0.6)]" />
                    <img src={IMG("45")} alt="Buzziwah team photo" width="1000" height="1250" decoding="async" className="absolute right-0 top-0 w-[44%] rotate-[7deg] rounded-[20px] shadow-[0_26px_50px_-24px_rgba(46,16,101,0.6)]" />
                    <img src={IMG("ceo_cabin")} alt="The CEO cabin at Buzziwah" width="1000" height="1250" decoding="async" className="absolute left-1/2 top-[24%] z-[1] w-[48%] -translate-x-1/2 -rotate-[1deg] rounded-[20px] shadow-[0_30px_56px_-24px_rgba(46,16,101,0.7)]" />
                    <span className="absolute left-[2%] top-0 z-[2] -rotate-[10deg] rounded-full bg-[#adfa3b] px-3 py-1.5 text-[12px] font-bold shadow-[0_8px_18px_-8px_rgba(46,16,101,0.45)]">we&rsquo;re hiring ✦</span>
                    <span className="absolute bottom-[6%] right-[4%] z-[2] rotate-[6deg] rounded-full bg-[#0b0b0f] px-3 py-1.5 text-[12px] font-bold text-white shadow-[0_8px_18px_-8px_rgba(46,16,101,0.45)]">Bengaluru · Remote</span>
                </div>
            </section>

            {/* ── STRIPS ── */}
            <div aria-hidden="true" className="relative h-[clamp(120px,11vw,160px)] text-[length:clamp(14px,1.3vw,18px)] font-extrabold uppercase tracking-[0.12em] text-white">
                <Strip className="top-1/2 z-0 -translate-y-1/2 rotate-[3deg] bg-[#5b21b6] text-white/85" reverse />
                <Strip className="top-1/2 z-[1] -translate-y-1/2 -rotate-[2.5deg] bg-[#8b5cf6]" />
            </div>

            {/* ── OPENINGS ── */}
            <section id="openings" className="mx-auto max-w-[1320px] scroll-mt-24 px-[5vw] py-[clamp(80px,9vw,130px)]">
                <div className="mb-[clamp(32px,4vw,52px)] flex flex-wrap items-end justify-between gap-6">
                    <H2>
                        Current
                        <br />
                        <Mark>openings</Mark>
                        <Spark />
                    </H2>
                    <div className="max-w-[420px]">
                        <p className="m-0 text-[15px] leading-relaxed text-[#4e4e63]">
                            Sharp minds only. Bring genuine curiosity, fast execution, and ideas that refuse to be ignored.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {DEPTS.map((d) => (
                                <button
                                    key={d}
                                    type="button"
                                    onClick={() => {
                                        setFilter(d)
                                        setSelectedJob(0)
                                    }}
                                    className={`rounded-full px-4 py-2 text-[13px] font-bold transition-colors duration-200 ${
                                        filter === d ? "bg-[#0b0b0f] text-white" : "bg-white text-[#0b0b0f] shadow-[0_8px_18px_-14px_rgba(46,16,101,0.5)] hover:bg-[#ede5ff]"
                                    }`}
                                >
                                    {d}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid items-start gap-[clamp(20px,3vw,40px)] lg:grid-cols-[1.1fr_1fr]">
                    <ul className="m-0 list-none space-y-3 p-0">
                        {filtered.map((o, i) => {
                            const on = selectedJob === i
                            return (
                                <li key={o.role}>
                                    <button
                                        type="button"
                                        onClick={() => setSelectedJob(i)}
                                        className={`group flex w-full items-center gap-5 rounded-[20px] px-6 py-5 text-left transition-[background-color,transform] duration-200 ${
                                            on ? "bg-[#8b5cf6] text-white" : "bg-white text-[#0b0b0f] shadow-[0_14px_30px_-24px_rgba(46,16,101,0.5)] hover:translate-x-1"
                                        }`}
                                    >
                                        <span className={`text-[14px] font-bold ${on ? "text-[#adfa3b]" : "text-[#8b5cf6]"}`}>{String(i + 1).padStart(2, "0")}</span>
                                        <span className="flex-1">
                                            <span className="block text-[length:clamp(18px,1.6vw,22px)] font-bold leading-tight">{o.role}</span>
                                            <span className={`mt-1 block text-[13px] ${on ? "text-white/75" : "text-[#4e4e63]"}`}>
                                                {o.dept} · {o.type} · {o.location}
                                            </span>
                                        </span>
                                        <span aria-hidden="true" className={`text-[20px] transition-transform duration-200 ${on ? "translate-x-1" : "group-hover:translate-x-1"}`}>→</span>
                                    </button>
                                </li>
                            )
                        })}
                    </ul>

                    <div className="lg:sticky lg:top-28">
                        {job && (
                            <div key={job.role} className="rotate-[1deg] rounded-[26px] bg-[#2e1065] p-[clamp(24px,3vw,40px)] text-white shadow-[0_30px_60px_-30px_rgba(46,16,101,0.7)]">
                                <div className="flex flex-wrap gap-2">
                                    {[job.dept, job.type, job.location].map((t) => (
                                        <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-[12px] font-bold">{t}</span>
                                    ))}
                                </div>
                                <h3 className="m-0 mt-5 text-[length:clamp(28px,3vw,42px)] font-extrabold leading-[1.02] tracking-[-0.03em]">{job.role}</h3>
                                <p className="mt-4 text-[16px] leading-relaxed text-white/80">{job.blurb}</p>
                                <div className="mt-8 flex flex-wrap items-center gap-4">
                                    <a href={`mailto:connect@sripadastudios.in?subject=${encodeURIComponent(`Application for ${job.role}`)}`} className="inline-flex items-center gap-2 rounded-full bg-[#adfa3b] px-6 py-3 text-[15px] font-bold text-[#0b0b0f] no-underline transition-transform duration-200 hover:-translate-y-0.5">
                                        Apply now <span aria-hidden="true">↗</span>
                                    </a>
                                    <span className="text-[13px] text-white/60">Ready to shape culture?</span>
                                </div>
                            </div>
                        )}
                        <p className="mt-6 text-[14px] text-[#4e4e63]">
                            Don&rsquo;t see your role?{" "}
                            <a href="mailto:connect@sripadastudios.com" className="font-bold text-[#0b0b0f] underline decoration-[#8b5cf6] decoration-2 underline-offset-4">
                                Send a speculative application →
                            </a>
                        </p>
                    </div>
                </div>
            </section>

            {/* ── SPOTLIGHT ── */}
            <section className="mx-auto max-w-[1320px] px-[5vw] pb-[clamp(80px,9vw,130px)] text-center">
                <H2 className="mx-auto max-w-[900px]">
                    Shining a <Mark>spotlight</Mark> on you
                    <Spark />
                </H2>
                <p className="mx-auto mt-4 max-w-[640px] text-[15px] leading-relaxed text-[#4e4e63]">
                    Awards, shout-outs and big moments. Wins here get celebrated loudly.
                </p>
                <div className="mx-auto mt-[clamp(36px,4vw,56px)] grid max-w-[1100px] grid-cols-2 items-center gap-[clamp(10px,1.6vw,22px)] md:grid-cols-5">
                    {[
                        { src: IMG("stepney-1"), t: "-rotate-[6deg] translate-y-6", alt: "Operational Excellence award at the Stepney Awards" },
                        { src: IMG("stepney-2"), t: "rotate-[3deg]", alt: "Professional Integrity award at the Stepney Awards" },
                        { src: IMG("stepney-center"), t: "z-[1] md:translate-y-5 scale-[1.12] max-md:col-span-2 max-md:mx-auto max-md:w-2/3", alt: "Meme certificate from the Stepney Awards" },
                        { src: IMG("stepney-3"), t: "-rotate-[3deg]", alt: "Award winners at the Stepney Awards" },
                        { src: IMG("stepney-4"), t: "rotate-[6deg] translate-y-6", alt: "Award winners at the Stepney Awards" },
                    ].map((p, i) => (
                        <div key={i} className={`transition-transform duration-300 hover:z-[2] hover:rotate-0 hover:scale-[1.06] ${p.t}`}>
                            <Photo src={p.src} alt={p.alt} className="!aspect-[9/10] object-bottom" />
                        </div>
                    ))}
                </div>
            </section>

            {/* ── WHAT JOINING LOOKS LIKE ── */}
            <section className="mx-auto grid max-w-[1320px] items-center gap-[clamp(40px,5vw,80px)] px-[5vw] pb-[clamp(80px,9vw,130px)] lg:grid-cols-[1fr_1fr]">
                <div className="relative mx-auto h-[clamp(360px,36vw,500px)] w-full max-w-[520px]">
                    <div className="absolute left-0 top-0 w-[62%] -rotate-[5deg]">
                        <Photo src={IMG("joining_kit")} alt="Joining kit welcome essentials" />
                    </div>
                    <div className="absolute bottom-0 right-0 w-[52%] rotate-[5deg]">
                        <Photo src={IMG("linkedin4")} alt="Team onboarding and joining experience" />
                    </div>
                    <span className="absolute right-[6%] top-[8%] rotate-[8deg] rounded-full bg-[#8b5cf6] px-3 py-1.5 text-[12px] font-bold text-white">joining kit ✦</span>
                </div>
                <div>
                    <Pill className="bg-[#ede5ff] text-[#6d28d9]">Day one</Pill>
                    <H2 className="mt-5">
                        What joining
                        <br />
                        us <Mark>looks like</Mark>
                        <Spark />
                    </H2>
                    <p className="mt-6 max-w-[460px] text-[length:clamp(16px,1.3vw,18px)] leading-relaxed text-[#4e4e63]">
                        A quick look at the kind of welcome, energy, and setup new team members step into when they start building with us.
                    </p>
                </div>
            </section>

            {/* ── HOW CAN YOU BE SELECTED ── */}
            <section className="mx-auto max-w-[1320px] px-[5vw] pb-[clamp(80px,9vw,130px)]">
                <div className="mb-[clamp(36px,4vw,56px)] flex flex-wrap items-end justify-between gap-6">
                    <H2>
                        How can you
                        <br />
                        be <Mark>selected</Mark>?<Spark />
                    </H2>
                    <p className="m-0 max-w-[420px] text-[15px] leading-relaxed text-[#4e4e63]">
                        We&rsquo;re not only hiring for output. We&rsquo;re looking for curiosity, belief, visual thinking, and the kind of mindset
                        that keeps growing one step at a time.
                    </p>
                </div>
                <div className="grid gap-[clamp(16px,2vw,28px)] sm:grid-cols-2 lg:grid-cols-4">
                    {PILLARS.map((p, i) => (
                        <div
                            key={p.title}
                            className={`group overflow-hidden rounded-[24px] p-3 shadow-[0_22px_44px_-28px_rgba(46,16,101,0.6)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 ${TILTS[i % TILTS.length]}`}
                            style={{ background: p.bg }}
                        >
                            <div className={`grid aspect-[4/3] w-full place-items-center rounded-[16px] ${p.artBg} ${p.fg}`}>
                                <svg
                                    viewBox="0 0 200 150"
                                    aria-hidden="true"
                                    className="h-[82%] w-[82%] fill-none stroke-current transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-105"
                                    style={{ ["--art-accent" as string]: p.accent }}
                                    strokeWidth="3.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    {ART[p.title]}
                                </svg>
                            </div>
                            <div className="px-3 pb-4 pt-5">
                                <span className={`text-[13px] font-bold ${p.sub}`}>{String(i + 1).padStart(2, "0")}</span>
                                <h3 className={`m-0 mt-1 text-[26px] font-extrabold tracking-[-0.03em] ${p.fg}`}>{p.title}</h3>
                                <p className={`m-0 mt-2 text-[14px] leading-relaxed ${p.sub}`}>{p.body}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* selection matrix as sticky notes */}
                <div className="mt-[clamp(64px,7vw,100px)] flex flex-wrap items-end justify-between gap-4">
                    <h3 className="isolate m-0 text-[length:clamp(30px,3.4vw,52px)] font-extrabold leading-none tracking-[-0.04em]">
                        The selection <Mark>matrix</Mark>
                    </h3>
                    <p className="m-0 max-w-[360px] text-[15px] leading-relaxed text-[#4e4e63]">
                        Our 9 key checkpoints to measure capability, compatibility, and shared vision.
                    </p>
                </div>
                <div className="mt-8 grid grid-cols-1 gap-[clamp(14px,1.6vw,22px)] sm:grid-cols-2 lg:grid-cols-3">
                    {MATRIX.map((m, i) => (
                        <div
                            key={m.title}
                            className={`rounded-[18px] p-6 shadow-[0_16px_34px_-26px_rgba(46,16,101,0.55)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-0 ${TILTS[(i + 2) % TILTS.length]}`}
                            style={{ background: NOTE_COLORS[i] }}
                        >
                            <div className="flex items-baseline gap-3">
                                <span className="text-[13px] font-bold text-[#8b5cf6]">{String(i + 1).padStart(2, "0")}</span>
                                <h4 className="m-0 text-[19px] font-bold leading-tight">{m.title}</h4>
                            </div>
                            <p className="m-0 mt-2 text-[14px] leading-relaxed text-[#4e4e63]">{m.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── WHY BUZZIWAH ── */}
            <section className="mx-auto max-w-[1320px] px-[5vw] pb-[clamp(80px,9vw,130px)]">
                <div className="rounded-[clamp(24px,3vw,40px)] bg-[#2e1065] px-[clamp(22px,4vw,64px)] py-[clamp(40px,5vw,80px)] text-white">
                    <div className="grid gap-[clamp(32px,4vw,64px)] lg:grid-cols-[1.1fr_1fr]">
                        <div>
                            <Pill className="bg-[#adfa3b] text-[#0b0b0f]">✦ Why Buzziwah</Pill>
                            <h2 className="m-0 mt-5 text-[length:clamp(36px,4.6vw,72px)] font-extrabold leading-[0.95] tracking-[-0.045em]">
                                Work that feels
                                <br />
                                <span className="text-[#c4b5fd]">alive to build.</span>
                            </h2>
                            <p className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-white/75">
                                We&rsquo;re passionate about changing the world, just like you. Around here, we draw parallels between cinema and life
                                through four stages: Preparation, Presumption, Conduct, and Re-Learning.
                            </p>
                            <ul className="m-0 mt-6 list-none space-y-2.5 p-0">
                                {BENEFITS.map((b) => (
                                    <li key={b} className="flex gap-3 text-[15px] leading-snug">
                                        <span aria-hidden="true" className="text-[#adfa3b]">✦</span>
                                        {b}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-[24px] bg-white/[0.07] p-[clamp(20px,2.4vw,32px)]">
                            <h3 className="m-0 text-[22px] font-extrabold tracking-[-0.02em]">What makes us special</h3>
                            <ul className="m-0 mt-4 list-none space-y-2.5 p-0">
                                {SPECIAL.map((s, i) => (
                                    <li key={s} className="flex gap-3 rounded-[14px] bg-white/[0.06] px-4 py-3 text-[15px] leading-snug">
                                        <span className="text-[13px] font-bold text-[#c4b5fd]">{String(i + 1).padStart(2, "0")}</span>
                                        {s}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* culture photos + perks */}
                <div className="mt-[clamp(48px,6vw,90px)] grid items-center gap-[clamp(32px,4vw,64px)] lg:grid-cols-[1.2fr_1fr]">
                    <div className="grid grid-cols-3 gap-[clamp(10px,1.4vw,20px)]">
                        <div className="-rotate-[3deg] translate-y-4"><Photo src={IMG("43")} alt="Team moments at Buzziwah" /></div>
                        <div className="rotate-[2deg]"><Photo src={IMG("432_new")} alt="Culture moments at Buzziwah" /></div>
                        <div className="-rotate-[2deg] translate-y-6"><Photo src={IMG("44")} alt="Collaborative work culture at Buzziwah" /></div>
                    </div>
                    <div>
                        <h3 className="isolate m-0 text-[length:clamp(30px,3.4vw,52px)] font-extrabold leading-[0.98] tracking-[-0.04em]">
                            Growth is not just <Mark>encouraged</Mark>.
                        </h3>
                        <ul className="m-0 mt-6 list-none space-y-3 p-0 text-[16px] leading-relaxed text-[#2a2a36]">
                            <li className="flex gap-3"><span aria-hidden="true" className="text-[#8b5cf6]">✦</span>We prioritize passionate projects, with occasional exceptions for financial reasons.</li>
                            <li className="flex gap-3"><span aria-hidden="true" className="text-[#8b5cf6]">✦</span>Perks include access to Maggie, coffee, unlimited Spotify, Netflix, and a laid-back work chill atmosphere.</li>
                            <li className="flex gap-3"><span aria-hidden="true" className="text-[#8b5cf6]">✦</span>We&rsquo;re down to earth here, often opting to sit on the floor together for lunch.</li>
                        </ul>
                        <p className="mt-6 rounded-[16px] bg-[#ede5ff] px-5 py-4 text-[15px] leading-relaxed">
                            Send the resume at{" "}
                            <a href="mailto:connect@sripadastudios.com" className="font-bold text-[#6d28d9] underline underline-offset-4">connect@sripadastudios.com</a> or
                            <br />
                            <a href="tel:+918050236982" className="font-bold text-[#6d28d9] underline underline-offset-4">+91 80502 36982</a>.
                        </p>
                    </div>
                </div>
            </section>

            {/* ── STILL SCROLLING? ── */}
            <section className="mx-auto grid max-w-[1320px] items-end gap-[clamp(32px,4vw,64px)] px-[5vw] pb-[clamp(64px,7vw,100px)] lg:grid-cols-[1fr_1fr]">
                <div>
                    <H2>
                        Still scrolling?
                        <br />
                        <Mark>Good.</Mark>
                        <Spark />
                    </H2>
                    <p className="mt-6 max-w-[480px] text-[length:clamp(16px,1.3vw,18px)] leading-relaxed text-[#4e4e63]">
                        We like curious people. The ones who read this far are exactly who we&rsquo;re building a team of. Come in with ideas —
                        leave with a body of work you&rsquo;re genuinely proud of.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-5">
                        <PressButton href="#contact">Apply below ↓</PressButton>
                        <a href="https://www.instagram.com/buzziwah/" target="_blank" rel="noopener noreferrer" className="text-[15px] font-bold text-[#0b0b0f] underline decoration-[#8b5cf6] decoration-2 underline-offset-4">
                            Follow on Instagram
                        </a>
                    </div>
                </div>
                <figure className="m-0 -rotate-[1.5deg] rounded-[26px] bg-[#8b5cf6] p-[clamp(24px,3vw,44px)] text-white shadow-[0_26px_50px_-28px_rgba(46,16,101,0.7)]">
                    <blockquote className="m-0 text-[length:clamp(26px,2.8vw,40px)] font-extrabold leading-[1.08] tracking-[-0.03em]">
                        &ldquo;Your ideas aren&rsquo;t suggestions. <span className="text-[#adfa3b]">They&rsquo;re your career.</span>&rdquo;
                    </blockquote>
                    <figcaption className="mt-5 text-[13px] font-bold uppercase tracking-[0.16em] text-white/75">— P.V. Phani Srivatsa</figcaption>
                </figure>
            </section>
        </main>
    )
}
