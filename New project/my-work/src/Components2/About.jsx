import React from "react";
import Home from "./Home";

const About = () => {
  const newsData = [
    {
      img: "https://www.gyanvihar.org/uploads/nirf_2025_ebccce9395.png",
      tag: "News",
      title:
        "Suresh Gyan Vihar University Achieves NIRF Ranking for the 5th Consecutive Year",
      link: "https://www.gyanvihar.org/sgvu-nirf-ranking-2025",
    },
    {
      img: "https://www.gyanvihar.org/uploads/bfr_therapy_jaipur_ce8a534c7e.jpg",
      tag: "News",
      title:
        "Certified BFR Therapy at SGVU | Smarter Safer Stronger Revolutionize Your Recovery",
      link: "#",
    },
    {
      img: "https://www.gyanvihar.org/uploads/mb1_498c17ce76.webp",
      tag: "News",
      title: "SGVU | Virtual Labs Nodal Center",
      link: "#",
    },
  ];

  return (
    <div className="px-6 py-12">
      {/* Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-[#1a2740]">Gyan Vihar Today</h2>
        <p className="text-gray-600">The latest news from Gyan Vihar</p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {newsData.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-60 object-cover"
            />
            <div className="p-4">
              <span className="text-sm text-gray-500">{item.tag}</span>
              <h3 className="text-lg font-semibold mt-2 line-clamp-2">
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600"
                >
                   <About />
                   <Home/>
                  {item.title}
                </a>
              </h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
