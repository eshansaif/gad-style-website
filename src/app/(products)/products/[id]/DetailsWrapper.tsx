"use client";

import { useState, useEffect, useCallback, use, useMemo } from "react";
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
import { RelatedProducts } from "@/components/product/related-products";
import { BrandInfo } from "@/components/product/brand-info";
import ProductDes from "@/components/product/product-desc";
import { ProductAttributes } from "@/components/product/product-attributes";
import { toast } from "sonner";

type specs = {
  product_id: number;
  name: string;
  description: string;
};

type attrvals = {
  [key: string]: number;
};

type variants = {
  id: number;
  sku: string;
  barcode: string | number;
  sell_price: string;
  purchase_price: string;
  quantity: 6;
  images: string[];
  discount: string;
  description: string;
  status: string;
  attributes: attrvals;
};

export type qtyDiscounts = {
  id: number;
  product_id: number;
  min_quantity: number;
  discount_type: string;
  discount_value: string;
  created_at: string;
  updated_at: string;
  per_unit_price: number;
};

export type ProductDetails = {
  id: number;
  name: string;
  brand_id: number;
  brand_name: string;
  brand_image: string;
  barcode: string;
  sku: string;
  retails_price: number;
  wholesale_price: number;
  discount: number;
  discount_type: string;
  image_paths: string;
  color_code: string | null;
  have_variant: number;
  description: string;
  short_description: string | null;
  current_stock: number;
  related_products: [];
  status: string;
  color: string | null[];
  images: string[];
  attributes: ProductAttributes;
  items_values: variants[];
  // imeis: [],
  specifications: specs[];
  // product_variants: [],
  // items: [],
  // bundles: [],
  quantity_discounts?: qtyDiscounts[];
  category: string | null;
  sub_category: string | null;
  child_category: string | null;
};

type ApiResponse = {
  data: ProductDetails;
};

type ProductProps = {
  productPromise: Promise<ApiResponse>;
  productReviewsPromise: Promise<ApiResponse>;
};

