"use client";
import { memo, useMemo } from "react";
import Image from "next/image";
import { Plus } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { ProductData } from "@/types/product-type";
import { Product } from "@/types";

interface BundleProductsProps {
  bundles: ProductData["bundles"];
  product: Product;
  selectedBundles: string[];
  bundleQuantities: { [key: string]: number };
  totalPrice: number;
  totalSavings: number;
  onBundleToggle: (bundleId: string) => void;
  onBundleQuantityChange: (bundleId: string, quantity: number) => void;
  activeDiscountQuantity: () => number | null;
  quantity: number;
  onAddSelectedToCart: () => void;
}

export const BundleProducts = memo(function BundleProducts({
  product,
  selectedBundles,
  bundleQuantities,
  totalPrice,
  totalSavings,
  onBundleToggle,
  activeDiscountQuantity,
  quantity,
  onBundleQuantityChange,
  onAddSelectedToCart,
}: BundleProductsProps) {
  const disQty = useMemo(() => {
    return product.quantity_discounts.find(
      (item) => item.id === activeDiscountQuantity()
    )?.per_unit_price;
  }, [quantity]);

  if (!product.bundles || product.bundles.length === 0) return null;

  const selectedCount = selectedBundles.length + 1; // Always include the main product
  const displayBundles = product.bundles[0].items.slice(0, 3);

  const ProductCard = ({
    name,
    price,
    originalPrice,
    image,
    isSelected,
    onToggle,
    isCurrentProduct = false,
    disabled = false,
  }: {
    name: string;
    price: number;
    originalPrice?: number;
    image?: string;
    isSelected: boolean;
    onToggle: () => void;
    isCurrentProduct?: boolean;
    disabled?: boolean;
  }) => {
    return (
      <div
        className={`flex flex-col items-start bg-gray-50 rounded-lg p-2 sm:p-3 w-full min-w-[130px] max-w-[140px] sm:max-w-[170px] h-52 sm:h-64 relative border border-gray-300 transition-all duration-200 ${
          isSelected
            ? "opacity-100 ring-2 ring-blue-200"
            : "opacity-60 hover:opacity-80"
        }`}
      >
        {/* Current Product Badge */}
        {isCurrentProduct && (
          <div className="absolute -top-1 -left-1 sm:-top-0 sm:-left-2 bg-blue-500 text-white text-xs font-semibold px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full z-50">
            Current
          </div>
        )}

        {/* Discount Badge */}
        {/* {originalPrice && originalPrice > price && (
        <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 bg-red-500 text-white text-xs font-semibold px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full z-50">
          -{Math.round(price)}%
        </div>
      )} */}

        {/* Product Image */}
        <div className="relative mb-2 sm:mb-3 w-full flex justify-center items-center h-20 sm:h-32">
          <Image
            src={image || "/placeholder.svg?height=120&width=120"}
            alt={name}
            width={150}
            height={150}
            className="rounded-lg object-cover max-w-full max-h-full"
          />
        </div>

        {/* Product Info */}
        <div className="flex-1 w-full">
          <h4 className="font-medium text-start text-xs sm:text-sm mb-1 sm:mb-2 line-clamp-1 leading-tight">
            {name}
          </h4>
          <div className="text-start mb-2 sm:mb-3">
            {originalPrice && originalPrice > price && (
              <p className="text-xs text-gray-500 line-through mb-0.5 sm:mb-1">
                {formatPrice(originalPrice)}
              </p>
            )}
            <p className="font-semibold text-gray-900 text-xs sm:text-sm">
              {formatPrice(price)}
            </p>
          </div>
        </div>

        {/* Checkbox */}
        <div className="flex items-center gap-1 sm:gap-2 mt-auto w-full">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggle}
            disabled={disabled}
            className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 disabled:opacity-100"
          />
          <span className="text-xs text-gray-600 truncate">
            {isCurrentProduct ? "This product" : "Add to bundle"}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4 lg:p-6">
      <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-gray-900">
        Bought Together
      </h3>

      <div className="flex flex-col xl:flex-row gap-4 sm:gap-6 xl:gap-8">
        {/* Products Display */}
        <div className="w-full xl:flex-1">
          {/* Mobile/Tablet Layout - Vertical Stack */}
          <div className="block xl:hidden space-y-4">
            {/* Main Product */}
            <div className="flex justify-center">
              <ProductCard
                name={product.name}
                price={
                  product?.quantity_discounts?.length && disQty
                    ? disQty
                    : product?.discount
                    ? product?.discount_type === "fixed"
                      ? product.retails_price - product?.discount
                      : product?.retails_price -
                        (product?.retails_price * product?.discount) / 100
                    : product?.retails_price
                }
                originalPrice={product?.retails_price}
                image={product.image_paths?.[0]}
                isSelected={true}
                onToggle={() => {}}
                isCurrentProduct={true}
                disabled={true}
              />
            </div>

            {/* Bundle Products */}
            {displayBundles.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-center">
                  <Plus className="h-4 w-4 text-gray-400" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-3 justify-items-center">
                  {displayBundles.map((bundle, idx) =>
                    bundle?.product_item || bundle?.product ? (
                      <ProductCard
                        key={idx}
                        name={
                          bundle?.product_item?.product?.name ||
                          bundle?.product?.name
                        }
                        price={
                          bundle.product_item
                            ? bundle?.discount_type === "percentage"
                              ? parseInt(bundle.product_item.sell_price) -
                                (parseInt(bundle.product_item.sell_price) *
                                  parseInt(bundle.discount_value)) /
                                  100
                              : parseInt(bundle.product_item.sell_price) -
                                parseInt(bundle.discount_value)
                            : bundle.product
                            ? bundle?.discount_type === "percentage"
                              ? bundle.product.retails_price -
                                (bundle.product.retails_price *
                                  parseInt(bundle.discount_value)) /
                                  100
                              : bundle.product.retails_price -
                                parseInt(bundle.discount_value)
                            : 0
                        }
                        originalPrice={
                          bundle.product_item?.sell_price ||
                          bundle?.product?.retails_price
                        }
                        image={
                          bundle?.product?.image_paths?.[0] ||
                          bundle.product_item.images?.[0]
                        }
                        isSelected={selectedBundles.includes(bundle.id)}
                        onToggle={() => onBundleToggle(bundle.id)}
                      />
                    ) : (
                      ""
                    )
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Desktop Layout - Horizontal Row */}
          <div className="hidden xl:block">
            <div className="flex items-center justify-center gap-3 2xl:gap-4 overflow-x-auto pb-2">
              {/* Main Product */}
              <div className="flex-shrink-0">
                <ProductCard
                  name={product.name}
                  price={
                    product.quantity_discounts.length && disQty
                      ? disQty
                      : product.retails_price
                  }
                  image={product.image_paths[0]}
                  isSelected={true}
                  onToggle={() => {}}
                  isCurrentProduct={true}
                  disabled={true}
                />
              </div>

              {/* Plus Icon */}
              {displayBundles.length > 0 && (
                <div className="flex items-center justify-center flex-shrink-0">
                  <Plus className="h-5 w-5 text-gray-400" />
                </div>
              )}

              {/* Bundle Products */}
              {displayBundles.map((bundle, index) => (
                <div key={bundle.id} className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    <ProductCard
                      name={
                        bundle?.product_item?.product?.name ||
                        bundle?.product?.name
                      }
                      price={
                        bundle.product_item
                          ? bundle?.discount_type === "percentage"
                            ? parseInt(bundle.product_item.sell_price) -
                              (parseInt(bundle.product_item.sell_price) *
                                parseInt(bundle.discount_value)) /
                                100
                            : parseInt(bundle.product_item.sell_price) -
                              parseInt(bundle.discount_value)
                          : bundle.product
                          ? bundle?.discount_type === "percentage"
                            ? bundle.product.retails_price -
                              (bundle.product.retails_price *
                                parseInt(bundle.discount_value)) /
                                100
                            : bundle.product.retails_price -
                              parseInt(bundle.discount_value)
                          : 0
                      }
                      originalPrice={
                        bundle.product_item?.sell_price ||
                        bundle?.product?.retails_price
                      }
                      image={
                        bundle?.product?.image_paths?.[0] ||
                        bundle?.product_item?.images?.[0]
                      }
                      isSelected={selectedBundles.includes(bundle.id)}
                      onToggle={() => onBundleToggle(bundle.id)}
                    />
                  </div>
                  {/* Plus Icon between products */}
                  {index < displayBundles.length - 1 && (
                    <div className="flex items-center justify-center flex-shrink-0">
                      <Plus className="h-5 w-5 text-gray-400" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Panel */}
        <div className="w-full xl:w-72 2xl:w-80 bg-gray-50 rounded-lg p-3 sm:p-4 lg:p-6 relative">
          <div className="space-y-3 sm:space-y-4">
            <div className="space-y-3 sm:space-y-4">
              <h4 className="font-semibold text-gray-900 mb-2 sm:mb-3 text-sm sm:text-base">
                Selected Items:
              </h4>

              {/* Scrollable product list */}
              <div className="max-h-40 overflow-y-auto space-y-2.5 pr-1">
                {/* Main Product */}
                <div className="flex justify-between items-center text-xs sm:text-sm gap-2">
                  <span className="line-clamp-1 text-ellipsis flex-1 pr-2">
                    {product.name}
                  </span>
                  <span className="font-semibold whitespace-nowrap">
                    {product.quantity_discounts.length && disQty
                      ? disQty
                      : product.discount_type
                      ? product?.discount_type === "fixed"
                        ? formatPrice(product.retails_price - product.discount)
                        : formatPrice(
                            product.retails_price -
                              (product.retails_price * product.discount) / 100
                          )
                      : formatPrice(product.retails_price)}
                  </span>
                </div>

                {/* Bundle Products */}
                {product?.bundles?.[0]?.items
                  .filter((bundle) => selectedBundles.includes(bundle.id))
                  .map((bundle) => (
                    <div
                      key={bundle.id}
                      className="flex justify-between items-center text-xs sm:text-sm gap-2"
                    >
                      <span className="flex-1 pr-2 line-clamp-1 text-ellipsis">
                        {bundle?.product?.name ||
                          bundle?.product_item?.product?.name}
                      </span>
                      <span className="font-semibold whitespace-nowrap">
                        {formatPrice(
                          bundle.product_item
                            ? bundle?.discount_type === "percentage"
                              ? parseInt(bundle.product_item.sell_price) -
                                (parseInt(bundle.product_item.sell_price) *
                                  parseInt(bundle.discount_value)) /
                                  100
                              : parseInt(bundle.product_item.sell_price) -
                                parseInt(bundle.discount_value)
                            : bundle.product
                            ? bundle?.discount_type === "percentage"
                              ? bundle.product.retails_price -
                                (bundle.product.retails_price *
                                  parseInt(bundle.discount_value)) /
                                  100
                              : bundle.product.retails_price -
                                parseInt(bundle.discount_value)
                            : 0
                        )}
                      </span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Savings Display */}
            {totalSavings > 0 && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-2 sm:p-3">
                <div className="flex justify-between items-center text-xs sm:text-sm">
                  <span className="text-green-700 font-medium">You Save:</span>
                  <span className="text-green-700 font-bold">
                    {formatPrice(totalSavings)}
                  </span>
                </div>
              </div>
            )}

            {/* Total */}
            <div className="border-t  md:absolute bottom-3 flex justify-between flex-col md:w-10/12 pt-3 md:pt-0">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-sm sm:text-base">
                  Total:
                </span>
                <span className="text-lg sm:text-xl font-bold text-gray-900">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <button
                onClick={onAddSelectedToCart}
                className="w-full bg-[linear-gradient(327deg,rgba(18,3,244,1)_0%,rgba(0,93,242,1)_75%,rgba(38,217,253,1)_100%)] text-white font-semibold py-2 text-xs sm:text-sm rounded-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg active:scale-[0.98]"
                disabled={selectedCount === 0}
              >
                Add selected to cart ({selectedCount})
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
