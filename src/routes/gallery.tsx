import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import hero from "@/assets/hero.jpg";
import { BeforeAfter } from "@/components/site/Experience";
import { Button } from "@/components/ui/button";
import b1 from "@/assets/balayage-before.webp.asset.json";
import a1 from "@/assets/balayage-after.webp.asset.json";
import b2 from "@/assets/gloss-before.webp.asset.json";
import a2 from "@/assets/gloss-after.webp.asset.json";
import { PageIntro, seo } from "@/components/site/SiteHeader";
export const Route = createFileRoute("/gallery")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Gallery: Luxe Beauty Salon",
      "Explore hair, colour, nails and bridal looks, with balayage and gloss before-and-after comparisons at Luxe Beauty Salon.",
      "/gallery",
    ),
  component: Gallery,
});
const categories = ["All", "Hair", "Colour", "Nails", "Bridal"] as const;
const items = [
  { src: g1, alt: "Honey balayage waves", tag: "Colour" },
  { src: hero, alt: "Sculpted chignon", tag: "Hair" },
  { src: g2, alt: "Nude almond gel manicure", tag: "Nails" },
  { src: g4, alt: "Glossy dark bob", tag: "Hair" },
  { src: g3, alt: "Bridal updo with pearls", tag: "Bridal" },
];
function Gallery() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  return (
    <>
      <PageIntro eyebrow="The gallery" title="Colour, shape and a fresh perspective.">
        A closer look at the details.
      </PageIntro>
      <section className="mx-auto max-w-7xl px-5 py-12 md:px-8">
        <div role="group" aria-label="Filter gallery" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Button
              key={c}
              aria-pressed={category === c}
              variant={category === c ? "default" : "outline"}
              onClick={() => setCategory(c)}
              className="min-h-12 px-6"
            >
              {c}
            </Button>
          ))}
        </div>
        {(category === "All" || category === "Colour") && (
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <BeforeAfter before={b1.url} after={a1.url} title="Honey balayage" />
            <BeforeAfter before={b2.url} after={a2.url} title="Chocolate gloss" />
          </div>
        )}
        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {items
            .filter((it) => category === "All" || it.tag === category)
            .map((it) => (
              <figure key={it.alt}>
                <img
                  src={it.src}
                  alt={it.alt}
                  loading="lazy"
                  width={1024}
                  height={1536}
                  className="aspect-[3/4] w-full rounded-t-full object-cover"
                />
                <figcaption className="mt-4">
                  <p className="font-display text-2xl">{it.alt}</p>
                  <p className="mt-1 text-sm text-gold-ink">{it.tag}</p>
                </figcaption>
              </figure>
            ))}
        </div>
      </section>
    </>
  );
}
