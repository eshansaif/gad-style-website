'use client';

import { noImage } from '@/app/(products)/products/[id]/layout';
import InnerImageZoom from 'react-inner-image-zoom';
import 'react-inner-image-zoom/lib/styles.min.css'
const ProductImageZoom = ({ src, productName, categoryName, brandName }) => {
  return (
    <InnerImageZoom
      src={src || noImage}
      zoomSrc={src} // You can also use a higher resolution image here if available
      alt={`${productName} - Premium ${categoryName} by ${brandName}`}
      zoomType="hover"
      zoomPreload={true}
      zoomScale={1}
      hasSpacer={false}
      className="w-full h-full object-cover rounded-xl"
    />
  );
};

export default ProductImageZoom;
