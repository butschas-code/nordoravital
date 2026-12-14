import {
  energOrderConfirmation,
  energOrderCrmLead,
  energOrderEmail,
  energOrderSchema,
  enquiryLimiter,
  handleEnquiry,
} from "@/lib/server/enquiry";

const limiter = enquiryLimiter();

/** enerG+ order requests: emailed to CONTACT_EMAIL_TO and recorded in Orbit CRM. Nothing is sold or charged here. */
export async function POST(request: Request) {
  return handleEnquiry(request, {
    kind: "energ-order",
    schema: energOrderSchema,
    toEmail: energOrderEmail,
    confirmEmail: energOrderConfirmation,
    crmLead: energOrderCrmLead,
    deps: { env: process.env, limiter },
  });
}
