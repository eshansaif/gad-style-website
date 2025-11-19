"use client";

import { useState, useEffect } from "react";

const WELCOME_POPUP_KEY = "welcome-popup-shown";
const POPUP_COOLDOWN_KEY = "welcome-popup-cooldown";

export function useWelcomePopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Only run on client side
    if (typeof window === "undefined") return;

    const checkShouldShow = () => {
      try {
        const hasShown = localStorage.getItem(WELCOME_POPUP_KEY);
        const cooldownTime = localStorage.getItem(POPUP_COOLDOWN_KEY);
        const now = Date.now();

        // If never shown, show it
        if (!hasShown) {
          setIsOpen(true);
          return;
        }

        // If cooldown exists and hasn't expired, don't show
        if (cooldownTime && now < Number.parseInt(cooldownTime)) {
          return;
        }

        // If cooldown expired, show again
        if (cooldownTime && now >= Number.parseInt(cooldownTime)) {
          setIsOpen(true);
          return;
        }
      } catch (error) {
        console.error("Error checking welcome popup state:", error);
      }
    };

    // Small delay to ensure page is loaded
    const timer = setTimeout(checkShouldShow, 2000);
    return () => clearTimeout(timer);
  }, []);

  const closePopup = (rememberChoice = true) => {
    setIsOpen(false);

    if (rememberChoice && typeof window !== "undefined") {
      try {
        localStorage.setItem(WELCOME_POPUP_KEY, "true");
        // Set cooldown for 24 hours (you can adjust this)
        const cooldownTime = Date.now() + 24 * 60 * 60 * 1000;
        localStorage.setItem(POPUP_COOLDOWN_KEY, cooldownTime.toString());
      } catch (error) {
        console.error("Error saving welcome popup state:", error);
      }
    }
  };

  const resetPopup = () => {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem(WELCOME_POPUP_KEY);
        localStorage.removeItem(POPUP_COOLDOWN_KEY);
        setIsOpen(true);
      } catch (error) {
        console.error("Error resetting welcome popup:", error);
      }
    }
  };

  return {
    isOpen,
    closePopup,
    resetPopup,
  };
}
