import { Badge } from "@/components/ui/badge"
import type { GrievanceStatus } from "@/lib/types"

export default function StatusBadge({ status }: { status: GrievanceStatus }) {
  const tone: Record<GrievanceStatus, "default" | "secondary" | "destructive" | "outline"> = {
    Submitted: "secondary",
    "In Progress": "default",
    Escalated: "destructive",
    Resolved: "outline",
    Rejected: "destructive",
  }
  return <Badge variant={tone[status]}>{status}</Badge>
}
