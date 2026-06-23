// src/pages/Dashboard.js
import React, { useEffect, useState } from "react";

function Dashboard() {
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [borrows, setBorrows] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch("http://localhost:5000/books").then(res => res.json()),
      fetch("http://localhost:5000/members").then(res => res.json()),
      fetch("http://localhost:5000/borrow").then(res => res.json())
    ])
      .then(([booksData, membersData, borrowsData]) => {
        setBooks(Array.isArray(booksData) ? booksData : []);
        setMembers(Array.isArray(membersData) ? membersData : []);
        setBorrows(Array.isArray(borrowsData) ? borrowsData : []);
      })
      .catch(err => console.error("Error loading dashboard data:", err));
  }, []);

  const borrowedCount = borrows.filter(b => !b.returnDate).length;
  const availableCount = books.filter(b => b.available).length;

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
        minHeight: "100vh",
        padding: "40px",
        fontFamily: "Segoe UI, sans-serif",
        color: "#333"
      }}
    >
      <h2 style={{ textAlign: "center", color: "#0077b6", fontSize: "32px" }}>
        📊 Dashboard
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "25px",
          marginTop: "40px"
        }}
      >
        <div
          style={{
            background: "#ffffff",
            borderRadius: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            padding: "25px",
            width: "220px",
            textAlign: "center"
          }}
        >
          <h3 style={{ color: "#ff6f61" }}>📚 Total Books</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>{books.length}</p>
        </div>

        <div
          style={{
            background: "#ffffff",
            borderRadius: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            padding: "25px",
            width: "220px",
            textAlign: "center"
          }}
        >
          <h3 style={{ color: "#0077b6" }}>👥 Total Members</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>{members.length}</p>
        </div>

        <div
          style={{
            background: "#ffffff",
            borderRadius: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            padding: "25px",
            width: "220px",
            textAlign: "center"
          }}
        >
          <h3 style={{ color: "#ff9a00" }}>📖 Books Borrowed</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>{borrowedCount}</p>
        </div>

        <div
          style={{
            background: "#ffffff",
            borderRadius: "15px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            padding: "25px",
            width: "220px",
            textAlign: "center"
          }}
        >
          <h3 style={{ color: "#00b4d8" }}>✅ Books Available</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold" }}>{availableCount}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
