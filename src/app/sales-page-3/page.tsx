"use client"
import { useRef, useState } from "react"
import { Swiper, SwiperSlide } from "swiper/react"
import { Navigation, Pagination, Autoplay } from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import { motion } from "framer-motion"
import Image from "next/image"
import CountdownSection from "@/components/CountDownSection"
import { Box } from "lucide-react"
import Link from "next/link"
import { FaFire } from "react-icons/fa"

export default function BackpackPage() {
  const swiperRef = useRef(null)

   const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState("সাদা");

  const price = 8999;
  const maxQty = 10;

  return (
    <div className="bg-[#FDF8F5] text-gray-900">
        <CountdownSection></CountdownSection>
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center px-6 py-16">
        {/* Left Side */}
        <div>
          <motion.h1
            className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent mb-4 bg-gradient-to-r from-gray-800 mozilla via-blue-700 to-cyan-500"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            BANGE BG-2809 <span className="bangla">ব্যাকপ্যাক</span>
          </motion.h1>
          <motion.p
            className="max-w-xl  text-base md:text-xl mb-6 bangla3"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            বড় ক্যাপাসিটি, স্টুডেন্ট এবং বিজনেসের জন্য আদর্শ — আপনার ল্যাপটপ, বই,
            কাপড় সব কিছু একসাথে বহন করার সেরা ব্যাকপ্যাক।
          </motion.p>
          <Link
            href="#order"
       
            className="inline-block px-10 py-2.5 rounded-md bg-gradient-to-r from-gray-800 via-blue-700 to-cyan-500 text-white text-base font-medium shadow-md bangla3"
          >
            এখনই অর্ডার করুন
          </Link>
        </div>

        {/* Right Side */}
        <div>
          <Image
          unoptimized
          height={500}
          width={500}
            src="/bg.png"
            alt="BANGE BG-2809 Backpack"
            className="w-full"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="md:text-5xl text-3xl font-semibold bg-gradient-to-r from-cyan-500 via-blue-900 to-cyan-400 bg-clip-text text-transparent mb-10 text-center alkatra">
          কেন নিবেন এই ব্যাকপ্যাক?
        </h2>
        <div className="flex md:flex-row flex-col items-center justify-between">
            <ul className="space-y-4 font-medium text-lg md:text-xl bangla3">
          <li className="flex items-center gap-1"><FaFire color="orange" size={20}></FaFire> ৩২ লিটার বড় ক্যাপাসিটি</li>
          <li className="flex items-center gap-1"><FaFire color="orange" size={20}></FaFire> ১৫.৬” ল্যাপটপ পর্যন্ত সাপোর্ট</li>
          <li className="flex items-center gap-1"><FaFire color="orange" size={20}></FaFire> ওয়াটারপ্রুফ এবং ডাস্টপ্রুফ মেটেরিয়াল</li>
          <li className="flex items-center gap-1"><FaFire color="orange" size={20}></FaFire> কমফোর্টেবল ব্যাক সাপোর্ট</li>
          
           <Link
            href="#order"
       
            className="inline-block px-10 py-2.5 rounded-md bg-gradient-to-r from-gray-800 via-blue-700 to-cyan-500 text-white text-base font-medium shadow-md bangla3"
          >
            এখনই অর্ডার করুন
          </Link>
        </ul>

        <div className="p-2 border border-gray-200 shadow-md rounded-2xl bg-white">
            <Image unoptimized alt="bag" width={500} height={500} className="md:w-80 w-60" src='/BANGE-BG-2809-Backpack-Leisure-B.jpg'></Image>
        </div>
        </div>
      </section>

      {/* Slider Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
       

        <h2 className="md:text-5xl text-3xl font-semibold bg-gradient-to-r from-cyan-500 via-blue-900 to-cyan-400 bg-clip-text text-transparent mb-10 text-center alkatra">
         প্রোডাক্ট ইমেজ
        </h2>

        <div className="relative">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper
            }}
            loop={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            <SwiperSlide>
              <Image
              unoptimized
              width={500}
              height={500}
                src="/bag1.jpg"
                alt="Front View"
                className="w-full h-[350px] object-cover rounded-xl"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Image
              unoptimized
              width={500}
              height={500}
                src="/bag2.jpg"
                alt="Inside View"
                className="w-full h-[350px] object-cover rounded-xl"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Image
              unoptimized
              width={500}
              height={500}
                src="/bag3.jpg"
                alt="Side View"
                className="w-full h-[350px] object-cover rounded-xl"
              />
            </SwiperSlide>
            <SwiperSlide>
              <Image
              unoptimized
              width={500}
              height={500}
                src="/bag4.jpg"
                alt="Back View"
                className="w-full h-[350px] object-cover rounded-xl"
              />
            </SwiperSlide>

            {/* Custom Nav Buttons */}
            <button
              className="absolute top-1/2 -left-6 transform -translate-y-1/2 bg-[#4B1D1D]/70 text-white p-2 rounded-full hover:bg-[#4B1D1D] z-10"
              onClick={() => swiperRef.current?.slidePrev()}
            >
              ‹
            </button>
            <button
              className="absolute top-1/2 -right-6 transform -translate-y-1/2 bg-[#4B1D1D]/70 text-white p-2 rounded-full hover:bg-[#4B1D1D] z-10"
              onClick={() => swiperRef.current?.slideNext()}
            >
              ›
            </button>
          </Swiper>
        </div>
      </section>
       <section className="bg-[#fffaf8] py-10 px-5 flex justify-center">
      <div className="bg-white text-center  bangla">
        {/* Regular Price */}
        <p className="text-xl md:text-2xl font-semibold text-gray-8002">
          রেগুলার প্রাইস -{" "}
          <span className="text-gray-800 old-price decoration-4 decoration-red-600 text-2xl">
            ৯৯০ টাকা
          </span>
        </p>

        {/* Limited Time Offer */}
        <p className="text-2xl md:text-4xl font-bold text-gray-900 mt-4 mb-5 bangla">
          <span className="mr-2">🔥</span>
          সীমিত-সময়ের অফার —{" "}
          <span className="text-gray-800 offer-price text-5xl">
            মাত্র ৭৮০ টাকা
          </span>
        </p>

      </div>
    </section>

      {/* Order Form Section */}
    <div className="w-9/12 mx-auto bangla3 mt-5">
         <section
      id="order"
      className=" px-6 py-10 bg-white shadow-sm rounded-2xl border border-gray-200"
    >
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center underline">
        অর্ডার ফর্ম
      </h2>
      <form className="space-y-6">
        {/* নাম */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            আপনার নাম *
          </label>
          <input
            type="text"
            className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="আপনার পূর্ণ নাম লিখুন"
            required
          />
        </div>

        {/* মোবাইল নম্বর */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            মোবাইল নম্বর *
          </label>
          <input
            type="tel"
            className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="01XXXXXXXXX"
            required
          />
        </div>

        {/* ঠিকানা */}
        <div>
          <label className="block mb-2 font-medium text-gray-700">
            সম্পূর্ণ ঠিকানা *
          </label>
          <textarea
            className="w-full border rounded-xl px-4 py-3 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="বিস্তারিত ঠিকানা লিখুন"
            rows={3}
            required
          ></textarea>
        </div>

        {/* রঙ বাছাই */}
        <div className="flex justify-between">
          <div>
            <label className="block mb-2 font-medium text-gray-700">
            কালার নির্বাচন করুন:
          </label>
          <div className="flex gap-3">
            {["সাদা", "কালো", "সিলভার"].map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setSelectedColor(color)}
                className={`px-3 cursor-pointer text-sm py-2 rounded-sm border transition ${
                  selectedColor === color
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-gray-50 hover:bg-gray-200"
                }`}
              >
                {color}
              </button>
            ))}
          </div>
          </div>

           {/* পরিমাণ */}
        <div className="flex flex-col gap-2 items-start justify-start">
          <label className="block font-medium text-gray-700">পরিমাণ:</label>
          <div className="flex items-center gap-3 bg-gray-100 px-2 py-1 rounded-full">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-full border flex items-center justify-center bg-white hover:bg-gray-100 cursor-pointer"
            >
              –
            </button>
            <span className="font-semibold text-lg">{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
              className="w-8 h-8 rounded-full border flex items-center justify-center bg-white hover:bg-gray-100 cursor-pointer"
            >
              +
            </button>
          </div>
        </div>
        </div>

       

    
        {/* প্রাইস বক্স */}
<div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-gray-700 space-y-2">
  <p className="flex justify-between">
    পণ্যের দাম (প্রতি পিস):{" "}
    <span className="font-semibold poppins">৳{price}</span>
  </p>
  <p className="flex justify-between">
    পরিমাণ: <span className="font-semibold">{quantity} টি</span>
  </p>
  <p className="flex justify-between">
    সাবটোটাল:{" "}
    <span className="font-semibold text-gray-700 poppins">৳{price * quantity}</span>
  </p >
  <p className="flex justify-between">
    ডেলিভারি চার্জ:{" "}
    <span className="font-semibold text-green-600">ফ্রি</span>
  </p>

  <hr className="my-3 border-green-200" />

  <p className="text-xl font-bold flex justify-between">
    মোট: <span className="text-black poppins">৳{price * quantity}</span>
  </p>
</div>


        {/* কনফার্ম বাটন */}
        <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-lg py-3 rounded-full hover:opacity-90 transition bangla cursor-pointer flex justify-center items-center gap-2">
            <Box size={20}></Box>
          অর্ডার কনফার্ম করুন
        </button>
      </form>
    </section>
    </div>


      {/* Guarantee / Service Section */}
      <section className="max-w-6xl mx-auto px-6 py-12 pb-7 text-center bangla3 flex items-center justify-center gap-5 font-semibold space-x-5">
        <p>✅ প্রিমিয়াম কোয়ালিটি</p>  •
        <p>✅ ২৪/৭ কাস্টমার সাপোর্ট</p>  •
        <p>✅ ৭ দিনের রিটার্ন</p>
      </section>
    </div>
  )
}
