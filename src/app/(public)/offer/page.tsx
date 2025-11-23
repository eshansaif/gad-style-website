

import { userId } from "@/app/(products)/products/[id]/layout";
import Image from "next/image";
import Link from "next/link";


const Offer = async () => {


  const res = await fetch(`${process.env.NEXT_PUBLIC_API}/latest-ecommerce-offer-list/${userId}`);
  const offers = await res.json();

  
  return (
    <div className="lg:h-screen pt-5 container">

        <h1 className="text-2xl md:text-3xl font-semibold mb-3">Latest Offer</h1>
    
    <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-5 pb-5">
        {offers?.data && offers?.data.length > 0 ? 
        offers.data.map((offer,idx)=>(
           <Link href={`/offer/${offer.brand_id}?page=1`} key={idx} className="bg-gray-100 text-black shadow-lg rounded-lg overflow-hidden p-4 flex flex-col relative">
           <Image width={100} height={100} src={offer.image} alt={offer.title} quality={100} className="w-full h-64 object-cover rounded-lg" />
           <h2 className="text-xl font-semibold mt-4">{offer.title}</h2>
          
         
         </Link>
        )) : 
        <p className="text-red-500 font-semibold text-center pt-40">No offer available</p>
        }
    </div>
    
    </div>
  );
};

export default Offer;
