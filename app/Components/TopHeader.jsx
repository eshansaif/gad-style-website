import { Phone } from 'lucide-react';
import Link from 'next/link';
import React from 'react';
import { CiLocationOn, CiPhone } from "react-icons/ci";

const TopHeader = () => {
    return (
        <div className='bg-black text-white'>
            <div className='py-1 w-11/12 mx-auto  flex justify-between items-center'>
            <h3 className='text-sm font-medium'>Welcome to Gadget & Cheap</h3>

            <div className='flex items-center gap-5'>
                <Link className='flex items-center gap-0.5' href='/'>
            <CiLocationOn size={18}></CiLocationOn>
                <h2 className='text-sm'>Order Tracking</h2>
            </Link>

            <Link className='flex items-center gap-0.5' href='tel:+8801753486337'>

            <CiPhone size={19}></CiPhone>
            +8801753486337
            </Link>
            </div>
        </div>
        </div>
    );
};

export default TopHeader;