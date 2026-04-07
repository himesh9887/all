import React, { useState } from "react";

const menu = {
  "Hot Coffee": [
    { name: "Cappuccino", price: "₹120" },
    { name: "Espresso", price: "₹90" },
  ],
  "Cold Coffee": [
    { name: "Cold Coffee", price: "₹100" },
    { name: "Iced Latte", price: "₹130" },
  ],
  Desserts: [
    { name: "Chocolate Cake", price: "₹150" },
    { name: "Brownie", price: "₹120" },
  ],
  Snacks: [
    { name: "Sandwich", price: "₹100" },
    { name: "Croissant", price: "₹80" },
  ],
};

const categories = [
  {
    name: "Hot Coffee",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
  },
  {
    name: "Cold Coffee",
    img: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
  },
  {
    name: "Desserts",
    img: "https://images.unsplash.com/photo-1542826438-07f1cfe45e4b",
  },
  {
    name: "Snacks",
    img: "https://images.unsplash.com/photo-1509440159598-1b8c2f38a27c",
  },
];

const Menu = () => {
  const [open, setOpen] = useState(null);

  return (
    <section className="bg-[#020617] min-h-screen text-white py-24 px-6">

      {/* HEADING */}
      <h1 className="text-5xl font-bold text-center mb-20">
        Our <span className="text-blue-400">Menu</span>
      </h1>

      {/* CATEGORY CARDS */}
      <div className="max-w-7xl mx-auto grid 
      sm:grid-cols-2 lg:grid-cols-4 gap-10">

        {categories.map((cat, i) => (
          <div
            key={i}
            onClick={() => setOpen(cat.name)}
            className="relative cursor-pointer 
            rounded-3xl overflow-hidden 
            group shadow-2xl"
          >
            <img
              src={cat.img}
              alt=""
              className="h-72 w-full object-cover 
              group-hover:scale-110 transition"
            />

            <div className="absolute inset-0 
            bg-black/50 flex items-center 
            justify-center">
              <h2 className="text-2xl font-bold">
                {cat.name}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* POPUP */}
      {open && (
        <div className="fixed inset-0 
        bg-black/70 flex 
        items-center justify-center 
        z-50">

          <div className="bg-[#0F172A] 
          p-10 rounded-3xl 
          w-full max-w-md relative">

            <button
              onClick={() => setOpen(null)}
              className="absolute 
              top-4 right-5 text-xl"
            >
              ✖
            </button>

            <h2 className="text-3xl 
            font-bold mb-8 text-center">
              {open}
            </h2>

            <div className="space-y-5">

              {menu[open].map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between 
                  border-b border-white/10 
                  pb-3"
                >
                  <span>{item.name}</span>
                  <span className="text-blue-400">
                    {item.price}
                  </span>
                </div>
              ))}

            </div>
          </div>
        </div>
      )}

    </section>
  );
};

export default Menu;
