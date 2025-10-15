"use client"

import { useEffect } from "react"
import { useSetRecoilState } from "recoil"
import { userState } from "@/state/atoms"
import { useRouter } from "next/navigation"

export default function LogoutPage() {
  const setUser = useSetRecoilState(userState)
  const router = useRouter()

  useEffect(() => {
    setUser({ role: "user", loggedIn: false, name: "You" })
    router.replace("/auth/login")
  }, [router, setUser])

  return <div className="text-sm text-muted-foreground">Signing you out…</div>
}
