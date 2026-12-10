import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  CircleHelp,
  Compass,
  Layers3,
  Megaphone,
  MousePointerClick,
  Star,
  Target,
  Workflow,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import event1 from "@/assets/event-1.jpg.asset.json";
import event2 from "@/assets/event-2.png.asset.json";
import event3 from "@/assets/event-3.png.asset.json";
import event4 from "@/assets/event-4.png.asset.json";
import event5 from "@/assets/event-5.png.asset.json";
import event6 from "@/assets/event-6.png.asset.json";
import event8 from "@/assets/event-8.png.asset.json";
import event9 from "@/assets/event-9.png.asset.json";

const eventPhotos = [
  { src: event6.url, alt: "A moment at a marketing industry event", className: "row-span-2 aspect-[4/5]" },
  { src: event3.url, alt: "Conversations at a D2C industry gathering", className: "aspect-[4/3]" },
  { src: event8.url, alt: "A candid event conversation", className: "aspect-[4/3]" },
  { src: event1.url, alt: "People meeting at an industry event", className: "aspect-[4/3]" },
  { src: event9.url, alt: "A community moment from an event", className: "aspect-[4/3]" },
  { src: event2.url, alt: "A conversation between event attendees", className: "aspect-[4/3]" },
  { src: event4.url, alt: "A quick photo from an industry gathering", className: "aspect-[4/3]" },
  { src: event5.url, alt: "A candid event photo", className: "aspect-[4/3]" },
];

const systemSteps = [
  { number: "01", name: "Understand", detail: "Your offer, customer and unit economics", icon: Compass },
  { number: "02", name: "Connect", detail: "Ads, landing pages and follow-up", icon: Workflow },
  { number: "03", name: "Measure", detail: "Signals that make the next move clearer", icon: BarChart3 },
  { number: "04", name: "Improve", detail: "Test, learn and scale with intention", icon: Target },
];

const capabilities = [
  { title: "Paid media", detail: "Campaign planning and management across Meta and Google.", icon: Megaphone },
  { title: "Conversion path", detail: "Landing pages and customer journeys designed around the offer.", icon: MousePointerClick },
  { title: "Creative direction", detail: "A practical testing rhythm for hooks, messages and formats.", icon: Layers3 },
  { title: "Measurement", detail: "Tracking, reporting and weekly decisions tied to business goals.", icon: BarChart3 },
];

const faqs = [
  { question: "Who is My Ads System for?", answer: "It is designed for D2C and ecommerce brands that want paid media, their offer and conversion journey to work as one system." },
  { question: "What happens when I enquire?", answer: "You can review the My Ads System offer and book a call to discuss your current marketing, goals and fit." },
  { question: "Which channels are covered?", answer: "The service focuses on Meta and Google advertising, supported by landing pages, retargeting and conversion tracking." },
  { question: "Is ad spend part of the service fee?", answer: "No. Media spend is paid directly by your business to the advertising platforms; the service fee covers the work described on the My Ads System page." },
  { question: "Can I learn before working together?", answer: "Yes. The D2C growth webinar is a separate learning option. Visit the webinar page for its schedule and enrollment details." },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const delayClass = delay === 1 ? "home-reveal-delay-1" : delay === 2 ? "home-reveal-delay-2" : delay === 3 ? "home-reveal-delay-3" : "";
  return <div ref={ref} className={`home-reveal ${visible ? "is-visible" : ""} ${delayClass} ${className}`}>{children}</div>;
}

function BrandMark() {
  return (
    <Link to="/" aria-label="Scale with Gaurav homepage" className="flex min-w-0 items-center gap-2.5 text-foreground">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-gold text-ink">
        <ArrowDownRight className="size-5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-display text-sm font-bold sm:text-base">scalewithgaurav.com</span>
        <span className="hidden text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground sm:block">D2C growth, made deliberate</span>
      </span>
    </Link>
  );
}

function PrimaryLink({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <Button asChild className={`group relative h-auto min-h-12 overflow-hidden rounded-lg bg-gold px-5 py-3 font-bold text-ink shadow-lg shadow-gold/15 transition hover:-translate-y-0.5 hover:bg-gold-soft ${className}`}>
      <Link to="/my-ads-system">
        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-foreground/30 blur-sm animate-shine" />
        <span className="relative">{children}</span>
        <ArrowRight className="relative size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </Button>
  );
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: ReactNode; copy: string }) {
  return (
    <div className="mb-9 max-w-2xl sm:mb-12">
      <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-pale">
        <span className="h-px w-6 bg-gold" />{eyebrow}
      </p>
      <h2 className="font-display text-3xl font-extrabold leading-tight text-foreground sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{copy}</p>
    </div>
  );
}

