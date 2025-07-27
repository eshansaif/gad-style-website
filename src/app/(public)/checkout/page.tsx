"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import { loadCartFromStorage, clearCart } from "@/store/slices/cartSlice";
import { formatPrice } from "@/lib/utils";
import { ArrowLeft, CreditCard, Truck, MapPin, Apple } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const cartItems = useAppSelector((state) => state.cart.items);
  const cartTotal = useAppSelector((state) => state.cart.total);
  const cartItemCount = useAppSelector((state) => state.cart.itemCount);

  const [mounted, setMounted] = useState(false);
  const [currentStep, setCurrentStep] = useState("information");
  const [shippingMethod, setShippingMethod] = useState("flat-rate");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  // Form data
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    country: "Bangladesh",
    address: "",
    phone: "",
    email: "",
    orderNotes: "",
  });

  // Shipping options
  const shippingOptions = [
    { id: "flat-rate", name: "Flat rate", price: 1900, description: "$19.00" },
    {
      id: "local-pickup",
      name: "Local pickup",
      price: 1500,
      description: "$15.00",
    },
  ];

  // Payment options
  const paymentOptions = [
    {
      id: "check",
      name: "Check payments",
      description:
        "Please send a check to Store Name, Store Street, Store Town, Store State / County, Store Postcode.",
    },
    {
      id: "bank-transfer",
      name: "Direct bank transfer",
      description:
        "Make your payment directly into our bank account. Please use your Order ID as the payment reference.",
    },
    {
      id: "cod",
      name: "Cash on delivery",
      description: "Pay with cash upon delivery.",
    },
    {
      id: "paypal",
      name: "PayPal",
      description:
        "Pay via PayPal; you can pay with your credit card if you don't have a PayPal account.",
      logo: "/placeholder.svg?height=20&width=60",
    },
  ];

  // Mock coupon data
  const availableCoupons = [
    {
      code: "GIFT",
      discount: 1000,
      description: "$10.00 Discount",
      expiry: "Never expire",
    },
    {
      code: "NS30",
      discount: 0.3,
      description: "30% Discount",
      expiry: "Valid until 03/31/2030",
      isPercentage: true,
    },
  ];

  const selectedShipping = shippingOptions.find(
    (option) => option.id === shippingMethod
  );
  const shippingCost = selectedShipping?.price || 0;

  const calculateDiscount = () => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.isPercentage) {
      return Math.round(cartTotal * appliedCoupon.discount);
    }
    return appliedCoupon.discount;
  };

  const discount = calculateDiscount();
  const finalTotal = cartTotal + shippingCost - discount;

  useEffect(() => {
    setMounted(true);
    dispatch(loadCartFromStorage());
  }, [dispatch]);

  useEffect(() => {
    if (mounted && cartItems.length === 0) {
      router.push("/cart");
    }
  }, [mounted, cartItems.length, router]);

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplyCoupon = () => {
    const coupon = availableCoupons.find(
      (c) => c.code.toLowerCase() === couponCode.toLowerCase()
    );
    if (coupon) {
      setAppliedCoupon(coupon);
      setCouponCode("");
      toast.success(`Coupon ${coupon.code} applied successfully!`);
    } else {
      toast.error("Invalid coupon code");
    }
  };

  const handleContinueToShipping = () => {
    // Validate required fields
    if (!formData.firstName || !formData.address || !formData.phone) {
      toast.error("Please fill in all required fields");
      return;
    }
    setCurrentStep("shipping");
  };

  const handleContinueToPayment = () => {
    setCurrentStep("payment");
  };

  const handlePlaceOrder = async () => {
    try {
      // Simulate order processing
      toast.success("Order placed successfully!");

      // Clear cart
      dispatch(clearCart());

      // Redirect to success page
      setTimeout(() => {
        router.push("/order-success");
      }, 1500);
    } catch (error) {
      toast.error("Failed to place order. Please try again.");
    }
  };

  if (!mounted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 h-96 bg-gray-200 rounded"></div>
            <div className="h-96 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return null; // Will redirect to cart
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-8">
        <div className="flex items-center space-x-8">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center font-bold text-sm">
              01
            </div>
            <div className="ml-3">
              <div className="font-bold text-gray-400">SHOPPING CART</div>
              <div className="text-sm text-gray-400">
                Manage Your Items List
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-8 h-8 bg-black text-white rounded-full flex items-center justify-center font-bold text-sm">
              02
            </div>
            <div className="ml-3">
              <div className="font-bold text-black">CHECKOUT DETAILS</div>
              <div className="text-sm text-gray-500">
                Checkout Your Items List
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-8 h-8 bg-gray-300 text-gray-500 rounded-full flex items-center justify-center font-bold text-sm">
              03
            </div>
            <div className="ml-3">
              <div className="font-bold text-gray-400">ORDER COMPLETE</div>
              <div className="text-sm text-gray-400">
                Review And Submit Your Order
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2 space-y-8">
          {currentStep === "information" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Shipping address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First name *</Label>
                    <Input
                      id="firstName"
                      placeholder="Name"
                      value={formData.firstName}
                      onChange={(e) =>
                        handleInputChange("firstName", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last name</Label>
                    <Input
                      id="lastName"
                      placeholder="Last Name"
                      value={formData.lastName}
                      onChange={(e) =>
                        handleInputChange("lastName", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="country">Country / Region *</Label>
                  <select
                    id="country"
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.country}
                    onChange={(e) =>
                      handleInputChange("country", e.target.value)
                    }
                  >
                    <option value="Bangladesh">Bangladesh</option>
                    <option value="India">India</option>
                    <option value="Pakistan">Pakistan</option>
                    <option value="USA">United States</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={(e) =>
                      handleInputChange("address", e.target.value)
                    }
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    placeholder="01700000000"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email address (optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === "shipping" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5" />
                  Shipping Methods
                </CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={shippingMethod}
                  onValueChange={setShippingMethod}
                >
                  {shippingOptions.map((option) => (
                    <div
                      key={option.id}
                      className="flex items-center space-x-2 p-3 border rounded-lg"
                    >
                      <RadioGroupItem value={option.id} id={option.id} />
                      <Label
                        htmlFor={option.id}
                        className="flex-1 cursor-pointer"
                      >
                        <div className="flex justify-between items-center">
                          <span>{option.name}</span>
                          <span className="font-semibold">
                            {option.description}
                          </span>
                        </div>
                      </Label>
                    </div>
                  ))}
                </RadioGroup>

                {/* Guaranteed Safe Checkout */}
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center mb-3">
                    <h4 className="font-semibold">Guaranteed Safe Checkout</h4>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-8 h-6 bg-blue-600 rounded flex items-center justify-center">
                      <span className="text-white text-xs font-bold">VISA</span>
                    </div>
                    <div className="w-8 h-6 bg-blue-500 rounded flex items-center justify-center">
                      <span className="text-white text-xs">P</span>
                    </div>
                    <div className="w-8 h-6 bg-red-500 rounded"></div>
                    <div className="w-8 h-6 bg-orange-500 rounded flex items-center justify-center">
                      <span className="text-white text-xs">a</span>
                    </div>
                    <Apple className="w-6 h-6" />
                    <div className="w-8 h-6 bg-blue-700 rounded flex items-center justify-center">
                      <span className="text-white text-xs">bp</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {currentStep === "payment" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Methods
                </CardTitle>
                <p className="text-sm text-gray-600">
                  All transactions are secure and encrypted.
                </p>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={paymentMethod}
                  onValueChange={setPaymentMethod}
                >
                  {paymentOptions.map((option) => (
                    <div key={option.id} className="border rounded-lg">
                      <div className="flex items-center space-x-2 p-4">
                        <RadioGroupItem value={option.id} id={option.id} />
                        <Label
                          htmlFor={option.id}
                          className="flex-1 cursor-pointer flex items-center justify-between"
                        >
                          <span>{option.name}</span>
                          {option.logo && (
                            <Image
                              src={option.logo || "/placeholder.svg"}
                              alt={option.name}
                              width={60}
                              height={20}
                            />
                          )}
                        </Label>
                      </div>
                      {paymentMethod === option.id && (
                        <div className="px-4 pb-4 text-sm text-gray-600 border-t bg-gray-50">
                          <p className="pt-3">{option.description}</p>
                          {option.id === "paypal" && (
                            <p className="mt-2">
                              Pay via PayPal; you can pay with your credit card
                              if you don't have a PayPal account.
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          )}

          {/* Order Notes */}
          <Card>
            <CardHeader>
              <CardTitle>Order notes (optional)</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Notes about your order, e.g. special notes for delivery."
                value={formData.orderNotes}
                onChange={(e) =>
                  handleInputChange("orderNotes", e.target.value)
                }
                rows={4}
              />
            </CardContent>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            {currentStep === "information" ? (
              <Link href="/cart">
                <Button
                  variant="outline"
                  className="flex items-center gap-2 bg-transparent"
                >
                  <ArrowLeft className="h-4 w-4" />
                  RETURN TO CART
                </Button>
              </Link>
            ) : (
              <Button
                variant="outline"
                onClick={() => {
                  if (currentStep === "shipping") setCurrentStep("information");
                  else if (currentStep === "payment")
                    setCurrentStep("shipping");
                }}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                BACK
              </Button>
            )}

            {currentStep === "information" && (
              <Button
                onClick={handleContinueToShipping}
                className="bg-red-500 hover:bg-red-600"
              >
                CONTINUE TO SHIPPING
              </Button>
            )}

            {currentStep === "shipping" && (
              <Button
                onClick={handleContinueToPayment}
                className="bg-red-500 hover:bg-red-600"
              >
                CONTINUE TO PAYMENT
              </Button>
            )}

            {currentStep === "payment" && (
              <Button
                onClick={handlePlaceOrder}
                className="bg-red-500 hover:bg-red-600"
              >
                PLACE ORDER
              </Button>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          {/* Cart Items */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs font-bold">
                    {cartItemCount}
                  </div>
                  <span className="font-semibold">Elessi Knit</span>
                </div>
                <span className="font-bold">{formatPrice(cartTotal)}</span>
              </div>
              <div className="text-sm text-gray-500">Yellow / M</div>
              <div className="flex items-center gap-2 mt-2">
                <Button
                  variant="outline"
                  size="icon"
                  className="h-6 w-6 bg-transparent"
                >
                  <span className="text-xs">-</span>
                </Button>
                <span className="text-sm">1</span>
                <Button
                  variant="outline"
                  size="icon"
                  className="h-6 w-6 bg-transparent"
                >
                  <span className="text-xs">+</span>
                </Button>
              </div>
            </CardHeader>
          </Card>

          {/* Coupon Section */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm">🏷️ Have a coupon code?</span>
                <button className="text-sm text-blue-600 hover:underline">
                  Close
                </button>
              </div>
              <div className="flex gap-2 mb-4">
                <Input
                  placeholder="Coupon code"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1"
                />
                <Button
                  onClick={handleApplyCoupon}
                  className="bg-red-500 hover:bg-red-600"
                >
                  APPLY
                </Button>
              </div>

              {/* Available Coupons */}
              <div className="space-y-2">
                <div className="text-sm font-medium">Available Coupon</div>
                <div className="flex gap-2">
                  {availableCoupons.map((coupon) => (
                    <div
                      key={coupon.code}
                      className="border rounded-lg p-2 flex-1"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <input
                          type="radio"
                          name="coupon"
                          checked={appliedCoupon?.code === coupon.code}
                          onChange={() => setAppliedCoupon(coupon)}
                        />
                        <span className="font-bold text-xs">
                          {coupon.description}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500 mb-1">
                        {coupon.code}
                      </div>
                      <div className="text-xs text-gray-400">
                        {coupon.expiry}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Total */}
          <Card>
            <CardContent className="pt-6 space-y-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold">{formatPrice(cartTotal)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-semibold">
                  {selectedShipping
                    ? selectedShipping.description
                    : "Flat rate: $19.00"}
                </span>
              </div>

              {appliedCoupon && (
                <div className="flex justify-between text-green-600">
                  <span>Discount ({appliedCoupon.code})</span>
                  <span>-{formatPrice(discount)}</span>
                </div>
              )}

              <Separator />

              <div className="flex justify-between text-lg font-bold">
                <span>TOTAL</span>
                <span>{formatPrice(finalTotal)}</span>
              </div>
            </CardContent>
          </Card>

          {/* Other Customers Also Bought */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                Other Customers Also Bought
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 p-3 border rounded-lg">
                <Image
                  src="/placeholder.svg?height=60&width=60"
                  alt="Short Sleeved Sway"
                  width={60}
                  height={60}
                  className="rounded-md object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-sm">Short Sleeved Sway</h4>
                  <div className="flex items-center gap-2 text-sm">
                    <span>$28.00</span>
                    <span className="text-gray-500 line-through">$66.00</span>
                  </div>
                </div>
                <Button
                  size="sm"
                  className="bg-red-500 hover:bg-red-600 text-xs"
                >
                  SELECT OPTIONS
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
