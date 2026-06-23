// src/components/BookList.js
import React, { useEffect, useState } from "react";

function BookList() {
  // Declare state for books
  const [books, setBooks] = useState([]);

  // Fetch books from backend
  useEffect(() => {
    fetch("http://localhost:5000/books")
      .then(res => res.json())
      .then(data => setBooks(data))
      .catch(err => console.error("Error fetching books:", err));
  }, []);

  return (
    <div>
      <h2>📚 Books</h2>
      <ul>
        {books.map(book => (
          <li key={book._id}>
            {book.title} by {book.author}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookList;   // <-- important!
