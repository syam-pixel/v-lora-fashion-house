import { describe, expect, it } from "vitest";

import { shippingFor } from "@/lib/pricing";

describe("shipping", () => {
  it("is free on orders above ₹1,999", () => {
    expect(shippingFor(2000)).toBe(0);
    expect(shippingFor(4499)).toBe(0);
  });

  it("is charged on orders of ₹1,999 or less", () => {
    expect(shippingFor(1999)).toBeGreaterThan(0);
    expect(shippingFor(999)).toBeGreaterThan(0);
  });
});
