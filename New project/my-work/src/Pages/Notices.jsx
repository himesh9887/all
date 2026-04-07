import React from "react";
import { useTheme } from "../context/ThemeContext";

const Notices = () => {
  const { theme, themes } = useTheme();
  const currentTheme = themes[theme];

  const notices = [
    {
      date: "15 Sep 2025",
      title: "Half-Yearly Examination Schedule",
      desc: "Exams will start from 25th September. Detailed timetable has been shared with students.",
    },
    {
      date: "10 Sep 2025",
      title: "Teacher-Parent Meeting",
      desc: "A meeting with parents will be held on 18th September to discuss student progress.",
    },
    {
      date: "05 Sep 2025",
      title: "Teachers' Day Celebration",
      desc: "Special program was organized by students to honor our teachers.",
    },
    {
      date: "01 Sep 2025",
      title: "Admission Open for 2025-26",
      desc: "Admissions are now open for Nursery to Class 10. Apply before 30th September.",
    },
  ];

  return (
    <div className={`${currentTheme.background} ${currentTheme.text} transition-colors duration-500`}>
      
      {/* Hero Section */}
      <section
        className="relative text-center py-20 px-6"
        style={{
          backgroundImage: "url('/notice-banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg text-white">
            School Notices
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto drop-shadow text-white">
            Stay updated with the latest announcements and events from Sarvodaya Public School.
          </p>
        </div>
      </section>

      {/* Notice Cards */}
      <section className={`py-16 px-6 ${currentTheme.sectionBg}`}>
        <h2 className="text-3xl font-bold text-center mb-10 text-blue-500">Latest Announcements</h2>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {notices.map((notice, idx) => (
            <div
              key={idx}
              className={`relative bg-white dark:bg-[#1a2740] rounded-2xl shadow-lg p-6 flex flex-col justify-between transition-transform transform hover:scale-[1.03] hover:shadow-2xl`}
            >
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-300">{notice.date}</p>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mt-1">{notice.title}</h3>
                <p className="text-gray-700 dark:text-gray-300 mt-2">{notice.desc}</p>
              </div>
              <span className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-xs shadow">
                New
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={`text-center py-12 px-6 ${currentTheme.accentBg} ${currentTheme.accentText}`}>
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Want to Stay Updated?</h2>
        <a
          href="/contact"
          className={`font-bold px-6 py-3 rounded-lg shadow transition ${currentTheme.buttonBg} ${currentTheme.buttonText} hover:opacity-90`}
        >
          Contact School Office
        </a>
      </section>
    </div>
  );
};

export default Notices;
