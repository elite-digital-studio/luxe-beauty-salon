import { createFileRoute } from "@tanstack/react-router";
import interior from "@/assets/salon-interior.jpg";
import { PageIntro, seo } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => seo("About — Luxe Beauty Salon (fictional concept)", "The story and values behind the fictional Luxe Beauty Salon concept website."),
  component: About,
});

function About() {
  return (
    <>
      <PageIntro eyebrow="About" title="An imagined salon with a clear point of view.">
        Luxe Beauty Salon is a fictional brand, created to demonstrate premium web design for real salons.
      </PageIntro>
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 lg:grid-cols-2">
        <img src={interior} alt="Concept salon interior in blush and champagne gold" loading="lazy" className="aspect-[4/5] w-full object-cover" />
        <div className="self-center">
          <h2 className="text-4xl md:text-5xl">The concept</h2>
          <p className="mt-6 text-lg text-muted-foreground">Imagine a light-filled studio of blush velvet, ivory marble and soft gold — where every appointment begins with a real conversation. That’s the story this demo tells.</p>
          <dl className="mt-12 grid gap-8 sm:grid-cols-3">
            {[["Considered", "Unrushed, consultation-first appointments."], ["Conscious", "A sample commitment to low-waste care."], ["Crafted", "Finishes tailored to each guest."]].map(([t, d]) => (
              <div key={t}><dt className="font-display text-2xl">{t}</dt><dd className="mt-2 text-sm text-muted-foreground">{d}</dd></div>
            ))}
          </dl>
          <p className="mt-12 border-l-2 border-champagne pl-5 text-sm text-muted-foreground">Portfolio note: names, team, prices and imagery are fictional placeholders, ready to be replaced with a real salon’s content.</p>
        </div>
      </section>
    </>
  );
}
