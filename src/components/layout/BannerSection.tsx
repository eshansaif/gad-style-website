import Image from 'next/image';
import React from 'react';
import noImg from '../../../public/no-image.jpg'

const BannerSection = ({bannerData}) => {
    return (
        <div className='w-11/12 h-auto  mx-auto py-10'>
           <div className='grid md:grid-cols-2 grid-cols-1 items-center justify-between justify-items-center gap-6 md:gap-8'>
             
        <Image width={650} height={700} alt="banner_image" className='rounded-lg' src={bannerData[0]?.image_path || noImg}></Image>
     
       
        <Image width={650} height={700} alt="banner_image" className='rounded-lg' src={bannerData[1]?.image_path || noImg}></Image>
     
           </div>
        </div>
    );
};

export default BannerSection;