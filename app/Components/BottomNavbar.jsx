// "use client";
// import Link from "next/link";
// import React, { useEffect, useRef, useState } from "react";
// import { CgProfile } from "react-icons/cg";
// import { LogIn, NotebookPen, ShoppingCart } from "lucide-react";
// import { House } from "lucide-react";
// import { Gift } from "lucide-react";
// import useStore from "../CustomHooks/useStore";
// import Image from "next/image";
// import loginLogo from "../../public/user.jpg";


// const BottomNavbar = ({ data, openCart, setOpenCart, setIsLoginModal }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [isHovered, setIsHovered] = useState(false);
//   const categoryRef = useRef(null);
//   const [showCategory, setShowCategory] = useState(false);
 
//   const [loggedInUser, setLoggedInUser] = useState(null);
//   const { getCartItems, refetch, setRefetch } = useStore();
//   const handleCategoryClose = (event) => {
//     if (categoryRef.current && !categoryRef.current.contains(event.target)) {
//       setShowCategory(false);
//     }
//   };

//   const user = typeof window !== "undefined" ? localStorage.getItem("user") : null

//   useEffect(() => {
//     document.addEventListener("click", handleCategoryClose);
//     return () => document.removeEventListener("click", handleCategoryClose);
//   }, []);

//   // const handleMobileCategory = () => {
//   //     setIsHovered(!isHovered)
//   // }
//   useEffect(() => {
//     if (typeof window !== "undefined") {
//       const user = JSON.parse(localStorage.getItem("user"));
//       if (user) {
//         setLoggedInUser(user);
//       }
//     }
//   }, []);

//   useEffect(() => {
//     getCartItems();
//     if (refetch) {
//       getCartItems();
//       setRefetch(false);
//     }
//   }, [refetch, getCartItems, setRefetch]);

//   const items = getCartItems();
//   const total = items?.reduce((acc, curr) => (acc += curr.quantity), 0) || 0;

//   return (
//     <div className="relative bg-black">
//       {/* desktop menu */}

//       <div className="w-11/12 mx-auto text-white flex items-center gap-10">
//         <h1 className="  py-1">
//         All Categories
//       </h1>
//       <hr className="h-4 border" />

//       <h4>Just for you</h4>
//       <h4>Flash sale</h4>
//       <h4>Fashion</h4>
//       <h4>Gadget</h4>
//       <h4>New Arrivval</h4>
//       </div>
      

//       {/* mobile & tablet menu */}
//       <div className="relative">
//         <div className="fixed border-t -bottom-1 left-0 right-0 bg-[#f9f9f9] pt-1 z-50 shadow-lg lg:hidden">
//           <div className="flex justify-around items-center py-2">
//             <Link
//               href="/"
//               className="flex flex-col items-center text-sm text-[#115e59]"
//             >
//               <House className="text-2xl" />
//               <span className="text-black">Home</span>
//             </Link>

//             <Link
//               href="/offer"
//               className="flex flex-col items-center text-sm text-[#115e59]"
//             >
//               <Gift className="text-2xl" />
//               <span className="text-black">Offers</span>
//             </Link>

//             <Link
//             href='/cart'
              
//               className="flex flex-col items-center text-sm text-[#115e59]"
//             >
//               <div>
//                 <ShoppingCart className="text-2xl" />
//                 <p className="bg-[#115e59] z-[900] h-fit text-[#ffffff] w-fit px-1 text-xs rounded-full absolute top-2">
//                   {total}
//                 </p>
//               </div>
//               <span className="text-black">Cart</span>
//             </Link>
//             {user ? (
//               <Link
//                 href="/profileDashboard"
//                 className="flex flex-col items-center text-sm text-[#115e59]"
//               >
//                 <Image
//                   unoptimized
//                   className="border-2 p-0.5 border-[#115e59] rounded-full"
//                   src={loginLogo}
//                   alt="navLogo"
//                   width={30}
//                   height={30}
//                 />
//                 <span className="text-black">Account</span>
//               </Link>
//             ) : (
//               <Link 
//               href="/login"
               
