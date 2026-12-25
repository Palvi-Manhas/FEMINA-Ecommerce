
import React, { useEffect, useState } from "react";
import { FiHeart } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { useNavigate, useSearchParams } from "react-router-dom";
import API from "../api/api";

const Products = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(
    searchParams.get("category") || "All"
  );

  useEffect(() => {
    const category = searchParams.get("category") || "All";
    setSelected(category);
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get("/products");
        setProducts(response.data.products || []);
      } catch (error) {
        console.log("Product fetching error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filtered =
    selected.toLowerCase() === "all"
      ? products
      : products.filter(
          (item) =>
            item.category?.toLowerCase() === selected.toLowerCase()
        );

  const handleFilter = (category) => {
    setSelected(category);

    if (category === "All") {
      navigate("/products");
    } else {
      navigate(`/products?category=${encodeURIComponent(category)}`);
    }
  };

  if (loading) {
    return <h2 className="text-center p-10">Loading products...</h2>;
  }

  return (
    <section className="py-3 bg-[#F8F4F1] min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-sm uppercase tracking-[4px] pt-1 text-gray-500 text-center">
          Our Collection
        </p>

        <h2 className="text-5xl font-bold mb-8 text-center">
          Trending Products
        </h2>

        {/* Filter Buttons */}
        <div className="flex gap-3 mb-10 flex-wrap">
          {["All", "Dresses", "Tops", "Jeans", "Kurtis"].map((item) => (
            <button
              key={item}
              onClick={() => handleFilter(item)}
              className={`px-4 py-6 h-[25px] w-[100px] text-xl flex items-center justify-center rounded-full border border-gray-400 transition ${
                selected.toLowerCase() === item.toLowerCase()
                  ? "bg-pink-500 text-white"
                  : "bg-white"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <p className="text-center text-gray-500 py-10">
            No products available in {selected}.
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {filtered.map((product) => (
              <div
                key={product._id}
                onClick={() => navigate(`/products/${product._id}`)}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition cursor-pointer"
              >
                <div className="relative">
                  <img
  src={product.image || "https://placehold.co/400x500?text=No+Image"}
  alt={product.name}
  onError={(e) => {
    e.currentTarget.src =
      "https://placehold.co/400x500?text=Image+Not+Available";
  }}
  className="w-full h-[280px] object-cover"
/>
                   

                  <button
                    onClick={(e) => e.stopPropagation()}
                    className="absolute top-3 right-3 bg-white p-2 rounded-full"
                  >
                    <FiHeart />
                  </button>
                </div>

                <div className="p-4">
                  <h3 className="font-medium mb-2">
                    {product.name}
                  </h3>

                  <p className="text-gray-500 text-sm mb-2 capitalize">
                    {product.category}
                  </p>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-pink-500 font-bold">
                      ₹{product.price}
                    </span>

                    {product.oldPrice > 0 && (
                      <span className="line-through text-gray-400 text-sm">
                        ₹{product.oldPrice}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-1 text-yellow-500">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar key={star} />
                    ))}
                  </div>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </section>
  );
};

export default Products;
