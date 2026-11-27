import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import interior from "@/assets/salon-interior.jpg";
import { SERVICES, formatCad, formatDuration } from "@/lib/salon-data";
import { seo } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => seo("Luxe Beauty Salon — Fictional premium salon concept", "A fictional luxury hair, colour, nail and skin salon concept website with sample menu and interactive demo booking."),
  component: Index,
});

const featured = ["signature-cut", "balayage", "glow-facial"];

function Index() {
  return (
    <>
      <section className="relative overflow-hidden bg-blush-wash">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-14 pb-20 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-20 lg:pb-28">
          <div className="min-w-0">
            <p className="eyebrow animate-rise">A fictional salon concept · Est. in imagination</p>
            <h1 className="mt-6 animate-rise text-6xl leading-[0.95] md:text-8xl">
              Beauty, <em className="text-blush-deep">quietly</em><br />considered.
            </h1>
            <p className="mt-8 max-w-md animate-rise text-lg text-muted-foreground">
              Luxe Beauty Salon imagines a calm, editorial space for hair, colour, nails and skin — designed to show what a premium salon website can feel like.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/book" className="rounded-full bg-primary px-8 py-4 text-xs tracking-[0.22em] text-primary-foreground uppercase shadow-soft hover:opacity-90">Try the demo booking</Link>
              <Link to="/services" className="rounded-full border border-foreground/30 px-8 py-4 text-xs tracking-[0.22em] uppercase hover:bg-foreground/5">View the menu</Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-6 -right-6 hidden h-40 w-40 rounded-full bg-gold opacity-60 blur-2xl md:block" aria-hidden />
            <img src={hero} alt="Editorial portrait of a model with a sculpted chignon in a blush-toned salon" width={1536} height={1024} fetchPriority="high" className="relative aspect-[4/5] w-full rounded-t-[12rem] object-cover shadow-soft lg:aspect-[4/5]" />
            <div className="absolute -bottom-6 left-6 rounded-sm bg-background px-6 py-4 shadow-soft">
              <p className="eyebrow">Sample menu</p>
              <p className="font-display text-2xl">12 rituals · from {formatCad(60)}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Signature services</p>
            <h2 className="mt-4 text-4xl md:text-5xl">The menu, edited.</h2>
          </div>
          <Link to="/services" className="touch-link text-sm tracking-[0.18em] uppercase underline decoration-champagne underline-offset-8">All services</Link>
        </div>
        <ul className="mt-14 grid gap-px overflow-hidden border border-border bg-border md:grid-cols-3">
          {SERVICES.filter((s) => featured.includes(s.id)).map((s, i) => (
            <li key={s.id} className="bg-background p-10 transition-colors hover:bg-muted">
              <p className="font-display text-5xl text-gold-ink">0{i + 1}</p>
              <h3 className="mt-8 text-3xl">{s.name}</h3>
              <p className="mt-3 text-muted-foreground">{s.description}</p>
              <p className="mt-8 text-sm tracking-[0.15em] uppercase">{formatCad(s.priceCad)} · {formatDuration(s.durationMin)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:px-8 lg:grid-cols-2">
          <img src={interior} alt="Imagined salon interior with blush velvet chairs and gold arched mirrors" loading="lazy" width={1536} height={1024} className="aspect-[4/3] w-full object-cover" />
          <div>
            <p className="eyebrow text-champagne!">The philosophy</p>
            <blockquote className="mt-6 font-display text-4xl leading-tight italic md:text-5xl">“Unhurried appointments, honest advice, and finishes that feel like you — only more so.”</blockquote>
            <p className="mt-6 text-primary-foreground/70">— Sample brand statement for this fictional concept</p>
            <Link to="/about" className="touch-link mt-10 text-sm tracking-[0.18em] text-champagne uppercase underline underline-offset-8">Our story</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <p className="eyebrow">Gallery</p>
        <h2 className="mt-4 text-4xl md:text-5xl">Editorial moments.</h2>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {[[g1, "Soft honey balayage waves"], [g2, "Nude almond gel manicure"], [g3, "Bridal updo with pearls"]].map(([src, alt], i) => (
            <img key={i} src={src} alt={alt} loading="lazy" width={1024} height={1536} className={`aspect-[3/4] w-full object-cover ${i === 2 ? "col-span-2 md:col-span-1" : ""} ${i === 1 ? "md:mt-12" : ""}`} />
          ))}
        </div>
        <div className="mt-10 text-center"><Link to="/gallery" className="touch-link text-sm tracking-[0.18em] uppercase underline decoration-champagne underline-offset-8">See the full gallery</Link></div>
      </section>

      <section className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="rounded-sm bg-blush px-8 py-16 text-center md:px-16">
          <h2 className="text-4xl md:text-5xl">Experience the booking flow.</h2>
          <p className="mx-auto mt-4 max-w-xl text-foreground/75">Pick a service, stylist, date and time. It’s a demo — nothing is booked, charged or collected.</p>
          <Link to="/book" className="mt-8 inline-block rounded-full bg-primary px-8 py-4 text-xs tracking-[0.22em] text-primary-foreground uppercase">Start a demo booking</Link>
        </div>
      </section>
    </>
  );
}
