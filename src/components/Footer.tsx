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
import Image from "next/image"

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
    <footer className="relative bg-black text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600/5 via-cyan-600/5 to-blue-600/5"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-blue-600/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-600/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Newsletter Section */}
        {/* <div className="border-b border-slate-700/50 bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm">
          <div className="mx-auto w-11/12 py-12">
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
                  className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-semibold px-8 py-4 xl:py-7 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:-translate-y-1 flex items-center gap-2"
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
        </div> */}

        {/* Stats Section */}
        {/* <div className="border-b border-slate-700/50">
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
        </div> */}

        {/* Main Content */}
        <div className="mx-auto w-11/12 pt-14 pb-5">
          {/* Header Section */}
          <div className="mb-16">
           
            <h3 className="text-xl lg:text-2xl font-semibold  mb-6">
              Top-notch Bangladeshi Wholesale Marketplace
            </h3>
            <p className="text-gray-300 text-base lg:text-sm leading-relaxed max-w-5xl">
              Established in 2015, we're the premier B2B cross-border e-commerce wholesale marketplace in China,
              connecting over 1 million registered buyers from 20+ countries worldwide. Our comprehensive platform
              offers 10+ million products across 26 categories, prioritizing reliability, convenience, and efficiency
              for seamless global trade.
            </p>
          </div>

          {/* Features Grid */}
         

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
            {/* Dispatch & Delivery */}
            <div className="group">
              <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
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
              <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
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
              <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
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
              <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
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
              <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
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
             
            </div>

            {/* Resources */}
            <div className="group">
              <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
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
             
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 pt-5 border-t border-slate-700/50">
            {/* Community */}
            <div>
              <h3 className="font-semibold text-xl mb-6 flex items-center gap-2">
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
                    className="group w-12 h-12 bg-white rounded-full flex items-center justify-center hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25"
                    aria-label={social.label}
                  >
                    <social.icon className="w-6 h-6 text-gray-800 group-hover:text-black transition-colors duration-300" />
                  </Link>
                ))}

               
              </div>
            </div>

            {/* Mobile App Section */}
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
              <div className="text-center lg:text-left">
                <h3 className="font-semibold text-xl mb-2">Get Our Mobile App</h3>
                <p className="text-gray-400 text-sm mb-4">Shop on the go with exclusive mobile deals</p>
              </div>

              {/* QR Code */}
            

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

        <div>
          {/* <div className="relative mx-auto h-[180px] my-2 lg:hidden block">
        <Image
          src={"/paymentLarge.jpg"}
          alt="ssl-banner"
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 100vw, 100vw"
          priority
        ></Image>
      </div> */}

      
   <div className="lg:flex w-11/12 mx-auto hidden mt-4 gap-5 items-center mb-5">

    <div className="flex items-center gap-1">
      <Image width={100} height={100} alt="footer_logo" src='/gadcheap [Converted].png'></Image>
<span className="font-semibold mt-1">Accept: </span>
    </div>

        <Image
          src={"/SSLCommerz-Pay-With-logo-All-Size-01.png"}
          alt="ssl-banner-mobile"
          height={800}
          width={800}
          className="h-full w-[32rem] rounded-md"
        /> 
      </div>
        </div>

        {/* Copyright Section */}
        <div className="border-t border-slate-700/50 bg-black">
          <div className="mx-auto w-11/12 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full animate-pulse"></div>
                <span>© 2025 Gadget & Cheap. All rights reserved.</span>
              </div>
              <div className="flex items-center gap-1">
                <Link href="#" className="hover:text-cyan-400 transition-colors duration-300">
                  Privacy Policy
                </Link>

             <div className="w-px h-3 bg-gray-500 mx-4"></div>

                <Link href="#" className="hover:text-cyan-400 transition-colors duration-300">
                  Terms of Service
                </Link>
                <div className="w-px h-3 bg-gray-500 mx-4"></div>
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
