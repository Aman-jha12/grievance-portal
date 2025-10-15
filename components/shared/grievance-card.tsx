"use client"

import StatusBadge from "./status-badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import type { Grievance } from "@/lib/types"

export default function GrievanceCard({ g, onView }: { g: Grievance; onView: (g: Grievance) => void }) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="flex-row items-start justify-between gap-3">
        <div>
          <CardTitle className="text-base">{g.title}</CardTitle>
          <div className="text-xs text-muted-foreground mt-1">{"#" + g.id}</div>
        </div>
        <StatusBadge status={g.status} />
      </CardHeader>
      <CardContent className="grid gap-3">
        <p className="text-sm text-muted-foreground line-clamp-2">{g.description}</p>
        <div className="flex flex-wrap gap-2">
          {g.tags.map((t) => (
            <span key={t} className="text-[11px] rounded-md bg-secondary px-2 py-1">
              {t}
            </span>
          ))}
        </div>
        <div className="flex justify-end">
          <Button size="sm" onClick={() => onView(g)}>
            View
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
