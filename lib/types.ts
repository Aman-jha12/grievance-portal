export type TimelineEntry = {
  ts: string
  action: string
  note?: string
}

export type GrievanceStatus = "Submitted" | "In Progress" | "Escalated" | "Resolved" | "Rejected"

export type Grievance = {
  id: string
  title: string
  description: string
  category: string
  status: GrievanceStatus
  created_at: string
  updated_at?: string
  tags: string[]
  attachments: string[]
  mode: "anonymous" | "loggedin"
  rating: number | null
  timeline: TimelineEntry[]
}
