import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const Ban = () => {
    return (
        <div className='h-screen bg-white flex flex-col justify-center items-center justify-items-center space-y-1'>
            <Image width={500} height={500} className='w-80' alt='offfline-logo' src='/banned.png'></Image>
            <h2 className='text-3xl font-semibold tracking-widest poppins uppercase'>Access Limited</h2>
            <p className='text-center text-gray-700 font-medium text-sm w-xl'>Access from your IP address has been blocked for security reasons. Plase inform us via WhatsApp, if you think it by mistakes. We will fix it for you.</p>

            <p className='text-sm text-gray-700'><span className='font-semibold text-base text-black'>Your IP:</span> CLIENT_IP</p>

            <Link target='_blank' href='https://wa.me/+8801753486337' className='bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] px-10 py-2 cursor-pointer rounded-full font-medium text-white mt-4 flex items-center gap-1'>
                <FaWhatsapp size={20}></FaWhatsapp>
                Send Message</Link>
        </div>
    );
};

export default Ban;