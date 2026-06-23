// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import BooksList from "./pages/BooksList";
import MembersList from "./pages/MembersList";
import BorrowRecords from "./pages/BorrowRecords";
import Navbar from "./components/Navbar";

function App() {
  return (
    <Router>
      <h1>📚 Library Management System</h1>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/books" element={<BooksList />} />
        <Route path="/members" element={<MembersList />} />
        <Route path="/borrow" element={<BorrowRecords />} />
      </Routes>
    </Router>
  );
}

export default App;
