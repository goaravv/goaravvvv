import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Funnel Based Performance Marketing System" },
      { name: "description", content: "Scale your D2C brand with proven results & systems. 100% proven results | Money back guarantee." },
      { property: "og:title", content: "Funnel Based Performance Marketing System" },
      { property: "og:description", content: "Scale your D2C brand with proven performance marketing funnels and a money back guarantee." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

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

function Cta({ children = "Book Call with me (₹999)", className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <a href={BOOK_URL} className={`group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-linear-to-r from-gold-soft via-gold to-gold-deep px-8 py-4 text-center text-lg font-bold text-ink shadow-[0_18px_45px_-15px_color-mix(in_oklab,var(--gold)_60%,transparent)] animate-cta transition-transform hover:-translate-y-0.5 active:scale-[0.98] sm:w-auto sm:min-w-96 ${className}`}>
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-foreground/40 blur-sm animate-shine" />
      <span className="relative">{children}</span>
      <span className="relative animate-nudge">→</span>
    </a>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="mb-3 inline-block rounded-full border border-gold/25 bg-gold/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-gold-pale">{children}</span>;
}

function H2({ eyebrow, children, sub }: { eyebrow?: string; children: React.ReactNode; sub?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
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
  const c = cases[i]!;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr]">
      <div className="relative aspect-[4/3] touch-pan-y overflow-hidden rounded-3xl shadow-2xl"
        onTouchStart={(e) => { startX.current = e.touches[0]?.clientX ?? null; setPaused(true); }}
        onTouchEnd={(e) => {
          if (startX.current !== null) { const dx = (e.changedTouches[0]?.clientX ?? startX.current) - startX.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }
          startX.current = null; setPaused(false);
        }}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {cases.map((cs, k) => (
          <div key={k} className={`absolute inset-0 transition-all duration-700 ${k === i ? "translate-x-0 opacity-100" : k === (i - 1 + cases.length) % cases.length ? "-translate-x-8 opacity-0" : "translate-x-8 opacity-0"}`}>
            <img src={img(`case${k}`, 900, 675)} alt={cs.brand} className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent p-5 text-center text-foreground lg:hidden">
              <span className="inline-block rounded-full bg-gold px-3 py-1 text-sm font-bold text-ink">{cs.result}</span>
              <p className="mt-2 font-display text-xl font-bold">{cs.brand}</p>
              <p className="text-sm opacity-90">{cs.detail}</p>
            </div>
          </div>
        ))}
        <button aria-label="Previous" onClick={() => go(-1)} className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-xl font-bold text-foreground shadow">‹</button>
        <button aria-label="Next" onClick={() => go(1)} className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-xl font-bold text-foreground shadow">›</button>
      </div>
      <div className="text-center lg:text-left">
        <div key={i} className="hidden animate-fade-up lg:block">
          <span className="inline-block rounded-full bg-gold px-4 py-1 font-bold text-ink">{c.result}</span>
          <p className="mt-4 font-display text-4xl font-extrabold text-foreground">{c.brand}</p>
          <p className="mt-3 text-lg text-muted-foreground">{c.detail}</p>
        </div>
        <div className="flex items-center justify-center gap-2 lg:mt-8 lg:justify-start">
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
  const [s, setS] = useState(120);
  useEffect(() => { const t = setInterval(() => setS((v) => (v <= 0 ? 120 : v - 1)), 1000); return () => clearInterval(t); }, []);
  const mm = String(Math.floor(s / 60)).padStart(2, "0"), ss = String(s % 60).padStart(2, "0");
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

function Index() {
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
    <div className="min-h-screen bg-background pb-36 text-foreground">
      <div className="border-b border-gold/20 bg-ink px-4 py-2.5 text-center text-xs font-semibold text-foreground sm:text-sm">
        <span className="mr-2 inline-block h-2 w-2 animate-pulse rounded-full bg-gold align-middle" />
        Scale Your D2C Brand with Proven Results & Systems
      </div>

      <section className="relative overflow-hidden bg-linear-to-b from-ink via-background to-background">
        <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-gold/12 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-20 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="hero-content relative mx-auto flex max-w-4xl flex-col items-center px-4 pb-12 pt-5 text-center sm:pb-16 sm:pt-10">
          <span className="mb-3 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-gold-pale sm:text-xs">★ 4.9 rated · Trusted by 120+ D2C brands</span>
          <h1 className="animate-fade-up font-display text-[2.1rem] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            Funnel Based <span className="bg-linear-to-r from-gold-pale via-gold to-gold-deep bg-clip-text text-transparent">Performance Marketing</span> System
          </h1>
          <p className="mt-3 text-sm font-semibold sm:mt-5 sm:text-xl">
            <span className="text-gold-pale">100% Proven Results</span> <span className="text-foreground/30">|</span> <span className="rounded bg-gold px-1.5 text-ink">Money Back Guarantee</span>
          </p>
          <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground sm:mt-5 sm:text-sm">
            {heroPoints.map((h) => <li key={h}><span className="text-gold">✓</span> {h}</li>)}
          </ul>
          <div className="hero-video mt-5 w-full max-w-xl lg:max-w-2xl sm:mt-7"><HeroVideo /></div>
          <div ref={ctaRef} className="hero-booking mt-6 w-full sm:mt-7"><Cta /></div>
          <Rating />
          <p className="mt-1.5 text-xs text-muted-foreground sm:text-sm">120+ D2C brands scaled · Only 5 slots left this month</p>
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

      <section className="mt-16 overflow-hidden py-2" aria-label="Event pictures">
        <p className="mb-5 text-center text-xs font-bold uppercase tracking-widest text-muted-foreground">Moments from my events & workshops</p>
        <div className="flex w-max animate-marquee gap-4">
          {[...events, ...events].map((src, k) => (
            <img key={k} src={src} alt={`Event ${(k % events.length) + 1}`} className="h-44 w-64 shrink-0 rounded-2xl object-cover shadow-md sm:h-56 sm:w-80" loading="lazy" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20 sm:pt-28">
        <H2 eyebrow="Results" sub="Real brands. Real numbers. Swipe through a few of them.">My Case Studies</H2>
        <CaseSlider />
        <div className="mt-12 text-center"><Cta /></div>
      </section>

      <section className="mt-20 bg-ink py-16 text-foreground sm:mt-28 sm:py-20">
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

      <section className="mx-auto max-w-6xl px-4 pt-20 sm:pt-28">
        <H2 eyebrow="Is this you?" sub="Screenshots from real strategy calls with brand owners like you. Here's why they hire me.">Why This Is For You?</H2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, k) => (
            <div key={k} className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl">
              <div className="overflow-hidden"><img src={img(`meet${k}`, 800, 450)} alt={`Meeting screenshot ${k + 1}`} className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" /></div>
              <div className="p-6 text-center sm:text-left">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gold font-bold text-ink">{String(k + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-xl font-bold">{r.t}</h3>
                <p className="mt-1.5 text-muted-foreground">{r.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center"><Cta /></div>
      </section>

      <section id="offer" className="scroll-mt-4 bg-soft py-20 sm:mt-28 sm:py-28 mt-20">
        <div className="mx-auto max-w-6xl px-4">
          <H2 eyebrow="The offer">Performance Marketing Funnel</H2>
          <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] border border-gold/20 bg-card shadow-2xl lg:grid-cols-[1fr_1.2fr]">
            <div className="relative flex flex-col items-center justify-center overflow-hidden bg-linear-to-br from-ink via-ink to-gold-deep/40 p-8 text-center text-foreground sm:p-12">
              <div className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-gold/30 blur-3xl" />
              <span className="relative rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase text-ink">Done-For-You</span>
              <p className="relative mt-5 text-sm text-muted-foreground line-through">₹99,999</p>
              <p className="relative font-display text-6xl font-extrabold text-gold-pale">₹49,999</p>
              <p className="relative mt-2 text-sm opacity-80">One-time setup & management fee</p>
              <div className="relative mt-6 rounded-2xl border border-gold/25 bg-foreground/5 p-4 text-sm"><span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-gold align-middle" /><b>100% Money Back Guarantee</b><br /><span className="opacity-80">No sales? Full refund.*</span></div>
            </div>
            <div className="p-6 sm:p-10">
              <p className="mb-4 font-bold">Everything you get:</p>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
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

      <section className="mx-auto max-w-6xl px-4 pt-20 sm:pt-28">
        <H2 eyebrow="Love from clients" sub="Unedited WhatsApp messages from brand owners.">Testimonials</H2>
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

      <section className="mx-auto max-w-3xl px-4 pt-20 sm:pt-28">
        <H2 eyebrow="Questions">FAQs</H2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border bg-card px-5 py-4 shadow-sm open:border-gold/50 open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {f.q}<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold/10 text-xl text-gold transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-12 text-center"><Cta /></div>
      </section>
      <StickyBar show={showBar} />
    </div>
  );
}
