// app/about/page.tsx
import React from "react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="relative w-full h-72 md:h-96">
        <Image
          src="/about-banner.jpg" // change this to your image path
          alt="About Gadget Cheap"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <h1 className="text-white text-4xl md:text-6xl font-bold">About Us</h1>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {/* Intro */}
        <section>
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">
            Welcome to Gadget Cheap
          </h2>
          <p className="text-gray-600 leading-relaxed">
            At Gadget Cheap, we believe that the latest tech should be accessible to everyone — without breaking the bank.
            From flagship smartphones to must-have accessories, we bring you the best deals every day.
          </p>
        </section>

        {/* Mission */}
        <section className="bg-white rounded-2xl shadow-lg p-8">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Our Mission</h3>
          <p className="text-gray-600 leading-relaxed">
            To make premium gadgets affordable, ensuring our customers never have to compromise on quality.
          </p>
        </section>

        {/* Why Choose Us */}
        <section>
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Why Choose Us?</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Genuine products with warranty</li>
            <li>Competitive pricing</li>
            <li>Fast and reliable delivery</li>
            <li>Friendly customer support</li>
          </ul>
        </section>

        {/* Contact */}
        <section className="bg-gray-100 p-8 rounded-2xl shadow-md">
          <h3 className="text-xl font-semibold text-gray-800 mb-3">Get in Touch</h3>
          <p className="text-gray-600 mb-4">
            Have questions or feedback? We’d love to hear from you!
          </p>
          <a
            href="/contact"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Contact Us
          </a>
        </section>
      </div>
    </div>
  );
}
