"use client"

import { useRecoilState } from "recoil"
import { notificationsAtom } from "@/state/atoms"
import AppShell from "@/components/shared/app-shell"
import { motion } from "framer-motion"

export default function NotificationsPage() {
  const [items, setItems] = useRecoilState(notificationsAtom)

  const markAsRead = (id: string) => setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))

  return (
    <AppShell>
      <div className="glass rounded-xl p-4 shadow-lg">
        <h1 className="text-xl font-semibold">Notifications</h1>
        <div className="mt-4 space-y-3">
          {items.map((n, idx) => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="rounded-lg border border-border bg-card/70 p-3"
              role="status"
              aria-live="polite"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm text-foreground">{n.message}</p>
                {!n.read && (
                  <button
                    className="rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground"
                    onClick={() => markAsRead(n.id)}
                  >
                    Mark read
                  </button>
                )}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">{new Date(n.createdAt).toLocaleString()}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </AppShell>
  )
}
