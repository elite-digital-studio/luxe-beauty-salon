import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import { SERVICES, formatCad, formatDuration } from "@/lib/salon-data";
import { Testimonials, SocialGrid, BeforeAfter } from "@/components/site/Experience";
import { Team } from "@/components/site/Team";
import { Button } from "@/components/ui/button";
import { SALON } from "@/lib/salon-experience";
import { seo } from "@/components/site/SiteHeader";
import before from "@/assets/balayage-before.webp.asset.json";
import after from "@/assets/balayage-after.webp.asset.json";
import { ArrowUpRight } from "lucide-react";
export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    ...seo(
      "Luxe Beauty Salon: Hair, Colour & Care in Edmonton",
      "Unhurried hair, colour, nails and skin care in Old Strathcona, Edmonton. Explore Luxe Beauty Salon’s menu and appointment experience.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HairSalon",
          name: SALON.name,
          description: "Portfolio demo by Elite Digital Studio, not a real business.",
          url: "https://velvet-glow-salon-demo.lovable.app",
          telephone: SALON.phone,
          email: SALON.email,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Edmonton",
            addressRegion: "AB",
            addressCountry: "CA",
          },
          areaServed: "Old Strathcona, Edmonton",
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              opens: "10:00",
              closes: "19:00",
            },
          ],
          currenciesAccepted: "CAD",
        }),
      },
    ],
  }),
  component: Index,
});
const featured = ["signature-cut", "balayage", "glow-facial"];
function Index() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <img
          src={hero}
          alt="Editorial hair portrait with a sculpted chignon"
          width={1536}
          height={1024}
          fetchPriority="high"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-right"
        />
        <div className="absolute inset-0 -z-10 bg-primary/65" />
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <p className="eyebrow text-primary-foreground!">Hair · Colour · Nails · Skin</p>
          <p className="mt-6 font-display text-2xl italic">Luxe Beauty Salon</p>
          <h1 className="mt-4 max-w-2xl text-4xl leading-[1.15] md:text-6xl">
            Unhurried hair, colour and care in <em>Old Strathcona.</em>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-primary-foreground/90">
            Thoughtful care. A warm welcome. A little time that’s entirely yours.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              className="min-h-12 bg-background px-8 text-foreground hover:bg-background/90"
            >
              <Link to="/book">Book now</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="min-h-12 border-primary-foreground/70 bg-transparent px-8 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link to="/services">The menu</Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Signature services</p>
            <h2 className="mt-4 text-4xl md:text-5xl">The menu, considered.</h2>
          </div>
          <Button asChild variant="link">
            <Link to="/services">
              View all services <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <ul className="mt-10 grid border-t border-champagne md:grid-cols-3">
          {SERVICES.filter((s) => featured.includes(s.id)).map((s, i) => (
            <li key={s.id} className="border-b border-border py-8 md:px-6 md:first:pl-0">
              <p className="font-display text-3xl text-gold-ink">0{i + 1}</p>
              <h3 className="mt-5 text-2xl">{s.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{s.description}</p>
              <p className="mt-5 text-sm">
                from {formatCad(s.priceCad)} CAD · {formatDuration(s.durationMin)}
              </p>
              <Button asChild variant="link" className="mt-3 px-0">
                <Link to="/book" search={{ service: s.id }}>
                  Book this <ArrowUpRight />
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-muted">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8">
          <div>
            <p className="eyebrow">A fresh perspective</p>
            <h2 className="mt-4 text-4xl leading-tight md:text-5xl">
              Soft colour.
              <br />
              <em>Beautiful dimension.</em>
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              Hand-painted colour with a thoughtful finish, shaped around the way you wear your
              hair.
            </p>
            <Button asChild variant="outline" className="mt-7">
              <Link to="/gallery">
                Explore the gallery <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div className="mx-auto w-full max-w-sm">
            <BeforeAfter before={before.url} after={after.url} title="Honey balayage" />
          </div>
        </div>
      </section>
      <Team />
      <Testimonials />
      <SocialGrid />
      <section className="bg-secondary px-5 py-16 text-center md:px-8">
        <p className="eyebrow">Make time for yourself</p>
        <h2 className="mt-4 text-4xl md:text-5xl">Book your visit.</h2>
        <p className="mt-5">New clients: 15% off your first visit.</p>
        <Button asChild className="mt-7 min-h-12 px-8">
          <Link to="/book">Book an appointment</Link>
        </Button>
      </section>
      <div className="border-y border-champagne px-5 py-5 text-center text-sm">
        Want a site like this?{" "}
        <a
          href="https://elitedigitalstudio.ca"
          target="_blank"
          rel="noreferrer"
          className="touch-link underline underline-offset-4"
        >
          elitedigitalstudio.ca <ArrowUpRight className="ml-1 size-4" />
        </a>
      </div>
    </>
  );
}
