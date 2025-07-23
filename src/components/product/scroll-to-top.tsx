"use client"

import { memo } from "react"
import { Button } from "@/components/ui/button"
import { ArrowUp } from "lucide-react"

export const ScrollToTop = memo(function ScrollToTop() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <Button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-200"
      size="icon"
    >
      <ArrowUp className="h-5 w-5" />
    </Button>
  )
})
