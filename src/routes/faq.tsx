import { createFileRoute } from "@tanstack/react-router";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS } from "@/lib/salon-data";
import { PageIntro, seo } from "@/components/site/SiteHeader";

export const Route = createFileRoute("/faq")({
  staticData: { sitemap: true },
  head: () => ({
    ...seo("FAQ — Luxe Beauty Salon (demo)", "Answers about the fictional Luxe Beauty Salon concept, demo bookings and sample pricing."),
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }) }],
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
              <AccordionTrigger className="py-6 text-left font-display text-2xl hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </>
  );
}
