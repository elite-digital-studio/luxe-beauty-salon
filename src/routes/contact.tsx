import { createFileRoute, Link } from "@tanstack/react-router";
import { PageIntro, seo } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => seo("Contact — Luxe Beauty Salon (fictional)", "Contact page layout for the fictional Luxe Beauty Salon concept. Details shown are placeholders."),
  component: Contact,
});

function Contact() {
  const rows = [
    ["Visit", "[Salon street address]", "Placeholder — this salon does not exist."],
    ["Call", "[Salon phone number]", "Placeholder — no real number is listed."],
    ["Write", "[Salon email address]", "Placeholder — no real inbox."],
  ];
  return (
    <>
      <PageIntro eyebrow="Contact" title="Say hello — in theory.">
        This is how a real salon’s contact page could look. Every detail below is an intentional placeholder.
      </PageIntro>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1.2fr_1fr]">
        <ul className="divide-y divide-border border-y border-border">
          {rows.map(([k, v, n]) => (
            <li key={k} className="grid gap-2 py-8 sm:grid-cols-[8rem_1fr]">
              <p className="eyebrow pt-2">{k}</p>
              <div><p className="font-display text-3xl">{v}</p><p className="mt-1 text-sm text-muted-foreground">{n}</p></div>
            </li>
          ))}
        </ul>
        <div className="bg-blush-wash p-10">
          <h2 className="text-3xl">Sample hours</h2>
          <dl className="mt-6 space-y-3 text-sm">
            {[["Tuesday – Friday", "10:00 – 19:00"], ["Saturday", "10:00 – 19:00"], ["Sunday – Monday", "Closed"]].map(([d, h]) => (
              <div key={d} className="flex justify-between border-b border-border pb-3"><dt>{d}</dt><dd>{h}</dd></div>
            ))}
          </dl>
          <p className="mt-8 text-sm text-muted-foreground">There’s no contact form, so no personal information is collected.</p>
          <Link to="/book" className="mt-8 inline-block rounded-full bg-primary px-7 py-3.5 text-xs tracking-[0.22em] text-primary-foreground uppercase">Try demo booking</Link>
        </div>
      </section>
    </>
  );
}
