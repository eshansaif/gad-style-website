"use client";

import type React from "react";

import Link from "next/link";
import { useAuthGuard } from "@/hooks/useAuthGuard";

interface AuthNavLinkProps {
  href: string;
  children: React.ReactNode;
  requireAuth?: boolean;
  className?: string;
}

export default function AuthNavLink({
  href,
  children,
  requireAuth = false,
  className = "",
}: AuthNavLinkProps) {
  const { requireAuth: checkAuth } = useAuthGuard();

  const handleClick = (e: React.MouseEvent) => {
    if (requireAuth && !checkAuth()) {
      e.preventDefault();
    }
  };

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
