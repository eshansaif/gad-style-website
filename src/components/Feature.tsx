import { CreditCard, Shield, Star, Truck } from 'lucide-react';
import React from 'react';

const Feature = () => {

      const features = [
    { icon: Shield, title: "Buyer Protection", desc: "100% secure transactions" },
    { icon: Truck, title: "Fast Shipping", desc: "DHL, UPS, FedEx partners" },
    { icon: CreditCard, title: "Secure Payment", desc: "Multiple payment options" },
    { icon: Star, title: "Quality Assured", desc: "Premium product standards" },
  ]

    return (
        <div className='w-11/12 mx-auto hidden md:block'>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 bg-white backdrop-blur-sm rounded-2xl border border-slate-300/50 hover:border-cyan-500/30 transition-all duration-300 hover:transform hover:-translate-y-1 flex items-center gap-2"
              >
                <div className="flex items-center  gap-2">
                  <div className="p-3 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-xl group-hover:from-blue-600/30 group-hover:to-cyan-600/30 transition-all duration-300">
                    <feature.icon className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
               <div>
                 <h4 className="text-lg font-semibold text-black mb-2">{feature.title}</h4>
                <p className="text-gray-470 text-sm">{feature.desc}</p>
               </div>
              </div>
            ))}
          </div>
        </div>
    );
};

export default Feature;