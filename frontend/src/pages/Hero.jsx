import React from 'react'
import HeroCarousel from "../components/HeroCarousel";
import Navbar from '../components/Navbar';
import { Categories } from './Categories';
import { useNavigate } from "react-router-dom";




const Hero = () => {
   const navigate = useNavigate();
 
             return (
    <>
      <Navbar />

      <section className="bg-[#FBECEF] pt-12  ">
  <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center">

    {/* Left Side */}
    <div className="pl-6 md:pl-10 ">
      <p className="uppercase tracking-[3px] text-[#D96C8B] text-sm font-medium mb-4 pl-2  ">
        NEW COLLECTION OF 2026
      </p>

      <h1 className="text-[60px] leading-[1.1]  font-semibold text-black">
        Fashion that
        <br />
        feels like you.
      </h1>

      <p className="mt-5 text-gray-600 text-lg ">
        Discover beautiful styles made for every moment.
      </p>

      <button 
         onClick={() => navigate("/products")}
       className="inline-flex items-center justify-center gap-2 bg-[#E85D8E] text-white px-8 py-3 mt-5 rounded-full text-base font-semibold  hover:bg-pink-600 hover:scale-105 transition-all duration-300 ease-in-out shadow-md hover:shadow-lg">
        Shop Collection →
      </button>
    </div>

    {/* Right Side */}

    <div>
  <HeroCarousel />
</div>

  </div>
</section>
       
        <Categories/>
        
      {/* <Footer /> */}
    </>
  );
};


export default Hero