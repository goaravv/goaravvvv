import { describe, expect, it } from "vitest";
import { webinar } from "./webinar";

describe("Webinar schedule and enrollment", () => {
  it("uses the supplied single date", () => { expect(webinar.date).toBe("03 Jan 2027"); });
  it("uses the supplied start time", () => { expect(webinar.time).toBe("08:00 PM"); });
  it("lasts 90 minutes", () => { expect(webinar.durationMinutes).toBe(90); });
  it("runs live on Zoom", () => { expect(webinar.platform).toBe("Zoom"); });
  it("costs 99 rupees", () => { expect(webinar.price).toBe(99); });
});
