import {
  energOrderConfirmation,
  energOrderEmail,
  energOrderSchema,
  enquiryLimiter,
  handleEnquiry,
} from "@/lib/server/enquiry";

const limiter = enquiryLimiter();

/** enerG+ order requests: emailed to CONTACT_EMAIL_TO. Nothing is sold or charged here. */
export async function POST(request: Request) {
  return handleEnquiry(request, {
    kind: "energ-order",
    schema: energOrderSchema,
    toEmail: energOrderEmail,
    confirmEmail: energOrderConfirmation,
    deps: { env: process.env, limiter },
  });
}
