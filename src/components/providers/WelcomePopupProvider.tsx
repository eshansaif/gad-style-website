"use client"

import { useWelcomePopup } from "@/hooks/useWelcomePopup"
import type React from "react"
import { WelcomePopup } from "../WelcomePopup"

export function WelcomePopupProvider({ children, popupBanner }: { children: React.ReactNode }) {
  const { isOpen, closePopup } = useWelcomePopup()

  return (
    <>
      {children}
      <WelcomePopup isOpen={isOpen} popupBanner={popupBanner} onClose={() => closePopup(true)} />
    </>
  )
}
