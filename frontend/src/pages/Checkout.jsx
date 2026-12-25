
import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../components/CartContext";
import Navbar from "../components/Navbar";

const Checkout = () => {
  const navigate = useNavigate();

  const { cart } = useContext(CartContext);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price) * (item.quantity || 1),
    0
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      navigate("/shop");
      return;
    }

    alert("Your delivery details have been submitted. Order placement will be connected next.");
  };

  return (
    <div className="min-h-screen bg-[#FBECEF]">
      <Navbar />

      <main className="pt-28 pb-16 px-4 md:px-10">
        <div className="max-w-6xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-12">
            <p className="text-gray-500 text-sm tracking-[5px] uppercase mb-2">
              FEMINA COLLECTION
            </p>

            <h1 className="text-4xl md:text-5xl font-serif">
              Checkout
            </h1>
          </div>

          {cart.length === 0 ? (
            <div className="bg-white p-10 text-center rounded-lg">
              <h2 className="text-2xl font-serif mb-4">
                Your cart is empty
              </h2>
              <button
                onClick={() => navigate("/shop")}
                className="bg-black text-white px-8 py-3"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

              {/* Delivery Form */}
              <div className="lg:col-span-2 bg-white p-6 md:p-9 rounded-lg shadow-sm">

                <h2 className="text-2xl font-serif mb-7">
                  Delivery Information
                </h2>

                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    {[
                      { name: "name", label: "Full Name", type: "text" },
                      { name: "email", label: "Email Address", type: "email" },
                      { name: "phone", label: "Phone Number", type: "tel" },
                      { name: "city", label: "City", type: "text" },
                      { name: "state", label: "State", type: "text" },
                      { name: "pincode", label: "PIN Code", type: "text" },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block text-sm mb-2 text-gray-700">
                          {field.label}
                        </label>

                        <input
                          type={field.type}
                          name={field.name}
                          value={formData[field.name]}
                          onChange={handleChange}
                          required
                          className="w-full border border-gray-300 rounded px-4 py-3 outline-none focus:border-pink-500"
                        />
                      </div>
                    ))}

                    <div className="md:col-span-2">
                      <label className="block text-sm mb-2 text-gray-700">
                        Full Address
                      </label>

                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        rows="4"
                        className="w-full border border-gray-300 rounded px-4 py-3 outline-none focus:border-pink-500"
                        placeholder="House number, street, area..."
                      />
                    </div>

                  </div>

                  {/* Payment */}
                  <div className="mt-8">
                    <h2 className="text-xl font-serif mb-4">
                      Payment Method
                    </h2>

                    <label className="flex items-center gap-3 border border-pink-200 rounded p-4">
                      <input
                        type="radio"
                        name="payment"
                        value="COD"
                        defaultChecked
                      />
                      <span className="text-sm">
                        Cash on Delivery (COD)
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-8 bg-black text-white py-4 tracking-widest text-sm hover:bg-pink-600 transition"
                  >
                    PLACE ORDER
                  </button>
                </form>
              </div>

              {/* Order Summary */}
              <div className="bg-white p-6 rounded-lg shadow-sm h-fit">

                <h2 className="text-2xl font-serif border-b pb-5">
                  Your Order
                </h2>

                {cart.map((item) => (
                  <div
                    key={item.id || item._id}
                    className="flex justify-between gap-3 py-4 border-b"
                  >
                    <div>
                      <p className="text-sm font-medium">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Size: {item.size || "N/A"} | Qty: {item.quantity || 1}
                      </p>
                    </div>

                    <p className="text-sm font-medium">
                      ₹{(
                        Number(item.price) * (item.quantity || 1)
                      ).toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}

                <div className="flex justify-between py-5">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>

                <div className="flex justify-between pb-5 border-b">
                  <span>Delivery</span>
                  <span className="text-green-600">Free</span>
                </div>

                <div className="flex justify-between font-bold text-lg pt-5">
                  <span>Total</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>

              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Checkout;
