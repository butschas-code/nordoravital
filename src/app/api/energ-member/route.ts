import {
  energMemberConfirmation,
  energMemberEmail,
  energMemberSchema,
  enquiryLimiter,
  handleEnquiry,
} from "@/lib/server/enquiry";

const limiter = enquiryLimiter();

/** ECentra membership requests from the enerG+ pages, emailed to CONTACT_EMAIL_TO. */
export async function POST(request: Request) {
  return handleEnquiry(request, {
    kind: "energ-member",
    schema: energMemberSchema,
    toEmail: energMemberEmail,
    confirmEmail: energMemberConfirmation,
    deps: { env: process.env, limiter },
  });
}
