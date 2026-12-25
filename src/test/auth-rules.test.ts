import { describe, expect, it } from "vitest";

import { authMessage, passwordProblem } from "@/lib/auth-rules";

describe("password rules", () => {
  it("rejects a password shorter than 8 characters", () => {
    expect(passwordProblem("1234567")).not.toBeNull();
  });

  it("accepts a password of 8 characters", () => {
    expect(passwordProblem("12345678")).toBeNull();
  });

  it("rejects a repeated password that differs", () => {
    expect(passwordProblem("12345678", "12345679")).not.toBeNull();
    expect(passwordProblem("12345678", "12345678")).toBeNull();
  });
});

describe("sign-in messages", () => {
  it("never shows a raw error for an unknown failure", () => {
    expect(authMessage({ code: "something_new" })).toBe("Something went wrong. Please try again.");
  });
});
