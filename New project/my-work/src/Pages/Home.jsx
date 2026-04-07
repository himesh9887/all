// import React from "react";
// import About from "../Pages/About";
// import Classes from "../Pages/Classes";
// import Admissions from "../Pages/Admissions";
// import Teachers from "../Pages/Teachers";
// import { useTheme } from "../context/ThemeContext";

// const Home = () => {
//   const { darkMode } = useTheme();

//   return (
//     <div className={`${darkMode ? "bg-[#0f172a] text-white" : "bg-white text-gray-800"}`}>
      
//       {/* Hero Section */}
//       <section className="relative h-screen flex items-center justify-center bg-cover bg-center" 
//         style={{backgroundImage: "url('https://images.pexels.com/photos/207691/pexels-photo-207691.jpeg')"}}
//       >
//         <div className="absolute inset-0 bg-black/60"></div>
//         <div className="relative text-center px-6">
//           <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
//             Welcome to <span className="text-yellow-400">Sarvodaya Public School</span>
//           </h1>
//           <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto">
//             Nurturing young minds with quality education, values, and innovation for a brighter tomorrow.
//           </p>
//           <a 
//             href="/admissions"
//             className="px-8 py-4 font-bold rounded-lg bg-yellow-400 text-[#1E3A8A] hover:bg-yellow-300 shadow-lg transition duration-300"
//           >
//             Apply Now
//           </a>
//         </div>
//       </section>

//       {/* Features Section */}
//       <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
//         {[
//           { title: "Students", value: "1500+" },
//           { title: "Teachers", value: "80+" },
//           { title: "Years of Excellence", value: "25+" },
//           { title: "Board Results", value: "100%" },
//         ].map((item, idx) => (
//           <div key={idx} className={`${darkMode ? "bg-[#1e293b]" : "bg-white"} rounded-xl shadow-lg p-6 text-center hover:scale-105 transition transform`}>
//             <h2 className="text-3xl font-bold text-yellow-400">{item.value}</h2>
//             <p className="mt-2 text-lg">{item.title}</p>
//           </div>
//         ))}
//       </section>

//       {/* About Section */}
//       {/* <About /> */}

//       {/* Classes Section */}
//       {/* <Classes /> */}

//       {/* Admissions Section */}
//       {/* <Admissions /> */}

//       {/* Teachers Section */}
//       {/* <Teachers /> */}

//       {/* CTA Section */}
//       <section className={`${darkMode ? "bg-[#1e293b]" : "bg-blue-900"} text-center py-20 px-6`}>
//         <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">Be a Part of Our Journey</h2>
//         <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
//           Join Sarvodaya Public School and experience holistic education focused on knowledge, creativity, and leadership.
//         </p>
//         <a 
//           href="/contact"
//           className="px-8 py-4 font-bold rounded-lg bg-yellow-400 text-[#1E3A8A] hover:bg-yellow-300 shadow-lg transition duration-300"
//         >
//           Contact Us
//         </a>
//       </section>

//     </div>
//   );
// };

// export default Home;



// import React from "react";
// import About from "../Pages/About";
// import Classes from "../Pages/Classes";
// import Admissions from "../Pages/Admissions";
// import Teachers from "../Pages/Teachers";
// import { useTheme } from "../context/ThemeContext";
// import Notices from "./Notices";
// import Gallery from "./Gallery";

// const Home = () => {
//   const { theme, themes } = useTheme(); 

//   return (
//     <div className={`${themes[theme].background} ${themes[theme].text} transition-colors duration-500`}>
      
//       <section
//         className="relative h-screen flex items-center justify-center bg-cover bg-center"
//         style={{
//           backgroundImage:
//             "url('https://images.pexels.com/photos/207691/pexels-photo-207691.jpeg')",
//         }}
//       >
//         <div className="absolute inset-0 bg-black/60"></div>
//         <div className="relative text-center px-6">
//           <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-lg">
//             Welcome to{" "}
//             <span className="text-yellow-400">Sarvodaya Public School</span>
//           </h1>
//           <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto">
//             Nurturing young minds with quality education, values, and innovation
//             for a brighter tomorrow.
//           </p>
//           <a
//             href="/admissions"
//             className="px-8 py-4 font-bold rounded-lg bg-yellow-400 text-[#1E3A8A] hover:bg-yellow-300 shadow-lg transition duration-300"
//           >
//             Apply Now
//           </a>
//         </div>
//       </section>

    

      {/* About Section */}
      // <About />

      {/* Classes Section */}
      // <Classes />

      {/* Admissions Section */}
      {/* <Admissions /> */}

      {/* Teachers Section */}
      {/* <Teachers /> */}
      {/* <Notices/> */}
      {/* <Gallery/> */}

      {/* CTA Section */}
{/*      
    </div>
  );
};

export default Home; */}
 

