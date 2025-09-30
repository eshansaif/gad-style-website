"use client"
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react';

const Offline = () => {

    const router = useRouter();

  const handleReload = () => {
    router.refresh(); 
  };
    return (
        <div className='h-screen bg-white flex flex-col justify-center items-center justify-items-center'>
            <Image width={200} height={200} className='w-14' alt='offfline-logo' src='/gadcheap-07.png'></Image>
            <h2 className='text-3xl font-semibold tracking-widest poppins uppercase'>Offline</h2>
            <p className='text-center text-gray-700 font-medium text-sm'>Please check your internet connection</p>

            <button onClick={handleReload} className='bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] px-10 py-1 rounded-full font-medium text-white mt-4 cursor-pointer'>Reload</button>
        </div>
    );
};

export default Offline;