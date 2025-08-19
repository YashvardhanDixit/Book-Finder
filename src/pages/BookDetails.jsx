/** @format */

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await fetch(
          `https://www.googleapis.com/books/v1/volumes/${id}`
        );
        const data = await res.json();
        setBook(data.volumeInfo);
      } catch {
        setError("Failed to fetch book details.");
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div className="details">
      <img
        src={
          book.imageLinks?.thumbnail ||
          "https://via.placeholder.com/128x200?text=No+Cover"
        }
        alt={book.title}
      />
      <h2>{book.title}</h2>
      <p>
        <strong>Authors:</strong> {book.authors?.join(", ") || "Unknown"}
      </p>
      <p>
        <strong>Publisher:</strong> {book.publisher || "N/A"}
      </p>
      <p>
        <strong>Published Date:</strong> {book.publishedDate || "N/A"}
      </p>
      <p>
        <strong>Description:</strong>{" "}
        {book.description || "No description available."}
      </p>
      <a
        href={book.infoLink}
        target="_blank"
        rel="noreferrer"
        className="details-btn">
        More Info
      </a>
    </div>
  );
}

export default BookDetails;
