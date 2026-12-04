import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SERVICES, formatCad, formatDuration, type ServiceCategory } from "@/lib/salon-data";
import { Button } from "@/components/ui/button";
import { seo } from "@/components/site/SiteHeader";
import { cn } from "@/lib/utils";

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

const categories: { label: string; category: ServiceCategory; intro: string }[] = [
  {
    label: "Cuts & Styling",
    category: "Hair",
    intro: "Precision cuts and finishes, tailored to your hair type and routine.",
  },
  {
    label: "Colour & Highlights",
    category: "Colour",
    intro: "Considered colour, from soft dimension to tone refreshes between visits.",
  },
  {
    label: "Nail Care",
    category: "Nails",
    intro: "Careful shaping, nourishing care and long-wearing polish for hands and feet.",
  },
  {
    label: "Skin & Facials",
    category: "Skin & Brows",
    intro: "Gentle treatments for clear, comfortable skin and well-defined brows.",
  },
  {
    label: "Bridal & Occasions",
    category: "Bridal",
    intro: "Hair for weddings, events and the moments you'll want photographed.",
  },
];

const details: Record<string, { blurb: string; included: string[]; bestFor: string }> = {
  "signature-cut": {
    blurb:
      "A cut planned around your hair type, your face shape and how much time you want to spend styling in the morning. You leave with a shape that is easy to recreate at home and grows out well.",
    included: ["Consultation", "Wash and scalp massage", "Precision cut", "Blow-dry finish"],
    bestFor: "Anyone wanting a fresh shape or a change in length.",
  },
  blowout: {
    blurb:
      "Hair is washed, dried and styled smooth or with soft movement. The finish looks polished and holds its shape through the day.",
    included: ["Wash and condition", "Heat protection", "Smooth or textured blow-dry"],
    bestFor: "Events, photos or a polished week ahead.",
  },
  "silk-treatment": {
    blurb:
      "A bond-building treatment for hair that feels dry or looks dull after colour and heat styling. Hair comes back softer, smoother and easier to comb.",
    included: ["Hair assessment", "Bond-building treatment", "Scalp massage", "Gloss and finish"],
    bestFor: "Dry, coloured or heat-styled hair that needs strength.",
  },
  balayage: {
    blurb:
      "Lightener is painted by hand to soften the line between your roots and the ends. You get a gradual brightness that grows out without a harsh regrowth line.",
    included: [
      "Colour consultation",
      "Hand-painted lightening",
      "Toner",
      "Blow-dry finish (cut not included)",
    ],
    bestFor: "Soft, low-maintenance brightness that grows out gently.",
  },
  gloss: {
    blurb:
      "A demi-permanent tone that settles faded or brassy colour and adds shine. Your colour looks refreshed and stays close to the shade you already have.",
    included: ["Tone check", "Demi-permanent gloss", "Blow-dry finish"],
    bestFor: "Refreshing faded or brassy colour between appointments.",
  },
  "root-colour": {
    blurb:
      "Colour is applied to the new growth at your roots and blended into the lengths. Regrowth and greys are covered, and the result matches the rest of your hair.",
    included: ["Shade consultation", "Root application", "Wash and condition", "Blow-dry finish"],
    bestFor: "Covering greys or regrowth on a regular schedule.",
  },
  "gel-manicure": {
    blurb:
      "Nails are shaped, the cuticles are tidied and gel polish is cured under a lamp. The colour dries hard and stays chip-free for up to two weeks.",
    included: ["Cuticle care", "Nail shaping", "Gel polish", "Hand cream finish"],
    bestFor: "Chip-resistant colour that lasts up to two weeks.",
  },
  "spa-pedicure": {
    blurb:
      "Feet are soaked, exfoliated and massaged before the nails are shaped and polished. Your feet feel soft and the polish is chosen with you.",
    included: ["Warm foot soak", "Exfoliation", "Foot and calf massage", "Polish of your choice"],
    bestFor: "Tired feet and anyone wanting a relaxing hour.",
  },
  "glow-facial": {
    blurb:
      "A facial that cleanses, gently exfoliates and hydrates skin that looks tired or feels tight. You leave with smoother, more comfortable skin that looks brighter.",
    included: ["Skin consultation", "Double cleanse", "Enzyme peel", "Massage and hydrating mask"],
    bestFor: "Dull or dehydrated skin needing a refresh.",
  },
  "brow-lamination": {
    blurb:
      "Brow hairs are set in a fuller, brushed-up position and then tinted to suit your hair. The shape stays defined and looks filled in for several weeks.",
    included: ["Brow mapping", "Lamination", "Tint", "Tidy and shape"],
    bestFor: "Sparse or unruly brows you want fuller and set.",
  },
  "bridal-trial": {
    blurb:
      "A practice run of your wedding hairstyle before the day itself. You see the look, adjust it, and leave knowing what will happen on the morning.",
    included: [
      "Style consultation",
      "One or two sample looks",
      "Adjustments until you are happy",
      "Notes for the wedding morning",
    ],
    bestFor: "Brides who want to see and approve the look before the day.",
  },
  "event-updo": {
    blurb:
      "Hair is styled into a pinned or braided look for a wedding, gala or photographed event. The finish holds its shape from the ceremony to the end of the evening.",
    included: [
      "Style consultation",
      "Pinned or braided finish",
      "Setting spray for hold",
      "Simple touch-up instructions",
    ],
    bestFor: "Weddings, galas and other events where you want your hair to stay in place.",
  },
};

