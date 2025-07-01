// import Link from "next/link"
// import { Facebook, Instagram, Youtube } from "lucide-react"

// export default function Footer() {
//   return (
//     <footer className="bg-black text-white">
//       <div className="container mx-auto w-11/12 py-12 pt-20">
//         {/* Header Section */}
//         <div className="mb-8">
//           <h2 className="text-2xl font-bold mb-4">Gadget & Cheap-Top-notch China Wholesale Marketplace</h2>
//           <p className="text-gray-300 text-sm leading-relaxed max-w-none">
//             Gadget & Cheap, established in 2015, is the premier B2B cross-border e-commerce wholesale marketplace in China,
//             connecting more than 1 million registered buyers from over 20 countries and regions worldwide. Our
//             comprehensive platform offers over 30 million products across 26 categories, including electronics, home and
//             gadgets, toys, outdoors, renewable energy items, and custom products, to name a few. We prioritize reliability,
//             convenience, and efficiency, enabling our esteemed global buyers and sellers to connect and trade
//             seamlessly. Our partnership with trusted international shipping couriers, such as DHL, UPS, FedEx, and more,
//             guarantees prompt and cost-effective delivery services. Our popular business model is ideal for drop shippers
//             looking for trouble-free sourcing options from reliable suppliers, with the items shipped directly to their
//             customers, reducing inventory management efforts and shipping expenses. Join us today and experience the
//             power of Gadget & Cheap!
//           </p>
//         </div>

//         {/* Links Grid */}
//         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
//           {/* Dispatch & Delivery */}
//           <div>
//             <h3 className="font-semibold text-lg mb-4">Dispatch & Delivery</h3>
//             <ul className="space-y-2 text-sm">
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Delivery Options
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Customs & Import Tax
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Tracking Your Items
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Refund & Return */}
//           <div>
//             <h3 className="font-semibold text-lg mb-4">Refund & Return</h3>
//             <ul className="space-y-2 text-sm">
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Gadget & Cheap Service Pledge
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Refund & Return Process
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Gadget & Cheap Resolution Center
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Customer Service */}
//           <div>
//             <h3 className="font-semibold text-lg mb-4">Customer Service</h3>
//             <ul className="space-y-2 text-sm">
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Customer Service
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   US Local Services
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Policy */}
//           <div>
//             <h3 className="font-semibold text-lg mb-4">Policy</h3>
//             <ul className="space-y-2 text-sm">
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Management & Compliance
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Terms of Use
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Security & Privacy
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   About Cookies
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Partnership & Payment */}
//           <div>
//             <h3 className="font-semibold text-lg mb-4">Partnership</h3>
//             <ul className="space-y-2 text-sm mb-6">
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Affiliate Program
//                 </Link>
//               </li>
//             </ul>

//             <h3 className="font-semibold text-lg mb-4">Payment</h3>
//             <ul className="space-y-2 text-sm">
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Payment Methods
//                 </Link>
//               </li>
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Coupon
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           {/* Blog & IP Protection */}
//           <div>
//             <h3 className="font-semibold text-lg mb-4">Blog</h3>
//             <ul className="space-y-2 text-sm mb-6">
//               <li>
//                 <Link href="#" className="text-gray-300 hover:text-white transition-colors">
//                   Shopping Guides & Insights
//                 </Link>
//               </li>
//             </ul>

//             <h3 className="font-semibold text-lg mb-4">IP Protection Portal</h3>
//           </div>
//         </div>

//         {/* Bottom Section */}
//         <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
//           {/* Community */}
//           <div>
//             <h3 className="font-semibold text-lg mb-4">Community</h3>
//             <div className="flex space-x-4">
//               <Link
//                 href="#"
//                 className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
//               >
//                 <Facebook className="w-5 h-5" />
//               </Link>
//               <Link
//                 href="#"
//                 className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
//               >
//                 <Instagram className="w-5 h-5" />
//               </Link>
//               <Link
//                 href="#"
//                 className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
//               >
//                 <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.747 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z" />
//                 </svg>
//               </Link>
//               <Link
//                 href="#"
//                 className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
//               >
//                 <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
//                 </svg>
//               </Link>
//               <Link
//                 href="#"
//                 className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
//               >
//                 <Youtube className="w-5 h-5" />
//               </Link>
//             </div>
//           </div>

