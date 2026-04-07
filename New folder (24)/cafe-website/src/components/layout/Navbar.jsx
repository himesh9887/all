import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);

  return (
    <nav
      className={`${
        dark ? "bg-[#0F172A]" : "bg-white"
      } py-4 sticky top-0 z-50 shadow-md`}
      style={{ paddingLeft: "1%", paddingRight: "1%" }}
    >
      <div className="flex justify-between items-center">

        {/* LEFT LOGO */}
        <h1
          className={`text-2xl font-bold ${
            dark ? "text-white" : "text-[#0F172A]"
          }`}
        >
          ☕ BrewCafe
        </h1>

        {/* DESKTOP MENU */}
        <ul
          className={`hidden md:flex gap-8 font-medium ${
            dark ? "text-white" : "text-black"
          }`}
        >
          <li><Link to="/">Home</Link></li>
          <li><Link to="/menu">Menu</Link></li>
          <li><Link to="/gallery">Gallery</Link></li>
          <li><Link to="/booking">Booking</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        {/* RIGHT BUTTONS */}
        <div className="hidden md:flex items-center gap-3">

          {/* LOGIN */}
          <Link
            to="/login"
            className="bg-[#020617] text-white px-4 py-1.5 rounded
            hover:bg-[#020617]/80 transition font-medium"
          >
            Login
          </Link>

          {/* DARK TOGGLE */}
          <button
            onClick={() => setDark(!dark)}
            className="bg-[#020617] text-white px-4 py-1.5 rounded
            hover:bg-[#020617]/80 transition font-medium"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>

        {/* MOBILE ICON */}
        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden text-2xl ${
            dark ? "text-white" : "text-black"
          }`}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div
          className={`md:hidden mt-4 rounded-lg p-4 space-y-4
          ${
            dark
              ? "bg-[#1E293B] text-white"
              : "bg-gray-100 text-black"
          }`}
        >
          <Link className="block" to="/">Home</Link>
          <Link className="block" to="/menu">Menu</Link>
          <Link className="block" to="/gallery">Gallery</Link>
          <Link className="block" to="/booking">Booking</Link>
          <Link className="block" to="/contact">Contact</Link>

          <div className="flex justify-between pt-4 border-t">

            <Link
              to="/login"
              className="bg-[#020617] text-white px-3 py-1 rounded"
            >
              Login
            </Link>

            <button
              onClick={() => setDark(!dark)}
              className="bg-[#020617] text-white px-3 py-1 rounded"
            >
              Dark
            </button>

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
