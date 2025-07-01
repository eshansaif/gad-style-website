// import { Phone } from 'lucide-react';
// import Link from 'next/link';
// import React from 'react';
// import { CiLocationOn, CiPhone } from "react-icons/ci";

// const TopHeader = () => {
//     return (
//         <div className='bg-black text-white'>
//             <div className='py-1 w-11/12 mx-auto  flex justify-between items-center'>
//             <h3 className='text-sm font-medium'>Welcome to Gadget & Cheap</h3>

//             <div className='flex items-center gap-5'>
//                 <Link className='flex items-center gap-0.5' href='/'>
//             <CiLocationOn size={18}></CiLocationOn>
//                 <h2 className='text-sm'>Order Tracking</h2>
//             </Link>

//             <Link className='flex items-center gap-0.5' href='tel:+8801753486337'>

//             <CiPhone size={19}></CiPhone>
//             +8801753486337
//             </Link>
//             </div>
//         </div>
//         </div>
//     );
// };

// export default TopHeader;





"use client"

import { Shield, Headphones, Gift, Zap, X, ChevronDown } from "lucide-react"
import { CiLocationOn, CiPhone } from "react-icons/ci"
import Link from "next/link"
import { useState } from "react"

const TopHeader = () => {
  const [showPromoBanner, setShowPromoBanner] = useState(true)

  return (
    <>
      {showPromoBanner && (
        <div className="bg-gradient-to-r from-slate-900 via-blue-900/90 to-slate-900 relative overflow-hidden">
          {/* Subtle animated background */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent transform -skew-x-12 animate-pulse"></div>
          </div>

          <div className="relative z-10 py-1.5 lg:py-2">
            <div className="w-full max-w-7xl mx-auto px-4 flex items-center justify-between">
              {/* Left Side - Promotional Content */}
              <div className="flex items-center gap-3 lg:gap-6">
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Zap className="w-3 h-3 lg:w-4 lg:h-4 text-cyan-400 animate-pulse" />
                    <div className="absolute inset-0 w-3 h-3 lg:w-4 lg:h-4 text-cyan-400 animate-ping opacity-20"></div>
                  </div>
                  <span className="text-cyan-400 font-bold text-xs uppercase tracking-wider">Flash Sale</span>
                </div>

                <div className="hidden sm:flex items-center gap-2">
                  <span className="text-slate-200 font-semibold text-xs lg:text-sm">Hot Savings</span>
                  <div className="flex items-center gap-1">
                    <span className="text-cyan-400 font-bold text-sm lg:text-base">UP TO</span>
                    <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent font-black text-base lg:text-lg">
                      70% OFF
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Side - CTA and Close */}
              <div className="flex items-center gap-2">
                <Link
                  href="/flash-sale"
                  className="group relative bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-3 py-1.5 lg:px-4 lg:py-2 rounded-full font-bold text-xs transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-cyan-500/25 border border-cyan-400/20"
                >
                  <span className="relative z-10">
                    <span className="hidden sm:inline">SHOP NOW</span>
                    <span className="sm:hidden">SHOP</span>
                    <span className="ml-1 group-hover:translate-x-1 transition-transform duration-300 inline-block">
                      →
                    </span>
                  </span>
                </Link>

                <button
                  onClick={() => setShowPromoBanner(false)}
                  className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-white/10 transition-all duration-300"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-slate-800/95 backdrop-blur-sm border-b border-slate-700/50">
        <div className="w-full max-w-7xl mx-auto px-4 py-1.5">
          <div className="flex items-center justify-between">
            {/* Left Side - Your requested links */}
            <div className="flex items-center gap-5">
              <Link
                className="flex items-center gap-0.5 text-slate-300 hover:text-cyan-400 transition-colors duration-300"
                href="/"
              >
                <CiLocationOn size={18} />
                <h2 className="text-sm font-medium">Order Tracking</h2>
              </Link>

              <Link
                className="flex items-center gap-0.5 text-slate-300 hover:text-cyan-400 transition-colors duration-300"
                href="tel:+8801753486337"
              >
                <CiPhone size={19} />
                <span className="text-sm font-medium">+8801753486337</span>
              </Link>
            </div>

            {/* Right Side - Service Links */}
            <div className="flex items-center gap-1 lg:gap-3 ">
              {/* IP Protection */}
              <Link
                href="/ip-protection"
                className="group flex items-center gap-1 px-2 py-1 lg:px-2 lg:py-1.5 rounded-lg hover:bg-slate-700/50 transition-all duration-300"
              >
                <Shield className="w-3 h-3 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
                <span className="text-slate-300 group-hover:text-white text-xs font-medium transition-colors">
                  <span className="hidden xl:inline">IP Protection</span>
                  <span className="xl:hidden hidden lg:inline">IP</span>
                </span>
              </Link>

              {/* Buyer Protection */}
              <Link
                href="/buyer-protection"
                className="group flex items-center gap-1 px-2 py-1 lg:px-2 lg:py-1.5 rounded-lg hover:bg-slate-700/50 transition-all duration-300"
              >
                <div className="w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">✓</span>
                </div>
                <span className="text-slate-300 group-hover:text-white text-xs font-medium transition-colors">
                  <span className="hidden xl:inline">Buyer Protection</span>
                  <span className="xl:hidden hidden lg:inline">Buyer</span>
                </span>
              </Link>

              {/* Customer Service */}
              <Link
                href="/support"
                className="group flex items-center gap-1 px-2 py-1 lg:px-2 lg:py-1.5 rounded-lg hover:bg-slate-700/50 transition-all duration-300"
              >
                <Headphones className="w-3 h-3 text-green-400 group-hover:text-green-300 transition-colors" />
                <span className="text-slate-300 group-hover:text-white text-xs font-medium transition-colors">
                  <span className="hidden xl:inline">Customer Service</span>
                  <span className="xl:hidden hidden lg:inline">Help</span>
                </span>
              </Link>

              {/* Save More */}
              <Link
                href="/save-more"
                className="group flex items-center gap-1 px-2 py-1 lg:px-2 lg:py-1.5 rounded-lg hover:bg-slate-700/50 transition-all duration-300"
              >
                <Gift className="w-3 h-3 text-purple-400 group-hover:text-purple-300 transition-colors" />
                <span className="text-slate-300 group-hover:text-white text-xs font-medium transition-colors">
                  <span className="hidden xl:inline">Save more</span>
                  <span className="xl:hidden">Save</span>
                </span>
              </Link>

              {/* Language/Currency */}
              {/* <div className="group flex items-center gap-1 px-2 py-1 lg:px-2 lg:py-1.5 rounded-lg hover:bg-slate-700/50 transition-all duration-300 cursor-pointer">
                <div className="w-4 h-3 bg-gradient-to-r from-green-500 to-red-500 rounded-sm flex items-center justify-center">
                  <span className="text-white text-xs font-bold">BD</span>
                </div>
                <span className="text-slate-300 group-hover:text-white text-xs font-medium transition-colors">
                  BDT/EN
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400 group-hover:text-slate-300 transition-colors" />
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TopHeader
