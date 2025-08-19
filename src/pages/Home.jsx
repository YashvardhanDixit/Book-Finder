/** @format */

import React, { useState } from "react";
import BookCard from "../components/BookCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { useBooks } from "../hooks/useBooks";

function Home() {
  const [query, setQuery] = useState("");
  const { books, loading, error, fetchBooks, page, setPage } = useBooks();

  const handleSearch = () => {
    setPage(0);
    fetchBooks(query, 0);
  };

  return (
    <div className="home">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search books..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      <div className="book-list">
        {books.map((b) => (
          <BookCard key={b.id} book={{ ...b.volumeInfo, id: b.id }} />
        ))}
      </div>

      {books.length > 0 && (
        <div className="pagination">
          <button
            disabled={page === 0}
            onClick={() => {
              setPage(page - 1);
              fetchBooks(query, page - 1);
            }}>
            ⬅ Prev
          </button>
          <button
            onClick={() => {
              setPage(page + 1);
              fetchBooks(query, page + 1);
            }}>
            Next ➡
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;
