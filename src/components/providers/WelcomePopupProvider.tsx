"use client"

import type React from "react"
// import { WelcomePopup } from "@/components/ui/WelcomePopup"
// import { useWelcomePopup } from "@/hooks/useWelcomePopup"
import { WelcomePopup } from "../layout/WelcomePopup"
import { useWelcomePopup } from "@/src/hooks/useWelcomePopup"

export function WelcomePopupProvider({ children }: { children: React.ReactNode }) {
  const { isOpen, closePopup } = useWelcomePopup()

  return (
    <>
      {children}
      <WelcomePopup isOpen={isOpen} onClose={() => closePopup(true)} />
    </>
  )
}
