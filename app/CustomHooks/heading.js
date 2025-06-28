import React from 'react';

const Heading = ({title}) => {
    return (
        <div className='mt-3 space-y-2 text-[#b20000]'>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-medium text-left">{title}</h2>
           
        </div>
    );
};

export default Heading;