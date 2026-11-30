import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, Instagram, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { SALON, newsletterSchema } from "@/lib/salon-experience";

export const NAV = [
  { to: "/services", label: "Services" },
  { to: "/stylists", label: "Stylists" },
  { to: "/gallery", label: "Gallery" },
  { to: "/gift-cards", label: "Gift cards" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;
export function DemoRibbon() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div className="relative flex min-h-11 items-center justify-center bg-blush px-12 py-2 text-center text-sm">
      <span>
        New clients: <strong>15% off your first visit</strong>
      </span>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-1 min-h-11 min-w-11"
        aria-label="Dismiss new-client offer"
        onClick={() => setVisible(false)}
      >
        <X />
      </Button>
    </div>
  );
}
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
        <Link
          to="/"
          className="flex min-h-11 min-w-0 flex-col justify-center"
          aria-label="Velvet Glow Salon, home"
        >
          <span className="font-display text-2xl leading-none md:text-3xl">Velvet Glow</span>
          <span className="mt-1 text-[0.6rem] tracking-[0.32em] text-gold-ink uppercase">
            Salon · Calgary
          </span>
        </Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-5 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  className="touch-link text-foreground/80 hover:text-foreground data-[status=active]:underline data-[status=active]:decoration-champagne data-[status=active]:underline-offset-8"
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <Button asChild className="hidden min-h-11 rounded-full px-6 sm:inline-flex">
            <Link to="/book">Book now</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="min-h-11 min-w-11 border border-border xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="max-h-[70dvh] overflow-auto border-t border-border bg-background xl:hidden"
        >
          <ul className="px-5 py-3">
            {[...NAV, { to: "/book", label: "Book an appointment" } as const].map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border/60 py-3 font-display text-2xl"
                >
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
export function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex gap-3 border-t border-border bg-background/95 px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      <Button asChild className="min-h-12 flex-1 rounded-full">
        <Link to="/book">Book now</Link>
      </Button>
      <Button asChild variant="outline" className="min-h-12 rounded-full">
        <a href={SALON.phoneHref}>
          <Phone />
          Call
        </a>
      </Button>
    </div>
  );
}
export function SiteFooter() {
  const [email, setEmail] = useState("");
  return (
    <footer className="mt-16 bg-primary pb-24 text-primary-foreground md:pb-0">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div>
          <p className="font-display text-3xl">Velvet Glow</p>
          <p className="mt-1 text-xs tracking-[0.25em] text-champagne uppercase">Salon · Calgary</p>
          <p className="mt-6 text-sm text-primary-foreground/75">
            Hair, colour and considered care in the heart of the Beltline.
          </p>
          <div className="mt-5 flex gap-2">
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="min-h-11 min-w-11"
              aria-label="Velvet Glow on Instagram"
            >
              <a href={SALON.instagram} target="_blank" rel="noreferrer">
                <Instagram />
              </a>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="icon"
              className="min-h-11 min-w-11"
              aria-label="Call Velvet Glow"
            >
              <a href={SALON.phoneHref}>
                <Phone />
              </a>
            </Button>
          </div>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow text-champagne!">Explore</p>
          <ul className="mt-3 grid grid-cols-2 text-sm">
            {[...NAV, { to: "/book", label: "Book now" } as const].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="touch-link hover:text-champagne">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/receptionist" className="touch-link mt-3 text-sm text-champagne">
            MissZero receptionist concept
          </Link>
        </nav>
        <div className="text-sm">
          <p className="eyebrow text-champagne!">Visit us</p>
          <p className="mt-5 text-primary-foreground/75">{SALON.address}</p>
          <a href={SALON.phoneHref} className="touch-link">
            {SALON.phone}
          </a>
          <p className="mt-3 text-primary-foreground/75">
            Tuesday to Saturday: 10:00 to 19:00
            <br />
            Sunday & Monday: Closed
          </p>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const result = newsletterSchema.safeParse(email);
            if (!result.success) {
              toast.error(result.error.issues[0]?.message ?? "Please check your email.");
              return;
            }
            setEmail("");
            toast.success("You’re on the list. Demo signup only. Nothing was sent or saved.");
          }}
        >
          <label htmlFor="newsletter" className="eyebrow text-champagne!">
            The Velvet edit
          </label>
          <p className="mt-5 text-sm text-primary-foreground/75">
            Fresh inspiration and a little salon news.
          </p>
          <div className="mt-4 flex border-b border-primary-foreground/40">
            <input
              id="newsletter"
              type="email"
              required
              maxLength={255}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="min-h-12 min-w-0 flex-1 bg-transparent text-sm placeholder:text-primary-foreground/60"
            />
            <Button
              type="submit"
              variant="ghost"
              size="icon"
              aria-label="Subscribe to newsletter"
              className="min-h-12 min-w-12"
            >
              <ArrowRight />
            </Button>
          </div>
        </form>
      </div>
      <div className="border-t border-primary-foreground/15 px-5 py-6 text-center text-xs text-primary-foreground/70">
        Velvet Glow is a fictional portfolio demo. Bookings, reviews and details are samples.
        Demo bookings stay in your browser. No payments are taken and no personal data is collected.
      </div>
    </footer>
  );
}
export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-blush-wash">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-12 md:px-8 md:pt-24 md:pb-16">
        <p className="eyebrow animate-rise">{eyebrow}</p>
        <h1 className="mt-5 max-w-3xl animate-rise text-5xl leading-[1.05] md:text-7xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-muted-foreground">{children}</div>}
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
