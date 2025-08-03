import InfiniteProducts from '@/components/InfiniteProducts';
import Timer from '@/components/Timer';
import React from 'react';

const Page = () => {
    return (
        <div>
           <div className='w-11/12 mx-auto'>
             <Timer></Timer>
           </div>
            <InfiniteProducts></InfiniteProducts>
        </div>
    );
};

export default Page;