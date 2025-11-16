"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  Mail,
  ShoppingBag,
  Heart,
  TicketPercent,
  CreditCard,
  Truck,
  PackageCheck,
  MessageSquare,
} from "lucide-react";
import { userId } from "@/app/(products)/products/[id]/layout";
import { getCoupons } from "@/lib/get-coupons";
import ProfileCardSkeleton from "./ProfileCardSkeleton";

export default function CouponCard() {
  const { data: session, status } = useSession();
  const [coupon, setCoupon] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const coupons = await getCoupons(userId);
      setCoupon(coupons?.[0] || null);
    };

    fetchData();
  }, [userId]);

  const handleSignInClick = () => {
    window.dispatchEvent(new CustomEvent("openSignInModal"));
  };

  // Loading state
  if (status === "loading") {
    return (
      <div className="text-center">
        <ProfileCardSkeleton />
      </div>
    );
  }

  // 🔵 AUTHENTICATED VIEW
  if (session && status === "authenticated") {
    return (
      <div
        className="
        bg-white rounded-xl border-2 border-blue-600 border-dotted 
        p-6 w-full shadow-sm mx-auto
        min-h-[380px] sm:min-h-[420px] md:min-h-[460px] lg:min-h-[500px]
        max-w-full md:max-w-lg xl:max-w-md
      "
      >
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-blue-700 rounded-full flex items-center justify-center text-white font-semibold poppins text-3xl">
            {session?.user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <h2 className="text-lg font-semibold mt-3">{session?.user?.name}</h2>
          <span className="text-xs text-gray-600 bg-gray-100 px-3 py-1 rounded-full mt-1">
            🥇 V1 Member
          </span>
        </div>

        {/* Main Grid Menu */}
        <div className="grid grid-cols-4 gap-4 mb-8 text-center">
          <MenuItem icon={<Mail className="w-6 h-6 text-yellow-500" />} label="Messages" />
          <MenuItem icon={<ShoppingBag className="w-6 h-6 text-orange-500" />} label="Orders" />
          <MenuItem icon={<Heart className="w-6 h-6 text-pink-500" />} label="Favorites" />
          <MenuItem icon={<TicketPercent className="w-6 h-6 text-green-500" />} label="Coupons" />
        </div>

        {/* Order Status Grid */}
        <div className="grid grid-cols-4 gap-3 text-center border-t border-gray-200 pt-4">
          <MenuItem icon={<CreditCard className="w-6 h-6 text-blue-600" />} label="To Pay" />
          <MenuItem icon={<Truck className="w-6 h-6 text-blue-600" />} label="To Ship" />
          <MenuItem icon={<PackageCheck className="w-6 h-6 text-blue-600" />} label="Shipped" />
          <MenuItem icon={<MessageSquare className="w-6 h-6 text-blue-600" />} label="To Review" />
        </div>
      </div>
    );
  }

  // 🔴 GUEST VIEW (NOT LOGGED IN)
  return (
    <div
      className="
      bg-gradient-to-b from-cyan-500/20 to-blue-700/20 
      relative overflow-hidden rounded-xl
      min-h-[380px] sm:min-h-[420px] md:min-h-[460px] lg:min-h-[500px]
      p-6 flex flex-col justify-between 
    "
    >
      <div className="flex flex-col items-center">
        {/* Logo */}
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-md mb-6">
          <Image alt="logo" width={100} height={100} src="/gadcheap-07.png" className="w-12" />
        </div>

        <h1 className="text-base sm:text-lg font-semibold text-black mb-8">Welcome to Gadget Cheap</h1>

        {/* Coupon Box */}
        <div className="w-full max-w-md">
          <div className="bg-gradient-to-br from-blue-600 to-cyan-400 rounded-md p-5 relative overflow-hidden">

            {/* Coupon Content */}
            <div className="flex items-center justify-between">
              <div className="flex-1 text-left">
                <div className="text-white text-2xl font-semibold mb-1">৳{coupon?.amount || 0}</div>
                <div className="text-white text-sm opacity-90">{coupon?.name || "Coupon Pack"}</div>
              </div>
              <Button className="bg-white text-blue-800 px-5 py-2 rounded-full font-medium hover:bg-blue-100">
                Get Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Buttons */}
      <div className="w-full max-w-md mx-auto flex flex-col gap-3 mt-6">
        <button
          onClick={handleSignInClick}
          className="w-full bg-gradient-to-br from-blue-700 to-cyan-500 text-white font-semibold py-3 rounded-full"
        >
          Join Free
        </button>
        <button
          onClick={handleSignInClick}
          className="w-full border border-cyan-700 bg-white text-cyan-800 font-semibold py-3 rounded-full hover:bg-cyan-100"
        >
          Sign In
        </button>
      </div>
    </div>
  );
}

/* Reusable Menu Item Component */
function MenuItem({ icon, label }) {
  return (
    <div className="flex flex-col items-center gap-1">
      {icon}
      <span className="text-xs font-medium text-gray-700">{label}</span>
    </div>
  );
}
