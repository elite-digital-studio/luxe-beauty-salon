import { describe, expect, it } from "vitest";
import { receptionistDates, receptionistRequest } from "@/lib/receptionist";

const today = new Date(2026, 10, 28);

describe("simulated receptionist appointment requests", () => {
  it("offers future Tuesday–Saturday dates using the salon rules", () => {
    expect(receptionistDates("signature-cut", today)).toEqual([
      "2026-12-01",
      "2026-12-02",
      "2026-12-03",
      "2026-12-04",
      "2026-12-05",
    ]);
    expect(receptionistDates("unknown", today)).toEqual([]);
  });
  it("rejects past dates and closed days", () => {
    expect(receptionistRequest("signature-cut", "2026-11-27", "10:00", today)).toBeUndefined();
    expect(receptionistRequest("signature-cut", "2026-11-29", "10:00", today)).toBeUndefined();
  });
  it("rejects a slot when the full service would finish after closing", () => {
    expect(receptionistRequest("balayage", "2026-12-01", "16:30", today)).toBeUndefined();
    expect(receptionistRequest("balayage", "2026-12-01", "16:00", today)?.time).toBe("16:00");
  });
  it("resolves a compatible stylist and returns only fictional appointment fields", () => {
    expect(receptionistRequest("gel-manicure", "2026-12-01", "10:00", today)).toEqual({
      id: "simulated-receptionist-request",
      serviceId: "gel-manicure",
      stylistId: "celeste",
      date: "2026-12-01",
      time: "10:00",
    });
  });
});
