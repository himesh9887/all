import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>MyApp</h2>

      <div>
        <Link to="/login" style={styles.link}>Login</Link>
        <Link to="/product" style={styles.link}>Product</Link>
        <Link to="/contact" style={styles.link}>Contact</Link>
        <Link to="/search" style={styles.link}>Search</Link>

        {token && (
          <button onClick={handleLogout} style={styles.button}>
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#222",
    color: "#fff"
  },
  logo: {
    margin: 0
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    marginRight: "20px",
    fontSize: "16px"
  },
  button: {
    padding: "6px 12px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "red",
    color: "#fff",
    borderRadius: "4px"
  }
};

export default Navbar;
