import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#020617] text-white pt-24 pb-10 px-6">

      <div className="max-w-7xl mx-auto grid 
      grid-cols-1 md:grid-cols-4 gap-14">

        {/* BRAND */}
        <div>
          <h2 className="text-3xl font-bold text-blue-400 mb-4">
            ☕ BrewCafe
          </h2>
          <p className="text-gray-400 leading-relaxed mb-6">
            Premium coffee, cozy ambience & friendly vibes.  
            BrewCafe – where every sip matters.
          </p>

          {/* SOCIAL */}
          <div className="flex gap-4 text-xl">
            {["🌐", "📸", "👍", "🐦"].map((icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 rounded-full 
                bg-[#0F172A] flex items-center 
                justify-center hover:bg-blue-600 
                transition"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-xl font-semibold mb-5 text-blue-400">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-white transition">Home</li>
            <li className="hover:text-white transition">Menu</li>
            <li className="hover:text-white transition">Gallery</li>
            <li className="hover:text-white transition">Contact</li>
          </ul>
        </div>

        {/* ADDRESS */}
        <div>
          <h3 className="text-xl font-semibold mb-5 text-blue-400">
            Address
          </h3>

          <p className="text-gray-400 leading-7">
            MG Road, Near City Mall <br />
            Jaipur, Rajasthan <br />
            India – 302001
          </p>
        </div>

        {/* HOURS */}
        <div>
          <h3 className="text-xl font-semibold mb-5 text-blue-400">
            Opening Hours
          </h3>

          <p className="text-gray-400 leading-7">
            Mon – Fri <br />
            9:00 AM – 10:00 PM <br /><br />
            Sat – Sun <br />
            10:00 AM – 11:00 PM
          </p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="mt-20 border-t border-white/10 pt-6 
      flex flex-col md:flex-row 
      justify-between items-center gap-4">

        <p className="text-gray-500 text-sm">
          © 2026 BrewCafe. All rights reserved.
        </p>

        <p className="text-gray-500 text-sm">
          Designed with ❤️ by BrewCafe Team
        </p>
      </div>
    </footer>
  );
};

export default Footer;
