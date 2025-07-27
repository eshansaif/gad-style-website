import { ChartBarIcon, CircleCheckBig, ShieldQuestionMark, Tags, Undo2 } from 'lucide-react';
import Image from 'next/image';
import React, { useState } from 'react';
import QuestionModal from '../QuestionModal';
import { TbTruckDelivery } from 'react-icons/tb';
import { BiCategoryAlt } from "react-icons/bi";

const ProductDes = () => {
    const [open, setOpen] = useState(false);

    return (
        <div className='md:space-y-5 space-y-4 poppins'>
            <div className="grid grid-cols-3 items-center pt-3">

       <button className="text-xs md:text-sm text-slate-900/90 font-medium hover:text-black transition cursor-pointer flex items-center gap-1"><CircleCheckBig size={15}></CircleCheckBig>Warrenty Privacy</button>
       <button className="text-xs md:text-sm text-slate-900/90 font-medium hover:text-black transition cursor-pointer flex items-center gap-1"><Undo2 size={18}></Undo2> Delivery Return</button>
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
  <h1 className="font-medium text-center text-base text-gray-900 relative top-5 z-50 bg-gray-50">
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


      
        <div className='text-sm flex items-center gap-1.5 text-gray-800'>
        <h1 className='font-medium flex items-center gap-1'>
         <TbTruckDelivery size={20}></TbTruckDelivery> Estimated delivery:</h1> <span className='font-normal'>31 July - 01 Aug</span>
      </div>



     
       <div className='text-sm flex items-center gap-1.5 text-gray-800'>
        <h1 className='font-medium flex items-center gap-1'>
         <BiCategoryAlt size={20}></BiCategoryAlt> Categoeies:</h1> <span className='font-normal'>Earbuds</span>
      </div>
       <div className='text-sm flex items-center gap-1.5 text-gray-800'>
        <h1 className='font-medium flex items-center gap-1'>
         <Tags size={20}></Tags>Tags:</h1> <span className='font-normal'>Gadgets, Earbuds</span>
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