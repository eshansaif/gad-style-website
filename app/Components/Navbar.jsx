// "use client"

// import { useCallback, useEffect, useRef, useState } from "react"
// import companyLogo from "../../public/gadcheap-01.png"
// import Image from "next/image"
// import Link from "next/link"
// import axios from "axios"
// import { usePathname, useSearchParams } from "next/navigation"
// import { CircleUser, Heart, History, SearchIcon, User, X } from "lucide-react"
// import { LiaShoppingCartSolid } from "react-icons/lia"
// import { IoCloseSharp, IoSearchSharp, IoSearchOutline, IoNewspaperOutline } from "react-icons/io5"
// import { Menu } from "lucide-react"
// import noImg from "../../public/no-image.jpg"
// import { Gift } from "lucide-react"
// import useStore from "../CustomHooks/useStore"
// import { userId } from "../(home)/page"
// import TopHeader from "./TopHeader"
// import BottomNavbar from "./BottomNavbar"

// const Navbar = ({ data }) => {
//   const {
//     getCartItems,
//     refetch,
//     setRefetch,
//     setOpenCart,
//     openCart,
//     getWishList,
//     isLoginModal,
//     setIsLoginModal,
//     setToken,
//     setHasToken,
//     setIsRegistered,
//     isRegistered,
//     setReload,
//     reload,
//     userInfo,
//     setUserInfo,
//   } = useStore()

//   // Search states - matching original functionality
//   const [keyword, setKeyword] = useState("")
//   const [searchText, setSearchText] = useState("") // Added for compatibility
//   const [searchedItem, setSearchedItem] = useState([])
//   const [showUserInfo, setShowUserInfo] = useState(false)
//   const [searchBar, setSearchBar] = useState(false)
//   const [showBar, setShowBar] = useState(false)
//   const [focused, setfocused] = useState(false)
//   const [email, setEmail] = useState(null)
//   const [user, setUser] = useState(null)
//   const [isOpen, setIsOpen] = useState(false)
//   const pathname = useSearchParams()
//   const searchBarRef = useRef(null)
//   const debounceRef = useRef(null)
//   const searchInputRef = useRef(null)
//   const searchResultsRef = useRef(null)
//   const [inputFocused, setInputFocused] = useState(false)
//   const [loading, setLoading] = useState(false)

//   const categoryRef = useRef(null)
//   const [showCategory, setShowCategory] = useState(false)

//   // All products state for search functionality
//   const [allProducts, setAllProducts] = useState([])

//   // Enhanced scroll states
//   const [isScrolled, setIsScrolled] = useState(false)
//   const [showTopHeader, setShowTopHeader] = useState(true)
//   const [showBottomNavbar, setShowBottomNavbar] = useState(true)
//   const [lastScrollY, setLastScrollY] = useState(0)
//   const [scrollDirection, setScrollDirection] = useState("up")

//   useEffect(() => {
//     if (userInfo) {
//       setEmail(userInfo.email)
//       setReload(false)
//     }
//   }, [userInfo, email, reload])

//   useEffect(() => {
//     getCartItems()
//     if (refetch) {
//       getCartItems()
//       setRefetch(false)
//     }
//   }, [refetch, getCartItems, setRefetch])

//   useEffect(() => {
//     getWishList()
//     if (refetch) {
//       setRefetch(false)
//       getWishList()
//     }
//   }, [refetch, getWishList, setRefetch])

//   useEffect(() => {
//     if (pathname.get("login") == "false") {
//       setIsLoginModal(true)
//     }
//   }, [pathname, setIsLoginModal])

//   const items = getCartItems()
//   const total = items?.reduce((acc, curr) => (acc += curr.quantity), 0) || 0

//   // Fetch all products for search functionality
//   useEffect(() => {
//     axios
//       .get(`${process.env.NEXT_PUBLIC_API}/public/all-products?user_id=${userId}`)
//       .then((res) => {
//         setAllProducts(res.data.data)
//       })
//       .catch((err) => console.log(err))
//   }, [])

//   // Enhanced scroll detection with smooth animations
//   useEffect(() => {
//     const handleScroll = () => {
//       const currentScrollY = window.scrollY
//       const scrollThreshold = 100
//       const scrollDelta = 10 // Minimum scroll distance to trigger hide/show

//       // Determine scroll direction
//       const direction = currentScrollY > lastScrollY ? "down" : "up"
//       setScrollDirection(direction)

//       // Set if scrolled past threshold
//       setIsScrolled(currentScrollY > scrollThreshold)

//       // Show/hide top and bottom navbars based on scroll behavior
//       if (currentScrollY > scrollThreshold) {
//         if (direction === "down" && Math.abs(currentScrollY - lastScrollY) > scrollDelta) {
//           // Scrolling down significantly - hide top and bottom navbars
//           setShowTopHeader(false)
//           setShowBottomNavbar(false)
//         } else if (direction === "up" && Math.abs(lastScrollY - currentScrollY) > scrollDelta) {
//           // Scrolling up significantly - show top and bottom navbars
//           setShowTopHeader(true)
//           setShowBottomNavbar(true)
//         }
//       } else {
//         // At top of page - show all navbars
//         setShowTopHeader(true)
//         setShowBottomNavbar(true)
//       }

//       setLastScrollY(currentScrollY)
//     }

//     // Throttle scroll events for better performance
//     let ticking = false
//     const throttledHandleScroll = () => {
//       if (!ticking) {
//         requestAnimationFrame(() => {
//           handleScroll()
//           ticking = false
//         })
//         ticking = true
//       }
//     }

//     window.addEventListener("scroll", throttledHandleScroll, { passive: true })
//     return () => window.removeEventListener("scroll", throttledHandleScroll)
//   }, [lastScrollY])

//   // Sanitize slug function from original Search component
//   const sanitizeSlug = (str) => {
//     return str
//       ?.toLowerCase()
//       .replace(/\s+/g, "-") // Replace spaces with dashes
//       .replace(/[^a-z0-9-]/g, "") // Remove special characters
//   }

//   // Update recent views function from original Search component
//   const updateRecentViews = (product) => {
//     if (!product?.id) return

//     let recentViews = JSON.parse(localStorage.getItem("recentlyViewed") || "[]")

//     // Remove existing entry if present
//     recentViews = recentViews.filter((p) => p.id !== product.id)

//     // Add new entry to beginning
//     recentViews.unshift({
//       id: product.id,
//       name: product.name,
//       image: product.image_path || product.images?.[0] || noImg.src,
//       price: product.retails_price,
//       discount: product.discount || 0,
//     })

//     // Keep only last 6 items
//     if (recentViews.length > 6) recentViews.pop()

//     localStorage.setItem("recentlyViewed", JSON.stringify(recentViews))
//   }

//   // Enhanced search function that uses both API and local filtering
//   const searchedItems = (value) => {
//     if (value) {
//       setShowBar(true)
//       setLoading(true)

//       // First, try local filtering for faster results
//       const localFiltered = allProducts?.filter(
//         (item) =>
//           item.name?.toLowerCase().startsWith(value.toLowerCase()) ||
//           item.brand_name?.toLowerCase().startsWith(value.toLowerCase()) ||
//           item.brands?.name?.toLowerCase().startsWith(value.toLowerCase()),
//       )

//       if (localFiltered && localFiltered.length > 0) {
//         setSearchedItem(localFiltered)
//         setLoading(false)
//       }

