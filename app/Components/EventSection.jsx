// "use client"

// import { useState, useEffect } from "react"
// import { ShoppingCart, Heart, Star, ArrowRight, Camera, GlassesIcon as Sunglasses } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Badge } from "@/components/ui/badge"

// export default function EventSection() {
//   const [timeLeft, setTimeLeft] = useState({
//     days: 3,
//     hours: 5,
//     minutes: 25,
//     seconds: 43,
//   })

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft((prev) => {
//         if (prev.seconds > 0) {
//           return { ...prev, seconds: prev.seconds - 1 }
//         } else if (prev.minutes > 0) {
//           return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
//         } else if (prev.hours > 0) {
//           return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
//         } else if (prev.days > 0) {
//           return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
//         }
//         return prev
//       })
//     }, 1000)

//     return () => clearInterval(timer)
//   }, [])

//   const products = [
//     {
//       id: 1,
//       title: "Hot Savings",
//       subtitle: "Summer Dresses",
//       image: "/p-5.jpg",
//       originalPrice: "$89.99",
//       salePrice: "$26.99",
//       discount: "70% OFF",
//       rating: 4.8,
//       reviews: 124,
//       category: "Fashion",
//     },
//     {
//       id: 2,
//       title: "Tech Deals",
//       subtitle: "Photography Gear",
//       image: "/p-6.jpg",
//       originalPrice: "$299.99",
//       salePrice: "$149.99",
//       discount: "50% OFF",
//       rating: 4.9,
//       reviews: 89,
//       category: "Electronics",
//     },
//     {
//       id: 3,
//       title: "Art Collection",
//       subtitle: "Wall Prints",
//       image: "/p-7.jpg",
//       originalPrice: "$49.99",
//       salePrice: "$19.99",
//       discount: "60% OFF",
//       rating: 4.7,
//       reviews: 156,
//       category: "Home & Decor",
//     },
//     {
//       id: 4,
//       title: "Bestsellers",
//       subtitle: "Summer Essentials",
//       image: "/p-8.jpg",
//       originalPrice: "$79.99",
//       salePrice: "$39.99",
//       discount: "50% OFF",
//       rating: 4.9,
//       reviews: 203,
//       category: "Fashion",
//     },
//   ]

//   return (
//     <section className="relative w-11/12 mx-auto min-h-[80vh] overflow-hidden mt-10  rounded-t-[100%]">
//       {/* Background with overlay */}
//       <div
//         className="absolute inset-0"
//         style={{
//           backgroundImage: `url('/summerSale.png')`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundBlendMode: "overlay",
//         }}
//       >
        
//       </div>

//       {/* Floating 3D Elements */}
//       <div className="absolute inset-0 pointer-events-none">
//         {/* Camera */}
//         <div className="absolute top-20 left-80 animate-float">
//           <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-orange-500 rounded-xl shadow-2xl flex items-center justify-center transform rotate-12">
//             <Camera className="w-8 h-8 text-white" />
//           </div>
//         </div>

//         {/* Sunglasses */}
//         <div className="absolute top-36 right-80 animate-float-delayed">
//           <div className="w-16 h-16 bg-gradient-to-br from-blue-800 to-blue-900 rounded-lg shadow-2xl flex items-center justify-center transform -rotate-12">
//             <Sunglasses className="w-8 h-8 text-white" />
//           </div>
//         </div>

//         {/* Ice cream cone */}
//         <div className="absolute top-40 right-52 animate-bounce-slow">
//           <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full shadow-2xl"></div>
//         </div>

//         {/* Donut */}
//         <div className="absolute bottom-40 left-32 animate-spin-slow">
//           <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full shadow-2xl flex items-center justify-center">
//             <div className="w-8 h-8 bg-white rounded-full"></div>
//           </div>
//         </div>
//       </div>

//       {/* Main Content */}
//       <div className="relative z-10 container mx-auto px-4 py-16 pb-10">
//         {/* Header */}
//         <div className="text-center mb-12">
//           <h1
//  id="event-font" className="text-4xl md:text-6xl font-black flex items-center justify-center gap-2 mb-6">
//             <span  style={{ fontFamily: '"Pacifico", cursive' }} className="bg-gradient-to-r from-blue-700 via-red-400 to-yellow-400 bg-clip-text text-transparent event-font drop-shadow-2xl">
//               Summer
//             </span>
//             <br />
//             <span  style={{ fontFamily: '"Pacifico", cursive' }} className="bg-gradient-to-r from-yellow-400 via-red-400 to-blue-800 bg-clip-text text-transparent drop-shadow-2xl">
//               Sale
//             </span>
//           </h1>

//           {/* Countdown Timer */}
//           <div className="flex justify-center items-center gap-2 mb-8">
//             {/* <span className="text-black text-xl font-semibold">Ends In:</span> */}
//             <div className="flex gap-2">
//               {Object.entries(timeLeft).map(([unit, value]) => (
//                 <div key={unit} className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2 text-black font-semibold">
//                   <div className="text-2xl">{value.toString().padStart(2, "0")}</div>
//                   <div className="text-xs uppercase">{unit.charAt(0)}</div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Product Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 w-10/12 mx-auto">
//           {products.map((product, index) => (
//             <div
//               key={product.id}
//               className="group relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-3xl"
//             >
          

           

//               {/* Product Image */}
//               <div className="relative h-48 overflow-hidden">
//                 <img
//                   src={product.image || "/placeholder.svg"}
//                   alt={product.title}
//                   className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
//               </div>

//               {/* Product Info */}
//               <div className="p-4">
               

//                 <h3 className="font-bold text-lg text-gray-900 mb-1">{product.title}</h3>
               

//                 <div className="flex items-center gap-2 mb-4">
//                   <span className="text-2xl font-bold text-gray-900">{product.salePrice}</span>
//                   <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
//                 </div>

               
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* CTA Button */}
//         <div className="text-center">
//           <Button
//             size="lg"
//             className="bg-gradient-to-r from-blue-500 to-gray-900 hover:from-blue-600 hover:to-gray-900 text-white font-serif font-semibold text-xl px-20 w-xl py-6 rounded-full shadow-2xl hover:scale-105 transition-all duration-300"
//           >
//             UP TO 70% OFF
//             <ArrowRight className="w-6 h-6 ml-3" />
//           </Button>
//         </div>
//       </div>

//       {/* Custom CSS for animations */}
//       <style jsx>{`
//         @keyframes float {
//           0%, 100% { transform: translateY(0px) rotate(12deg); }
//           50% { transform: translateY(-20px) rotate(12deg); }
//         }
//         @keyframes float-delayed {
//           0%, 100% { transform: translateY(0px) rotate(-12deg); }
//           50% { transform: translateY(-15px) rotate(-12deg); }
//         }
//         @keyframes bounce-slow {
//           0%, 100% { transform: translateY(0px); }
//           50% { transform: translateY(-10px); }
//         }
//         @keyframes spin-slow {
//           from { transform: rotate(0deg); }
//           to { transform: rotate(360deg); }
//         }
//         .animate-float {
//           animation: float 3s ease-in-out infinite;
//         }
//         .animate-float-delayed {
//           animation: float-delayed 4s ease-in-out infinite;
//         }
//         .animate-bounce-slow {
//           animation: bounce-slow 2s ease-in-out infinite;
//         }
//         .animate-spin-slow {
//           animation: spin-slow 8s linear infinite;
//         }
//       `}</style>
//     </section>
//   )
// }



"use client"

import { useState, useEffect } from "react"
import { ArrowRight, Camera, GlassesIcon as Sunglasses } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function EventSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 5,
    minutes: 25,
    seconds: 43,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const products = [
    {
      id: 1,
      title: "Hot Savings",
      subtitle: "Summer Dresses",
      image: "/p-5.jpg",
      originalPrice: "$89.99",
      salePrice: "$26.99",
      discount: "70% OFF",
      rating: 4.8,
      reviews: 124,
      category: "Fashion",
    },
    {
      id: 2,
      title: "Tech Deals",
      subtitle: "Photography Gear",
      image: "/p-6.jpg",
      originalPrice: "$299.99",
      salePrice: "$149.99",
      discount: "50% OFF",
      rating: 4.9,
      reviews: 89,
      category: "Electronics",
    },
    {
      id: 3,
      title: "Art Collection",
      subtitle: "Wall Prints",
      image: "/p-7.jpg",
      originalPrice: "$49.99",
      salePrice: "$19.99",
      discount: "60% OFF",
      rating: 4.7,
      reviews: 156,
      category: "Home & Decor",
    },
    {
      id: 4,
      title: "Bestsellers",
      subtitle: "Summer Essentials",
      image: "/p-8.jpg",
      originalPrice: "$79.99",
      salePrice: "$39.99",
      discount: "50% OFF",
      rating: 4.9,
      reviews: 203,
      category: "Fashion",
    },
  ]

  return (
    <section className="relative w-full px-4 lg:w-11/12 mx-auto min-h-[60vh] sm:min-h-[70vh] lg:min-h-[80vh] overflow-hidden mt-6 lg:mt-10 lg:rounded-t-[100px]">
      {/* Background with overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('/summerSale.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "overlay",
        }}
      ></div>

      {/* Floating 3D Elements - Hidden on mobile for better performance */}
      <div className="absolute inset-0 pointer-events-none hidden lg:block">
        {/* Camera */}
        <div className="absolute top-20 left-80 animate-float">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl shadow-2xl flex items-center justify-center transform rotate-12">
            <Camera className="w-8 h-8 text-white" />
          </div>
        </div>

        {/* Sunglasses */}
        <div className="absolute top-36 right-80 animate-float-delayed">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-800 to-cyan-800 rounded-lg shadow-2xl flex items-center justify-center transform -rotate-12">
            <Sunglasses className="w-8 h-8 text-white" />
          </div>
        </div>

        {/* Ice cream cone */}
        <div className="absolute top-40 right-52 animate-bounce-slow">
          <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-pink-600 rounded-full shadow-2xl"></div>
        </div>

        {/* Donut */}
        <div className="absolute bottom-40 left-32 animate-spin-slow">
          <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full shadow-2xl flex items-center justify-center">
            <div className="w-8 h-8 bg-white rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 sm:py-12 lg:py-16 pb-6 lg:pb-10">
        {/* Header */}
        <div className="text-center mb-8 lg:mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black flex flex-col sm:flex-row items-center justify-center gap-2 mb-4 lg:mb-6">
            <span
              style={{ fontFamily: '"Pacifico", cursive' }}
              className="bg-gradient-to-r from-blue-700 via-red-400 to-yellow-400 bg-clip-text text-transparent drop-shadow-2xl"
            >
              Summer
            </span>
            <br className="sm:hidden" />
            <span
              style={{ fontFamily: '"Pacifico", cursive' }}
              className="bg-gradient-to-r from-yellow-400 via-red-400 to-blue-800 bg-clip-text text-transparent drop-shadow-2xl"
            >
              Sale
            </span>
          </h1>

          {/* Countdown Timer */}
          <div className="flex justify-center items-center gap-2 mb-6 lg:mb-8">
            <div className="flex gap-1 sm:gap-2">
              {Object.entries(timeLeft).map(([unit, value]) => (
                <div
                  key={unit}
                  className="bg-white/20 backdrop-blur-sm rounded-lg px-2 sm:px-3 py-1 sm:py-2 text-black font-semibold"
                >
                  <div className="text-lg sm:text-xl lg:text-2xl">{value.toString().padStart(2, "0")}</div>
                  <div className="text-xs uppercase">{unit.charAt(0)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-10 mb-8 lg:mb-12 w-full sm:w-11/12 lg:w-10/12 mx-auto">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-3xl"
            >
              {/* Product Image */}
              <div className="relative h-40 sm:h-44 lg:h-48 overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              {/* Product Info */}
              <div className="p-3 sm:p-4">
                <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-1">{product.title}</h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl sm:text-2xl font-bold text-gray-900">{product.salePrice}</span>
                  <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-serif font-semibold text-base sm:text-lg lg:text-xl px-8 sm:px-12 lg:px-20 py-3 sm:py-4 lg:py-6 rounded-full shadow-2xl hover:scale-105 transition-all duration-300"
          >
            UP TO 70% OFF
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 ml-2 lg:ml-3" />
          </Button>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(12deg); }
          50% { transform: translateY(-20px) rotate(12deg); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(-12deg); }
          50% { transform: translateY(-15px) rotate(-12deg); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float-delayed 4s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </section>
  )
}
