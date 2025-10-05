import Image from 'next/image'
import React from 'react'
import noImg from '../../public/no-image.jpg'

interface ApiResponse {
  status: number;
  success: boolean;
  message: string;
  banners: Array<{
    id: number;
    user_id: number;
    title: string;
    status: number;
    image_path: string;
    background_color: string | null;
    button_url: string | null;
    button_text: string | null;
  }>;
}

interface Props {
  bannerPromise: Promise<ApiResponse>;
}


const BannerSection = async ({ bannerPromise } : Props) => {
  const {banners} = await bannerPromise;
  return (
    <div className="w-11/12 mx-auto py-10 hidden md:block">
      
      <div className=" md:grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center justify-between">
        {/* First Banner Image */}
        <div className="w-full h-auto">
          <Image
            src={banners?.[0]?.image_path || noImg}
            alt="Banner 1"
            width={650}
            height={700}
            className="w-full h-auto object-cover rounded-lg"
            priority
          />
        </div>

        {/* Second Banner Image */}
        <div className="w-full h-auto">
          <Image
            src={banners?.[1]?.image_path || noImg}
            alt="Banner 2"
            width={650}
            height={700}
            className="w-full h-auto object-cover rounded-lg"
            priority
          />
        </div>
      </div>
    </div>
  )
}

export default BannerSection
