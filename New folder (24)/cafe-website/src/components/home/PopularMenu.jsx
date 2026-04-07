import React from "react";

const menuItems = [
  {
    id: 1,
    name: "Cappuccino",
    price: "₹120",
    desc: "Creamy milk foam with rich espresso taste.",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
  },
  {
    id: 2,
    name: "Cold Coffee",
    price: "₹100",
    desc: "Chilled coffee with smooth cream texture.",
    img: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
  },
  {
    id: 3,
    name: "Espresso",
    price: "₹90",
    desc: "Strong & bold shot for coffee lovers.",
    img: "https://images.unsplash.com/photo-1517705008128-361805f42e86",
  },
  {
    id: 4,
    name: "Mocha",
    price: "₹140",
    desc: "Chocolate blended coffee delight.",
    img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0",
  },
];

const PopularMenu = () => {
  return (
    <section className="bg-[#020617] py-20 px-6 text-white">

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-3">
            Popular Menu
          </h2>
          <p className="text-gray-400">
            Best selling items from our cafe
          </p>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {menuItems.map((item) => (
            <div
              key={item.id}
              className="bg-[#0F172A] rounded-2xl shadow-xl
              overflow-hidden group hover:shadow-blue-500/20
              transition duration-300"
            >
              {/* IMAGE */}
              <div className="relative">
                <img
                  src={item.img}
                  alt={item.name}
                  className="h-52 w-full object-cover 
                  group-hover:scale-105 transition duration-500"
                />

                {/* PRICE BADGE */}
                <span className="absolute top-3 right-3 
                bg-[#1E3A8A] px-3 py-1 rounded-full text-sm">
                  {item.price}
                </span>
              </div>

              {/* CONTENT */}
              <div className="p-5">

                <h3 className="text-xl font-semibold mb-2">
                  {item.name}
                </h3>

                <p className="text-gray-400 text-sm mb-5">
                  {item.desc}
                </p>

                {/* BUTTONS */}
                <div className="flex gap-3">

                  <button
                    className="flex-1 bg-[#1E3A8A] py-2 rounded-lg
                    hover:bg-blue-700 transition font-semibold"
                  >
                    Add to Cart
                  </button>

                  <button
                    className="flex-1 border border-gray-500 py-2 rounded-lg
                    hover:bg-white hover:text-black transition font-semibold"
                  >
                    Buy Now
                  </button>

                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default PopularMenu;
