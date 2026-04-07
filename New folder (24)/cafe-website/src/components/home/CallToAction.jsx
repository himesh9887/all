import React from "react";

const CallToAction = () => {
  return (
    <section className="relative bg-[#0F172A] py-28 px-6 text-white">

      {/* Glow background */}
      <div className="absolute inset-0 
      bg-gradient-to-r from-blue-600/10 
      to-transparent" />

      <div className="relative max-w-7xl mx-auto 
      grid md:grid-cols-2 gap-20 items-center">

        {/* LEFT CONTENT */}
        <div>
          <span className="text-blue-400 
          uppercase tracking-widest text-sm">
            Visit Us
          </span>

          <h2 className="text-5xl font-bold mt-3 mb-6">
            Experience <span className="text-blue-400">
              BrewCafe
            </span> Today ☕
          </h2>

          <p className="text-gray-400 text-lg mb-10 leading-relaxed">
            Premium coffee, cozy atmosphere aur friendly staff  
            – perfect place for work & chill.
          </p>

          {/* BUTTONS */}
          <div className="flex gap-5">

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 px-8 py-3 
              rounded-full font-semibold 
              hover:bg-blue-700 
              hover:scale-105 transition"
            >
              📍 Get Directions
            </a>

            <a
              href="tel:9876543210"
              className="border border-white/50 
              px-8 py-3 rounded-full 
              font-semibold 
              hover:bg-white hover:text-black 
              hover:scale-105 transition"
            >
              📞 Call Now
            </a>

          </div>
        </div>

        {/* RIGHT INFO CARD */}
        <div className="bg-[#020617] p-12 
        rounded-3xl shadow-2xl 
        border border-white/10">

          <h3 className="text-2xl font-semibold mb-6">
            Cafe Details
          </h3>

          <div className="space-y-4 text-gray-400">

            <p>
              ⏰ <span className="text-white">
                Timings
              </span><br />
              Mon – Fri: 9:00 AM – 10:00 PM<br />
              Sat – Sun: 10:00 AM – 11:00 PM
            </p>

            <p>
              📍 <span className="text-white">
                Location
              </span><br />
              Jaipur, Rajasthan
            </p>

            <p>
              ☕ <span className="text-white">
                Special
              </span><br />
              Fresh beans everyday
            </p>

          </div>
        </div>

      </div>
    </section>
  );
};

export default CallToAction;
