import React from "react";

const reviews = [
  {
    id: 1,
    name: "Rahul Sharma",
    rating: 5,
    comment: "Best coffee in town! Cozy place & friendly staff.",
  },
  {
    id: 2,
    name: "Priya Verma",
    rating: 4,
    comment: "Cold coffee was amazing. Loved the ambience.",
  },
  {
    id: 3,
    name: "Amit Singh",
    rating: 5,
    comment: "Perfect place to work & chill. Highly recommended!",
  },
];

const CustomerReviews = () => {
  return (
    <section className="bg-gradient-to-b from-[#020617] to-[#0F172A] py-28 px-6 text-white">

      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-4">
            Customer <span className="text-blue-400">Reviews</span>
          </h2>
          <p className="text-gray-400 text-lg">
            Real stories from our happy customers
          </p>
        </div>

        {/* REVIEWS */}
        <div className="grid md:grid-cols-3 gap-12">

          {reviews.map((item) => (
            <div
              key={item.id}
              className="relative bg-white/5 backdrop-blur-xl 
              p-10 rounded-3xl shadow-2xl 
              border border-white/10
              hover:-translate-y-3 
              hover:border-blue-500
              transition-all duration-300"
            >
              {/* QUOTE ICON */}
              <div className="absolute -top-5 left-8 
              bg-blue-600 w-12 h-12 
              rounded-xl flex items-center justify-center 
              text-2xl">
                “
              </div>

              {/* STARS */}
              <div className="flex mb-5 mt-6">
                {[...Array(item.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-xl">
                    ★
                  </span>
                ))}
              </div>

              {/* COMMENT */}
              <p className="text-gray-300 leading-relaxed mb-8">
                {item.comment}
              </p>

              {/* USER */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full 
                bg-blue-600 flex items-center 
                justify-center font-bold">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4 className="font-semibold">
                    {item.name}
                  </h4>
                  <p className="text-sm text-gray-400">
                    Verified Customer
                  </p>
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default CustomerReviews;
