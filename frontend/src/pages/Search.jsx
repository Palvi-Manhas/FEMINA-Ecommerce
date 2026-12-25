
import { useState } from "react";
import { FiX, FiSearch } from "react-icons/fi";
import products1 from "../assets/product.js";
import { useNavigate } from "react-router-dom";

const Search = () => {

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Filter products
  const filteredProducts = products1.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase()) ||
    item.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col items-center pt-4 px-5 bg-pink-100">

      {/* Heading */}
      <h1 className="text-center text-3xl font-bold">
        Search Products
      </h1>

      {/* Search Bar */}
      <div className="flex items-center justify-between border border-gray-300 rounded-full w-full h-12 max-w-xl mx-auto px-5 mt-10 bg-white">

        <input
          type="text"
          placeholder="Search For Products....."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="outline-none w-full bg-transparent"
        />

        {search ? (
          <button onClick={() => setSearch("")}>
            <FiX className="text-gray-400 text-xl hover:text-red-500 transition" />
          </button>
        ) : (
          <FiSearch className="text-gray-400 text-xl" />
        )}

      </div>

      {/* Product Results */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-10 w-full max-w-7xl">

        {search.trim() === "" ? (

          <p className="col-span-full text-center text-gray-500">
            Search for your favourite products.
          </p>

        ) : filteredProducts.length > 0 ? (

          filteredProducts.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-lg shadow-sm overflow-hidden p-3 hover:shadow-lg transition"
            >

              {/* Product Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-60 object-cover rounded-md"
              />

              {/* Product Details */}
              <h2 className="font-semibold mt-3 text-lg">
                {item.name}
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                {item.category}
              </p>

              <p className="font-bold mt-2">
                ₹{item.price}
              </p>

              {/* View Product */}
              <button
                onClick={() => navigate(`/products/${item.id}`)}
                className="w-full mt-3 py-2 rounded-md bg-[#ed5790] text-white font-medium hover:bg-[#db3978] transition"
              >
                View Product
              </button>

            </div>

          ))

        ) : (

          <p className="col-span-full text-center text-gray-600 text-lg">
            No products found!
          </p>

        )}

      </div>

    </div>
  );
};

export default Search;
