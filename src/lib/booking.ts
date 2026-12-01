import { SERVICES, STYLISTS } from "./salon-data";

export interface DemoBooking {
  id: string;
  serviceId: string;
  stylistId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  newClient?: true;
}

export const OPEN_MIN = 10 * 60;
export const CLOSE_MIN = 19 * 60;
export const OPEN_WEEKDAYS = [2, 3, 4, 5, 6]; // Tue–Sat
export const MAX_DAYS_AHEAD = 60;

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};
const toTime = (min: number) =>
  `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

export const dateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/** Calendar dates follow the salon timezone, not the guest's browser timezone. */
export function edmontonToday(now = new Date()): Date {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Edmonton",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const value = (type: string) => Number(parts.find((part) => part.type === type)?.value);
  return new Date(value("year"), value("month") - 1, value("day"));
}

export const parseDateKey = (k: string) => {
  const [y, m, d] = k.split("-").map(Number);
  return new Date(y ?? 0, (m ?? 1) - 1, d ?? 1);
};

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export function isDateBookable(date: Date, today: Date): boolean {
  const d = startOfDay(date);
  const t = startOfDay(today);
  const diff = Math.round((d.getTime() - t.getTime()) / 86400000);
  return diff >= 1 && diff <= MAX_DAYS_AHEAD && OPEN_WEEKDAYS.includes(d.getDay());
}

export function stylistOffers(stylistId: string, serviceId: string): boolean {
  const st = STYLISTS.find((s) => s.id === stylistId);
  const sv = SERVICES.find((s) => s.id === serviceId);
  return !!st && !!sv && st.specialties.includes(sv.category);
}

/** 30-minute start slots where the full service fits before close and doesn't overlap the stylist's other demo bookings. */
export function availableSlots(
  serviceId: string,
  stylistId: string,
  date: string,
  bookings: DemoBooking[],
): string[] {
  const sv = SERVICES.find((s) => s.id === serviceId);
  if (!sv || !stylistOffers(stylistId, serviceId)) return [];
  const taken = bookings
    .filter((b) => b.stylistId === stylistId && b.date === date)
    .map((b) => {
      const dur = SERVICES.find((s) => s.id === b.serviceId)?.durationMin ?? 0;
      return [toMin(b.time), toMin(b.time) + dur] as const;
    });
  const out: string[] = [];
  for (let start = OPEN_MIN; start + sv.durationMin <= CLOSE_MIN; start += 30) {
    const end = start + sv.durationMin;
    if (taken.every(([s, e]) => end <= s || start >= e)) out.push(toTime(start));
  }
  return out;
}

/** Union of compatible stylists' times; assign one real team member at confirmation. */
export function availableAnySlots(
  serviceId: string,
  date: string,
  bookings: DemoBooking[],
): string[] {
  return [
    ...new Set(STYLISTS.flatMap((s) => availableSlots(serviceId, s.id, date, bookings))),
  ].sort();
}
export function resolveAvailableStylist(
  serviceId: string,
  date: string,
  time: string,
  bookings: DemoBooking[],
): string | undefined {
  return STYLISTS.find((s) => availableSlots(serviceId, s.id, date, bookings).includes(time))?.id;
}

/** Browser storage is untrusted; restore only well-formed, non-personal demo fields. */
export function parseStoredBookings(raw: string | null): DemoBooking[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.flatMap((entry: unknown): DemoBooking[] => {
      if (!entry || typeof entry !== "object") return [];
      const row = entry as Record<string, unknown>;
      const id = row["id"],
        serviceId = row["serviceId"],
        stylistId = row["stylistId"],
        date = row["date"],
        time = row["time"];
      if (
        typeof id !== "string" ||
        !id ||
        typeof serviceId !== "string" ||
        typeof stylistId !== "string" ||
        typeof date !== "string" ||
        typeof time !== "string"
      )
        return [];
      if (
        !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        dateKey(parseDateKey(date)) !== date ||
        !stylistOffers(stylistId, serviceId)
      )
        return [];
      if (!availableSlots(serviceId, stylistId, date, []).includes(time)) return [];
      return [
        {
          id,
          serviceId,
          stylistId,
          date,
          time,
          ...(row["newClient"] === true ? { newClient: true as const } : {}),
        },
      ];
    });
  } catch {
    return [];
  }
}

export type BookingErrors = Partial<
  Record<"service" | "stylist" | "date" | "time" | "acknowledge", string>
>;

export function validateBooking(
  draft: {
    serviceId?: string;
    stylistId?: string;
    date?: string;
    time?: string;
    acknowledged: boolean;
  },
  bookings: DemoBooking[],
  today: Date,
): BookingErrors {
  const e: BookingErrors = {};
  if (!draft.serviceId || !SERVICES.some((s) => s.id === draft.serviceId))
    e.service = "Please choose a service.";
  if (!draft.stylistId) e.stylist = "Please choose a stylist.";
  else if (draft.serviceId && !stylistOffers(draft.stylistId, draft.serviceId))
    e.stylist = "This stylist doesn't offer the selected service.";
  if (!draft.date) e.date = "Please choose a date.";
  else if (!isDateBookable(parseDateKey(draft.date), today))
    e.date = "Choose a date from tomorrow up to 60 days ahead, Tuesday to Saturday.";
  if (!draft.time) e.time = "Please choose a time.";
  else if (
    draft.serviceId &&
    draft.stylistId &&
    draft.date &&
    !availableSlots(draft.serviceId, draft.stylistId, draft.date, bookings).includes(draft.time)
  )
    e.time = "That time is no longer available.";
  if (!draft.acknowledged) e.acknowledge = "Please agree to the cancellation policy.";
  return e;
}