//                 className="flex flex-col items-center text-sm text-[#115e59] cursor-pointer"
//               >
//                 <LogIn className="text-2xl" />
//                 <span className="text-black">Login</span>
//               </Link>
//             )}
//           </div>
//         </div>
//         {isOpen && (
//           <div className="bg-white flex flex-col space-y-3 text-white p-5 transition ease-in-out">
//             {data?.data.slice(0, 7).map((item, idx) => {
//               return (
//                 <Link
//                   key={idx}
//                   onClick={() => setIsOpen(false)}
//                   href={`/category/${encodeURIComponent(
//                     item?.category_id
//                   )}?category=${encodeURIComponent(
//                     item?.name
//                   )}&total=${encodeURIComponent(item?.product_count)}`}
//                   className={`text-black text-sm text-nowrap font-semibold flex items-center gap-1 `}
//                 >
//                   {item.name}
//                 </Link>
//               );
//             })}
//           </div>
//         )}
//       </div>

     
//     </div>
//   );
// };

// export default BottomNavbar;




// "use client"

// import Link from "next/link"
// import { useEffect, useRef, useState } from "react"
// import {
//   LogIn,
//   ShoppingCart,
//   HomeIcon as House,
//   Gift,
//   ChevronDown,
//   Grid3X3,
//   Zap,
//   Sparkles,
//   Star,
//   Heart,
//   Crown,
// } from "lucide-react"
// import useStore from "../CustomHooks/useStore"
// import Image from "next/image"
// import loginLogo from "../../public/user.jpg"

// const BottomNavbar = ({ data, openCart, setOpenCart, setIsLoginModal }) => {
//   const [isOpen, setIsOpen] = useState(false)
//   const [isHovered, setIsHovered] = useState(false)
//   const categoryRef = useRef(null)
//   const [showCategory, setShowCategory] = useState(false)
//   const [loggedInUser, setLoggedInUser] = useState(null)
//   const { getCartItems, refetch, setRefetch } = useStore()

//   const handleCategoryClose = (event) => {
//     if (categoryRef.current && !categoryRef.current.contains(event.target)) {
//       setShowCategory(false)
//     }
//   }

//   const user = typeof window !== "undefined" ? localStorage.getItem("user") : null

//   useEffect(() => {
//     document.addEventListener("click", handleCategoryClose)
//     return () => document.removeEventListener("click", handleCategoryClose)
//   }, [])

//   useEffect(() => {
//     if (typeof window !== "undefined") {
//       const user = JSON.parse(localStorage.getItem("user"))
//       if (user) {
//         setLoggedInUser(user)
//       }
//     }
//   }, [])

//   useEffect(() => {
//     getCartItems()
//     if (refetch) {
//       getCartItems()
//       setRefetch(false)
//     }
//   }, [refetch, getCartItems, setRefetch])

//   const items = getCartItems()
//   const total = items?.reduce((acc, curr) => (acc += curr.quantity), 0) || 0

//   const toggleCategories = () => {
//     setShowCategory(!showCategory)
//   }

//   const navigationItems = [
//     {
//       name: "Flash Deals",
//       href: "/flash-deals",
//       icon: Zap,
//       color: "text-orange-400",
//       hoverColor: "hover:text-orange-300",
//       bgHover: "hover:bg-orange-500/10",
//       badge: "HOT",
//       badgeColor: "from-orange-500 to-red-500",
//     },
//     {
//       name: "Pet Oasis",
//       href: "/pet-oasis",
//       icon: Heart,
//       color: "text-pink-400",
//       hoverColor: "hover:text-pink-300",
//       bgHover: "hover:bg-pink-500/10",
//     },
//     {
//       name: "Just For You",
//       href: "/just-for-you",
//       icon: Star,
//       color: "text-cyan-400",
//       hoverColor: "hover:text-cyan-300",
//       bgHover: "hover:bg-cyan-500/10",
//     },
//     {
//       name: "Groomer",
//       href: "/groomer",
//       icon: Sparkles,
//       color: "text-purple-400",
//       hoverColor: "hover:text-purple-300",
//       bgHover: "hover:bg-purple-500/10",
//     },
//     {
//       name: "Influencers' Picks",
//       href: "/influencers-picks",
//       icon: Crown,
//       color: "text-yellow-400",
//       hoverColor: "hover:text-yellow-300",
//       bgHover: "hover:bg-yellow-500/10",
//       badge: "NEW",
//       badgeColor: "from-yellow-500 to-orange-500",
//     },
//   ]

