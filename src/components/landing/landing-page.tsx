import { Link } from "@tanstack/react-router";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { CalendarDays, Clock3, Video, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { webinar } from "@/lib/webinar";

const WebinarContext = createContext(false);
const BOOK_URL = "#offer";
const img = (seed: string, w = 600, h = 400) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

const events = Array.from({ length: 8 }, (_, i) => img(`event${i}`, 480, 320));
const cases = [
  { brand: "Furniture Brand", result: "4.8x ROAS", detail: "From ₹2L to ₹18L monthly revenue in 90 days" },
  { brand: "Jewellery Brand", result: "312% growth", detail: "Cut cost per purchase by 46% with funnel ads" },
  { brand: "Fashion Brand", result: "₹1.2Cr sales", detail: "Scaled ad spend 5x while keeping profit steady" },
  { brand: "Healthcare Brand", result: "3.6x ROAS", detail: "Built a lead-to-sale funnel with 22% conversion" },
];
const niches = ["Furniture", "Jewellery", "Healthcare", "Sports", "Fashion", "Electronics", "Beauty", "Home Decor"];
const reasons = [
  { t: "You run a D2C brand", d: "And you want predictable sales every single month, not lucky spikes." },
  { t: "Your ads burn money", d: "You spend on Meta & Google but the ROAS doesn't justify the budget." },
  { t: "You need a full funnel", d: "Not just ads — landing pages, retargeting and offers that convert." },
  { t: "You want clear reporting", d: "Weekly calls and dashboards so you always know where money goes." },
  { t: "You want to scale safely", d: "Grow spend step by step without killing your profit margins." },
  { t: "You want zero risk", d: "If we don't get you sales, you get your money back. Simple." },
];
const offer = [
  "Complete funnel strategy & audit",
  "Meta + Google ads setup and management",
  "High-converting landing page",
  "Creative scripts & ad copy",
  "Retargeting & abandoned cart campaigns",
  "Weekly strategy calls & reporting",
  "Dedicated WhatsApp support group",
  "Conversion tracking & pixel setup",
  "Monthly competitor & market research",
  "100% money back guarantee*",
];
const testimonials = Array.from({ length: 10 }, (_, i) => ({ src: img(`chat${i}`, 400, i % 2 ? 560 : 440), h: i % 2 ? 560 : 440 }));
const faqs = [
  { q: "Who is this service for?", a: "D2C brands that already sell online and want to scale profitably with performance marketing funnels." },
  { q: "What happens on the ₹999 call?", a: "We audit your current ads and funnel, find leaks, and give you a clear growth plan — yours to keep." },
  { q: "How does the money back guarantee work?", a: "If you don't get any sales, you get a 100% refund. You must raise the request within 10 days of starting. If sales come in, it isn't refundable." },
  { q: "Is ad spend included in the price?", a: "No. Ad spend is paid directly by you to Meta/Google. The fee covers strategy, setup and management." },
  { q: "How soon will I see results?", a: "Most brands see first results within 2–3 weeks, with steady scaling over the following months." },
  { q: "Which platforms do you work on?", a: "Mainly Meta (Facebook & Instagram) and Google, plus landing pages and retargeting." },
];

function Cta({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  const isWebinar = useContext(WebinarContext);
  return (
    <Button asChild className={`group relative inline-flex h-auto w-full items-center justify-center gap-2 overflow-hidden whitespace-normal rounded-2xl bg-linear-to-r from-gold-soft via-gold to-gold-deep px-8 py-4 text-center text-lg font-bold text-ink shadow-[0_18px_45px_-15px_color-mix(in_oklab,var(--gold)_60%,transparent)] animate-cta transition-transform hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto sm:min-w-80 ${className}`}><a href={isWebinar ? "#enroll" : BOOK_URL}>
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-foreground/40 blur-sm animate-shine" />
      <span className="relative">{children ?? (isWebinar ? `Enroll Now — ₹${webinar.price}` : "Book Call with me (₹999)")}</span>
      <span className="relative animate-nudge">→</span>
    </a></Button>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="mb-3 inline-block rounded-full border border-gold/25 bg-gold/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-gold-pale">{children}</span>;
}

function H2({ eyebrow, children, sub }: { eyebrow?: string; children: React.ReactNode; sub?: string }) {
  return (
    <div className="mx-auto mb-7 max-w-2xl text-center sm:mb-10">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">{children}</h2>
      {sub && <p className="mt-3 text-muted-foreground sm:text-lg">{sub}</p>}
    </div>
  );
}

function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.play().then(() => setMuted(false)).catch(() => { v.muted = true; setMuted(true); v.play().catch(() => {}); });
  }, []);
  return (
    <div className="relative rounded-3xl bg-linear-to-br from-gold-soft via-gold/40 to-gold-deep p-1 shadow-[0_30px_80px_-20px_color-mix(in_oklab,var(--gold)_45%,transparent)]">
      <div className="relative overflow-hidden rounded-[1.3rem] bg-ink">
        <video ref={ref} className="aspect-video w-full" src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" poster={img("hero", 1280, 720)} autoPlay playsInline loop controls muted={muted} />
        {muted && (
          <button onClick={() => { const v = ref.current; if (v) { v.muted = false; setMuted(false); v.play(); } }}
            className="absolute inset-0 flex items-center justify-center bg-ink/40">
            <span className="rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-ink shadow-lg sm:text-base">🔊 Tap to turn on sound</span>
          </button>
        )}
      </div>
    </div>
  );
}

