import React from "react";

import HeroImage from "../assets/hero-illustration.png";







const HeroSection = () => {
  function handleFunction(){
    alert("watch ");
  }
  return (
    <section className="bg-gray-100 py-16">
      <div className="container mx-auto px-4">
        
      

        <div className="flex flex-col lg:flex-row items-center bg-white shadow-lg rounded-xl p-10">

          {/* Text Section */}
          <div className="flex-1 mb-10 lg:mb-0">
            <p className="sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6 ">
              Unlock your <br /> Creative Flow
            </p>

            <p className="sm:text-sm md:text-lg text-gray-600   mb-6">
              Simplify your projects, collaborate effortlessly, and bring
              ideas to life with our intuitive platform.
            </p>

            <div className="flex gap-4">
              <button onClick={handleFunction} className="bg-white text-blue-500 hover:bg-blue-500 hover:text-white font-semibold py-3 px-6 rounded-lg border border-blue-500 sm:text-[14px]" >
                Get Started
              </button>
              <button className="bg-blue-500 text-white hover:bg-white hover:text-blue-500  font-semibold py-3 px-6 rounded-lg">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="flex-1 flex justify-center">
            <img
              src={HeroImage}
              alt="services"
              className="max-w-full rounded-xl"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