//           {/* Mobile App Section */}
//           <div className="flex items-center gap-6">
//             <div>
//               <h3 className="font-semibold text-lg mb-2">Get Gadget & Cheap on your Mobile</h3>
//             </div>

//             {/* QR Code */}
//             <div className="w-20 h-20 bg-white p-2 rounded">
//               <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center">
//                 <svg className="w-12 h-12 text-gray-600" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM13 3v8h8V3h-8zm6 6h-4V5h4v4zM13 13h2v2h-2v-2zM15 15h2v2h-2v-2zM13 17h2v2h-2v-2zM15 19h2v2h-2v-2zM17 13h2v2h-2v-2zM19 15h2v2h-2v-2zM17 17h2v2h-2v-2zM19 19h2v2h-2v-2z" />
//                 </svg>
//               </div>
//             </div>

//             {/* App Store Buttons */}
//             <div className="flex flex-col gap-2">
//               <Link
//                 href="#"
//                 className="flex items-center gap-2 bg-black rounded-lg px-4 py-2 hover:bg-gray-800 transition-colors"
//               >
//                 <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
//                 </svg>
//                 <div className="text-left">
//                   <div className="text-xs text-gray-300">Download on the</div>
//                   <div className="text-sm font-semibold">App Store</div>
//                 </div>
//               </Link>

//               <Link
//                 href="#"
//                 className="flex items-center gap-2 bg-black rounded-lg px-4 py-2 hover:bg-gray-800 transition-colors"
//               >
//                 <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
//                   <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
//                 </svg>
//                 <div className="text-left">
//                   <div className="text-xs text-gray-300">Get it on</div>
//                   <div className="text-sm font-semibold">Google Play</div>
//                 </div>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   )
// }








"use client"

