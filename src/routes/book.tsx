import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { PageIntro, seo } from "@/components/site/SiteHeader";
import {
  CANCELLATION_NOTICE_HOURS,
  DEMO_DEPOSIT_CAD,
  bookingPrice,
  downloadCalendar,
} from "@/lib/salon-experience";
import { SERVICES, STYLISTS, formatCad, formatDuration } from "@/lib/salon-data";
import {
  availableAnySlots,
  availableSlots,
  dateKey,
  edmontonToday,
  isDateBookable,
  parseDateKey,
  parseStoredBookings,
  resolveAvailableStylist,
  stylistOffers,
  validateBooking,
  type DemoBooking,
} from "@/lib/booking";
export const Route = createFileRoute("/book")({
  staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): { service?: string; stylist?: string } => ({
    ...(typeof s["service"] === "string" ? { service: s["service"] } : {}),
    ...(typeof s["stylist"] === "string" ? { stylist: s["stylist"] } : {}),
  }),
  head: () =>
    seo(
      "Book your visit: Luxe Beauty Salon",
      "Choose your service, stylist, date and time at Luxe Beauty Salon in Edmonton. Explore the appointment experience with 15% off your first visit.",
      "/book",
    ),
  component: Book,
});
const STORE = "luxe-appointments";
const steps = ["Service", "Stylist", "Date", "Time", "Review"];
const money = (n: number) =>
  new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD" }).format(n);
