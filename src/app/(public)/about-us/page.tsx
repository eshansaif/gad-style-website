"use client";

import Image from "next/image";
import { FaStar } from "react-icons/fa";

const stats = [
  { label: "High-Quality Gadgets", value: "1k+" },
  { label: "Happy Customers", value: "2k+" },
  { label: "Product Categories", value: "223+" },
  { label: "Gadget Collections", value: "5k+" },
];

const brands = [
  "/apple.jpg",
  "/qcy.jpg",
  "/hwaui.jpg",
  "/mi.jpg",
  "/samsung.jpg",
  "/oppo.jpg",
];

const testimonials = [
  {
    text: "Got my new Bluetooth speaker from Gadget Cheap, and it's amazing! Affordable price, solid quality, and fast delivery. I’ll definitely come back for more tech goodies.",
    name: "Jenny Wilson",
    role: "Tech Enthusiast",
  },
  {
    text: "I recently bought a smartwatch from Gadget Cheap. The price was unbeatable, and the features are awesome. Highly recommend this shop for all gadget lovers.",
    name: "Jackline Techie",
    role: "Managing Director",
  },
  {
    text: "Just grabbed a power bank and wireless earbuds. Super happy with the value and performance. Gadget Cheap is now my go-to gadget store!",
    name: "Abraham Khalil",
    role: "Startup Founder",
  },
];

export default function AboutUs() {
  return (
    <div className="font-sans text-[#1e1e1e]">
      {/* Header */}
      <section className="bg-[#f2f5fd] py-14 text-center">
        <h1 className="text-4xl font-semibold tracking-wider">About Us</h1>
        <p className="text-sm text-gray-500 mt-2">Home &gt; <span className="text-blue-500">About Us</span></p>
      </section>

      {/* About Story */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold mb-4">About Gadget Cheap</h2>
        <p className="text-gray-600 mb-6">
          At Gadget Cheap, we’re passionate about making the latest tech affordable and accessible to everyone. 
          Whether you&lsquo;re a casual user or a tech geek, we’ve curated thousands of products to meet your daily needs—without breaking the bank.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Discover budget-friendly gadgets and accessories.</li>
            <li>Explore trusted tech brands with genuine warranty.</li>
            <li>Get fast, reliable delivery right to your door.</li>
          </ul>
          <div className="relative rounded-lg overflow-hidden">
            <Image
              src="/about.jpg"
              alt="Gadget Cheap Team"
              width={600}
              height={400}
              className="rounded-lg object-cover w-full h-full"
            />
           
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#f2f5fd] py-12">
        <div className="flex justify-center gap-10 flex-wrap text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <h3 className="text-2xl font-bold">{stat.value}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="grid grid-cols-2 gap-4">
            <Image src="/10.jpg" alt="gallery" width={300} height={200} className="rounded-lg w-full" />
            <Image src="/p-6.jpg" alt="gallery" width={300} height={200} className="rounded-lg w-full" />
            <Image src="/p-7.jpg" alt="gallery" width={300} height={200} className="rounded-lg w-full" />
            <Image src="/p-9.jpg" alt="gallery" width={300} height={200} className="rounded-lg w-full" />
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-4">Why Choose Gadget Cheap?</h3>
            <p className="text-gray-600 mb-6">
              We believe everyone deserves access to high-quality tech at a fair price. From smart gadgets to accessories, 
              we handpick every product based on performance, style, and affordability.
            </p>
            <div className="grid gap-4">
              <div>
                <h4 className="font-semibold">Our Mission</h4>
                <p className="text-gray-600 text-sm">
                  To empower everyday tech users with reliable gadgets that don&apos;t cost a fortune. Quality and customer satisfaction are our top priorities.
                </p>
              </div>
              <div>
                <h4 className="font-semibold">Our Commitment</h4>
                <p className="text-gray-600 text-sm">
                  We’re committed to delivering a smooth and satisfying shopping experience—from browsing to checkout to unboxing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-semibold mb-10">What Our Customers Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((review, idx) => (
              <div key={idx} className="bg-white p-6 rounded-lg shadow">
                <div className="flex gap-1 text-blue-500 mb-3 justify-center">
                  {Array(5).fill(0).map((_, i) => <FaStar key={i} />)}
                </div>
                <p className="text-sm text-gray-700 mb-4">&ldquo;{review.text}&quot;</p>
                <p className="font-semibold">{review.name}</p>
                <p className="text-xs text-gray-500">{review.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-semibold">Trusted by Top Tech Brands</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mt-2"></div>
        </div>
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-2 md:grid-cols-6 gap-6 items-center">
          {brands.map((src, idx) => (
            <Image key={idx} src={src} alt="brand" width={100} height={50} className="mx-auto grayscale" />
          ))}
        </div>
      </section>
    </div>
  );
}