function Services() {
  const [category, setCategory] = useState<ServiceCategory>("Hair");
  const active = categories.find((c) => c.category === category) ?? categories[0]!;
  const tabId = (c: { category: ServiceCategory }) =>
    `tab-${c.category.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <>
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-6xl px-5 pt-14 pb-10 md:px-8 md:pt-20 md:pb-12">
          <p className="eyebrow">Services &amp; Pricing</p>
          <h1 className="mt-4 text-4xl leading-tight md:text-6xl">The full menu</h1>
          <p className="mt-5 max-w-2xl text-lg text-foreground/80">
            Every visit begins with a consultation. Your final rate is confirmed when you choose
            your stylist.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-10 md:px-8">
        <div
          role="tablist"
          aria-label="Service categories"
          className="-mx-5 flex snap-x gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0"
        >
          {categories.map((c) => {
            const selected = c.category === category;
            return (
              <button
                key={c.category}
                type="button"
                role="tab"
                id={tabId(c)}
                aria-selected={selected}
                aria-controls="service-menu"
                tabIndex={selected ? 0 : -1}
                className={cn(
                  "min-h-12 w-48 shrink-0 snap-start rounded-full border px-5 text-sm font-medium",
                  selected
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-card text-foreground hover:border-gold-ink",
                )}
                onClick={() => setCategory(c.category)}
                onKeyDown={(e) => {
                  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                  e.preventDefault();
                  const i = categories.findIndex((x) => x.category === category);
                  const next =
                    categories[
                      (i + (e.key === "ArrowRight" ? 1 : categories.length - 1)) % categories.length
                    ];
                  if (next) {
                    setCategory(next.category);
                    document.getElementById(tabId(next))?.focus();
                  }
                }}
              >
                {c.label}
              </button>
            );
          })}
        </div>
        <div role="tabpanel" id="service-menu" aria-labelledby={tabId(active)} className="mt-8">
          <div className="flex flex-col gap-1 border-b border-champagne pb-6 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="text-lg text-foreground">{active.intro}</p>
            <p className="text-sm text-foreground/75">Prices in CAD, before tax</p>
          </div>
          <ul>
            {SERVICES.filter((s) => s.category === category).map((s) => {
              const d = details[s.id];
              return (
                <li key={s.id} className="border-b border-border py-8">
                  <h2 className="text-2xl md:text-3xl">{s.name}</h2>
                  <p className="mt-3 max-w-2xl text-foreground/85">{d?.blurb ?? s.description}</p>
                  {d && (
                    <div className="mt-5 grid gap-5 md:grid-cols-2">
                      <div>
                        <h3 className="eyebrow">What's included</h3>
                        <ul className="mt-2 space-y-1 text-sm text-foreground/85">
                          {d.included.map((item) => (
                            <li key={item} className="flex gap-2">
                              <span aria-hidden="true" className="text-gold-ink">
                                ·
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="eyebrow">Best for</h3>
                        <p className="mt-2 text-sm text-foreground/85">{d.bestFor}</p>
                      </div>
                    </div>
                  )}
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <p className="font-medium text-foreground">
                      {formatDuration(s.durationMin)} · from {formatCad(s.priceCad)} CAD
                    </p>
                    <Button asChild size="sm" variant="outline" className="min-h-11 px-5">
                      <Link to="/book" search={{ service: s.id }}>
                        Book this service
                      </Link>
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
