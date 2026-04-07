import React from "react";
import { useTheme } from "../context/ThemeContext";

const Teachers = () => {
  const { theme, themes } = useTheme();
  const currentTheme = themes[theme];

  const teachers = [
    {
      name: "Anjali Sharma",
      subject: "Mathematics",
      exp: "10 Years",
      img: "/teacher1.jpg",
    },
    {
      name: "Ravi Verma",
      subject: "Science",
      exp: "8 Years",
      img: "/teacher2.jpg",
    },
    {
      name: "Pooja Mehta",
      subject: "English",
      exp: "6 Years",
      img: "/teacher3.jpg",
    },
    {
      name: "Suresh Yadav",
      subject: "Social Studies",
      exp: "12 Years",
      img: "/teacher4.jpg",
    },
    {
      name: "Ajay Kumar",
      subject: "Computer Science",
      exp: "5 Years",
      img: "/teacher5.jpg",
    },
  ];

  return (
    <div
      className={`${currentTheme.background} ${currentTheme.text} transition-colors duration-500`}
    >
      {/* Hero Section */}
      <section
        className="relative text-center py-20 px-6"
        style={{
          backgroundImage: "url('/teacher-banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg text-white">
            Our Dedicated Teachers
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto drop-shadow text-white">
            The heart of Sarvodaya Public School is our experienced and
            passionate team of teachers who inspire and guide students every
            day.
          </p>
        </div>
      </section>

      {/* Teachers Grid */}
      <section className={`py-16 px-6 ${currentTheme.sectionBg}`}>
        <h2 className="text-3xl font-bold text-center mb-10 text-blue-500">
          Meet Our Faculty
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {teachers.map((teacher, idx) => (
            <div
              key={idx}
              className={`
                relative flex flex-col items-center bg-white dark:bg-[#1a2740] rounded-2xl shadow-lg overflow-hidden
                transform transition-all duration-300 hover:scale-105 hover:shadow-2xl
              `}
            >
              {/* Teacher Image */}
              <div className="w-full h-56 overflow-hidden rounded-t-2xl">
                <img
                  src={teacher.img}
                  alt={teacher.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
              </div>

              {/* Card Content */}
              <div className="p-6 text-center flex flex-col items-center">
                <h3 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                  {teacher.name}
                </h3>
                <p className="text-gray-500 dark:text-gray-300">
                  {teacher.subject}
                </p>
                <p className="text-sm text-gray-400 mt-1">{teacher.exp}</p>

                {/* Learn More Button */}
                <a
                  href={`/teachers/${teacher.name
                    .toLowerCase()
                    .replace(" ", "-")}`}
                  className="mt-4 px-5 py-2 rounded-full bg-blue-600 text-white font-semibold text-sm shadow-md transition duration-300 hover:bg-blue-700 hover:shadow-lg"
                >
                  View Profile
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section
        className={`text-center py-12 px-6 ${currentTheme.accentBg} ${currentTheme.accentText}`}
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Inspiring Minds, Shaping Futures
        </h2>
        <a
          href="/admissions"
          className={`font-bold px-6 py-3 rounded-lg shadow transition ${currentTheme.buttonBg} ${currentTheme.buttonText} hover:opacity-90`}
        >
          Enroll Your Child Today
        </a>
      </section>
    </div>
  );
};

export default Teachers;
