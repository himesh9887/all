import React from "react";

const Contact = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section
        className="text-center py-20 px-6 text-white"
        style={{
          backgroundColor: "blue",
          backgroundImage: "url('/contact-banner.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          Contact Us
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto drop-shadow">
          We are here to assist you with any queries related to admissions,
          academics, or school activities.
        </p>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16 px-6 bg-[#F9FAFB]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-bold text-[#166534] mb-6">
              Get in Touch
            </h2>
            <p className="text-gray-600 mb-4">
              Feel free to reach out to us for any inquiries or information.
            </p>
            <ul className="space-y-4 text-gray-700">
              <li>
                <strong className="text-[#22C55E]">📍 Address:</strong>{" "}
                Sarvodaya Public School, Main Road, Your City, India
              </li>
              <li>
                <strong className="text-[#22C55E]">📞 Phone:</strong> +91
                98765 43210
              </li>
              <li>
                <strong className="text-[#22C55E]">📧 Email:</strong>{" "}
                info@sarvodaya.edu
              </li>
            </ul>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-[#166534] mb-6">
              Send Us a Message
            </h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#22C55E]"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#22C55E]"
                required
              />
              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#22C55E]"
                required
              ></textarea>
              <button
                type="submit"
                className="bg-[#22C55E] text-white px-6 py-3 rounded-lg shadow hover:bg-green-500"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-6">
        <h2 className="text-3xl font-bold text-[#166534] text-center mb-6">
          Find Us on Map
        </h2>
        <div className="max-w-5xl mx-auto">
          <iframe
            title="School Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609965728!2d72.74109925298242!3d19.082197839630875!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b63f43b2c9d1%3A0xb60d3ef1e9d6d54!2sSchool!5e0!3m2!1sen!2sin!4v1632139878451!5m2!1sen!2sin"
            width="100%"
            height="400"
            allowFullScreen=""
            loading="lazy"
            className="rounded-lg shadow-md"
          ></iframe>
        </div>
      </section>
    </div>
  );
};

export default Contact;
