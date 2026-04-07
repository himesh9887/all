import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

const Footer = () => {
  const { theme, themes } = useTheme();
  const currentTheme = themes[theme];

  return (
    <footer className={`${currentTheme.background} ${currentTheme.text} transition-colors duration-500`}>
      
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* School Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Sarvodaya Public School</h2>
          <p className="text-gray-300">
            Nurturing young minds with knowledge, discipline, and values for a brighter tomorrow.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {[
              { name: "Home", path: "/" },
              { name: "About Us", path: "/about" },
              { name: "Admissions", path: "/admissions" },
              { name: "Classes", path: "/classes" },
              { name: "Teachers", path: "/teachers" },
              { name: "Notices", path: "/notices" },
              { name: "Gallery", path: "/gallery" },
              { name: "Contact", path: "/contact" },
            ].map((link) => (
              <li key={link.name}>
                <a
                  href={link.path}
                  className="hover:text-yellow-400 transition-colors duration-300"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Us</h3>
          <p className="text-gray-300">Sarvodaya Public School</p>
          <p className="text-gray-300">Main Road, Your City, India</p>
          <p className="text-gray-300 mt-2">📞 +91 98765 43210</p>
          <p className="text-gray-300">📧 info@sarvodaya.edu</p>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4">
            {[FaFacebook, FaTwitter, FaInstagram, FaLinkedin].map((Icon, idx) => (
              <a
                key={idx}
                href="#"
                className="text-gray-300 hover:text-yellow-400 transition-colors duration-300 text-xl"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={`text-center py-4 border-t border-gray-700 text-gray-400 text-sm`}>
        © {new Date().getFullYear()} Sarvodaya Public School. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
