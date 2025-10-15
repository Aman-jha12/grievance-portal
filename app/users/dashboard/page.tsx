"use client"

import useSWR from "swr"
import GrievanceCard, { type Grievance } from "@/components/shared/grievance-card"
import { api } from "@/lib/api"
import { useMemo, useState } from "react"
import ModalFullView from "@/components/shared/modal-full-view"

const fetcher = () => api.listGrievances()

export default function UserDashboard() {
  const { data, isLoading, mutate } = useSWR<Grievance[]>("grievances", fetcher)
  const [q, setQ] = useState("")
  const [selected, setSelected] = useState<Grievance | null>(null)

  const filtered = useMemo(() => {
    if (!data) return []
    const query = q.trim().toLowerCase()
    if (!query) return data
    return data.filter(
      (g) =>
        g.id.toLowerCase().includes(query) ||
        g.title.toLowerCase().includes(query) ||
        g.tags.some((t) => t.toLowerCase().includes(query)),
    )
  }, [data, q])

  return (
    <div className="space-y-6">
      <div>
        <label className="sr-only" htmlFor="search">
          Search grievances
        </label>
        <input
          id="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by ID, title, or tag"
          className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm"
        />
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-32 animate-pulse rounded-xl bg-muted" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((g) => (
            <GrievanceCard key={g.id} g={g} onView={setSelected} />
          ))}
        </div>
      )}

      <ModalFullView
        grievance={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
        onUpdate={() => mutate()}
      />
    </div>
  )
}
