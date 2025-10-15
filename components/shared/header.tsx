"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Bell, User2 } from "lucide-react"
import { useRecoilState, useRecoilValue } from "recoil"
import { notificationsAtom, sessionUserAtom } from "@/state/atoms"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

export default function Header() {
  const pathname = usePathname()
  const [notifications, setNotifications] = useRecoilState(notificationsAtom)
  const unread = notifications.filter((n) => !n.read).length
  const session = useRecoilValue(sessionUserAtom)
  const router = useRouter()

  if (pathname?.startsWith("/auth")) return null

  const handleLogout = () => {
    // INTEGRATION: Call Clerk signOut(); clear local state
    localStorage.clear()
    sessionStorage.clear()
    router.replace("/auth/login")
  }

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/70 backdrop-blur">
      <div className="mx-auto flex max-w-screen-2xl items-center justify-between px-6 py-3">
        <Link href="/" className="font-semibold">
          Grievance Portal
        </Link>

        <nav className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link href="/users/dashboard" className="hover:text-foreground">
            User Dashboard
          </Link>
          <Link href="/admin/dashboard" className="hover:text-foreground">
            Admin
          </Link>
          <Link href="/track-by-id" className="hover:text-foreground">
            Track by ID
          </Link>

          <div className="flex items-center gap-2">
            <Link href="/users/notifications" aria-label="Notifications" className="relative inline-flex">
              <Bell className="h-5 w-5" aria-hidden />
              {unread > 0 && (
                <span
                  aria-label={`${unread} unread notifications`}
                  className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] text-primary-foreground"
                >
                  {unread}
                </span>
              )}
            </Link>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Profile menu">
                  <User2 className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="text-sm">
                  {session ? (
                    <div>
                      <div className="font-medium">{session.name}</div>
                      <div className="text-xs text-muted-foreground">{session.email}</div>
                      <div className="text-xs mt-1">Role: {session.role === "admin" ? "Admin" : "User"}</div>
                    </div>
                  ) : (
                    "Not signed in"
                  )}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={markAllRead}>Mark all notifications read</DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/users/notifications")}>
                  Open notifications
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {session ? (
                  <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600">
                    Logout
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem onClick={() => router.push("/auth/login")}>Login</DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </nav>
      </div>
    </header>
  )
}
