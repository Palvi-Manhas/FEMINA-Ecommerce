
import React from "react";
import { useNavigate } from "react-router-dom";

import cat6 from "../assets/cat6.jpg";
import cat7 from "../assets/cat7.jpg";
import cat5 from "../assets/cat5.jpg";
import cat4 from "../assets/cat4.jpg";

export const Categories = () => {
  const navigate = useNavigate();

  const data = [
    {
      id: 1,
      name: "Dresses",
      image: cat4,
    },
    {
      id: 2,
      name: "Jeans",
      image: cat6,
    },
    {
      id: 3,
      name: "Kurtis",
      image: cat7,
    },
    {
      id: 4,
      name: "Tops",
      image: cat5,
    },
  ];

  const handleCategory = (category) => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };

  return (
    <section className="bg-[#F8F4F1] min-h-screen px-5 pt-5 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto mb-7 text-center">

        <div className="text-center mb-12">
          <p className="uppercase tracking-[4px] text-gray-500 text-sm mb-4">
            Explore
          </p>

          <h1 className="text-5xl font-bold mt-2">
            Shop by Category
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {data.map((item) => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-xl group cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[400px] object-cover transition duration-500 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/20 flex flex-col justify-end p-5">

                <h2 className="text-white text-2xl font-semibold mb-3">
                  {item.name}
                </h2>

                <button
                  onClick={() => handleCategory(item.name)}
                  className="inline-flex items-center justify-center gap-2 h-[50px] w-[150px] rounded-full border border-white/80 bg-[#E85D8E] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#d94d7e] hover:shadow-xl"
                >
                  Shop Now →
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Categories;
