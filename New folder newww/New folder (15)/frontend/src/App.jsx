import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Product from "./components/Product";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import Search from "./components/Search";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/search" element={<Search />} />
      </Routes>
    </>
  );
};

export default App;
