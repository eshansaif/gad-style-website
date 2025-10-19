import serverFetchPromise from '@/lib/serverFetchPromise';
import React from 'react'
import DetailsWrapper from './DetailsWrapper';
import { getRelatedProduct } from '@/lib/api';
type ProductDetailsPageProps = {
  params: {
    id: string;
  };
};
export default async function ProductDetailsPage({params} : ProductDetailsPageProps) {
  const {id} = await params;
  const getProduct = serverFetchPromise(`public/products-detail/${id}`); 

  const getRelatedProducts =  getRelatedProduct(id);
  

  return (
    <div>
      <DetailsWrapper productPromise={getProduct} relatedProductPromise={getRelatedProducts}/>
    </div>
  )
}
