import PolicyLayout from "@/components/policy-layout"
import type React from "react"


export default function PoliciesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <PolicyLayout>{children}</PolicyLayout>
}
