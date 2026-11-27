import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const NAV = [
  { to: "/services", label: "Services" },
  { to: "/stylists", label: "Stylists" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function DemoRibbon() {
  return (
    <div className="bg-primary px-4 py-2 text-center text-[0.7rem] tracking-[0.18em] text-primary-foreground uppercase">
      Fictional concept website · Portfolio demo · No real bookings
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Link to="/" className="group flex min-h-11 min-w-0 flex-col justify-center" aria-label="Luxe Beauty Salon, home">
          <span className="block font-display text-2xl leading-none tracking-wide md:text-[1.7rem]">Luxe</span>
          <span className="block text-[0.6rem] tracking-[0.42em] text-gold-ink uppercase">Beauty Salon</span>
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="touch-link relative py-2 text-foreground/80 transition-colors hover:text-foreground data-[status=active]:text-foreground data-[status=active]:after:absolute data-[status=active]:after:inset-x-0 data-[status=active]:after:-bottom-0.5 data-[status=active]:after:h-px data-[status=active]:after:bg-champagne">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <Link to="/book" className="hidden min-h-11 items-center rounded-full bg-primary px-6 py-2.5 text-xs tracking-[0.2em] text-primary-foreground uppercase transition-opacity hover:opacity-90 sm:inline-flex">
            Book a demo
          </Link>
          <Button
            variant="ghost"
            size="icon"
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-5 py-4">
            {[...NAV, { to: "/book", label: "Book a demo" } as const].map((n) => (
              <li key={n.to}>
                <Link to={n.to} onClick={() => setOpen(false)} className="block border-b border-border/60 py-4 font-display text-2xl data-[status=active]:text-gold-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3 md:px-8">
        <div>
          <p className="font-display text-3xl">Luxe</p>
          <p className="mt-1 text-[0.6rem] tracking-[0.42em] text-champagne uppercase">Beauty Salon</p>
          <p className="mt-6 max-w-xs text-sm text-primary-foreground/70">
            A fictional concept website designed as a portfolio piece for premium salons. Not a real business.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-3 text-sm text-primary-foreground/80">
            {[...NAV, { to: "/book", label: "Book a demo" } as const].map((n) => (
              <li key={n.to}><Link to={n.to} className="touch-link hover:text-champagne">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="text-sm text-primary-foreground/70">
          <p className="eyebrow text-champagne!">Demo notice</p>
          <p className="mt-3">All stylists, prices, and imagery are samples. Demo bookings stay in your browser only — no payments, no personal data.</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 px-5 py-6 text-center text-xs text-primary-foreground/50">
        Luxe Beauty Salon · Fictional concept · Portfolio demonstration
      </div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="bg-blush-wash">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-16 md:px-8 md:pt-28 md:pb-20">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl animate-rise text-5xl leading-[1.02] md:text-7xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl animate-rise text-lg text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}

export const seo = (title: string, description: string) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