const longDate = (date: string) =>
  parseDateKey(date).toLocaleDateString("en-CA", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
function Book() {
  const search = Route.useSearch();
  const [bookings, setBookings] = useState<DemoBooking[]>([]);
  const [serviceId, setServiceId] = useState(
    SERVICES.some((s) => s.id === search.service) ? (search.service ?? "") : "",
  );
  const [stylistId, setStylistId] = useState(
    STYLISTS.some((s) => s.id === search.stylist) ? (search.stylist ?? "") : "",
  );
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [step, setStep] = useState(0);
  const [ack, setAck] = useState(false);
  const [newClient, setNewClient] = useState(false);
  const [today, setToday] = useState(() => edmontonToday());
  const [error, setError] = useState("");
  const [confirmed, setConfirmed] = useState<DemoBooking>();
  const [editingId, setEditingId] = useState<string>();
  const [status, setStatus] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const formTop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try {
      const raw =
        localStorage.getItem(STORE) ??
        localStorage.getItem("velvet-glow-appointments") ??
        localStorage.getItem("luxe-demo-bookings");
      setBookings(parseStoredBookings(raw));
    } catch {
      /* storage may be blocked */
    }
    setToday(edmontonToday());
  }, []);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [step, confirmed]);
  const persist = (rows: DemoBooking[]) => {
    setBookings(rows);
    try {
      localStorage.setItem(STORE, JSON.stringify(rows));
      localStorage.removeItem("velvet-glow-appointments");
      localStorage.removeItem("luxe-demo-bookings");
    } catch {
      /* keep usable in memory */
    }
  };
  const service = SERVICES.find((s) => s.id === serviceId);
  const conflicts = bookings.filter((b) => b.id !== editingId);
  const slots =
    serviceId && stylistId && date
      ? stylistId === "any"
        ? availableAnySlots(serviceId, date, conflicts)
        : availableSlots(serviceId, stylistId, date, conflicts)
      : [];
  const allSlots =
    serviceId && stylistId && date
      ? stylistId === "any"
        ? availableAnySlots(serviceId, date, [])
        : availableSlots(serviceId, stylistId, date, [])
      : [];
  const resolved =
    stylistId === "any"
      ? time
        ? resolveAvailableStylist(serviceId, date, time, conflicts)
        : STYLISTS.find((s) => stylistOffers(s.id, serviceId))?.id
      : stylistId;
  const price = service && resolved ? bookingPrice(serviceId, resolved, newClient) : undefined;
  const priceTotal =
    price?.total ??
    (service ? Math.round(service.priceCad * (newClient ? 0.85 : 1) * 100) / 100 : 0);
  function move(next: number) {
    setError("");
    setStep(next);
    requestAnimationFrame(() =>
      formTop.current?.scrollIntoView({ block: "start", behavior: "instant" }),
    );
  }
  function reset() {
    setConfirmed(undefined);
    setEditingId(undefined);
    setServiceId("");
    setStylistId("");
    setDate("");
    setTime("");
    setAck(false);
    setNewClient(false);
    move(0);
  }
  function cancel(id: string) {
    persist(bookings.filter((b) => b.id !== id));
    if (confirmed?.id === id || editingId === id) reset();
    setStatus("Appointment cancelled.");
  }
  function reschedule(b: DemoBooking) {
    setConfirmed(undefined);
    setEditingId(b.id);
    setServiceId(b.serviceId);
    setStylistId(b.stylistId);
    setDate(b.date);
    setTime("");
    setNewClient(!!b.newClient);
    setAck(false);
    move(2);
  }
  function showError(message: string) {
    setError(message);
    requestAnimationFrame(() => errorRef.current?.focus());
  }
  function advance(e: React.FormEvent) {
    e.preventDefault();
    const currentToday = edmontonToday();
    setToday(currentToday);
    const errors = validateBooking(
      {
        ...(serviceId ? { serviceId } : {}),
        ...(resolved ? { stylistId: resolved } : {}),
        ...(date ? { date } : {}),
        ...(time ? { time } : {}),
        acknowledged: ack,
      },
      conflicts,
      currentToday,
    );
    const key = (["service", "stylist", "date", "time", "acknowledge"] as const)[step];
    const message = step === 1 && stylistId === "any" ? undefined : key ? errors[key] : undefined;
    if (message) {
      showError(message);
      return;
    }
    if (step < 4) {
      move(step + 1);
      return;
    }
    const firstError = Object.values(errors)[0];
    if (firstError) {
      showError(firstError);
      return;
    }
    if (!resolved || !serviceId || !date || !time) return;
    const booking: DemoBooking = {
      id: editingId ?? `luxe-${Date.now()}`,
      serviceId,
      stylistId: resolved,
      date,
      time,
      ...(newClient ? { newClient: true } : {}),
    };
    persist([...bookings.filter((b) => b.id !== editingId), booking]);
    setEditingId(undefined);
    setConfirmed(booking);
    setStatus("Appointment confirmed.");
  }
  const chip = (selected: boolean) =>
    `min-h-14 h-auto whitespace-normal rounded-full border px-5 py-4 text-left ${selected ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "border-border bg-background"}`;
  return (
    <>
      <PageIntro eyebrow="Appointments" title="Book your visit.">
        Choose your service and a time that suits you.
      </PageIntro>
      <div ref={formTop} className="mx-auto max-w-7xl scroll-mt-24 px-5 py-8 md:px-8">
        <ol aria-label="Booking progress" className="grid grid-cols-5 border-b border-border pb-5">
          {steps.map((label, i) => (
            <li
              key={label}
              aria-current={!confirmed && i === step ? "step" : undefined}
              className={`flex flex-col items-center gap-2 text-xs sm:text-sm ${i === step || confirmed ? "text-foreground" : "text-muted-foreground"}`}
            >
              <span
                className={`flex size-8 items-center justify-center rounded-full border ${i <= step || confirmed ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}
              >
                {i < step || confirmed ? <Check className="size-4" /> : i + 1}
              </span>
              {label}
            </li>
          ))}
        </ol>
        <progress
          aria-label="Booking completion"
          max={5}
          value={confirmed ? 5 : step + 1}
          className="mt-3 h-1.5 w-full overflow-hidden rounded-full accent-primary"
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="min-w-0 pb-24 md:pb-0">
            {confirmed ? (
              <section aria-live="polite" className="border-t border-champagne py-8">
                <Check className="size-9 text-gold-ink" />
                <h2 ref={heading} tabIndex={-1} className="mt-5 text-4xl outline-none">
                  Your visit is confirmed.
                </h2>
                <BookingSummary b={confirmed} />
                <Button
                  variant="outline"
                  className="mt-7"
                  onClick={() => downloadCalendar(confirmed)}
                >
                  <Download />
                  Add to calendar
                </Button>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Button variant="link" onClick={() => reschedule(confirmed)}>
                    Reschedule
                  </Button>
                  <Button variant="link" onClick={() => cancel(confirmed.id)}>
                    Cancel appointment
                  </Button>
                  <Button variant="outline" onClick={reset}>
                    Book another visit
                  </Button>
                </div>
              </section>
            ) : (
              <form aria-label="Appointment booking" onSubmit={advance} noValidate>
                <p className="eyebrow">
                  {editingId ? "Reschedule your visit" : "Your appointment"} · Step {step + 1} of 5
                </p>
                <h2 ref={heading} tabIndex={-1} className="mt-3 text-3xl outline-none">
                  {step === 0
                    ? "Choose your service"
                    : step === 1
                      ? "Choose your stylist"
                      : step === 2
                        ? "Choose your date"
                        : step === 3
                          ? "Choose your time"
                          : "Review your visit"}
                </h2>
                {error && (
                  <p
                    ref={errorRef}
                    role="alert"
                    tabIndex={-1}
                    className="mt-5 border-l-2 border-destructive bg-card p-4 text-sm text-destructive"
                  >
                    {error}
                  </p>
                )}
                {step === 0 && (
                  <fieldset className="mt-6">
                    <legend className="sr-only">Services</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {SERVICES.map((s) => (
                        <Button
                          type="button"
                          variant="outline"
                          key={s.id}
                          aria-pressed={serviceId === s.id}
                          onClick={() => {
                            setServiceId(s.id);
                            if (stylistId !== "any" && !stylistOffers(stylistId, s.id))
                              setStylistId("");
                            setTime("");
                            setError("");
                          }}
                          className={`${chip(serviceId === s.id)} flex-col items-start`}
                        >
                          <span className="font-medium">{s.name}</span>
                          <span className="text-xs opacity-80">
                            from {formatCad(s.priceCad)} CAD · {formatDuration(s.durationMin)}
                          </span>
                        </Button>
                      ))}
                    </div>
                  </fieldset>
                )}
                {step === 1 && (
                  <fieldset className="mt-6">
                    <legend className="sr-only">Stylists</legend>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Button
                        type="button"
                        variant="outline"
                        aria-pressed={stylistId === "any"}
                        className={chip(stylistId === "any")}
                        onClick={() => {
                          setStylistId("any");
                          setTime("");
                          setError("");
                        }}
                      >
                        Any stylist
                      </Button>
                      {STYLISTS.map((s) => (
                        <Button
                          type="button"
                          key={s.id}
                          variant="outline"
                          aria-pressed={stylistId === s.id}
                          disabled={!stylistOffers(s.id, serviceId)}
                          className={`${chip(stylistId === s.id)} flex-col items-start`}
                          onClick={() => {
                            setStylistId(s.id);
                            setTime("");
                            setError("");
                          }}
                        >
                          <span>{s.name}</span>
                          <span className="text-xs opacity-80">{s.title}</span>
                        </Button>
                      ))}
                    </div>
                  </fieldset>
                )}
                {step === 2 && (
                  <div className="mt-6">
                    <p className="mb-5 text-sm text-muted-foreground">
                      Tuesday to Saturday, 10 am to 7 pm. Choose a date from tomorrow up to 60 days
                      ahead. Edmonton time.
                    </p>
                    <div className="inline-block max-w-full border border-border bg-card">
                      <Calendar
                        mode="single"
                        selected={date ? parseDateKey(date) : undefined}
                        defaultMonth={date ? parseDateKey(date) : today}
                        onSelect={(d) => {
                          setDate(d ? dateKey(d) : "");
                          setTime("");
                          setError("");
                        }}
                        disabled={(d) => !isDateBookable(d, today)}
                        className="p-1 [--cell-size:2.75rem] min-[375px]:p-3"
                        classNames={{
                          month_caption: "flex min-h-11 w-full items-center justify-center px-11",
                          button_previous:
                            "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full hover:bg-accent",
                          button_next:
                            "inline-flex min-h-11 min-w-11 items-center justify-center rounded-full hover:bg-accent",
                        }}
                      />
                    </div>
                    {date && <p className="mt-4 text-sm">{longDate(date)}</p>}
                  </div>
                )}
                {step === 3 && (
                  <div className="mt-6">
                    <p className="text-sm text-muted-foreground">
                      {date ? longDate(date) : "Choose a date first."} · Edmonton time
                    </p>
                    {!slots.length && (
                      <p className="mt-5 text-sm">
                        No times are available. Please choose another date.
                      </p>
                    )}
                    <div
                      role="group"
                      aria-label="Appointment times"
                      className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-5"
                    >
                      {allSlots.map((t) => {
                        const unavailable = !slots.includes(t);
                        return (
                          <Button
                            key={t}
                            type="button"
                            variant={time === t ? "default" : "outline"}
                            aria-label={`${t}${unavailable ? ", unavailable" : ""}`}
                            aria-pressed={time === t}
                            disabled={unavailable}
                            className={`min-h-12 ${unavailable ? "bg-muted text-muted-foreground line-through" : ""}`}
                            onClick={() => {
                              setTime(t);
                              setError("");
                            }}
                          >
                            {t}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                )}
                {step === 4 && (
                  <div className="mt-6">
                    <dl className="grid gap-5 border-y border-champagne py-6 sm:grid-cols-2">
                      {[
                        ["Service", service?.name],
                        ["Stylist", STYLISTS.find((s) => s.id === resolved)?.name],
                        ["Date", date ? longDate(date) : ""],
                        ["Time", `${time} Edmonton time`],
                      ].map(([key, value]) => (
                        <div key={key}>
                          <dt className="text-xs text-muted-foreground">{key}</dt>
                          <dd className="mt-2 font-display text-2xl">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <label className="mt-6 flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                      <input
                        type="checkbox"
                        checked={newClient}
                        onChange={(e) => setNewClient(e.target.checked)}
                        className="size-4 accent-primary"
                      />
                      I’m a new client, 15% off my first visit
                    </label>
                    <p className="mt-5 text-sm">
                      A {formatCad(DEMO_DEPOSIT_CAD)} deposit secures your booking (demo, nothing is
                      charged).
                    </p>
                    <label className="mt-5 flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                      <input
                        type="checkbox"
                        checked={ack}
                        onChange={(e) => {
                          setAck(e.target.checked);
                          setError("");
                        }}
                        className="size-4 shrink-0 accent-primary"
                      />
                      I agree to the {CANCELLATION_NOTICE_HOURS}-hour cancellation and rescheduling
                      policy.
                    </label>
                  </div>
                )}
                <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-border bg-background px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:static md:mt-8 md:border-0 md:px-0">
                  {step > 0 && (
                    <Button
                      type="button"
                      variant="outline"
                      aria-label="Previous step"
                      className="min-h-12"
                      onClick={() => move(step - 1)}
                    >
                      <ChevronLeft />
                      <span className="hidden sm:inline">Back</span>
                    </Button>
                  )}
                  <p className="min-w-0 flex-1 text-xs md:hidden">
                    {service ? formatDuration(service.durationMin) : "Choose a service"}
                    <strong className="mt-1 block text-base">
                      {service ? money(priceTotal) : "Before tax"}
                    </strong>
                  </p>
                  <Button type="submit" className="min-h-12 px-7">
                    {step === 4 ? "Confirm appointment" : "Next"}
                    {step < 4 && <ChevronRight />}
                  </Button>
                </div>
                {editingId && (
                  <Button type="button" variant="link" onClick={reset} className="mt-6">
                    Keep original appointment
                  </Button>
                )}
              </form>
            )}
          </div>
          <aside
            className="order-first lg:order-last lg:sticky lg:top-28 lg:self-start"
            aria-label="Booking summary and appointments"
          >
            {!confirmed && (
              <div className="bg-primary p-5 text-primary-foreground md:p-8">
                <p className="text-xs">Your selection · Edmonton time</p>
                <p className="mt-3 font-display text-2xl">{service?.name ?? "Your next visit"}</p>
                <div className="mt-3 flex flex-wrap justify-between gap-2 text-sm">
                  <span>
                    {service
                      ? formatDuration(service.durationMin)
                      : "Duration shown after selection"}
                  </span>
                  <span>CAD before tax</span>
                </div>
                <p className="mt-4 font-display text-3xl">
                  {service ? `${!resolved ? "from " : ""}${money(priceTotal)}` : "Choose a service"}
                </p>
                {newClient && service && (
                  <p className="mt-2 text-sm">
                    New-client saving: {money(price?.discount ?? service.priceCad * 0.15)} (15%)
                  </p>
                )}
                {stylistId && (
                  <p className="mt-3 text-sm">
                    {stylistId === "any"
                      ? `Any stylist${time && resolved ? ` · ${STYLISTS.find((s) => s.id === resolved)?.name}` : ""}`
                      : STYLISTS.find((s) => s.id === stylistId)?.name}
                  </p>
                )}
                {date && (
                  <p className="mt-2 text-sm">
                    {longDate(date)}
                    {time ? ` · ${time}` : ""}
                  </p>
                )}
              </div>
            )}
            <section className="mt-8 border-t border-border pt-6">
              <h2 className="text-2xl">Your appointments</h2>
              <p role="status" className="mt-2 text-sm text-muted-foreground">
                {status}
              </p>
              {bookings.length === 0 ? (
                <p className="mt-3 text-sm text-muted-foreground">None yet.</p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {bookings.map((b) => (
                    <li key={b.id} className="border-b border-border pb-4">
                      <p className="text-sm font-medium">
                        {SERVICES.find((s) => s.id === b.serviceId)?.name}
                      </p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {STYLISTS.find((s) => s.id === b.stylistId)?.name} · {longDate(b.date)} ·{" "}
                        {b.time} Edmonton time
                      </p>
                      <div className="mt-2 flex flex-wrap">
                        <Button
                          variant="link"
                          className="px-0 pr-4 text-sm"
                          onClick={() => reschedule(b)}
                          aria-label={`Reschedule appointment on ${b.date} at ${b.time}`}
                        >
                          Reschedule
                        </Button>
                        <Button
                          variant="link"
                          className="px-0 text-sm"
                          onClick={() => cancel(b.id)}
                          aria-label={`Cancel appointment on ${b.date} at ${b.time}`}
                        >
                          <X className="size-4" />
                          Cancel
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}
function BookingSummary({ b }: { b: DemoBooking }) {
  const service = SERVICES.find((s) => s.id === b.serviceId);
  return (
    <dl className="mt-7 grid gap-6 sm:grid-cols-2">
      {[
        ["Service", service?.name],
        ["Stylist", STYLISTS.find((s) => s.id === b.stylistId)?.name],
        ["Date", longDate(b.date)],
        ["Time", `${b.time} Edmonton time`],
        ["Duration", service ? formatDuration(service.durationMin) : ""],
        [
          "Price",
          `${money(bookingPrice(b.serviceId, b.stylistId, !!b.newClient).total)} CAD before tax`,
        ],
      ].map(([key, value]) => (
        <div key={key}>
          <dt className="eyebrow">{key}</dt>
          <dd className="mt-2 break-words font-display text-2xl">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
