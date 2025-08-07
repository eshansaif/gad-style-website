"use client";

import Image from "next/image";
import { FaHome, FaPhoneAlt, FaEnvelope, FaQuestion } from "react-icons/fa";

export default function ContactPage() {
  return (
    <div className="px-4 lg:px-20 bg-white">
      {/* Header */}
      <div className="text-center mb-12 bg-blue-100 py-14">
        <h2 className="text-3xl font-semibold">Contact Us</h2>
        <p className="text-sm text-gray-500 mt-1">
          Home <span className="text-blue-500 font-medium"> &gt; Contact Us</span>
        </p>
      </div>

      {/* Contact Info Icons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center mb-12">
        {[
          { icon: <FaHome />, label: "Address", desc: "Dhaka, Bangladesh" },
          { icon: <FaPhoneAlt />, label: "Phone", desc: "+8801864668962\n+880136436935" },
          { icon: <FaEnvelope />, label: "Email", desc: "info@gadcheap.com\nhelp.info@gadcheap.com" },
          { icon: <FaQuestion />, label: "Have Questions?", desc: "Visit us or join our community" },
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center space-y-2">
            <div className="text-2xl bg-blue-100 text-blue-600 p-4 rounded-full">{item.icon}</div>
            <h4 className="font-semibold">{item.label}</h4>
            <p className="text-sm text-gray-500 whitespace-pre-line text-center">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Google Map */}
      <div className="mb-12">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d19804.64572293283!2d-0.11954393477640868!3d51.50329718274867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604a697e55555%3A0x37ff1d915f84b1dc!2slastminute.com%20London%20Eye!5e0!3m2!1sen!2suk!4v1691509090820!5m2!1sen!2suk"
          width="100%"
          height="400"
          className="rounded-xl w-full border-0"
          
          loading="lazy"
        ></iframe>
      </div>

      {/* Contact Form + Image */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Form */}
        <div className="bg-gray-50 p-8 rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold mb-4">Get In Touch</h3>
          <p className="text-sm text-gray-500 mb-6">
            We&apos;d love to hear from you about our service. Comments and suggestions are appreciated.
          </p>

          <form className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" placeholder="Your Name" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600" />
              <input type="email" placeholder="Email Address" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600" />
              <input type="tel" placeholder="Phone Number" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600" />
              <input type="text" placeholder="Subject" className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
            <textarea placeholder="Type Your Message" className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 w-full" />
            <button type="submit" className="bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white py-2 px-6 rounded-full w-full cursor-pointer hover:font-medium transition duration-500">
              Submit Now
            </button>
          </form>
        </div>

        {/* Image */}
        <div className="flex items-center justify-center bg-transparent">
          <Image
            src="/contact.png"
            alt="contact"
            width={500}
            height={500}
            className="rounded-xl object-cover w-72"
          />
        </div>
      </div>
    </div>
  );
}
