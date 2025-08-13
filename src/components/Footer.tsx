"use client";

import Link from "next/link";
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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import Image from "next/image";
import { IoIosArrowDown } from "react-icons/io";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
const [isExpanded, setIsExpanded] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <footer className="relative bg-black text-white overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600/5 via-cyan-600/5 to-blue-600/5"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-blue-600/10 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-cyan-600/10 to-transparent rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Main Content */}
        <div className="mx-auto w-10/12 pt-14 md:pb-5">
          {/* Header Section */}
          <div className="md:mb-10 md:text-start text-center">
      <h3 className="text-xl lg:text-2xl font-semibold mb-6">
        Top-notch Bangladeshi Wholesale Marketplace
      </h3>

      <div className={`${
          isExpanded ? "" : "line-clamp-2"
        }`}>

      <p
        className={`text-gray-300 text-base lg:text-sm leading-relaxed transition-all duration-300`}
      >
        Established in 2015, we're the premier B2B cross-border e-commerce wholesale marketplace in China,
        connecting over 1 million registered buyers from 20+ countries worldwide. Our comprehensive platform
        offers 10+ million products across 26 categories, prioritizing reliability, convenience, and efficiency
        for seamless global trade.
      </p>
      <div className="group flex flex-col justify-center items-center mt-5 md:hidden">
              <div>
                <h3 className="font-semibold text-xl mb-2 flex items-center gap-2">
                  <Users className="w-6 h-6" />
                  Stay Connected
                </h3>
                <div className="flex space-x-4 justify-center">
                  {[Facebook, Instagram, Youtube].map((Icon, index) => (
                    <Link
                      key={index}
                      href="#"
                      className="group w-12 h-12 bg-white rounded-full flex items-center justify-center hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25"
                      aria-label="Social"
                    >
                      <Icon className="w-6 h-6 text-gray-800 group-hover:text-black transition-colors duration-300" />
                    </Link>
                  ))}
                </div>
                <div className="border md:flex items-center gap-4 border-white p-3 w-fit pr-10 pl-4 text-sm rounded-4xl mt-5 hidden ">
                  <Phone size={17} />
                  <hr className="w-0.5 h-6 bg-white" /> 09678148148
                </div>
              </div>
            </div>
      </div>


      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-2 flex items-center gap-1 text-blue-400 hover:underline font-medium mx-auto md:mx-0 md:hidden"
      >
        {isExpanded ? "See Less" : "See More"}
        <IoIosArrowDown
          className={`transition-transform duration-300 ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>
    </div>

          {/* Feature Links */}
          <div className="text-white hidden md:block pb-10 text-sm">
            <div className="flex flex-wrap gap-x-4 gap-y-3 justify-center md:justify-between">
              {[
                "Smart Watches",
                "Earbuds",
                "Power Banks",
                "Mini Fans",
                "Cromebook Charger",
                "Alarm Clocks",
                "Gadgets",
                "Beauty",
                "Phone & Accessories",
                "Projectors",
              ].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-300 hover:text-white transition duration-200"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Links Grid */}
          <div className="md:grid hidden grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16 justify-center items-center justify-items-center md:justify-start">
            {/* Mobile App */}
            <div className="group col-span-2 hidden md:block">
              <div className="flex flex-col items-start gap-8">
                <div className="text-left">
                  <h3 className="font-semibold text-xl mb-2">Get Our Mobile App</h3>
                  <p className="text-gray-400 text-sm mb-4">Shop on the go with exclusive mobile deals</p>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  {/* App Store */}
                  <Link href="#" className="group flex items-center gap-3 bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 rounded-2xl px-6 py-3 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg border border-slate-600/50 hover:border-slate-500/50">
                    <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Download on the</div>
                      <div className="text-base font-semibold text-white">App Store</div>
                    </div>
                  </Link>
                  {/* Google Play */}
                  <Link href="#" className="group flex items-center gap-3 bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 rounded-2xl px-6 py-3 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg border border-slate-600/50 hover:border-slate-500/50">
                    <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                    </svg>
                    <div className="text-left">
                      <div className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors duration-300">Get it on</div>
                      <div className="text-base font-semibold text-white">Google Play</div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>

            {/* Stay Connected */}
            <div className="group hidden md:block">
              <div>
                <h3 className="font-semibold text-xl mb-6 flex items-center gap-2">
                  <Users className="w-6 h-6" />
                  Stay Connected
                </h3>
                <div className="flex space-x-4">
                  {[Facebook, Instagram, Youtube].map((Icon, index) => (
                    <Link
                      key={index}
                      href="#"
                      className="group w-12 h-12 bg-white rounded-full flex items-center justify-center hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/25"
                      aria-label="Social"
                    >
                      <Icon className="w-6 h-6 text-gray-800 group-hover:text-black transition-colors duration-300" />
                    </Link>
                  ))}
                </div>
                <div className="border md:flex items-center gap-4 border-white p-3 w-fit pr-10 pl-4 text-sm rounded-4xl mt-5 hidden ">
                  <Phone size={17} />
                  <hr className="w-0.5 h-6 bg-white" /> 09678148148
                </div>
              </div>
            </div>

            {/* Other Links */}
           {[
  {
    title: "Refund & Return",
    icon: Shield,
    items: [
      { label: "Service Pledge", link: "/service-pledge" },
      { label: "Return Process", link: "/return-process" },
      { label: "Resolution Center", link: "/resolution-center" },
    ],
  },
  {
    title: "Service",
    icon: Phone,
    items: [
      { label: "Customer Service", link: "/customer-service" },
      { label: "US Local Services", link: "/us-local-services" },
      { label: "Live Chat Support", link: "/live-chat" },
    ],
  },
  {
    title: "Policy",
    icon: Globe,
    items: [
      { label: "Terms & Condition", link: "/policy#terms-conditions" },
      { label: "Privacy Policy", link: "/policy#privacy-policy" },
      { label: "Return & Refund Policy", link: "/policy#return-refund" },
      { label: "Warranty Policy", link: "/policy#warranty-policy" },
    ],
  },
].map((section, idx) => (
  <div className="group hidden md:block mb-6" key={idx}>
    <h3 className="font-semibold text-lg mb-6 flex items-center gap-2">
      <section.icon className="w-5 h-5" />
      {section.title}
    </h3>
    <ul className="space-y-3 text-sm">
      {section.items.map((item, index) => (
        <li key={index}>
          <Link
            href={item.link}
            className="text-gray-300 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 group/link"
          >
            <ArrowRight className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity duration-300" />
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
))}

          </div>

          {/* Payment Banner Section */}
          <div className="flex flex-col lg:flex-row w-full md:w-11/12 mx-auto gap-5 items-center mb-5 mt-6 text-center">
            <div className="flex md:flex-row flex-col items-center gap-2">
              <Image width={100} height={100} alt="footer_logo" src='/gadcheap-white-logo.png' />
              <div className="flex items-center gap-2.5">
                <span className="font-semibold mt-0.5">Accept:</span>
            <Image
              src={"/SSLCommerz-Pay-With-logo-All-Size-01.png"}
              alt="ssl-banner-mobile"
              height={300}
              width={800}
              className="h-auto w-full max-w-xs sm:max-w-md lg:w-[32rem] rounded-md"
            />
            </div>
              </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-700/50">
          <div className="mx-auto w-11/12 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-2 md:gap-4 text-sm text-gray-400 text-center md:text-left">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full animate-pulse"></div>
                <span>© 2025 Gadget & Cheap. All rights reserved.</span>
              </div>
              <div className="flex flex-wrap justify-center items-center gap-2">
                <Link href="#" className="hover:text-cyan-400 transition-colors duration-300">Privacy Policy</Link>
                <span className="hidden sm:inline-block w-px h-3 bg-gray-500"></span>
                <Link href="contact-us" className="hover:text-cyan-400 transition-colors duration-300">Contact Us</Link>
                <span className="hidden sm:inline-block w-px h-3 bg-gray-500"></span>
                <Link href="about-us" className="hover:text-cyan-400 transition-colors duration-300">About Us</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
