/** @format */

import { useState } from "react";

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState(0);

  const fetchBooks = async (query, page = 0) => {
    if (!query) return;
    setLoading(true);
    setError("");
    try {
      const startIndex = page * 10;
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${query}&startIndex=${startIndex}&maxResults=10`
      );
      const data = await res.json();
      if (data.totalItems === 0) {
        setError("No books found!");
        setBooks([]);
      } else {
        setBooks(data.items);
      }
    } catch {
      setError("Failed to fetch books.");
    } finally {
      setLoading(false);
    }
  };

  return { books, loading, error, fetchBooks, page, setPage };
}
