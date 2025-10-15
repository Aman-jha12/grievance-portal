import {
  listGrievances,
  getGrievanceById,
  submitGrievance,
  addAdminReply,
  setGrievanceStatus,
  addGrievanceRating,
  type GrievancePayload,
} from "@/lib/mock-api"

export const api = {
  listGrievances,
  getGrievanceById,
  submitGrievance: (payload: GrievancePayload) => submitGrievance(payload),
  addAdminReply,
  setGrievanceStatus,
  addGrievanceRating,
}

export type { GrievancePayload }
// INTEGRATION:
// - Clerk: pass authenticated user ID to create/list calls
// - OpenAI: call server action to tag/scrub payload before submit
// - Google Drive: index/search corpus via server routes
// - SES/Twilio: send email/SMS notifications on status/replies
