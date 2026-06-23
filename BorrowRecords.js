// src/pages/BorrowRecords.js
import React, { useEffect, useState } from "react";
import "../App.css"; // ✅ make sure App.css is imported

function BorrowRecords() {
  const [borrows, setBorrows] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/borrow")
      .then(res => res.json())
      .then(data => setBorrows(Array.isArray(data) ? data : []))
      .catch(err => console.error(err));
  }, []);

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#0077b6", fontSize: "30px" }}>
        🔄 Borrow Records
      </h2>
      <table
        style={{
          margin: "auto",
          borderCollapse: "collapse",
          width: "85%",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <thead style={{ backgroundColor: "#0077b6", color: "#fff" }}>
          <tr>
            <th>Member</th>
            <th>Book</th>
            <th>Borrow Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {borrows.map((br, i) => (
            <tr
              key={br._id}
              className="table-row"
              style={{
                backgroundColor: i % 2 === 0 ? "#e3f2fd" : "#ffffff",
                textAlign: "center",
              }}
            >
              <td>{br.memberId?.name}</td>
              <td>{br.bookId?.title}</td>
              <td>{new Date(br.borrowDate).toLocaleDateString()}</td>
              <td>
                <span
                  className={br.returnDate ? "status-returned" : "status-borrowed"}
                >
                  {br.returnDate ? "Returned" : "Borrowed"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BorrowRecords;