//       // Then make API call for comprehensive results
//       axios
//         .post(`${process.env.NEXT_PUBLIC_API}/public/search-product`, {
//           keyword: value,
//           user_id: userId,
//           limit: 1000,
//         })
//         .then((res) => {
//           setSearchedItem(res.data.data.data)
//           setLoading(false)
//         })
//         .catch((err) => {
//           console.log(err)
//           setLoading(false)
//         })
//     } else {
//       setShowBar(false)
//       setSearchedItem([])
//     }
//   }

//   const handleClose = useCallback(
//     (e) => {
//       if (
//         searchInputRef.current &&
//         searchResultsRef.current &&
//         (searchInputRef.current.contains(e.target) || searchResultsRef.current.contains(e.target))
//       ) {
//         return
//       }

//       setShowBar(false)
//     },
//     [searchInputRef, searchResultsRef],
//   )

//   const handleModalClose = () => setIsLoginModal(false)

//   useEffect(() => {
//     document.addEventListener("click", handleClose)
//     return () => document.removeEventListener("click", handleClose)
//   }, [handleClose])

//   const handleUserInfo = () => {
//     setShowUserInfo(true)
//   }

//   const handleLogout = () => {
//     setShowUserInfo(false)
//     localStorage.removeItem("token")
//     localStorage.removeItem("user")
//     setToken(null)
//     setHasToken(false)
//     setEmail(null)
//   }

//   const [isSidebarOpen, setIsSidebarOpen] = useState(false)
//   const pathnam = usePathname()

//   const toggleSidebar = () => {
//     setIsSidebarOpen((prev) => !prev)
//   }

//   useEffect(() => {
//     setIsSidebarOpen(false)
//   }, [pathnam])

//   const getUniqueCategories = () => {
//     const categories = searchedItem?.map((item) => item?.category).filter(Boolean)
//     const uniqueCategories = categories?.reduce((acc, category) => {
//       if (!acc.find((cat) => cat?.id === category?.id)) {
//         acc.push(category)
//       }
//       return acc
//     }, [])
//     return uniqueCategories
//   }

//   const handleSearchChange = (e) => {
//     // const value = e.target.value
//     // setKeyword(value)
//     // setSearchText(value)

//     if (debounceRef.current) {
//       clearTimeout(debounceRef.current)
//     }

//     if (value.trim() === "") {
//       setShowBar(false)
//       setSearchedItem([])
//       return
//     }

//     debounceRef.current = setTimeout(() => {
//       searchedItems(value)
//     }, 500)
//   }

//   const handleMobileSearch = () => {
//     setSearchBar(true)
//   }

//   const handleProductClick = (item) => {
//     updateRecentViews(item)
//     setKeyword("")
//     setSearchText("")
//     setSearchedItem([])
//     setShowBar(false)
//     setSearchBar(false)
//   }

//   return (
//     <div className="relative">
//       {/* Top Header with smooth hide/show animation */}
//       <div
//         className={`transition-all duration-300 ease-in-out transform ${
//           showTopHeader ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
//         } `}
//       >
//         <TopHeader />
//       </div>

//       {/* Main Navbar - Always Sticky */}
//       <div
//         className={`w-full py-3 bg-[#000000] transition-all duration-300 ease-in-out transform left-0 right-0 z-[99] ${isScrolled ? "fixed top-0 left-0 right-0 z-[100]" : "relative"}`}
//       >
//         {/* Desktop menu */}
//         <div className="flex gap-4 lg:gap-16 justify-between items-center text-[#1203F4] w-11/12 mx-auto">
//           {/* Mobile Menu Button */}
//           <div className="lg:hidden block" onClick={toggleSidebar}>
//             <Menu className="text-white text-xl cursor-pointer hover:text-[#1203F4] transition-colors" size={24} />
//           </div>

//           {/* Mobile Sidebar */}
//           <div
//             className={`fixed top-0 left-0 h-full w-3/5 max-w-xs bg-[#ffffff] text-black p-5 shadow-2xl z-[150] transform transition-transform duration-300 ${
//               isSidebarOpen ? "translate-x-0" : "-translate-x-full"
//             }`}
//           >
//             <div className="flex justify-between items-center p-2 border-b-2 border-[#1203F4] mb-4">
//               <div>
//                 <Image
//                   width={100}
//                   height={40}
//                   src={companyLogo || "/placeholder.svg"}
//                   alt="logo"
//                   className="w-auto h-auto"
//                 />
//               </div>
//               <IoCloseSharp
//                 size={24}
//                 className="cursor-pointer hover:text-[#1203F4] transition-colors"
//                 onClick={toggleSidebar}
//               />
//             </div>
//             <ul className="mt-4 space-y-4 px-3 max-h-[80vh] overflow-y-auto">
//               {data?.data?.length &&
//                 data?.data.map((item, idx) => {
//                   return (
//                     <Link
//                       key={idx}
//                       onClick={() => {
//                         setIsOpen(false)
//                         toggleSidebar()
//                       }}
//                       href={`/category/${encodeURIComponent(item?.category_id)}?category=${encodeURIComponent(
//                         item?.name,
//                       )}&total=${encodeURIComponent(item?.product_count)}`}
//                       className="block text-black text-sm text-nowrap hover:text-[#1203F4] transition-all ease-in-out hover:font-semibold py-2 px-3 rounded-lg hover:bg-gray-50"
//                     >
//                       {item.name}
//                     </Link>
//                   )
//                 })}
//             </ul>
//           </div>

//           {/* Overlay for Sidebar */}
//           {isSidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-[140]" onClick={toggleSidebar} />}

//           {/* Logo */}
//           <Link href="/" className="flex-shrink-0">
//             <Image
//               src={companyLogo || noImg}
//               alt="company-logo"
//               height={50}
//               width={70}
//               className="w-auto h-auto hover:opacity-80 transition-opacity"
//             />
//           </Link>

//           {/* Desktop Search Bar */}
//           <div className="hidden lg:flex flex-1 justify-center max-w-2xl mx-4">
//             <div className="relative w-full">
//               <input
//                 // ref={searchInputRef}
//                 onFocus={() => {
//                   setfocused(true)
//                   if (keyword.trim() !== "") {
//                     setShowBar(true)
//                   }
//                 }}
//                 onChange={handleSearchChange}
//                 // value={keyword}
//                 onBlur={() => setfocused(false)}
//                 type="text"
//                 placeholder="Search for products, brands, categories..."
//                 className="w-full p-2 px-4 pr-10 placeholder:text-gray-500 font-medium outline-none text-black bg-white text-sm rounded-full border-2 border-gray-200 focus:border-[#1203F4] focus:ring-2 focus:ring-[#1203F4]/20 transition-all duration-200"
//               />
//               <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#1203F4] text-white p-2 px-3 rounded-2xl hover:bg-[#0f02d4] transition-colors duration-200 shadow-md">
//                 <IoSearchSharp size={18} />
//               </button>

