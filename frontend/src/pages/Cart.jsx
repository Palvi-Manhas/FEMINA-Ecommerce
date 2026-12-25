
import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiTrash2,
  FiPlus,
  FiMinus,
  FiArrowLeft,
  FiShoppingBag,
} from "react-icons/fi";

import { CartContext } from "../components/CartContext";
import Navbar from "../components/Navbar";

const Cart = () => {
  const navigate = useNavigate();

  const { cart, removeFromCart, updateQuantity } =
    useContext(CartContext);

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * (item.quantity || 1),
    0
  );

  const formatPrice = (price) =>
    Number(price).toLocaleString("en-IN");

  return (
    <div className="min-h-screen bg-[#FBECEF]">
      <Navbar />

      <main className="pt-24 pb-16 px-4 sm:px-6 md:px-10">
        <div className="max-w-7xl mx-auto">

          {/* Page Heading */}
          <div className="text-center mb-12">
            <p className="text-gray-500 text-sm tracking-[5px] uppercase mb-2">
              YOUR SHOPPING BAG
            </p>

            <h1 className="text-4xl md:text-5xl font-serif font-semibold text-black">
              Shopping Cart
            </h1>

            <p className="text-gray-500 mt-3 text-sm">
              You have {cart.length}{" "}
              {cart.length === 1 ? "item" : "items"} in your bag.
            </p>
          </div>

          {/* Empty Cart */}
          {cart.length === 0 ? (
            <div className="bg-white rounded-xl py-16 px-5 text-center shadow-sm">
              <FiShoppingBag className="mx-auto text-5xl text-pink-300 mb-5" />

              <h2 className="text-2xl font-serif mb-3">
                Your shopping bag is empty
              </h2>

              <p className="text-gray-500 mb-7">
                Discover something beautiful from our collection.
              </p>

              <button
                onClick={() => navigate("/shop")}
                className="bg-black text-white px-8 py-3 text-sm hover:bg-pink-600 transition"
              >
                SHOP NOW
              </button>
            </div>
          ) : (

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start">

              {/* Cart Products */}
              <section className="lg:col-span-2">
                <div className="bg-white rounded-xl p-3 sm:p-5 md:p-7 shadow-sm">

                  {/* Column Headings */}
                  <div className="grid grid-cols-[minmax(0,1fr)_60px_92px_68px] md:grid-cols-12 gap-2 items-center px-2 py-4 mb-2 border-b border-pink-200 bg-[#fff8fa] rounded-t-lg text-[9px] sm:text-[10px] md:text-xs font-semibold tracking-wider text-gray-600 uppercase">

                    <div className="md:col-span-6 text-left">
                      Product
                    </div>

                    <div className="md:col-span-2 text-center">
                      Price
                    </div>

                    <div className="md:col-span-2 text-center">
                      Quantity
                    </div>

                    <div className="md:col-span-2 text-right">
                      Total
                    </div>
                  </div>

                  {/* Cart Items */}
                  {cart.map((item) => {
                    const id = item.id || item._id;
                    const quantity = item.quantity || 1;

                    return (
                      <div
                        key={id}
                        className="grid grid-cols-[minmax(0,1fr)_60px_92px_68px] md:grid-cols-12 gap-2 items-center px-2 py-6 border-b border-pink-100 last:border-b-0"
                      >

                        {/* Product Details */}
                        <div className="md:col-span-6 flex items-center gap-2 sm:gap-4 min-w-0">

                          <img
                            src={item.image}
                            alt={item.name}
                            onError={(e) => {
                              e.currentTarget.src =
                                "https://placehold.co/200x250?text=No+Image";
                            }}
                            className="w-14 h-20 sm:w-20 sm:h-24 md:w-28 md:h-32 object-cover rounded-sm bg-pink-50 flex-shrink-0"
                          />

                          <div className="min-w-0">
                            <h3 className="font-serif text-xs sm:text-sm md:text-lg text-gray-800 break-words">
                              {item.name}
                            </h3>

                            <p className="text-[10px] sm:text-xs text-gray-500 mt-2">
                              Size: {item.size || "N/A"}
                            </p>

                            <button
                              onClick={() => removeFromCart(id)}
                              className="flex items-center gap-1 text-[10px] sm:text-xs text-red-500 mt-3 hover:text-red-700"
                            >
                              <FiTrash2 />
                              Remove
                            </button>
                          </div>
                        </div>

                        {/* Price */}
                        <div className="md:col-span-2 text-center text-[10px] sm:text-xs md:text-sm text-gray-700 break-words">
                          ₹{formatPrice(item.price)}
                        </div>

                        {/* Quantity */}
                        <div className="md:col-span-2 flex justify-center">
                          <div className="flex items-center border border-pink-200 rounded-sm">

                            <button
                              onClick={() => updateQuantity(id, -1)}
                              className="px-1.5 sm:px-2 md:px-3 py-2 hover:bg-pink-100 transition"
                            >
                              <FiMinus size={11} />
                            </button>

                            <span className="text-xs px-1 sm:px-2">
                              {quantity}
                            </span>

                            <button
                              onClick={() => updateQuantity(id, 1)}
                              className="px-1.5 sm:px-2 md:px-3 py-2 hover:bg-pink-100 transition"
                            >
                              <FiPlus size={11} />
                            </button>
                          </div>
                        </div>

                        {/* Item Total */}
                        <div className="md:col-span-2 text-right text-[10px] sm:text-xs md:text-sm font-semibold text-gray-800 break-words">
                          ₹{formatPrice(Number(item.price) * quantity)}
                        </div>

                      </div>
                    );
                  })}

                  {/* Continue Shopping */}
                  <div className="pt-6">
                    <Link
                      to="/shop"
                      className="inline-flex items-center gap-2 text-sm text-pink-600 hover:text-black transition"
                    >
                      <FiArrowLeft />
                      Continue Shopping
                    </Link>
                  </div>

                </div>
              </section>

              {/* Order Summary */}
              <aside className="bg-white rounded-xl p-6 md:p-7 shadow-sm">

                <h2 className="text-2xl font-serif text-gray-900 pb-5 border-b border-pink-100">
                  Order Summary
                </h2>

                <div className="flex justify-between py-5 text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>₹{formatPrice(subtotal)}</span>
                </div>

                <div className="flex justify-between pb-5 border-b border-pink-100 text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>

                <div className="flex justify-between py-6 font-semibold text-lg">
                  <span>Total</span>
                  <span>₹{formatPrice(subtotal)}</span>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={() => navigate("/checkout")}
                  className="w-full bg-black text-white py-4 text-sm tracking-widest hover:bg-pink-600 transition duration-300"
                >
                  PROCEED TO CHECKOUT
                </button>

                <p className="text-center text-xs text-gray-400 mt-5">
                  Thank you for shopping with FEMINA.
                </p>

              </aside>

            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Cart;
