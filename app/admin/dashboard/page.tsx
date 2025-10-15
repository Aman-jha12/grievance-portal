"use client"

import useSWR from "swr"
import { api, type Grievance } from "@/lib/api"
import AnalyticsChart from "@/components/shared/analytics-chart"

const fetcher = () => api.listGrievances()

export default function AdminDashboard() {
  const { data } = useSWR<Grievance[]>("grievances", fetcher)

  const byStatus =
    data?.reduce<Record<string, number>>((acc, g) => {
      acc[g.status] = (acc[g.status] || 0) + 1
      return acc
    }, {}) || {}

  const chartData = Object.entries(byStatus).map(([name, value]) => ({ name, value }))

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <AnalyticsChart title="Grievances by status" data={chartData} />
      <div className="rounded-xl border bg-card/60 backdrop-blur-md p-4 shadow-sm">
        <div className="text-sm font-medium">Quick actions</div>
        <ul className="mt-3 space-y-2 text-sm">
          <li className="rounded-lg border border-border p-3">Export latest data (mock)</li>
          <li className="rounded-lg border border-border p-3">Review escalations (mock)</li>
          <li className="rounded-lg border border-border p-3">Service health (mock)</li>
        </ul>
      </div>
    </div>
  )
}
