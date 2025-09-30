"use client";

import { Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function CouponCard() {
  return (
    <div className="bg-gradient-to-b from-cyan-500/20 to-blue-700/20 relative overflow-hidden rounded-xl h-fit">
      <div className="relative z-10 flex flex-col justify-between items-center h-full px-4 sm:px-6 md:px-10 py-6 text-center">
        {/* Top Content */}
        <div className="flex flex-col items-center">
          {/* Logo */}
          <div className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-white text-white rounded-full flex items-center justify-center mb-7 shadow-md">
            <Image alt="logo" width={100} height={100} src='/gadcheap-07.png' className="w-10"></Image>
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
                    ৳500
                  </div>
                  <div className="text-white text-sm opacity-90">
                    Coupon Pack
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
          <button className="w-full bg-[linear-gradient(330deg,rgba(18,3,244,1)_41%,rgba(38,217,253,1)_100%)] hover:opacity-95 text-white font-semibold py-2 sm:py-3 xl:py-3 rounded-full text-sm sm:text-base lg:text-lg">
            Join Free
          </button>
          <button className="w-full border border-cyan-700 bg-white hover:bg-cyan-50 text-cyan-800 font-semibold py-2 sm:py-3 xl:py-3 rounded-full text-sm sm:text-base lg:text-lg">
            Sign In
          </button>
        </div>
      </div>
    </div>
  );
}
