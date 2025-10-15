"use client"

import AppShell from "@/components/shared/app-shell"
import { useRecoilValue } from "recoil"
import { userAtom } from "@/state/atoms"
import Link from "next/link"

export default function ShellPage() {
  const user = useRecoilValue(userAtom)
  const role = user?.role || "user"

  return (
    <AppShell>
      <div className="grid gap-4">
        <div className="glass rounded-xl p-4">
          <h1 className="text-xl font-semibold">Welcome, {role === "admin" ? "Administrator" : "User"}</h1>
          <p className="mt-1 text-muted-foreground">This shell keeps the sidebar fixed. Choose a section below.</p>
        </div>

        {role === "admin" ? (
          <div className="grid gap-3 sm:grid-cols-2">
            <Link href="/admin/dashboard" className="rounded-xl border border-border bg-card p-4 hover:bg-card/80">
              Manage Grievances
            </Link>
            <Link href="/users/notifications" className="rounded-xl border border-border bg-card p-4 hover:bg-card/80">
              Notifications
            </Link>
          </div>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            <Link href="/users/dashboard" className="rounded-xl border border-border bg-card p-4 hover:bg-card/80">
              My Dashboard
            </Link>
            <Link
              href="/users/submit-grievance"
              className="rounded-xl border border-border bg-card p-4 hover:bg-card/80"
            >
              Submit Grievance
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  )
}
