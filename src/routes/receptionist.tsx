import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CalendarCheck,
  MessageSquare,
  PhoneMissed,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro, seo } from "@/components/site/SiteHeader";
import { availableAnySlots, parseDateKey, type DemoBooking } from "@/lib/booking";
import { receptionistDates, receptionistRequest } from "@/lib/receptionist";
import { SERVICES, STYLISTS, formatCad, formatDuration } from "@/lib/salon-data";
import { bookingPrice } from "@/lib/salon-experience";

export const Route = createFileRoute("/receptionist")({
  staticData: { sitemap: true },
  head: () =>
    seo(
      "MissZero receptionist concept: Velvet Glow Salon",
      "Explore a simulated missed-call SMS appointment request for Velvet Glow Salon. Fictional conversation only; no live SMS, AI or real bookings.",
    ),
  component: Receptionist,
});

type Step = "idle" | "service" | "date" | "time" | "review" | "requested" | "cancelled";
type Message = { speaker: "customer" | "receptionist"; text: string };
const prettyDate = (date: string) =>
  parseDateKey(date).toLocaleDateString("en-CA", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
const titles: Record<Step, string> = {
  idle: "A missed call. A new opportunity.",
  service: "Choose Maya’s service",
  date: "Choose a sample date",
  time: "Choose a sample time",
  review: "Review Maya’s request",
  requested: "Simulated request received",
  cancelled: "Simulated request cancelled",
};

function Receptionist() {
  const [step, setStep] = useState<Step>("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const [today, setToday] = useState<Date | null>(null);
  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState("");
  const [request, setRequest] = useState<DemoBooking | null>(null);
  const [error, setError] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages]);
  useEffect(() => {
    if (step !== "idle") heading.current?.focus({ preventScroll: true });
  }, [step]);
  const service = SERVICES.find((s) => s.id === serviceId);
  const stylist = STYLISTS.find((s) => s.id === request?.stylistId);
  function exchange(customer: string, receptionist: string, next: Step) {
    setMessages((previous) => [
      ...previous,
      { speaker: "customer", text: customer },
      { speaker: "receptionist", text: receptionist },
    ]);
    setStep(next);
  }
  function start() {
    setToday(new Date());
    setServiceId("");
    setDate("");
    setRequest(null);
    setError("");
    setMessages([
      {
        speaker: "receptionist",
        text: "Hi Maya! You’ve reached Velvet Glow Salon. Sorry we missed your call. Would you like to request an appointment?",
      },
      { speaker: "customer", text: "Yes, please. I’d love a little time at the salon." },
      { speaker: "receptionist", text: "Of course. Which service are you interested in?" },
    ]);
    setStep("service");
  }
  return (
    <>
      <PageIntro
        eyebrow="MissZero · Receptionist concept"
        title="Care that continues after a missed call."
      >
        A fictional guest, a thoughtful follow-up, and an appointment request. A concept for busy
        salon owners.
      </PageIntro>
      <section
        className="mx-auto grid max-w-7xl gap-12 px-5 py-12 md:px-8 lg:grid-cols-[0.8fr_1.2fr]"
        aria-label="Receptionist concept demonstration"
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-sm bg-blush px-3 py-2 text-sm font-medium">
            <ShieldCheck className="size-4" /> Simulated demo · Not connected
          </span>
          <h2 className="mt-6 text-4xl">Keep the conversation going.</h2>
          <p className="mt-5 text-muted-foreground">
            When the team is with a guest, a missed call can become a missed enquiry. This
            MissZero-inspired concept shows how a follow-up conversation could guide that enquiry
            towards a request for the salon to review.
          </p>
          <ul className="mt-8 space-y-6">
            {[
              {
                Icon: PhoneMissed,
                title: "Give missed enquiries a next step",
                text: "A follow-up could help guests reconnect without another phone call.",
              },
              {
                Icon: MessageSquare,
                title: "Keep the team focused on guests",
                text: "Service and timing choices could reduce back-and-forth at the desk.",
              },
              {
                Icon: CalendarCheck,
                title: "Bring a clear request to reception",
                text: "A service, compatible stylist and time give the salon a useful starting point.",
              },
            ].map(({ Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <Icon className="mt-1 size-5 shrink-0 text-gold-ink" />
                <div>
                  <h3 className="text-2xl">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
            Illustrative benefits, not measured results. All replies are prewritten; no AI model or
            MissZero service is running. Maya is fictional. Nothing is sent, saved, reserved or
            charged.
          </p>
          <Button asChild variant="outline" className="mt-6 min-h-11 h-auto whitespace-normal py-3">
            <a href="https://elitedigitalstudio.ca" target="_blank" rel="noreferrer">
              Visit Elite Digital Studio <ArrowRight className="size-4 shrink-0" />
            </a>
          </Button>
        </div>
        <div className="min-w-0 overflow-hidden rounded-lg border border-border bg-card shadow-soft">
          <div className="flex items-center justify-between gap-3 border-b border-border bg-primary px-5 py-5 text-primary-foreground">
            <div className="flex items-center gap-3">
              <MessageSquare className="size-5 shrink-0" />
              <div>
                <p className="font-display text-2xl">Velvet Glow × MissZero</p>
                <p className="text-xs text-primary-foreground/75">
                  SMS concept · Maya, fictional guest
                </p>
              </div>
            </div>
            {step !== "idle" && (
              <Button
                variant="ghost"
                size="icon"
                className="min-h-11 min-w-11 shrink-0"
                aria-label="Restart simulated conversation"
                onClick={start}
              >
                <RotateCcw />
              </Button>
            )}
          </div>
          <div className="flex items-center gap-2 border-b border-border bg-muted px-5 py-3 text-xs text-muted-foreground">
            <PhoneMissed className="size-4 shrink-0" /> Missed call scenario · No real phone number
          </div>
          {step === "idle" ? (
            <div className="flex min-h-72 flex-col items-center justify-center px-6 py-10 text-center">
              <PhoneMissed className="size-9 text-gold-ink" />
              <p className="mt-5 font-display text-3xl">The salon is with a guest.</p>
              <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                Maya’s fictional call goes unanswered. The simulated follow-up begins here.
              </p>
            </div>
          ) : (
            <div
              ref={log}
              role="log"
              aria-label="Simulated SMS conversation"
              aria-live="polite"
              aria-relevant="additions"
              className="max-h-96 space-y-4 overflow-y-auto px-4 py-6 sm:px-6"
            >
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.speaker === "customer" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[90%] rounded-lg px-4 py-3 text-sm ${message.speaker === "customer" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"}`}
                  >
                    <p className="mb-1 text-xs opacity-75">
                      {message.speaker === "customer"
                        ? "Maya · Fictional guest"
                        : "Receptionist · Scripted reply"}
                    </p>
                    <p>{message.text}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="border-t border-border px-5 py-6">
            <h3 ref={heading} tabIndex={-1} className="text-2xl" id="conversation-choices">
              {titles[step]}
            </h3>
            <div className="mt-4" role="group" aria-labelledby="conversation-choices">
              {step === "idle" && (
                <Button onClick={start} className="min-h-12">
                  Simulate missed call <ArrowRight />
                </Button>
              )}
              {step === "service" && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {SERVICES.map((s) => (
                    <Button
                      key={s.id}
                      variant="outline"
                      className="min-h-12 h-auto justify-start whitespace-normal py-3 text-left"
                      onClick={() => {
                        setServiceId(s.id);
                        exchange(
                          `I’m interested in ${s.name}.`,
                          `${s.name} takes ${formatDuration(s.durationMin)}, from ${formatCad(s.priceCad)} CAD before tax. Which day suits you? These are sample openings, not live availability.`,
                          "date",
                        );
                      }}
                    >
                      {s.name}
                    </Button>
                  ))}
                </div>
              )}
              {step === "date" && today && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {receptionistDates(serviceId, today).map((day) => (
                    <Button
                      key={day}
                      variant="outline"
                      className="min-h-12 h-auto whitespace-normal py-3"
                      onClick={() => {
                        setDate(day);
                        exchange(
                          `${prettyDate(day)}, please.`,
                          "Here are sample times with a stylist who offers your service. Which works best? Times are Calgary local time.",
                          "time",
                        );
                      }}
                    >
                      {prettyDate(day)}
                    </Button>
                  ))}
                </div>
              )}
              {step === "time" && today && (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {availableAnySlots(serviceId, date, []).map((time) => (
                    <Button
                      key={time}
                      variant="outline"
                      className="min-h-12"
                      onClick={() => {
                        const candidate = receptionistRequest(serviceId, date, time, today);
                        if (!candidate) {
                          setError(
                            "That sample time is no longer valid. Please restart the conversation.",
                          );
                          return;
                        }
                        setRequest(candidate);
                        const member = STYLISTS.find((s) => s.id === candidate.stylistId);
                        exchange(
                          `${time} works for me.`,
                          `${service?.name} with ${member?.name}, ${prettyDate(date)} at ${time}. Sample price: ${formatCad(bookingPrice(serviceId, candidate.stylistId, false).total)} CAD before tax. Shall I prepare a request for reception? Nothing will be reserved.`,
                          "review",
                        );
                      }}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              )}
              {step === "review" && (
                <div className="flex flex-wrap gap-3">
                  <Button
                    className="min-h-12"
                    onClick={() => {
                      if (
                        !request ||
                        !receptionistRequest(
                          request.serviceId,
                          request.date,
                          request.time,
                          new Date(),
                        )
                      ) {
                        setError("The sample date has expired. Please restart the conversation.");
                        return;
                      }
                      exchange(
                        "Yes, prepare my appointment request.",
                        "Your simulated request is ready for reception to review. This is not a booking confirmation. No message was sent and no appointment was created.",
                        "requested",
                      );
                    }}
                  >
                    Simulate appointment request <ArrowRight />
                  </Button>
                  <Button variant="outline" className="min-h-12" onClick={start}>
                    Start again
                  </Button>
                </div>
              )}
              {step === "requested" && (
                <>
                  <dl className="grid gap-3 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-muted-foreground">Service & stylist</dt>
                      <dd className="mt-1">
                        {service?.name} · {stylist?.name}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-muted-foreground">Requested time · Calgary</dt>
                      <dd className="mt-1">
                        {prettyDate(date)} · {request?.time}
                      </dd>
                    </div>
                  </dl>
                  <Button
                    variant="outline"
                    className="mt-5 min-h-12"
                    onClick={() => {
                      setRequest(null);
                      exchange(
                        "Please cancel my request.",
                        "Your simulated request has been cancelled. No real appointment was changed.",
                        "cancelled",
                      );
                    }}
                  >
                    <X /> Cancel simulated request
                  </Button>
                </>
              )}
              {step === "cancelled" && (
                <Button className="min-h-12" onClick={start}>
                  <RotateCcw /> Try another conversation
                </Button>
              )}
            </div>
            {error && (
              <p role="alert" className="mt-4 text-sm text-destructive">
                {error}
              </p>
            )}
            <p className="mt-5 text-xs text-muted-foreground">
              Simulation only · No SMS · No live AI · No saved data
            </p>
          </div>
        </div>
      </section>
      <section className="border-t border-border bg-muted">
        <div className="mx-auto max-w-7xl px-5 py-12 md:px-8">
          <p className="eyebrow">Beyond the concept</p>
          <h2 className="mt-4 text-3xl">What a live connection would need</h2>
          <p className="mt-5 max-w-3xl text-muted-foreground">
            Verified MissZero sandbox or API support for missed-call events and outbound SMS; a
            connected salon phone number; secure credentials; guest consent and opt-out handling;
            and an authorized scheduling connection with staff review, conflict checks and privacy
            safeguards. None of these are connected here.
          </p>
          <Button asChild variant="outline" className="mt-6 min-h-12">
            <Link to="/book">
              Explore the existing booking demo <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
