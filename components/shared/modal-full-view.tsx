"use client"

import type { Grievance } from "@/components/shared/grievance-card"
import { useState } from "react"
import { api } from "@/lib/api"

export default function ModalFullView({
  grievance,
  open,
  onClose,
  onUpdate,
}: {
  grievance: Grievance | null
  open: boolean
  onClose: () => void
  onUpdate?: (g: Grievance) => void
}) {
  const [rating, setRating] = useState<number | null>(null)
  if (!grievance) return null

  const canRate = grievance.status === "Resolved" && grievance.rating == null

  const handleRate = async () => {
    if (!rating) return
    const updated = await api.updateGrievance(grievance.id, { rating })
    onUpdate?.(updated as Grievance)
  }

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="grievance-title"
    >
      <div
        className={`absolute inset-0 bg-black/30 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />
      <div
        className={`absolute left-1/2 top-1/2 w-[min(720px,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-xl border border-border bg-card p-5 shadow-xl transition ${
          open ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs text-muted-foreground">#{grievance.id}</div>
            <h3 id="grievance-title" className="text-xl font-semibold">
              {grievance.title}
            </h3>
          </div>
          <button onClick={onClose} className="text-sm text-muted-foreground hover:text-foreground">
            Close
          </button>
        </div>

        <p className="mt-3 text-sm">{grievance.description}</p>

        {grievance.attachment && (
          <div className="mt-4">
            <img
              src={grievance.attachment || "/placeholder.svg"}
              alt="Attached evidence"
              className="max-h-56 rounded-lg border object-contain"
            />
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          {grievance.tags.map((t) => (
            <span key={t} className="rounded bg-muted px-2 py-1">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <h4 className="text-sm font-medium">Timeline</h4>
          <ol className="mt-2 space-y-2">
            {grievance.timeline.map((i, idx) => (
              <li key={idx} className="flex items-center gap-3 text-sm">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
                <span className="text-muted-foreground">{new Date(i.ts).toLocaleString()}</span>
                <span>— {i.action}</span>
              </li>
            ))}
          </ol>
        </div>

        {canRate && (
          <div className="mt-6 rounded-lg border border-border p-4">
            <div className="text-sm font-medium">Rate the resolution</div>
            <div className="mt-2 flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setRating(n)}
                  className={`h-9 w-9 rounded-full border ${
                    rating === n ? "bg-primary text-primary-foreground" : "bg-card"
                  }`}
                  aria-pressed={rating === n}
                >
                  {n}
                </button>
              ))}
              <button
                onClick={handleRate}
                className="ml-2 inline-flex items-center rounded-lg bg-primary px-3 py-1.5 text-sm text-primary-foreground"
              >
                Submit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
