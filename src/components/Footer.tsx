"use client";

import Link from "next/link";
import {
  Facebook,
  Instagram,
  Youtube,
  Phone,
  ArrowRight,
  Shield,
  Globe,
  Users,
} from "lucide-react";
import { use, useState } from "react";
import Image from "next/image";
import { IoIosArrowDown } from "react-icons/io";

interface navItems {
  id: number;
  name: string;
  link: string;
  status: number;
  sort_order: number;
  footer_id: number;
  user_id: number;
  created_at: string;
  updated_at: string;
}

interface footer {
    id: number;
    user_id: number;
    title: string,
    description: string;
    bg_color: string;
    status: number;
    created_at: string;
    updated_at: string;
    nav_items: navItems[];
}

export interface ApiResponse {
  success : boolean;
  footers : footer[];
}

interface Props {
  footerPromise : Promise<ApiResponse> | undefined
}

export default function Footer({footerPromise} : Props) {
const [isExpanded, setIsExpanded] = useState(false);

if(!footerPromise){
  return;
}

const {footers} = use(footerPromise);

  return (
    <footer
      style={{ backgroundColor: footers.length ? footers[0]?.bg_color : "" }}
      className="relative text-white overflow-hidden"
    >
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
              {footers.length ? footers[0]?.title : ""}
            </h3>

            <div className={`${isExpanded ? "" : "line-clamp-2"}`}>
              <p
                className={`text-gray-300 text-base lg:text-sm leading-relaxed transition-all duration-300`}
              >
                {footers.length ? footers[0]?.description : ""}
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
              {footers?.length && footers[0].nav_items?.length ? (
                footers[0].nav_items.slice().sort((a,b) => a.sort_order - b.sort_order).filter(item => Boolean(item.status)).map((item) => (
                  <Link
                    href={item?.link}
                    key={item.id}
                    className="text-gray-300 hover:text-white transition duration-200"
                  >
                    {item.name}
                  </Link>
                ))
              ) : (
                <p>No nav items available</p>
              )}
            </div>
          </div>

          {/* Links Grid */}
          <div className="md:grid hidden grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16 justify-center items-center justify-items-center md:justify-start">
            {/* Mobile App */}
            <div className="group col-span-2 hidden md:block">
              <div className="flex flex-col items-start gap-8">
                <div className="text-left">
                  <h3 className="font-semibold text-xl mb-2">
                    Get Our Mobile App
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    Shop on the go with exclusive mobile deals
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <Image
                    unoptimized
                    src="/google-play-and-apple-app-store-logos-22.png"
                    alt="app_icon"
                    width={500}
                    height={500}
                  ></Image>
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
                  {
                    label: "Terms & Condition",
                    link: "/policy/terms-conditions",
                  },
                  { label: "Privacy Policy", link: "/policy/privacy-policy" },
                  {
                    label: "Return & Refund Policy",
                    link: "/policy/return-refund",
                  },
                  { label: "Warranty Policy", link: "/policy/warranty-policy" },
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
              <Image
                width={100}
                height={100}
                alt="footer_logo"
                src="/gadcheap-white-logo.png"
              />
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
                <Link
                  href="/policy/privacy-policy"
                  className="hover:text-cyan-400 transition-colors duration-300"
                >
                  Privacy Policy
                </Link>
                <span className="hidden sm:inline-block w-px h-3 bg-gray-500"></span>
                <Link
                  href="contact-us"
                  className="hover:text-cyan-400 transition-colors duration-300"
                >
                  Contact Us
                </Link>
                <span className="hidden sm:inline-block w-px h-3 bg-gray-500"></span>
                <Link
                  href="about-us"
                  className="hover:text-cyan-400 transition-colors duration-300"
                >
                  About Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
