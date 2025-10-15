"use client"

import { useState } from "react"

export default function RatingStars({
  value,
  onChange,
}: {
  value: number | null
  onChange: (v: number) => void
}) {
  const [hover, setHover] = useState<number | null>(null)
  const stars = [1, 2, 3, 4, 5]
  return (
    <div className="flex items-center gap-1" role="radiogroup" aria-label="Rate resolution">
      {stars.map((s) => {
        const active = (hover ?? value ?? 0) >= s
        return (
          <button
            key={s}
            role="radio"
            aria-checked={(value ?? 0) === s}
            className={`h-6 w-6 ${active ? "text-yellow-500" : "text-muted-foreground"}`}
            onMouseEnter={() => setHover(s)}
            onMouseLeave={() => setHover(null)}
            onClick={() => onChange(s)}
          >
            {"★"}
          </button>
        )
      })}
    </div>
  )
}
