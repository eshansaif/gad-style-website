import { CircleCheckBig, ShieldQuestionMark, Undo2 } from 'lucide-react';
import Image from 'next/image';
import React, { useState } from 'react';
import QuestionModal from '../QuestionModal';

const ProductDes = () => {
    const [open, setOpen] = useState(false);

    return (
        <div>
            <div className="grid grid-cols-3 items-center py-3">

       <button className="text-sm text-slate-900/90 open-sans hover:text-black transition cursor-pointer flex items-center gap-1"><CircleCheckBig size={15}></CircleCheckBig>Warrenty Privacy</button>
       <button className="text-sm text-slate-900/90 open-sans hover:text-black transition cursor-pointer flex items-center gap-1"><Undo2 size={20}></Undo2> Delivery Return</button>
       <button
        onClick={() => setOpen(true)}
        className="text-sm text-slate-900/90 open-sans hover:text-black transition cursor-pointer flex items-center gap-1"
      >
        <ShieldQuestionMark size={20} />
        Ask a Question
      </button>

      {/* Modal */}
      <QuestionModal isOpen={open} onClose={() => setOpen(false)} />
      </div>

      {/* payment method */}

      <div className="space-y-8">

        <div className="space-y-2">
        <h4 className="font-semibold text-sm flex items-center gap-1">
          {/* <CreditCard size={20}></CreditCard> */}
          Payment Method</h4>
          <Image alt="payment" className="w-80" width={600} height={600} src='/SSLCommerz-Pay-With-logo-All-Size-01.png'></Image>
      </div>

      <div className="space-y-2">
        <h4 className="font-semibold text-sm flex items-center gap-1">
          {/* <Truck size={20}></Truck> */}
          Delivery Method</h4>
          <Image alt="payment" className="w-36" width={600} height={600} src='/delivery-method.png'></Image>
      </div>
      </div>
        </div>
    );
};

export default ProductDes;