//   return (
//     <div className="relative">
//       {/* Desktop Category Navigation - Hidden on mobile */}
//       <div className="hidden lg:block bg-slate-900/95 backdrop-blur-sm border-b border-slate-700/50">
//         <div className="w-full max-w-7xl mx-auto px-4">
//           <div className="flex items-center gap-0 py-3">
//             {/* All Categories Dropdown */}
//             <div className="relative" ref={categoryRef}>
//               <button
//                 onClick={toggleCategories}
//                 className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/25 group min-w-[200px] border border-blue-500/20"
//               >
//                 <Grid3X3 size={20} className="group-hover:rotate-12 transition-transform duration-300" />
//                 <span className="font-semibold text-sm">ALL CATEGORIES</span>
//                 <ChevronDown
//                   size={16}
//                   className={`ml-auto transition-transform duration-300 ${showCategory ? "rotate-180" : ""}`}
//                 />
//               </button>

//               {/* Categories Dropdown */}
//               {showCategory && (
//                 <div className="absolute top-full left-0 mt-2 w-80 bg-slate-800/95 backdrop-blur-md rounded-xl shadow-2xl border border-slate-700/50  overflow-hidden animate-in slide-in-from-top-2 duration-300 z-[99999]">
//                   <div className="p-4">
//                     <div className="grid grid-cols-1 gap-1 max-h-[400px] overflow-y-auto">
//                       {data?.data?.slice(0, 12).map((item, idx) => (
//                         <Link
//                           key={idx}
//                           onClick={() => setShowCategory(false)}
//                           href={`/category/${encodeURIComponent(item?.category_id)}?category=${encodeURIComponent(
//                             item?.name,
//                           )}&total=${encodeURIComponent(item?.product_count)}`}
//                           className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-700/50 transition-all duration-200 group border border-transparent hover:border-slate-600/50"
//                         >
//                           <span className="text-slate-300 font-medium group-hover:text-white transition-colors duration-200 text-sm">
//                             {item.name}
//                           </span>
//                           <span className="text-xs bg-slate-700 group-hover:bg-blue-600 px-2 py-1 rounded-full text-slate-400 group-hover:text-white transition-all duration-200">
//                             {item?.product_count}
//                           </span>
//                         </Link>
//                       ))}
//                     </div>
//                   </div>
//                   <div className="border-t border-slate-700/50 p-4">
//                     <Link
//                       href="/categories"
//                       onClick={() => setShowCategory(false)}
//                       className="block w-full text-center p-3 text-sm font-semibold text-cyan-400 hover:text-white hover:bg-blue-600 rounded-lg transition-all duration-200"
//                     >
//                       View All Categories
//                     </Link>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Vertical Divider */}
//             <div className="h-8 w-px bg-slate-700/50 mx-4"></div>

