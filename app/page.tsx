"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  return (
    <div className="grid gap-6">
      <section className="rounded-xl border border-border bg-card p-6">
        <h1 className="text-balance text-2xl md:text-3xl font-semibold">Grievance Redressal Portal</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Submit, track, and resolve university grievances with transparency and speed. This demo uses mock APIs and can
          be wired to your production stack.
        </p>
        <div className="mt-5 flex items-center gap-3">
          <Button asChild>
            <Link href="/users/submit-grievance">Submit a Grievance</Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/users/dashboard">Open Dashboard</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/track-by-id">Track by ID</Link>
          </Button>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-medium">Fast submission</h3>
          <p className="text-sm text-muted-foreground mt-1">Simple form with auto-tagging and PII scrub.</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-medium">Transparent tracking</h3>
          <p className="text-sm text-muted-foreground mt-1">Status timeline with updates and rating on resolution.</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="font-medium">Admin analytics</h3>
          <p className="text-sm text-muted-foreground mt-1">Category trends and SLAs, ready for production APIs.</p>
        </div>
      </section>
    </div>
  )
}
