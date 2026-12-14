import { regexes } from "zod/v4/core";

/**
 * The same email rule the server applies (`z.email()` in lib/server/enquiry.ts), so a form never
 * accepts an address the API will then reject with a generic error.
 */
export function isValidEmail(value: string): boolean {
  const email = value.trim();
  return email.length <= 254 && regexes.email.test(email);
}
