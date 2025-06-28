import React from 'react';

const SubHeading = ({subheading}) => {
    return (
        <div className='my-3'>
            <h3 className="text-base text-black font-normal text-left">{subheading}</h3>
        </div>
    );
};

export default SubHeading;