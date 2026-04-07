import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section
      className="relative h-[90vh] flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1509042239860-f550ce710b93')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 animate-fadeIn">

        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Fresh Coffee, Fresh Mood ☕
        </h1>

        <p className="text-lg md:text-xl mb-8 text-gray-200">
          Start your day with the perfect cup of coffee
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4">

          <Link
            to="/menu"
            className="bg-[#1E3A8A] px-6 py-3 rounded-lg 
            font-semibold hover:bg-blue-700 transition"
          >
            View Menu
          </Link>

          <Link
            to="/booking"
            className="border border-white px-6 py-3 
            rounded-lg font-semibold 
            hover:bg-white hover:text-black transition"
          >
            Book Table
          </Link>

        </div>
      </div>
    </section>
  );
};

export default Hero;
