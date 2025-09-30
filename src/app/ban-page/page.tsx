import { MapPin, MapPinHouse, Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import banImg from "../../../public/blocked.jpg";

const Ban = () => {
  return (
    <div className="h-screen bg-white flex flex-col justify-center items-center justify-items-center space-y-1">
      <Image
        width={500}
        height={500}
        alt="offfline-logo"
        src={banImg}
      ></Image>
      <h2 className="text-3xl font-semibold tracking-widest poppins uppercase">
        Access Limited
      </h2>
      <p className="text-center text-gray-700 font-medium text-sm w-xl">
        Access from your IP address has been blocked for security reasons. Plase
        inform us via WhatsApp, if you think it by mistakes. We will fix it for
        you.
      </p>

      <div className="grid grid-cols-1 justify-start gap-1">
        <div className="text-sm text-gray-700 mt-3">
        <div className="flex items-center gap-10">
          <span className="font-semibold text-base text-black flex items-center gap-1">
            <MapPin size={14}></MapPin>
            Your IP:
          </span>{" "}
          <span>103.170.175.50</span>
        </div>
      </div>
      <div className="text-sm text-gray-700">
        <div className="flex items-center gap-10">
          <span className="font-semibold text-base text-black flex items-center gap-1">
            <Smartphone size={14}></Smartphone>
            Device:
          </span>{" "}
          <span>Samsung s22 Ultra</span>
        </div>
      </div>
      <div className="text-sm text-gray-700">
        <div className="flex items-center gap-6">
          <span className="font-semibold text-base text-black flex items-center gap-1">
            <MapPinHouse size={14}></MapPinHouse>
            Location:
          </span>{" "}
          <span className="text-start">Rampura, Dhaka, Bangladesh</span>
        </div>
      </div>
      </div>

      <Link
        target="_blank"
        href="https://wa.me/+8801753486337"
        className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] px-10 py-2 cursor-pointer rounded-full font-medium text-white mt-4 flex items-center gap-1"
      >
        <FaWhatsapp size={20}></FaWhatsapp>
        Send Message
      </Link>
    </div>
  );
};

export default Ban;
