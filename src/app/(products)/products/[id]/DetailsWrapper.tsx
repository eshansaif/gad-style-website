"use client";

import { useState, useEffect, useCallback, use } from "react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { useCartActions } from "@/hooks/useCartActions";
import {
  productData,
//   relatedProducts,
  reviewsData,
} from "@/lib/mock-data/product-details-data";
import { StickyCartBar } from "@/components/product/sticky-cart-bar";
import { ProductGallery } from "@/components/product/product-gallery";
import { CountdownTimer } from "@/components/product/countdown-timer";
import { ProductInfo } from "@/components/product/product-info";
import { BundleProducts } from "@/components/product/bundle-products";
import { ProductTabs } from "@/components/product/product-tabs";
import {
  RelatedProducts,
  YouMayLike,
} from "@/components/product/related-products";
import { BrandInfo } from "@/components/product/brand-info";
import ProductDes from "@/components/product/product-desc";
import { product } from "@/components/FlippingCard";

type specs = {
    product_id: number,
    name: string,
    description: string
}

export type ProductDetails = {
    id: number,
    name: string,
    brand_id: number,
    brand_name: string,
    brand_image: string,
    barcode: string,
    sku: string,
    retails_price: number,
    wholesale_price: number,
    discount: number,
    discount_type: string,
    image_paths: string,
    color_code: string | null,
    have_variant: number,
    description: string,
    short_description: string | null,
    current_stock: number,
    related_products: [],
    status: string,
    color: string | null [],
    images: string[],
    // items_values: [],
    // imeis: [],
    specifications: specs[],
    // product_variants: [],
    // items: [],
    // bundles: [],
    // quantity_discounts: [],
    category: string | null,
    sub_category: string | null,
    child_category: string | null
}

type ApiResponse = {
  data: ProductDetails;
};

type ProductProps = {
  productPromise : Promise<ApiResponse>
}


