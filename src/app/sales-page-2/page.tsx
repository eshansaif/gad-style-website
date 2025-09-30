'use client'

import React, { useState } from 'react';
import { Star, Headphones, Mic, Battery, Wifi, Shield, ChevronDown, Phone, Mail, MapPin, Plus, Minus, Box } from 'lucide-react';
import Image from 'next/image';

export default function GalaxyBudsSalesPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [orderForm, setOrderForm] = useState({
    name: '',
    phone: '',
    address: '',
    color: 'white',
    quantity: 1
  });

  const colorOptions = [
    { value: 'white', name: 'সাদা', bg: 'bg-gray-100', border: 'border-gray-300' },
    { value: 'black', name: 'কালো', bg: 'bg-gray-800', border: 'border-gray-600' },
    { value: 'silver', name: 'সিলভার', bg: 'bg-gray-400', border: 'border-gray-500' }
  ];

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleInputChange = (e) => {
    setOrderForm({
      ...orderForm,
      [e.target.name]: e.target.value
    });
  };

  const handleQuantityChange = (action) => {
    if (action === 'increment' && orderForm.quantity < 10) {
      setOrderForm({ ...orderForm, quantity: orderForm.quantity + 1 });
    } else if (action === 'decrement' && orderForm.quantity > 1) {
      setOrderForm({ ...orderForm, quantity: orderForm.quantity - 1 });
    }
  };

  const handleColorSelect = (color) => {
    setOrderForm({ ...orderForm, color });
  };

  const totalPrice = orderForm.quantity * 8999;

  const handleSubmit = () => {
    if (orderForm.name && orderForm.phone && orderForm.address) {
      alert('আপনার অর্ডার সফলভাবে জমা দেওয়া হয়েছে! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।');
    } else {
      alert('দয়া করে সব তথ্য পূরণ করুন।');
    }
  };

  const features = [
    {
      icon: <Headphones className="w-8 h-8 text-blue-500" />,
      title: "AI সাউন্ড অপটিমাইজেশন",
      description: "কৃত্রিম বুদ্ধিমত্তা দিয়ে সাউন্ড অটোমেটিক অপটিমাইজ করে"
    },
    {
      icon: <Mic className="w-8 h-8 text-cyan-500" />,
      title: "এক্টিভ নয়েজ ক্যান্সেলেশন",
      description: "বাইরের শব্দ বন্ধ করে নিখুঁত সাউন্ড অভিজ্ঞতা"
    },
    {
      icon: <Battery className="w-8 h-8 text-blue-600" />,
      title: "২৪ ঘন্টা ব্যাটারি লাইফ",
      description: "চার্জিং কেস সহ সারাদিন ব্যবহার করুন"
    },
    {
      icon: <Wifi className="w-8 h-8 text-cyan-600" />,
      title: "ব্লুটুথ ৫.৩",
      description: "দ্রুত ও স্থিতিশীল সংযোগ প্রযুক্তি"
    },
    {
      icon: <Shield className="w-8 h-8 text-blue-500" />,
      title: "IPX৪ ওয়াটার রেসিস্ট্যান্ট",
      description: "ঘাম ও হালকা পানি প্রতিরোধী"
    }
  ];

  const faqs = [
    {
      question: "Galaxy Buds 3 AI এর দাম কত?",
      answer: "বর্তমানে বিশেষ ছাড়ে মাত্র ৮,৯৯৯ টাকা। আসল দাম ছিল ১২,৯৯৯ টাকা।"
    },
    {
      question: "ব্যাটারি কতক্ষণ চলবে?",
      answer: "একবার চার্জে ৮ ঘন্টা এবং চার্জিং কেস সহ মোট ২৪ ঘন্টা ব্যবহার করতে পারবেন।"
    },
    {
      question: "কি কি কালার পাওয়া যায়?",
      answer: "সাদা, কালো এবং সিলভার - এই তিনটি কালারে পাওয়া যাচ্ছে।"
    },
    {
      question: "ওয়ারেন্টি কত দিনের?",
      answer: "অফিসিয়াল স্যামসাং ১ বছরের ইন্টারন্যাশনাল ওয়ারেন্টি।"
    },
    {
      question: "ডেলিভারি কত দিনে পাব?",
      answer: "ঢাকায় ২৪ ঘন্টা এবং ঢাকার বাইরে ২-৩ দিনের মধ্যে ডেলিভারি।"
    }
  ];

  return (
    <div className="min-h-screen text-gray-900" style={{ fontFamily: 'Noto Sans Bengali, SolaimanLipi, Kalpurush, Arial, sans-serif' }}>
      {/* Custom CSS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-in-out;
        }
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap');
        
        .quantity-button {
          transition: all 0.2s ease-in-out;
        }
        
        .quantity-button:hover:not(:disabled) {
          transform: scale(1.1);
        }
        
        .color-option {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .color-option:hover {
          transform: translateY(-2px);
        }
        
        .faq-button {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .faq-content {
          transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
        }
      `}</style>

      {/* Hero Section */}
      <div className="w-11/12 md:w-10/12 mx-auto px-4 py-12 md:py-16">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-blue-800 via-gray-800 to-cyan-400 bg-clip-text h-20 text-transparent michroma">
            Samsung Galaxy Buds 3 AI
          </h1>
          <p className="text-lg md:text-2xl bangla text-gray-600 mb-6 font-medium">
            কৃত্রিম বুদ্ধিমত্তা সহ পরবর্তী প্রজন্মের TWS ইয়ারবাডস
          </p>
          <div className="flex justify-center items-center mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
            ))}
            <span className="ml-2 text-lg text-gray-700 font-semibold bangla">(৪.৮/৫.০ রেটিং)</span>
          </div>
        </div>

        {/* Product Image */}
        <div className="flex justify-center mb-12">
          <div className="w-80 h-80 md:w-96 md:h-96 flex items-center justify-center">
            <Image unoptimized src='/buds-in-water-splash-mobile-removebg-preview.png' alt='hero_img' width={500} height={500}></Image>
          </div>
        </div>

        {/* Price Section */}
        <div className="text-center mb-12">
          <div className="bg-white max-w-md mx-auto">
            <p className="md:text-3xl text-2xl text-gray-500 line-through mb-2 font-medium bangla2">৳১২,৯৯৯</p>
            <p className="md:text-6xl text-4xl font-bold text-gray-800 mb-2 bangla2">৳৮,৯৯৯</p>
            <p className="text-red-500 text-xl font-semibold bangla2">৩১% ছাড় - সীমিত সময়ের জন্য!</p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="w-10/12 mx-auto py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gray-900 via-blue-600 to-cyan-400 bangla bg-clip-text text-transparent">
            বিশেষ ফিচারসমূহ
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 bangla3">
            {features.map((feature, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-200 hover:border-cyan-400 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl">
                <div className="flex items-center mb-4">
                  {feature.icon}
                  <h3 className="text-xl font-semibold ml-3 text-gray-800">{feature.title}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
  {/* Background Video */}
  <video
    className="absolute top-0 left-0 w-full h-full object-cover"
    autoPlay
    loop
    muted
    playsInline
  >
    <source src="/samsungBuds.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  {/* Overlay (optional for better text readability) */}
  <div className="absolute inset-0 bg-black/0"></div>

</div>

      {/* Why Choose Section */}
      <div className="w-10/12 mx-auto py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold bangla text-center mb-12 bg-gradient-to-r from-gray-900 via-blue-600 to-cyan-400 bg-clip-text text-transparent">
            কেন Galaxy Buds 3 AI বেছে নেবেন?
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center bangla3">
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-3 h-3 bg-blue-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">AI পাওয়ার্ড সাউন্ড</h3>
                  <p className="text-gray-600 leading-relaxed">কৃত্রিম বুদ্ধিমত্তা আপনার শোনার অভ্যাস বুঝে নিখুঁত সাউন্ড তৈরি করে।</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-3 h-3 bg-cyan-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">স্মার্ট নয়েজ কন্ট্রোল</h3>
                  <p className="text-gray-600 leading-relaxed">পরিবেশ অনুযায়ী অটোমেটিক নয়েজ ক্যান্সেলেশন অন/অফ হয়।</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">দীর্ঘস্থায়ী ব্যাটারি</h3>
                  <p className="text-gray-600 leading-relaxed">দ্রুত চার্জিং এবং সারাদিন ব্যবহারের জন্য যথেষ্ট পাওয়ার।</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-3 h-3 bg-cyan-500 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-800">IPX৪ ওয়াটার রেসিস্ট্যান্টরি</h3>
                  <p className="text-gray-600 leading-relaxed">ঘাম ও হালকা পানি প্রতিরোধী</p>
                </div>
              </div>
            </div>

            <div className=" p-8 text-center max-w-sm mx-auto">
  {/* Image Section */}
  <div className="mb-6">
    <Image
    unoptimized
      src="/galaxybuds.png" 
      width={500}
      height={500}
      alt="Premium Product"
      className="w-32 h-32 md:w-44 md:h-44 mx-auto object-contain drop-shadow-lg hover:scale-105 transition-transform duration-300"
    />
  </div>

  {/* Title */}
  <h3 className="text-2xl font-bold mb-2 text-gray-800">প্রিমিয়াম অভিজ্ঞতা</h3>

  {/* Subtitle */}
  <p className="text-lg text-gray-600 mb-6 font-medium">
    ১০ মিলিয়ন+ সন্তুষ্ট গ্রাহকের পছন্দ
  </p>

  {/* Feature Grid */}
  <div className="grid grid-cols-2 gap-4 text-center">
    <div className="p-3 rounded-xl bg-white/70 shadow-sm hover:shadow-md transition">
      <div className="text-3xl font-bold text-blue-600 poppins">360°</div>
      <div className="text-sm text-gray-500">সাউন্ড এক্সপেরিয়েন্স</div>
    </div>
    <div className="p-3 rounded-xl bg-white/70 shadow-sm hover:shadow-md transition">
      <div className="text-3xl font-bold text-cyan-600 poppins">IPX4</div>
      <div className="text-sm text-gray-500">ওয়াটার রেসিস্ট্যান্ট</div>
    </div>
  </div>
</div>


          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="w-10/12 mx-auto  py-16">
        <div>
  <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gray-900 via-blue-600 to-cyan-400 bangla bg-clip-text text-transparent">
    প্রায়শই জিজ্ঞাসিত প্রশ্ন
  </h2>
  <div className="divide-y divide-blue-200">
  {faqs.map((faq, index) => (
    <div key={index} className="bangla3">
      <button
        onClick={() => toggleFaq(index)}
        className="faq-button w-full bg-white p-6 text-left flex justify-between items-center transition-all duration-300 cursor-pointer"
      >
        <span className="font-bold text-lg text-gray-800 pr-4">
          {faq.question}
        </span>
        <div
          className={`transform transition-transform duration-300 ${
            openFaq === index ? "rotate-180" : ""
          }`}
        >
          <ChevronDown className="text-blue-600 w-6 h-6" />
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          openFaq === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="pb-6 px-6">
          <p className="text-gray-700 leading-relaxed text-sm">
            {faq.answer}
          </p>
        </div>
      </div>
    </div>
  ))}
</div>

</div>

      </div>

      {/* Order Form */}
      <div className="w-10/12 mx-auto py-16">
        <div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 bg-gradient-to-r from-gray-900 via-blue-600 to-cyan-400 bangla bg-clip-text text-transparent">
              এখনই অর্ডার করুন
            </h2>
            <div className="bg-white rounded-2xl p-8 border border-blue-200 shadow-xl bangla3">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold mb-3 text-gray-800">আপনার নাম *</label>
                  <input
                    type="text"
                    name="name"
                    value={orderForm.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-gray-900 placeholder-gray-500 transition-colors duration-200"
                    placeholder="আপনার পূর্ণ নাম লিখুন"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-3 text-gray-800">মোবাইল নম্বর *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={orderForm.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-gray-900 placeholder-gray-500 transition-colors duration-200"
                    placeholder="০১xxxxxxxxx"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold mb-3 text-gray-800">সম্পূর্ণ ঠিকানা *</label>
                  <textarea
                    name="address"
                    value={orderForm.address}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none text-gray-900 placeholder-gray-500 transition-colors duration-200 resize-none"
                    placeholder="বিস্তারিত ঠিকানা লিখুন"
                  />
                </div>
                
                <div className='flex justify-between items-center'>
{/* Color Selection */}
                <div>
                  <label className="block text-sm font-bold mb-3 text-gray-800">কালার পছন্দ করুন:</label>
                  <div className="flex gap-4 justify-start">
                    {colorOptions.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => handleColorSelect(color.value)}
                        className={`color-option flex gap-2 items-center px-4 p-2 rounded-full border cursor-pointer transition-all duration-300 ${
                          orderForm.color === color.value 
                            ? 'border-blue-500 bg-blue-50 transform scale-105 shadow-lg' 
                            : 'border-gray-300 hover:border-blue-300 hover:bg-gray-50'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full ${color.bg} ${color.border} border-2 shadow-inner`}></div>
                        <span className="text-sm font-medium text-gray-700">{color.name}</span>
                       
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Quantity Selector */}
                <div>
                  <label className="block text-sm font-bold mb-3 text-gray-800">পরিমাণ:</label>
                  <div className="flex items-center justify-center bg-gray-50 rounded-full px-3 p-2 max-w-xs mx-auto border border-gray-300">
                    <button
                      type="button"
                      onClick={() => handleQuantityChange('decrement')}
                      className="quantity-button w-7 h-7 bg-white rounded-full border border-gray-300 flex items-center cursor-pointer justify-center text-gray-600 hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                      disabled={orderForm.quantity <= 1}
                    >
                      <Minus size={18} />
                    </button>
                    <span className="mx-8 text-xl font-bold text-gray-800 min-w-5 text-center">{orderForm.quantity}</span>
                    <button
                      type="button"
                      onClick={() => handleQuantityChange('increment')}
                      className="quantity-button w-7 h-7 bg-white cursor-pointer rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                      disabled={orderForm.quantity >= 10}
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                  <p className="text-center text-xs text-gray-500 mt-2">সর্বোচ্চ ১০টি পর্যন্ত অর্ডার করতে পারবেন</p>
                </div>
                </div>

                {/* Price Summary */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6 shadow-inner">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-700 font-medium">পণ্যের দাম (প্রতিটি):</span>
                    <span className="font-semibold text-gray-800">৳৮,৯৯৯</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-700 font-medium">পরিমাণ:</span>
                    <span className="font-semibold text-gray-800">{orderForm.quantity} টি</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-700 font-medium">সাবটোটাল:</span>
                    <span className="font-semibold text-gray-800 poppins">৳{totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-gray-700 font-medium">ডেলিভারি চার্জ:</span>
                    <span className="text-green-600 font-bold">ফ্রি</span>
                  </div>
                  <hr className="border-gray-300 my-3" />
                  <div className="flex items-center justify-between text-2xl font-bold">
                    <span className="text-gray-800">মোট:</span>
                    <span className="text-slate-900 poppins">৳{totalPrice.toLocaleString()}</span>
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-blue-800 to-cyan-500 text-white font-bold py-4 px-6 rounded-full hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50 relative overflow-hidden cursor-pointer"
                >
                  <span className="relative z-10 flex items-center justify-center gap-1 bangla"><Box></Box> অর্ডার কনফার্ম করুন</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </button>
                
                <div className="text-center text-sm text-gray-700 leading-relaxed bg-blue-50 rounded-lg p-4 grid grid-cols-4 bangla3 font-medium">
                  
                  <p>🚚 ফ্রি হোম ডেলিভারি</p>
                  <p>💰 ক্যাশ অন ডেলিভারি উপলব্ধ</p>
                  <p>🔒 ১০০% নিরাপদ পেমেন্ট</p>
                  <p>🛡️ ১ বছর ওয়ারেন্টি</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="py-5 bg-gray-200 border-t border-gray-200">
        
          <div className="text-center text-gray-600">
            <p className="font-medium bangla">&copy; ২০২৫ Gadcheap. সকল অধিকার সংরক্ষিত।</p>
          </div>
       
      </div>
    </div>
  );
}