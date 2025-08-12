'use client'

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    category: "Shopping Information",
    items: [
      {
        question: "1. How much does shipping cost and how long will delivery take?",
        answer:
          "Shipping costs vary depending on your location and the product's size. Typically, delivery takes between 3-7 business days for standard shipping and 1-3 days for express options.",
      },
      {
        question: "2. Can I track my gadget order once it's shipped?",
        answer:
          "Yes, once your order ships, you will receive a tracking number via email to monitor your package in real-time until it arrives.",
      },
      {
        question: "3. Do you offer international shipping for gadgets?",
        answer:
          "Yes, we offer international shipping to most countries. Delivery times and shipping fees vary depending on the destination.",
      },
    ],
  },
];


export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Header Section */}
      <div className="bg-blue-50 py-10 px-4 sm:px-10">
        <h1 className="text-3xl font-bold text-center mb-2">Faq Page</h1>
        <p className="text-center text-sm text-gray-700">
          Home{" "}
          <span className="text-blue-800 font-semibold">◆ Faq Page</span>
        </p>
      </div>

      {/* Main Content Wrapper */}
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-10">
        {/* Left Side: Help & Form */}
        <div className="flex-1 max-w-md bg-blue-50 rounded-xl p-8 space-y-6">
          <div>
            <h2 className="font-bold text-2xl mb-3">Need Help?</h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
              If you have an issue or question that requires immediate
              assistance, you can click the button below to chat live with a
              Customer Service representative.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Please allow 06 – 12 business days from the time your package
              arrives back to us for a refund to be issued.
            </p>
          </div>

          <div className="bg-white rounded-lg p-5">
            <h3 className="font-semibold mb-4">Have Any Question</h3>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-600"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-600"
              />
              <textarea
                placeholder="Write Message.."
                rows={5}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 resize-none focus:outline-none focus:ring-1 focus:ring-blue-600"
              />
              <button
                type="submit"
                className="w-full bg-[linear-gradient(327deg,rgba(31,75,255,1)_0%,rgba(84,150,255,1)_75%,#00CEFC_100%)] text-white font-semibold py-2 rounded-lg transition"
              >
                Ask Question Now
              </button>
            </form>
          </div>
        </div>

        {/* Right Side: Accordion */}
        <div className="flex-1 max-w-3xl bg-white rounded-xl p-6 shadow-lg">
          {faqs.map(({ category, items }, catIndex) => (
            <div key={category} className="mb-10 last:mb-0">
              <h3 className="text-xl font-semibold mb-6">{category}</h3>

              <div className="space-y-3">
                {items.map(({ question, answer }, idx) => {
                  const index = catIndex * 10 + idx; // unique index for each question
                  const isOpen = openIndex === index;

                  return (
                    <AccordionItem
                      key={question}
                      question={question}
                      answer={answer}
                      isOpen={isOpen}
                      onToggle={() => toggle(index)}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AccordionItem({ question, answer, isOpen, onToggle }) {
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  // Update height when open changes or content changes
  useEffect(() => {
    if (isOpen && contentRef.current) {
      setHeight(contentRef.current.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [isOpen, answer]);

  return (
    <div className="border border-gray-200 rounded-full overflow-hidden pb-3">
      <button
        onClick={onToggle}
        className="flex justify-between items-center w-full px-6 pt-3 text-left rounded-full focus:outline-none cursor-pointer"
      >
        <span className="text-sm font-medium">{question}</span>
        <span className="text-gray-800 text-xl select-none">{isOpen ? "−" : "+"}</span>
      </button>

      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: height, opacity: height ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`px-8 ${isOpen ? "pb-4" : "pb-0"} text-xs text-gray-700 leading-relaxed`}        style={{ overflow: "hidden" }}
      >
        {/* Invisible container to measure height */}
        <div ref={contentRef} className="overflow-visible">
          {answer || <>&nbsp;</>}
        </div>
      </motion.div>
    </div>
  );
}