export function BrandHomepage() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:min-h-[76px] sm:px-8">
          <BrandMark />
          <nav aria-label="Main navigation" className="flex shrink-0 items-center gap-2 sm:gap-5">
            <Link to="/webinar" className="hidden text-sm font-semibold text-muted-foreground transition hover:text-gold-pale sm:inline-flex">Webinar</Link>
            <Link to="/my-ads-system" className="hidden text-sm font-semibold text-muted-foreground transition hover:text-gold-pale sm:inline-flex">My Ads System</Link>
            <Button asChild size="sm" className="rounded-lg bg-gold px-3 font-bold text-ink hover:bg-gold-soft sm:px-4">
              <Link to="/my-ads-system">Book a call <ArrowRight className="ml-1 size-4" aria-hidden="true" /></Link>
            </Button>
          </nav>
        </div>
      </header>

      <section className="relative isolate border-b border-border/60">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_8%,color-mix(in_oklab,var(--gold)_14%,transparent),transparent_44%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-8 sm:py-16 lg:min-h-[620px] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-14">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-gold-pale sm:text-xs">
              <span className="size-1.5 rounded-full bg-gold" /> Strategy · Media · Conversion
            </p>
            <h1 className="font-display text-[2.4rem] font-extrabold leading-[1.04] text-foreground sm:text-6xl lg:text-[4.25rem]">
              Make growth feel <span className="text-gold">less like guesswork.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              A clearer performance marketing system for D2C brands—connecting the ad, the offer, the page and what happens next.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <PrimaryLink>Explore My Ads System</PrimaryLink>
              <Button asChild variant="outline" className="h-12 rounded-lg border-border bg-background/50 px-5 font-semibold text-foreground hover:border-gold/50 hover:bg-gold/5 hover:text-gold-pale">
                <Link to="/webinar">Explore the webinar <ArrowRight className="ml-2 size-4" aria-hidden="true" /></Link>
              </Button>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground sm:text-sm">
              <span className="inline-flex items-center gap-1.5 font-semibold text-foreground"><span className="text-gold" aria-hidden="true">★★★★★</span> 4.9/5 client rating</span>
              <span className="hidden h-4 w-px bg-border sm:block" />
              <span>For D2C & ecommerce teams</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="absolute -inset-5 -z-10 rounded-[2rem] bg-gold/5 blur-2xl" />
            <div className="grid grid-cols-[1.08fr_0.92fr] grid-rows-2 gap-3 sm:gap-4">
              <figure className="relative row-span-2 overflow-hidden rounded-lg border border-border/70 bg-card">
                <img src={event6.url} alt="A moment at an industry event" className="h-full min-h-[300px] w-full object-cover sm:min-h-[430px]" fetchPriority="high" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent px-4 pb-4 pt-12 text-xs font-semibold text-foreground sm:text-sm">Conversations happen everywhere</figcaption>
              </figure>
              <figure className="overflow-hidden rounded-lg border border-border/70 bg-card">
                <img src={event3.url} alt="Meeting people at a D2C event" className="h-full min-h-[140px] w-full object-cover sm:min-h-[205px]" />
              </figure>
              <div className="flex flex-col justify-between rounded-lg border border-gold/20 bg-card p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">The growth loop</span>
                  <Workflow className="size-4 text-gold" aria-hidden="true" />
                </div>
                <div className="mt-5 space-y-3">
                  {["Reach", "Convert", "Learn"].map((step, index) => (
                    <div key={step} className="flex items-center gap-2.5">
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-gold/30 text-[10px] font-bold text-gold-pale">0{index + 1}</span>
                      <span className="text-sm font-semibold">{step}</span>
                      {index < 2 && <span className="ml-auto h-px flex-1 bg-border" />}
                    </div>
                  ))}
                </div>
                <p className="mt-4 border-t border-border pt-3 text-xs leading-5 text-muted-foreground">One connected system. Better-informed next steps.</p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-l-2 border-gold pl-3 text-xs text-muted-foreground sm:mt-4 sm:text-sm">
              <span>Building around the whole customer journey</span>
              <span className="font-mono text-gold-pale">01 / 04</span>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Approach" className="border-b border-border/60 bg-ink">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-border/50 px-4 sm:grid-cols-4 sm:px-8">
          {[
            { top: "4.9 / 5", bottom: "Client rating", icon: Star },
            { top: "D2C-first", bottom: "Industry focus", icon: Target },
            { top: "Meta + Google", bottom: "Paid media", icon: Megaphone },
            { top: "Weekly", bottom: "Reporting rhythm", icon: BarChart3 },
          ].map(({ top, bottom, icon: Icon }) => (
            <div key={bottom} className="flex min-h-[86px] items-center gap-3 bg-ink px-3 py-4 sm:min-h-[104px] sm:justify-center sm:px-5">
              <Icon className="size-4 shrink-0 text-gold" aria-hidden="true" />
              <div><p className="text-sm font-bold text-foreground sm:text-base">{top}</p><p className="mt-0.5 text-[11px] text-muted-foreground sm:text-xs">{bottom}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="The operating model" title={<>Good ads need a <span className="text-gold">good system.</span></>} copy="A channel can create attention. Sustainable growth needs the pieces around it to work together." />
          <Link to="/my-ads-system" className="inline-flex items-center gap-2 text-sm font-bold text-gold-pale transition hover:text-gold">See how My Ads System works <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-6">
            <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-gold" /><span className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">Growth system / map</span></div>
            <span className="font-mono text-xs text-muted-foreground">GS—01</span>
          </div>
          <div className="divide-y divide-border">
            {systemSteps.map(({ number, name, detail, icon: Icon }) => (
              <Reveal key={number} delay={Number(number[1]) % 4}>
                <div className="group grid grid-cols-[42px_32px_minmax(0,1fr)_20px] items-center gap-3 px-4 py-4 transition-colors hover:bg-gold/5 sm:grid-cols-[54px_38px_minmax(0,1fr)_24px] sm:px-6 sm:py-5">
                  <span className="font-mono text-xs text-gold-pale">{number}</span>
                  <span className="flex size-8 items-center justify-center rounded-md bg-gold/10 text-gold"><Icon className="size-4" aria-hidden="true" /></span>
                  <span className="min-w-0"><span className="block text-sm font-bold text-foreground sm:text-base">{name}</span><span className="mt-0.5 block text-xs text-muted-foreground sm:text-sm">{detail}</span></span>
                  <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-gold" aria-hidden="true" />
                </div>
              </Reveal>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-border bg-ink/60 px-4 py-3 text-xs text-muted-foreground sm:px-6"><Check className="size-4 text-gold" aria-hidden="true" /> Strategy and execution, kept connected.</div>
        </div>
      </section>

      <section className="border-y border-border/60 bg-ink/65">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
          <SectionHeading eyebrow="What we build" title={<>Four levers. <span className="text-gold">One direction.</span></>} copy="Practical support across the parts of performance marketing that shape acquisition and conversion." />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map(({ title, detail, icon: Icon }, index) => (
              <Reveal key={title} delay={index + 1}>
                <article className="h-full rounded-lg border border-border bg-card p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/35 sm:p-6">
                  <div className="flex items-center justify-between"><span className="font-mono text-xs text-gold-pale">0{index + 1}</span><Icon className="size-5 text-gold" aria-hidden="true" /></div>
                  <h3 className="mt-8 font-display text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{detail}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-6 text-muted-foreground">The details change by brand. The goal stays the same: connect the work to a clearer business decision.</p>
            <PrimaryLink>View the service</PrimaryLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid items-end gap-6 sm:grid-cols-[1fr_auto] sm:gap-10">
          <SectionHeading eyebrow="People & places" title={<>Growth is a <span className="text-gold">people business.</span></>} copy="A few moments from the events and conversations that keep the work grounded in real operators and real questions." />
          <span className="mb-10 hidden font-mono text-xs text-muted-foreground sm:block">FIELD NOTES · 2026</span>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {eventPhotos.map((photo, index) => (
            <Reveal key={photo.src} delay={index % 4} className={photo.className}>
              <figure className="h-full overflow-hidden rounded-lg border border-border bg-card">
                <img src={photo.src} alt={photo.alt} className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]" loading="lazy" />
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="relative border-y border-gold/20 bg-ink">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_oklab,var(--gold)_18%,transparent),transparent_66%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading eyebrow="Start with clarity" title={<>The next move should be <span className="text-gold">the right one.</span></>} copy="Review the service, see what is included and decide whether the approach fits your brand." />
            <PrimaryLink>Explore My Ads System</PrimaryLink>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { title: "A clear starting point", text: "Review your current funnel and the priorities that matter most.", icon: Compass },
              { title: "A connected plan", text: "Bring campaigns, creative, pages and measurement into one view.", icon: Workflow },
              { title: "A practical rhythm", text: "Use regular reporting and check-ins to choose what happens next.", icon: BarChart3 },
              { title: "An honest fit check", text: "Start with a conversation before deciding on the service.", icon: CircleHelp },
            ].map(({ title, text, icon: Icon }, index) => (
              <Reveal key={title} delay={index + 1}>
                <div className="flex h-full gap-3 rounded-lg border border-border bg-background/70 p-4 sm:p-5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-gold/10 text-gold"><Icon className="size-4" aria-hidden="true" /></span>
                  <div><h3 className="text-sm font-bold">{title}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">{text}</p></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-8 sm:py-24">
        <SectionHeading eyebrow="Frequently asked" title={<>Good questions deserve <span className="text-gold">straight answers.</span></>} copy="A few things to know before you take the next step." />
        <div className="divide-y divide-border border-y border-border">
          {faqs.map((item, index) => (
            <details key={item.question} className="group py-4 sm:py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground marker:hidden">
                <span className="flex items-start gap-3"><span className="pt-0.5 font-mono text-xs text-gold-pale">0{index + 1}</span>{item.question}</span>
                <ChevronDown className="size-4 shrink-0 text-gold transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="ml-8 mt-3 max-w-3xl text-sm leading-6 text-muted-foreground sm:ml-9 sm:text-base">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-border bg-ink">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div><BrandMark /><p className="mt-3 text-xs text-muted-foreground">Performance marketing for the next stage of D2C growth.</p></div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold text-muted-foreground">
            <Link to="/my-ads-system" className="transition hover:text-gold-pale">My Ads System</Link>
            <Link to="/webinar" className="transition hover:text-gold-pale">Webinar</Link>
            <Link to="/my-ads-system" className="inline-flex items-center gap-1 text-gold-pale transition hover:text-gold">Book a call <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </div>
      </footer>
    </main>
  );
}