import InfiniteProducts from '@/components/InfiniteProducts';
import Timer from '@/components/Timer';
import Image from 'next/image';
import React from 'react';

const Page = () => {
    return (
        <div>
           <div className='w-11/12 mx-auto'>
             <section className="relative w-full h-[15vh] md:h-[30vh] lg:h-[50vh] flex items-center justify-center text-center overflow-hidden rounded-sm my-5 md:my-0">
      
      {/* Background Image */}
      <Image
      fill
        src="/big-save-banner.jpg"
        alt="Massive Savings Event"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Overlay for text readability */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl poppins font-extrabold text-white tracking-tight drop-shadow-lg">
          BIGGEST SAVINGS EVER!
        </h1>
        <p className="mt-2 text-sm sm:text-lg md:text-xl text-white/90 max-w-2xl drop-shadow-md poppins">
          Up to 70% Off on All Collections - Limited Time Offer!
        </p>
        
      </div>
    </section>
           </div>
            <InfiniteProducts></InfiniteProducts>
        </div>
    );
};

export default Page;