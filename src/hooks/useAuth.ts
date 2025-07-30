"use client";

import { useSession, signOut } from "next-auth/react";
import { useState } from "react";

export function useAuth() {
  const { data: session, status } = useSession();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  const logout = async () => {
    await signOut({ callbackUrl: "/" });
  };

  return {
    session,
    status,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated",
    user: session?.user,
    customer: session?.customer,
    accessToken: session?.accessToken,
    isAuthModalOpen,
    openAuthModal,
    closeAuthModal,
    logout,
  };
}
