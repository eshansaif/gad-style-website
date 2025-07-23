'use client';

import Image from 'next/image';
import React from 'react';

export default function QuestionModal({ isOpen, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-[9999999999] flex items-center justify-center transition-all duration-200 ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/10 bg-opacity-40 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white w-full max-w-lg rounded-lg shadow-lg p-6 z-10 transition-all duration-300 scale-100">
        {/* Product Header */}
        <div className="text-center">
         
          <h3 className="text-lg font-bold mt-2">Chenille Cardigan</h3>
          <p className="text-gray-500">$80.00</p>
        </div>

        <h2 className="text-xl font-semibold text-center mt-4 mb-4">Ask a Question</h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name (required)"
            required
            className="w-full border px-4 py-2 rounded"
          />
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your Email (required)"
              required
              className="w-1/2 border px-4 py-2 rounded"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="w-1/2 border px-4 py-2 rounded"
            />
          </div>
          <textarea
            placeholder="Your Message (required)"
            required
            className="w-full border px-4 py-2 rounded h-24"
          ></textarea>
          <button
            type="submit"
            className="w-full bg-[linear-gradient(62deg,rgba(17,110,255,1)_41%,rgba(38,217,253,1)_100%)] text-white py-2 rounded-full font-semibold cursor-pointer"
          >
            SUBMIT NOW
          </button>
        </form>
      </div>
    </div>
  );
}
