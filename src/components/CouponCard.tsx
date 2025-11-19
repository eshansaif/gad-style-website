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
import Link from "next/link";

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
          <MenuItem href='/' icon={<Mail className="w-6 h-6 text-yellow-500" />} label="Messages" />
          <MenuItem href='/dashboard/my-orders' icon={<ShoppingBag className="w-6 h-6 text-orange-500" />} label="Orders" />
          <MenuItem href='/' icon={<Heart className="w-6 h-6 text-pink-500" />} label="Favorites" />
          <MenuItem href='/dashboard/my-coupon' icon={<TicketPercent className="w-6 h-6 text-green-500" />} label="Coupons" />
        </div>

        {/* Order Status Grid */}
        <div className="grid grid-cols-4 gap-3 text-center border-t border-gray-200 pt-4">
          <MenuItem href='/' icon={<CreditCard className="w-6 h-6 text-blue-600" />} label="To Pay" />
          <MenuItem href='/' icon={<Truck className="w-6 h-6 text-blue-600" />} label="To Ship" />
          <MenuItem href='/' icon={<PackageCheck className="w-6 h-6 text-blue-600" />} label="Shipped" />
          <MenuItem href='/' icon={<MessageSquare className="w-6 h-6 text-blue-600" />} label="To Review" />
        </div>
      </div>
    );
  }

  // 🔴 GUEST VIEW (NOT LOGGED IN)
  return (
    <div className="bg-gradient-to-b from-cyan-500/20 to-blue-700/20 relative overflow-hidden  rounded-xl h-fit">
      <div className="relative flex flex-col justify-between items-center h-full px-4 sm:px-6 md:px-10 py-6 text-center">

        
        {/* Top Content */}
        <div className="flex flex-col items-center">
          {/* Logo */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-white text-white rounded-full flex items-center justify-center mb-7 shadow-md">
            <Image
              alt="logo"
              width={100}
              height={100}
              src="/gadcheap-07.png"
              className="w-10"
            />
          </div>

          {/* Welcome Text */}
          <h1 className="text-sm md:text-base xl:text-lg font-semibold text-black mb-6">
            Welcome to Gadget Cheap
          </h1>

          {/* Coupon Banner */}
          <div className="w-full max-w-md">
            <div className="bg-[linear-gradient(330deg,rgba(18,3,244,1)_41%,rgba(38,217,253,1)_100%)] rounded-xs p-3 px-20 xl:px-4 xl:p-5 mb-4 relative overflow-hidden w-full">

               {/* Decorative edges */}
            
              <div className="absolute -left-3 top-4 -translate-y-1/2 w-4 md:h-3 h-3">
                <div className="w-full h-full bg-blue-100 rounded-r-full"></div>
              </div>
              <div className="absolute -left-3 top-8 -translate-y-1/2 w-4 md:h-3 h-3">
                <div className="w-full h-full bg-blue-100 rounded-r-full"></div>
              </div>
              <div className="absolute -left-3 top-12 -translate-y-1/2 w-4 md:h-3 h-3">
                <div className="w-full h-full bg-blue-100 rounded-r-full"></div>
              </div>
              <div className="absolute -left-3 top-16 -translate-y-1/2 w-4 md:h-3 h-3">
                <div className="w-full h-full bg-blue-100 rounded-r-full"></div>
              </div>
              <div className="absolute -left-3 top-20 -translate-y-1/2 w-4 md:h-3 h-3">
                <div className="w-full h-full bg-blue-100 rounded-r-full"></div>
              </div>
              

              {/* right side */}
              <div className="absolute -right-3 top-4 -translate-y-1/2 w-4 md:h-3 h-3">
                <div className="w-full h-full bg-blue-100 rounded-l-full"></div>
              </div>
              <div className="absolute -right-3 top-8 -translate-y-1/2 w-4 md:h-3 h-3">
                <div className="w-full h-full bg-blue-100 rounded-l-full"></div>
              </div>
              <div className="absolute -right-3 top-12 -translate-y-1/2 w-4 md:h-3 h-3">
                <div className="w-full h-full bg-blue-100 rounded-l-full"></div>
              </div>
              <div className="absolute -right-3 top-16 -translate-y-1/2 w-4 md:h-3 h-3">
                <div className="w-full h-full bg-blue-100 rounded-l-full"></div>
              </div>
              <div className="absolute -right-3 top-20 -translate-y-1/2 w-4 md:h-3 h-3">
                <div className="w-full h-full bg-blue-100 rounded-l-full"></div>
              </div>

              {/* Content */}
              <div className="flex items-center justify-between">
                <div className="flex-1 text-left">
                  <div className="text-white text-xl sm:text-xl lg:text-2xl font-semibold mb-1">
                    ৳{coupon?.amount || 0}
                  </div>
                  <div className="text-white text-sm opacity-90">
                    {coupon?.name || "Coupon Pack"}
                  </div>
                </div>
                <div>
                  <Button className="bg-blue-100 hover:bg-blue-200 text-blue-800 px-4 py-2 sm:px-5 sm:py-2 rounded-full text-sm sm:text-base font-medium">
                    Get Now
                  </Button>
                </div>
              </div>



            </div>
          </div>
        </div>


        {/* Bottom Buttons */}
        <div className="w-full max-w-md flex flex-col gap-3 mt-4">
          <button
            onClick={handleSignInClick}
            className="w-full bg-[linear-gradient(330deg,rgba(18,3,244,1)_41%,rgba(38,217,253,1)_100%)] hover:opacity-95 text-white font-semibold py-2 sm:py-3 xl:py-3 rounded-full text-sm sm:text-base lg:text-lg cursor-pointer"
          >
            Join Free
          </button>
          <button
            onClick={handleSignInClick}
            className="w-full border border-cyan-700 bg-white hover:bg-cyan-50 text-cyan-800 cursor-pointer font-semibold py-2 sm:py-3 xl:py-3 rounded-full text-sm sm:text-base lg:text-lg"
          >
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}

/* Reusable Menu Item Component */
function MenuItem({ icon, href, label }) {
  return (
    <Link href={href} className="flex flex-col items-center gap-1">
      {icon}
      <span className="text-xs font-medium text-gray-700">{label}</span>
    </Link>
  );
}
