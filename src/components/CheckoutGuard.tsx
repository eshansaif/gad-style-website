"use client";

import type React from "react";

import { useAuthGuard } from "@/hooks/useAuthGuard";
import { Loader2, ShoppingCart } from "lucide-react";

interface CheckoutGuardProps {
  children: React.ReactNode;
}

export default function CheckoutGuard({ children }: CheckoutGuardProps) {
  const { isAuthenticated, isLoading, requireAuth } = useAuthGuard({
    showPopup: true,
    showToast: true,
    message: "Please sign in to proceed with checkout",
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <p className="text-gray-600">Loading checkout...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
          <div className="mb-6">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-blue-100">
              <ShoppingCart className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            Sign in to Checkout
          </h3>
          <p className="text-gray-600 mb-6">
            Please sign in to your account to proceed with your purchase.
          </p>
          <button
            onClick={() =>
              window.dispatchEvent(new CustomEvent("openSignInModal"))
            }
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-md transition-colors"
          >
            Sign In to Continue
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
