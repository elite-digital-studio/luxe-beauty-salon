import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, seo } from "@/components/site/SiteHeader";
import { Team } from "@/components/site/Team";
export const Route = createFileRoute("/stylists")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Meet the team: Luxe Beauty Salon",
      "Meet Amélie, Céleste, Jun and Noor, the colour, hair, nail and skin specialists at Luxe Beauty Salon in Edmonton.",
      "/stylists",
    ),
  component: Stylists,
});
function Stylists() {
  return (
    <>
      <PageIntro eyebrow="Our artists" title="Thoughtful care. Familiar faces.">
        A team with an eye for detail and time to listen.
      </PageIntro>
      <Team />
    </>
  );
}
