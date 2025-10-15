"use client"

import type React from "react"
import Header from "./header"

type AppShellProps = {
  children: React.ReactNode
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      {/* Shell layout: sidebar + main */}
      <div className="mx-auto flex w-full max-w-[1400px] gap-6 px-4 py-6 md:px-6 lg:px-8">
        {/* Sidebar */}
        <aside
          className="hidden w-64 shrink-0 md:block rounded-xl border border-border/60 bg-card/60 backdrop-blur supports-[backdrop-filter]:bg-card/50 shadow-sm"
          aria-label="Primary"
        >
         
        </aside>

        {/* Main area */}
        <main className="flex-1">
          <div className="sticky top-0 z-10 rounded-xl border border-border/60 bg-card/60 backdrop-blur supports-[backdrop-filter]:bg-card/50 shadow-sm">
            <Header />
          </div>
          <div className="mt-6">{children}</div>
        </main>
      </div>
    </div>
  )
}
