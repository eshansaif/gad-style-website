"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

interface UseAuthGuardOptions {
  redirectTo?: string;
  showPopup?: boolean;
  showToast?: boolean;
  message?: string;
}

export function useAuthGuard(options: UseAuthGuardOptions = {}) {
  const { data: session, status } = useSession();
  const router = useRouter();

  const {
    redirectTo,
    showPopup = true,
    showToast = true,
    message = "Please sign in to continue",
  } = options;

  const requireAuth = () => {
    if (status === "loading") return false;

    if (status === "unauthenticated") {
      if (showToast) {
        toast.error(message);
      }

      if (showPopup) {
        window.dispatchEvent(new CustomEvent("openSignInModal"));
      } else if (redirectTo) {
        router.push(redirectTo);
      }

      return false;
    }

    return true;
  };

  const isAuthenticated = status === "authenticated";
  const isLoading = status === "loading";

  return {
    isAuthenticated,
    isLoading,
    user: session?.user,
    customer: session?.customer,
    requireAuth,
    session,
  };
}
