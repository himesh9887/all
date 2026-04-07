// src/context/ThemeContext.jsx
import React, { createContext, useState, useContext, useEffect } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Available themes (background, text, button colors)
  const themes = {
    light: {
      name: "light",
      background: "bg-white",
      text: "text-[#1a2740]",
      button: "bg-blue-600 text-white hover:bg-blue-700",
    },
    dark: {
      name: "dark",
      background: "bg-[#1a2740]",
      text: "text-white",
      button: "bg-blue-600 text-white hover:bg-blue-700",
    },
  };

  // Load saved theme from localStorage OR default "light"
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved) return saved;
    }
    return "light";
  });

  // Apply theme to <html> + save to localStorage
  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Toggle between light <-> dark
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook for easy usage
export const useTheme = () => useContext(ThemeContext);


