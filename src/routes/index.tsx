import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import {
  Instagram,
  Facebook,
  MapPin,
  Sparkles,
  Clock,
  Cookie,
  ArrowRight,
  Check,
  Shield,
  Star,
  Flame,
} from "lucide-react";
import heroDonut from "@/assets/hero-donut.jpg";
import showcaseDonut from "@/assets/showcase-donut.jpg";
import freshPrep from "@/assets/fresh-prep.jpg";
import happyCustomers from "@/assets/happy-customers.jpg";
import duckLogo from "@/assets/duck-donuts-logo.png";

export const Route = createFileRoute("/")({
  component: Landing,
});

// Validation
const contactSchema = z
  .string()
  .trim()
  .min(1, "Please enter your email or phone")
  .max(255, "Too long")
  .refine(
    (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ||
      /^(\+?\d[\d\s-]{7,14}\d)$/.test(v),
    "Enter a valid email or phone number"
  );
const nameSchema = z.string().trim().min(1, "Please enter your name").max(100);

// Next upcoming Saturday 10:00 AM IST
function useCountdown() {
  const target = useMemo(() => {
    const now = new Date();
    const d = new Date(now);
    const day = d.getDay();
    const diff = (6 - day + 7) % 7 || 7;
    d.setDate(d.getDate() + diff);
    d.setHours(10, 0, 0, 0);
    return d;
  }, []);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const i = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(i);
  }, []);
  const ms = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(ms / 86400000);
  const hours = Math.floor((ms / 3600000) % 24);
  const mins = Math.floor((ms / 60000) % 60);
  const secs = Math.floor((ms / 1000) % 60);
  return { days, hours, mins, secs };
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <TrustBar />
      <Features />
      <Showcase />
      <FreshPrep />
      <SocialProof />
      <Signup />
      <FAQ />
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-lg bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display font-bold text-chocolate" aria-label="Duck Donuts Vijayawada">
          <img src={duckLogo} alt="Duck Donuts Vijayawada" width={40} height={40} className="h-10 w-10 object-contain" />
          <span className="text-[15px] tracking-tight">
            Duck Donuts <span className="text-muted-foreground font-medium">Vijayawada</span>
          </span>
        </a>
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-chocolate transition-colors">Features</a>
            <a href="#showcase" className="hover:text-chocolate transition-colors">The Drop</a>
            <a href="#faq" className="hover:text-chocolate transition-colors">FAQ</a>
          </nav>
          <a
            href="#signup"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-chocolate text-primary-foreground px-4 py-2 text-[13px] font-semibold hover:-translate-y-0.5 transition-transform"
          >
            Notify Me <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Countdown() {
  const { days, hours, mins, secs } = useCountdown();
  const cells: [string, number][] = [
    ["Days", days],
    ["Hours", hours],
    ["Mins", mins],
    ["Secs", secs],
  ];
  return (
    <div className="inline-flex items-stretch gap-3 rounded-full border border-border/70 bg-card/70 backdrop-blur px-5 py-3">
      {cells.map(([label, val], i) => (
        <div key={label} className="flex items-center gap-3">
          <div className="text-center min-w-[44px]">
            <div className="font-display font-medium text-chocolate text-2xl leading-none tabular-nums tracking-[-0.03em]">
              {String(val).padStart(2, "0")}
            </div>
            <div className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground mt-1.5">{label}</div>
          </div>
          {i < cells.length - 1 && <span className="w-px bg-border/70" />}
        </div>
      ))}
    </div>
  );
}

