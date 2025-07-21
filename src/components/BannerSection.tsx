import Image from 'next/image'
import React from 'react'
import noImg from '../../public/no-image.jpg'

const BannerSection = ({ bannerData }) => {
  return (
    <div className="w-11/12 mx-auto py-10 hidden md:block">
      
      <div className=" md:grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center justify-between">
        {/* First Banner Image */}
        <div className="w-full h-auto">
          <Image
            src={bannerData?.[0]?.image_path || noImg}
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
            src={bannerData?.[1]?.image_path || noImg}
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
