/** @format */

import React from "react";
import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <div className="book-card">
      <img
        src={
          book.imageLinks?.thumbnail ||
          "https://via.placeholder.com/128x200?text=No+Cover"
        }
        alt={book.title}
      />
      <h3>{book.title}</h3>
      <p>{book.authors ? book.authors.join(", ") : "Unknown Author"}</p>
      <Link to={`/book/${book.id}`} className="details-btn">
        Details
      </Link>
    </div>
  );
}

export default BookCard;
