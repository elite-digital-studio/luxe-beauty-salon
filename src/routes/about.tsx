import { createFileRoute } from "@tanstack/react-router";
import interior from "@/assets/salon-interior.jpg";
import { PageIntro, seo } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Our story — Velvet Glow Salon",
      "Discover the consultation-first philosophy behind Velvet Glow Salon in Calgary.",
    ),
  component: About,
});

function About() {
  return (
    <>
      <PageIntro eyebrow="About" title="Beautiful care. A personal point of view.">
        In the heart of Calgary’s Beltline, Velvet Glow brings together thoughtful artistry and a
        warm, welcoming studio.
      </PageIntro>
      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 lg:grid-cols-2">
        <img
          src={interior}
          alt="Concept salon interior in blush and champagne gold"
          loading="lazy"
          className="aspect-[4/5] w-full object-cover"
        />
        <div className="self-center">
          <h2 className="text-4xl md:text-5xl">Our philosophy</h2>
          <p className="mt-6 text-lg text-muted-foreground">
            A light-filled studio of blush velvet, ivory marble and soft gold — where every
            appointment begins with a conversation. We listen to your routine, your ideas and what
            makes you feel most like yourself.
          </p>
          <dl className="mt-12 grid gap-8 sm:grid-cols-3">
            {[
              ["Considered", "Unrushed, consultation-first appointments."],
              ["Conscious", "Mindful products and considered care."],
              ["Crafted", "Finishes tailored to each guest."],
            ].map(([t, d]) => (
              <div key={t}>
                <dt className="font-display text-2xl">{t}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{d}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 border-l-2 border-champagne pl-5 text-sm text-muted-foreground">
            Good beauty care should feel as wonderful as it looks. We make room for both.
          </p>
        </div>
      </section>
    </>
  );
}