//               {/* Desktop Search Results */}
//               {showBar && keyword && (
//                 <div
//                   ref={searchResultsRef}
//                   className="absolute top-full mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 z-[200] max-h-[80vh] overflow-hidden w-full lg:w-[150%] lg:left-[-25%] animate-in slide-in-from-top-2 duration-200"
//                 >
//                   <div className="flex">
//                     {/* Categories Sidebar */}
//                     {getUniqueCategories()?.length > 0 && (
//                       <div className="w-1/4 border-r border-gray-100 bg-gray-50">
//                         <div className="p-4">
//                           <h4 className="text-sm font-semibold text-gray-800 mb-3 flex items-center">
//                             <span className="w-2 h-2 bg-[#1203F4] rounded-full mr-2"></span>
//                             Categories
//                           </h4>
//                           <div className="space-y-2 max-h-[60vh] overflow-y-auto">
//                             {getUniqueCategories()?.map((category, idx) => (
//                               <Link
//                                 key={idx}
//                                 href={`/category/${encodeURIComponent(category?.id)}?category=${encodeURIComponent(
//                                   category?.name,
//                                 )}&total=${encodeURIComponent(
//                                   searchedItem?.filter((item) => item.category?.id === category.id).length,
//                                 )}`}
//                                 onClick={() => {
//                                   setKeyword("")
//                                   setSearchText("")
//                                   setSearchedItem([])
//                                   setShowBar(false)
//                                 }}
//                                 className="block p-3 rounded-lg hover:bg-white transition-all duration-200 cursor-pointer group border border-transparent hover:border-[#1203F4]/20"
//                               >
//                                 <p className="text-sm text-gray-700 font-medium group-hover:text-[#1203F4] transition-colors">
//                                   {category.name}
//                                 </p>
//                                 <p className="text-xs text-gray-500 mt-1">
//                                   {searchedItem?.filter((item) => item.category?.id === category.id).length} products
//                                 </p>
//                               </Link>
//                             ))}
//                           </div>
//                         </div>
//                       </div>
//                     )}

//                     {/* Products */}
//                     <div className={`${getUniqueCategories()?.length > 0 ? "w-3/4" : "w-full"} p-4`}>
//                       {loading ? (
//                         <div className="flex justify-center items-center py-12">
//                           <div className="flex flex-col items-center">
//                             <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#1203F4] mb-3"></div>
//                             <p className="text-sm text-gray-500">Searching products...</p>
//                           </div>
//                         </div>
//                       ) : searchedItem?.length > 0 ? (
//                         <>
//                           <div className="flex justify-between items-center mb-4">
//                             <div className="text-sm font-medium text-gray-600 flex items-center">
//                               <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
//                               Found {searchedItem.length} products
//                             </div>
//                             <button
//                               onClick={() => setShowBar(false)}
//                               className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors"
//                             >
//                               <X size={16} />
//                             </button>
//                           </div>
//                           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 max-h-[60vh] overflow-y-auto pr-2">
//                             {searchedItem?.slice(0, 12)?.map((item, idx) => (
//                               <Link
//                                 key={idx}
//                                 href={`/products/${sanitizeSlug(item?.name)}/${item?.id}`}
//                                 onClick={() => handleProductClick(item)}
//                                 className="flex flex-col bg-white border border-gray-200 rounded-lg p-3 hover:shadow-lg transition-all duration-200 hover:border-[#1203F4]/30 hover:-translate-y-1 group"
//                               >
//                                 <div className="relative w-full h-32 bg-gray-100 rounded-lg overflow-hidden mb-3">
//                                   <Image
//                                     src={
//                                       item?.images?.[0] ||
//                                       item?.image_path ||
//                                       noImg ||
//                                       "/placeholder.svg?height=128&width=128" ||
//                                       "/placeholder.svg"
//                                     }
//                                     alt={item.name}
//                                     fill
//                                     className="object-cover group-hover:scale-105 transition-transform duration-200"
//                                   />
//                                 </div>
//                                 <div className="flex-1">
//                                   <h4 className="text-sm font-medium text-gray-900 line-clamp-2 mb-1 group-hover:text-[#1203F4] transition-colors">
//                                     {item.name}
//                                   </h4>
//                                   <p className="text-xs text-gray-500 mb-2">
//                                     {item.brands?.name || item.brand_name || "Brand"} •{" "}
//                                     {item.category?.name || "Category"}
//                                   </p>
//                                   {item.retails_price && (
//                                     <p className="text-sm font-semibold text-[#1203F4]">
//                                       ৳ {item.retails_price.toLocaleString()}
//                                     </p>
//                                   )}
//                                 </div>
//                               </Link>
//                             ))}
//                           </div>
//                           {searchedItem.length > 12 && (
//                             <div className="mt-4 pt-4 border-t border-gray-100">
//                               <Link
//                                 href={`/all-search-result?q=${encodeURIComponent(keyword)}`}
//                                 onClick={() => {
//                                   setShowBar(false)
//                                   localStorage.setItem("searchResults", JSON.stringify(searchedItem))
//                                   localStorage.setItem("searchKeyword", keyword)
//                                 }}
//                                 className="text-sm text-[#1203F4] font-medium flex items-center justify-center w-full hover:underline py-2 px-4 rounded-lg hover:bg-[#1203F4]/5 transition-colors"
//                               >
//                                 View all {searchedItem.length} results
//                                 <svg
//                                   xmlns="http://www.w3.org/2000/svg"
//                                   width="16"
//                                   height="16"
//                                   viewBox="0 0 24 24"
//                                   fill="none"
//                                   stroke="currentColor"
//                                   strokeWidth="2"
//                                   strokeLinecap="round"
//                                   strokeLinejoin="round"
//                                   className="ml-1"
//                                 >
//                                   <path d="m9 18 6-6-6-6" />
//                                 </svg>
//                               </Link>
//                             </div>
//                           )}
//                         </>
//                       ) : (
//                         <div className="flex flex-col items-center justify-center py-12 px-4">
//                           <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
//                             <IoSearchOutline className="w-8 h-8 text-gray-400" />
//                           </div>
//                           <p className="text-sm text-gray-600 text-center font-medium">
//                             No products found matching "{keyword}"
//                           </p>
//                           <p className="text-xs text-gray-400 text-center mt-2">
//                             Try using different keywords or check for spelling errors
//                           </p>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Right Side Icons */}
//           <div className="flex items-center gap-2 lg:gap-4 text-white">
//             {/* Mobile Search Icon */}
//             <div className="lg:hidden block">
//               <SearchIcon
//                 onClick={handleMobileSearch}
//                 className="cursor-pointer text-white hover:text-[#1203F4] transition-colors p-1 rounded-full hover:bg-gray-800"
//                 size={28}
//               />
//             </div>

//             {/* Desktop Icons */}
//             <div className="items-center gap-3 hidden lg:flex">
//               <Link href="/">
//               {
//                 userInfo ? ( <div className="relative p-2 rounded-full hover:bg-gray-800 transition-colors duration-200 group flex items-center gap-1">
//                   <CircleUser
//                     size={35}
//                     className="text-white cursor-pointer group-hover:text-[#1203F4] transition-colors"
//                   />
//                  <div className="text-sm">
//                    <p>Welcome</p>
//                   <span>Mazharul Isalm</span>
//                  </div>
//                 </div>) : (

//                    <div className="relative p-2 rounded-full hover:bg-gray-800 transition-colors duration-200 group flex items-center gap-1">
//                   <User
//                     size={35}
//                     className="text-white cursor-pointer group-hover:text-[#1203F4] transition-colors"
//                   />
//                  <div className="text-sm">
//                    <p>Join/Sign In</p>
//                   <span>My Gadget & Cheap</span>
//                  </div>
//                 </div>
//                 )
//               }
               
//               </Link>

//               <div class="h-4 border-l-1 border-gray-400 opacity-80"></div>

//               <Link href="/">
//                 <div className="relative p-2 rounded-full hover:bg-gray-800 transition-colors duration-200 group">
//                   <History size={34} className="cursor-pointer text-white group-hover:text-[#1203F4] transition-colors" />
//                 </div>
//               </Link>

