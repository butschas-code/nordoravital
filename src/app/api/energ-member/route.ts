import {
  energMemberConfirmation,
  energMemberCrmLead,
  energMemberEmail,
  energMemberSchema,
  enquiryLimiter,
  handleEnquiry,
} from "@/lib/server/enquiry";

const limiter = enquiryLimiter();

/** ECentra membership requests from the enerG+ pages, emailed to CONTACT_EMAIL_TO and recorded in Orbit CRM. */
export async function POST(request: Request) {
  return handleEnquiry(request, {
    kind: "energ-member",
    schema: energMemberSchema,
    toEmail: energMemberEmail,
    confirmEmail: energMemberConfirmation,
    crmLead: energMemberCrmLead,
    deps: { env: process.env, limiter },
  });
}
