"use client"

import { useSetRecoilState } from "recoil"
import { sessionUserAtom } from "@/state/atoms"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
const userAtom = sessionUserAtom

export default function LoginPage() {
  const setUser = useSetRecoilState(userAtom)
  const router = useRouter()

  const signInAs = (role: "admin" | "user") => {
    const email = role === "admin" ? "admin@univ.test" : "student@univ.test"
    // INTEGRATION (Clerk + Google): replace with Clerk's signInWithOAuth({ strategy: "oauth_google" })
    setUser({ email, role })
    router.replace(role === "admin" ? "/admin/dashboard" : "/users/dashboard")
  }

  return (
    <div className="mx-auto mt-12 max-w-md rounded-2xl glass p-6 shadow-xl">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-center text-2xl font-semibold">Sign in</h1>
        <p className="mt-2 text-center text-muted-foreground">Use Google to continue. For demo, pick a role below.</p>
        <div className="mt-6 grid gap-3">
          <button
            aria-label="Sign in with Google (demo admin)"
            className="inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-primary-foreground"
            onClick={() => signInAs("admin")}
          >
            Continue with Google · Admin (admin@univ.test)
          </button>
          <button
            aria-label="Sign in with Google (demo user)"
            className="inline-flex items-center justify-center rounded-lg border border-border bg-card px-4 py-2"
            onClick={() => signInAs("user")}
          >
            Continue with Google · User (student@univ.test)
          </button>
        </div>
      </motion.div>
    </div>
  )
}
