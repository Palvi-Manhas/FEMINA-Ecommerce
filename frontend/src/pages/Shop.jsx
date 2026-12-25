
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

const Shop = () => {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch products from MongoDB
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");

        console.log("Products received:", response.data.products);

        setProducts(response.data.products || []);
      } catch (error) {
        console.log("Error fetching products:", error);

        setError(
          error.response?.data?.message ||
          "Unable to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Loading
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-50">
        <h2 className="text-xl font-semibold">
          Loading products...
        </h2>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-pink-50">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  return (
    <section className="bg-pink-50 min-h-screen px-5 py-12 sm:px-8 lg:px-12">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Our Collection
        </h1>

        {/* No Products */}
        {products.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No products available.
          </p>
        ) : (

          /* Products Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

            {products.map((product) => (

              <div
                key={product._id}
                onClick={() => navigate(`/products/${product._id}`)}
                className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300 cursor-pointer"
              >

                {/* Product Image */}
                <div className="w-full h-72 bg-gray-100 rounded-lg overflow-hidden">

                  <img
                    src={
                      product.image ||
                      "https://placehold.co/400x500?text=No+Image"
                    }
                    alt={product.name}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        "https://placehold.co/400x500?text=Image+Not+Available";
                    }}
                    className="w-full h-full object-cover transition duration-500 hover:scale-105"
                  />

                </div>

                {/* Product Details */}
                <div className="mt-4">

                  <h2 className="font-semibold text-lg">
                    {product.name}
                  </h2>

                  <p className="text-gray-500 capitalize mt-1">
                    {product.category}
                  </p>

                  {/* Price */}
                  <div className="flex items-center gap-3 mt-3">

                    <span className="font-bold text-pink-600">
                      ₹{product.price}
                    </span>

                    {product.oldPrice > 0 && (
                      <span className="line-through text-gray-400 text-sm">
                        ₹{product.oldPrice}
                      </span>
                    )}

                  </div>

                  {/* Stock */}
                  <p className="text-sm text-gray-500 mt-3">
                    Stock: {product.stock}
                  </p>

                  {/* View Product */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/products/${product._id}`);
                    }}
                    className="w-full mt-4 bg-pink-500 hover:bg-pink-600 text-white py-2.5 rounded-lg transition"
                  >
                    View Product →
                  </button>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>
    </section>
  );
};

export default Shop;
