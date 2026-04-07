import React from "react";
import { useTheme } from "../context/ThemeContext";

const About = () => {
  const { theme, themes } = useTheme();
  const currentTheme = themes[theme];

  return (
    <div className={`${currentTheme.background} ${currentTheme.text} transition-colors duration-500`}>
      
      {/* Hero Section */}
      <section
        className="relative text-center py-20 px-6 mt-20"
        style={{
          backgroundImage:
            "url('https://img.freepik.com/free-psd/back-school-facebook-cover-banner-template_106176-1210.jpg?semt=ais_incoming&w=740&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg text-white">
            About Sarvodaya Public School
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto drop-shadow text-white">
            Nurturing Young Minds with Knowledge, Discipline, and Creativity.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <img
          src="https://images.pexels.com/photos/2982449/pexels-photo-2982449.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
          alt="School Building"
          className="rounded-xl shadow-lg w-full object-cover"
        />
        <div>
          <h2 className="text-3xl font-bold mb-6">Welcome to Our School</h2>
          <p className="mb-4 leading-relaxed">
            At Sarvodaya Public School, we believe in providing quality education that blends academics with co-curricular excellence. Our vision is to create responsible citizens who can lead with knowledge and values.
          </p>
          <p className="mb-4 leading-relaxed">
            With a strong team of experienced faculty, modern classrooms, and innovative teaching methods, we focus on the holistic development of every student — nurturing not only their academic skills but also creativity, leadership, and moral values.
          </p>
          <a
            href="/admissions"
            className={`mt-4 inline-block font-semibold px-6 py-3 rounded-lg shadow transition ${
              currentTheme.accentBg
            } ${currentTheme.accentText} hover:opacity-90`}
          >
            Learn More →
          </a>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className={`py-16 px-6 ${currentTheme.sectionBg} ${currentTheme.text}`}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          {[
            {
              title: "Our Mission",
              desc: "To empower students with knowledge, skills, and values that prepare them for a successful future.",
            },
            {
              title: "Our Vision",
              desc: "To be a leading institution recognized for excellence in academics, innovation, and holistic development.",
            },
            {
              title: "Our Values",
              desc: "Discipline, integrity, respect, and a lifelong passion for learning are at the core of everything we do.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-xl shadow hover:shadow-lg transition ${currentTheme.cardBg} ${currentTheme.text}`}
            >
              <h3 className="text-xl font-bold mb-4 text-blue-500">{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {[
          { value: "1500+", label: "Students" },
          { value: "80+", label: "Teachers" },
          { value: "25+", label: "Years of Excellence" },
          { value: "100%", label: "Board Results" },
        ].map((stat, idx) => (
          <div key={idx}>
            <h3 className="text-4xl font-bold text-blue-500">{stat.value}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section className={`text-center py-12 px-6 ${currentTheme.sectionBg} ${currentTheme.text}`}>
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Be a Part of Our Journey</h2>
        <a
          href="/contact"
          className={`font-bold px-6 py-3 rounded-lg shadow transition ${currentTheme.accentBg} ${currentTheme.accentText} hover:opacity-90`}
        >
          Contact Us
        </a>
      </section>
    </div>
  );
};

export default About;
