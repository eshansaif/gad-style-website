"use client";

import { memo } from "react";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  CheckCircle,
  Star,
  Truck,
  Package,
  RotateCcw,
  AlertCircle,
  Zap,
  LucidePenLine,
  // Cpu,
} from "lucide-react";
import { ProductData, ReviewData } from "@/types/product-type";
import ProductGallery from "./ProductGallery";

interface ProductTabsProps {
  product: ProductData;
  reviewsData: ReviewData;
}

export const ProductTabs = memo(function ProductTabs({
  product,
  reviewsData,
}: ProductTabsProps) {

  return (
    <Tabs defaultValue="description" className="my-8">
      <TabsList className="w-full flex overflow-x-auto gap-2 bg-transparent no-scrollbar px-1 h-12">
        <TabsTrigger
          value="description"
          className="flex-shrink-0 text-nowrap text-center data-[state=active]:bg-[linear-gradient(330deg,rgba(17,0,255,1)_41%,rgba(38,217,253,1)_100%)] data-[state=active]:text-white data-[state=active]:shadow-md rounded-xs font-medium transition-all duration-400 cursor-pointer md:py-4 py-2 md:px-4 md:text-sm text-xs"
        >
          Description
        </TabsTrigger>
        <TabsTrigger
          value="specifications"
          className="flex-shrink-0 text-nowrap text-center data-[state=active]:bg-[linear-gradient(330deg,rgba(17,0,255,1)_41%,rgba(38,217,253,1)_100%)] data-[state=active]:text-white data-[state=active]:shadow-md rounded-xs font-medium transition-all duration-400 cursor-pointer md:py-4 py-2 md:px-4 md:text-sm text-xs"
        >
          Specifications
        </TabsTrigger>
        <TabsTrigger
          value="reviews"
          className="flex-shrink-0 text-nowrap text-center data-[state=active]:bg-[linear-gradient(330deg,rgba(17,0,255,1)_41%,rgba(38,217,253,1)_100%)] data-[state=active]:text-white data-[state=active]:shadow-md rounded-xs font-medium transition-all duration-400 cursor-pointer md:py-4 py-2 md:px-4 md:text-sm text-xs"
        >
          Reviews
        </TabsTrigger>
        <TabsTrigger
          value="shipping"
          className="flex-shrink-0 text-nowrap text-center data-[state=active]:bg-[linear-gradient(330deg,rgba(17,0,255,1)_41%,rgba(38,217,253,1)_100%)] data-[state=active]:text-white data-[state=active]:shadow-md rounded-xs font-medium transition-all duration-400 cursor-pointer md:py-4 py-2 md:px-4 md:text-sm text-xs"
        >
          Shipping
        </TabsTrigger>
      </TabsList>

      <TabsContent value="description" className="mt-6">
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">
              Product Description
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* <p className="text-gray-700 leading-relaxed">
              {product?.description?.desc}
            </p> */}
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: product?.description }}
            />

            {/* <div className="grid grid-cols-3" >
          {product.description.images.map((image, index) => (
                        
                            <Image
                            key={index}
                            src={image || "/placeholder.svg"}
                            alt={`desc-img`}
                            width={100}
                            height={100}
                            className="object-cover"
                          />
                          
                        ))}
                        </div> */}
            <ProductGallery images={product?.images} />

            {/* <Image alt="desc-img" fill src={product.description.img1}></Image> */}
            {/* <div
                  className="text-gray-600 mb-4"
                  dangerouslySetInnerHTML={{
                    __html: (product.description),
                  }}
                /> */}
            {/* <div>
              <h4 className="font-semibold mb-4 text-gray-900">
                Key Features & Benefits
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {product?.features?.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div> */}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="specifications" className="mt-6">
        <Card className="bg-white border border-gray-100">
          <CardHeader className="pb-6">
            <CardTitle className="text-xl font-medium text-gray-900">
              Technical Specifications
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-8">
            <div
              className="prose"
              dangerouslySetInnerHTML={{ __html: product?.description }}
            />
            {product?.specifications?.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <div className="flex items-center gap-2 mb-4">
                  {/* <div className="text-blue-600">{category.icon}</div> */}
                  <h4 className="font-semibold text-lg text-gray-900">
                    {category?.category}
                  </h4>
                </div>

                <div className="space-y-3">
                  {category?.items.map((spec, specIndex) => (
                    <div
                      key={specIndex}
                      className="flex items-center justify-between rounded-lg py-2 transition-colors duration-200"
                    >
                      <span className="text-sm font-medium text-gray-700">
                        {spec?.name}
                      </span>
                      <Badge
                        variant="outline"
                        className="bg-white border-cyan-200 text-cyan-700 font-normal"
                      >
                        {spec?.value}
                      </Badge>
                    </div>
                  ))}
                </div>

                {categoryIndex < product?.specifications?.length - 1 && (
                  <div className="border-b border-gray-100 mt-6"></div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="reviews" className="mt-6">
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="text-start text-2xl font-bold text-gray-900">
                Customer Reviews
              </CardTitle>
              <button className=" text-blue-800 flex items-center gap-2 text-sm font-semibold cursor-pointer">
                <LucidePenLine size={20}></LucidePenLine>
                Write a Review
              </button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col lg:flex-row gap-8 mb-8">
              <div className="lg:w-1/3">
                <div className="text-center">
                  <div className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2">
                    {reviewsData?.averageRating}
                  </div>
                  <div className="flex justify-center mb-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(reviewsData?.averageRating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-600">
                    {reviewsData.totalReviews} reviews
                  </p>
                </div>
                <div className="mt-6 space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <div key={rating} className="flex items-center gap-2">
                      <span className="text-sm w-2">{rating}</span>
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                          style={{
                            width: `${
                              (reviewsData.ratingBreakdown[rating] /
                                reviewsData.totalReviews) *
                              100
                            }%`,
                          }}
                        />
                      </div>
                      <span className="text-sm w-4">
                        {reviewsData.ratingBreakdown[rating]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:w-2/3">
                <div className="space-y-6">
                  {reviewsData.reviews.map((review) => (
                    <div
                      key={review.id}
                      className="border-b border-gray-200 pb-6"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold">
                            {review.name.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="flex">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < review.rating
                                      ? "fill-yellow-400 text-yellow-400"
                                      : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="font-semibold text-gray-900">
                              {review.name}
                            </span>
                            {review.verified && (
                              <Badge className="bg-green-100 text-green-800 text-xs border-0">
                                Verified Purchase
                              </Badge>
                            )}
                            <span className="text-gray-500 text-sm">
                              — {review.date}
                            </span>
                          </div>
                          <p className="text-gray-700 mb-4 leading-relaxed">
                            {review.comment}
                          </p>
                          {review.images && review.images.length > 0 && (
                            <div className="flex gap-2 mb-4">
                              {review.images.map((image, index) => (
                                <Image
                                  key={index}
                                  src={image || "/placeholder.svg"}
                                  alt={`Review image ${index + 1}`}
                                  width={80}
                                  height={80}
                                  className="rounded-lg object-cover border border-gray-200"
                                />
                              ))}
                            </div>
                          )}
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span>Was this helpful?</span>
                            <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                              👍 {review.helpful}
                            </button>
                            <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                              👎 {review.notHelpful}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex text-xs font-semibold items-center mb-4 justify-end mt-2">
                  <p className="text-gray-600">
                    Showing 1 - 2 of {reviewsData.totalReviews} reviews
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="shipping" className="mt-6">
        <Card className="bg-white border border-gray-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">
              Shipping & Returns
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold mb-3 text-gray-900">
                Shipping Options
              </h4>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-green-100">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                  <span>
                    <strong>Standard Shipping (5-7 business days):</strong> Free
                    on orders over $50
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-blue-100">
                    <Zap className="h-4 w-4 text-blue-600" />
                  </div>
                  <span>
                    <strong>Express Shipping (2-3 business days):</strong> $9.99
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-purple-100">
                    <Truck className="h-4 w-4 text-purple-600" />
                  </div>
                  <span>
                    <strong>Next Day Delivery:</strong> $19.99 (available in
                    select areas)
                  </span>
                </li>
              </ul>
            </div>
            <Separator />
            <div>
              <h4 className="font-semibold mb-3 text-gray-900">
                Return Policy
              </h4>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-green-100">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  </div>
                  <span>30-day return window from delivery date</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-blue-100">
                    <Package className="h-4 w-4 text-blue-600" />
                  </div>
                  <span>Items must be in original condition and packaging</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-green-100">
                    <RotateCcw className="h-4 w-4 text-green-600" />
                  </div>
                  <span>Free returns for defective items</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="p-1 rounded-full bg-yellow-100">
                    <AlertCircle className="h-4 w-4 text-yellow-600" />
                  </div>
                  <span>
                    Return shipping fee applies for change of mind returns
                  </span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
});