import React, { useState } from "react";

const Home = () => {
  const [current, setCurrent] = useState();
  
  const images = [
  {
    url: "https://t4.ftcdn.net/jpg/07/99/05/97/360_F_799059788_9agV3otEoPEj2DynLK0SBju16TFOS3DP.jpg",
    heading: "Drink Pure, Live Pure",
    text: "Experience premium Mokshika Water Purify for your family’s health and happiness. Trusted by thousands for purity and taste.",
    btn: "View Products",
    btnLink: "/gallery",
  },
  {
    url: "https://img.waimaoniu.net/2587/2587-202309161038184157.jpg",
    heading: "Advanced Mokshika Water Purify Technology",
    text: "Modern Mokshika Water Purify with 99.99% purification. No compromise in safety, only fresh and clean water, every time.",
    btn: "Why Choose Us?",
    btnLink: "/about",
  },
  {
    url: "https://wetpurewater.com/wp-content/uploads/2019/07/water-filer-post.jpg",
    heading: "Expert Water Care",
    text: "Installation, maintenance, and service by experts. Hassle-free filter replacement—so you enjoy uninterrupted purity.",
    btn: "Book a Service",
    btnLink: "/contact",
  },
  {
    url: "https://static.vecteezy.com/system/resources/previews/028/659/711/non_2x/water-concept-background-fresh-clean-display-water-texture-details-ai-generative-free-photo.jpg",
    heading: "Your Trust, Our Promise",
    text: "Join the Mokshika Water Purify family and bring home the gift of clean water. 24x7 support, quick response, and real results!",
    btn: "See Gallery",
    btnLink: "/gallery",
  },
];
  return (
    <div className="w-full">
      <section className="relative w-full h-[calc(100vh-64px)] flex items-center justify-center overflow-hidden select-none transition-all duration-500">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`absolute top-0 left-0 w-full h-full flex items-center justify-center transition-opacity duration-1000
              ${idx === current ? "opacity-100 z-10" : "opacity-0 z-0"}
            `}
          >
            <img
              src={img.url}
              alt={img.heading}
              className="w-full h-full object-cover object-center brightness-90"
              draggable={false}
              style={{ minHeight: "400px", maxHeight: "100vh" }}
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent
                ${isLight ? "bg-gradient-to-t from-white/80 via-white/40 to-transparent" : ""}
                transition-all duration-500
              `}
            ></div>
            <div className="absolute z-20 max-w-2xl left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center p-4" data-aos="fade-up">
              <h1 className={headingClass}>{img.heading}</h1>
              <p className={textClass}>{img.text}</p>
              <button
                className={buttonClass}
                onClick={() => navigate(img.btnLink)}
              >
                {img.btn}
              </button>
            </div>
          </div>
        ))}
        {/* Arrow Buttons */}
        <button
          aria-label="Previous Slide"
          onClick={prevSlide}
          className="absolute left-4 md:left-12 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/80 hover:bg-blue-100 shadow-md text-blue-600 transition-all duration-200"
        >
          {/* <FaArrowLeft size={22} /> */}
        </button>
        <button
          aria-label="Next Slide"
          onClick={nextSlide}
          className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/80 hover:bg-blue-100 shadow-md text-blue-600 transition-all duration-200"
        >
          {/* <FaArrowRight size={22} /> */}
        </button>
        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2 z-30">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-3 h-3 rounded-full border-2 border-blue-500 transition-all duration-200 ${idx === current
                ? isLight
                  ? "bg-blue-600"
                  : "bg-blue-400"
                : isLight
                  ? "bg-white"
                  : "bg-gray-800"
                }`}
              aria-label={`Go to slide ${idx + 1}`}
            ></button>
          ))}
        </div>
      </section>
          </div>
  );
};

export default Home;
