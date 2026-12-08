import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Funnel Based Performance Marketing System" },
      { name: "description", content: "Scale your D2C brand with proven results & systems. 100% proven results | Money back guarantee." },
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

function Cta({ children = "Book Call with me (₹999)" }: { children?: React.ReactNode }) {
  return (
    <a href={BOOK_URL} className="block w-full rounded-xl bg-primary px-6 py-4 text-center text-lg font-bold text-primary-foreground shadow-lg transition hover:brightness-110 active:scale-[0.99]">
      {children}
    </a>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-6 text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{children}</h2>;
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
    <div className="relative overflow-hidden rounded-2xl border-4 border-primary bg-foreground shadow-xl">
      <video ref={ref} className="aspect-video w-full" src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" poster={img("hero", 1280, 720)} autoPlay playsInline loop controls muted={muted} />
      {muted && (
        <button onClick={() => { const v = ref.current; if (v) { v.muted = false; setMuted(false); v.play(); } }}
          className="absolute inset-0 flex items-center justify-center bg-foreground/40 text-background">
          <span className="rounded-full bg-lime px-5 py-3 font-bold text-foreground shadow-lg">🔊 Tap to turn on sound</span>
        </button>
      )}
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
  return (
    <div>
      <div className="mb-3 flex items-center justify-center gap-2">
        {cases.map((_, k) => (
          <button key={k} aria-label={`Case study ${k + 1}`} onClick={() => setI(k)}
            className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-primary" : "w-2.5 bg-foreground/20"}`} />
        ))}
      </div>
      <div className="relative aspect-[4/3] touch-pan-y overflow-hidden rounded-2xl border-2 border-foreground"
        onTouchStart={(e) => { startX.current = e.touches[0]?.clientX ?? null; setPaused(true); }}
        onTouchEnd={(e) => {
          if (startX.current !== null) { const dx = (e.changedTouches[0]?.clientX ?? startX.current) - startX.current; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }
          startX.current = null; setPaused(false);
        }}
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {cases.map((c, k) => (
          <div key={k} className={`absolute inset-0 transition-all duration-700 ${k === i ? "translate-x-0 opacity-100" : k === (i - 1 + cases.length) % cases.length ? "-translate-x-6 opacity-0" : "translate-x-6 opacity-0"}`}>
            <img src={img(`case${k}`, 800, 600)} alt={c.brand} className="h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-foreground/90 to-transparent p-5 text-center text-background">
              <span className="inline-block rounded-full bg-lime px-3 py-1 text-sm font-bold text-foreground">{c.result}</span>
              <p className="mt-2 font-display text-xl font-bold">{c.brand}</p>
              <p className="text-sm opacity-90">{c.detail}</p>
            </div>
          </div>
        ))}
        <button aria-label="Previous" onClick={() => go(-1)} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-background/90 px-3 py-1 text-xl font-bold">‹</button>
        <button aria-label="Next" onClick={() => go(1)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-background/90 px-3 py-1 text-xl font-bold">›</button>
      </div>
    </div>
  );
}

function StickyBar() {
  const [s, setS] = useState(120);
  useEffect(() => { const t = setInterval(() => setS((v) => (v <= 0 ? 120 : v - 1)), 1000); return () => clearInterval(t); }, []);
  const mm = String(Math.floor(s / 60)).padStart(2, "0"), ss = String(s % 60).padStart(2, "0");
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-primary bg-background shadow-[0_-8px_24px_rgba(0,0,0,0.12)]">
      <div className="mx-auto max-w-xl px-4 py-3">
        <div className="mb-2 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
          <img src={img("avatar", 120, 120)} alt="Your marketer" className="h-12 w-12 shrink-0 rounded-full border-2 border-primary object-cover" />
          <div className="min-w-0 text-center">
            <p className="truncate text-sm font-bold">Funnel Based Performance Marketing System</p>
            <div className="mt-1 flex items-center justify-center gap-2 text-sm">
              <span className="rounded-md bg-foreground px-2 py-0.5 font-mono font-bold text-lime">⏱ {mm}:{ss}</span>
              <span className="rounded-md border border-foreground/20 px-2 py-0.5"><b className="text-primary">₹999</b> <s className="text-muted-foreground">₹4999</s></span>
            </div>
          </div>
        </div>
        <a href={BOOK_URL} className="block w-full rounded-lg bg-primary py-3 text-center font-bold text-primary-foreground">Book A Call</a>
      </div>
    </div>
  );
}

function Index() {
  const [shown, setShown] = useState(4);
  return (
    <div className="min-h-screen bg-background pb-36 text-foreground">
      <div className="bg-primary px-4 py-2.5 text-center text-sm font-semibold text-primary-foreground">
        🚀 Scale Your D2C Brand with Proven Results & Systems
      </div>

      <main className="mx-auto max-w-xl px-4">
        <section className="flex flex-col items-center pt-10 text-center">
          <span className="mb-4 rounded-full bg-lime px-4 py-1 text-xs font-bold uppercase tracking-wider">For D2C brand owners</span>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Funnel Based <span className="text-primary">Performance Marketing</span> System
          </h1>
          <p className="mt-4 text-lg font-semibold">
            <span className="text-primary">100% Proven Results</span> | <span className="bg-lime px-1">Money Back Guarantee</span>
          </p>
          <div className="mt-8 w-full"><HeroVideo /></div>
          <div className="mt-8 w-full"><Cta /></div>
          <p className="mt-3 text-sm text-muted-foreground">Limited slots this month · 1:1 strategy call</p>
        </section>
      </main>

      <section className="mt-12 overflow-hidden border-y-2 border-foreground bg-foreground py-4" aria-label="Event pictures">
        <div className="flex w-max animate-marquee gap-4">
          {[...events, ...events].map((src, k) => (
            <img key={k} src={src} alt={`Event ${(k % events.length) + 1}`} className="h-40 w-60 shrink-0 rounded-xl object-cover" loading="lazy" />
          ))}
        </div>
      </section>

      <main className="mx-auto max-w-xl px-4">
        <section className="pt-14"><H2>My Case Studies</H2><CaseSlider /><div className="mt-8"><Cta /></div></section>
      </main>

      <section className="mt-14 bg-lime py-12">
        <div className="mx-auto max-w-xl px-4"><H2>Niches We Have Scaled</H2></div>
        {[false, true].map((rev) => (
          <div key={String(rev)} className="mb-3 overflow-hidden">
            <div className={`flex w-max gap-3 ${rev ? "animate-marquee" : "animate-marquee-fast"}`}>
              {[...niches, ...niches].map((n, k) => (
                <span key={k} className="shrink-0 rounded-full border-2 border-foreground bg-background px-6 py-2 font-bold">{n}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <main className="mx-auto max-w-xl px-4">
        <section className="pt-14">
          <H2>Why This Is For You?</H2>
          <p className="-mt-3 mb-8 text-center text-muted-foreground">Real strategy calls with brand owners like you. Here's why they hire me.</p>
          <div className="space-y-5">
            {reasons.map((r, k) => (
              <div key={k} className="overflow-hidden rounded-2xl border-2 border-foreground bg-card text-center">
                <img src={img(`meet${k}`, 800, 400)} alt={`Meeting screenshot ${k + 1}`} className="aspect-[2/1] w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary font-bold text-primary-foreground">{k + 1}</span>
                  <h3 className="mt-2 font-display text-xl font-bold">{r.t}</h3>
                  <p className="mt-1 text-muted-foreground">{r.d}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8"><Cta /></div>
        </section>

        <section id="offer" className="scroll-mt-4 pt-14">
          <H2>Performance Marketing Funnel</H2>
          <div className="overflow-hidden rounded-3xl border-4 border-primary text-center shadow-xl">
            <div className="bg-foreground p-6 text-background">
              <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold uppercase text-foreground">Complete Done-For-You Offer</span>
              <p className="mt-4 font-display text-5xl font-extrabold text-background">₹49,999</p>
              <p className="mt-1 text-sm opacity-80">One-time setup & management fee</p>
            </div>
            <ul className="space-y-3 p-6 text-left">
              {offer.map((o) => (
                <li key={o} className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lime text-sm font-bold">✓</span><span className="font-medium">{o}</span></li>
              ))}
            </ul>
            <p className="mx-6 mb-6 rounded-xl bg-secondary p-3 text-left text-xs text-muted-foreground">
              * 100% money back if you don't get any sales. If you get sales, it is not refundable. You must cancel within 10 days of starting, otherwise it won't be refunded.
            </p>
            <a href="#offer" className="block bg-primary py-5 text-lg font-bold text-primary-foreground hover:brightness-110">I want the service.</a>
          </div>
        </section>

        <section className="pt-14">
          <H2>Testimonials</H2>
          <div className="columns-2 gap-4">
            {testimonials.slice(0, shown).map((t, k) => (
              <img key={k} src={t.src} alt={`WhatsApp testimonial ${k + 1}`} className="mb-4 w-full break-inside-avoid rounded-2xl border-2 border-foreground object-cover" loading="lazy" />
            ))}
          </div>
          {shown < testimonials.length && (
            <button onClick={() => setShown((s) => s + 4)} className="mt-2 w-full rounded-xl border-2 border-foreground py-3 font-bold hover:bg-lime">Load More</button>
          )}
        </section>

        <section className="pt-14">
          <H2>FAQs</H2>
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border-2 border-foreground px-5 py-4 open:border-primary">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                  {f.q}<span className="shrink-0 text-2xl text-primary transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8"><Cta /></div>
        </section>
      </main>
      <StickyBar />
    </div>
  );
}
