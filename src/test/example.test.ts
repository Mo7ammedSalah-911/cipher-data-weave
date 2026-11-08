import { describe, it, expect } from "vitest";
import { experiences } from "@/components/Experience";

describe("example", () => {
  it("should pass", () => {
    expect(true).toBe(true);
  });
});

describe("experience dates", () => {
  it("lists the eYouth internship from October through November 2026 for two months", () => {
    const eyouth = experiences.find((experience) => experience.title === "Business Intelligence & Data Analysis Trainee");
    expect(eyouth?.period).toBe("Oct 2026 – Nov 2026 · 2 mos");
  });
});
