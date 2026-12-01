import { describe, expect, it } from "vitest";
import {
  availableAnySlots,
  availableSlots,
  resolveAvailableStylist,
  parseStoredBookings,
  type DemoBooking,
  edmontonToday,
  stylistOffers,
} from "@/lib/booking";
import {
  bookingCalendar,
  bookingPrice,
  CANCELLATION_NOTICE_HOURS,
  DEMO_DEPOSIT_CAD,
  GIFT_CARD_AMOUNTS,
  SALON,
  contactSchema,
  giftCardSchema,
  newsletterSchema,
  priceForLevel,
} from "@/lib/salon-experience";

const booking: DemoBooking = {
  id: "test-appointment",
  serviceId: "signature-cut",
  stylistId: "celeste",
  date: "2026-12-01",
  time: "12:00",
};
describe("Luxe Beauty conversion rules", () => {
  it("applies 15% off the selected stylist's service for a new client's first visit", () => {
    expect(bookingPrice("signature-cut", "celeste", true)).toEqual({
      subtotal: 109,
      discount: 16.35,
      total: 92.65,
    });
    expect(bookingPrice("signature-cut", "celeste", false)).toEqual({
      subtotal: 109,
      discount: 0,
      total: 109,
    });
  });
  it("uses increasing Stylist, Senior and Director rates for hair services", () => {
    expect([
      priceForLevel(95, "Stylist"),
      priceForLevel(95, "Senior"),
      priceForLevel(95, "Director"),
    ]).toEqual([95, 109, 124]);
    expect(bookingPrice("gel-manicure", "jun", false).total).toBe(60);
  });
  it("requires 24-hour cancellation notice", () => {
    expect(CANCELLATION_NOTICE_HOURS).toBe(24);
  });
  it("matches any stylist only to the requested specialty and an unoccupied slot", () => {
    expect(availableAnySlots("signature-cut", booking.date, [booking])).not.toContain("12:00");
    expect(
      resolveAvailableStylist("signature-cut", booking.date, "12:00", [booking]),
    ).toBeUndefined();
    expect(resolveAvailableStylist("signature-cut", booking.date, "13:00", [booking])).toBe(
      "celeste",
    );
    expect(availableSlots("gel-manicure", "noor", booking.date, [])).toEqual([]);
    expect(resolveAvailableStylist("gel-manicure", booking.date, "12:00", [])).toBe("jun");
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
  it("exports the selected appointment and duration in Edmonton's calendar time zone", () => {
    const result = bookingCalendar(booking, new Date("2026-11-28T03:00:00Z"));
    expect(result).toContain("DTSTART;TZID=America/Edmonton:20261201T120000\r\n");
    expect(result).toContain("DTEND;TZID=America/Edmonton:20261201T130000\r\n");
    expect(result).toContain("SUMMARY:Demo: Signature Cut & Style: Luxe Beauty Salon");
    expect(result).toContain("No real appointment.");
    expect(result).toContain("STATUS:TENTATIVE");
  });
  it("accepts the three requested gift values and rejects invalid custom amounts", () => {
    for (const amount of [50, 100, 150, 150.25])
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

describe("Luxe brief business rules", () => {
  it("keeps the deposit at $25", () => {
    expect(DEMO_DEPOSIT_CAD).toBe(25);
  });
  it("offers $50, $100 and $150 gift cards", () => {
    expect(GIFT_CARD_AMOUNTS).toEqual([50, 100, 150]);
  });
  it("offers Amélie for colour", () => {
    expect(stylistOffers("amelie", "balayage")).toBe(true);
    expect(stylistOffers("amelie", "signature-cut")).toBe(false);
  });
  it("offers Céleste for cuts and styling", () => {
    expect(stylistOffers("celeste", "signature-cut")).toBe(true);
    expect(stylistOffers("celeste", "blowout")).toBe(true);
    expect(stylistOffers("celeste", "gel-manicure")).toBe(false);
  });
  it("offers Jun for nails", () => {
    expect(stylistOffers("jun", "gel-manicure")).toBe(true);
    expect(stylistOffers("jun", "glow-facial")).toBe(false);
  });
  it("offers Noor for skin", () => {
    expect(stylistOffers("noor", "glow-facial")).toBe(true);
    expect(stylistOffers("noor", "balayage")).toBe(false);
  });
  it("keeps the sample Edmonton phone and email", () => {
    expect(SALON.phone).toBe("(780) 555-0164");
    expect(SALON.phoneHref).toBe("tel:+17805550164");
    expect(SALON.email).toBe("hello@luxebeautysalon.example");
  });
  it("uses Old Strathcona without a street address or postal code", () => {
    expect(SALON.location).toBe("Old Strathcona, Edmonton, Alberta");
    expect(Object.keys(SALON)).not.toContain("address");
  });
  it("uses the Edmonton date across midnight in UTC", () => {
    const local = edmontonToday(new Date("2026-12-02T04:00:00Z"));
    expect([local.getFullYear(), local.getMonth() + 1, local.getDate()]).toEqual([2026, 12, 1]);
  });
});
