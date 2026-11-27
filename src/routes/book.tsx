import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Check, CalendarDays, X } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { PageIntro, seo } from "@/components/site/SiteHeader";
import { SERVICES, STYLISTS, formatCad, formatDuration } from "@/lib/salon-data";
import { availableSlots, dateKey, isDateBookable, parseDateKey, parseStoredBookings, stylistOffers, validateBooking, type BookingErrors, type DemoBooking } from "@/lib/booking";

export const Route = createFileRoute("/book")({
  staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): { service?: string; stylist?: string } => ({
    ...(typeof s["service"] === "string" ? { service: s["service"] } : {}),
    ...(typeof s["stylist"] === "string" ? { stylist: s["stylist"] } : {}),
  }),
  head: () => seo("Demo appointment booking — Luxe Beauty Salon", "Try an interactive demo booking flow: choose a service, stylist, date and time. No real bookings, payments or personal data."),
  component: Book,
});

const STORE = "luxe-demo-bookings";
const longDate = (k: string) => parseDateKey(k).toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

function Book() {
  const search = Route.useSearch();
  const [bookings, setBookings] = useState<DemoBooking[]>([]);
  const [serviceId, setServiceId] = useState<string | undefined>(SERVICES.some((s) => s.id === search.service) ? search.service : undefined);
  const [stylistId, setStylistId] = useState<string | undefined>(STYLISTS.some((s) => s.id === search.stylist) ? search.stylist : undefined);
  const [date, setDate] = useState<string>();
  const [time, setTime] = useState<string>();
  const [ack, setAck] = useState(false);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [confirmed, setConfirmed] = useState<DemoBooking>();
  const [status, setStatus] = useState("");
  const confirmRef = useRef<HTMLHeadingElement>(null);
  const errRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try { setBookings(parseStoredBookings(localStorage.getItem(STORE))); } catch { /* storage may be unavailable */ }
  }, []);
  const persist = (b: DemoBooking[]) => { setBookings(b); try { localStorage.setItem(STORE, JSON.stringify(b)); } catch { /* ignore */ } };

  const today = useMemo(() => new Date(), []);
  const service = SERVICES.find((s) => s.id === serviceId);
  const stylist = STYLISTS.find((s) => s.id === stylistId);
  const slots = serviceId && stylistId && date ? availableSlots(serviceId, stylistId, date, bookings) : [];

  // clear dependent choices when they become invalid
  useEffect(() => { if (stylistId && serviceId && !stylistOffers(stylistId, serviceId)) setStylistId(undefined); }, [serviceId, stylistId]);
  useEffect(() => { if (time && !slots.includes(time)) setTime(undefined); }, [time, slots]);
  useEffect(() => { if (confirmed) confirmRef.current?.focus(); }, [confirmed]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateBooking({ ...(serviceId ? { serviceId } : {}), ...(stylistId ? { stylistId } : {}), ...(date ? { date } : {}), ...(time ? { time } : {}), acknowledged: ack }, bookings, today);
    setErrors(errs);
    if (Object.keys(errs).length) { requestAnimationFrame(() => errRef.current?.focus()); return; }
    if (!serviceId || !stylistId || !date || !time) return;
    const b: DemoBooking = { id: `demo-${Date.now()}`, serviceId, stylistId, date, time };
    persist([...bookings, b]);
    setConfirmed(b);
  };

  const reset = () => { setConfirmed(undefined); setServiceId(undefined); setStylistId(undefined); setDate(undefined); setTime(undefined); setAck(false); setErrors({}); };
  const cancel = (id: string) => {
    persist(bookings.filter((b) => b.id !== id));
    if (confirmed?.id === id) setConfirmed(undefined);
    setStatus("Demo booking cancelled.");
  };

  const sectionCls = "border-t border-border py-10";
  const stepTitle = (n: string, t: string) => <legend className="flex items-baseline gap-4"><span className="font-display text-3xl text-gold-ink">{n}</span><span className="font-display text-3xl">{t}</span></legend>;
  const err = (k: keyof BookingErrors) => errors[k] ? <p id={`err-${k}`} className="mt-3 text-sm text-destructive">{errors[k]}</p> : null;
  const chip = (on: boolean) => `rounded-sm border px-4 py-3 text-left transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-champagne"}`;

  return (
    <>
      <PageIntro eyebrow="Demo booking" title="Reserve a moment — for practice.">
        This is an interactive <strong className="text-foreground">demo</strong>. No real appointment is made, no payment is taken and no personal details are requested. Bookings stay in this browser only.
      </PageIntro>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:px-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0">
          {confirmed ? (
            <section aria-live="polite" className="border border-champagne bg-blush-wash p-8 md:p-12">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground"><Check className="h-6 w-6" /></span>
              <p className="eyebrow mt-6">Demo booking — not a real appointment</p>
              <h2 ref={confirmRef} tabIndex={-1} className="mt-3 text-4xl outline-none md:text-5xl">You’re (pretend) booked.</h2>
              <Summary b={confirmed} />
              <div className="mt-10 flex flex-wrap gap-4">
                <button type="button" onClick={reset} className="rounded-full bg-primary px-7 py-3.5 text-xs tracking-[0.2em] text-primary-foreground uppercase">Make another demo booking</button>
                <button type="button" onClick={() => cancel(confirmed.id)} className="rounded-full border border-foreground/30 px-7 py-3.5 text-xs tracking-[0.2em] uppercase">Cancel this demo booking</button>
              </div>
            </section>
          ) : (
            <form onSubmit={submit} noValidate aria-label="Demo appointment booking">
              {Object.keys(errors).length > 0 && (
                <div ref={errRef} tabIndex={-1} role="alert" className="mb-8 border-l-2 border-destructive bg-card p-5 text-sm">
                  <p className="font-medium">Please fix the following:</p>
                  <ul className="mt-2 list-disc pl-5 text-destructive">{Object.values(errors).map((m) => <li key={m}>{m}</li>)}</ul>
                </div>
              )}

              <fieldset className={sectionCls} aria-describedby={errors.service ? "err-service" : undefined}>
                {stepTitle("01", "Service")}
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {SERVICES.map((s) => (
                    <button type="button" key={s.id} aria-pressed={serviceId === s.id} onClick={() => setServiceId(s.id)} className={chip(serviceId === s.id)}>
                      <span className="block font-medium">{s.name}</span>
                      <span className="block text-xs opacity-75">{s.category} · {formatCad(s.priceCad)} · {formatDuration(s.durationMin)}</span>
                    </button>
                  ))}
                </div>
                {err("service")}
              </fieldset>

              <fieldset className={sectionCls}>
                {stepTitle("02", "Stylist")}
                <p className="mt-2 text-sm text-muted-foreground">All stylists are fictional. {service ? `Showing who offers ${service.category}.` : "Choose a service first to see who offers it."}</p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {STYLISTS.map((s) => {
                    const ok = !serviceId || stylistOffers(s.id, serviceId);
                    return (
                      <button type="button" key={s.id} disabled={!ok} aria-pressed={stylistId === s.id} onClick={() => setStylistId(s.id)} className={`${chip(stylistId === s.id)} disabled:cursor-not-allowed disabled:opacity-40`}>
                        <span className="block font-medium">{s.name}</span>
                        <span className="block text-xs opacity-75">{s.title}{!ok ? " · doesn’t offer this service" : ""}</span>
                      </button>
                    );
                  })}
                </div>
                {err("stylist")}
              </fieldset>

              <fieldset className={sectionCls}>
                {stepTitle("03", "Date")}
                <p className="mt-2 text-sm text-muted-foreground">Sample hours: Tuesday–Saturday. Bookable from tomorrow up to 60 days ahead.</p>
                <div className="mt-6 inline-block rounded-sm border border-border bg-card">
                  <Calendar
                    mode="single"
                    selected={date ? parseDateKey(date) : undefined}
                    onSelect={(d) => setDate(d ? dateKey(d) : undefined)}
                    disabled={(d) => !isDateBookable(d, today)}
                    className="pointer-events-auto p-3 [--cell-size:2.25rem] min-[375px]:[--cell-size:2.75rem]"
                    classNames={{ month_caption: "flex min-h-11 w-full items-center justify-center px-11", button_previous: "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md hover:bg-accent focus-visible:ring-1 focus-visible:ring-ring", button_next: "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md hover:bg-accent focus-visible:ring-1 focus-visible:ring-ring" }}
                  />
                </div>
                {date && <p className="mt-3 flex items-center gap-2 text-sm"><CalendarDays className="h-4 w-4 text-gold-ink" /> {longDate(date)}</p>}
                {err("date")}
              </fieldset>

              <fieldset className={sectionCls}>
                {stepTitle("04", "Time")}
                {!(serviceId && stylistId && date) ? (
                  <p className="mt-4 text-sm text-muted-foreground">Choose a service, stylist and date to see available times.</p>
                ) : slots.length === 0 ? (
                  <p className="mt-4 text-sm text-muted-foreground">No times left on this date — try another day.</p>
                ) : (
                  <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6" role="group" aria-label="Available times">
                    {slots.map((t) => (
                      <button type="button" key={t} aria-pressed={time === t} onClick={() => setTime(t)} className={`${chip(time === t)} text-center text-sm`}>{t}</button>
                    ))}
                  </div>
                )}
                {err("time")}
              </fieldset>

              <div className={sectionCls}>
                <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm">
                  <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} className="mt-1 h-4 w-4 accent-primary" aria-invalid={!!errors.acknowledge} />
                  <span>I understand this is a <strong>demo booking</strong> for a fictional salon — no real appointment, payment or personal data.</span>
                </label>
                {err("acknowledge")}
                <button type="submit" className="mt-8 w-full rounded-full bg-primary px-8 py-4 text-xs tracking-[0.22em] text-primary-foreground uppercase shadow-soft hover:opacity-90 sm:w-auto">Confirm demo booking</button>
              </div>
            </form>
          )}
        </div>

        <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start" aria-label="Booking summary and demo bookings">
          {!confirmed && (
            <div className="bg-primary p-8 text-primary-foreground">
              <p className="eyebrow text-champagne!">Your selection</p>
              <dl className="mt-5 space-y-3 text-sm">
                {[["Service", service?.name], ["Stylist", stylist?.name], ["Date", date ? longDate(date) : undefined], ["Time", time]].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-primary-foreground/15 pb-3"><dt className="text-primary-foreground/60">{k}</dt><dd className="text-right">{v ?? "—"}</dd></div>
                ))}
              </dl>
              {service && <p className="mt-5 font-display text-3xl">{formatCad(service.priceCad)} <span className="text-base text-primary-foreground/60">sample · {formatDuration(service.durationMin)}</span></p>}
            </div>
          )}
          <section aria-labelledby="my-demo">
            <h2 id="my-demo" className="text-2xl">Your demo bookings</h2>
            <p role="status" className="sr-only">{status}</p>
            {bookings.length === 0 ? (
              <p className="mt-3 text-sm text-muted-foreground">None yet.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {bookings.map((b) => {
                  const sv = SERVICES.find((s) => s.id === b.serviceId);
                  const st = STYLISTS.find((s) => s.id === b.stylistId);
                  return (
                    <li key={b.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 border border-border bg-card p-4 text-sm">
                      <div className="min-w-0"><p className="font-medium">{sv?.name}</p><p className="text-muted-foreground">{st?.name} · {longDate(b.date)} · {b.time}</p></div>
                      <Button variant="ghost" type="button" onClick={() => cancel(b.id)} className="min-h-11 min-w-11 gap-1 px-1 text-xs tracking-[0.12em] text-destructive uppercase" aria-label={`Cancel demo booking: ${sv?.name ?? ""} on ${b.date} at ${b.time}`}><X className="h-3.5 w-3.5" />Cancel</Button>
                    </li>
                  );
                })}
              </ul>
            )}
            {bookings.length > 1 && <Button variant="link" type="button" onClick={() => { persist([]); setConfirmed(undefined); setStatus("All demo bookings cleared."); }} className="mt-4 min-h-11 px-0 text-xs tracking-[0.15em] uppercase underline underline-offset-4">Clear all demo bookings</Button>}
          </section>
        </aside>
      </div>
    </>
  );
}

function Summary({ b }: { b: DemoBooking }) {
  const sv = SERVICES.find((s) => s.id === b.serviceId);
  const st = STYLISTS.find((s) => s.id === b.stylistId);
  return (
    <dl className="mt-8 grid gap-6 sm:grid-cols-2">
      {[["Service", sv?.name], ["Stylist (fictional)", st?.name], ["Date", longDate(b.date)], ["Time", `${b.time} · ${sv ? formatDuration(sv.durationMin) : ""}`], ["Sample price", sv ? `${formatCad(sv.priceCad)} — nothing charged` : ""], ["Reference", b.id.toUpperCase()]].map(([k, v]) => (
        <div key={k}><dt className="eyebrow">{k}</dt><dd className="mt-1 font-display text-2xl">{v}</dd></div>
      ))}
    </dl>
  );
}
