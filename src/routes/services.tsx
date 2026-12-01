import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SERVICES, formatCad, formatDuration, type ServiceCategory } from "@/lib/salon-data";
import { Button } from "@/components/ui/button";
import { PageIntro, seo } from "@/components/site/SiteHeader";
export const Route = createFileRoute("/services")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Services & pricing: Luxe Beauty Salon",
      "Explore hair, colour, nails and skin care at Luxe Beauty Salon in Old Strathcona, Edmonton, with CAD pricing and appointment durations.",
      "/services",
    ),
  component: Services,
});
const categories: { label: string; category: ServiceCategory }[] = [
  { label: "Hair", category: "Hair" },
  { label: "Colour", category: "Colour" },
  { label: "Nails", category: "Nails" },
  { label: "Skin", category: "Skin & Brows" },
];
function Services() {
  const [category, setCategory] = useState<ServiceCategory>("Hair");
  return (
    <>
      <PageIntro eyebrow="The menu" title="Your next beauty ritual.">
        Considered care, tailored to you. All prices are from rates in CAD, before tax. Your final
        rate is shown when you choose your stylist.
      </PageIntro>
      <section className="mx-auto max-w-6xl px-5 py-12 md:px-8">
        <div
          role="tablist"
          aria-label="Service categories"
          className="flex gap-2 overflow-x-auto border-b border-champagne pb-5"
        >
          {categories.map((c) => (
            <Button
              key={c.label}
              type="button"
              role="tab"
              id={`tab-${c.label}`}
              aria-selected={category === c.category}
              aria-controls="service-menu"
              tabIndex={category === c.category ? 0 : -1}
              variant={category === c.category ? "default" : "outline"}
              className="min-h-12 shrink-0 px-7"
              onClick={() => setCategory(c.category)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const index = categories.findIndex((x) => x.category === category);
                const next =
                  categories[
                    (index + (e.key === "ArrowRight" ? 1 : categories.length - 1)) %
                      categories.length
                  ];
                if (next) {
                  setCategory(next.category);
                  document.getElementById(`tab-${next.label}`)?.focus();
                }
              }}
            >
              {c.label}
            </Button>
          ))}
        </div>
        <div
          role="tabpanel"
          id="service-menu"
          aria-labelledby={`tab-${categories.find((c) => c.category === category)?.label}`}
        >
          <ul>
            {SERVICES.filter((s) => s.category === category).map((s) => (
              <li
                key={s.id}
                className="grid items-center gap-5 border-b border-border py-8 md:grid-cols-[minmax(0,1fr)_auto]"
              >
                <div>
                  <h2 className="text-2xl">{s.name}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
                  <p className="mt-4 text-sm">
                    from {formatCad(s.priceCad)} CAD before tax · {formatDuration(s.durationMin)}
                  </p>
                </div>
                <Button asChild variant="outline" className="min-h-12 justify-self-start px-6">
                  <Link to="/book" search={{ service: s.id }}>
                    Book this
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
