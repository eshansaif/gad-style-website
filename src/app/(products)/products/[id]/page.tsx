import serverFetchPromise from "@/lib/serverFetchPromise";
import React from "react";
import DetailsWrapper from "./DetailsWrapper";
type ProductDetailsPageProps = {
  params: {
    id: string;
  };
};
export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { id } = await params;
  const getProductPromise = serverFetchPromise(
    `public/product-details-user/${process.env.NEXT_PUBLIC_USER_ID}/${id}`
  );
  const getProductReviewsPromise = serverFetchPromise(
    `public/get-product-reviews/${id}`
  );

  return (
    <div>
      <DetailsWrapper
        productPromise={getProductPromise}
        productReviewsPromise={getProductReviewsPromise}
        productId={Number(id)}
      />
    </div>
  );
}