//             {/* Navigation Links */}
//             <div className="flex items-center gap-0">
//               {navigationItems.map((item, idx) => (
//                 <Link
//                   key={idx}
//                   href={item.href}
//                   className={`text-slate-300 ${item.hoverColor} font-semibold transition-all duration-300 relative group flex items-center gap-2 px-4 py-3 rounded-lg ${item.bgHover} border border-transparent hover:border-slate-600/30`}
//                 >
//                   <item.icon size={16} className={item.color} />
//                   <span className="relative text-sm">
//                     {item.name}
//                     {item.badge && (
//                       <span
//                         className={`absolute -top-2 -right-6 text-xs bg-gradient-to-r ${item.badgeColor} text-white px-2 py-0.5 rounded-full font-bold animate-pulse shadow-lg`}
//                       >
//                         {item.badge}
//                       </span>
//                     )}
//                   </span>
//                   <div
//                     className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r ${item.color.replace("text-", "from-")} to-transparent group-hover:w-full transition-all duration-300`}
//                   ></div>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Mobile & Tablet Bottom Navigation - Fixed positioning */}
//       <div className="lg:hidden">
//         <div className="fixed bottom-0 left-0 right-0 bg-slate-900/98 backdrop-blur-md border-t border-slate-700/50 z-50 shadow-2xl safe-area-pb">
//           <div className="flex justify-around items-center py-2 px-1">
//             {/* Home */}
//             <Link href="/" className="flex flex-col items-center group min-w-0 flex-1">
//               <div className="p-2 rounded-xl bg-slate-800/50 group-hover:bg-blue-600/20 transition-all duration-300 group-hover:scale-105 border border-slate-700/30 group-hover:border-blue-500/30">
//                 <House size={18} className="text-slate-400 group-hover:text-cyan-400 transition-colors duration-300" />
//               </div>
//               <span className="text-xs font-medium text-slate-400 group-hover:text-cyan-400 transition-colors duration-300 mt-1 truncate">
//                 Home
//               </span>
//             </Link>

//             {/* Offers */}
//             <Link href="/offer" className="flex flex-col items-center group min-w-0 flex-1">
//               <div className="relative p-2 rounded-xl bg-slate-800/50 group-hover:bg-orange-500/20 transition-all duration-300 group-hover:scale-105 border border-slate-700/30 group-hover:border-orange-500/30">
//                 <Gift size={18} className="text-slate-400 group-hover:text-orange-400 transition-colors duration-300" />
//                 <div className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-orange-400 to-red-400 rounded-full animate-pulse"></div>
//               </div>
//               <span className="text-xs font-medium text-slate-400 group-hover:text-orange-400 transition-colors duration-300 mt-1 truncate">
//                 Offers
//               </span>
//             </Link>

//             {/* Cart */}
//             <Link href="/cart" className="flex flex-col items-center group min-w-0 flex-1">
//               <div className="relative p-2 rounded-xl bg-slate-800/50 group-hover:bg-emerald-500/20 transition-all duration-300 group-hover:scale-105 border border-slate-700/30 group-hover:border-emerald-500/30">
//                 <ShoppingCart
//                   size={18}
//                   className="text-slate-400 group-hover:text-emerald-400 transition-colors duration-300"
//                 />
//                 {total > 0 && (
//                   <span className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-bold shadow-lg animate-bounce border border-blue-400/30 text-[10px]">
//                     {total > 9 ? "9+" : total}
//                   </span>
//                 )}
//               </div>
//               <span className="text-xs font-medium text-slate-400 group-hover:text-emerald-400 transition-colors duration-300 mt-1 truncate">
//                 Cart
//               </span>
//             </Link>

//             {/* Account/Login */}
//             {user ? (
//               <Link href="/profileDashboard" className="flex flex-col items-center group min-w-0 flex-1">
//                 <div className="relative p-1 rounded-xl bg-slate-800/50 group-hover:bg-blue-600/20 transition-all duration-300 group-hover:scale-105 border border-slate-700/30 group-hover:border-blue-500/30">
//                   <div className="w-6 h-6 rounded-lg overflow-hidden border-2 border-slate-600 group-hover:border-cyan-400 transition-colors duration-300">
//                     <Image
//                       unoptimized
//                       src={loginLogo || "/placeholder.svg"}
//                       alt="Profile"
//                       width={24}
//                       height={24}
//                       className="w-full h-full object-cover"
//                     />
//                   </div>
//                 </div>
//                 <span className="text-xs font-medium text-slate-400 group-hover:text-cyan-400 transition-colors duration-300 mt-1 truncate">
//                   Account
//                 </span>
//               </Link>
//             ) : (
//               <Link href="/login" className="flex flex-col items-center group min-w-0 flex-1">
//                 <div className="p-2 rounded-xl bg-slate-800/50 group-hover:bg-purple-500/20 transition-all duration-300 group-hover:scale-105 border border-slate-700/30 group-hover:border-purple-500/30">
//                   <LogIn
//                     size={18}
//                     className="text-slate-400 group-hover:text-purple-400 transition-colors duration-300"
//                   />
//                 </div>
//                 <span className="text-xs font-medium text-slate-400 group-hover:text-purple-400 transition-colors duration-300 mt-1 truncate">
//                   Login
//                 </span>
//               </Link>
//             )}
//           </div>
//         </div>