export default function DetailsWrapper({ productPromise } : ProductProps) {

  const product = use(productPromise);
  console.log(product)
  const [quantity, setQuantity] = useState(1);
  const [selectedBundles, setSelectedBundles] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState(new Set<string>());
  const [bundleQuantities, setBundleQuantities] = useState<{
    [key: string]: number;
  }>({});
  const [showStickyCart, setShowStickyCart] = useState(false);
  const [selectedColor, setSelectedColor] = useState(
    productData.variants.colors[0].id
  );
  const [selectedSize, setSelectedSize] = useState(
    productData.variants.sizes.find((s) => s.available)?.id || "m"
  );

//   console.log(relatedProducts);

  const {
    handleAddToCart,
    handleBuyNow,
    handleToggleWishlist,
    isInCart,
    isInWishlist,
    getCartItem,
  } = useCartActions();

  const inCart = isInCart(productData.id.toString());
  const inWishlist = isInWishlist(productData.id.toString());
  const cartItem = getCartItem(productData.id.toString());

  // Calculate bundle total
  const bundleTotal = selectedBundles.reduce((total, bundleId) => {
    const bundle = productData.bundles?.find((b) => b.id === bundleId);
    const qty = bundleQuantities[bundleId] || 1;
    return total + (bundle ? bundle.price * qty : 0);
  }, 0);

  const totalPrice = !product?.data?.discount_type
    ? product?.data?.retails_price * quantity + bundleTotal
    : product?.data?.discount_type === "fixed"
    ? (product?.data?.retails_price - product?.data?.discount) * quantity + bundleTotal
    : (product?.data?.retails_price - (product?.data?.retails_price * product?.data?.discount) / 100) * quantity + bundleTotal ;
  const originalTotalPrice =
    product?.data.retails_price * quantity +
    selectedBundles.reduce((total, bundleId) => {
      const bundle = productData.bundles?.find((b) => b.id === bundleId);
      const qty = bundleQuantities[bundleId] || 1;
      return total + (bundle ? bundle.original_price * qty : 0);
    }, 0);

  const totalSavings = originalTotalPrice - totalPrice;

  // Scroll detection for sticky cart
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setShowStickyCart(scrollPosition > 800);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBundleToggle = useCallback(
    (bundleId: string) => {
      setSelectedBundles((prev) => {
        if (prev.includes(bundleId)) {
          const newBundles = prev.filter((id) => id !== bundleId);
          const newQuantities = { ...bundleQuantities };
          delete newQuantities[bundleId];
          setBundleQuantities(newQuantities);
          return newBundles;
        } else {
          setBundleQuantities((prev) => ({ ...prev, [bundleId]: 1 }));
          return [...prev, bundleId];
        }
      });
    },
    [bundleQuantities]
  );

  const handleBundleQuantityChange = useCallback(
    (bundleId: string, newQuantity: number) => {
      if (newQuantity >= 1) {
        setBundleQuantities((prev) => ({ ...prev, [bundleId]: newQuantity }));
      }
    },
    []
  );

  const handleAddToCartWithBundles = useCallback(() => {
    handleAddToCart(productData, quantity);
    selectedBundles.forEach((bundleId) => {
      const bundle = productData.bundles?.find((b) => b.id === bundleId);
      if (bundle) {
        handleAddToCart(
          {
            ...bundle,
            id: bundle.id,
            retails_price: bundle.price,
            image_path: bundle.image,
          },
          bundleQuantities[bundleId] || 1
        );
      }
    });
  }, [
    handleAddToCart,
    productData,
    quantity,
    selectedBundles,
    bundleQuantities,
  ]);

  const handleBuyNowWithBundles = useCallback(() => {
    handleAddToCart(productData, quantity);
    selectedBundles.forEach((bundleId) => {
      const bundle = productData.bundles?.find((b) => b.id === bundleId);
      if (bundle) {
        handleAddToCart(
          {
            ...bundle,
            id: bundle.id,
            retails_price: bundle.price,
            image_path: bundle.image,
          },
          bundleQuantities[bundleId] || 1
        );
      }
    });
    window.location.href = "/checkout";
  }, [
    handleAddToCart,
    productData,
    quantity,
    selectedBundles,
    bundleQuantities,
  ]);

  const handleShare = useCallback(async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: productData.name,
          text: productData.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log("Error sharing:", error);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  }, []);

  const handleWishlistToggle = useCallback((productId: string) => {
    setWishlist((prev) => {
      const newWishlist = new Set(prev);
      if (newWishlist.has(productId)) {
        newWishlist.delete(productId);
      } else {
        newWishlist.add(productId);
      }
      return newWishlist;
    });
  }, []);

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Electronics", href: "/electronics" },
    {
      label: productData.category.name,
      href: `/category/${productData.category.slug}`,
    },
    { label: product?.data?.name },
  ];


  return (
    <>
      <div className="min-h-screen bg-gray-50">
        <StickyCartBar
          show={showStickyCart}
          product={product?.data}
          totalPrice={totalPrice}
          quantity={quantity}
          selectedBundles={selectedBundles}
          onBuyNow={
            selectedBundles.length > 0
              ? handleBuyNowWithBundles
              : () => handleBuyNow(productData, quantity)
          }
          inCart={inCart}
          onAddToCart={
            selectedBundles.length > 0
              ? handleAddToCartWithBundles
              : () => handleAddToCart(productData, quantity)
          }
        />

        <div className="mx-auto py-6 max-w-10/12">
          <div className="hidden md:block">
            <Breadcrumb items={breadcrumbItems} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-8">
            <ProductGallery
              images={product?.data?.images}
              productName={product?.data?.name}
              categoryName={product?.data?.name}
              //   brandName={productData.brand.name}
              //   discountPercentage={productData.pricing.discount_percentage}
              onShare={handleShare}
            />

            <div className="space-y-4">
              <CountdownTimer />

              <ProductInfo
                product={product?.data}
                quantity={quantity}
                selectedColor={selectedColor}
                selectedSize={selectedSize}
                inCart={inCart}
                inWishlist={inWishlist}
                cartItemQuantity={cartItem?.quantity}
                onQuantityChange={setQuantity}
                onColorChange={setSelectedColor}
                onSizeChange={setSelectedSize}
                onAddToCart={
                  selectedBundles.length > 0
                    ? handleAddToCartWithBundles
                    : () => handleAddToCart(productData, quantity)
                }
                onBuyNow={
                  selectedBundles.length > 0
                    ? handleBuyNowWithBundles
                    : () => handleBuyNow(productData, quantity)
                }
                onWishlistToggle={() => handleToggleWishlist(productData)}
                isInWishlist={inWishlist}
              />

              <ProductDes></ProductDes>
            </div>
          </div>

          <BundleProducts
            product={product?.data}
            bundles={product?.data.bundles}
            selectedBundles={selectedBundles}
            bundleQuantities={bundleQuantities}
            totalPrice={totalPrice}
            totalSavings={totalSavings}
            onBundleToggle={handleBundleToggle}
            onBundleQuantityChange={handleBundleQuantityChange}
          />

          <ProductTabs product={product?.data} reviewsData={reviewsData} />

          <RelatedProducts
            products={product?.data?.related_products}
            title="Related Products"
            onWishlistToggle={handleWishlistToggle}
            wishlist={wishlist}
          />

          {/* <YouMayLike
            products={relatedProducts}
            onWishlistToggle={handleWishlistToggle}
            wishlist={wishlist}
          /> */}

          {/* <BrandInfo brand={productData.brand} /> */}
        </div>
      </div>
    </>
  );
}
