import React from "react";
import { useTheme } from "../context/ThemeContext";

const Gallery = () => {
const { theme,themes } = useTheme();
const currentTheme = themes[theme];
// console.log("Gallery darkMode:", darkMode);  // Dummy images (aap /public/gallery me images bhi use kar sakte ho)
  const images = [
    "https://resources.edunexttechnologies.com/web-data/montfortroorkee/img/principal-Img.jpg",
    "https://resources.edunexttechnologies.com/web-data/montfortroorkee/img/principal-Img.jpg",
    "https://resources.edunexttechnologies.com/web-data/montfortroorkee/img/principal-Img.jpg",
    "https://resources.edunexttechnologies.com/web-data/montfortroorkee/img/principal-Img.jpg",
    "https://resources.edunexttechnologies.com/web-data/montfortroorkee/img/principal-Img.jpg",
    "https://resources.edunexttechnologies.com/web-data/montfortroorkee/img/principal-Img.jpg",
    "https://resources.edunexttechnologies.com/web-data/montfortroorkee/img/principal-Img.jpg",
    "https://resources.edunexttechnologies.com/web-data/montfortroorkee/img/principal-Img.jpg",
    "https://resources.edunexttechnologies.com/web-data/montfortroorkee/img/principal-Img.jpg",
  ];

  return (
    <div className={`${currentTheme.sectionBg} ${currentTheme.text}`}>
      {/* Hero Section */}
      <section
        className="relative text-center py-20 px-6"
        style={{
          backgroundImage: "url('/gallery-banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            School Gallery
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto drop-shadow">
            Explore the memorable moments, events, and activities at Sarvodaya Public School.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className={`py-16 px-6 `}>
        <h2 className={`text-3xl font-bold text-center mb-10 `}>
          Our Memories
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {images.map((img, index) => (
            <div
              key={index}
              className={`relative group overflow-hidden rounded-xl shadow-lg `}
            >
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                <p className="text-white font-semibold">View Photo</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section
        className={`relative text-center py-16 px-6 `}
      >
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 drop-shadow-lg">
            Capturing Every Precious Moment
          </h2>
          <p className="mb-6 text-lg md:text-xl opacity-90">
            We love preserving every memory at Sarvodaya Public School. Share your feedback or moments with us to celebrate our journey together!
          </p>
          <a
            href="/contact"
            className="inline-block bg-green-500 hover:bg-green-600 transition text-white font-bold px-8 py-4 rounded-full shadow-lg transform hover:-translate-y-1 hover:scale-105"
          >
            Share Your Feedback
          </a>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
