import React from "react";
import Navbar from "./Navbar";   // 👈 ye line missing thi
import Footer from "./Footer";   // agar footer use kar rahe ho

const Layout = ({ children }) => {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
};

export default Layout;