function CaseSlider() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const go = (d: number) => setI((p) => (p + d + cases.length) % cases.length);
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(1), 3000);
    return () => clearTimeout(t);
  }, [i, paused]);
  const c = cases[i];
  if (!c) return null;
  return (
    <div className="grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
      <div className="relative aspect-[4/3] touch-pan-y overflow-hidden rounded-lg border border-gold/40 shadow-2xl"
        onTouchStart={(e) => { startX.current = e.touches[0]?.clientX ?? null; setPaused(true); }}
        onTouchEnd={(e) => {
          if (startX.current !== null) { const dx = (e.changedTouches[0]?.clientX ?? startX.current) - startX.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }
          startX.current = null; setPaused(false);
        }}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {cases.map((cs, k) => (
          <div key={k} className={`absolute inset-0 transition-all duration-700 ${k === i ? "translate-x-0 opacity-100" : k === (i - 1 + cases.length) % cases.length ? "-translate-x-8 opacity-0" : "translate-x-8 opacity-0"}`}>
            <img src={img(`case${k}`, 900, 675)} alt={cs.brand} className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-5 text-center text-foreground md:hidden">
              <span className="inline-block rounded-full bg-gold px-3 py-1 text-sm font-bold text-ink">{cs.result}</span>
              <p className="mt-2 font-display text-xl font-bold">{cs.brand}</p>
              <p className="text-sm opacity-90">{cs.detail}</p>
            </div>
          </div>
        ))}
        <Button size="icon" aria-label="Previous" onClick={() => go(-1)} className="absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-ink text-xl font-bold text-gold-soft shadow hover:bg-ink/90">‹</Button>
        <Button size="icon" aria-label="Next" onClick={() => go(1)} className="absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-ink text-xl font-bold text-gold-soft shadow hover:bg-ink/90">›</Button>
      </div>
      <div className="text-center md:text-left">
        <div key={i} className="hidden animate-fade-up md:block">
          <span className="font-display text-5xl font-extrabold text-gold sm:text-6xl">{c.result}</span>
          <p className="mt-4 font-display text-4xl font-extrabold text-foreground">{c.brand}</p>
          <p className="mt-3 text-lg text-muted-foreground">{c.detail}</p>
        </div>
        <div className="flex items-center justify-center gap-2 md:mt-8 md:justify-start">
          {cases.map((_, k) => (
            <button key={k} aria-label={`Case study ${k + 1}`} onClick={() => setI(k)}
              className={`h-2.5 rounded-full transition-all ${k === i ? "w-10 bg-gold" : "w-2.5 bg-foreground/20"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

function StickyBar({ show }: { show: boolean }) {
  const isWebinar = useContext(WebinarContext);
  const [s, setS] = useState(120);
  useEffect(() => { const t = setInterval(() => setS((v) => (v <= 0 ? 120 : v - 1)), 1000); return () => clearInterval(t); }, []);
  const mm = String(Math.floor(s / 60)).padStart(2, "0"), ss = String(s % 60).padStart(2, "0");
  if (isWebinar) return (
    <aside aria-label="Webinar registration" className={`fixed inset-x-0 bottom-0 z-50 border-t border-gold/30 bg-ink/95 px-4 py-3 backdrop-blur-md transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-full"}`} inert={!show}>
      <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:justify-between">
        <div className="min-w-0"><p className="hidden text-sm font-bold sm:block">D2C Performance Marketing Webinar</p><p className="text-xs font-semibold text-gold-pale sm:mt-1 sm:text-sm">{webinar.date}<span className="hidden sm:inline"> · </span><span className="block sm:inline">{webinar.time} {webinar.timezone}</span></p><p className="hidden text-xs text-muted-foreground lg:block">Live on {webinar.platform} · {webinar.durationMinutes} minutes</p></div>
        <Button asChild className="h-11 shrink-0 rounded-lg bg-gold px-4 font-bold text-ink shadow-none hover:bg-gold-soft sm:h-12 sm:px-7"><a href="#enroll"><span>Enroll · ₹{webinar.price}</span><ArrowRight className="size-4 shrink-0" /></a></Button>
      </div>
    </aside>
  );
  return (
    <div className={`fixed inset-x-0 bottom-0 z-50 px-3 pb-3 transition-transform duration-500 ${show ? "translate-y-0" : "translate-y-[120%]"}`}>
      <div className="mx-auto max-w-5xl rounded-2xl border border-gold/20 bg-ink/95 p-3 text-foreground shadow-2xl backdrop-blur-md sm:flex sm:items-center sm:gap-4 sm:px-5">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 sm:flex-1">
          <img src={img("avatar", 120, 120)} alt="Your marketer" className="h-11 w-11 shrink-0 rounded-full border-2 border-gold object-cover" />
          <div className="min-w-0">
            <p className="truncate text-sm font-bold">Funnel Based Performance Marketing System</p>
            <div className="mt-1 flex items-center gap-2 text-sm">
              <span className="rounded-md bg-gold px-2 py-0.5 font-mono font-bold text-ink">⏱ {mm}:{ss}</span>
              <span><b className="text-gold-pale">₹999</b> <s className="text-muted-foreground">₹4999</s></span>
            </div>
          </div>
        </div>
        <a href={BOOK_URL} className="relative mt-3 block overflow-hidden rounded-xl bg-linear-to-r from-gold-soft via-gold to-gold-deep px-8 py-3 text-center font-bold text-ink animate-cta sm:mt-0">
          <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-foreground/40 blur-sm animate-shine" />
          <span className="relative">Book A Call →</span>
        </a>
      </div>
    </div>
  );
}

function Rating() {
  return (
    <div className="mt-4 flex items-center justify-center gap-2" aria-label="Rated 4.9 out of 5">
      <span className="text-lg tracking-tight text-gold sm:text-xl">★★★★★</span>
      <span className="text-sm font-bold sm:text-base">4.9/5 Client Rating</span>
    </div>
  );
}

const heroPoints = ["Done-for-you ads", "Proven funnels", "Weekly reports"];
const stats = [
  { n: "₹50Cr+", l: "Revenue generated" },
  { n: "120+", l: "D2C brands scaled" },
  { n: "4.2x", l: "Average ROAS" },
  { n: "4.9★", l: "Average client rating" },
];

const webinarReasons = [
  { t: "You own a D2C brand", d: "Build a growth plan around your products, margins and customer journey." },
  { t: "Your ads need better returns", d: "Understand where your ad budget leaks and which numbers actually matter." },
  { t: "Your funnel is missing sales", d: "Connect your ads, landing page and retargeting into one clear system." },
  { t: "You want to scale with confidence", d: "Learn when to increase spend and how to protect your margins." },
  { t: "You need stronger creatives", d: "Discover a practical framework for hooks, offers and creative testing." },
  { t: "You have questions", d: "Bring your brand's challenges to the live Q&A on Zoom." },
];
const webinarLessons = ["Map your complete D2C growth funnel", "Find the biggest leaks in your ad spend", "Build landing pages that convert", "Structure Meta and Google campaigns", "Create a retargeting strategy", "Measure ROAS and contribution margins", "Plan your next creative tests", "Ask your questions in the live Q&A"];
const webinarFaqs = [
  { q: "Who is this webinar for?", a: "D2C founders, ecommerce marketers and brand teams who want a clearer performance marketing system." },
  { q: "When and where is the webinar?", a: `${webinar.date} at ${webinar.time} ${webinar.timezone}, live on ${webinar.platform}. The session lasts ${webinar.durationMinutes} minutes.` },
  { q: "How much does enrollment cost?", a: `Enrollment costs ₹${webinar.price}. This is a live learning session, not the done-for-you marketing service.` },
  { q: "Can I ask questions?", a: "Yes. The webinar includes a live Q&A for your funnel and performance marketing questions." },
  { q: "Do I need advanced marketing experience?", a: "No. A basic understanding of your products, customers and current marketing will help you get the most from the session." },
];

function WebinarSchedule() {
  return <div aria-label="Webinar schedule" className="webinar-schedule mt-4 w-full max-w-xl rounded-lg bg-gold/10 px-4 py-3">
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm font-bold sm:text-base">
      <span className="flex items-center gap-2"><CalendarDays className="size-4 text-gold" />{webinar.date}</span>
      <span className="flex items-center gap-2"><Clock3 className="size-4 text-gold" />{webinar.time} {webinar.timezone}</span>
    </div>
    <p className="mt-2 flex items-center justify-center gap-2 text-xs text-muted-foreground"><Video className="size-4 text-gold" />Live on {webinar.platform} · {webinar.durationMinutes} minutes</p>
  </div>;
}

export function LandingPage({ isWebinar = false }: { isWebinar?: boolean }) {
  const [shown, setShown] = useState(4);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [showBar, setShowBar] = useState(false);
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const check = () => setShowBar(el.getBoundingClientRect().bottom < 0);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);
  return (
    <WebinarContext.Provider value={isWebinar}><div className={`landing-page ${isWebinar ? "webinar-page" : "service-page"} min-h-screen bg-background pb-28 text-foreground`}>
      <div className="border-b border-gold/20 bg-ink px-4 py-2.5 text-center text-xs font-semibold text-foreground sm:text-sm">
        <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-gold align-middle" />
        {isWebinar ? "LIVE WEBINAR · D2C FUNNEL PERFORMANCE MARKETING" : "Scale Your D2C Brand with Proven Results & Systems"}
      </div>

      <section className="relative overflow-hidden bg-linear-to-b from-ink via-background to-background">
        <div className={`${isWebinar ? "webinar-hero" : ""} hero-content relative mx-auto flex max-w-4xl flex-col items-center px-4 pb-12 pt-5 text-center sm:pb-16 sm:pt-10`}>
          <span className="mb-3 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-gold-pale sm:text-xs">★ 4.9 rated · Trusted by 120+ D2C brands</span>
          <h1 className="animate-fade-up font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            {isWebinar ? <>D2C Funnel <span className="text-gold">Performance Marketing</span> Webinar</> : <>Funnel Based <span className="bg-linear-to-r from-gold-pale via-gold to-gold-deep bg-clip-text text-transparent">Performance Marketing</span> System</>}
          </h1>
          <p className="mt-3 text-sm font-semibold sm:mt-5 sm:text-xl">
            {isWebinar ? "Learn the performance marketing system to grow your D2C brand profitably." : <><span className="text-gold-pale">100% Proven Results</span> <span className="text-foreground/30">|</span> <span className="rounded bg-gold px-1.5 text-ink">Money Back Guarantee</span></>}
          </p>
          <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground sm:mt-5 sm:text-sm">
            {(isWebinar ? ["Live training", "Funnel strategy", "Interactive Q&A"] : heroPoints).map((h) => <li key={h}><span className="text-gold">✓</span> {h}</li>)}
          </ul>
          <div className="hero-video mt-5 w-full max-w-xl lg:max-w-2xl sm:mt-7"><HeroVideo /></div>
          {isWebinar && <WebinarSchedule />}
          <div ref={ctaRef} className="hero-booking mt-6 w-full sm:mt-7"><Cta /></div>
          <Rating />
          <p className="mt-1.5 text-xs text-muted-foreground sm:text-sm">{isWebinar ? "For D2C founders & ecommerce marketers" : "120+ D2C brands scaled · Only 5 slots left this month"}</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 sm:grid-cols-4 sm:gap-6">
        {stats.map((s) => (
          <div key={s.l} className="rounded-2xl border border-border bg-card p-5 text-center shadow-sm">
            <p className="font-display text-3xl font-extrabold text-gold sm:text-4xl">{s.n}</p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.l}</p>
          </div>
        ))}
      </section>

      <section className="section-space overflow-hidden py-2" aria-label="Event pictures">
        <p className="mb-5 text-center text-xs font-bold uppercase tracking-widest text-muted-foreground">Moments from my events & workshops</p>
        <div className="flex w-max animate-marquee gap-4">
          {[...events, ...events].map((src, k) => (
            <img key={k} src={src} alt={`Event ${(k % events.length) + 1}`} className="h-44 w-64 shrink-0 rounded-2xl object-cover shadow-md sm:h-56 sm:w-80" loading="lazy" />
          ))}
        </div>
      </section>

      <section aria-label="Case studies" className="case-study-band section-space py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <H2 eyebrow="The system in action" sub={isWebinar ? "Explore the brand growth stories behind the frameworks taught in this webinar." : "The brands. The growth. The funnel behind the results."}>My <span className="text-gold">Case Studies</span></H2>
          <CaseSlider />
          <div className="mt-8 grid grid-cols-3 gap-3 py-3 text-center sm:mt-10">
            {stats.slice(0, 3).map(s => <div key={s.l} className="px-2"><p className="font-display text-2xl font-extrabold text-gold sm:text-4xl">{s.n}</p><p className="mt-1 text-[11px] text-muted-foreground sm:text-sm">{s.l}</p></div>)}
          </div>
          <div className="mt-10 text-center"><Cta /></div>
        </div>
      </section>

      <section className="section-space bg-ink py-10 text-foreground sm:py-16">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <span className="mb-3 inline-block rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-widest text-ink">Industries</span>
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">Niches We Have Scaled</h2>
        </div>
        <div className="mt-10 space-y-4">
          {[false, true].map((rev) => (
            <div key={String(rev)} className="overflow-hidden">
              <div className={`flex w-max gap-3 ${rev ? "animate-marquee [animation-direction:reverse]" : "animate-marquee-fast"}`}>
                {[...niches, ...niches].map((n, k) => (
                  <span key={k} className={`shrink-0 rounded-full border px-6 py-2.5 font-bold sm:text-lg ${k % 3 === 0 ? "border-gold bg-gold text-ink" : "border-foreground/20 bg-foreground/5"}`}>{n}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-space mx-auto max-w-6xl px-4">
        <H2 eyebrow="Is this you?" sub={isWebinar ? "A practical session for brand owners ready to connect the dots." : "Screenshots from real strategy calls with brand owners like you. Here's why they hire me."}>{isWebinar ? "Who Is This Webinar For?" : "Why This Is For You?"}</H2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(isWebinar ? webinarReasons : reasons).map((r, k) => (
            <div key={k} className="group overflow-hidden rounded-lg border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl">
              <div className="overflow-hidden"><img src={img(`meet${k}`, 800, 450)} alt={`Meeting screenshot ${k + 1}`} className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" /></div>
              <div className="p-5 text-left">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold font-bold text-ink">{String(k + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-xl font-bold">{r.t}</h3>
                <p className="mt-1.5 text-muted-foreground">{r.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-7 text-center sm:mt-10"><Cta /></div>
      </section>

      {isWebinar ? <section id="enroll" className="section-space scroll-mt-6 bg-soft py-10 sm:py-16">
        <div className="mx-auto max-w-5xl px-4">
          <H2 eyebrow="Inside the webinar" sub="One focused session. A clearer plan for your brand.">Your D2C Growth <span className="text-gold">Playbook</span></H2>
          <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_280px] lg:grid-cols-[minmax(0,1fr)_320px]"><ul className="grid gap-x-8 gap-y-4 lg:grid-cols-2">{webinarLessons.map((lesson, i) => <li key={lesson} className="flex gap-3 border-b border-border pb-4"><span className="font-mono text-gold">{String(i+1).padStart(2,"0")}</span><span className="font-medium">{lesson}</span></li>)}</ul>
          <div className="rounded-lg bg-ink p-6 text-center md:sticky md:top-6"><p className="text-sm text-muted-foreground">Live training + interactive Q&A</p><p className="mt-2 font-display text-5xl font-extrabold text-gold">₹{webinar.price}</p>
            <p className="mt-3 text-sm text-gold-pale">Your practical D2C growth playbook</p><div className="mt-5">{webinar.registrationUrl ? <Button asChild size="lg"><a href={webinar.registrationUrl}>Enroll Now <ArrowRight /></a></Button> : <Button size="lg" disabled>Registration opens soon</Button>}</div>
          </div></div>
        </div>
      </section> : (      <section id="offer" className="section-space scroll-mt-4 bg-soft py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <H2 eyebrow="The offer">Performance Marketing Funnel</H2>
          <div className="mx-auto grid max-w-5xl items-start gap-7 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.2fr)] md:gap-10">
            <div className="relative flex min-w-0 flex-col items-center justify-center py-2 text-center text-foreground md:sticky md:top-6 md:py-8">
              <span className="relative rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase text-ink">Done-For-You</span>
              <p className="relative mt-5 text-sm text-muted-foreground line-through">₹99,999</p>
              <p className="relative font-display text-6xl font-extrabold text-gold-pale">₹49,999</p>
              <p className="relative mt-2 text-sm opacity-80">One-time setup & management fee</p>
              <div className="relative mt-5 rounded-lg bg-gold/10 p-4 text-sm"><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-gold align-middle" /><b>100% Money Back Guarantee</b><br /><span className="opacity-80">No sales? Full refund.*</span></div>
            </div>
            <div className="min-w-0">
              <p className="mb-4 font-bold">Everything you get:</p>
              <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
                {offer.map((o) => (
                  <li key={o} className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-sm font-bold text-ink">✓</span><span className="font-medium">{o}</span></li>
                ))}
              </ul>
              <p className="mt-6 rounded-xl bg-ink p-3 text-xs text-foreground/75">
                * 100% money back if you don't get any sales. If you get sales, it is not refundable. You must cancel within 10 days of starting, otherwise it won't be refunded.
              </p>
              <div className="mt-6"><Cta className="sm:w-full sm:min-w-0">I want the service.</Cta></div>
            </div>
          </div>
        </div>
      </section>
)}

      <section className="section-space mx-auto max-w-6xl px-4">
        <H2 eyebrow="Love from clients" sub={isWebinar ? "Feedback from the brand owners behind our growth stories." : "Unedited WhatsApp messages from brand owners."}>Testimonials</H2>
        <div className="columns-2 gap-4 lg:columns-4">
          {testimonials.slice(0, shown).map((t, k) => (
            <img key={k} src={t.src} alt={`WhatsApp testimonial ${k + 1}`} className="mb-4 w-full break-inside-avoid rounded-2xl border border-border object-cover shadow-md" loading="lazy" />
          ))}
        </div>
        {shown < testimonials.length && (
          <div className="text-center">
            <button onClick={() => setShown((s) => s + 4)} className="mt-4 w-full rounded-2xl border-2 border-foreground/30 px-10 py-3 font-bold transition hover:border-gold hover:text-gold-pale sm:w-auto">Load More</button>
          </div>
        )}
      </section>

      <section className="section-space mx-auto max-w-3xl px-4">
        <H2 eyebrow="Questions">FAQs</H2>
        <div className="space-y-3">
          {(isWebinar ? webinarFaqs : faqs).map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border bg-card px-5 py-4 shadow-sm open:border-gold/50 open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {f.q}<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold/10 text-xl text-gold transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-7 text-center sm:mt-10"><Cta /></div>
      </section>
      <footer className="mx-auto mt-16 flex max-w-6xl justify-center border-t border-border px-4 pt-6 text-sm">
        {isWebinar ? <Link to="/" className="text-muted-foreground hover:text-gold">Explore the done-for-you service →</Link> : <Link to="/webinar" className="text-gold-pale hover:text-gold">Join the D2C growth webinar →</Link>}
      </footer>
      <StickyBar show={showBar} />
    </div></WebinarContext.Provider>
  );
}
