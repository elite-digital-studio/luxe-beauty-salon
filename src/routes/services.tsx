import { createFileRoute, Link } from "@tanstack/react-router";
import { SERVICES, formatCad, formatDuration, type ServiceCategory } from "@/lib/salon-data";
import { PageIntro, seo } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/services")({
  staticData: { sitemap: true },
  head: () => seo("Services & sample pricing (CAD) — Luxe Beauty Salon", "Sample menu of hair, colour, nail, skin and bridal services with CAD pricing and durations for a fictional salon concept."),
  component: Services,
});

const CATS: ServiceCategory[] = ["Hair", "Colour", "Nails", "Skin & Brows", "Bridal"];
const categoryId = (category: ServiceCategory) => `cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

function Services() {
  return (
    <>
      <PageIntro eyebrow="The menu" title="Services & sample pricing">
        Prices are illustrative samples in Canadian dollars. Durations are approximate.
      </PageIntro>
      <div className="mx-auto max-w-5xl px-5 py-20 md:px-8">
        {CATS.map((c) => (
          <section key={c} aria-labelledby={categoryId(c)} className="mb-20">
            <h2 id={categoryId(c)} className="border-b border-champagne/60 pb-4 text-4xl">{c}</h2>
            <ul>
              {SERVICES.filter((s) => s.category === c).map((s) => (
                <li key={s.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-6 border-b border-border py-7">
                  <div className="min-w-0">
                    <h3 className="text-2xl">{s.name}</h3>
                    <p className="mt-1 text-muted-foreground">{s.description}</p>
                    <p className="mt-2 text-xs tracking-[0.18em] text-gold-ink uppercase">{formatDuration(s.durationMin)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl">{formatCad(s.priceCad)}</p>
                    <Link to="/book" search={{ service: s.id }} className="touch-link mt-2 text-xs tracking-[0.15em] uppercase underline underline-offset-4" aria-label={`Demo book ${s.name}`}>Demo book</Link>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
