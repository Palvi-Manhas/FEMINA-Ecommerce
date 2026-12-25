
import React, { useState, useEffect, useContext } from "react";
import { useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import { FiTruck, FiRefreshCw, FiShield } from "react-icons/fi";
import { CartContext } from "../components/CartContext.jsx";
import API from "../api/api";

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState("S");
  const [added, setAdded] = useState(false);

  // Fetch product from MongoDB
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const response = await API.get(`/products/${id}`);

        setProduct(response.data.product || response.data);
      } catch (error) {
        console.log("Product fetching error:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <h2 className="text-center text-2xl mt-20">
        Loading product...
      </h2>
    );
  }

  if (!product) {
    return (
      <h1 className="text-center text-3xl mt-20">
        Product Not Found
      </h1>
    );
  }

  // Size-wise price
  const sizePrices = {
    S: Number(product.price),
    M: Number(product.price) + 100,
    L: Number(product.price) + 200,
    XL: Number(product.price) + 300,
  };

  const currentPrice = sizePrices[selectedSize];

  const oldPrice =
    Number(product.oldPrice || 0) +
    (currentPrice - Number(product.price));

  return (
    <section className="pt-4 pb-20 bg-[#F8F4F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        {/* Breadcrumb */}
        <div className="text-sm text-gray-400 mb-8">
          Home &gt; {product.category} &gt; {product.name}
        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {/* LEFT SIDE */}
          <div className="flex gap-4">

            {/* Thumbnails */}
            <div className="flex flex-col gap-3">
              {[1, 2, 3, 4].map((item) => (
                <img
                  key={item}
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/400x500?text=No+Image";
                  }}
                  className="w-20 h-24 object-cover rounded-lg border cursor-pointer"
                />
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1">
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src =
                    "https://placehold.co/400x500?text=No+Image";
                }}
                className="w-full h-[600px] object-cover rounded-xl"
              />
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div>

            <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-xs capitalize">
              {product.category}
            </span>

            <h1 className="text-4xl font-semibold mt-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-3">
              <div className="flex text-yellow-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FaStar key={star} />
                ))}
              </div>

              <span className="text-gray-500">
                4.8 (124 reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mt-5">
              <span className="text-3xl font-bold text-pink-500">
                ₹{currentPrice}
              </span>

              {product.oldPrice > 0 && (
                <span className="text-xl text-gray-400 line-through">
                  ₹{oldPrice}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="mt-6 text-gray-600 leading-7">
              {product.description}
            </p>

            {/* Size */}
            <div className="mt-8">
              <h3 className="font-semibold mb-4">
                Select Size
              </h3>

              <div className="flex gap-3">
                {(product.sizes || ["S", "M", "L", "XL"]).map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-lg border ${
                      selectedSize === size
                        ? "bg-pink-500 text-white border-pink-500"
                        : "bg-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add To Cart */}
            <button
              onClick={() => {
                addToCart({
                  ...product,
                  id: product._id,
                  price: currentPrice,
                  size: selectedSize,
                  quantity: 1,
                });

                setAdded(true);
              }}
              className="w-[220px] h-[50px] mt-10 bg-pink-500 hover:bg-pink-600 text-white rounded-xl font-medium transition"
            >
              {added
                ? "Added To Cart ✓"
                : `Add To Cart → ₹${currentPrice}`}
            </button>

            {/* Features */}
            <div className="flex flex-wrap gap-8 mt-10 text-gray-600">

              <div className="flex items-center gap-2">
                <FiTruck />
                <span>Free Shipping</span>
              </div>

              <div className="flex items-center gap-2">
                <FiRefreshCw />
                <span>Easy Returns</span>
              </div>

              <div className="flex items-center gap-2">
                <FiShield />
                <span>Secure Payment</span>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
