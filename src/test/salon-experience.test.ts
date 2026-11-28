import { describe, expect, it } from "vitest";
import {
  availableAnySlots,
  availableSlots,
  resolveAvailableStylist,
  parseStoredBookings,
  type DemoBooking,
} from "@/lib/booking";
import {
  bookingCalendar,
  bookingPrice,
  CANCELLATION_NOTICE_HOURS,
  contactSchema,
  giftCardSchema,
  newsletterSchema,
  priceForLevel,
} from "@/lib/salon-experience";

const booking: DemoBooking = {
  id: "test-appointment",
  serviceId: "signature-cut",
  stylistId: "amelie",
  date: "2026-12-01",
  time: "12:00",
};
describe("Velvet Glow conversion rules", () => {
  it("applies 15% off the selected stylist's service for a new client's first visit", () => {
    expect(bookingPrice("signature-cut", "amelie", true)).toEqual({
      subtotal: 124,
      discount: 18.6,
      total: 105.4,
    });
    expect(bookingPrice("signature-cut", "amelie", false)).toEqual({
      subtotal: 124,
      discount: 0,
      total: 124,
    });
  });
  it("uses increasing Stylist, Senior and Director rates for hair services", () => {
    expect([
      priceForLevel(95, "Stylist"),
      priceForLevel(95, "Senior"),
      priceForLevel(95, "Director"),
    ]).toEqual([95, 109, 124]);
    expect(bookingPrice("gel-manicure", "celeste", false).total).toBe(60);
  });
  it("requires 24-hour cancellation notice", () => {
    expect(CANCELLATION_NOTICE_HOURS).toBe(24);
  });
  it("matches any available stylist only to compatible free time slots", () => {
    expect(availableAnySlots("signature-cut", booking.date, [booking])).toContain("12:00");
    expect(resolveAvailableStylist("signature-cut", booking.date, "12:00", [booking])).toBe("noor");
    expect(
      availableAnySlots("signature-cut", booking.date, [
        booking,
        { ...booking, id: "second", stylistId: "noor" },
      ]),
    ).not.toContain("12:00");
    expect(availableSlots("gel-manicure", "jun", booking.date, [])).toEqual([]);
    expect(resolveAvailableStylist("gel-manicure", booking.date, "12:00", [])).toBe("celeste");
  });
  it("retains only the first-visit flag with appointment fields and drops recipient/contact data", () => {
    expect(
      parseStoredBookings(
        JSON.stringify([
          { ...booking, newClient: true, name: "Sample name", email: "test@example.com" },
        ]),
      ),
    ).toEqual([{ ...booking, newClient: true }]);
  });
  it("exports the selected appointment and duration in Calgary's calendar time zone", () => {
    const result = bookingCalendar(booking, new Date("2026-11-28T03:00:00Z"));
    expect(result).toContain("DTSTART;TZID=America/Edmonton:20261201T120000\r\n");
    expect(result).toContain("DTEND;TZID=America/Edmonton:20261201T130000\r\n");
    expect(result).toContain("SUMMARY:Demo: Signature Cut & Style — Velvet Glow Salon");
    expect(result).toContain("No real appointment.");
    expect(result).toContain("STATUS:TENTATIVE");
  });
  it("accepts the three requested gift values and rejects invalid custom amounts", () => {
    for (const amount of [50, 100, 250, 150.25])
      expect(giftCardSchema.safeParse({ amount, recipient: "", message: "" }).success).toBe(true);
    for (const amount of [0, -50, NaN, Infinity, 1001, 50.001])
      expect(giftCardSchema.safeParse({ amount, recipient: "", message: "" }).success).toBe(false);
  });
  it("validates contact and newsletter entries before showing a success state", () => {
    expect(
      contactSchema.safeParse({ name: "Guest", email: "invalid", message: "Hello" }).success,
    ).toBe(false);
    expect(
      contactSchema.safeParse({ name: " ", email: "guest@example.com", message: "Hello" }).success,
    ).toBe(false);
    expect(
      contactSchema.safeParse({ name: "Guest", email: "guest@example.com", message: "Hello" })
        .success,
    ).toBe(true);
    expect(newsletterSchema.safeParse("invalid").success).toBe(false);
  });
});
