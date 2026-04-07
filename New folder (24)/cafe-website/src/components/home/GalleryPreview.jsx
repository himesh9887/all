import React from "react";

const images = [
  "https://images.unsplash.com/photo-1511920170033-f8396924c348",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
  "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0",
  "https://images.unsplash.com/photo-1523942839745-7848d9b21c54",
  "https://images.unsplash.com/photo-1541167760496-1628856ab772",
];

const GalleryPreview = () => {
  return (
    <section className="bg-[#020617] py-28 px-6 text-white">

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-4">
            Our <span className="text-blue-400">Gallery</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Beautiful moments from BrewCafe ☕
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {images.map((img, index) => (
            <div
              key={index}
              className="relative overflow-hidden 
              rounded-3xl shadow-2xl 
              group cursor-pointer"
            >
              {/* IMAGE */}
              <img
                src={img}
                alt="Cafe"
                className="h-72 w-full object-cover 
                group-hover:scale-110 
                transition duration-700"
              />

              {/* OVERLAY */}
              <div
                className="absolute inset-0 
                bg-black/40 opacity-0 
                group-hover:opacity-100 
                transition"
              />

              {/* TEXT */}
              <div
                className="absolute bottom-5 left-5 
                opacity-0 group-hover:opacity-100 
                transition"
              >
                <p className="text-sm text-gray-300">
                  BrewCafe Moments
                </p>
                <h4 className="text-lg font-semibold">
                  Coffee Time ☕
                </h4>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default GalleryPreview;
