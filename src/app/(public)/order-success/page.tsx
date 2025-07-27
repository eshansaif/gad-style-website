"use client";

import React from "react";

const OrderSuccessPage = () => {
  const orderId = "12345";
  const products = [
    { name: "Product 1", quantity: 2, price: 30 },
    { name: "Product 2", quantity: 1, price: 50 },
  ];
  const totalPrice = products.reduce(
    (acc, product) => acc + product.quantity * product.price,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      {/* Header */}
      <div className="text-center py-5">
        <h1 className="text-3xl font-bold text-green-600">
          Thank You for Your Order!
        </h1>
        <p className="mt-2 text-lg text-gray-700">
          Your order has been successfully placed.
        </p>
      </div>

      {/* Order Summary */}
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">
            Order Summary
          </h2>
          <span className="text-gray-500">Order ID: #{orderId}</span>
        </div>

        {/* Product List */}
        <div className="space-y-4">
          {products.map((product, index) => (
            <div key={index} className="flex justify-between">
              <span className="text-lg font-medium">{product.name}</span>
              <span className="text-lg">
                {product.quantity} x ${product.price.toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        {/* Total Price */}
        <div className="mt-4 border-t pt-4 flex justify-between items-center">
          <h3 className="text-xl font-semibold text-gray-800">Total: </h3>
          <span className="text-xl font-semibold text-gray-800">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Estimated Delivery */}
      <div className="max-w-3xl mx-auto mt-6 p-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">
          Estimated Delivery
        </h2>
        <p className="text-lg text-gray-700">
          Your order will be delivered within 5-7 business days.
        </p>
        <div className="mt-4">
          <button className="text-blue-500 hover:underline">
            Track your order
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="text-center mt-10">
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg hover:bg-blue-500">
          Back to Home
        </button>
        <div className="mt-4">
          <button className="text-blue-500 hover:underline">
            Continue Shopping
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-600 text-sm">
        <p>© 2025 YourStore. All Rights Reserved.</p>
        <div className="mt-2">
          <a href="/privacy" className="mx-2 text-blue-500 hover:underline">
            Privacy Policy
          </a>
          |
          <a href="/terms" className="mx-2 text-blue-500 hover:underline">
            Terms & Conditions
          </a>
        </div>
      </footer>
    </div>
  );
};

export default OrderSuccessPage;
