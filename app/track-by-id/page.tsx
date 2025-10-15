"use client"

import useSWR from "swr"
import { jsonFetcher } from "@/lib/swr-fetcher"
import type { Grievance } from "@/lib/types"
import { useMemo, useState } from "react"
import StatusBadge from "@/components/shared/status-badge"

export default function TrackById() {
  const { data } = useSWR<Grievance[]>("/api/grievances", jsonFetcher)
  const [id, setId] = useState("")
  const match = useMemo(() => data?.find((g) => g.id.toLowerCase() === id.trim().toLowerCase()), [data, id])
  return (
    <div className="max-w-2xl">
      <h2 className="text-xl font-semibold">Track by ID</h2>
      <p className="text-sm text-muted-foreground mt-1">Paste your grievance ID to view its status timeline.</p>
      <div className="mt-4">
        <input
          className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
          placeholder="Enter Grievance ID, e.g., G-000101"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
      </div>
      {match && (
        <div className="mt-6 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">{match.title}</h3>
              <div className="text-xs text-muted-foreground">{"#" + match.id}</div>
            </div>
            <StatusBadge status={match.status} />
          </div>
          <ul className="mt-4 grid gap-3">
            {match.timeline.map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                <div>
                  <div className="font-medium">{t.action}</div>
                  <div className="text-xs text-muted-foreground">{new Date(t.ts).toLocaleString()}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