function Hero() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(1400px 700px at 50% -10%, color-mix(in oklab, var(--caramel) 20%, transparent), transparent 60%), radial-gradient(900px 500px at 90% 30%, color-mix(in oklab, var(--orange-warm) 12%, transparent), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 pb-24 md:pt-28 md:pb-32 text-center">
        <div className="animate-fade-in">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/60 backdrop-blur px-4 py-1.5 text-[11px] font-medium text-chocolate uppercase tracking-[0.14em]">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-warm animate-pulse" />
            Weekend Only · Vijayawada
          </span>
          <h1 className="mt-8 font-display font-medium text-chocolate text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] tracking-[-0.045em]">
            Lotus Biscoff.
            <br />
            <span className="italic font-normal text-caramel">Weekend</span> Drop.
          </h1>
          <p className="mx-auto mt-8 max-w-xl text-[17px] md:text-xl text-muted-foreground leading-relaxed">
            Freshly made. Limited edition. Available only this weekend in Vijayawada.
          </p>

          <div className="mt-10 flex flex-col items-center gap-3">
            <div className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground font-semibold">
              Drop goes live in
            </div>
            <Countdown />
          </div>
        </div>

        <div className="relative mt-16 md:mt-20 animate-fade-in">
          <div
            aria-hidden
            className="absolute inset-x-0 top-1/3 bottom-0 -z-10 mx-auto max-w-3xl blur-3xl opacity-70"
            style={{
              background:
                "radial-gradient(closest-side, color-mix(in oklab, var(--caramel) 45%, transparent), transparent 70%)",
            }}
          />
          <img
            src={heroDonut}
            alt="Freshly glazed Lotus Biscoff donut with caramel drizzle and crushed cookie topping"
            width={1600}
            height={1600}
            fetchPriority="high"
            decoding="async"
            className="mx-auto w-[min(560px,90%)] h-auto drop-shadow-[0_40px_60px_color-mix(in_oklab,var(--chocolate)_35%,transparent)] transition-transform duration-700 hover:scale-[1.02]"
          />
          <div className="mt-2 text-[11px] uppercase tracking-[0.28em] text-caramel font-semibold">
            Limited Edition · Est. 2026
          </div>
        </div>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const r = contactSchema.safeParse(email);
            if (!r.success) {
              setErr(r.error.issues[0].message);
              return;
            }
            setErr(null);
            setOk(true);
          }}
          className="mx-auto mt-14 max-w-lg"
        >
          {ok ? (
            <div className="mx-auto flex items-center justify-center gap-3 rounded-full border border-caramel/40 bg-caramel/10 px-5 py-3.5 text-[14px] text-chocolate">
              <span className="grid place-items-center h-6 w-6 rounded-full bg-caramel text-primary-foreground shrink-0">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              You're on the list. See you Saturday.
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-1.5 rounded-2xl sm:rounded-full sm:border border-border/70 sm:bg-card/80 sm:backdrop-blur sm:p-1.5 sm:shadow-[var(--shadow-soft)]">
                <label htmlFor="hero-contact" className="sr-only">Email or phone</label>
                <input
                  id="hero-contact"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (err) setErr(null);
                  }}
                  placeholder="Email or phone number"
                  maxLength={255}
                  aria-invalid={!!err}
                  className="flex-1 rounded-2xl sm:rounded-full bg-background sm:bg-transparent border border-border sm:border-0 px-6 py-4 text-[15px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring sm:focus:ring-0"
                />
                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-2 rounded-2xl sm:rounded-full bg-chocolate text-primary-foreground px-7 py-4 text-[14px] font-medium tracking-wide hover:bg-chocolate/90 transition-colors duration-300"
                >
                  Notify Me
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
              {err ? (
                <p role="alert" className="mt-3 text-xs text-destructive">{err}</p>
              ) : (
                <p className="mt-3 text-xs text-muted-foreground">
                  Free to join · No spam · One text when the drop is live
                </p>
              )}
            </>
          )}
        </form>

        <div className="mt-10 flex items-center justify-center gap-3 text-sm text-muted-foreground">
          <div className="flex -space-x-2">
            <div className="h-7 w-7 rounded-full bg-caramel/70 border-2 border-background" />
            <div className="h-7 w-7 rounded-full bg-orange-warm/70 border-2 border-background" />
            <div className="h-7 w-7 rounded-full bg-chocolate/70 border-2 border-background" />
          </div>
          <span>
            <strong className="text-chocolate font-semibold">1,247</strong> already on the list
          </span>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const stats = [
    { k: "4.9★", v: "Google rating" },
    { k: "12k+", v: "Donuts served" },
    { k: "100%", v: "Fresh-fried daily" },
    { k: "2 days", v: "Only this weekend" },
  ];
  return (
    <section aria-label="Trust" className="border-y border-border bg-cream/50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.v} className="text-center">
            <div className="font-display font-bold text-chocolate text-xl md:text-2xl">{s.k}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{s.v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { icon: Sparkles, title: "Freshly Made", desc: "Fried and glazed the morning of each drop — never sitting, never stale." },
    { icon: Cookie, title: "Premium Lotus Biscoff", desc: "Authentic Biscoff spread, crushed cookies, and a signature caramel finish." },
    { icon: Clock, title: "Weekend Exclusive", desc: "Available Saturday & Sunday only. When they're gone, they're gone." },
  ];
  return (
    <section id="features" className="py-24 md:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-[10px] uppercase tracking-[0.28em] text-caramel font-semibold">Why this drop</div>
          <h2 className="mt-4 font-display font-medium text-chocolate text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] tracking-[-0.035em]">
            Small batch. <span className="italic font-normal text-caramel">Big flavor.</span>
          </h2>
        </div>
        <div className="mt-16 md:mt-20 grid md:grid-cols-3 gap-px bg-border/60 rounded-[2rem] overflow-hidden border border-border/60">
          {items.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group bg-card p-10 md:p-12 transition-colors duration-500 hover:bg-cream"
            >
              <span className="grid place-items-center h-11 w-11 rounded-full bg-caramel/12 text-caramel transition-transform duration-500 group-hover:scale-110">
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </span>
              <h3 className="mt-8 text-2xl font-display font-medium text-chocolate tracking-[-0.02em]">{title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section id="showcase" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-cream via-background to-accent/40 border border-border/60">
          <div className="grid lg:grid-cols-2 gap-0 items-center">
            <div className="relative order-2 lg:order-1 p-10 sm:p-14 lg:p-20">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-warm/12 text-orange-warm px-3 py-1 text-[10px] font-semibold tracking-[0.2em] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-warm" />
                Limited Edition
              </span>
              <h2 className="mt-6 font-display font-medium text-chocolate text-[clamp(2rem,4vw,3.5rem)] leading-[1.02] tracking-[-0.035em]">
                The Biscoff <span className="italic font-normal text-caramel">Glazed Ring.</span>
              </h2>
              <p className="mt-6 text-[17px] leading-relaxed text-muted-foreground max-w-lg">
                A pillow-soft brioche donut dipped in warm Biscoff caramel, drizzled with cookie butter, and finished with a whole Lotus biscuit. One bite in and you'll understand the fuss.
              </p>
              <ul className="mt-8 space-y-3 text-[15px] text-chocolate/90">
                {["Warm Biscoff caramel glaze", "Signature cookie butter drizzle", "Hand-finished every morning"].map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="grid place-items-center h-5 w-5 rounded-full bg-caramel/20 text-caramel">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="order-1 lg:order-2 relative h-72 sm:h-96 lg:h-[560px]">
              <img
                src={showcaseDonut}
                alt="Lotus Biscoff donut on ceramic plate with crumbled cookies"
                width={1600}
                height={1200}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FreshPrep() {
  return (
    <section id="prep" className="py-24 md:py-32 bg-cream/40 border-y border-border/60">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative order-2 lg:order-1 rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-[var(--shadow-soft)]">
          <img
            src={freshPrep}
            alt="Baker hand-dipping a fresh donut into warm Lotus Biscoff caramel glaze in the Duck Donuts kitchen"
            width={1408}
            height={1600}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
        </div>
        <div className="order-1 lg:order-2">
          <div className="text-[10px] uppercase tracking-[0.28em] text-caramel font-semibold">Made this morning</div>
          <h2 className="mt-4 font-display font-medium text-chocolate text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] tracking-[-0.035em]">
            Fried, dipped and finished <span className="italic font-normal text-caramel">by hand.</span>
          </h2>
          <p className="mt-6 text-[17px] leading-relaxed text-muted-foreground max-w-lg">
            Every donut is proofed overnight, fried at sunrise, and hand-dipped in warm Biscoff caramel just hours before you get it. Nothing sits. Nothing waits.
          </p>
          <ul className="mt-8 space-y-3 text-[15px] text-chocolate/90">
            {["Slow-proofed brioche dough", "Small batches, made-to-order", "Dipped in warm caramel, not sprayed"].map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="grid place-items-center h-5 w-5 rounded-full bg-caramel/20 text-caramel">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}



function SocialProof() {
  const reviews = [
    { name: "Ananya R.", text: "Sold out by 11am last time. The Biscoff glaze is unreal — worth every rupee.", initials: "AR" },
    { name: "Karthik M.", text: "Softest brioche I've had in Vijayawada. The signup alert saved me — got the last box.", initials: "KM" },
    { name: "Priya S.", text: "Ordered two, ate one in the car. No regrets. Bringing friends next weekend.", initials: "PS" },
  ];
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative mb-16 rounded-[2.5rem] overflow-hidden aspect-[16/9] sm:aspect-[21/9]">
          <img
            src={happyCustomers}
            alt="Two friends smiling and sharing a box of Duck Donuts at a warm cafe table in Vijayawada"
            width={1600}
            height={900}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-chocolate/70 via-chocolate/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
            <div className="text-[10px] uppercase tracking-[0.28em] text-cream/90 font-semibold">Every weekend</div>
            <p className="mt-2 font-display text-cream text-2xl sm:text-4xl tracking-[-0.02em] max-w-2xl">
              Shared with friends, remembered on Monday.
            </p>
          </div>
        </div>
        <div className="text-center mb-16">
          <div className="text-[10px] uppercase tracking-[0.28em] text-caramel font-semibold">Loved locally</div>
          <h2 className="mt-4 font-display font-medium text-chocolate text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.02] tracking-[-0.035em]">
            What last weekend's <span className="italic font-normal text-caramel">crowd</span> said.
          </h2>
          <div className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex text-caramel">
              {[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <span><strong className="text-chocolate">4.9</strong> · 320+ reviews</span>
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="rounded-[1.75rem] bg-card border border-border/60 p-8 transition-all duration-500 hover:border-caramel/40"
            >
              <blockquote className="font-display text-[19px] leading-[1.4] text-chocolate tracking-[-0.015em]">
                "{r.text}"
              </blockquote>
              <figcaption className="mt-8 pt-6 border-t border-border/60 flex items-center gap-3">
                <span className="grid place-items-center h-9 w-9 rounded-full bg-caramel/20 text-caramel text-xs font-semibold">
                  {r.initials}
                </span>
                <span className="text-sm font-medium text-chocolate">{r.name}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Signup() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});

  return (
    <section id="signup" className="py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
        <div className="text-[10px] uppercase tracking-[0.28em] text-caramel font-semibold">Early Access</div>
        <h2 className="mt-4 font-display font-medium text-chocolate text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] tracking-[-0.035em]">
          Don't miss the <span className="italic font-normal text-caramel">weekend drop.</span>
        </h2>
        <p className="mt-6 text-muted-foreground text-[17px] max-w-xl mx-auto leading-relaxed">
          Join the list and we'll ping you the moment the fryers start on Saturday. Early-access members get first pick.
        </p>

        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            const n = nameSchema.safeParse(name);
            const c = contactSchema.safeParse(contact);
            const next: { name?: string; contact?: string } = {};
            if (!n.success) next.name = n.error.issues[0].message;
            if (!c.success) next.contact = c.error.issues[0].message;
            setErrors(next);
            if (Object.keys(next).length === 0) setSubmitted(true);
          }}
          className="mt-10 rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-[var(--shadow-soft)] text-left"
        >
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto grid place-items-center h-14 w-14 rounded-full bg-caramel/20 text-caramel">
                <Check className="h-6 w-6" strokeWidth={3} />
              </div>
              <h3 className="mt-4 text-xl font-display font-semibold text-chocolate">
                You're on the list, {name.split(" ")[0]}!
              </h3>
              <p className="mt-2 text-muted-foreground">We'll be in touch this Saturday morning.</p>
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Shield className="h-3.5 w-3.5" />
                Your details are safe. No spam, ever.
              </div>
            </div>
          ) : (
            <div className="grid gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                  Name
                </label>
                <input
                  id="name"
                  value={name}
                  autoComplete="name"
                  maxLength={100}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  aria-invalid={!!errors.name}
                  placeholder="Your name"
                  className="w-full rounded-2xl border border-input bg-background px-5 py-3.5 text-[15px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition"
                />
                {errors.name && <p role="alert" className="mt-1.5 text-xs text-destructive">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="contact" className="block text-xs font-medium uppercase tracking-wider text-muted-foreground mb-2">
                  Email or Phone Number
                </label>
                <input
                  id="contact"
                  value={contact}
                  autoComplete="email"
                  maxLength={255}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (errors.contact) setErrors((p) => ({ ...p, contact: undefined }));
                  }}
                  aria-invalid={!!errors.contact}
                  placeholder="you@email.com or +91 98xxxxxxxx"
                  className="w-full rounded-2xl border border-input bg-background px-5 py-3.5 text-[15px] text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition"
                />
                {errors.contact && <p role="alert" className="mt-1.5 text-xs text-destructive">{errors.contact}</p>}
              </div>
              <button
                type="submit"
                className="group mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-chocolate text-primary-foreground px-6 py-4 text-[15px] font-semibold shadow-[var(--shadow-glow)] hover:-translate-y-0.5 transition-all duration-300"
              >
                Notify Me
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs text-muted-foreground mt-1">
                <span className="inline-flex items-center gap-1.5"><Shield className="h-3 w-3" /> No spam</span>
                <span className="inline-flex items-center gap-1.5"><Check className="h-3 w-3" /> Unsubscribe anytime</span>
                <span className="inline-flex items-center gap-1.5"><Flame className="h-3 w-3" /> First pick on drop day</span>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    { q: "When exactly does the drop go live?", a: "Saturday and Sunday, from 10am until we sell out. Early-access members get an SMS/email the moment the fryers start." },
    { q: "How do I get one?", a: "Reserve on the list, then walk in or pre-order via WhatsApp when you get the drop alert. Boxes are held for 60 minutes after your reply." },
    { q: "Where are you located?", a: "MG Road, Labbipet, Vijayawada. Look for the warm neon duck in the window." },
    { q: "How much does a Biscoff donut cost?", a: "₹120 per donut, or ₹640 for a box of six. Cash, UPI, and cards all work." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center mb-14">
          <div className="text-[10px] uppercase tracking-[0.28em] text-caramel font-semibold">FAQ</div>
          <h2 className="mt-4 font-display font-medium text-chocolate text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[-0.035em]">
            Everything you'll <span className="italic font-normal text-caramel">ask anyway.</span>
          </h2>
        </div>
        <div className="space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={it.q} className="rounded-2xl bg-card border border-border overflow-hidden">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left"
                >
                  <span className="font-display font-semibold text-chocolate text-[15px] sm:text-base">{it.q}</span>
                  <span
                    className={`grid place-items-center h-7 w-7 rounded-full bg-caramel/15 text-caramel transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                    aria-hidden
                  >
                    <span className="text-lg leading-none">+</span>
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 sm:px-6 pb-5 text-[14px] leading-relaxed text-muted-foreground">{it.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-cream/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 grid md:grid-cols-3 gap-10 md:gap-8 items-start">
        <div>
          <div className="flex items-center gap-2 font-display font-bold text-chocolate">
            <img src={duckLogo} alt="Duck Donuts Vijayawada" width={40} height={40} loading="lazy" className="h-10 w-10 object-contain" />
            <span className="tracking-tight">Duck Donuts Vijayawada</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
            Small-batch donuts, made fresh each morning in the heart of Vijayawada.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Follow</div>
          <div className="mt-4 flex flex-col gap-3 text-sm text-chocolate">
            <a href="#" className="inline-flex items-center gap-2.5 hover:text-caramel transition-colors">
              <Instagram className="h-4 w-4" /> @duckdonutsvijayawada
            </a>
            <a href="#" className="inline-flex items-center gap-2.5 hover:text-caramel transition-colors">
              <Facebook className="h-4 w-4" /> Duck Donuts Vijayawada
            </a>
          </div>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Visit Us</div>
          <div className="mt-4 flex items-start gap-2.5 text-sm text-chocolate">
            <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
            <span>MG Road, Labbipet<br />Vijayawada, Andhra Pradesh</span>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-6 pb-24 md:pb-6 text-xs text-muted-foreground flex flex-col sm:flex-row justify-between gap-2">
          <span>© {new Date().getFullYear()} Duck Donuts Vijayawada. All rights reserved.</span>
          <span>Handcrafted in Vijayawada</span>
        </div>
      </div>
    </footer>
  );
}

function StickyMobileCTA() {
  return (
    <div className="md:hidden fixed bottom-4 inset-x-4 z-40">
      <a
        href="#signup"
        className="flex items-center justify-center gap-2 rounded-full bg-chocolate text-primary-foreground px-6 py-4 text-[15px] font-semibold shadow-[var(--shadow-glow)]"
      >
        Notify Me <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}
