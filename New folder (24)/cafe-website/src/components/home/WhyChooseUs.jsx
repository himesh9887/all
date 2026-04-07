import React from "react";

const features = [
  {
    id: 1,
    title: "Fresh Beans",
    desc: "Hand-picked premium beans, freshly roasted daily.",
    icon: "☕",
  },
  {
    id: 2,
    title: "Free WiFi",
    desc: "High speed internet for work & chill.",
    icon: "📶",
  },
  {
    id: 3,
    title: "Cozy Space",
    desc: "Warm lighting & comfortable seating.",
    icon: "🛋",
  },
  {
    id: 4,
    title: "Friendly Staff",
    desc: "Smiling faces & great service always.",
    icon: "😊",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#020617] py-28 px-6 text-white">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">

        {/* LEFT CONTENT */}
        <div>
          <span className="text-blue-400 tracking-widest uppercase">
            Why Us
          </span>

          <h2 className="text-5xl font-bold mt-3 mb-6">
            Why People Love <br />
            <span className="text-blue-400">BrewCafe</span>
          </h2>

          <p className="text-gray-400 leading-relaxed mb-8">
            BrewCafe sirf coffee shop nahi, ek experience hai.
            Yahan taste, comfort aur vibe sab perfect milta hai.
          </p>

          <button className="bg-blue-600 px-8 py-3 rounded-full 
          hover:bg-blue-700 transition font-semibold">
            Explore More
          </button>
        </div>

        {/* RIGHT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

          {features.map((item) => (
            <div
              key={item.id}
              className="group bg-[#0F172A] p-7 rounded-2xl 
              border border-white/10
              hover:border-blue-500
              hover:-translate-y-2 transition-all duration-300
              shadow-xl"
            >
              <div className="flex items-center gap-4 mb-4">

                <div className="w-14 h-14 rounded-xl 
                bg-blue-500/20 flex 
                items-center justify-center text-3xl">
                  {item.icon}
                </div>

                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>

              </div>

              <p className="text-gray-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
