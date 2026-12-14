import { describe, expect, it } from "vitest";
import { z } from "zod";
import { isValidEmail } from "@/lib/email-check";

// The forms must accept exactly what the API accepts, or buyers hit a dead-end "try again".
describe("isValidEmail", () => {
  const cases = [
    "anna@example.com",
    "first.last+tag@gmail.com",
    "  padded@example.lv  ",
    "jürgen.müller@web.de",
    "anna@müller.de",
    "ali@şirket.com.tr",
    "john..doe@gmail.com",
    "first.last.@gmail.com",
    "user@gmail.com.",
    "user@gmail,com.lv",
    "no-at-sign.com",
  ];

  it.each(cases)("agrees with the server's z.email() for %s", (email) => {
    expect(isValidEmail(email)).toBe(z.email().max(254).safeParse(email.trim()).success);
  });
});
