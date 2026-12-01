import { useState } from "react";
import { Link } from "@tanstack/react-router";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import hero from "@/assets/hero.jpg";
import interior from "@/assets/salon-interior.jpg";

const reviews = [
  {
    name: "Sarah M.",
    service: "Hand-Painted Balayage",
    stars: 5,
    text: "Amélie really listened to what I wanted. The colour is soft and natural, and the grow-out has been so easy.",
  },
  {
    name: "Priya K.",
    service: "Signature Cut & Style",
    stars: 5,
    text: "A lovely, unhurried appointment. Céleste helped me find a cut that works with my texture, not against it.",
  },
  {
    name: "Emma L.",
    service: "Gel Manicure",
    stars: 5,
    text: "Jun’s attention to detail is wonderful. Beautiful shaping and exactly the understated colour I had in mind.",
  },
  {
    name: "Alex T.",
    service: "Glow Facial",
    stars: 4,
    text: "Such a calming facial with Noor. My skin felt comfortable and hydrated afterwards. I’d happily come back.",
  },
  {
    name: "Chloe R.",
    service: "Bridal Hair Trial",
    stars: 5,
    text: "We tried a few ideas without feeling rushed. I left with a look that felt like me and a lot more confidence.",
  },
  {
    name: "Maya S.",
    service: "Champagne Gloss",
    stars: 5,
    text: "Just the refresh my colour needed. The finish was glossy, the advice was practical, and the studio felt welcoming.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-muted">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-8">
        <p className="eyebrow">Kind words</p>
        <h2 className="mt-4 text-4xl md:text-5xl">A little love from the chair.</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="flex flex-col border border-border bg-card p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="text-gold-ink" aria-label={`${r.stars} out of 5 stars`}>
                  {"★".repeat(r.stars)}
                  {"☆".repeat(5 - r.stars)}
                </span>
                <span className="text-xs text-muted-foreground">Sample review</span>
              </div>
              <blockquote className="mt-5 grow text-base leading-relaxed">“{r.text}”</blockquote>
              <figcaption className="mt-6">
                <p className="font-medium">{r.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{r.service}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
export function SocialGrid() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">The daily edit</p>
          <h2 className="mt-4 break-words text-2xl md:text-4xl">Follow along @luxebeautysalon</h2>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-3 gap-2 md:grid-cols-6">
        {[g1, g2, g4, g3, hero, interior].map((src, i) => (
          <Link to="/gallery" key={src} aria-label={`Open salon gallery image ${i + 1}`}>
            <img
              src={src}
              alt={
                [
                  "Honey balayage",
                  "Neutral manicure",
                  "Glossy bob",
                  "Pearl bridal style",
                  "Sculpted chignon",
                  "Blush salon studio",
                ][i]
              }
              loading="lazy"
              width={400}
              height={400}
              className="aspect-square w-full object-cover"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
export function BeforeAfter({
  before,
  after,
  title,
}: {
  before: string;
  after: string;
  title: string;
}) {
  const [position, setPosition] = useState(50);
  return (
    <figure>
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-full bg-muted focus-within:ring-2 focus-within:ring-ring">
        <img
          src={after}
          alt={`${title}, after`}
          loading="lazy"
          className="absolute h-full w-full object-cover"
        />
        <img
          src={before}
          alt={`${title}, before`}
          loading="lazy"
          className="absolute h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 w-px bg-background"
          style={{ left: `${position}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background text-foreground shadow-soft">
            ↔
          </span>
        </div>
        <span className="pointer-events-none absolute top-4 left-4 bg-background/90 px-3 py-1 text-xs">
          Before
        </span>
        <span className="pointer-events-none absolute top-4 right-4 bg-background/90 px-3 py-1 text-xs">
          After
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label={`${title} before and after reveal`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-4">
        <h3 className="text-2xl">{title}</h3>
      </figcaption>
    </figure>
  );
}
