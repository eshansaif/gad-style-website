"use client"

import type React from "react"

import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Header } from "@/src/components/layout/Header"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === "loading") return // Still loading
    if (!session) router.push("/auth/signin")
  }, [session, status, router])

  if (status === "loading") {
    return <div>Loading...</div>
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex">
        <aside className="w-64 border-r bg-muted/50 p-6">
          <nav className="space-y-2">
            <a href="/dashboard" className="block px-3 py-2 rounded-md hover:bg-muted">
              Dashboard
            </a>
            <a href="/dashboard/orders" className="block px-3 py-2 rounded-md hover:bg-muted">
              Orders
            </a>
            <a href="/dashboard/settings" className="block px-3 py-2 rounded-md hover:bg-muted">
              Settings
            </a>
          </nav>
        </aside>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
