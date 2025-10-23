'use client'
import {
  ChartBarIcon,
  CircleCheckBig,
  Percent,
  ShieldQuestionMark,
  Tags,
  Undo2,
  X,
} from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import QuestionModal from "../QuestionModal";
import { TbTruckDelivery } from "react-icons/tb";
import { BiCategoryAlt } from "react-icons/bi";
import emiData from "../../../data/emiData.json"; // import JSON

const ProductDes = () => {
  const [open, setOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [amount, setAmount] = useState(32000);
  const [selectedBank, setSelectedBank] = useState(emiData[0]);

  const calculatePlans = (bank) => {
    return bank.plans.map((plan) => {
      const chargeAmount = (amount * plan.charge) / 100;
      const effectiveCost = amount + chargeAmount;
      const emi = effectiveCost / plan.months;
      return {
        months: plan.months,
        emi: emi.toFixed(2),
        charge: plan.charge,
        effectiveCost: effectiveCost.toFixed(2),
      };
    });
  };

  return (
    <div className="md:space-y-5 space-y-4 poppins">
      <div className="flex items-center justify-between text-sm pt-3">
        <>
          {/* Modal Backdrop */}

          <div
            className={`fixed z-[99999999999] inset-0 transition-all duration-300 ease-out ${
              isOpen
                ? "opacity-100 visible backdrop-blur-sm"
                : "opacity-0 invisible"
            }`}
            style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
            onClick={() => setIsOpen(false)}
          >
            {/* Modal Content */}
            <div
              className={`fixed inset-0 flex items-center justify-center p-4 transition-all duration-300 ease-out ${
                isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-md shadow-xl w-full max-w-4xl max-h-[80vh] overflow-hidden transform transition-all duration-300 flex flex-col">
                {/* Header */}
                <div className="bg-[linear-gradient(62deg,rgba(18,60,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] px-6 py-5 text-white relative flex-shrink-0">
                  <h2 className="text-lg font-medium poppins flex items-center gap-1">
                    <Percent size={20}></Percent>
                    EMI Options
                  </h2>
                  {/* Close Button */}
                  <button
                    onClick={() => setIsOpen(false)}
                    className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors duration-200 group cursor-pointer"
                  >
                    <X className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                  </button>
                </div>

                {/* Main Content */}
                <div className="flex flex-1 min-h-0">
                  {/* Bank List */}
                  <div className="w-1/3 border-r border-gray-200 bg-gray-50 flex flex-col">
                    <div className="p-4 border-b border-gray-200 flex-shrink-0">
                      <h3 className="font-semibold text-gray-800">
                        Select Bank
                      </h3>
                    </div>
                    <div className="overflow-y-auto flex-1 px-4">
                      {emiData.map((bank, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedBank(bank)}
                          className={`flex items-center cursor-pointer gap-3 w-full px-4 py-3 text-left rounded-md transition-all duration-200 hover:bg-white hover:shadow-sm ${
                            bank.bank === selectedBank.bank
                              ? "bg-white border shadow-xs border-blue-400"
                              : ""
                          }`}
                        >
                          <div
                            className={`w-10 px-5 h-10 flex items-center justify-center rounded-full ${bank.color} text-white font-semibold text-xs shadow-md`}
                          >
                            {bank.short}
                          </div>
                          <div>
                            <span className="font-medium text-gray-800">
                              {bank.bank}
                            </span>
                            <div className="text-xs text-gray-500 mt-1">
                              {bank.plans.length} plans available
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* EMI Details */}
                  <div className="w-2/3 flex flex-col min-h-0">
                    {/* Amount Input */}
                    <div className="p-6 border-b border-gray-200 bg-white flex-shrink-0">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Enter Amount (৳)
                      </label>
                      <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-sm transition-colors duration-200 text-base font-semibold"
                        placeholder="Enter amount"
                      />
                    </div>

                    {/* EMI Table */}
                    <div className="flex-1 overflow-y-auto p-6">
                      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <table className="w-full">
                          <thead>
                            <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                              <th className="py-4 px-4 text-left font-semibold text-gray-700">
                                Duration
                              </th>
                              <th className="py-4 px-4 text-center font-semibold text-gray-700">
                                Monthly EMI
                              </th>
                              <th className="py-4 px-4 text-center font-semibold text-gray-700">
                                Interest
                              </th>
                              <th className="py-4 px-4 text-center font-semibold text-gray-700">
                                Total Cost
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {calculatePlans(selectedBank).map((plan, idx) => (
                              <tr
                                key={idx}
                                className="border-t border-gray-100 hover:bg-blue-50 transition-colors duration-200 group"
                              >
                                <td className="py-4 px-4">
                                  <div className="font-medium text-gray-800">
                                    {plan.months} months
                                  </div>
                                </td>
                                <td className="py-4 px-4 text-center">
                                  <div className="font-semibold text-green-500 text-base">
                                    ৳ {plan.emi.toLocaleString()}
                                  </div>
                                </td>
                                <td className="py-4 px-4 text-center">
                                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">
                                    {plan.charge}%
                                  </span>
                                </td>
                                <td className="py-4 px-4 text-center">
                                  <div className="font-semibold text-gray-800">
                                    ৳ {plan.effectiveCost.toLocaleString()}
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      </div>
      <div className="grid grid-cols-3 items-center">
        <button className="text-xs md:text-sm text-slate-900/90 font-medium hover:text-black transition cursor-pointer flex items-center gap-1">
          <CircleCheckBig size={15}></CircleCheckBig>Warrenty Privacy
        </button>
        <button className="text-xs md:text-sm text-slate-900/90 font-medium hover:text-black transition cursor-pointer flex items-center gap-1">
          <Undo2 size={18}></Undo2> Delivery Return
        </button>
        <button
          onClick={() => setOpen(true)}
          className="text-xs md:text-sm text-slate-900/90 font-medium hover:text-black transition cursor-pointer flex items-center gap-1"
        >
          <ShieldQuestionMark size={18} />
          Ask a Question
        </button>

        {/* Modal */}
        <QuestionModal isOpen={open} onClose={() => setOpen(false)} />
      </div>

      <div className="flex flex-col items-center gap-2 relative">
        <h1 className="font-medium text-center text-base text-gray-900 relative top-5 z-20 bg-gray-50">
          Guaranteed Safe Checkout
        </h1>

        <div className="border md:rounded-lg rounded-md p-4 md:px-10 px-5 md:w-[40vw] flex justify-center">
          <Image
            alt="Payment Methods"
            width={600}
            height={600}
            src="/SSLCommerz-Pay-With-logo-All-Size-01.png" // Your single image with all payment icons
          />
        </div>
      </div>

      {/* Trigger */}
      <div className="flex items-center gap-2 text-sm">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="emi"
            className="w-3.5 h-3.5 text-blue-800 rounded-full cursor-pointer"
          />
          <label
            htmlFor="emi"
            className="cursor-pointer text-gray-700 font-medium"
          >
            Available EMI (From: 500 Tk/month)
          </label>
        </div>
        <button
          onClick={() => setIsOpen(true)}
          className="cursor-pointer hover:underline font-semibold transition-colors duration-200"
        >
          View plan
        </button>
      </div>

      <div className="text-sm flex items-center gap-1.5 text-gray-800">
        <h1 className="font-medium flex items-center gap-1">
          <TbTruckDelivery size={20}></TbTruckDelivery> Estimated delivery:
        </h1>{" "}
        <span className="font-normal">31 July - 01 Aug</span>
      </div>

      <div className="text-sm flex items-center gap-1.5 text-gray-800">
        <h1 className="font-medium flex items-center gap-1">
          <BiCategoryAlt size={20}></BiCategoryAlt> Categoeies:
        </h1>{" "}
        <span className="font-normal">Earbuds</span>
      </div>
      <div className="text-sm flex items-center gap-1.5 text-gray-800">
        <h1 className="font-medium flex items-center gap-1">
          <Tags size={20}></Tags>Tags:
        </h1>{" "}
        <span className="font-normal">Gadgets, Earbuds</span>
      </div>

      {/* payment method */}
      {/* <div className="space-y-8">

        <div className="space-y-2">
        <h4 className="font-semibold text-sm flex items-center gap-1">
          
          Payment Method</h4>
          <Image alt="payment" className="w-80" width={600} height={600} src='/SSLCommerz-Pay-With-logo-All-Size-01.png'></Image>
      </div>

      <div className="space-y-2">
        <h4 className="font-semibold text-sm flex items-center gap-1">
          
          Delivery Method</h4>
          <Image alt="payment" className="w-36" width={600} height={600} src='/delivery-method.png'></Image>
      </div>
      </div> */}
    </div>
  );
};

export default ProductDes;
