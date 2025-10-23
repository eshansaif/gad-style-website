'use client';

import React, { useState } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

interface ProductGalleryProps {
  images: string[];
}

const ProductGallery: React.FC<ProductGalleryProps> = ({ images }) => {
  const [open, setOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = images?.length ? images.map((img) => ({ src: img })) : [];

  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {images?.length && images.map((image, index) => (
          <div
            key={index}
            className="cursor-pointer"
            onClick={() => {
              setCurrentIndex(index);
              setOpen(true);
            }}
          >
            <Image
              src={image || "/placeholder.svg"}
              alt={`desc-img-${index}`}
              width={500}
              height={500}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {open && (
        <Lightbox
          open={open}
          close={() => setOpen(false)}
          slides={slides}
          index={currentIndex}
        />
      )}
    </>
  );
};

export default ProductGallery;
