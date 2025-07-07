import Image from 'next/image';
import React from 'react';

const BannerSection = ({bannerData}) => {
    return (
        <div className='w-11/12 h-auto  mx-auto py-10'>
           <div className='grid md:grid-cols-2 grid-cols-1 items-center justify-between gap-6 md:gap-0'>
             <div className="h-auto rounded-md">
        <Image width={600} height={700} alt="banner_image" src={bannerData[0]?.image_path}></Image>
      </div>
       <div className="h-auto rounded-md">
        <Image width={600} height={700} alt="banner_image" src={bannerData[1]?.image_path}></Image>
      </div>
           </div>
        </div>
    );
};

export default BannerSection;