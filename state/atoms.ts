import { atom } from "recoil"

export type UserRole = "admin" | "user"
export type SessionUser = { email: string; name: string; role: UserRole } | null

export type NotificationItem = {
  id: string
  message: string
  type: "resolved" | "reply" | "system"
  read: boolean
  createdAt: string
}

// Session user for RBAC and header profile
export const sessionUserAtom = atom<SessionUser>({
  key: "sessionUserAtom",
  default: null,
})

// Notifications with dummy data for preview
export const notificationsAtom = atom<NotificationItem[]>({
  key: "notificationsAtom",
  default: [
    {
      id: "n1",
      message: "Your grievance #G-000101 has been resolved.",
      type: "resolved",
      read: false,
      createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    },
    {
      id: "n2",
      message: "Admin replied to your grievance #G-000102.",
      type: "reply",
      read: false,
      createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    },
    {
      id: "n3",
      message: "System notice: Scheduled maintenance tonight.",
      type: "system",
      read: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    },
  ],
})
