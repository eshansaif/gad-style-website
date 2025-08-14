"use client"

import type React from "react"

import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const policyData = {
  "terms-conditions": {
    title: "Terms & Conditions",
    icon: "📋",
    path: "/policy/terms-conditions",
  },
  "privacy-policy": {
    title: "Privacy Policy",
    icon: "🔒",
    path: "/policy/privacy-policy",
  },
  "warranty-policy": {
    title: "Warranty Policy",
    icon: "🛡️",
    path: "/policy/warranty-policy",
  },
  "return-refund": {
    title: "Return & Refund Policy",
    icon: "↩️",
    path: "/policy/return-refund",
  },
}

interface PolicyLayoutProps {
  children: React.ReactNode
}

export default function PolicyLayout({ children }: PolicyLayoutProps) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen w-10/12 mx-auto my-10">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-80 bg-white shadow-lg fixed h-full overflow-y-auto">
          <div className="p-6">
            <Link
              className="flex items-center font-semibold gap-1.5 p-1 justify-center mb-2 bg-blue-50 w-10 h-10 rounded-full text-blue-700"
              href="/"
            >
              <ArrowLeft size={18}></ArrowLeft>
            </Link>

            <nav className="space-y-2">
              {Object.entries(policyData).map(([key, section]) => (
                <Link
                  key={key}
                  href={section.path}
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-sm text-left transition-all duration-200 cursor-pointer ${
                    pathname === section.path
                      ? "bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
                  }`}
                >
                  <span className="text-lg">{section.icon}</span>
                  <span className="font-medium">{section.title}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="ml-80 flex-1">
          <div className="p-8 pt-0">{children}</div>
        </div>
      </div>
    </div>
  )
}
