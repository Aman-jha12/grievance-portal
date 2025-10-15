"use client"

import { useRecoilValue } from "recoil"
import { sessionUserAtom, type UserRole } from "@/state/atoms"
import { useRouter } from "next/navigation"
import { useEffect, type ReactNode } from "react"

export function RequireRole({
  children,
  role,
}: {
  children: ReactNode
  role?: Extract<UserRole, "admin" | "user">
}) {
  const session = useRecoilValue(sessionUserAtom)
  const router = useRouter()

  useEffect(() => {
    if (!session) {
      router.replace("/auth/login")
      return
    }
    if (role && session.role !== role) {
      router.replace("/auth/login")
    }
  }, [session, role, router])

  if (!session) return null
  if (role && session.role !== role) return null
  return <>{children}</>
}
