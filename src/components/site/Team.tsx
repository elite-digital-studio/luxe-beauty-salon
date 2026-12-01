import { Link } from "@tanstack/react-router";
import { STYLISTS } from "@/lib/salon-data";
import { Button } from "@/components/ui/button";
import amelie from "@/assets/amelie.webp.asset.json";
import celeste from "@/assets/celeste.webp.asset.json";
import jun from "@/assets/jun.webp.asset.json";
import noor from "@/assets/noor.webp.asset.json";
const portraits: Record<string, string> = {
  amelie: amelie.url,
  celeste: celeste.url,
  jun: jun.url,
  noor: noor.url,
};
export function Team() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
      <p className="eyebrow">The team</p>
      <h2 className="mt-4 text-4xl md:text-5xl">A personal touch, in good hands.</h2>
      <ul className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {STYLISTS.map((s) => (
          <li key={s.id} className="flex min-w-0 flex-col">
            <img
              src={portraits[s.id]}
              alt={s.name}
              width={627}
              height={627}
              loading="lazy"
              className="aspect-[4/5] w-full rounded-t-full object-cover"
            />
            <h3 className="mt-5 text-3xl">{s.name}</h3>
            <p className="mt-2 text-sm text-gold-ink">{s.title}</p>
            <p className="mt-3 grow text-sm text-muted-foreground">{s.bio}</p>
            <Button asChild variant="outline" className="mt-5 min-h-12">
              <Link to="/book" search={{ stylist: s.id }}>
                Book with {s.name}
              </Link>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
