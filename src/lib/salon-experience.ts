import { z } from "zod";
import { SERVICES, STYLISTS } from "./salon-data";
import type { DemoBooking } from "./booking";

export const SALON = {
  name: "Luxe Beauty Salon",
  location: "Old Strathcona, Edmonton, Alberta",
  phone: "(780) 555-0164",
  phoneHref: "tel:+17805550164",
  email: "hello@luxebeautysalon.example",
};
export const CANCELLATION_NOTICE_HOURS = 24;
export const NEW_CLIENT_DISCOUNT = 0.15;
export const DEMO_DEPOSIT_CAD = 25;
export const GIFT_CARD_AMOUNTS = [50, 100, 150] as const;
export const LEVELS = ["Stylist", "Senior", "Director"] as const;
export type StylistLevel = (typeof LEVELS)[number];
export function stylistLevel(id: string): StylistLevel {
  return id === "amelie" ? "Director" : id === "noor" || id === "celeste" ? "Senior" : "Stylist";
}
export function priceForLevel(base: number, level: StylistLevel): number {
  return Math.round(base * (level === "Director" ? 1.3 : level === "Senior" ? 1.15 : 1));
}
export function bookingPrice(serviceId: string, stylistId: string, newClient: boolean) {
  const service = SERVICES.find((s) => s.id === serviceId);
  const base = service?.priceCad ?? 0;
  const tiered = service && ["Hair", "Colour", "Bridal"].includes(service.category);
  const subtotal = tiered ? priceForLevel(base, stylistLevel(stylistId)) : base;
  const discount = newClient ? Math.round(subtotal * NEW_CLIENT_DISCOUNT * 100) / 100 : 0;
  return { subtotal, discount, total: Math.round((subtotal - discount) * 100) / 100 };
}
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.email("Please enter a valid email address.").max(255),
  message: z.string().trim().min(1, "Please enter a message.").max(1000),
});
export const newsletterSchema = z.email("Please enter a valid email address.").max(255);
export const giftCardSchema = z.object({
  amount: z
    .number()
    .finite()
    .min(10, "Choose an amount of at least $10.")
    .max(1000, "Choose an amount up to $1,000.")
    .refine((v) => Number.isInteger(v * 100), "Use no more than two decimal places."),
  recipient: z.string().trim().max(100),
  message: z.string().trim().max(250),
});

const icsEscape = (value: string) =>
  value.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");
export function bookingCalendar(b: DemoBooking, now = new Date()): string {
  const service = SERVICES.find((s) => s.id === b.serviceId);
  const stylist = STYLISTS.find((s) => s.id === b.stylistId);
  if (!service || !stylist || !/^\d{4}-\d{2}-\d{2}$/.test(b.date) || !/^\d{2}:\d{2}$/.test(b.time))
    return "";
  const [hours, minutes] = b.time.split(":").map(Number);
  const end = (hours ?? 0) * 60 + (minutes ?? 0) + service.durationMin;
  const compactDate = b.date.replace(/-/g, "");
  const endTime = `${String(Math.floor(end / 60)).padStart(2, "0")}${String(end % 60).padStart(2, "0")}00`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Luxe Beauty Salon//Portfolio Demo//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VTIMEZONE",
    "TZID:America/Edmonton",
    "BEGIN:DAYLIGHT",
    "DTSTART:20070311T020000",
    "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU",
    "TZOFFSETFROM:-0700",
    "TZOFFSETTO:-0600",
    "END:DAYLIGHT",
    "BEGIN:STANDARD",
    "DTSTART:20071104T020000",
    "RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU",
    "TZOFFSETFROM:-0600",
    "TZOFFSETTO:-0700",
    "END:STANDARD",
    "END:VTIMEZONE",
    "BEGIN:VEVENT",
    `UID:${icsEscape(b.id)}@luxebeautysalon.example`,
    `DTSTAMP:${now
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "")}`,
    `DTSTART;TZID=America/Edmonton:${compactDate}T${b.time.replace(":", "")}00`,
    `DTEND;TZID=America/Edmonton:${compactDate}T${endTime}`,
    `SUMMARY:${icsEscape(`Demo: ${service.name}: Luxe Beauty Salon`)}`,
    `DESCRIPTION:${icsEscape(`Portfolio demo only. No real appointment. Selected stylist: ${stylist.name}.`)}`,
    "STATUS:TENTATIVE",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

export function downloadCalendar(b: DemoBooking) {
  const calendar = bookingCalendar(b);
  if (!calendar) return;
  const url = URL.createObjectURL(new Blob([calendar], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "luxe-appointment.ics";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
