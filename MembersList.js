// src/pages/MembersList.js
import React, { useEffect, useState } from "react";

function MembersList() {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/members")
      .then(res => res.json())
      .then(data => setMembers(Array.isArray(data) ? data : []))
      .catch(err => console.error(err));
  }, []);

  return (
    <div style={{ background: "#fff0f5", minHeight: "100vh", padding: "40px" }}>
      <h2 style={{ textAlign: "center", color: "#ff6f61", fontSize: "30px" }}>👥 Members List</h2>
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
        <thead style={{ backgroundColor: "#ff6f61", color: "#fff" }}>
          <tr><th>Name</th><th>Email</th><th>Phone</th></tr>
        </thead>
        <tbody>
          {members.map((m, i) => (
            <tr
              key={m._id}
              style={{
                backgroundColor: i % 2 === 0 ? "#ffe4e1" : "#ffffff",
                textAlign: "center",
              }}
            >
              <td>{m.name}</td>
              <td>{m.email}</td>
              <td>{m.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MembersList;
