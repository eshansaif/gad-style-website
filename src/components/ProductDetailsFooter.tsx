"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Facebook, Mail, Phone } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { BsTwitterX } from "react-icons/bs"
import { FaInstagram } from "react-icons/fa"
import { FiYoutube } from "react-icons/fi";
export default function ProductDetailsFooter() {
const { scrollY } = useScroll()

  return (
    <div>


      {/* Footer */}
      <footer className="bg-black rounded-t-[4rem] text-white relative overflow-hidden">
        {/* Top section with contact info */}
        <div className="px-6 py-12 border-b border-gray-800">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Image alt="footer_logo" width={400} height={400} className="w-52" src='/gadcheap-white-logo.png'></Image>
            </div>

            {/* Contact sections */}
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
              {/* Hotline */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 border border-gray-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition ease-in-out duration-200 cursor-pointer">
               <Phone></Phone>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Hotline Order</div>
                  <div className="font-semibold">+1890 123 456</div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 border hover:bg-blue-500 transition ease-in-out duration-200 cursor-pointer border-gray-600 rounded-full flex items-center justify-center">
                  <Mail></Mail>
                </div>
                <div>
                  <div className="text-sm text-gray-400">Email Us</div>
                  <div className="font-semibold">support@gadcgeap.com</div>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 border border-gray-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition ease-in-out duration-200 cursor-pointer">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M11 3a1 1 0 100 2h2.586l-6.293 6.293a1 1 0 101.414 1.414L15 6.414V9a1 1 0 102 0V4a1 1 0 00-1-1h-5z" />
                    <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-2">Follow Us</div>
                  <div className="flex mt-1 items-center gap-3">
                    <div className="hover:text-blue-600 cursor-pointer "><Facebook size={23}></Facebook></div>
                    <div className="hover:text-gray-400 cursor-pointer transition ease-in-out">
                      <BsTwitterX size={19}></BsTwitterX>
                    </div>
                    <div className="transition ease-in-out cursor-pointer hover:text-amber-500">
                      <FaInstagram size={25}></FaInstagram>
                    </div>
                   
                    <div className="transition ease-in-out cursor-pointer hover:text-red-500"><FiYoutube size={25}></FiYoutube></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main footer content */}
        <div className="px-6 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Newsletter section */}
              <div>
                <h2 className="text-4xl font-bold mb-4">JOIN OUR NEWSLETTER</h2>
                <p className="text-gray-400 mb-6">
                  Sign up for exclusive access to new products, discounts, events, and more!
                </p>
                <div className="flex relative">
                  <input
                    type="email"
                    placeholder="Enter your email..."
                    className="flex px-6 w-1/2 py-3 rounded-l-full bg-white text-black placeholder-gray-500 focus:outline-none"
                  />
                  <button className="px-3 py-3.5 bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] rounded-full font-semibold flex items-center gap-1 transition-colors text-xs absolute right-60">
                    SUBSCRIBE NOW
                    <ArrowRight size={20}></ArrowRight>
                  </button>
                </div>
              </div>

              {/* Links sections */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* About Company */}
                <div>
                  <h3 className="text-lg font-bold mb-4 text-gray-300">ABOUT COMPANY</h3>
                  <ul className="space-y-2">
                    <li>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        About Us
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        Careers
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        News
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        Feedback
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Useful Links */}
                <div>
                  <h3 className="text-lg font-bold mb-4 text-gray-300">USEFUL LINKS</h3>
                  <ul className="space-y-2">
                    <li>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        New Products
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        Best Sellers
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        Bundle & Save
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        Online Gift Card
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        Store Locator
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Customer Service */}
                <div>
                  <h3 className="text-lg font-bold mb-4 text-gray-300">CUSTOMER SERVICE</h3>
                  <ul className="space-y-2">
                    <li>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        Help Center
                      </a>
                    </li>
                    <li>
                      <a href="#" className="text-gray-400 hover:text-white transition-colors">
                        My Account
                      </a>
                    </li>
                    <li>
                      <Link href="/order-tracking" className="text-gray-400 hover:text-white transition-colors">
                        Track My Order
                      </Link>
                    </li>
                    <li>
                      <Link href="/policy#return-refund" className="text-gray-400 hover:text-white transition-colors">
                        Return & Return Policy
                      </Link>
                    </li>
                    <li>
                      <Link href="/policy#warranty-policy" className="text-gray-400 hover:text-white transition-colors">
                        Warranty Policy
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="px-6 py-6 border-t border-gray-800">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-gray-400 text-sm font-medium">
              Copyright © 2025 <span className="text-blue-400">Gadcheap</span>. All rights reserved
            </div>
            <div className="flex gap-6 text-sm font-medium">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Privacy & Cookie Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                Terms of Service
              </a>
            </div>
          </div>

        </div>
          {/* Animated large text */}
        {/* <motion.div
          className="text-center"
          style={{ y: textY }}
        >
          <motion.h1
            className="text-8xl md:text-9xl font-black text-blue-800 opacity-100 select-none"
            animate={{
              y: isScrollingUp ? 10 : -10,
            }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
            }}
          >
            MONPICKO
          </motion.h1>
        </motion.div> */}

          <motion.h1
        style={{
          // Inline transforms: Y from 200px to 0px, rotation from 40deg to 0deg
          y: useTransform(scrollY, [0, 300], [200, 0]),
          rotate: useTransform(scrollY, [0, 300], [40, 0]),
          transformPerspective: 1200,
        }}
        className="font-bold tracking-wide text-[17rem] uppercase text-blue-700 hover:text-gray-700 transition duration-500 text-center cursor-pointer ostad"
      >
        Gad Cheap
      </motion.h1>
        

        
      </footer>
    </div>
  )
}
