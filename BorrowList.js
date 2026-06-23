import React, { useEffect, useState } from "react";
import axios from "axios";

function BorrowList() {
  const [borrows, setBorrows] = useState([]);

  useEffect(() => {
    axios.get("/borrows")
      .then(res => setBorrows(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>🔄 Borrow Records</h2>
      <ul>
        {borrows.map(borrow => (
          <li key={borrow._id}>
            {borrow.member?.name} borrowed "{borrow.book?.title}" on {new Date(borrow.borrowDate).toLocaleDateString()}
            {borrow.returnDate && `, returned on ${new Date(borrow.returnDate).toLocaleDateString()}`}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BorrowList;
