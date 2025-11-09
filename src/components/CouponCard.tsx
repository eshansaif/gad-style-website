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

export default function CouponCard() {
  const [coupon, setCoupon] = useState(null);
  const { data: session, status } = useSession();

  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API}/public/coupon-list/${userId}`,
          { cache: "no-cache" }
        );
        const data = await res.json();
        console.log(data);
        setCoupon(data?.data?.[0] || null);
      } catch (error) {
        console.error("Failed to fetch coupons:", error);
      }
    };

    fetchCoupons();
  }, [session]);

  console.log(coupon);
  const handleSignInClick = () => {
    window.dispatchEvent(new CustomEvent("openSignInModal"));
  };

  // Loading state
  if (status === "loading") {
    return <div className="text-center py-10">Loading...</div>;
  }

  // ✅ Logged-in view (Profile dashboard style)
  if (session && status === "authenticated") {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6 w-full max-w-md mx-auto h-[65vh]">
        {/* Profile Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-20 h-20 bg-blue-700 rounded-full flex items-center justify-center text-white font-semibold poppins text-2xl">
            {session?.user?.name?.charAt(0)?.toUpperCase() || "U"}
          </div>
          <h2 className="text-lg font-semibold mt-3">{session?.user?.name}</h2>
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full mt-1">
            🥇 V1 Member
          </span>
        </div>

       <div  className="mt-auto">
         {/* Top Menu */}
        <div className="grid grid-cols-4 gap-4 mb-6 text-center mt-16">
          <div className="flex flex-col items-center">
            <Mail className="w-6 h-6 text-yellow-500 mb-1" />
            <span className="text-xs font-medium text-gray-700">Messages</span>
          </div>
          <div className="flex flex-col items-center">
            <ShoppingBag className="w-6 h-6 text-orange-500 mb-1" />
            <span className="text-xs font-medium text-gray-700">Orders</span>
          </div>
          <div className="flex flex-col items-center">
            <Heart className="w-6 h-6 text-pink-500 mb-1" />
            <span className="text-xs font-medium text-gray-700">Favorites</span>
          </div>
          <div className="flex flex-col items-center">
            <TicketPercent className="w-6 h-6 text-green-500 mb-1" />
            <span className="text-xs font-medium text-gray-700">Coupons</span>
          </div>
        </div>

        {/* Order Status Row */}
        <div className="grid grid-cols-4 gap-3 text-center border-t border-gray-100 pt-4">
          <div className="flex flex-col items-center">
            <CreditCard className="w-6 h-6 text-blue-600 mb-1" />
            <span className="text-xs text-gray-700">To Pay</span>
          </div>
          <div className="flex flex-col items-center">
            <Truck className="w-6 h-6 text-blue-600 mb-1" />
            <span className="text-xs text-gray-700">To Ship</span>
          </div>
          <div className="flex flex-col items-center">
            <PackageCheck className="w-6 h-6 text-blue-600 mb-1" />
            <span className="text-xs text-gray-700">Shipped</span>
          </div>
          <div className="flex flex-col items-center">
            <MessageSquare className="w-6 h-6 text-blue-600 mb-1" />
            <span className="text-xs text-gray-700">To Review</span>
          </div>
        </div>
       </div>
      </div>
    );
  }

  // ❌ Not logged in → show original coupon card
  return (
    <div className="bg-gradient-to-b from-cyan-500/20 to-blue-700/20 relative overflow-hidden rounded-xl h-fit">
      <div className="relative z-10 flex flex-col justify-between items-center h-full px-4 sm:px-6 md:px-10 py-6 text-center">

        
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
          <h1 className="text-sm md:text-base xl:text-lg font-semibold text-black mb-10">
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
