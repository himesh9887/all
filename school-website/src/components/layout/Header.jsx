// src/components/layout/Header.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "About", to: "/about" },
  { name: "Academics", to: "/academics" },
  { name: "Faculty", to: "/faculty" },
  { name: "Gallery", to: "/gallery" },
  { name: "Notices", to: "/notices" },
  { name: "Admissions", to: "/admissions" },
  { name: "Contact", to: "/contact" },
];

export default function Header() {
  // ✅ theme from context (single source of truth)
  const { theme, toggleTheme } = useTheme();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const searchRef = useRef(null);
  const inputRef = useRef(null);
  const loc = useLocation();

  // close mobile menu & search on route change
  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [loc.pathname]);

  // shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // keyboard handlers (Escape)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // lock body scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // close search when clicking/tapping outside the popover
  useEffect(() => {
    function handlePointerDown(e) {
      if (!searchOpen) return;
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
    }
    if (searchOpen) {
      document.addEventListener("pointerdown", handlePointerDown);
    }
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [searchOpen]);

  // when search opens, focus the input
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    }
  }, [searchOpen]);

  const Logo = () => (
    <img
      src="https://i.pinimg.com/736x/0e/7a/ac/0e7aacf9e370bf9a2a10dea38018c310.jpg"
      alt="School logo"
      onError={(e) => (e.currentTarget.src = "/vite.svg")}
      className="h-12 w-12 object-contain rounded-md"
    />
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-200 ${
        scrolled ? "backdrop-blur-sm shadow-md" : "backdrop-blur-sm"
      }`}
    >
      {/* Top slim bar */}
      <div className="bg-gradient-to-r from-sky-600 to-sky-500 text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-8">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-2">
              Main Road, Your City
            </span>

            <a
              href={`tel:+919876543210`}
              className="flex items-center gap-2 hover:underline"
            >
              +91 98765 43210
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 px-2 py-0.5 rounded bg-white/20">
              Admissions Open
            </span>
          </div>
        </div>
      </div>

      {/* Main nav row */}
      <div className="bg-white dark:bg-slate-900 border-b border-gray-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between">
            {/* Left: hamburger (mobile) + logo */}
            <div className="flex items-center gap-3">
              {/* Mobile hamburger on left */}
              <button
                className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-600 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-800 focus:outline-none"
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                aria-label="Toggle menu"
                onClick={() => setMobileOpen((o) => !o)}
              >
                {mobileOpen ? (
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                ) : (
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                )}
              </button>

              <Link
                to="/"
                className="flex items-center gap-3"
                aria-label="City School home"
              >
                
                <div className="hidden sm:block">
                  <div className="text-lg font-extrabold text-sky-600 dark:text-sky-400">
                    SPS
                  </div>
                  <div className="text-[11px] text-gray-500 dark:text-gray-300 -mt-0.5">
                    Nursery — Class 10
                  </div>
                </div>
              </Link>
            </div>

            {/* Center: navigation (desktop) */}
            <nav
              className="hidden lg:flex items-center gap-1"
              aria-label="Primary"
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `relative px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      isActive
                        ? "text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-slate-800/40 shadow-sm"
                        : "text-gray-700 dark:text-gray-300 hover:text-sky-600 dark:hover:text-sky-300"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              {/* Search toggle + popover */}
              <div className="relative" ref={searchRef}>
                <button
                  onClick={() => setSearchOpen((s) => !s)}
                  aria-expanded={searchOpen}
                  aria-haspopup="true"
                  aria-label="Search"
                  className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-slate-800 focus:outline-none"
                >
                  <svg
                    className="h-5 w-5 text-gray-600 dark:text-gray-200"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                    />
                  </svg>
                </button>

                {searchOpen && (
                  <div
                    className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-md shadow-lg p-2 z-50"
                    role="dialog"
                    aria-label="Search"
                  >
                    <input
                      ref={inputRef}
                      autoFocus
                      onKeyDown={(e) => {
                        if (e.key === "Enter") setSearchOpen(false);
                      }}
                      className="w-full px-3 py-2 bg-transparent text-sm outline-none"
                      placeholder="Search notices, events, teachers..."
                      aria-label="Search the site"
                    />
                    <div className="mt-2 text-xs text-gray-500">
                      Press Enter or click outside to close.
                    </div>
                  </div>
                )}
              </div>

              {/* Theme toggle */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle theme"
                className="p-2 rounded-md border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-gray-50 dark:hover:bg-slate-700 focus:outline-none"
                title="Toggle theme"
              >
                {theme === "dark" ? (
                  <svg
                    className="h-5 w-5 text-yellow-400"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M10 4.5a.75.75 0 01.75-.75h0A.75.75 0 0111.5 4.5V5.25a.75.75 0 01-1.5 0V4.5zM10 14.75a.75.75 0 01.75.75v.75a.75.75 0 01-1.5 0v-.75a.75.75 0 01.75-.75zM4.5 10a.75.75 0 01-.75-.75h-.75a.75.75 0 010-1.5h.75A.75.75 0 014.5 10zM17.25 10a.75.75 0 01-.75.75h-.75a.75.75 0 010-1.5h.75a.75.75 0 01.75.75zM6.22 6.22a.75.75 0 010-1.06l.53-.53a.75.75 0 011.06 1.06l-.53.53a.75.75 0 01-1.06 0zM13.22 13.22a.75.75 0 010-1.06l.53-.53a.75.75 0 011.06 1.06l-.53.53a.75.75 0 01-1.06 0zM6.22 13.78a.75.75 0 01-1.06 0l-.53-.53a.75.75 0 011.06-1.06l.53.53a.75.75 0 010 1.06zM13.22 6.78a.75.75 0 01-1.06 0l-.53-.53a.75.75 0 011.06-1.06l.53.53a.75.75 0 010 1.06z" />
                  </svg>
                ) : (
                  <svg
                    className="h-5 w-5 text-gray-800 dark:text-gray-100"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8 8 0 0010.586 10.586z" />
                  </svg>
                )}
              </button>

              {/* Apply CTA (desktop only) */}
              <NavLink
                to="/admissions"
                className="hidden md:inline-flex items-center px-3 py-2 rounded-md bg-sky-600 text-white text-sm font-semibold hover:bg-sky-700"
              >
                Apply Now
              </NavLink>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile drawer (LEFT side) */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        {/* backdrop */}
        <div
          className={`absolute inset-0 bg-black/40 transition-opacity ${
            mobileOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMobileOpen(false)}
        />

        {/* left drawer */}
        <aside
          className={`absolute left-0 top-0 h-200 w-80 bg-white dark:bg-slate-900 shadow-xl p-4 overflow-auto transform transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <Link
              to="/"
              className="flex items-center gap-3"
              onClick={() => setMobileOpen(false)}
            >
            
              <div>
                <div className="text-sm font-bold text-sky-600 dark:text-sky-400">
                  SPS
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-300">
                  Nursery – 10th
                </div>
              </div>
            </Link>

            <button
              onClick={() => setMobileOpen(false)}
              className="p-2 rounded-md focus:outline-none"
            >
              <svg
                className="h-6 w-6 text-gray-700 dark:text-gray-200"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <nav className="space-y-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md ${
                    isActive
                      ? "bg-sky-50 dark:bg-slate-800 text-sky-700 dark:text-sky-300 font-semibold"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-800"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          <div className="mt-6 border-t border-gray-100 dark:border-slate-800 pt-4">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
            >
              +91 98765 43210
            </a>

            <Link
              to="/admissions"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex w-full items-center justify-center px-4 py-2 bg-sky-600 text-white rounded-md"
            >
              Apply Now
            </Link>
          </div>
        </aside>
      </div>
    </header>
  );
}
