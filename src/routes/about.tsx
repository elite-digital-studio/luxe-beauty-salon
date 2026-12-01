import { createFileRoute } from "@tanstack/react-router";
import interior from "@/assets/salon-interior.jpg";
import { PageIntro, seo } from "@/components/site/SiteHeader";
import { Team } from "@/components/site/Team";
export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Our story: Luxe Beauty Salon",
      "A warm Old Strathcona studio, thoughtful consultations and personal care. Meet the team behind Luxe Beauty Salon in Edmonton.",
      "/about",
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageIntro eyebrow="Our story" title="A little calm in Old Strathcona." />
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl md:text-5xl">
            Time for you.
            <br />
            <em>Care that listens.</em>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Luxe Beauty Salon brings together hair, colour, nails and skin care in Edmonton’s Old
            Strathcona. Our studio is warm and unhurried, with a personal approach to every visit.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Every appointment begins with a conversation. We listen to your routine, your ideas and
            what makes you feel most like yourself, then shape your service around you.
          </p>
        </div>
        <img
          src={interior}
          alt="Warm salon interior with velvet chairs and gold arched mirrors"
          width={1536}
          height={1024}
          loading="lazy"
          className="aspect-[4/3] w-full rounded-t-full object-cover"
        />
      </section>
      <Team />
    </>
  );
}
