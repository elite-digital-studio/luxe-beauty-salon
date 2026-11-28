import { createFileRoute } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/lib/salon-data";
import { PageIntro, seo } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/faq")({
  staticData: { sitemap: true },
  head: () => ({
    ...seo(
      "Appointments & policies — Velvet Glow Salon",
      "Answers to your questions about appointments, pricing, new-client offers and policies at Velvet Glow Salon.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: Faq,
});

function Faq() {
  return (
    <>
      <PageIntro eyebrow="FAQ" title="Questions, answered." />
      <div className="mx-auto max-w-3xl px-5 py-16 md:px-8">
        <Accordion type="single" collapsible>
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`q${i}`}>
              <AccordionTrigger className="py-6 text-left font-display text-2xl hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <section className="mt-16 border-t border-champagne pt-10">
          <h2 className="text-3xl">Policies</h2>
          <dl className="mt-6 space-y-6">
            {[
              [
                "Cancellation",
                "Please give at least 24 hours’ notice when cancelling or rescheduling.",
              ],
              [
                "Late arrivals",
                "Let us know if you’re running late. We may need to shorten or reschedule your service to respect the next guest’s appointment.",
              ],
              [
                "Deposits",
                "A deposit may be requested for extended colour and bridal appointments after consultation. No deposit or cancellation fee is collected on this portfolio website.",
              ],
            ].map(([title, text]) => (
              <div key={title}>
                <dt className="font-display text-2xl">{title}</dt>
                <dd className="mt-2 text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