import Link from "next/link"
import {
  Facebook,
  Instagram,
  Youtube,
  Mail,
  Phone,
  ArrowRight,
  Star,
  Shield,
  Truck,
  CreditCard,
  Globe,
  Award,
  Users,
  Package,
  Zap,
  Heart,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function Footer() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  const stats = [
    { icon: Users, value: "1M+", label: "Global Buyers" },
    { icon: Package, value: "30M+", label: "Products" },
    { icon: Globe, value: "20+", label: "Countries" },
    { icon: Award, value: "9", label: "Years Experience" },
  ]

  const features = [
    { icon: Shield, title: "Buyer Protection", desc: "100% secure transactions" },
    { icon: Truck, title: "Fast Shipping", desc: "DHL, UPS, FedEx partners" },
    { icon: CreditCard, title: "Secure Payment", desc: "Multiple payment options" },
    { icon: Star, title: "Quality Assured", desc: "Premium product standards" },
  ]

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600/5 via-cyan-600/5 to-blue-600/5"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-blue-600/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-600/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Newsletter Section */}
        <div className="border-b border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm">
          <div className="container mx-auto w-11/12 py-12">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    Stay Updated
                  </h3>
                </div>
                <p className="text-gray-300 text-lg max-w-md">
                  Get exclusive deals, new arrivals, and insider tips delivered to your inbox
                </p>
              </div>

              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="w-full sm:w-80 px-6 py-4 bg-slate-800/80 backdrop-blur-sm border border-slate-600/50 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-8 py-4 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
                >
                  {isSubscribed ? (
                    <>
                      <Heart className="w-5 h-5" />
                      Subscribed!
                    </>
                  ) : (
                    <>
                      Subscribe
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="border-b border-slate-700/50">
          <div className="container mx-auto w-11/12 py-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className="flex items-center justify-center mb-4">
                    <div className="p-4 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-2xl group-hover:from-blue-600/30 group-hover:to-cyan-600/30 transition-all duration-300 border border-slate-600/30">
                      <stat.icon className="w-8 h-8 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                  </div>
                  <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto w-11/12 py-16">
          {/* Header Section */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                Gadget & Cheap
              </h2>
            </div>
            <h3 className="text-xl lg:text-2xl font-semibold text-cyan-400 mb-6">
              Top-notch Bangladeshi Wholesale Marketplace
            </h3>
            <p className="text-gray-300 text-base lg:text-lg leading-relaxed max-w-5xl">
              Established in 2015, we're the premier B2B cross-border e-commerce wholesale marketplace in China,
              connecting over 1 million registered buyers from 20+ countries worldwide. Our comprehensive platform
              offers 30+ million products across 26 categories, prioritizing reliability, convenience, and efficiency
              for seamless global trade.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-cyan-500/30 transition-all duration-300 hover:transform hover:-translate-y-1"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-xl group-hover:from-blue-600/30 group-hover:to-cyan-600/30 transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
                <p className="text-gray-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
            {/* Dispatch & Delivery */}
            <div className="group">
              <h3 className="font-semibold text-lg mb-6 text-cyan-400 flex items-center gap-2">
                <Truck className="w-5 h-5" />
                Dispatch & Delivery
              </h3>
              <ul className="space-y-3 text-sm">
                {["Delivery Options", "Customs & Import Tax", "Tracking Your Items"].map((item, index) => (
                  <li key={index}>
                    <Link
                      href="#"
                      className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 group/link"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Refund & Return */}
            <div className="group">
              <h3 className="font-semibold text-lg mb-6 text-cyan-400 flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Refund & Return
              </h3>
              <ul className="space-y-3 text-sm">
                {["Service Pledge", "Return Process", "Resolution Center"].map((item, index) => (
                  <li key={index}>
                    <Link
                      href="#"
                      className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 group/link"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Customer Service */}
            <div className="group">
              <h3 className="font-semibold text-lg mb-6 text-cyan-400 flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Customer Service
              </h3>
              <ul className="space-y-3 text-sm">
                {["Customer Service", "US Local Services", "Live Chat Support"].map((item, index) => (
                  <li key={index}>
                    <Link
                      href="#"
                      className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 group/link"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Policy */}
            <div className="group">
              <h3 className="font-semibold text-lg mb-6 text-cyan-400 flex items-center gap-2">
                <Globe className="w-5 h-5" />
                Policy
              </h3>
              <ul className="space-y-3 text-sm">
                {["Terms of Use", "Privacy Policy", "Cookie Policy", "Compliance"].map((item, index) => (
                  <li key={index}>
                    <Link
                      href="#"
                      className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 group/link"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Partnership & Payment */}
            <div className="group">
              <h3 className="font-semibold text-lg mb-6 text-cyan-400 flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Partnership
              </h3>
              <ul className="space-y-3 text-sm mb-6">
                {["Affiliate Program", "Supplier Portal"].map((item, index) => (
                  <li key={index}>
                    <Link
                      href="#"
                      className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 group/link"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
              <h4 className="font-semibold text-base mb-4 text-cyan-400">Payment</h4>
              <ul className="space-y-3 text-sm">
                {["Payment Methods", "Coupons & Deals"].map((item, index) => (
                  <li key={index}>
                    <Link
                      href="#"
                      className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 group/link"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div className="group">
              <h3 className="font-semibold text-lg mb-6 text-cyan-400 flex items-center gap-2">
                <Star className="w-5 h-5" />
                Resources
              </h3>
              <ul className="space-y-3 text-sm mb-6">
                {["Shopping Guides", "Market Insights", "Trend Reports"].map((item, index) => (
                  <li key={index}>
                    <Link
                      href="#"
                      className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 group/link"
                    >
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300" />
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
              <h4 className="font-semibold text-base mb-4 text-cyan-400">IP Protection</h4>
              <Link
                href="#"
                className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 group/link text-sm"
              >
                <ArrowRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300" />
                Protection Portal
              </Link>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 pt-12 border-t border-slate-700/50">
            {/* Community */}
            <div>
              <h3 className="font-semibold text-xl mb-6 text-cyan-400 flex items-center gap-2">
                <Users className="w-6 h-6" />
                Join Our Community
              </h3>
              <div className="flex space-x-4">
                {[
                  { icon: Facebook, label: "Facebook" },
                  { icon: Instagram, label: "Instagram" },
                  { icon: Youtube, label: "YouTube" },
                ].map((social, index) => (
                  <Link
                    key={index}
                    href="#"
                    className="group w-12 h-12 bg-gradient-to-r from-slate-700 to-slate-600 rounded-2xl flex items-center justify-center hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25"
                    aria-label={social.label}
                  >
                    <social.icon className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors duration-300" />
                  </Link>
                ))}

                {/* Additional Social Icons */}
                <Link
                  href="#"
                  className="group w-12 h-12 bg-gradient-to-r from-slate-700 to-slate-600 rounded-2xl flex items-center justify-center hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25"
                  aria-label="Pinterest"
                >
                  <svg
                    className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors duration-300"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.747 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z" />
                  </svg>
                </Link>

                <Link
                  href="#"
                  className="group w-12 h-12 bg-gradient-to-r from-slate-700 to-slate-600 rounded-2xl flex items-center justify-center hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25"
                  aria-label="Twitter/X"
                >
                  <svg
                    className="w-6 h-6 text-gray-300 group-hover:text-white transition-colors duration-300"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Mobile App Section */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
              <div className="text-center lg:text-left">
                <h3 className="font-semibold text-xl mb-2 text-cyan-400">Get Our Mobile App</h3>
                <p className="text-gray-400 text-sm mb-4">Shop on the go with exclusive mobile deals</p>
              </div>

              {/* QR Code */}
              <div className="relative group">
                <div className="w-24 h-24 bg-white p-3 rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-1">
                  <div className="w-full h-full bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
                    <svg className="w-12 h-12 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3 11h8V3H3v8zm2-6h4v4H5V5zM3 21h8v-8H3v8zm2-6h4v4H5v-4zM13 3v8h8V3h-8zm6 6h-4V5h4v4zM13 13h2v2h-2v-2zM15 15h2v2h-2v-2zM13 17h2v2h-2v-2zM15 19h2v2h-2v-2zM17 13h2v2h-2v-2zM19 15h2v2h-2v-2zM17 17h2v2h-2v-2zM19 19h2v2h-2v-2z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">!</span>
                </div>
              </div>

              {/* App Store Buttons */}
              <div className="flex flex-col gap-3">
                <Link
                  href="#"
                  className="group flex items-center gap-3 bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 rounded-2xl px-6 py-3 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg border border-slate-600/50 hover:border-slate-500/50"
                >
                  <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                      Download on the
                    </div>
                    <div className="text-base font-semibold text-white">App Store</div>
                  </div>
                </Link>

                <Link
                  href="#"
                  className="group flex items-center gap-3 bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 rounded-2xl px-6 py-3 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg border border-slate-600/50 hover:border-slate-500/50"
                >
                  <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                      Get it on
                    </div>
                    <div className="text-base font-semibold text-white">Google Play</div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-slate-700/50 bg-slate-900/50">
          <div className="container mx-auto w-11/12 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full animate-pulse"></div>
                <span>© 2024 Gadget & Cheap. All rights reserved.</span>
              </div>
              <div className="flex items-center gap-6">
                <Link href="#" className="hover:text-cyan-400 transition-colors duration-300">
                  Privacy Policy
                </Link>
                <Link href="#" className="hover:text-cyan-400 transition-colors duration-300">
                  Terms of Service
                </Link>
                <Link href="#" className="hover:text-cyan-400 transition-colors duration-300">
                  Sitemap
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
