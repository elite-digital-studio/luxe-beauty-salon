import { describe, expect, it } from "vitest";
import {
  availableSlots,
  isDateBookable,
  parseStoredBookings,
  validateBooking,
  type DemoBooking,
} from "@/lib/booking";

const today = new Date(2026, 10, 27); // Fri Nov 27 2026

describe("demo booking rules", () => {
  it("recovers from damaged local demo storage instead of passing non-arrays to the page", () => {
    for (const raw of [null, "{", "{}", "null", "42", '[null, {}, {"date":123}]']) {
      expect(parseStoredBookings(raw)).toEqual([]);
    }
  });
  it("keeps valid saved bookings and drops malformed rows", () => {
    const booking: DemoBooking = {
      id: "saved-demo",
      serviceId: "signature-cut",
      stylistId: "celeste",
      date: "2026-11-28",
      time: "12:00",
    };
    expect(
      parseStoredBookings(
        JSON.stringify([
          booking,
          { ...booking, date: "2026-11-31" },
          { ...booking, time: "24:00" },
          { ...booking, stylistId: "jun" },
          { ...booking, serviceId: "missing" },
        ]),
      ),
    ).toEqual([booking]);
  });
  it("restores only demo appointment fields, never extra personal details", () => {
    const booking: DemoBooking = {
      id: "saved-demo",
      serviceId: "signature-cut",
      stylistId: "celeste",
      date: "2026-11-28",
      time: "12:00",
    };
    expect(
      parseStoredBookings(
        JSON.stringify([{ ...booking, name: "Sample", email: "sample@example.invalid" }]),
      ),
    ).toEqual([booking]);
  });
  it("rejects today, Sundays/Mondays and dates beyond 60 days", () => {
    expect(isDateBookable(new Date(2026, 10, 27), today)).toBe(false);
    expect(isDateBookable(new Date(2026, 10, 28), today)).toBe(true); // Sat
    expect(isDateBookable(new Date(2026, 10, 29), today)).toBe(false); // Sun
    expect(isDateBookable(new Date(2026, 10, 30), today)).toBe(false); // Mon
    expect(isDateBookable(new Date(2027, 1, 2), today)).toBe(false);
  });
  it("only offers slots where the service ends by 19:00", () => {
    const slots = availableSlots("balayage", "amelie", "2026-11-28", []);
    expect(slots[0]).toBe("10:00");
    expect(slots.at(-1)).toBe("16:00");
  });
  it("hides slots overlapping the stylist's existing demo booking", () => {
    const b: DemoBooking[] = [
      {
        id: "1",
        serviceId: "signature-cut",
        stylistId: "celeste",
        date: "2026-11-28",
        time: "12:00",
      },
    ];
    const slots = availableSlots("blowout", "celeste", "2026-11-28", b);
    expect(slots).not.toContain("11:30");
    expect(slots).not.toContain("12:30");
    expect(slots).toContain("13:00");
    expect(availableSlots("blowout", "celeste", "2026-11-28", [])).toContain("12:00");
  });
  it("requires every field, a matching stylist and the demo acknowledgement", () => {
    expect(Object.keys(validateBooking({ acknowledged: false }, [], today)).sort()).toEqual([
      "acknowledge",
      "date",
      "service",
      "stylist",
      "time",
    ]);
    expect(
      validateBooking(
        {
          serviceId: "gel-manicure",
          stylistId: "noor",
          date: "2026-11-28",
          time: "10:00",
          acknowledged: true,
        },
        [],
        today,
      ).stylist,
    ).toBeDefined();
    expect(
      validateBooking(
        {
          serviceId: "gel-manicure",
          stylistId: "jun",
          date: "2026-11-28",
          time: "10:00",
          acknowledged: true,
        },
        [],
        today,
      ),
    ).toEqual({});
  });
});
