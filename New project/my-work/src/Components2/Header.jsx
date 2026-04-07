import React, { useState } from "react";
import { FaChevronDown, FaSearch, FaBars, FaTimes, FaEnvelope } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationVisible, setNotificationVisible] = useState(true);

  // Instead of 15+ states, use one object
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (menu) => {
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 font-sans">
      {/* Top Nav */}
      <div className="bg-blue-900 text-white py-2 px-4 flex flex-wrap justify-between items-center text-sm">
        <div className="flex items-center space-x-2">
          <span className="bg-red-500 text-white px-2 py-1 rounded-md font-bold cursor-pointer">
            Toll Free: 18003094545
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="text-white hover:underline cursor-pointer">
            <FaEnvelope className="inline mr-1" /> admissions@mygyanvihar.com
          </span>
        </div>
      </div>

      {/* Main Header */}
      <div className="py-4 px-4 flex items-center justify-between bg-[#f8f9fa] border-b border-blue-900">
        {/* Logo */}
        <img
          src="https://www.gyanvihar.org/uploads/sgvu_join_logo_dcc9e2280a.png"
          alt="logo"
          className="h-10"
        />

        {/* Right */}
        <div className="flex items-center space-x-4">
          <FaSearch
            className="text-blue-900 cursor-pointer text-xl"
            onClick={() => setSearchOpen(!searchOpen)}
          />
          {searchOpen && (
            <input
              type="text"
              placeholder="Search..."
              className="absolute right-0 top-full mt-2 w-64 p-2 border border-gray-300 rounded bg-white text-blue-900"
            />
          )}
          <span className="bg-blue-900 text-white px-4 py-2 rounded cursor-pointer">
            Apply Now
          </span>
          <FaBars
            className="md:hidden text-blue-900 text-2xl cursor-pointer"
            onClick={() => setMenuOpen(true)}
          />
        </div>
      </div>

      {/* Notification */}
      {notificationVisible && (
        <div className="bg-gray-100 py-2 px-4 text-gray-700 relative text-sm overflow-hidden whitespace-nowrap">
          <div className="inline-block animate-marquee-once font-bold">
            Important notification regarding students fee, Ph.D Admissions-July 2025
          </div>
          <FaTimes
            className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500"
            onClick={() => setNotificationVisible(false)}
          />
        </div>
      )}

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-0 right-0 w-3/4 h-full bg-white shadow-lg z-50 p-4 overflow-y-auto md:hidden">
          <FaTimes
            className="text-blue-900 text-2xl cursor-pointer mb-4"
            onClick={() => setMenuOpen(false)}
          />

          <ul className="space-y-2 font-semibold text-blue-900">
            {/* Example of Accordion */}
            <li>
              <span
                className="flex justify-between px-3 py-2 cursor-pointer hover:bg-blue-900 hover:text-white"
                onClick={() => toggleMenu("admissions")}
              >
                Admissions{" "}
                <FaChevronDown
                  className={`ml-1 transform ${openMenus["admissions"] ? "rotate-180" : ""}`}
                />
              </span>
              {openMenus["admissions"] && (
                <ul className="pl-6 space-y-1">
                  {[
                    "B.Tech. CSE - AI & ML",
                    "B.Tech. CSE - Cyber Security",
                    "MBA - Finance",
                    "BBA - Marketing"
                  ].map((txt) => (
                    <li key={txt} className="hover:bg-blue-900 hover:text-white px-2 py-1 cursor-pointer">
                      {txt}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
