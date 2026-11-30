import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SERVICES, formatCad, formatDuration, type ServiceCategory } from "@/lib/salon-data";
import { LEVELS, priceForLevel } from "@/lib/salon-experience";
import { Button } from "@/components/ui/button";
import { PageIntro, seo } from "@/components/site/SiteHeader";
export const Route = createFileRoute("/services")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Services & pricing: Velvet Glow Salon",
      "Explore hair, colour, nails, skin and bridal services in Calgary, with CAD pricing by stylist level and appointment durations.",
    ),
  component: Services,
});
const CATS: ServiceCategory[] = ["Hair", "Colour", "Nails", "Skin & Brows", "Bridal"];
const categoryId = (c: ServiceCategory) => `cat-${c.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
function Services() {
  const [category, setCategory] = useState<ServiceCategory | "All">("All");
  return (
    <>
      <PageIntro eyebrow="The menu" title="Your next beauty ritual.">
        Considered services, tailored to you. Prices are in CAD, before tax. Colour pricing is confirmed
        during your consultation.
      </PageIntro>
      <div className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <div role="group" aria-label="Filter services" className="mb-12 flex flex-wrap gap-2">
          {(["All", ...CATS] as const).map((c) => (
            <Button
              key={c}
              variant={category === c ? "default" : "outline"}
              className="min-h-11 rounded-full px-5"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </Button>
          ))}
        </div>
        {CATS.filter((c) => category === "All" || c === category).map((c) => (
          <section key={c} aria-labelledby={categoryId(c)} className="mb-16">
            <h2 id={categoryId(c)} className="border-b border-champagne pb-4 text-4xl">
              {c}
            </h2>
            <ul>
              {SERVICES.filter((s) => s.category === c).map((s) => {
                const tiered = ["Hair", "Colour", "Bridal"].includes(s.category);
                return (
                  <li
                    key={s.id}
                    className="grid gap-6 border-b border-border py-8 md:grid-cols-[minmax(0,1fr)_auto]"
                  >
                    <div>
                      <h3 className="text-2xl">{s.name}</h3>
                      <p className="mt-2 text-muted-foreground">{s.description}</p>
                      <p className="mt-3 text-sm text-gold-ink">
                        {formatDuration(s.durationMin)} · consultation included
                      </p>
                    </div>
                    <div className="md:text-right">
                      <p className="font-display text-2xl">
                        {tiered ? "from " : ""}
                        {formatCad(s.priceCad)}
                      </p>
                      {tiered && (
                        <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                          {LEVELS.map((l) => (
                            <span key={l}>
                              {l}
                              <span className="mt-1 block text-foreground">
                                {formatCad(priceForLevel(s.priceCad, l))}
                              </span>
                            </span>
                          ))}
                        </div>
                      )}
                      <Button asChild variant="outline" className="mt-4 min-h-11 rounded-full">
                        <Link
                          to="/book"
                          search={{ service: s.id }}
                          aria-label={`Book this: ${s.name}`}
                        >
                          Book this
                        </Link>
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
