import React from "react";

const offers = [
  {
    tag: "Limited Time",
    title: "Weekend Special",
    desc: "Get flat 20% OFF on all beverages this weekend.",
    code: "WEEKEND20",
    color: "bg-blue-600",
  },
  {
    tag: "Student Deal",
    title: "Student Discount",
    desc: "Show your ID & enjoy 15% OFF on every order.",
    code: "STUDENT15",
    color: "bg-green-600",
  },
  {
    tag: "New User",
    title: "Welcome Offer",
    desc: "First order special discount just for you.",
    code: "BREW10",
    color: "bg-purple-600",
  },
];

const OffersBanner = () => {
  return (
    <section className="bg-gradient-to-b from-[#020617] to-[#0F172A] py-28 px-6 text-white">

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-4">
            Special <span className="text-blue-400">Offers</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Grab the best deals before they’re gone
          </p>
        </div>

        {/* CARDS */}
        <div className="grid md:grid-cols-3 gap-12">

          {offers.map((item, i) => (
            <div
              key={i}
              className="relative bg-[#020617] p-10 rounded-3xl
              border border-white/10
              hover:border-blue-500
              hover:-translate-y-3
              transition-all duration-300
              shadow-2xl"
            >
              {/* TAG */}
              <span
                className={`absolute -top-4 left-8 ${item.color}
                px-5 py-1 rounded-full text-sm`}
              >
                {item.tag}
              </span>

              {/* TITLE */}
              <h3 className="text-2xl font-bold mt-6 mb-4">
                {item.title}
              </h3>

              {/* DESC */}
              <p className="text-gray-400 leading-relaxed mb-8">
                {item.desc}
              </p>

              {/* COUPON */}
              <div className="bg-[#0F172A] border 
              border-dashed border-blue-400 
              text-center py-4 rounded-xl 
              tracking-widest font-semibold text-blue-400">
                {item.code}
              </div>

              {/* BUTTON */}
              <button className="w-full mt-6 bg-blue-600 py-3 
              rounded-xl font-semibold 
              hover:bg-blue-700 transition">
                Apply Coupon
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default OffersBanner;