//         {/* Add padding to body to prevent content from being hidden behind fixed bottom nav */}
//         {/* <div className="h-16"></div> */}
//       </div>
//     </div>
//   )
// }

// export default BottomNavbar





"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import {
  LogIn,
  ShoppingCart,
  HomeIcon as House,
  Gift,
  ChevronDown,
  Grid3X3,
  Zap,
  Sparkles,
  Star,
  Heart,
  Crown,
  Smartphone,
  Shirt,
  Home,
  Dumbbell,
  Car,
  Stethoscope,
  ArrowRight,
} from "lucide-react"
import useStore from "../CustomHooks/useStore"
import Image from "next/image"
import loginLogo from "../../public/user.jpg"

// Static megamenu data
const megaMenuData = [
  {
    id: 1,
    name: "Electronics & Tech",
    icon: Smartphone,
    color: "text-blue-400",
    subcategories: [
      {
        title: "Mobile & Tablets",
        items: ["Smartphones", "Tablets", "Phone Cases", "Screen Protectors", "Power Banks"],
      },
      {
        title: "Computers",
        items: ["Laptops", "Desktops", "Monitors", "Keyboards", "Mouse"],
      },
      {
        title: "Audio & Video",
        items: ["Headphones", "Speakers", "Cameras", "TV & Streaming", "Gaming"],
      },
    ],
  },
  {
    id: 2,
    name: "Fashion & Style",
    icon: Shirt,
    color: "text-pink-400",
    subcategories: [
      {
        title: "Men's Fashion",
        items: ["Shirts", "Pants", "Shoes", "Accessories", "Watches"],
      },
      {
        title: "Women's Fashion",
        items: ["Dresses", "Tops", "Bottoms", "Shoes", "Jewelry"],
      },
      {
        title: "Kids & Baby",
        items: ["Boys Clothing", "Girls Clothing", "Baby Essentials", "Toys", "School Supplies"],
      },
    ],
  },
  {
    id: 3,
    name: "Home & Living",
    icon: Home,
    color: "text-green-400",
    subcategories: [
      {
        title: "Furniture",
        items: ["Sofas", "Beds", "Tables", "Chairs", "Storage"],
      },
      {
        title: "Kitchen & Dining",
        items: ["Cookware", "Appliances", "Dinnerware", "Storage", "Gadgets"],
      },
      {
        title: "Decor & Garden",
        items: ["Wall Art", "Lighting", "Plants", "Garden Tools", "Outdoor"],
      },
    ],
  },
  {
    id: 4,
    name: "Health & Beauty",
    icon: Stethoscope,
    color: "text-purple-400",
    subcategories: [
      {
        title: "Personal Care",
        items: ["Skincare", "Hair Care", "Oral Care", "Body Care", "Fragrances"],
      },
      {
        title: "Health & Wellness",
        items: ["Vitamins", "Fitness", "Medical Supplies", "Mental Health", "Nutrition"],
      },
      {
        title: "Beauty & Makeup",
        items: ["Face Makeup", "Eye Makeup", "Lip Products", "Tools", "Nail Care"],
      },
    ],
  },
  {
    id: 5,
    name: "Sports & Outdoors",
    icon: Dumbbell,
    color: "text-orange-400",
    subcategories: [
      {
        title: "Fitness",
        items: ["Gym Equipment", "Yoga", "Running", "Cycling", "Swimming"],
      },
      {
        title: "Outdoor Sports",
        items: ["Camping", "Hiking", "Fishing", "Hunting", "Water Sports"],
      },
      {
        title: "Team Sports",
        items: ["Football", "Basketball", "Soccer", "Baseball", "Tennis"],
      },
    ],
  },
  {
    id: 6,
    name: "Automotive",
    icon: Car,
    color: "text-red-400",
    subcategories: [
      {
        title: "Car Care",
        items: ["Cleaning", "Maintenance", "Tools", "Accessories", "Electronics"],
      },
      {
        title: "Parts & Components",
        items: ["Engine Parts", "Brakes", "Tires", "Lights", "Interior"],
      },
      {
        title: "Motorcycle",
        items: ["Helmets", "Gear", "Parts", "Accessories", "Maintenance"],
      },
    ],
  },
]

