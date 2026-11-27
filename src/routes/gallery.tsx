import { createFileRoute } from "@tanstack/react-router";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import hero from "@/assets/hero.jpg";
import interior from "@/assets/salon-interior.jpg";
import { PageIntro, seo } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/gallery")({
  staticData: { sitemap: true },
  head: () => seo("Gallery — Luxe Beauty Salon", "Editorial beauty imagery for the fictional Luxe Beauty Salon concept: colour, styling, nails and bridal."),
  component: Gallery,
});

const items = [
  { src: g1, alt: "Honey balayage waves against blush backdrop", tag: "Colour", tall: true },
  { src: hero, alt: "Sculpted chignon in a softly lit salon", tag: "Styling", tall: false },
  { src: g2, alt: "Nude almond gel manicure with gold jewelry", tag: "Nails", tall: true },
  { src: g4, alt: "Glossy dark bob with warm rim light", tag: "Cut", tall: true },
  { src: interior, alt: "Imagined salon interior with gold mirrors", tag: "Space", tall: false },
  { src: g3, alt: "Bridal updo with pearls and dewy makeup", tag: "Bridal", tall: true },
];

function Gallery() {
  return (
    <>
      <PageIntro eyebrow="Gallery" title="A study in softness.">Concept imagery created for this fictional salon.</PageIntro>
      <div className="mx-auto max-w-7xl columns-1 gap-5 px-5 py-20 sm:columns-2 md:px-8 lg:columns-3">
        {items.map((it) => (
          <figure key={it.alt} className="group mb-5 break-inside-avoid overflow-hidden">
            <img src={it.src} alt={it.alt} loading="lazy" className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${it.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`} />
            <figcaption className="mt-3 flex justify-between text-sm"><span>{it.alt}</span><span className="eyebrow">{it.tag}</span></figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