export default function DetailsWrapper({
  productPromise,
  productReviewsPromise,
  productId,
}: ProductProps) {
  const product = use(productPromise);
  const reviewsData = use(productReviewsPromise);
  // console.log({ reviewsData });
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedAttributes, setSelectedAttributes] = useState<
    Record<string, number>
  >(() => {
    const obj: Record<string, number> = {};
    if (product.data.attributes && product.data.items_values.length > 0) {
      const firstVariant = product.data.items_values[0];
      // Populate initial selections based on first variant
      for (const [attrKey, attrVal] of Object.entries(
        firstVariant.attributes
      )) {
        obj[attrKey] = attrVal;
      }
    }
    return obj;
  });

  // Track the currently selected variant
  const [selectedVariant, setSelectedVariant] = useState(
    product.data.items_values[0]
  );

  const findMatchingVariant = useCallback(
    (updatedAttributes: Record<string, number>) => {
      const variant = product.data.items_values.find((item) =>
        Object.entries(updatedAttributes).every(
          ([key, val]) => item.attributes[key] === val
        )
      );
      return variant || null;
    },
    [product.data.items_values]
  );

  const [selectedBundles, setSelectedBundles] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState(new Set<string>());
  const [bundleQuantities, setBundleQuantities] = useState<{
    [key: string]: number;
  }>({});
  const [showStickyCart, setShowStickyCart] = useState(false);

  const [selectedSize, setSelectedSize] = useState(
    productData.variants.sizes.find((s) => s.available)?.id || "m"
  );

  const {
    handleAddToCart,
    handleBuyNow,
    handleToggleWishlist,
    isInCart,
    isInWishlist,
    getCartItem,
  } = useCartActions();

  const currentVariantId = selectedVariant?.id?.toString() || null;
  const inCart = isInCart(product.data.id.toString(), currentVariantId);
  const inWishlist = isInWishlist(product.data.id.toString());
  const cartItem = getCartItem(product.data.id.toString());

  const handleAddSelectedFromBundleSection = useCallback(() => {
    // 1️⃣ main product: add only if not already in cart
    if (!inCart) {
      const mainPayload =
        product.data.attributes && Object.keys(product.data.attributes).length
          ? {
              ...product.data,
              product_item_id: selectedVariant?.id, // variant-aware
            }
          : product.data;

      handleAddToCart(mainPayload, quantity);
    }

    // 2️⃣ add each selected bundle item
    selectedBundles.forEach((bundleId) => {
      const bundleItem = product.data?.bundles?.[0]?.items.find(
        (b) => b.id === bundleId
      );
      if (!bundleItem) return;

      handleAddToCart(bundleItem, bundleQuantities[bundleId] || 1);
    });
  }, [
    inCart,
    handleAddToCart,
    product.data,
    selectedVariant,
    quantity,
    selectedBundles,
    bundleQuantities,
  ]);

  // Calculate bundle total
  const bundleTotal = useMemo(() => {
    return selectedBundles.reduce((total, bundleId) => {
      const bundle = product?.data?.bundles?.[0]?.items?.find(
        (b) => b.id === bundleId
      );
      const qty = bundleQuantities[bundleId] || 1;
      console.log(qty);
      return (
        total +
        (bundle
          ? bundle.product_item
            ? bundle.discount_type === "percentage"
              ? (parseInt(bundle.product_item.sell_price) -
                  (parseInt(bundle.product_item.sell_price) *
                    parseInt(bundle.discount_value)) /
                    100) *
                qty
              : (parseInt(bundle.product_item.sell_price) -
                  parseInt(bundle.discount_value)) *
                qty
            : bundle.discount_type === "percentage"
            ? (bundle.product.retails_price -
                (bundle.product.retails_price *
                  parseInt(bundle.discount_value)) /
                  100) *
              qty
            : (bundle.product.retails_price - parseInt(bundle.discount_value)) *
              qty
          : 0)
      );
    }, 0);
  }, [selectedBundles, bundleQuantities]);

  const totalPrice = useMemo(() => {
    if (product?.data.quantity_discounts?.length) {
      const bestPrice =
        product.data.quantity_discounts.reduce((best, curr) => {
          if (quantity >= curr.min_quantity) {
            return curr.per_unit_price;
          }
          return best;
        }, 0) || product.data.retails_price;

      return bestPrice * quantity + bundleTotal;
    }

    if (!product?.data?.discount_type) {
      return product?.data?.retails_price * quantity + bundleTotal;
    }

    if (product?.data?.discount_type === "amount") {
      return (
        (product.data.retails_price - product.data.discount) * quantity +
        bundleTotal
      );
    }

    return (
      (product.data.retails_price -
        (product.data.retails_price * product.data.discount) / 100) *
        quantity +
      bundleTotal
    );
  }, [product, quantity, bundleTotal]);

  const originalTotalPrice = useMemo(() => {
    return (
      product?.data.retails_price * quantity +
      selectedBundles.reduce((total, bundleId) => {
        const bundle = productData.bundles?.find((b) => b.id === bundleId);
        const qty = bundleQuantities[bundleId] || 1;
        return total + (bundle ? bundle.original_price * qty : 0);
      }, 0)
    );
  }, [quantity, selectedBundles]);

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
    handleAddToCart(product.data, quantity);
    selectedBundles.forEach((bundleId) => {
      const bundle = product.data?.bundles?.[0]?.items.find(
        (b) => b.id === bundleId
      );
      if (bundle) {
        handleAddToCart(bundle, bundleQuantities[bundleId] || 1);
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

  const handleAttributeChange = useCallback(
    (key: string, id: number) => {
      const updated = { ...selectedAttributes, [key]: id };
      const variant = findMatchingVariant(updated);

      if (variant) {
        setSelectedAttributes(updated);
        setSelectedVariant(variant);
        // update image index (if image exists)
        if (variant.images?.length) {
          const primaryImage = variant.images[0];
          const i = product.data.images.findIndex(
            (img) => img === primaryImage
          );
          setSelectedImage(i >= 0 ? i : 0);
        }
      } else {
        toast.error("This combination is not available");
      }
    },
    [selectedAttributes, findMatchingVariant, product.data.images]
  );

  const activeDiscountQuantity = useCallback(() => {
    if (!product.data.quantity_discounts?.length) return null;
    if (quantity > product.data.current_stock) return null;
    const matched = product.data.quantity_discounts.reduce((best, curr) => {
      if (quantity >= curr.min_quantity) {
        return curr.id;
      }
      return best;
    }, null);

    return matched;
  }, [quantity]);

  console.log(product);

  return (
    <>
      <div className="min-h-screen container bg-gray-50">
        <StickyCartBar
          show={showStickyCart}
          product={product?.data}
          totalPrice={totalPrice}
          quantity={quantity}
          selectedBundles={selectedBundles}
          onBuyNow={
            selectedBundles.length > 0
              ? handleBuyNowWithBundles
              : () =>
                  handleBuyNow(
                    product?.data?.attributes &&
                      Object.entries(product.data.attributes).length
                      ? {
                          ...product?.data,
                          product_item_id: product.data.items_values.find(
                            (item) =>
                              Object.entries(selectedAttributes).every(
                                ([key, val]) => item.attributes[key] === val
                              )
                          )?.id,
                        }
                      : product?.data.quantity_discounts?.length
                      ? {
                          ...product.data,
                          discounted_id: activeDiscountQuantity(),
                        }
                      : product.data,
                    quantity
                  )
          }
          inCart={inCart}
          onAddToCart={
            selectedBundles.length > 0
              ? handleAddToCartWithBundles
              : () =>
                  handleAddToCart(
                    product?.data?.attributes &&
                      Object.entries(product.data.attributes).length
                      ? product.data.quantity_discounts?.length
                        ? {
                            ...product?.data,
                            product_item_id: product.data.items_values.find(
                              (item) =>
                                Object.entries(selectedAttributes).every(
                                  ([key, val]) => item.attributes[key] === val
                                )
                            )?.id,
                          }
                        : {
                            ...product?.data,
                            product_item_id: product.data.items_values.find(
                              (item) =>
                                Object.entries(selectedAttributes).every(
                                  ([key, val]) => item.attributes[key] === val
                                )
                            )?.id,
                          }
                      : product?.data.quantity_discounts?.length
                      ? {
                          ...product.data,
                          discounted_id: activeDiscountQuantity(),
                        }
                      : product.data,
                    quantity
                  )
          }
        />

        <div className="py-6">
          <div className="hidden md:block">
            <Breadcrumb items={breadcrumbItems} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-8">
            <ProductGallery
              images={product?.data?.images}
              productName={product?.data?.name}
              categoryName={product?.data?.name}
              selectedImage={selectedImage}
              setSelectedImage={setSelectedImage}
              brandName={product.data.brand_name}
              discountPercentage={
                product.data.discount_type === "percentage"
                  ? product.data.discount
                  : null
              }
              onShare={handleShare}
            />

            <div className="space-y-4">
              <CountdownTimer product={product} />

              <ProductInfo
                reviewsData={reviewsData}
                activeDiscountQuantity={activeDiscountQuantity}
                product={product?.data}
                data={product}
                quantity={quantity}
                selectedSize={selectedSize}
                inCart={inCart}
                inWishlist={inWishlist}
                cartItemQuantity={cartItem?.quantity}
                onQuantityChange={setQuantity}
                onSizeChange={setSelectedSize}
                selectedAttributes={selectedAttributes}
                selectedVariant={selectedVariant}
                onAttributeChange={handleAttributeChange}
                onAddToCart={
                  selectedBundles.length > 0
                    ? handleAddToCartWithBundles
                    : () =>
                        handleAddToCart(
                          product?.data?.attributes &&
                            Object.entries(product.data.attributes).length
                            ? {
                                ...product?.data,
                                product_item_id: product.data.items_values.find(
                                  (item) =>
                                    Object.entries(selectedAttributes).every(
                                      ([key, val]) =>
                                        item.attributes[key] === val
                                    )
                                )?.id,
                              }
                            : product?.data.quantity_discounts?.length
                            ? {
                                ...product.data,
                                discounted_id: activeDiscountQuantity(),
                              }
                            : product.data,
                          quantity
                        )
                }
                onBuyNow={
                  selectedBundles.length > 0
                    ? handleBuyNowWithBundles
                    : () =>
                        handleBuyNow(
                          product?.data?.attributes &&
                            Object.entries(product.data.attributes).length
                            ? {
                                ...product?.data,
                                product_item_id: product.data.items_values.find(
                                  (item) =>
                                    Object.entries(selectedAttributes).every(
                                      ([key, val]) =>
                                        item.attributes[key] === val
                                    )
                                )?.id,
                              }
                            : product?.data.quantity_discounts?.length
                            ? {
                                ...product.data,
                                discounted_id: activeDiscountQuantity(),
                              }
                            : product.data,
                          quantity
                        )
                }
                onWishlistToggle={() => handleToggleWishlist(product?.data)}
                isInWishlist={inWishlist}
              />

              <ProductDes></ProductDes>
            </div>
          </div>

          <BundleProducts
            product={product?.data}
            selectedBundles={selectedBundles}
            bundleQuantities={bundleQuantities}
            totalPrice={totalPrice}
            totalSavings={totalSavings}
            onBundleToggle={handleBundleToggle}
            onBundleQuantityChange={handleBundleQuantityChange}
            activeDiscountQuantity={activeDiscountQuantity}
            quantity={quantity}
            onAddSelectedToCart={handleAddSelectedFromBundleSection}
          />

          <ProductTabs
            product={product?.data}
            reviewsData={reviewsData}
            productId={productId}
          />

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
