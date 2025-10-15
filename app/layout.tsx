import type React from "react"
import type { Metadata } from "next"
import { GeistMono } from "geist/font/mono"
import { Manrope } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"
import { RecoilRoot } from "recoil";


import { ClientProviders } from "@/components/providers/client-providers"
import AppShell from "@/components/shared/app-shell"

export const metadata: Metadata = {
  title: "Grievance Redressal Portal",
  description: "University grievance redressal system",
  generator: "v0.app",
}

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="antialiased">
      <body className={`font-sans ${manrope.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <ClientProviders>
            <AppShell>{children}</AppShell>
          </ClientProviders>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
