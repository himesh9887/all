import React from "react";
import { useTheme } from "../context/ThemeContext";

const Classes = () => {
  const { theme, themes } = useTheme();
  const currentTheme = themes[theme];

  const classes = [
    { name: "Class 1", desc: "Foundation learning with focus on basic literacy, numeracy & creativity.", img: "/class1.jpg" },
    { name: "Class 2", desc: "Building confidence with reading, writing, and simple mathematics.", img: "/class2.jpg" },
    { name: "Class 3", desc: "Strengthening language, logical thinking, and early science concepts.", img: "/class3.jpg" },
    { name: "Class 4", desc: "Expanding knowledge with group activities and digital learning tools.", img: "/class4.jpg" },
    { name: "Class 5", desc: "Preparing for upper primary with focus on leadership & teamwork.", img: "/class5.jpg" },
    { name: "Class 6", desc: "Introduction to advanced subjects and skill-based learning.", img: "/class6.jpg" },
    { name: "Class 7", desc: "Balanced academics and co-curricular activities for holistic growth.", img: "/class7.jpg" },
    { name: "Class 8", desc: "Strengthening knowledge for board-level preparation.", img: "/class8.jpg" },
    { name: "Class 9", desc: "Strong foundation for Class 10 board examinations.", img: "/class9.jpg" },
    { name: "Class 10", desc: "Focused board exam preparation & career guidance.", img: "/class10.jpg" },
  ];

  return (
    <div className={`${currentTheme.background} ${currentTheme.text} transition-colors duration-500`}>

      {/* Hero Section */}
      <section
        className="relative text-center py-20 px-6"
        style={{
          backgroundImage: "url('/classes-banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg text-white">
            Classes at Sarvodaya Public School
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto drop-shadow text-white">
            Quality education from Class 1 to 10 with modern teaching methods and experienced faculty.
          </p>
        </div>
      </section>

      {/* Classes Grid */}
      <section className={`py-16 px-6 ${currentTheme.sectionBg}`}>
        <h2 className="text-3xl font-bold text-center mb-10">{`Explore Our Classes`}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {classes.map((cls, idx) => (
            <div
              key={idx}
              className={`rounded-xl shadow-md hover:shadow-xl hover:scale-[1.02] transition transform overflow-hidden flex flex-col ${currentTheme.cardBg} ${currentTheme.text}`}
            >
              <img src={cls.img} alt={cls.name} className="w-full h-40 object-cover" />
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-2">{cls.name}</h3>
                <p className="flex-1">{cls.desc}</p>
                <a
                  href={`/classes/${cls.name.toLowerCase().replace(" ", "-")}`}
                  className={`mt-4 inline-block font-semibold underline transition ${currentTheme.accentText} hover:opacity-90`}
                >
                  View Details →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className={`text-center py-12 px-6 ${currentTheme.sectionBg}`}>
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Enroll Your Child?</h2>
        <a
          href="/admissions"
          className={`font-bold px-6 py-3 rounded-lg shadow transition ${currentTheme.accentBg} ${currentTheme.accentText} hover:opacity-90`}
        >
          Apply for Admission
        </a>
      </section>

    </div>
  );
};

export default Classes;