//               <Link href='/'>
//               <Heart size={35}></Heart>
//               </Link>

//               <div
//                 onClick={() => setOpenCart(!openCart)}
//                 className="relative p-1 rounded-full transition-colors duration-200 cursor-pointer group flex items-end-safe"
//               >
//                 <LiaShoppingCartSolid
//                   size={40}
//                   className="cursor-pointer group-hover:text-[#1203F4] transition-colors"
//                 />
//                 {total > 0 && (
//                   <span className="absolute -top-0 right-4 bg-[#1203F4] text-white text-[10px] rounded-full h-5 w-5 flex items-center justify-center font-semibold">
//                     {total}
//                   </span>
//                 )}
//                 Cart
//               </div>
//             </div>

           
//           </div>
//         </div>

//         {/* Mobile Search Modal */}
//         {searchBar && (
//           <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center z-[200] items-start px-4 lg:hidden backdrop-blur-sm">
//             <div className="mt-16 p-6 rounded-2xl flex flex-col justify-center bg-white text-black w-[95%] md:w-[500px] max-h-[85vh] overflow-hidden shadow-2xl animate-in slide-in-from-top-4 duration-300">
//               <div className="flex items-center justify-between mb-4">
//                 <h3 className="text-lg font-semibold text-gray-800">Search Products</h3>
//                 <button
//                   onClick={() => setSearchBar(false)}
//                   className="text-gray-500 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors"
//                 >
//                   <X size={20} />
//                 </button>
//               </div>
//               <div className="relative mb-4">
//                 <input
//                   autoFocus
//                   type="text"
//                   onChange={handleSearchChange}
//                   placeholder="Search products, brands, categories..."
//                   className="w-full p-4 pl-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1203F4] focus:border-[#1203F4] transition-all duration-200 text-sm"
//                   value={keyword}
//                 />
//                 <IoSearchOutline
//                   className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
//                   size={20}
//                 />
//                 {keyword && (
//                   <button
//                     onClick={() => {
//                       setKeyword("")
//                       setSearchText("")
//                       setSearchedItem([])
//                     }}
//                     className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
//                   >
//                     <X size={16} />
//                   </button>
//                 )}
//               </div>

//               {/* Mobile Search Results */}
//               {showBar && keyword && (
//                 <div className="max-h-[60vh] overflow-y-auto">
//                   {loading ? (
//                     <div className="flex justify-center items-center py-12">
//                       <div className="flex flex-col items-center">
//                         <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#1203F4] mb-3"></div>
//                         <p className="text-sm text-gray-500">Searching products...</p>
//                       </div>
//                     </div>
//                   ) : searchedItem?.length > 0 ? (
//                     <div className="space-y-4">
//                       <div className="text-sm text-gray-600 font-medium flex items-center">
//                         <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
//                         Found {searchedItem.length} products
//                       </div>

//                       <div className="space-y-3">
//                         <h4 className="text-sm font-semibold text-gray-800 border-b border-gray-200 pb-2 flex items-center">
//                           <span className="w-2 h-2 bg-[#1203F4] rounded-full mr-2"></span>
//                           Products
//                         </h4>
//                         {searchedItem.slice(0, 8).map((item, idx) => (
//                           <Link
//                             key={idx}
//                             href={`/products/${sanitizeSlug(item?.name)}/${item?.id}`}
//                             onClick={() => handleProductClick(item)}
//                             className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-xl transition-all duration-200 border border-gray-100 hover:border-[#1203F4]/30 hover:shadow-md group"
//                           >
//                             <div className="relative w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0 border border-gray-200">
//                               <Image
//                                 src={
//                                   item?.images?.[0] ||
//                                   item?.image_path ||
//                                   noImg ||
//                                   "/placeholder.svg?height=64&width=64" ||
//                                   "/placeholder.svg"
//                                 }
//                                 alt={item.name}
//                                 fill
//                                 className="object-cover group-hover:scale-105 transition-transform duration-200"
//                               />
//                             </div>
//                             <div className="flex-1 min-w-0">
//                               <h4 className="text-sm font-medium text-gray-900 line-clamp-1 group-hover:text-[#1203F4] transition-colors">
//                                 {item.name}
//                               </h4>
//                               <p className="text-xs text-gray-500 mt-1">
//                                 {item.brands?.name || item.brand_name || "Brand"} • {item.category?.name || "Category"}
//                               </p>
//                               {item.retails_price && (
//                                 <p className="text-sm font-semibold text-[#1203F4] mt-1">
//                                   ৳ {item.retails_price.toLocaleString()}
//                                 </p>
//                               )}
//                             </div>
//                           </Link>
//                         ))}
//                       </div>

//                       {searchedItem.length > 8 && (
//                         <div className="border-t border-gray-200 pt-4">
//                           <Link
//                             href={`/all-search-result?q=${encodeURIComponent(keyword)}`}
//                             onClick={() => {
//                               setShowBar(false)
//                               setSearchBar(false)
//                               localStorage.setItem("searchResults", JSON.stringify(searchedItem))
//                               localStorage.setItem("searchKeyword", keyword)
//                             }}
//                             className="flex items-center justify-center w-full p-4 bg-[#1203F4] hover:bg-[#0f02d4] text-white rounded-xl transition-colors font-medium text-sm shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200"
//                           >
//                             View all {searchedItem.length} products
//                             <svg
//                               xmlns="http://www.w3.org/2000/svg"
//                               width="16"
//                               height="16"
//                               viewBox="0 0 24 24"
//                               fill="none"
//                               stroke="currentColor"
//                               strokeWidth="2"
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               className="ml-2"
//                             >
//                               <path d="m9 18 6-6-6-6" />
//                             </svg>
//                           </Link>
//                         </div>
//                       )}

//                       {getUniqueCategories()?.length > 0 && (
//                         <div className="space-y-3 border-t border-gray-200 pt-4">
//                           <h4 className="text-sm font-semibold text-gray-800 border-b border-gray-200 pb-2 flex items-center">
//                             <span className="w-2 h-2 bg-[#1203F4] rounded-full mr-2"></span>
//                             Categories ({getUniqueCategories()?.length})
//                           </h4>
//                           <div className="grid grid-cols-1 gap-3">
//                             {getUniqueCategories()
//                               ?.slice(0, 6)
//                               .map((category, idx) => (
//                                 <Link
//                                   key={idx}
//                                   href={`/category/${encodeURIComponent(category?.id)}?category=${encodeURIComponent(
//                                     category?.name,
//                                   )}&total=${encodeURIComponent(
//                                     searchedItem?.filter((item) => item.category?.id === category.id).length,
//                                   )}`}
//                                   onClick={() => {
//                                     setKeyword("")
//                                     setSearchText("")
//                                     setSearchedItem([])
//                                     setShowBar(false)
//                                     setSearchBar(false)
//                                   }}
//                                   className="flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all duration-200 border border-gray-200 hover:border-[#1203F4]/30 group"
//                                 >
//                                   <div className="flex-1">
//                                     <p className="text-sm font-medium text-gray-700 group-hover:text-[#1203F4] transition-colors">
//                                       {category.name}
//                                     </p>
//                                     <p className="text-xs text-gray-500 mt-1">
//                                       {searchedItem?.filter((item) => item.category?.id === category.id).length}{" "}
//                                       products found
//                                     </p>
//                                   </div>
//                                   <div className="text-gray-400 group-hover:text-[#1203F4] transition-colors">
//                                     <svg
//                                       xmlns="http://www.w3.org/2000/svg"
//                                       width="16"
//                                       height="16"
//                                       viewBox="0 0 24 24"
//                                       fill="none"
//                                       stroke="currentColor"
//                                       strokeWidth="2"
//                                       strokeLinecap="round"
//                                       strokeLinejoin="round"
//                                     >
//                                       <path d="m9 18 6-6-6-6" />
//                                     </svg>
//                                   </div>
//                                 </Link>
//                               ))}
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   ) : (
//                     <div className="flex flex-col items-center justify-center py-12">
//                       <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
//                         <IoSearchOutline className="w-8 h-8 text-gray-400" />
//                       </div>
//                       <p className="text-sm text-gray-600 text-center font-medium">No products found</p>
//                       <p className="text-xs text-gray-400 text-center mt-2">
//                         Try different keywords or browse categories
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Bottom Navbar with smooth hide/show animation */}
//       <div
//         className={`transition-all duration-300 ease-in-out transform ${
//           showBottomNavbar ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
//         } `}
//       >
//         <BottomNavbar
//           setIsLoginModal={setIsLoginModal}
//           openCart={openCart}
//           setOpenCart={setOpenCart}
//           data={data}
//           user={userInfo}
//         />
//       </div>
//     </div>
//   )
// }

