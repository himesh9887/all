import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme, themes } = useTheme();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Classes", path: "/classes" },
    { name: "Teachers", path: "/teachers" },
    { name: "Notices", path: "/notices" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact" },
    { name: "Admissions", path: "/admissions" },
  ];

  // Current theme colors from ThemeContext
  const currentTheme = themes[theme];

  return (
    <header
      className={`shadow-md sticky top-0 z-50 transition-colors duration-300 ${currentTheme.background} ${currentTheme.text}`}
    >
      {/* Top Bar */}
      <div
        className={`text-sm px-4 py-1 flex justify-between items-center ${currentTheme.accentBg} ${currentTheme.accentText}`}
      >
        <span>📞 +91-9876543210</span>
        <span>✉️ info@sarvodaya.edu</span>
      </div>

      {/* Navbar */}
      <div className="flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img
            src="https://img.freepik.com/free-vector/gradient-high-school-logo-design_23-2149626938.jpg"
            alt="School Logo"
            className="h-10 w-10 rounded-full"
          />
          <h1 className="text-lg md:text-xl font-bold">
            Sarvodaya Public School
          </h1>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="font-medium transition hover:opacity-80"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-3">
          {/* Register Button */}
          <a
            href="/admissions"
            className={`hidden md:block px-4 py-2 rounded-lg font-medium transition hover:opacity-90 ${currentTheme.accentBg} ${currentTheme.accentText}`}
          >
            Register Now
          </a>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className={`px-3 py-2 rounded-lg text-sm font-semibold transition hover:opacity-90 ${currentTheme.accentBg} ${currentTheme.accentText}`}
          >
            {theme === "light" ? "🌙 Dark" : theme === "dark" ? "💙 Blue" : "☀️ Light"}
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className={`md:hidden flex flex-col px-6 py-4 space-y-3 transition-all duration-300 ${currentTheme.background} ${currentTheme.text}`}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.path}
              className="font-medium hover:opacity-80"
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}

          <a
            href="/admissions"
            className={`px-4 py-2 rounded-lg text-center font-medium hover:opacity-90 ${currentTheme.accentBg} ${currentTheme.accentText}`}
            onClick={() => setMenuOpen(false)}
          >
            Register Now
          </a>
        </div>
      )}
    </header>
  );
};

export default Header;
