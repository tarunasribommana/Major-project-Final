// src/components/Navbar.js
import React from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const linkStyle = {
    textDecoration: "none",
    color: "#fff",
    fontWeight: "600",
    padding: "10px 20px",
    borderRadius: "8px",
    transition: "all 0.3s ease",
  };

  const activeStyle = {
    backgroundColor: "#0077b6",
    boxShadow: "0 0 10px rgba(0, 119, 182, 0.6)",
  };

  return (
    <nav
      style={{
        background: "linear-gradient(90deg, #ff9a9e, #fad0c4)",
        padding: "15px",
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <NavLink to="/" style={linkStyle} activeStyle={activeStyle}>Dashboard</NavLink>
      <NavLink to="/books" style={linkStyle} activeStyle={activeStyle}>Books</NavLink>
      <NavLink to="/members" style={linkStyle} activeStyle={activeStyle}>Members</NavLink>
      <NavLink to="/borrow" style={linkStyle} activeStyle={activeStyle}>Borrow Records</NavLink>
    </nav>
  );
}

export default Navbar;
