import React from "react";

const About = () => {
  return (
    <div className="bg-[#020617] text-white overflow-hidden">

      {/* HERO */}
      <section className="relative py-28 text-center px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/20 to-black/60" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            About <span className="text-blue-400">BrewCafe</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Fresh coffee, cozy vibes aur memorable moments –  
            jahan har cup me passion milta hai ☕
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-20 items-center">

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1511920170033-f8396924c348"
            alt="Cafe"
            className="rounded-3xl shadow-2xl"
          />
          <div className="absolute -bottom-6 -right-6 bg-blue-600 
          text-white px-6 py-3 rounded-xl shadow-lg">
            Since 2019
          </div>
        </div>

        <div>
          <span className="text-blue-400 tracking-widest uppercase text-sm">
            Our Journey
          </span>

          <h2 className="text-4xl font-bold mt-3 mb-6">
            Brewing Moments, <br />Not Just Coffee
          </h2>

          <p className="text-gray-400 leading-relaxed mb-6">
            BrewCafe ki shuruaat ek simple dream se hui –  
            logon ko best quality coffee ke sath  
            ek peaceful & stylish environment dena.
          </p>

          <p className="text-gray-400 leading-relaxed mb-6">
            Har cup me hum premium beans,  
            perfect roasting aur dedication mix karte hain.
          </p>

          <p className="text-gray-400 leading-relaxed">
            Yahan students, professionals aur families  
            sab apna stress bhool kar relax karte hain.
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="py-24 bg-[#0F172A]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 px-6">

          {[
            ["5+", "Years Experience"],
            ["50+", "Menu Items"],
            ["1000+", "Happy Customers"],
            ["10+", "Expert Baristas"],
          ].map((item, i) => (
            <div
              key={i}
              className="text-center p-8 bg-[#020617] 
              rounded-2xl border border-white/10
              hover:-translate-y-2 hover:border-blue-500 
              transition-all"
            >
              <h3 className="text-5xl font-bold text-blue-400">
                {item[0]}
              </h3>
              <p className="text-gray-400 mt-2 text-lg">
                {item[1]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="py-28 px-6 max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold">
            Why People Love <span className="text-blue-400">BrewCafe</span>
          </h2>
          <p className="text-gray-400 mt-4">
            Quality, comfort & connection – all in one place
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">

          {[
            ["☕", "Premium Coffee", "Hand-picked beans with perfect roast"],
            ["📶", "Free WiFi", "Work & relax without interruption"],
            ["🛋", "Cozy Ambience", "Warm lights & comfy seating"],
          ].map((item, i) => (
            <div
              key={i}
              className="relative bg-[#0F172A] p-10 rounded-3xl 
              border border-white/10
              hover:border-blue-500 hover:-translate-y-3
              transition-all shadow-xl"
            >
              <div className="absolute -top-6 left-8 
              bg-blue-600 text-white text-3xl 
              w-14 h-14 rounded-xl flex items-center justify-center">
                {item[0]}
              </div>

              <h3 className="text-2xl font-semibold mt-8 mb-3">
                {item[1]}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {item[2]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-28 text-center">

        <div className="absolute inset-0 
        bg-gradient-to-r from-blue-700/30 to-black/70" />

        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Visit BrewCafe Today ☕
          </h2>

          <p className="text-gray-300 mb-10 text-lg">
            Come for coffee, stay for the vibe.
          </p>

          <button className="bg-blue-600 px-10 py-4 
          rounded-full font-semibold text-lg
          hover:bg-blue-700 transition">
            Book a Table
          </button>
        </div>
      </section>

    </div>
  );
};

export default About;
