import React from "react";

const Admissions = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section
        className="text-center py-20 px-6 text-white"
        style={{
          backgroundColor: "blue",
          backgroundImage: "url('https://resources.edunexttechnologies.com/web-data/montfortroorkee/img/principal-Img.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          Admissions at Sarvodaya Public School
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto drop-shadow">
          Join a community of learners from Class 1 to 10 with world-class
          education, values, and opportunities.
        </p>
      </section>

      {/* Admission Process */}
      <section className="py-16 px-6 bg-[#F9FAFB]">
        <h2 className="text-3xl font-bold text-[#166534] text-center mb-10">
          Admission Process
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg text-center border border-green-100">
            <span className="text-4xl font-bold text-[#22C55E]">1</span>
            <h3 className="text-xl font-semibold text-[#166534] mt-3">
              Application
            </h3>
            <p className="text-gray-600 mt-2">
              Fill out the admission form with student and parent details.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg text-center border border-green-100">
            <span className="text-4xl font-bold text-[#22C55E]">2</span>
            <h3 className="text-xl font-semibold text-[#166534] mt-3">
              Interaction
            </h3>
            <p className="text-gray-600 mt-2">
              Attend an interaction session with teachers and principal.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg text-center border border-green-100">
            <span className="text-4xl font-bold text-[#22C55E]">3</span>
            <h3 className="text-xl font-semibold text-[#166534] mt-3">
              Confirmation
            </h3>
            <p className="text-gray-600 mt-2">
              Secure admission by submitting required documents & fees.
            </p>
          </div>
        </div>
      </section>

      {/* Admission Form */}
      <section className="py-16 px-6 max-w-4xl mx-auto bg-white">
        <h2 className="text-3xl font-bold text-[#166534] text-center mb-10">
          Admission Form
        </h2>
        <form className="bg-[#F9FAFB] p-8 rounded-xl shadow space-y-6">
          {/* Student Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Student Full Name
            </label>
            <input
              type="text"
              placeholder="Enter student's full name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#22C55E] focus:outline-none"
            />
          </div>

          {/* Parent Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Parent/Guardian Name
            </label>
            <input
              type="text"
              placeholder="Enter parent's name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#22C55E] focus:outline-none"
            />
          </div>

          {/* Class Selection */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Applying for Class
            </label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#22C55E] focus:outline-none">
              <option>Select Class</option>
              {Array.from({ length: 10 }, (_, i) => (
                <option key={i} value={`Class ${i + 1}`}>
                  Class {i + 1}
                </option>
              ))}
            </select>
          </div>

          {/* Contact */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Contact Number
            </label>
            <input
              type="tel"
              placeholder="Enter mobile number"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#22C55E] focus:outline-none"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Address
            </label>
            <textarea
              rows="3"
              placeholder="Enter full address"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#22C55E] focus:outline-none"
            ></textarea>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-[#22C55E] text-white font-bold py-3 rounded-lg shadow hover:bg-green-500"
          >
            Submit Application
          </button>
        </form>
      </section>

      {/* CTA Section */}
      <section className="bg-[#166534] text-white text-center py-12 px-6">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Admissions Open for 2025-26 Session
        </h2>
        <a
          href="/contact"
          className="bg-[#22C55E] text-white font-bold px-6 py-3 rounded-lg shadow hover:bg-green-500"
        >
          Contact School Office
        </a>
      </section>
    </div>
  );
};

export default Admissions;
