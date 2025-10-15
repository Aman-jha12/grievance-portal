"use client"

import type React from "react"

import { RecoilRoot } from "recoil"
import Link from "next/link"
import { Suspense } from "react"

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <RecoilRoot>
      <div className="min-h-dvh flex bg-background">
        <aside className="hidden md:flex w-64 flex-col border-r border-border bg-sidebar">
          <div className="px-5 py-4">
            <Link href="/" className="font-semibold text-lg text-sidebar-foreground">
              Grievance Portal
            </Link>
            <p className="text-sm text-muted-foreground mt-1">University Redressal</p>
          </div>
          <nav className="px-3 py-2 flex-1">
            <ul className="grid gap-1 text-sm">
              <li>
                <Link
                  href="/users/dashboard"
                  className="block px-3 py-2 rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href="/users/submit-grievance"
                  className="block px-3 py-2 rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  Submit Grievance
                </Link>
              </li>
              <li>
                <Link
                  href="/track-by-id"
                  className="block px-3 py-2 rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  Track by ID
                </Link>
              </li>
              <li className="mt-4 text-xs uppercase text-muted-foreground px-3">Admin</li>
              <li>
                <Link
                  href="/admin/dashboard"
                  className="block px-3 py-2 rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  Analytics
                </Link>
              </li>
            </ul>
          </nav>
          <div className="px-5 py-3 text-xs text-muted-foreground">Built with care • v0</div>
        </aside>
        <div className="flex-1 flex flex-col">
          <header className="sticky top-0 z-30 border-b border-border bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/60">
            <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="md:hidden">
                  <Link href="/" className="font-semibold">
                    Grievance Portal
                  </Link>
                </div>
                <nav className="hidden md:flex items-center gap-6 text-sm">
                  <Link href="/users/dashboard" className="hover:text-primary">
                    Dashboard
                  </Link>
                  <Link href="/users/submit-grievance" className="hover:text-primary">
                    Submit
                  </Link>
                  <Link href="/track-by-id" className="hover:text-primary">
                    Track
                  </Link>
                </nav>
              </div>
              <div className="flex items-center gap-2">
                <Suspense fallback={<div>Loading...</div>}>
                  <input
                    placeholder="Search by ID..."
                    className="h-9 w-48 md:w-64 rounded-md border border-input bg-background px-3 text-sm outline-none ring-0 focus-visible:ring-2 focus-visible:ring-ring/40"
                  />
                </Suspense>
              </div>
            </div>
          </header>
          <main className="flex-1">
            <div className="mx-auto max-w-7xl p-4 md:p-6">{children}</div>
          </main>
        </div>

        {/* Chatbot FAB */}
        <button
          aria-label="Open Admin Chatbot"
          className="fixed bottom-5 right-5 h-12 w-12 rounded-full bg-primary text-primary-foreground shadow-lg hover:opacity-90"
          onClick={() => window.dispatchEvent(new CustomEvent("open-chatbot"))}
        >
          {"💬"}
        </button>
      </div>
    </RecoilRoot>
  )
}

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Shell>{children}</Shell>
    </Suspense>
  )
}