const BottomNavbar = ({ data, openCart, setOpenCart, setIsLoginModal }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const categoryRef = useRef(null)
  const [showCategory, setShowCategory] = useState(false)
  const [loggedInUser, setLoggedInUser] = useState(null)
  const { getCartItems, refetch, setRefetch } = useStore()

  const handleCategoryClose = (event) => {
    if (categoryRef.current && !categoryRef.current.contains(event.target)) {
      setShowCategory(false)
    }
  }

  const user = typeof window !== "undefined" ? localStorage.getItem("user") : null

  useEffect(() => {
    document.addEventListener("click", handleCategoryClose)
    return () => document.removeEventListener("click", handleCategoryClose)
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined") {
      const user = JSON.parse(localStorage.getItem("user"))
      if (user) {
        setLoggedInUser(user)
      }
    }
  }, [])

  useEffect(() => {
    getCartItems()
    if (refetch) {
      getCartItems()
      setRefetch(false)
    }
  }, [refetch, getCartItems, setRefetch])

  const items = getCartItems()
  const total = items?.reduce((acc, curr) => (acc += curr.quantity), 0) || 0

  const toggleCategories = () => {
    setShowCategory(!showCategory)
  }

  const navigationItems = [
    {
      name: "Flash Deals",
      href: "/flash-deals",
      icon: Zap,
      color: "text-orange-400",
      hoverColor: "hover:text-orange-300",
      bgHover: "hover:bg-orange-500/10",
      badge: "HOT",
      badgeColor: "from-orange-500 to-red-500",
    },
    {
      name: "Pet Oasis",
      href: "/pet-oasis",
      icon: Heart,
      color: "text-pink-400",
      hoverColor: "hover:text-pink-300",
      bgHover: "hover:bg-pink-500/10",
    },
    {
      name: "Just For You",
      href: "/just-for-you",
      icon: Star,
      color: "text-cyan-400",
      hoverColor: "hover:text-cyan-300",
      bgHover: "hover:bg-cyan-500/10",
    },
    {
      name: "Groomer",
      href: "/groomer",
      icon: Sparkles,
      color: "text-purple-400",
      hoverColor: "hover:text-purple-300",
      bgHover: "hover:bg-purple-500/10",
    },
    {
      name: "Influencers' Picks",
      href: "/influencers-picks",
      icon: Crown,
      color: "text-yellow-400",
      hoverColor: "hover:text-yellow-300",
      bgHover: "hover:bg-yellow-500/10",
      badge: "NEW",
      badgeColor: "from-yellow-500 to-orange-500",
    },
  ]

  return (
    <div className="relative">
      {/* Desktop Category Navigation - Hidden on mobile */}
      <div className="hidden lg:block bg-slate-900/95 backdrop-blur-sm border-b border-slate-700/50">
        <div className="w-full max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-0 py-3">
            {/* All Categories Dropdown */}
            <div className="relative" ref={categoryRef}>
              <button
                onClick={toggleCategories}
                className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-lg transition-all duration-300 shadow-lg hover:shadow-blue-500/25 group min-w-[200px] border border-blue-500/20"
              >
                <Grid3X3 size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-semibold text-sm">ALL CATEGORIES</span>
                <ChevronDown
                  size={16}
                  className={`ml-auto transition-transform duration-300 ${showCategory ? "rotate-180" : ""}`}
                />
              </button>

              {/* Megamenu Dropdown */}
              {showCategory && (
                <div className="absolute top-full left-0 mt-2 w-[80vw] max-h-[80vh] bg-slate-800/95 backdrop-blur-md rounded-xl shadow-2xl border border-slate-700/50 overflow-hidden animate-in slide-in-from-top-2 duration-300 z-[99999]">
                  <div className="p-6 max-h-[80vh] overflow-y-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-700/50">
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Grid3X3 size={20} className="text-cyan-400" />
                        Shop by Category
                      </h3>
                      <Link
                        href="/categories"
                        onClick={() => setShowCategory(false)}
                        className="text-sm text-cyan-400 hover:text-white transition-colors duration-200 flex items-center gap-1"
                      >
                        View All <ArrowRight size={14} />
                      </Link>
                    </div>

                    {/* Megamenu Grid */}
                    <div className="grid grid-cols-3 gap-6">
                      {megaMenuData.map((category) => (
                        <div key={category.id} className="space-y-4">
                          {/* Category Header */}
                          <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-700/30 border border-slate-600/30">
                            <div className={`p-2 rounded-lg bg-slate-700/50 ${category.color}`}>
                              <category.icon size={18} />
                            </div>
                            <div>
                              <h4 className="font-semibold text-white text-sm">{category.name}</h4>
                              <p className="text-xs text-slate-400">Explore all items</p>
                            </div>
                          </div>

                          {/* Subcategories */}
                          <div className="space-y-3">
                            {category.subcategories.map((subcategory, subIdx) => (
                              <div key={subIdx} className="space-y-2">
                                <h5 className="font-medium text-slate-300 text-xs uppercase tracking-wide border-b border-slate-700/50 pb-1">
                                  {subcategory.title}
                                </h5>
                                <div className="space-y-1">
                                  {subcategory.items.slice(0, 4).map((item, itemIdx) => (
                                    <Link
                                      key={itemIdx}
                                      href={`/category/${encodeURIComponent(item.toLowerCase().replace(/\s+/g, "-"))}`}
                                      onClick={() => setShowCategory(false)}
                                      className="block text-xs text-slate-400 hover:text-cyan-400 hover:translate-x-1 transition-all duration-200 py-1"
                                    >
                                      {item}
                                    </Link>
                                  ))}
                                  {subcategory.items.length > 4 && (
                                    <Link
                                      href={`/category/${encodeURIComponent(subcategory.title.toLowerCase().replace(/\s+/g, "-"))}`}
                                      onClick={() => setShowCategory(false)}
                                      className="block text-xs text-cyan-400 hover:text-white transition-colors duration-200 py-1 font-medium"
                                    >
                                      +{subcategory.items.length - 4} more
                                    </Link>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Featured Categories Footer */}
                    <div className="mt-6 pt-4 border-t border-slate-700/50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <span className="text-sm text-slate-400">Popular:</span>
                          <div className="flex items-center gap-2">
                            {["Electronics", "Fashion", "Home", "Beauty"].map((tag, idx) => (
                              <Link
                                key={idx}
                                href={`/category/${tag.toLowerCase()}`}
                                onClick={() => setShowCategory(false)}
                                className="px-3 py-1 text-xs bg-slate-700/50 hover:bg-blue-600/20 text-slate-300 hover:text-cyan-400 rounded-full transition-all duration-200 border border-slate-600/30 hover:border-blue-500/30"
                              >
                                {tag}
                              </Link>
                            ))}
                          </div>
                        </div>
                        <div className="text-xs text-slate-500">
                          {megaMenuData.reduce(
                            (acc, cat) => acc + cat.subcategories.reduce((subAcc, sub) => subAcc + sub.items.length, 0),
                            0,
                          )}
                          + Products
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Vertical Divider */}
            <div className="h-8 w-px bg-slate-700/50 mx-4"></div>

            {/* Navigation Links */}
            <div className="flex items-center gap-0">
              {navigationItems.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.href}
                  className={`text-slate-300 ${item.hoverColor} font-semibold transition-all duration-300 relative group flex items-center gap-2 px-4 py-3 rounded-lg ${item.bgHover} border border-transparent hover:border-slate-600/30`}
                >
                  <item.icon size={16} className={item.color} />
                  <span className="relative text-sm">
                    {item.name}
                    {item.badge && (
                      <span
                        className={`absolute -top-2 -right-6 text-xs bg-gradient-to-r ${item.badgeColor} text-white px-2 py-0.5 rounded-full font-bold animate-pulse shadow-lg`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </span>
                  <div
                    className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r ${item.color.replace("text-", "from-")} to-transparent group-hover:w-full transition-all duration-300`}
                  ></div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Bottom Navigation - Fixed positioning */}
      <div className="lg:hidden">
        <div className="fixed bottom-0 left-0 right-0 bg-slate-900/98 backdrop-blur-md border-t border-slate-700/50 z-50 shadow-2xl safe-area-pb">
          <div className="flex justify-around items-center py-2 px-1">
            {/* Home */}
            <Link href="/" className="flex flex-col items-center group min-w-0 flex-1">
              <div className="p-2 rounded-xl bg-slate-800/50 group-hover:bg-blue-600/20 transition-all duration-300 group-hover:scale-105 border border-slate-700/30 group-hover:border-blue-500/30">
                <House size={18} className="text-slate-400 group-hover:text-cyan-400 transition-colors duration-300" />
              </div>
              <span className="text-xs font-medium text-slate-400 group-hover:text-cyan-400 transition-colors duration-300 mt-1 truncate">
                Home
              </span>
            </Link>

            {/* Offers */}
            <Link href="/offer" className="flex flex-col items-center group min-w-0 flex-1">
              <div className="relative p-2 rounded-xl bg-slate-800/50 group-hover:bg-orange-500/20 transition-all duration-300 group-hover:scale-105 border border-slate-700/30 group-hover:border-orange-500/30">
                <Gift size={18} className="text-slate-400 group-hover:text-orange-400 transition-colors duration-300" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-gradient-to-r from-orange-400 to-red-400 rounded-full animate-pulse"></div>
              </div>
              <span className="text-xs font-medium text-slate-400 group-hover:text-orange-400 transition-colors duration-300 mt-1 truncate">
                Offers
              </span>
            </Link>

            {/* Cart */}
            <Link href="/cart" className="flex flex-col items-center group min-w-0 flex-1">
              <div className="relative p-2 rounded-xl bg-slate-800/50 group-hover:bg-emerald-500/20 transition-all duration-300 group-hover:scale-105 border border-slate-700/30 group-hover:border-emerald-500/30">
                <ShoppingCart
                  size={18}
                  className="text-slate-400 group-hover:text-emerald-400 transition-colors duration-300"
                />
                {total > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-bold shadow-lg animate-bounce border border-blue-400/30 text-[10px]">
                    {total > 9 ? "9+" : total}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium text-slate-400 group-hover:text-emerald-400 transition-colors duration-300 mt-1 truncate">
                Cart
              </span>
            </Link>

            {/* Account/Login */}
            {user ? (
              <Link href="/profileDashboard" className="flex flex-col items-center group min-w-0 flex-1">
                <div className="relative p-1 rounded-xl bg-slate-800/50 group-hover:bg-blue-600/20 transition-all duration-300 group-hover:scale-105 border border-slate-700/30 group-hover:border-blue-500/30">
                  <div className="w-6 h-6 rounded-lg overflow-hidden border-2 border-slate-600 group-hover:border-cyan-400 transition-colors duration-300">
                    <Image
                      unoptimized
                      src={loginLogo || "/placeholder.svg"}
                      alt="Profile"
                      width={24}
                      height={24}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <span className="text-xs font-medium text-slate-400 group-hover:text-cyan-400 transition-colors duration-300 mt-1 truncate">
                  Account
                </span>
              </Link>
            ) : (
              <Link href="/login" className="flex flex-col items-center group min-w-0 flex-1">
                <div className="p-2 rounded-xl bg-slate-800/50 group-hover:bg-purple-500/20 transition-all duration-300 group-hover:scale-105 border border-slate-700/30 group-hover:border-purple-500/30">
                  <LogIn
                    size={18}
                    className="text-slate-400 group-hover:text-purple-400 transition-colors duration-300"
                  />
                </div>
                <span className="text-xs font-medium text-slate-400 group-hover:text-purple-400 transition-colors duration-300 mt-1 truncate">
                  Login
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BottomNavbar
