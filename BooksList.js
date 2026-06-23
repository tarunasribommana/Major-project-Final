// src/pages/BooksList.js
import React, { useEffect, useState } from "react";

function BooksList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/books")
      .then(res => res.json())
      .then(data => setBooks(Array.isArray(data) ? data : []))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ background: "#f0f8ff", minHeight: "100vh", padding: "40px" }}>
      <h2 style={{ textAlign: "center", color: "#0077b6", fontSize: "30px" }}>📚 Books List</h2>
      <table
        style={{
          margin: "auto",
          borderCollapse: "collapse",
          width: "80%",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <thead style={{ backgroundColor: "#0077b6", color: "#fff" }}>
          <tr>
            <th>Title</th><th>Author</th><th>ISBN</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b, i) => (
            <tr
              key={b._id}
              style={{
                backgroundColor: i % 2 === 0 ? "#e0f7fa" : "#ffffff",
                textAlign: "center",
              }}
            >
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.isbn}</td>
              <td style={{ color: b.available ? "green" : "red" }}>
                {b.available ? "Available" : "Borrowed"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BooksList;
