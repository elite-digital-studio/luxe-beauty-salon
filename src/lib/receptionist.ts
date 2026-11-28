import {
  availableAnySlots,
  dateKey,
  isDateBookable,
  MAX_DAYS_AHEAD,
  resolveAvailableStylist,
  validateBooking,
  type DemoBooking,
} from "./booking";

/** This isolated scenario never reads or writes the salon's saved appointments. */
export function receptionistDates(serviceId: string, today: Date): string[] {
  const dates: string[] = [];
  for (let offset = 1; offset <= MAX_DAYS_AHEAD && dates.length < 5; offset++) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset);
    if (isDateBookable(date, today) && availableAnySlots(serviceId, dateKey(date), []).length)
      dates.push(dateKey(date));
  }
  return dates;
}

export function receptionistRequest(
  serviceId: string,
  date: string,
  time: string,
  today: Date,
): DemoBooking | undefined {
  const stylistId = resolveAvailableStylist(serviceId, date, time, []);
  if (!stylistId) return;
  const draft = { serviceId, stylistId, date, time, acknowledged: true };
  if (Object.keys(validateBooking(draft, [], today)).length) return;
  return { id: "simulated-receptionist-request", serviceId, stylistId, date, time };
}
