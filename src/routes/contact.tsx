import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Phone, Mail, Car, TrainFront } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageIntro, seo } from "@/components/site/SiteHeader";
import { SALON, contactSchema } from "@/lib/salon-experience";
export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "Visit & contact: Velvet Glow Salon",
      "Find Velvet Glow Salon in Calgary’s Beltline, view studio hours and parking information, or leave a message.",
    ),
  component: Contact,
});
const field = "mt-2 min-h-12 w-full border border-input bg-card px-4 py-3";
function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  return (
    <>
      <PageIntro eyebrow="Contact" title="We’d love to see you.">
        A little calm in the heart of Calgary’s Beltline.
      </PageIntro>
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-2">
        <div>
          <dl className="divide-y divide-border border-y border-border">
            {[
              [MapPin, "Visit", SALON.address],
              [Phone, "Call", SALON.phone],
              [Mail, "Write", SALON.email],
            ].map(([Icon, label, text]) => {
              const Symbol = Icon as typeof MapPin;
              return (
                <div key={String(label)} className="flex gap-5 py-6">
                  <Symbol className="mt-1 h-5 w-5 shrink-0 text-gold-ink" />
                  <div className="min-w-0">
                    <dt className="eyebrow">{String(label)}</dt>
                    <dd className="mt-2 break-words font-display text-2xl">
                      {label === "Call" ? (
                        <a className="touch-link" href={SALON.phoneHref}>
                          {String(text)}
                        </a>
                      ) : label === "Write" ? (
                        <a className="touch-link break-all" href={`mailto:${SALON.email}`}>
                          {String(text)}
                        </a>
                      ) : (
                        String(text)
                      )}
                    </dd>
                  </div>
                </div>
              );
            })}
          </dl>
          <p className="mt-3 text-xs text-muted-foreground">
            Sample contact details · no operating salon at this address.
          </p>
          <div className="mt-8">
            <h2 className="text-3xl">Studio hours</h2>
            <dl className="mt-5 text-sm">
              {[
                ["Tuesday to Friday", "10:00 to 19:00"],
                ["Saturday", "10:00 to 19:00"],
                ["Sunday to Monday", "Closed"],
              ].map(([d, h]) => (
                <div key={d} className="flex justify-between gap-4 border-b border-border py-3">
                  <dt>{d}</dt>
                  <dd>{h}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-8 space-y-5 text-sm text-muted-foreground">
            <p className="flex gap-3">
              <Car className="h-5 w-5 shrink-0 text-gold-ink" />
              <span>
                Metered street parking and nearby public lots in the Beltline. Check posted
                restrictions and allow a few extra minutes.
              </span>
            </p>
            <p className="flex gap-3">
              <TrainFront className="h-5 w-5 shrink-0 text-gold-ink" />
              <span>
                Downtown CTrain stops and local bus routes serve the area. Plan your journey with
                Calgary Transit.
              </span>
            </p>
          </div>
        </div>
        <div>
          <div
            role="img"
            aria-label="Illustrative map of Calgary’s Beltline area, not an exact salon location"
            className="relative aspect-[4/3] overflow-hidden border border-border bg-muted"
          >
            <svg viewBox="0 0 600 450" className="h-full w-full text-background" aria-hidden="true">
              <path
                d="M0 100H600M0 210H600M0 340H600M90 0V450M260 0V450M430 0V450"
                fill="none"
                stroke="currentColor"
                strokeWidth="24"
              />
              <path d="M0 410L600 0" fill="none" stroke="currentColor" strokeWidth="15" />
            </svg>
            <span className="absolute top-8 left-8 text-xs text-muted-foreground">12 AVE SW</span>
            <span className="absolute bottom-8 right-8 text-xs text-muted-foreground">
              17 AVE SW
            </span>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <MapPin className="h-10 w-10 fill-blush text-gold-ink" />
              <p className="mt-2 bg-background px-4 py-2 font-display text-2xl">
                Beltline · Calgary
              </p>
            </div>
            <span className="absolute bottom-3 left-3 text-xs text-muted-foreground">
              Illustrative area map
            </span>
          </div>
          <form
            className="mt-10"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              const parsed = contactSchema.safeParse(values);
              if (!parsed.success) {
                setError(parsed.error.issues[0]?.message ?? "Please check your details.");
                return;
              }
              setError("");
              setValues({ name: "", email: "", message: "" });
              toast.success("Message preview received. This demo does not send or save messages.");
            }}
          >
            <h2 className="text-3xl">Leave us a note</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className="text-sm">
                Name
                <input
                  className={field}
                  value={values.name}
                  onChange={(e) => setValues({ ...values, name: e.target.value })}
                  autoComplete="off"
                  maxLength={100}
                  required
                />
              </label>
              <label className="text-sm">
                Email
                <input
                  className={field}
                  type="email"
                  value={values.email}
                  onChange={(e) => setValues({ ...values, email: e.target.value })}
                  autoComplete="off"
                  maxLength={255}
                  required
                />
              </label>
            </div>
            <label className="mt-5 block text-sm">
              Message
              <textarea
                className={field}
                rows={4}
                value={values.message}
                onChange={(e) => setValues({ ...values, message: e.target.value })}
                maxLength={1000}
                required
              />
            </label>
            {error && (
              <p role="alert" className="mt-3 text-sm text-destructive">
                {error}
              </p>
            )}
            <p className="mt-4 text-xs text-muted-foreground">
              Preview only. Nothing is sent or saved.
            </p>
            <Button type="submit" className="mt-5 min-h-12 rounded-full px-8">
              Send message
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
