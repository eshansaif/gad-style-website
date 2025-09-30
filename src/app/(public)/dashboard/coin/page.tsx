"use client"

import { Calendar, CircleCheckBig, History, Lock, ShoppingBag, Star } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import { MdDone } from "react-icons/md"

export default function PickabooClub() {
  const [summaryExpanded, setSummaryExpanded] = useState(false)
  const [earnPointsExpanded, setEarnPointsExpanded] = useState(false)

  const currentPoints = 283000
  const balance = 2830
  const activeUntil = "30 Feb 2026"

  const services = [
    { name: "Hosting Coupon", icon: "🏠" },
    { name: "Cloud VPS Coupon", icon: "☁️" },
    { name: "Domain Coupon", icon: "🌐" },
    { name: "Comodo SSL Coupon", icon: "🔒" },
    { name: "Mail Hosting", icon: "✉️" },
    { name: "Cloud Hosting", icon: "💾" },
  ]

  const featuredCoupons = [
    {
      title: "Delivery Coupon",
      discount: "10%",
      price: "100tk",
      color: "bg-green-500",
      status: "Renewal",
      validUntil: "15 Dec 2025",
    },
    {
      title: "Basic Coupon",
      discount: "75%",
      price: "Rp 75k",
      color: "bg-blue-500",
      status: "New",
      validUntil: "15 Dec 2021",
    },
    {
      title: "Login Coupon",
      discount: "50%",
      price: "Rp 50k",
      color: "bg-blue-800",
      status: "New",
      validUntil: "15 Dec 2021",
    },
    {
      title: "Premium Coupon",
      discount: "50%",
      price: "Rp 50k",
      color: "bg-orange-500",
      status: "Renewal",
      validUntil: "15 Dec 2021",
    },
  ]

   const membershipTiers = [
    {
      name: "Basic",
      points: "0",
      img: '/bronze-medal.png',
      benefits: ["5% discount", "Basic support"],
      color: "bg-gray-100",
      textColor: "text-gray-700",
      active: false,
      completed: true, // Basic tier is completed since user is at Gold
    },
    {
      name: "Silver",
      points: "3,000",
      img: '/silver-medal.png',
      benefits: ["10% discount", "Priority support", "Free shipping"],
      color: "bg-gray-200",
      textColor: "text-gray-800",
      active: false,
      completed: true, // Silver tier is completed since user is at Gold
    },
    {
      name: "Gold",
      points: "15,000",
      img: '/gold-medal.png',
      benefits: ["15% discount", "24/7 support", "Exclusive offers"],
      color: "bg-yellow-400",
      textColor: "text-yellow-900",
      active: true,
      completed: true, // Current active tier
    },
    {
      name: "VIP",
      points: "30,000",
      img: '/vip-card.png',
      benefits: ["20% discount", "Personal manager", "Early access"],
      color: "bg-purple-500",
      textColor: "text-white",
      active: false,
      completed: false, // VIP tier is locked/upcoming
    },
  ];
const [hoveredTier, setHoveredTier] = useState(null);



  const getProgressWidth = () => {
    const activeTierIndex = membershipTiers.findIndex(tier => tier.active);
    if (activeTierIndex === -1) return '0%';
    return `${(activeTierIndex / (membershipTiers.length - 1)) * 100}%`;
  };
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
          {/* Your Points Card */}
          <div className="bg-white col-span-2 rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] rounded-lg flex items-center justify-center">
                <Star size={30} color="white"></Star>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Your Points Now:</p>
                <p className="text-3xl font-bold text-gray-900">{currentPoints.toLocaleString()}</p>
                <div className="flex gap-2 mt-2">
                  {/* <button className="px-4 py-1 bg-orange-500 text-white text-sm rounded-full hover:bg-orange-600 transition-colors">
                    Old Coupon
                  </button> */}

                  <div className="flex items-center justify-center">
                    <div>
                    <h2 className="font-semibold text-gray-900 text-sm flex items-center gap-1">Equal: <span className="font-medium text-xs text-gray-500">1504 credit</span></h2>
                  </div>
                
                  </div>


                </div>
              </div>
            </div>
          </div>

          {/* Merchandise Shop Card */}
          <div className="bg-white col-span-1 rounded-lg shadow-sm p-6 text-center">
           
            <div className="w-32 h-16 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] rounded-lg flex items-center justify-center mx-auto mb-2">
              <ShoppingBag size={35} color="white"></ShoppingBag>
            </div>
            <button className="px-7 py-1 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white text-sm rounded-md hover:bg-blue-600 transition-colors">
              Shop now
            </button>
          </div>

          {/* Active Points Period Card */}
         <div className="bg-white col-span-2 rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 18v1c0 1.1-.9 2-2 2H5c-1.1 0-2-.9-2-2V5c0-1.1.9-2 2-2h14c1.1 0 2 .9 2 2v1h-9c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2h9zm-9-2h10V8H12v8zm4-2.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                </svg>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-1">Your Credit Now:</p>
                <p className="text-3xl font-bold text-gray-900">500</p>
                <div className="flex gap-2 mt-2">
                  {/* <button className="px-4 py-1 bg-orange-500 text-white text-sm rounded-full hover:bg-orange-600 transition-colors">
                    Old Coupon
                  </button> */}
                  <button className="px-2 text-gray-500 text-xs hover:text-gray-600 flex items-center transition-colors gap-1">
                    <Calendar className="mb-0.5" color="black" size={15}></Calendar>
                    <span className="font-semibold text-sm text-gray-800">Exp in: </span>{activeUntil}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {services.map((service, index) => (
              <div key={index} className="text-center p-4 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">{service.icon}</span>
                </div>
                <p className="text-sm text-gray-700 font-medium">{service.name}</p>
              </div>
            ))}
          </div>
        </div> */}

        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      
      <div className="relative">
        {/* Progress Line */}
        <div className="absolute top-8 left-0 right-0 h-0.5 bg-gray-200 z-0"></div>
        <div 
          className="absolute top-8 left-0 h-0.5 bg-[linear-gradient(62deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] z-0 transition-all duration-500"
          style={{ width: getProgressWidth() }}
        ></div>

        <div className="relative z-10 flex justify-between items-start">
          {membershipTiers.map((tier, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center max-w-xs relative"
              onMouseEnter={() => setHoveredTier(index)}
              onMouseLeave={() => setHoveredTier(null)}
            >
              {/* Tooltip */}
              {hoveredTier === index && (
                <div className="absolute top-24 -right-72 transform -translate-x-1/2 -translate-y-full border bg-white text-black p-3 rounded-lg shadow-lg w-48 opacity-0 animate-fadeIn z-50 text-start">
                  <div className="text-sm font-semibold mb-2">{tier.name} Benefits:</div>
                  <div className="space-y-1">
                    {tier.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="text-xs">
                        • {benefit}
                      </div>
                    ))}
                  </div>
                  {/* Tooltip Arrow */}
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-white"></div>
                </div>
              )}

              {/* Step Circle with Image */}
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center mb-2 transition-all duration-300 cursor-pointer relative overflow-hidden
                  ${tier.active 
                    ? "bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] ring-4 ring-blue-200 animate-pulse border-2 border-blue-400" 
                    : tier.completed 
                      ? "bg-blue-100 hover:bg-blue-600" 
                      : "bg-gray-300 opacity-60 cursor-not-allowed"
                  }
                  ${!tier.completed && !tier.active ? 'pointer-events-none' : ''}
                `}
              >
                <Image
                unoptimized
                width={100}
                height={100}
                  src={tier.img}
                  alt={`${tier.name} tier`}
                  className={`w-10 h-10 rounded-full ${!tier.completed && !tier.active ? 'grayscale opacity-60' : ''}`}
                />
                
                {/* Completed Overlay */}
                {tier.completed && !tier.active && (
                  <div className="absolute inset-0 bg-green-400/80 bg-opacity-90 flex items-center justify-center rounded-full">
                    <CircleCheckBig color="white"></CircleCheckBig>
                  </div>
                )}
              </div>

              {/* Step Content */}
              <div className="text-center">
                <h3 className={`font-semibold text-base tracking-wider poppins transition-colors duration-300 flex items-center justify-center gap-1
                  ${tier.active 
                    ? "text-blue-600" 
                    : tier.completed 
                      ? "text-gray-700 hover:text-gray-900" 
                      : "text-gray-400"
                  }`}
                >
                  {tier.name}

                  {!tier.completed && !tier.active && (
                  <div>
                    <span className=" text-gray-500 opacity-60">
                      <Lock size={15}></Lock>
                    </span>
                  </div>
                )}
                </h3>
                <p className={`text-xs transition-colors duration-300
                  ${tier.active 
                    ? "text-blue-500" 
                    : tier.completed 
                      ? "text-gray-500" 
                      : "text-gray-400"
                  }`}
                >
                  {tier.points} points
                </p>

                

                {/* Locked Badge for upcoming tiers */}
                
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(-50%) translateY(-100%) translateY(-4px); }
          to { opacity: 1; transform: translateX(-50%) translateY(-100%); }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out forwards;
        }
        
        @keyframes pulse {
          0%, 100% { 
            border-color: rgb(96, 165, 250); 
            box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.3);
          }
          50% { 
            border-color: rgb(59, 130, 246); 
            box-shadow: 0 0 0 6px rgba(59, 130, 246, 0.4);
          }
        }
      `}</style>
    </div>

        {/* Featured Coupons */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Featured Coupons</h2>
            <button className="text-blue-500 text-sm hover:text-blue-600 transition-colors">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredCoupons.map((coupon, index) => (
              <div key={index} className={`${coupon.color} rounded-lg p-4 text-white relative overflow-hidden`}>
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-2">
                    <span
                      className={`px-2 py-1 text-xs rounded ${coupon.status === "New" ? "bg-white/20" : "bg-white/20"}`}
                    >
                      {coupon.status}
                    </span>
                    <span className="text-xs opacity-75">Until {coupon.validUntil}</span>
                  </div>
                  <h3 className="font-semibold mb-1">{coupon.title}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold">{coupon.discount}</span>
                    <span className="text-lg">{coupon.price}</span>
                  </div>
                </div>
                <div className="absolute -right-4 -bottom-4 w-16 h-16 bg-white/10 rounded-full"></div>
              </div>
            ))}
          </div>
        </div>

     

        <div className="space-y-4">
          {/* Points Summary */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <button
              onClick={() => setSummaryExpanded(!summaryExpanded)}
              className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
            >
              <h2 className="text-lg font-semibold text-gray-900">My Points Summary</h2>
              <svg
                className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${summaryExpanded ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              className={`transition-all duration-300 ease-in-out ${summaryExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} overflow-hidden`}
            >
              <div className="px-6 pb-6 border-t border-gray-100">
                <div className="pt-4">
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Total Points Earned</span>
                    <span className="font-semibold">{currentPoints.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-gray-600">Points Used</span>
                    <span className="font-semibold">0</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-t border-gray-100">
                    <span className="text-gray-900 font-semibold">Available Balance</span>
                    <span className="font-bold text-blue-600">{currentPoints.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* How to Earn */}
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <button
              onClick={() => setEarnPointsExpanded(!earnPointsExpanded)}
              className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
            >
              <h2 className="text-lg font-semibold text-gray-900">How to Earn Club Points</h2>
              <svg
                className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${earnPointsExpanded ? "rotate-180" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              className={`transition-all duration-300 ease-in-out ${earnPointsExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"} overflow-hidden`}
            >
              <div className="px-6 pb-6 border-t border-gray-100">
                <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600">🛒</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Make Purchases</p>
                        <p className="text-sm text-gray-600">Earn 1 point per $1 spent</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                        <span className="text-green-600">👥</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Refer Friends</p>
                        <p className="text-sm text-gray-600">Get 500 points per referral</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                        <span className="text-orange-600">📝</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Complete Surveys</p>
                        <p className="text-sm text-gray-600">Earn up to 100 points</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <span className="text-purple-600">🎉</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">Special Events</p>
                        <p className="text-sm text-gray-600">Bonus points during promotions</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
