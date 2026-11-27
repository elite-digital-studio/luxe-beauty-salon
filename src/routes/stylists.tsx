import { createFileRoute, Link } from "@tanstack/react-router";
import { STYLISTS } from "@/lib/salon-data";
import { PageIntro, seo } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/stylists")({
  staticData: { sitemap: true },
  head: () => seo("Stylists (fictional) — Luxe Beauty Salon", "Meet the fictional team of the Luxe Beauty Salon concept website."),
  component: Stylists,
});

function Stylists() {
  return (
    <>
      <PageIntro eyebrow="The team" title="Fictional artists, real craft.">
        Every stylist below is an invented character created for this portfolio demo — not a real person.
      </PageIntro>
      <ul className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        {STYLISTS.map((s) => (
          <li key={s.id} className="flex flex-col border border-border bg-card p-8">
            <div className="flex aspect-square w-full items-center justify-center rounded-t-full bg-blush-wash" aria-hidden>
              <span className="font-display text-6xl text-blush-deep italic">{s.initials}</span>
            </div>
            <span className="mt-6 self-start rounded-full border border-champagne px-3 py-1 text-[0.65rem] tracking-[0.2em] text-gold-ink uppercase">Fictional profile</span>
            <h2 className="mt-4 text-3xl">{s.name}</h2>
            <p className="text-sm tracking-[0.15em] text-muted-foreground uppercase">{s.title}</p>
            <p className="mt-4 grow text-muted-foreground">{s.bio}</p>
            <p className="mt-4 text-sm">{s.specialties.join(" · ")}</p>
            <Link to="/book" search={{ stylist: s.id }} className="touch-link mt-6 text-xs tracking-[0.18em] uppercase underline decoration-champagne underline-offset-8" aria-label={`Demo book with ${s.name}`}>Demo book with {s.name.split(" ")[0]}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
