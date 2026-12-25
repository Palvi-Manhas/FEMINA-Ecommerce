import React from "react";
import {
  FiAward,
  FiDollarSign,
  FiHeart,
  FiTruck,
} from "react-icons/fi";

const About = () => {
  const features = [
    {
      id: 1,
      icon: <FiAward />,
      title: "Quality Products",
      description:
        "We focus on providing high-quality, stylish and comfortable clothing.",
    },
    {
      id: 2,
      icon: <FiDollarSign />,
      title: "Affordable Prices",
      description:
        "Stylish fashion at affordable prices that perfectly fit your budget.",
    },
    {
      id: 3,
      icon: <FiHeart />,
      title: "Customer First",
      description:
        "Your satisfaction is our priority. We always put our customers first.",
    },
    {
      id: 4,
      icon: <FiTruck />,
      title: "Fast Delivery",
      description:
        "Enjoy quick and reliable delivery of your favourite fashion products.",
    },
  ];

  return (
    <section className="bg-[#FBECEF] min-h-screen py-8 px-6 ">

      {/* Heading */}
      <div className=" text-center">

        <h1 className=" text-5xl md:text-6xl font-semibold text-black ">
          Why Choose Us?
        </h1>

        <p className="text-gray-600 text-lg md:text-xl font-serif mt-3">
          Welcome to our Fashion Store where style, comfort and quality come
          together.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-15 ">

        {features.map((item) => (
          <div
            key={item.id}
            className="relative bg-white rounded-3xl py-2 px-5 shadow-md hover:shadow-xl cursor-pointer hover:-translate-y-2 hover:scale-105 min-h-[250px] text-center border border-pink-100 transition-all duration-500 ease-in-out">
            {/* Icon */}
            <div
              className="absolute top-3 left-2  w-14 h-14 rounded-full bg-pink-100 flex items-center justify-center text-pink-500 text-3xl  ">
              {item.icon}
            </div>

            {/* Title */}
            <h2 className=" text-3xl ml-8 mt-4">
              {item.title}
            </h2>

            {/* Description */}
            <p className="text-gray-600 leading-8 text-lg mt-8">
              {item.description}
            </p>
          </div>
        ))}
      </div>

    

    </section>
  );
};

export default About;