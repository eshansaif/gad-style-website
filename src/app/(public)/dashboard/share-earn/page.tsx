'use client'

import { useState } from 'react';
import { Copy, Check, Users, Gift } from 'lucide-react';
import { FaHandHoldingDollar } from "react-icons/fa6";
import { FaFileInvoiceDollar } from 'react-icons/fa';
export default function ShareEarnPage() {
  const [copied, setCopied] = useState(false);
  const referralLink = "https://www.gadcheap.com/7ElxYEUR";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white rounded-2xl p-6">
      <div>
        {/* Header */}
        <div className="text-start mb-12">
          <h1 className="text-3xl w-sm font-bold text-gray-900 mb-2 flex items-center gap-1">
            <FaFileInvoiceDollar></FaFileInvoiceDollar>
            Share & Earn</h1>
          <p className="text-gray-600 text-base">
            Share your referral link and earn rewards when friends make their first purchase
          </p>
        </div>

        {/* Referral Link Section */}
        <div className="bg-gray-50 rounded-xl p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Referral Link</h2>
          <div className="flex gap-3">
            <div className="flex-1 bg-white border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-700 font-mono">
              {referralLink}
            </div>
            <button
              onClick={copyToClipboard}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 text-sm rounded-sm font-medium transition-colors flex items-center gap-2"
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="text-orange-600" size={24} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">0</div>
            <div className="text-sm text-gray-600">Pending Referrals</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Gift className="text-green-600" size={24} />
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">0</div>
            <div className="text-sm text-gray-600">Completed Referrals</div>
          </div>
        </div>

        {/* Progress Section */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Progress</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <Check className="text-white" size={14} />
              </div>
              <span className="text-gray-700">Created an account</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 border-2 border-gray-300 rounded-full"></div>
              <span className="text-gray-500">Haven&apos;t referred a friend yet</span>
            </div>
          </div>
        </div>

        {/* Earning Rules */}
        <div className="bg-blue-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">How It Works</h3>
          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold mt-0.5">
                1
              </div>
              <div>
                <p className="text-gray-900 font-medium mb-1">Earn 3 Club Points</p>
                <p className="text-gray-600 text-sm">
                  When your referee spends every 100 taka on Pickaboo (Applicable for first order only)
                </p>
                <p className="text-xs text-gray-500 mt-2">*T&C Apply</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}