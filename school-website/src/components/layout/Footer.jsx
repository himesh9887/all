// src/components/layout/Footer.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const [email, setEmail] = useState("");

  function submitNewsletter(e) {
    e.preventDefault();
    // demo behaviour — hook this to your API later
    console.log("Newsletter signup:", email);
    setEmail("");
    alert("Thanks — we received your email (demo).");
  }

  const schoolEmail = "school.city.example@gmail.com";
  const phone = "+91 98765 43210";
  const address = "Main Road, Your City, 123456";

  return (
    <footer className="bg-slate-900 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1: Brand + contact */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/assets/logo.png"
                alt="SPS logo"
                onError={(e) => (e.currentTarget.src = "/vite.svg")}
                className="h-10 w-10 object-contain rounded"
              />
              <div>
                <div className="font-bold text-lg">SPS — City School</div>
                <div className="text-sm text-slate-300">Nursery — Class 10</div>
              </div>
            </Link>

            <div className="mt-4 text-sm text-slate-300 space-y-2">
              <div>
                <span className="font-medium text-slate-200">Address: </span>
                <span>{address}</span>
              </div>

              <div>
                <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:underline">
                  {phone}
                </a>
              </div>

              <div>
                <a href={`mailto:${schoolEmail}`} className="hover:underline">
                  {schoolEmail}
                </a>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-3">
              {/* Social icons */}
              <a
                href="#"
                aria-label="School Facebook"
                title="Facebook"
                className="p-2 rounded bg-white/5 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M22 12a10 10 0 10-11.5 9.9v-7H8v-3h2.5V9.2c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12H20l-1.5 3.9h-2.3v7A10 10 0 0022 12z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="School Instagram"
                title="Instagram"
                className="p-2 rounded bg-white/5 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.5A4.5 4.5 0 1016.5 13 4.5 4.5 0 0012 8.5zM18.5 7a1 1 0 11-1-1 1 1 0 011 1z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="School X / Twitter"
                title="X / Twitter"
                className="p-2 rounded bg-white/5 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-sky-400"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M22 5.8c-.6.3-1.3.5-2 .6a3.6 3.6 0 001.6-2 7.2 7.2 0 01-2.3.9A3.6 3.6 0 0016.5 4c-2 0-3.6 1.8-3.2 3.7-2.6-.1-5-1.4-6.5-3.3A3.5 3.5 0 004.6 8c0 1.3.6 2.5 1.6 3.2-.5 0-1-.1-1.4-.4 0 1.6 1.1 3 2.7 3.3a3.6 3.6 0 01-1 .1c-.2 0-.5 0-.7-.1.5 1.6 2 2.7 3.7 2.7A7.3 7.3 0 013 18.6a10.3 10.3 0 005.6 1.6c6.7 0 10.4-5.5 10.4-10.3v-.5c.7-.5 1.2-1.2 1.6-1.9-.6.3-1.3.6-2 .7z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick links */}
          <div>
            <h4 className="font-semibold text-slate-200">Quick links</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:underline">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:underline">About</Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:underline">Admissions</Link>
              </li>
              <li>
                <Link to="/notices" className="hover:underline">Notices</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:underline">Gallery</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:underline">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Useful */}
          <div>
            <h4 className="font-semibold text-slate-200">Useful</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              <li><a href="#" className="hover:underline">Academic Calendar</a></li>
              <li><a href="#" className="hover:underline">Fee Structure</a></li>
              <li><a href="#" className="hover:underline">School Prospectus</a></li>
              <li><a href="#" className="hover:underline">Transport</a></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="font-semibold text-slate-200">Join our newsletter</h4>
            <p className="mt-2 text-sm text-slate-300">Get updates on admissions, events and notices.</p>

            <form onSubmit={submitNewsletter} className="mt-3 flex gap-2">
              <label htmlFor="newsletter" className="sr-only">Your email</label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder="your@email.com"
                className="flex-1 px-3 py-2 rounded bg-white/5 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-sky-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="px-4 py-2 rounded bg-sky-600 hover:bg-sky-700 text-white font-semibold focus:outline-none focus:ring-2 focus:ring-sky-300"
              >
                Subscribe
              </button>
            </form>

            <div className="mt-4 text-xs text-slate-400">
              <div><strong>Phone:</strong> <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:underline">{phone}</a></div>
              <div className="mt-1"><strong>Email:</strong> <a href={`mailto:${schoolEmail}`} className="hover:underline">{schoolEmail}</a></div>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="mt-8 border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-slate-400">
            © {new Date().getFullYear()} SPS — City School. All rights reserved.
          </div>

          <div className="text-sm text-slate-400 flex items-center gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms</a>
            <span className="hidden md:inline"> • </span>
            <span className="text-xs">Built with ❤️ using React & Tailwind.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