// export default Navbar



"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import companyLogo from "../../public/gadcheap-01.png"
import Image from "next/image"
import Link from "next/link"
import axios from "axios"
import { usePathname, useSearchParams } from "next/navigation"
import { CircleUser, Heart, SearchIcon, User, X, ShoppingBag, Menu, Clock, ChevronDown } from "lucide-react"
import { IoCloseSharp, IoSearchSharp, IoSearchOutline } from "react-icons/io5"
import noImg from "../../public/no-image.jpg"
import useStore from "../CustomHooks/useStore"
import { userId } from "../(home)/page"
import TopHeader from "./TopHeader"
import BottomNavbar from "./BottomNavbar"

const Navbar = ({ data }) => {
  const {
    getCartItems,
    refetch,
    setRefetch,
    setOpenCart,
    openCart,
    getWishList,
    isLoginModal,
    setIsLoginModal,
    setToken,
    setHasToken,
    setIsRegistered,
    isRegistered,
    setReload,
    reload,
    userInfo,
    setUserInfo,
  } = useStore()

  // Search states
  const [keyword, setKeyword] = useState("")
  const [searchText, setSearchText] = useState("")
  const [searchedItem, setSearchedItem] = useState([])
  const [showUserInfo, setShowUserInfo] = useState(false)
  const [searchBar, setSearchBar] = useState(false)
  const [showBar, setShowBar] = useState(false)
  const [focused, setfocused] = useState(false)
  const [email, setEmail] = useState(null)
  const [user, setUser] = useState(null)
  const [isOpen, setIsOpen] = useState(false)
  const pathname = useSearchParams()
  const searchBarRef = useRef(null)
  const debounceRef = useRef(null)
  const searchInputRef = useRef(null)
  const searchResultsRef = useRef(null)
  const [inputFocused, setInputFocused] = useState(false)
  const [loading, setLoading] = useState(false)
  const categoryRef = useRef(null)
  const [showCategory, setShowCategory] = useState(false)
  const [allProducts, setAllProducts] = useState([])

  // Enhanced scroll states
  const [isScrolled, setIsScrolled] = useState(false)
  const [showTopHeader, setShowTopHeader] = useState(true)
  const [showBottomNavbar, setShowBottomNavbar] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [scrollDirection, setScrollDirection] = useState("up")

  useEffect(() => {
    if (userInfo) {
      setEmail(userInfo.email)
      setReload(false)
    }
  }, [userInfo, email, reload])

  useEffect(() => {
    getCartItems()
    if (refetch) {
      getCartItems()
      setRefetch(false)
    }
  }, [refetch, getCartItems, setRefetch])

  useEffect(() => {
    getWishList()
    if (refetch) {
      setRefetch(false)
      getWishList()
    }
  }, [refetch, getWishList, setRefetch])

  useEffect(() => {
    if (pathname.get("login") == "false") {
      setIsLoginModal(true)
    }
  }, [pathname, setIsLoginModal])

  const items = getCartItems()
  const total = items?.reduce((acc, curr) => (acc += curr.quantity), 0) || 0

  // Fetch all products for search functionality
  useEffect(() => {
    axios
      .get(`${process.env.NEXT_PUBLIC_API}/public/all-products?user_id=${userId}`)
      .then((res) => {
        setAllProducts(res.data.data)
      })
      .catch((err) => console.log(err))
  }, [])

  // Enhanced scroll detection
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollThreshold = 80
      const scrollDelta = 10

      const direction = currentScrollY > lastScrollY ? "down" : "up"
      setScrollDirection(direction)
      setIsScrolled(currentScrollY > scrollThreshold)

      if (currentScrollY > scrollThreshold) {
        if (direction === "down" && Math.abs(currentScrollY - lastScrollY) > scrollDelta) {
          setShowTopHeader(false)
          setShowBottomNavbar(false)
        } else if (direction === "up" && Math.abs(lastScrollY - currentScrollY) > scrollDelta) {
          setShowTopHeader(true)
          setShowBottomNavbar(true)
        }
      } else {
        setShowTopHeader(true)
        setShowBottomNavbar(true)
      }

      setLastScrollY(currentScrollY)
    }

    let ticking = false
    const throttledHandleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", throttledHandleScroll, { passive: true })
    return () => window.removeEventListener("scroll", throttledHandleScroll)
  }, [lastScrollY])

  const sanitizeSlug = (str) => {
    return str
      ?.toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
  }

  const updateRecentViews = (product) => {
    if (!product?.id) return
    let recentViews = JSON.parse(localStorage.getItem("recentlyViewed") || "[]")
    recentViews = recentViews.filter((p) => p.id !== product.id)
    recentViews.unshift({
      id: product.id,
      name: product.name,
      image: product.image_path || product.images?.[0] || noImg.src,
      price: product.retails_price,
      discount: product.discount || 0,
    })
    if (recentViews.length > 6) recentViews.pop()
    localStorage.setItem("recentlyViewed", JSON.stringify(recentViews))
  }

  const searchedItems = (value) => {
    if (value) {
      setShowBar(true)
      setLoading(true)

      const localFiltered = allProducts?.filter(
        (item) =>
          item.name?.toLowerCase().startsWith(value.toLowerCase()) ||
          item.brand_name?.toLowerCase().startsWith(value.toLowerCase()) ||
          item.brands?.name?.toLowerCase().startsWith(value.toLowerCase()),
      )

      if (localFiltered && localFiltered.length > 0) {
        setSearchedItem(localFiltered)
        setLoading(false)
      }

      axios
        .post(`${process.env.NEXT_PUBLIC_API}/public/search-product`, {
          keyword: value,
          user_id: userId,
          limit: 1000,
        })
        .then((res) => {
          setSearchedItem(res.data.data.data)
          setLoading(false)
        })
        .catch((err) => {
          console.log(err)
          setLoading(false)
        })
    } else {
      setShowBar(false)
      setSearchedItem([])
    }
  }

  const handleClose = useCallback(
    (e) => {
      if (
        searchInputRef.current &&
        searchResultsRef.current &&
        (searchInputRef.current.contains(e.target) || searchResultsRef.current.contains(e.target))
      ) {
        return
      }
      setShowBar(false)
    },
    [searchInputRef, searchResultsRef],
  )

  useEffect(() => {
    document.addEventListener("click", handleClose)
    return () => document.removeEventListener("click", handleClose)
  }, [handleClose])

  const handleLogout = () => {
    setShowUserInfo(false)
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    setToken(null)
    setHasToken(false)
    setEmail(null)
  }

  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const pathnam = usePathname()

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev)
  }

  useEffect(() => {
    setIsSidebarOpen(false)
  }, [pathnam])

  const getUniqueCategories = () => {
    const categories = searchedItem?.map((item) => item?.category).filter(Boolean)
    const uniqueCategories = categories?.reduce((acc, category) => {
      if (!acc.find((cat) => cat?.id === category?.id)) {
        acc.push(category)
      }
      return acc
    }, [])
    return uniqueCategories
  }

  const handleSearchChange = (e) => {
    const value = e.target.value
    setKeyword(value)
    setSearchText(value)

    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }

    if (value.trim() === "") {
      setShowBar(false)
      setSearchedItem([])
      return
    }

    debounceRef.current = setTimeout(() => {
      searchedItems(value)
    }, 500)
  }

  const handleMobileSearch = () => {
    setSearchBar(true)
  }

  const handleProductClick = (item) => {
    updateRecentViews(item)
    setKeyword("")
    setSearchText("")
    setSearchedItem([])
    setShowBar(false)
    setSearchBar(false)
  }

  return (
    <div className="relative pb-0">
      {/* Top Header with smooth hide/show animation */}
      <div
        className={`transition-all duration-500 ease-in-out transform ${
          showTopHeader ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <TopHeader />
      </div>

      {/* Main Navbar - Eye-soothing dark design */}
      <div
        className={`w-full transition-all duration-500 ease-in-out transform ${
          isScrolled ? "fixed top-0 left-0 right-0 z-[100] shadow-2xl backdrop-blur-md" : "relative"
        }`}
      >
        {/* Sophisticated dark background */}
        <div className="absolute inset-0 bg-slate-900/98 backdrop-blur-sm"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-800/40 to-slate-900/80"></div>

        {/* Content */}
        <div className="relative z-10 py-4 lg:py-5">
          <div className="flex gap-3 lg:gap-6 justify-between items-center w-full max-w-7xl mx-auto px-4">
            {/* Mobile Menu Button */}
            <div className="lg:hidden block" onClick={toggleSidebar}>
              <div className="p-2.5 rounded-xl bg-slate-800/60 backdrop-blur-sm hover:bg-slate-700/60 transition-all duration-300 group border border-slate-700/50 hover:border-slate-600/50">
                <Menu className="text-slate-300 group-hover:text-white transition-colors duration-300" size={20} />
              </div>
            </div>

            {/* Mobile Sidebar */}
            <div
              className={`fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-slate-900/98 backdrop-blur-md text-slate-100 shadow-2xl z-[150] transform transition-all duration-500 ease-out border-r border-slate-700/50 ${
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              {/* Sidebar Header */}
              <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6 border-b border-slate-700/50">
                <div className="flex justify-between items-center">
                  <Image
                    width={120}
                    height={45}
                    src={companyLogo || "/placeholder.svg"}
                    alt="Gadget Cheap Logo"
                    className="w-auto h-auto filter brightness-0 invert"
                  />
                  <button
                    onClick={toggleSidebar}
                    className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20"
                  >
                    <IoCloseSharp size={18} className="text-white" />
                  </button>
                </div>
              </div>

              {/* Sidebar Content */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-100 mb-6 flex items-center">
                  <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-cyan-500 rounded-full mr-3"></div>
                  Categories
                </h3>
                <ul className="space-y-2 max-h-[70vh] overflow-y-auto">
                  {data?.data?.length &&
                    data?.data.map((item, idx) => (
                      <Link
                        key={idx}
                        onClick={toggleSidebar}
                        href={`/category/${encodeURIComponent(item?.category_id)}?category=${encodeURIComponent(
                          item?.name,
                        )}&total=${encodeURIComponent(item?.product_count)}`}
                        className="block p-4 rounded-xl hover:bg-slate-800/50 transition-all duration-300 group border border-transparent hover:border-slate-700/50"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-slate-300 group-hover:text-white font-medium transition-colors duration-300">
                            {item.name}
                          </span>
                          <span className="text-xs bg-slate-800 group-hover:bg-blue-600 px-2 py-1 rounded-full text-slate-400 group-hover:text-white transition-all duration-300">
                            {item?.product_count}
                          </span>
                        </div>
                      </Link>
                    ))}
                </ul>
              </div>
            </div>

            {/* Overlay for Sidebar */}
            {isSidebarOpen && (
              <div
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[140] transition-opacity duration-500"
                onClick={toggleSidebar}
              />
            )}

            {/* Logo */}
            <Link href="/" className="flex-shrink-0 group">
              <div className="p-2 rounded-xl bg-slate-800/60 backdrop-blur-sm hover:bg-slate-700/60 transition-all duration-300 border border-slate-700/50 hover:border-slate-600/50">
                <Image
                  src={companyLogo || noImg}
                  alt="Gadget Cheap"
                  height={36}
                  width={70}
                  className="w-auto h-auto group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            </Link>

            {/* Desktop Search Bar */}
            <div className="hidden lg:flex flex-1 justify-center max-w-4xl mx-4">
              <div className="relative w-full">
                <div className="relative group">
                  <input
                    ref={searchInputRef}
                    onFocus={() => {
                      setfocused(true)
                      if (keyword.trim() !== "") {
                        setShowBar(true)
                      }
                    }}
                    onChange={handleSearchChange}
                    value={keyword}
                    onBlur={() => setfocused(false)}
                    type="text"
                    placeholder="Search for products, brands, categories..."
                    className="w-full p-4 px-6 pr-16 placeholder:text-slate-400 font-medium outline-none text-white bg-slate-800/60 backdrop-blur-sm text-sm rounded-2xl border-2 border-slate-700/50 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20 transition-all duration-300 hover:bg-slate-800/80 group-hover:border-slate-600/50"
                  />
                  <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white p-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-cyan-500/25 hover:scale-105">
                    <IoSearchSharp size={16} />
                  </button>
                </div>

                {/* Desktop Search Results */}
                {showBar && keyword && (
                  <div
                    ref={searchResultsRef}
                    className="absolute top-full mt-3 bg-slate-800/98 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-700/50 z-[200] max-h-[85vh] overflow-hidden w-full lg:w-[140%] lg:left-[-20%] animate-in slide-in-from-top-4 duration-300"
                  >
                    <div className="flex">
                      {/* Categories Sidebar */}
                      {getUniqueCategories()?.length > 0 && (
                        <div className="w-1/3 border-r border-slate-700/50 bg-slate-900/50">
                          <div className="p-6">
                            <h4 className="text-sm font-bold text-slate-200 mb-4 flex items-center">
                              <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-3"></div>
                              Categories
                            </h4>
                            <div className="space-y-3 max-h-[60vh] overflow-y-auto">
                              {getUniqueCategories()?.map((category, idx) => (
                                <Link
                                  key={idx}
                                  href={`/category/${encodeURIComponent(category?.id)}?category=${encodeURIComponent(
                                    category?.name,
                                  )}&total=${encodeURIComponent(
                                    searchedItem?.filter((item) => item.category?.id === category.id).length,
                                  )}`}
                                  onClick={() => {
                                    setKeyword("")
                                    setSearchText("")
                                    setSearchedItem([])
                                    setShowBar(false)
                                  }}
                                  className="block p-4 rounded-xl hover:bg-slate-700/50 transition-all duration-300 group border border-transparent hover:border-slate-600/50"
                                >
                                  <p className="text-sm text-slate-300 font-semibold group-hover:text-cyan-400 transition-colors duration-300">
                                    {category.name}
                                  </p>
                                  <p className="text-xs text-slate-500 mt-1 group-hover:text-cyan-400/70 transition-colors duration-300">
                                    {searchedItem?.filter((item) => item.category?.id === category.id).length} products
                                  </p>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Products */}
                      <div className={`${getUniqueCategories()?.length > 0 ? "w-2/3" : "w-full"} p-6`}>
                        {loading ? (
                          <div className="flex justify-center items-center py-16">
                            <div className="flex flex-col items-center">
                              <div className="relative">
                                <div className="w-12 h-12 border-4 border-slate-700 rounded-full animate-spin"></div>
                                <div className="absolute top-0 left-0 w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                              </div>
                              <p className="text-sm text-slate-400 mt-4 font-medium">Searching products...</p>
                            </div>
                          </div>
                        ) : searchedItem?.length > 0 ? (
                          <>
                            <div className="flex justify-between items-center mb-6">
                              <div className="text-sm font-semibold text-slate-300 flex items-center">
                                <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3 animate-pulse"></div>
                                Found {searchedItem.length} products
                              </div>
                              <button
                                onClick={() => setShowBar(false)}
                                className="text-slate-500 hover:text-slate-300 p-2 rounded-full hover:bg-slate-700/50 transition-all duration-300"
                              >
                                <X size={16} />
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 max-h-[60vh] overflow-y-auto pr-2">
                              {searchedItem?.slice(0, 12)?.map((item, idx) => (
                                <Link
                                  key={idx}
                                  href={`/products/${sanitizeSlug(item?.name)}/${item?.id}`}
                                  onClick={() => handleProductClick(item)}
                                  className="flex flex-col bg-slate-700/30 border border-slate-600/30 rounded-xl p-4 hover:bg-slate-700/50 hover:shadow-xl transition-all duration-300 hover:border-cyan-500/30 hover:-translate-y-1 group"
                                >
                                  <div className="relative w-full h-32 bg-slate-800/50 rounded-lg overflow-hidden mb-3">
                                    <Image
                                      src={
                                        item?.images?.[0] ||
                                        item?.image_path ||
                                        noImg ||
                                        "/placeholder.svg?height=128&width=128" ||
                                        "/placeholder.svg" ||
                                        "/placeholder.svg" ||
                                        "/placeholder.svg"
                                      }
                                      alt={item.name}
                                      fill
                                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                  </div>
                                  <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-slate-200 line-clamp-2 mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                                      {item.name}
                                    </h4>
                                    <p className="text-xs text-slate-500 mb-3">
                                      {item.brands?.name || item.brand_name || "Brand"} •{" "}
                                      {item.category?.name || "Category"}
                                    </p>
                                    {item.retails_price && (
                                      <p className="text-sm font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                                        ৳ {item.retails_price.toLocaleString()}
                                      </p>
                                    )}
                                  </div>
                                </Link>
                              ))}
                            </div>

                            {searchedItem.length > 12 && (
                              <div className="mt-6 pt-4 border-t border-slate-700/50">
                                <Link
                                  href={`/all-search-result?q=${encodeURIComponent(keyword)}`}
                                  onClick={() => {
                                    setShowBar(false)
                                    localStorage.setItem("searchResults", JSON.stringify(searchedItem))
                                    localStorage.setItem("searchKeyword", keyword)
                                  }}
                                  className="flex items-center justify-center w-full p-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-0.5"
                                >
                                  View all {searchedItem.length} results
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="18"
                                    height="18"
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
                          <div className="flex flex-col items-center justify-center py-16">
                            <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
                              <IoSearchOutline className="w-10 h-10 text-slate-500" />
                            </div>
                            <p className="text-sm text-slate-400 text-center font-semibold mb-2">
                              No products found matching "{keyword}"
                            </p>
                            <p className="text-xs text-slate-500 text-center">
                              Try using different keywords or browse our categories
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side Icons */}
            <div className="flex items-center gap-2 lg:gap-3">
              {/* Mobile Search Icon */}
              <div className="lg:hidden block">
                <button
                  onClick={handleMobileSearch}
                  className="p-2.5 rounded-xl bg-slate-800/60 backdrop-blur-sm hover:bg-slate-700/60 transition-all duration-300 group border border-slate-700/50 hover:border-slate-600/50"
                >
                  <SearchIcon
                    className="text-slate-300 group-hover:text-cyan-400 transition-colors duration-300"
                    size={20}
                  />
                </button>
              </div>

              {/* Desktop Icons */}
              <div className="items-center gap-2 hidden lg:flex">
                {/* User Account */}
                <Link href="/" className="group">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 backdrop-blur-sm hover:bg-slate-700/60 transition-all duration-300 border border-slate-700/50 hover:border-slate-600/50">
                    {userInfo ? (
                      <>
                        <div className="p-1 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600">
                          <CircleUser size={24} className="text-white" />
                        </div>
                        <div className="text-sm text-slate-300">
                          <p className="font-semibold text-xs">Welcome</p>
                          <span className="text-xs text-slate-400">Mazharul Islam</span>
                        </div>
                        <ChevronDown
                          size={14}
                          className="text-slate-400 group-hover:text-slate-300 transition-colors"
                        />
                      </>
                    ) : (
                      <>
                        <div className="p-1 rounded-full bg-slate-700 group-hover:bg-blue-600/20 transition-colors duration-300">
                          <User
                            size={24}
                            className="text-slate-400 group-hover:text-cyan-400 transition-colors duration-300"
                          />
                        </div>
                        <div className="text-sm text-slate-300">
                          <p className="font-semibold group-hover:text-cyan-400 transition-colors duration-300 text-xs">
                            Join / Sign in
                          </p>
                          <span className="text-xs text-slate-500">My Gadget & Cheap</span>
                        </div>
                        <ChevronDown
                          size={14}
                          className="text-slate-400 group-hover:text-slate-300 transition-colors"
                        />
                      </>
                    )}
                  </div>
                </Link>

                {/* History */}
                <Link href="/" className="group">
                  <div className="p-3 rounded-xl bg-slate-800/60 backdrop-blur-sm hover:bg-slate-700/60 transition-all duration-300 border border-slate-700/50 hover:border-slate-600/50">
                    <Clock
                      size={24}
                      className="text-slate-400 group-hover:text-purple-400 transition-colors duration-300"
                    />
                  </div>
                </Link>

                {/* Wishlist */}
                <Link href="/" className="group">
                  <div className="p-3 rounded-xl bg-slate-800/60 backdrop-blur-sm hover:bg-slate-700/60 transition-all duration-300 border border-slate-700/50 hover:border-slate-600/50">
                    <Heart
                      size={24}
                      className="text-slate-400 group-hover:text-red-400 transition-colors duration-300"
                    />
                  </div>
                </Link>

                {/* Cart */}
                <button onClick={() => setOpenCart(!openCart)} className="relative group">
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-800/60 backdrop-blur-sm hover:bg-slate-700/60 transition-all duration-300 border border-slate-700/50 hover:border-slate-600/50">
                    <div className="relative">
                      <ShoppingBag
                        size={24}
                        className="text-slate-400 group-hover:text-emerald-400 transition-colors duration-300"
                      />
                      {total > 0 && (
                        <span className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold shadow-lg animate-pulse border border-blue-400/30">
                          {total > 99 ? "99+" : total}
                        </span>
                      )}
                    </div>
                    <span className="text-sm font-semibold text-slate-300 group-hover:text-emerald-400 transition-colors duration-300">
                      <span className="hidden xl:inline">Cart</span>
                      <span className="xl:hidden">{total > 99 ? "99+" : total}</span>
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Search Modal */}
      {searchBar && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center z-[200] items-start px-4 lg:hidden pb-16">
          <div className="mt-20 p-6 rounded-2xl flex flex-col justify-center bg-slate-800/98 backdrop-blur-md text-white w-[95%] md:w-[500px] max-h-[85vh] overflow-hidden shadow-2xl animate-in slide-in-from-top-4 duration-500 border border-slate-700/50">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-100">Search Products</h3>
              <button
                onClick={() => setSearchBar(false)}
                className="text-slate-400 hover:text-slate-200 p-2 rounded-full hover:bg-slate-700/50 transition-all duration-300"
              >
                <X size={20} />
              </button>
            </div>

            <div className="relative mb-6">
              <input
                autoFocus
                type="text"
                onChange={handleSearchChange}
                placeholder="Search products, brands, categories..."
                className="w-full p-4 pl-14 border-2 border-slate-700 rounded-xl focus:outline-none focus:ring-4 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all duration-300 text-sm bg-slate-700/50 backdrop-blur-sm text-white placeholder:text-slate-400"
                value={keyword}
              />
              <IoSearchOutline
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400"
                size={20}
              />
              {keyword && (
                <button
                  onClick={() => {
                    setKeyword("")
                    setSearchText("")
                    setSearchedItem([])
                  }}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-200 p-1 rounded-full hover:bg-slate-700/50 transition-all duration-300"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Mobile Search Results */}
            {showBar && keyword && (
              <div className="max-h-[60vh] overflow-y-auto">
                {loading ? (
                  <div className="flex justify-center items-center py-16">
                    <div className="flex flex-col items-center">
                      <div className="relative">
                        <div className="w-12 h-12 border-4 border-slate-700 rounded-full animate-spin"></div>
                        <div className="absolute top-0 left-0 w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
                      </div>
                      <p className="text-sm text-slate-400 mt-4 font-medium">Searching products...</p>
                    </div>
                  </div>
                ) : searchedItem?.length > 0 ? (
                  <div className="space-y-6">
                    <div className="text-sm text-slate-400 font-semibold flex items-center">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3 animate-pulse"></div>
                      Found {searchedItem.length} products
                    </div>

                    <div className="space-y-4">
                      <h4 className="text-sm font-bold text-slate-200 border-b border-slate-700 pb-3 flex items-center">
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-3"></div>
                        Products
                      </h4>

                      {searchedItem.slice(0, 8).map((item, idx) => (
                        <Link
                          key={idx}
                          href={`/products/${sanitizeSlug(item?.name)}/${item?.id}`}
                          onClick={() => handleProductClick(item)}
                          className="flex items-center gap-4 p-4 hover:bg-slate-700/50 rounded-xl transition-all duration-300 border border-slate-700/30 hover:border-cyan-500/30 group"
                        >
                          <div className="relative w-16 h-16 bg-slate-800/50 rounded-lg overflow-hidden flex-shrink-0 border border-slate-700/50">
                            <Image
                              src={
                                item?.images?.[0] ||
                                item?.image_path ||
                                noImg ||
                                "/placeholder.svg?height=64&width=64" ||
                                "/placeholder.svg" ||
                                "/placeholder.svg" ||
                                "/placeholder.svg"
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
                            <p className="text-xs text-slate-500 mt-1">
                              {item.brands?.name || item.brand_name || "Brand"} • {item.category?.name || "Category"}
                            </p>
                            {item.retails_price && (
                              <p className="text-sm font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mt-1">
                                ৳ {item.retails_price.toLocaleString()}
                              </p>
                            )}
                          </div>
                        </Link>
                      ))}
                    </div>

                    {searchedItem.length > 8 && (
                      <div className="border-t border-slate-700 pt-4">
                        <Link
                          href={`/all-search-result?q=${encodeURIComponent(keyword)}`}
                          onClick={() => {
                            setShowBar(false)
                            setSearchBar(false)
                            localStorage.setItem("searchResults", JSON.stringify(searchedItem))
                            localStorage.setItem("searchKeyword", keyword)
                          }}
                          className="flex items-center justify-center w-full p-4 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white rounded-xl transition-all duration-300 font-semibold shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-0.5"
                        >
                          View all {searchedItem.length} products
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="18"
                            height="18"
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

                    {getUniqueCategories()?.length > 0 && (
                      <div className="space-y-4 border-t border-slate-700 pt-6">
                        <h4 className="text-sm font-bold text-slate-200 border-b border-slate-700 pb-3 flex items-center">
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mr-3"></div>
                          Categories ({getUniqueCategories()?.length})
                        </h4>
                        <div className="grid grid-cols-1 gap-3">
                          {getUniqueCategories()
                            ?.slice(0, 6)
                            .map((category, idx) => (
                              <Link
                                key={idx}
                                href={`/category/${encodeURIComponent(category?.id)}?category=${encodeURIComponent(
                                  category?.name,
                                )}&total=${encodeURIComponent(
                                  searchedItem?.filter((item) => item.category?.id === category.id).length,
                                )}`}
                                onClick={() => {
                                  setKeyword("")
                                  setSearchText("")
                                  setSearchedItem([])
                                  setShowBar(false)
                                  setSearchBar(false)
                                }}
                                className="flex items-center justify-between p-4 bg-slate-700/30 hover:bg-slate-700/50 rounded-xl transition-all duration-300 border border-slate-600/30 hover:border-cyan-500/30 group"
                              >
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-slate-300 group-hover:text-cyan-400 transition-colors duration-300">
                                    {category.name}
                                  </p>
                                  <p className="text-xs text-slate-500 mt-1 group-hover:text-cyan-400/70 transition-colors duration-300">
                                    {searchedItem?.filter((item) => item.category?.id === category.id).length} products
                                    found
                                  </p>
                                </div>
                                <div className="text-slate-500 group-hover:text-cyan-400 transition-colors duration-300">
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
                                  >
                                    <path d="m9 18 6-6-6-6" />
                                  </svg>
                                </div>
                              </Link>
                            ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-16">
                    <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
                      <IoSearchOutline className="w-10 h-10 text-slate-500" />
                    </div>
                    <p className="text-sm text-slate-400 text-center font-semibold mb-2">No products found</p>
                    <p className="text-xs text-slate-500 text-center">Try different keywords or browse categories</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Navbar with smooth hide/show animation */}
      {/* <div
        className={`transition-all duration-500 ease-in-out transform ${
          showBottomNavbar ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
        }`}
      >
        <BottomNavbar
          setIsLoginModal={setIsLoginModal}
          openCart={openCart}
          setOpenCart={setOpenCart}
          data={data}
          user={userInfo}
        />
      </div> */}

      {/* Bottom Navbar - Always visible on mobile */}
<div className="relative z-[9999] isolate">
  <BottomNavbar
    setIsLoginModal={setIsLoginModal}
    openCart={openCart}
    setOpenCart={setOpenCart}
    data={data}
    user={userInfo}
  />
</div>
    </div>
  )
}

export default Navbar
