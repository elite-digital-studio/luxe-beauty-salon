import { createFileRoute, Link } from "@tanstack/react-router";
import { STYLISTS } from "@/lib/salon-data";
import { Button } from "@/components/ui/button";
import { PageIntro, seo } from "@/components/site/SiteHeader";
import amelie from "@/assets/amelie.webp.asset.json";
import noor from "@/assets/noor.webp.asset.json";
import celeste from "@/assets/celeste.webp.asset.json";
import jun from "@/assets/jun.webp.asset.json";
const portraits: Record<string, string> = {
  amelie: amelie.url,
  noor: noor.url,
  celeste: celeste.url,
  jun: jun.url,
};
export const Route = createFileRoute("/stylists")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Meet our team — Velvet Glow Salon",
      "Meet the artists behind Velvet Glow Salon’s hair, colour, nails and skin care. Find your stylist and reserve an appointment.",
    ),
  component: Stylists,
});
function Stylists() {
  return (
    <>
      <PageIntro eyebrow="The team" title="Good hands. Great company.">
        Artists with an eye for detail and a talent for making you feel at home.
      </PageIntro>
      <ul className="mx-auto grid max-w-7xl gap-6 px-5 py-16 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        {STYLISTS.map((s) => (
          <li key={s.id} className="flex min-w-0 flex-col">
            <img
              src={portraits[s.id]}
              alt={s.name}
              width={627}
              height={627}
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
            <h2 className="mt-6 text-3xl">{s.name}</h2>
            <p className="mt-1 text-xs uppercase text-gold-ink">{s.title}</p>
            <p className="mt-4 grow text-muted-foreground">{s.bio}</p>
            <ul
              className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gold-ink"
              aria-label={`${s.name}'s specialties`}
            >
              {s.specialties.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <Button asChild variant="outline" className="mt-6 min-h-12 rounded-full">
              <Link to="/book" search={{ stylist: s.id }}>
                Book with {s.name.split(" ")[0]}
              </Link>
            </Button>
          </li>
        ))}
      </ul>
    </>
  );
}
