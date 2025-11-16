"use client";

import { Suspense, use, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { RiMenu2Line } from "react-icons/ri";
import {
  CircleUser,
  Heart,
  User,
  X,
  ShoppingBag,
  Clock,
  ChevronDown,
  Shield,
  Headphones,
  Gift,
  Star,
  Package,
  MessageCircle,
  FileText,
  HelpCircle,
  Truck,
  Download,
  RefreshCcw,
  ShoppingCart,
  Trash2,
  History,
} from "lucide-react";
import { IoSearchSharp, IoSearchOutline } from "react-icons/io5";
import axios from "axios";
import BottomNavbar from "./BottomNavbar";
import { useAppSelector } from "@/store/hooks";
import TopHeader from "./TopHeader";
import MobileSidebar from "./MobileSidebar";
import { signOut, useSession } from "next-auth/react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { noImage } from "@/app/(products)/products/[id]/layout";

const hotSearches = [
  "sunglasses",
  "sunglasses for women",
  "tote bag",
  "heels",
  "watch",
  "mens wallet",
];

interface nav_items {
  id: number;
  name: string;
  link: string;
  icon_path: string | null;
  status: number;
  sort_order: number;
  header_id: number;
  user_id: number;
  created_at: string;
  updated_at: string;
}

interface headers {
  id: number;
  user_id: number;
  bg_color: string;
  status: number;
  created_at: string;
  updated_at: string;
  nav_items: nav_items[];
}

export interface ApiResponseMenuData {
  success: boolean;
  headers: headers[];
}

interface Topbar {
  id: number;
  title: string;
  user_id: number;
  description: string | null;
  link: string | null;
  status: boolean;
  priority: number;
  created_at: string;
  updated_at: string;
}

interface Settings {
  bg_color: string;
}

export interface ApiResponseTopBar {
  status: number;
  success: boolean;
  message: string;
  topbars: Topbar[];
  settings: Settings;
}

export interface Props {
  topbarData: Promise<ApiResponseTopBar> | null;
  menuData: Promise<ApiResponseMenuData> | null;
}

export function Header({ topbarData, menuData, categories }: Props) {
  const { data: session, status } = useSession();
  const [isClient, setIsClient] = useState(false);
  const cartItemCount = useAppSelector((state) => state.cart.itemCount);
  // Search states - matching original functionality
  const [keyword, setKeyword] = useState("");
  const [searchText, setSearchText] = useState(""); // Added for compatibility
  const [searchedItem, setSearchedItem] = useState([]);
  const [showUserInfo, setShowUserInfo] = useState(false);
  const [searchBar, setSearchBar] = useState(false);
  const [showBar, setShowBar] = useState(false);
  const [focused, setfocused] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);

  // User ID constant - replace with your actual user ID
  const userId = process.env.NEXT_PUBLIC_USER_ID || 215;

  // Enhanced scroll states
  const [isScrolled, setIsScrolled] = useState(false);
  const [showTopHeader, setShowTopHeader] = useState(true);
  const [showBottomNavbar, setShowBottomNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [scrollDirection, setScrollDirection] = useState("up");
  const [showPromoBanner, setShowPromoBanner] = useState(true);
  const wishlistCount = useAppSelector((state) => state.wishlist.itemCount)
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const searchResultsRef = useRef<HTMLDivElement | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    if (open) {
      const saved = JSON.parse(localStorage.getItem("searchHistory") || "[]");
      setHistory(saved);
    }
  }, [open]);

  useEffect(() => {
    // This runs ONLY after the component has mounted on the client
    setIsClient(true);
  }, []);

  // Enhanced scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollThreshold = 60;
      const scrollDelta = 8;
      const direction = currentScrollY > lastScrollY ? "down" : "up";

      setScrollDirection(direction);
      setIsScrolled(currentScrollY > scrollThreshold);

      if (currentScrollY > scrollThreshold) {
        if (
          direction === "down" &&
          Math.abs(currentScrollY - lastScrollY) > scrollDelta
        ) {
          setShowTopHeader(false);
          setShowBottomNavbar(false);
        } else if (
          direction === "up" &&
          Math.abs(lastScrollY - currentScrollY) > scrollDelta
        ) {
          setShowTopHeader(true);
          setShowBottomNavbar(true);
        }
      } else {
        setShowTopHeader(true);
        setShowBottomNavbar(true);
      }

      setLastScrollY(currentScrollY);
    };

    let ticking = false;
    const throttledHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", throttledHandleScroll, { passive: true });
    return () => window.removeEventListener("scroll", throttledHandleScroll);
  }, [lastScrollY]);

  // Sanitize slug function from original Search component
  const sanitizeSlug = (str) => {
    return str
      ?.toLowerCase()
      .replace(/\s+/g, "-") // Replace spaces with dashes
      .replace(/[^a-z0-9-]/g, ""); // Remove special characters
  };

  // Update recent views function from original Search component
  const updateRecentViews = (product) => {
    if (!product?.id) return;

    let recentViews = JSON.parse(
      localStorage.getItem("recentlyViewed") || "[]"
    );
    // Remove existing entry if present
    recentViews = recentViews.filter((p) => p.id !== product.id);
    // Add new entry to beginning
    recentViews.unshift({
      id: product.id,
      name: product.name,
      image: product.image_path || product.images?.[0] || noImage,
      price: product.retails_price,
      discount: product.discount || 0,
    });
    // Keep only last 6 items
    if (recentViews.length > 6) recentViews.pop();
    localStorage.setItem("recentlyViewed", JSON.stringify(recentViews));
  };

  // Enhanced search function that uses both API and local filtering
  const searchedItems = (value: string) => {
    if (value) {
      setShowBar(true);
      setLoading(true);
      // Then make API call for comprehensive results
      axios
        .post(`${process.env.NEXT_PUBLIC_API}/public/search-product`, {
          keyword: value,
          user_id: userId,
          limit: 1000,
        })
        .then((res) => {
          setSearchedItem(res.data.data.data);
          setLoading(false);
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    } else {
      setShowBar(false);
      setSearchedItem([]);
    }
  };

  // Get unique categories from search results
  const getUniqueCategories = () => {
    const categories = searchedItem
      ?.map((item) => item?.category)
      .filter(Boolean);
    const uniqueCategories = categories?.reduce((acc, category) => {
      if (!acc.find((cat) => cat?.id === category?.id)) {
        acc.push(category);
      }
      return acc;
    }, []);
    return uniqueCategories;
  };

  // Handle search input change with debounce
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setKeyword(value);
    setSearchText(value); // Keep both states in sync

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (value.trim() === "") {
      setShowBar(false);
      setSearchedItem([]);
      return;
    }

    debounceRef.current = setTimeout(() => {
      searchedItems(value);
    }, 500);
  };

  // Handle product click with recent views update
  const handleProductClick = (item) => {
    updateRecentViews(item);
    setKeyword("");
    setSearchText("");
    setSearchedItem([]);
    setShowBar(false);
    setSearchBar(false);
  };

  const handleClose = useCallback(
    (e: MouseEvent) => {
      if (
        searchInputRef.current &&
        searchResultsRef.current &&
        (searchInputRef.current.contains(e.target as Node) ||
          searchResultsRef.current.contains(e.target as Node))
      ) {
        return;
      }
      setShowBar(false);
    },
    [searchInputRef, searchResultsRef]
  );

  useEffect(() => {
    document.addEventListener("click", handleClose);
    return () => document.removeEventListener("click", handleClose);
  }, [handleClose]);

  // Updated logout function to use NextAuth signOut
  const handleLogout = async () => {
    setShowUserInfo(false);
    setShowUserDropdown(false);
    await signOut({ callbackUrl: "/" });
  };

  // Function to open sign in modal
  const handleSignInClick = () => {
    // Dispatch custom event to open the modal
    window.dispatchEvent(new CustomEvent("openSignInModal"));
    setShowUserDropdown(false);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  // Static categories data
  const categoriesData = [
    { category_id: "1", name: "Humidifier", product_count: 150 },
    { category_id: "2", name: "Eyewear", product_count: 200 },
    { category_id: "3", name: "Lighter", product_count: 120 },
    { category_id: "4", name: "Flashlight", product_count: 80 },
    { category_id: "5", name: "Toys", product_count: 90 },
    { category_id: "6", name: "Card Holder", product_count: 96 },
    { category_id: "7", name: "Umbrella", product_count: 69 },
    { category_id: "8", name: "Office File", product_count: 48 },
    { category_id: "9", name: "Digital Clock", product_count: 50 },
  ];

  const keywords = [
    "iPhone 15 Pro Max",
    "Samsung S24 Ultra",
    "AirPods Pro",
    "MacBook Air M3",
  ];
  const [placeholder, setPlaceholder] = useState(keywords[0]);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % keywords.length;
      setPlaceholder(keywords[index]);
    }, 3000); // 2000ms = 2 seconds

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  const menuItems = use(menuData);

  const [recentProducts, setRecentProducts] = useState<any[]>([]);

  useEffect(() => {
    if (showHistoryModal) {
      fetch("/api/recently-viewed")
        .then((res) => res.json())
        .then((data) => setRecentProducts(data.data || []));
    }
  }, [showHistoryModal]);

  const handleRecentProductClick = async () => {
    try {
      await fetch("/api/recently-viewed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product }),
      });
    } catch (err) {
      console.error("Failed to save recent view:", err);
    }
  };

  return (
    <div className="relative -mb-2">
      {/* Top Header with smooth hide/show animation */}
      <div
        className={` ${
          showTopHeader
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0"
        }`}
      >
        {/* Promo Banner - Smaller height */}
        {showPromoBanner && (
          <div className="bg-gradient-to-r from-slate-900 via-blue-900/90 to-slate-900 relative overflow-hidden">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent transform -skew-x-12 animate-pulse"></div>
            </div>
            <div className="relative">
              <Suspense>
                <TopHeader data={topbarData}></TopHeader>
              </Suspense>
              <button
                onClick={() => setShowPromoBanner(false)}
                className="absolute top-1 right-3 text-white bg-black/60 hover:bg-black/70 p-1 rounded-full transition-all duration-300 cursor-pointer z-[99999999]"
              >
                <X size={12} />
              </button>
            </div>

            {/* <div className="relative z-10 py-1 lg:py-1.5">
              <div className="w-11/12 mx-auto px-4 flex items-center justify-between">
                <div className="flex items-center gap-2 lg:gap-4">
                  <div className="flex items-center gap-1.5">
                    <div className="relative">
                      <Zap className="w-2.5 h-2.5 lg:w-3 lg:h-3 text-cyan-400 animate-pulse" />
                      <div className="absolute inset-0 w-2.5 h-2.5 lg:w-3 lg:h-3 text-cyan-400 animate-ping opacity-20"></div>
                    </div>
                    <span className="text-cyan-400 font-bold text-xs uppercase tracking-wider">Flash Sale</span>
                  </div>

                  <div className="hidden sm:flex items-center gap-1.5">
                    <span className="text-slate-200 font-semibold text-xs">Hot Savings</span>
                    <div className="flex items-center gap-1">
                      <span className="text-cyan-400 font-bold text-xs lg:text-sm">UP TO</span>
                      <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent font-black text-sm lg:text-base">
                        70% OFF
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <Link
                    href="/flash-sale"
                    className="group relative bg-black hover:from-cyan-400 hover:to-blue-500 text-white px-2.5 py-1.5 lg:px-3 lg:py-1.5 rounded-full font-semibold text-xs transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-cyan-500/25 border border-cyan-400/20"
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
                    className="text-slate-400 hover:text-white p-0.5 rounded-full hover:bg-white/10 transition-all duration-300"
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            </div> */}
          </div>
        )}

        {/* Top Header Links - Smaller height */}
        <div
          style={{ backgroundColor: menuItems?.headers[0].bg_color }}
          className={`backdrop-blur-sm border-b border-slate-700/50`}
        >
          <div className="container hidden md:block  py-0">
            <div className="flex items-center justify-between">
              {/* <div className="flex items-center gap-4">
                <Link
                  className="flex items-center gap-0.5 text-slate-300 hover:text-cyan-400 transition-colors duration-300"
                  href="/order-tracking"
                >
                  <CiLocationOn size={16} />
                  <h2 className="text-xs font-medium">Order Tracking</h2>
                </Link>
                <Link
                  className="flex items-center gap-0.5 text-slate-300 hover:text-cyan-400 transition-colors duration-300"
                  href="tel:+8801753486337"
                >
                  <CiPhone size={16} />
                  <span className="text-xs font-medium">+8801753486337</span>
                </Link>
              </div> */}
              <div></div>

              <div className="flex items-center gap-1 lg:gap-2 z-30">
                <Link
                  href="/download-app"
                  className="group flex items-center gap-1 px-1.5 py-0.5 lg:px-2 lg:py-1 rounded-lg transition-all duration-300"
                >
                  <div className="w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center">
                    <Download size={10} color="white"></Download>
                  </div>
                  <span className="text-slate-300 group-hover:text-white text-sm font-medium transition-colors">
                    <span className="hidden xl:inline">Download App</span>
                  </span>
                </Link>

                <Link
                  href="/support"
                  className="group flex items-center gap-1 px-1.5 py-0.5 lg:px-2 lg:py-1 rounded-lg transition-all duration-300"
                >
                  <Headphones className="w-4 h-4 text-green-400 group-hover:text-green-300 transition-colors" />
                  <span className="text-slate-300 group-hover:text-white text-sm font-medium transition-colors">
                    <span className="hidden xl:inline">Customer Service</span>
                    <span className="xl:hidden hidden lg:inline">Help</span>
                  </span>
                </Link>

                <Link
                  href="/order-tracking"
                  className="group flex items-center gap-1 px-1.5 py-0.5 lg:px-2 lg:py-1 rounded-lg transition-all duration-300"
                >
                  <Truck className="w-4 h-4 text-purple-400 group-hover:text-purple-300 transition-colors" />
                  <span className="text-slate-300 group-hover:text-white text-sm font-medium transition-colors">
                    <span className="hidden xl:inline">Track Order</span>
                    {/* <span className="xl:hidden">Track</span> */}
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="text-white md:hidden py-2 container flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
                width={32}
                height={47}
                className="w-7"
                alt="logo"
                src="/logo.png"
              ></Image>

              <div>
                <h4 className="text-[11px] text-gray-200 font-semibold">
                  Download App
                </h4>
                <p className="text-[11px] text-gray-200 font-semibold">
                  New user get Exclucive $50 coupon
                </p>
              </div>
            </div>

            <div>
              <button className="bg-blue-600 py-1 rounded-3xl text-xs px-3">
                Open
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar - Smaller height */}
      <div
        className={`w-full z-[9999] ${
          isScrolled
            ? "fixed top-0 left-0 right-0  shadow-2xl backdrop-blur-md"
            : "relative bottom-1.5"
        }`}
      >
        {/* Sophisticated dark background */}
        <div className="absolute inset-0 bg-slate-900/98 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-black"></div>

        {/* Content - Smaller padding */}
        <div
          className={`relative z-10 md:py-1  md:rounded-none ${
            !isScrolled ? " rounded-t-3xl" : "rounded-none"
          }`}
          // style={
          //   {
          //     "--bg-large": menuItems?.headers[0].bg_color,
          //     "--bg-small": "var(--color-gray-100)",
          //   } as React.CSSProperties
          // }
        >
          {/* <style jsx>{`
            div {
              background-color: var(--bg-small);
            }
            @media (min-width: 768px) {
              div {
                background-color: var(--bg-large);
              }
            }
          `}</style> */}
          <div className="flex gap-2 justify-between items-center container md:px-0">
            {/* Mobile Menu Button - Smaller */}
            <div className="lg:hidden block" onClick={toggleSidebar}>
              <div>
                <RiMenu2Line
                  className="text-white transition-colors duration-300"
                  size={18}
                />
              </div>
            </div>

            {/* Mobile Sidebar */}
            <MobileSidebar
              categoriesData={categoriesData}
              toggleSidebar={toggleSidebar}
              isSidebarOpen={isSidebarOpen}
            ></MobileSidebar>

            {/* Overlay for Sidebar */}
            {isSidebarOpen && (
              <div
                className=" inset-0 bg-black/50 backdrop-blur-sm z-[140] transition-opacity duration-500"
                onClick={toggleSidebar}
              />
            )}

            {/* Logo - Smaller */}
            <Link href="/" className="flex-shrink-0 group hidden md:block">
              <div className="">
                <Image
                  src="https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1763275801.png"
                  alt="logo"
                  height={83}
                  width={192}
                  className=" group-hover:scale-105 transition-transform duration-300 "
                />
              </div>
            </Link>

            {!isScrolled ? (
              <Link href="/" className="flex-shrink-0 group block md:hidden">
                <Image
                  src="https://www.outletexpense.xyz/uploads/215-Rifat-Hasan/1763275801.png"
                  alt="gadcheap"
                  height={40}
                  width={176}
                  className=" group-hover:scale-105 transition-transform duration-300 md:w-44 w-28 mr-4 mt-2"
                />
              </Link>
            ) : (
              ""
            )}

            {/* Desktop Search Bar - Smaller */}
            <div className="hidden lg:flex flex-1 justify-center xl:w-4xl lg:max-w-2xl mx-3">
              <div className="relative w-full">
                {focused && (
                  <div
                    className={`fixed h-screen inset-0 ${
                      !isScrolled ? "top-32" : "top-20"
                    } z-10 bg-black/60 transition ease-in-out duration-300`}
                  ></div>
                )}

                <div className="relative z-20">
                  {" "}
                  {/* z-20 to stay above overlay */}
                  <div className="relative group">
                    <input
                      ref={searchInputRef}
                      onFocus={() => {
                        setfocused(true);
                        if (keyword.trim() !== "") {
                          setShowBar(true);
                        }
                      }}
                      onChange={handleSearchChange}
                      value={keyword}
                      onBlur={() => setfocused(false)}
                      type="text"
                      placeholder="Search for products, brands, categories..."
                      className="w-full p-3 px-5 pr-14 placeholder:text-slate-400 font-medium outline-none text-gray-500 bg-white backdrop-blur-xl text-sm rounded-full border border-slate-700/50 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 group-hover:border-slate-600/50"
                    />
                    <button className="absolute right-1.5 top-1/2 transform -translate-y-1/2 bg-[linear-gradient(330deg,rgba(18,3,244,1)_41%,rgba(38,217,253,1)_100%)] hover:from-cyan-400 hover:to-blue-500 text-white p-2 px-4 rounded-3xl transition-all duration-300 shadow-lg hover:shadow-cyan-500/25 hover:scale-105">
                      <IoSearchSharp size={22} />
                    </button>
                  </div>
                </div>

                {/* Desktop Search Results */}

                {focused && !(showBar && keyword) ? (
                  // 🔥 Hot Searches Section
                  <div>
                    <div
                      ref={searchResultsRef}
                      className="absolute top-full mt-2 backdrop-blur-xl rounded-xl shadow-2xl border border-slate-700/80 dark:bg-white bg-white z-[99999] max-h-[80vh] overflow-hidden w-full lg:w-[100%] lg:left-0 animate-in slide-in-from-top-4 duration-300 p-4"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <h2 className="text-base font-semibold text-black">
                          Hot Searches
                        </h2>
                        <button className="text-gray-500 cursor-pointer hover:text-black transition">
                          <RefreshCcw></RefreshCcw>
                        </button>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {[
                          "wallet",
                          "sunglasses for women",
                          "shoes",
                          "labubu",
                          "bags",
                          "purse",
                          "heels",
                          "sunglasses",
                        ].map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-1 bg-gray-100 px-3 py-1.5 rounded-full text-sm text-black hover:bg-gray-200 cursor-pointer transition"
                          >
                            <span className="text-red-500">🔥</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : showBar && keyword ? (
                  <div
                    ref={searchResultsRef}
                    className="absolute top-full mt-2 backdrop-blur-xl rounded-xl shadow-2xl border border-slate-700/80 bg-white z-[200] max-h-[80vh] overflow-hidden w-full lg:w-[100%] lg:left-0 animate-in slide-in-from-top-4 duration-300"
                  >
                    {/* Your whole search result section here (categories, product list, etc.) */}

                    <div className="flex">
                      {/* Categories Sidebar */}
                      {getUniqueCategories()?.length > 0 && (
                        <div className="w-1/3 border-r border-slate-700/50 bg-white backdrop-blur-lg">
                          <div className="p-4">
                            <h4 className="text-sm font-bold text-slate-800 mb-3 flex items-center">
                              <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-2"></div>
                              Categories
                            </h4>
                            <div className="space-y-2 max-h-[55vh] overflow-y-auto">
                              {getUniqueCategories()?.map((category, idx) => (
                                <Link
                                  key={idx}
                                  href={`/category/${encodeURIComponent(
                                    category?.id
                                  )}?category=${encodeURIComponent(
                                    category?.name
                                  )}&total=${encodeURIComponent(
                                    searchedItem?.filter(
                                      (item) =>
                                        item.category?.id === category.id
                                    ).length
                                  )}`}
                                  onClick={() => {
                                    setKeyword("");
                                    setSearchText("");
                                    setSearchedItem([]);
                                    setShowBar(false);
                                  }}
                                  className="block p-3 rounded-lg hover:bg-slate-200/50 transition-all duration-300 group border border-transparent  backdrop-blur-xl"
                                >
                                  <p className="text-sm text-slate-900 font-semibold transition-colors duration-300">
                                    {category.name}
                                  </p>
                                  <p className="text-xs text-slate-900 mt-0.5 transition-colors duration-300">
                                    {
                                      searchedItem?.filter(
                                        (item) =>
                                          item.category?.id === category.id
                                      ).length
                                    }{" "}
                                    products
                                  </p>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Products */}
                      <div
                        className={`${
                          getUniqueCategories()?.length > 0 ? "w-2/3" : "w-full"
                        } p-4`}
                      >
                        {loading ? (
                          <div className="flex justify-center items-center py-12">
                            <div className="flex flex-col items-center">
                              <div className="relative">
                                <div className="w-10 h-10 border-4 border-slate-700 rounded-full animate-spin"></div>
                                <div className="absolute top-0 left-0 w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                              </div>
                              <p className="text-sm text-slate-400 mt-3 font-medium">
                                Searching products...
                              </p>
                            </div>
                          </div>
                        ) : searchedItem?.length > 0 ? (
                          <>
                            <div className="flex justify-between items-center mb-4">
                              <div className="text-sm font-semibold text-slate-300 flex items-center">
                                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2 animate-pulse"></div>
                                Found {searchedItem.length} products
                              </div>
                              <button
                                onClick={() => setShowBar(false)}
                                className="text-slate-500 hover:text-slate-300 p-1.5 rounded-full hover:bg-slate-700/50 transition-all duration-300"
                              >
                                <X size={14} />
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-3 max-h-[55vh] overflow-y-auto pr-2">
                              {searchedItem?.slice(0, 12)?.map((item, idx) => (
                                <Link
                                  key={idx}
                                  href={`/products/${item?.id}`}
                                  onClick={() => handleRecentProductClick(item)}
                                  className="flex flex-col border border-slate-400/30 rounded-lg p-3 hover:shadow-xl transition-all duration-300 hover:border-cyan-500/30 hover:-translate-y-1 group"
                                >
                                  <div className="relative w-full h-28 bg-slate-800/50 rounded-lg overflow-hidden mb-2">
                                    <Image
                                      src={
                                        item?.image_paths?.[0] ||
                                        item?.image_path ||
                                        noImage
                                      }
                                      alt={item.name}
                                      fill
                                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                  </div>

                                  <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-slate-800 line-clamp-2 mb-1.5 transition-colors duration-300">
                                      {item.name}
                                    </h4>

                                    <p className="text-xs text-slate-500 mb-2">
                                      {item.brands?.name ||
                                        item.brand_name ||
                                        "Brand"}{" "}
                                      • {item.category?.name || "Category"}
                                    </p>

                                    {item.retails_price && (
                                      <p className="text-sm font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                                        ৳ {item.retails_price.toLocaleString()}
                                      </p>
                                    )}
                                  </div>
                                </Link>
                              ))}
                            </div>

                            {searchedItem.length > 12 && (
                              <div className="mt-4 pt-3 border-t border-slate-700/50">
                                <Link
                                  href={`/all-search-result?q=${encodeURIComponent(
                                    keyword
                                  )}`}
                                  onClick={() => {
                                    setShowBar(false);
                                    localStorage.setItem(
                                      "searchResults",
                                      JSON.stringify(searchedItem)
                                    );
                                    localStorage.setItem(
                                      "searchKeyword",
                                      keyword
                                    );
                                  }}
                                  className="flex items-center justify-center w-full p-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-lg transition-all duration-300 font-semibold shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-0.5"
                                >
                                  View all {searchedItem.length} results
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="ml-2"
                                  >
                                    <path d="m9 18 6-6-6-6" />
                                  </svg>
                                </Link>
                              </div>
                            )}
                          </>
                        ) : (
                          <div className="flex flex-col items-center justify-center py-12">
                            <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
                              <IoSearchOutline className="w-8 h-8 text-slate-500" />
                            </div>
                            <p className="text-sm text-slate-400 text-center font-semibold mb-1">
                              No products found matching "{keyword}"
                            </p>
                            <p className="text-xs text-slate-500 text-center">
                              Try using different keywords or browse our
                              categories
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Right Side Icons - Smaller */}
            <div className="flex items-center gap-1.5 lg:gap-2">
              {/* Mobile Search Icon */}
              {/* <div className="lg:hidden block">
                <button
                  onClick={handleMobileSearch}

                >
                  <SearchIcon
                    className="text-slate-900 group-hover:text-gray-400 transition-colors duration-300"
                    size={20}
                  />
                </button>
              </div> */}

              <div className="lg:hidden flex items-center gap-2 mb-2 transition ease-out justify-center justify-items-center">
                {!isScrolled ? (
                  <User></User>
                ) : (
                  <>
                    <div className="bg-white text-black flex relative container rounded-3xl mt-2 md:hidden">
                      <input
                        onClick={() => setOpen(true)}
                        className="px-4 pr-28 py-2 rounded-3xl w-full placeholder:text-gray-800 text-sm"
                        placeholder={placeholder}
                      />
                      <IoSearchOutline
                        size={20}
                        className="absolute right-3 top-2 text-gray-500"
                      />
                    </div>
                  </>
                )}

                <Link href="/cart" className="relative group top-0.5">
                  <div className="flex items-center rounded-xl transition-all duration-300 hover:border-slate-600/50">
                    <div className="relative">
                      <ShoppingCart
                        size={24}
                        className=" group-hover:text-cyan-400 text-white transition-colors duration-300"
                      />
                      <span className="absolute -top-0.5 -right-1 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white text-[8px] rounded-full h-3 w-3 flex items-center justify-center font-medium shadow-lg border border-blue-400/30">
                        {isClient ? cartItemCount : 0}
                      </span>
                    </div>
                  </div>
                </Link>
              </div>

              {/* Desktop Icons - Smaller */}
              <div className="items-center gap-1.5 hidden lg:flex">
                {/* User Account */}
                <div
                  className="relative group"
                  onMouseEnter={() => setShowUserDropdown(true)}
                  onMouseLeave={() => setShowUserDropdown(false)}
                >
                  <div className="flex items-center gap-2 p-2.5 rounded-xl transition-all duration-300 hover:border-slate-600/50 cursor-pointer">
                    {session && status === "authenticated" ? (
                      <>
                        <div className="p-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-800">
                          <CircleUser size={25} className="text-white" />
                        </div>
                        <div className="text-sm text-slate-300">
                          <p className="font-semibold text-sm">Welcome</p>
                          <span className="text-sm text-slate-400">
                            {session.user?.name}
                          </span>
                        </div>
                        <ChevronDown
                          size={12}
                          className="text-slate-400 group-hover:text-slate-300 transition-colors"
                        />
                      </>
                    ) : (
                      <>
                        <div className="p-1.5 rounded-full bg-slate-600 group-hover:bg-blue-600/20 transition-colors duration-300">
                          <User
                            size={27}
                            className="text-slate-100 group-hover:text-cyan-400 transition-colors duration-300"
                          />
                        </div>
                        <div className="text-xs text-slate-100">
                          <p className="font-semibold group-hover:text-cyan-400 transition-colors duration-300 text-sm">
                            Join / Sign in
                          </p>
                          <span className="text-xs text-slate-400">
                            My Account
                          </span>
                        </div>
                        <ChevronDown
                          size={15}
                          className="text-slate-200 group-hover:text-slate-300 transition-colors"
                        />
                      </>
                    )}
                  </div>

                  {/* User Dropdown Menu */}
                  {showUserDropdown && (
                    <div className="absolute -right-10">
                      <div className="z-[99999]  mt-1 w-80 bg-white rounded-xl shadow-2xl border border-gray-200  animate-in slide-in-from-top-2 duration-200">
                        {!session ? (
                          <div>
                            {/* Promotion Section */}
                            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-4 rounded-t-xl text-white text-center ">
                              <div className="flex items-center justify-center gap-2 mb-2 !bg-transparent">
                                <Gift className="w-5 h-5" />
                                <span className="font-bold text-lg">
                                  $15 off for New users
                                </span>
                              </div>
                            </div>

                            {/* Auth Buttons */}
                            <div className="p-4 space-y-3 !bg-white">
                              <Button
                                // href="/auth/signup"
                                className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-600 text-white font-bold py-0 px-4 rounded-lg transition duration-500 text-center block cursor-pointer"
                                onClick={handleSignInClick}
                                // onClick={() => setShowUserDropdown(false)}
                              >
                                Join free
                              </Button>
                              <Button
                                // href="/auth/signin"
                                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold border px-4 rounded-lg transition-all duration-300 text-center block cursor-pointer"
                                onClick={handleSignInClick}
                                // onClick={() => setShowUserDropdown(false)}
                              >
                                Sign in
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="p-4">
                            <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-200">
                              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full flex items-center justify-center">
                                <CircleUser size={24} className="text-white" />
                              </div>
                              <div>
                                <p className="font-semibold text-gray-800">
                                  {session.user?.name}
                                </p>
                                <p className="text-sm text-gray-600">
                                  {session.user?.email}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Menu Items */}
                        <div className="px-4 pb-4 overflow-y-auto h-80 !bg-white">
                          <div className="space-y-1 !bg-white">
                            <Link
                              href="/dashboard"
                              className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors  duration-200"
                              onClick={() => setShowUserDropdown(false)}
                            >
                              <User className="w-4 h-4" />
                              <span className="text-sm font-medium">
                                My GadCheap
                              </span>
                            </Link>
                            <Link
                              href="/my-orders"
                              className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                              onClick={() => setShowUserDropdown(false)}
                            >
                              <Package className="w-4 h-4" />
                              <span className="text-sm font-medium">
                                My Orders
                              </span>
                            </Link>
                            <Link
                              href="/my-reviews"
                              className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                              onClick={() => setShowUserDropdown(false)}
                            >
                              <Star className="w-4 h-4" />
                              <span className="text-sm font-medium">
                                My Reviews
                              </span>
                            </Link>
                            <Link
                              href="/my-coupons"
                              className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                              onClick={() => setShowUserDropdown(false)}
                            >
                              <Gift className="w-4 h-4" />
                              <span className="text-sm font-medium">
                                My Coupons
                              </span>
                            </Link>
                            <Link
                              href="/my-favorites"
                              className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                              onClick={() => setShowUserDropdown(false)}
                            >
                              <Heart className="w-4 h-4" />
                              <span className="text-sm font-medium">
                                My Favorites
                              </span>
                            </Link>
                            <Link
                              href="/buying-request"
                              className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                              onClick={() => setShowUserDropdown(false)}
                            >
                              <FileText className="w-4 h-4" />
                              <span className="text-base font-medium">
                                My Buying Request
                              </span>
                            </Link>
                          </div>

                          <div className="border-t border-gray-200 mt-3 pt-3 space-y-1 !bg-white">
                            <Link
                              href="/customer-service"
                              className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                              onClick={() => setShowUserDropdown(false)}
                            >
                              <MessageCircle className="w-4 h-4" />
                              <span className="text-base font-medium">
                                Customer Service
                              </span>
                            </Link>
                            <Link
                              href="/ip-protection"
                              className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                              onClick={() => setShowUserDropdown(false)}
                            >
                              <Shield className="w-4 h-4" />
                              <span className="text-base font-medium">
                                IP Protection Portal
                              </span>
                            </Link>
                          </div>

                          <div className="border-t border-gray-200 mt-3 pt-3 !bg-white">
                            <Link
                              href="/submit-buying-request"
                              className="flex items-center gap-3 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                              onClick={() => setShowUserDropdown(false)}
                            >
                              <HelpCircle className="w-4 h-4" />
                              <span className="text-sm font-medium">
                                Submit a Buying Request
                              </span>
                            </Link>
                            <p className="text-xs text-gray-500 px-3 mt-1">
                              Can&apos;t find what you need?
                            </p>
                          </div>

                          {session && (
                            <div className="border-t border-gray-200 mt-3 pt-3">
                              <button
                                onClick={handleLogout}
                                className="w-full cursor-pointer text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-sm transition-colors duration-200 text-sm font-medium"
                              >
                                Sign Out
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* History */}
                <div
                  className="relative"
                  onMouseEnter={() => setShowHistoryModal(true)}
                  onMouseLeave={() => setShowHistoryModal(false)}
                >
                  {/* The Link */}
                  <Link href="/history" className="group">
                    <div className="p-2.5 rounded-xl transition-all duration-300">
                      <Clock
                        size={30}
                        className="text-slate-200 group-hover:text-purple-400 transition-colors duration-300"
                      />
                    </div>
                  </Link>

                  {/* Modal */}
                  <AnimatePresence>
                    {showHistoryModal && (
                      <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        transition={{ duration: 0.3 }}
                        className="absolute bottom-[-70px] left-1/2 -translate-x-1/2 w-72 bg-white text-slate-900 rounded-md h-60 overflow-y-auto top-full p-4 mt-3 shadow-lg"
                      >
                        {recentProducts.length > 0 ? (
                          <div>
                            <p className="text-sm font-semibold text-start mb-4 flex items-center gap-1">
                              <History size={15}></History>
                              Recently Viewed
                            </p>
                            <div className="grid grid-cols-1 items-center gap-2 overflow-x-auto">
                              {recentProducts.map((p) => (
                                <Link
                                  key={p.id}
                                  href={`/products/${p.id}`}
                                  className="flex items-center gap-2"
                                >
                                  <Image
                                    src={p?.image_path || noImage}
                                    alt={p?.name}
                                    width={60}
                                    height={60}
                                    className="rounded-sm border"
                                  />
                                  <span className="text-xs text-start font-medium poppins line-clamp-1 mt-1 text-black">
                                    {p.name}
                                  </span>
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <p className="text-sm font-medium text-center">
                            View your browsing or purchase history here.
                          </p>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Wishlist */}
                <Link href="/wishlist" className="group">
                  <div className="p-2.5 rounded-xl transition-all duration-300">
                    <div className="relative">
                      <Heart
                        size={28}
                        className="text-slate-200 group-hover:text-red-400 transition-colors duration-300"
                      />

                      {wishlistCount > 0 ? (
                        <span className="absolute -top-1.5 -right-1.5 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white text-[9px] rounded-full h-4 w-4 flex items-center justify-center font-semibold shadow-lg border border-blue-400/30">
                          {isClient ? wishlistCount : 0}
                        </span>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                </Link>

                {/* Cart */}
                <Link href="/cart" className="relative group">
                  <div className="flex items-center gap-1.5 p-2.5 rounded-xl transition-all duration-300 hover:border-slate-600/50">
                    <div className="relative">
                      <ShoppingBag
                        size={28}
                        className="text-slate-200 group-hover:text-cyan-400 transition-colors duration-300"
                      />

                      {cartItemCount > 0 ? (
                        <span className="absolute -top-1.5 -right-1.5 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white text-[9px] rounded-full h-4 w-4 flex items-center justify-center font-semibold shadow-lg border border-blue-400/30">
                          {isClient ? cartItemCount : 0}
                        </span>
                      ) : (
                        ""
                      )}
                    </div>

                    <span className="text-sm font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors duration-300">
                      <span className="hidden xl:inline">Cart</span>
                      <span className="xl:hidden">
                        {isClient ? cartItemCount : 0}
                      </span>
                    </span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* search for mobile */}
      <>
        <div className="bg-white rounded-3xl text-black flex relative container mt-2 md:hidden">
          <input
            onClick={() => setOpen(true)}
            className="px-4 py-2 rounded-3xl w-full border placeholder:text-gray-800 shadow"
            placeholder={placeholder}
          />
          <IoSearchOutline
            size={20}
            className="absolute right-5 top-3 text-gray-600"
          />
        </div>

        {/* Fullscreen Modal */}
        {open && (
          <div className="fixed inset-0 bg-white text-black p-4 overflow-y-auto animate-in slide-in-from-bottom-2 z-[99999]">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <input
                autoFocus
                type="text"
                onChange={handleSearchChange}
                value={keyword}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSearchChange(keyword)
                }
                placeholder="Search products, brands, categories..."
                className="w-full px-4 py-2 border rounded-full bg-white shadow focus:outline-none"
              />
              <button
                onClick={() => setOpen(false)}
                className="ml-2 text-sm text-gray-800 font-semibold"
              >
                Cancel
              </button>
            </div>

            {/* Search History */}
            {history.length > 0 && (
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-sm font-semibold">Search History</h4>
                  <button
                    onClick={() => {
                      localStorage.removeItem("searchHistory");
                      setHistory([]);
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-500" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {history.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSearchChange(item)}
                      className="text-sm px-3 py-1.5 bg-gray-200 rounded-full hover:bg-gray-300"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Hot Searches */}
            {searchedItems.length < 0 ? (
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-sm font-semibold">Hot Searches</h4>
                  <button>
                    <RefreshCcw className="w-4 h-4 text-gray-400 hover:text-black" />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {hotSearches.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSearchChange(item)}
                      className="text-sm px-3 py-1.5 bg-gray-100 rounded-full hover:bg-gray-200"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              ""
            )}

            {/* Search Results */}
            {searchedItems.length > 0 && (
              <div className="mt-6">
                <h4 className="text-sm font-semibold mb-2">Search Results</h4>

                <div className="grid grid-cols-1 gap-4">
                  {searchedItem.map((product) => (
                    <Link
                      onClick={handleProductClick}
                      href={`/products/${product.id}`}
                      key={product.id}
                      className="border rounded-lg p-2 shadow-sm bg-white flex items-start gap-2"
                    >
                      <Image
                        width={100}
                        height={100}
                        src={
                          product?.image_paths
                            ? product?.image_paths[0]
                            : noImage || noImage
                        }
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-md"
                      />
                      <div className="space-y-1">
                        <h4 className="text-xs font-semibold mt-1 text-ellipsis line-clamp-2">
                          {product.name || "n/a"}
                        </h4>
                        <p className="text-sm font-bold text-blue-800">
                          ৳{product.price || 0}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </>

      {/* Mobile Search Modal */}
      {searchBar && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center z-[200] items-start px-4 lg:hidden pb-16">
          <div className="mt-16 p-5 rounded-xl flex flex-col justify-center bg-slate-800/98 backdrop-blur-md text-white w-[95%] md:w-[500px] max-h-[80vh] overflow-hidden shadow-2xl animate-in slide-in-from-top-4 duration-500 border border-slate-700/50">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-slate-100">
                Search Products
              </h3>
              <button
                onClick={() => setSearchBar(false)}
                className="text-slate-400 hover:text-slate-200 p-1.5 rounded-full hover:bg-slate-700/50 transition-all duration-300"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative mb-5">
              <input
                autoFocus
                type="text"
                onChange={handleSearchChange}
                value={keyword}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSearchChange(keyword)
                }
                placeholder="Search products, brands, categories..."
                className="w-full p-3 pl-12 border-2 border-slate-700 rounded-lg focus:outline-none focus:ring-4 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all duration-300 text-sm bg-slate-700/50 backdrop-blur-sm text-white placeholder:text-slate-400"
              />
              <IoSearchOutline
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400"
                size={18}
              />
              {/* {keyword && (
                <button
                  onClick={() => {
                    setKeyword("");
                    setSearchText("");
                    setSearchedItem([]);
                  }}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-200 p-1 rounded-full hover:bg-slate-700/50 transition-all duration-300"
                >
                  <X size={14} />
                </button>
              )} */}
            </div>

            {/* pc Search Results */}
            {showBar && keyword && (
              <div className="max-h-[55vh] overflow-y-auto">
                {loading ? (
                  <div className="flex justify-center items-center py-12">
                    <div className="flex flex-col items-center">
                      <div className="relative">
                        <div className="w-10 h-10 border-4 border-slate-700 rounded-full animate-spin"></div>
                        <div className="absolute top-0 left-0 w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                      <p className="text-sm text-slate-400 mt-3 font-medium">
                        Searching products...
                      </p>
                    </div>
                  </div>
                ) : searchedItem?.length > 0 ? (
                  <div className="space-y-5">
                    <div className="text-sm text-slate-400 font-semibold flex items-center">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2 animate-pulse"></div>
                      Found {searchedItem.length} products
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-sm font-bold text-slate-200 border-b border-slate-700 pb-2 flex items-center">
                        <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-2"></div>
                        Products
                      </h4>

                      {searchedItem.slice(0, 8).map((item, idx) => (
                        <Link
                          key={idx}
                          href={`/products/${sanitizeSlug(item?.name)}/${
                            item?.id
                          }`}
                          onClick={() => handleProductClick(item)}
                          className="flex items-center gap-3 p-3 hover:bg-slate-700/50 rounded-lg transition-all duration-300 border border-slate-700/30 hover:border-cyan-500/30 group"
                        >
                          <div className="relative w-14 h-14 bg-slate-800/50 rounded-lg overflow-hidden flex-shrink-0 border border-slate-700/50">
                            <Image
                              src={
                                item?.image_paths?.[0] ||
                                item?.image_path ||
                                noImage
                              }
                              alt={item.name}
                              fill
                              className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-slate-200 line-clamp-1 group-hover:text-cyan-400 transition-colors duration-300">
                              {item.name}
                            </h4>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {item.brands?.name || item.brand_name || "Brand"}{" "}
                              • {item.category?.name || "Category"}
                            </p>
                            {item.retails_price && (
                              <p className="text-sm font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mt-0.5">
                                ৳ {item.retails_price.toLocaleString()}
                              </p>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>

                    {searchedItem.length > 8 && (
                      <div className="border-t border-slate-700 pt-3">
                        <Link
                          href={`/all-search-result?q=${encodeURIComponent(
                            keyword
                          )}`}
                          onClick={() => {
                            setShowBar(false);
                            setSearchBar(false);
                            localStorage.setItem(
                              "searchResults",
                              JSON.stringify(searchedItem)
                            );
                            localStorage.setItem("searchKeyword", keyword);
                          }}
                          className="flex items-center justify-center w-full p-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-lg transition-all duration-300 font-semibold shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-0.5"
                        >
                          View all {searchedItem.length} products
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="ml-2"
                          >
                            <path d="m9 18 6-6-6-6" />
                          </svg>
                        </Link>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12">
                    <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
                      <IoSearchOutline className="w-8 h-8 text-slate-500" />
                    </div>
                    <p className="text-sm text-slate-400 text-center font-semibold mb-1">
                      No products found
                    </p>
                    <p className="text-xs text-slate-500 text-center">
                      Try different keywords or browse categories
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Navbar - Always visible on mobile with smaller height */}
      <div
        className={`col-span-full hidden md:block transition relative bottom-2 ${
          !showUserDropdown && !focused && !keyword
            ? "isolate z-[9]"
            : "z-[99] bottom-2 relative"
        } `}
      >
        <BottomNavbar menuItems={menuItems} categories={categories} />
      </div>
    </div>
  );
}
