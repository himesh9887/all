import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import "./index.css";

import Home from "./pages/Home";
import About from "./pages/About";
import Academics from "./pages/Academics";
import Faculty from "./pages/Faculty";
import Gallery from "./pages/Gallery";
import Notices from "./pages/Notices";
import Admissions from "./pages/Admissions";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Header />

      <main className="pt-16 flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/notices" element={<Notices />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />

      {/* ✅ Floating Call + WhatsApp Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        {/* WhatsApp */}
  {/* ✅ OFFICIAL WhatsApp Floating Button */}<a
  href="https://wa.me/919876543210?text=Hello%20I%20want%20to%20enquire%20about%20admissions"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Chat on WhatsApp"
  className="
    fixed bottom-24 right-6 z-50
    h-14 w-14
    flex items-center justify-center
    rounded-full
    bg-[#25D366]
    text-white
    shadow-[0_8px_20px_rgba(37,211,102,0.45)]
    hover:bg-[#1ebe5b]
    hover:scale-110
    transition-all duration-300
  "
>
  <i className="fa-brands fa-whatsapp text-2xl"></i>
</a>



        {/* Call */}
        <a
          href="tel:+919876543210"
          className="h-14 w-14 rounded-full bg-sky-600 flex items-center justify-center shadow-lg hover:scale-105 transition"
          aria-label="Call"
        >
          <svg
            className="h-7 w-7 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 5a2 2 0 012-2h2.5a1 1 0 01.9.55l1.6 3.3a1 1 0 01-.2 1.1L8.5 9.5c.9 1.9 2.5 3.5 4.4 4.4l1.6-1.3a1 1 0 011.1-.2l3.3 1.6a1 1 0 01.6.9V19a2 2 0 01-2 2h-1C8.8 21 3 15.2 3 8V5z"
            />
          </svg>
        </a>
      </div>
    </div>
  );
}
