// src/pages/BookFinder.jsx
// ===============================================
// Book Finder page (optimized + search by title or author)
// -----------------------------------------------
// Features:
// - Choose search type: Title or Author
// - Uses Open Library Search API (https://openlibrary.org/search.json)
// - Shows book cards with title, authors, year, cover (or placeholder)
// - Loading / error / no-results states
// - Save favorites (localStorage)
// - "Load more" pagination
// - Fully responsive with Bootstrap grid
// ===============================================

import React, { useEffect, useState } from "react";
import BookCard from "../components/BookCard";

// Base endpoint
const API_BASE = "https://openlibrary.org/search.json";

export default function BookFinder() {
  // --- UI State ---
  const [searchType, setSearchType] = useState("title"); // 'title' or 'author'
  const [query, setQuery] = useState(""); // user input
  const [books, setBooks] = useState([]); // fetched book list
  const [page, setPage] = useState(1); // current page number
  const [numFound, setNumFound] = useState(0); // total found by API
  const [lastQuery, setLastQuery] = useState(""); // remembers last search term
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // --- Favorites (localStorage) ---
  const FAVORITES_KEY = "bf_favorites_v1";
  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // Persist favorites whenever changed
  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (err) {
      console.error("Error saving favorites:", err);
    }
  }, [favorites]);

  // Toggle favorite
  function toggleFavorite(key, book) {
    setFavorites((prev) => {
      const copy = { ...prev };
      if (copy[key]) {
        delete copy[key]; // remove if already saved
      } else {
        // save small subset of book data
        copy[key] = {
          key: book.key,
          title: book.title,
          author_name: book.author_name,
          first_publish_year: book.first_publish_year,
          cover_i: book.cover_i,
        };
      }
      return copy;
    });
  }

  // --- Search Handler ---
  async function handleSearch(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    // Reset state for new search
    setPage(1);
    setBooks([]);
    setNumFound(0);
    setError(null);
    setLastQuery(trimmed);

    await fetchBooks(trimmed, 1, true);
  }

  // --- Load more results ---
  async function handleLoadMore() {
    const nextPage = page + 1;
    setPage(nextPage);
    await fetchBooks(lastQuery, nextPage, false);
  }

  // --- Fetch books from API ---
  async function fetchBooks(searchTerm, pageToFetch = 1, replace = false) {
    setIsLoading(true);
    setError(null);

    try {
      // Build API URL based on selected search type (title or author)
      const url = `${API_BASE}?${searchType}=${encodeURIComponent(
        searchTerm
      )}&page=${pageToFetch}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`Server error: ${res.status}`);

      const data = await res.json();
      const docs = Array.isArray(data.docs) ? data.docs : [];

      // If replace=true, replace existing results; otherwise append
      setBooks((prev) => (replace ? docs : [...prev, ...docs]));
      setNumFound(data.numFound ?? docs.length);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch results. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <h2>Book Finder</h2>

      {/* ========== Search Form ========== */}
      <form className="row g-2 mb-3" onSubmit={handleSearch}>
        {/* Dropdown for choosing search type */}
        <div className="col-sm-3">
          <select
            className="form-select"
            value={searchType}
            onChange={(e) => setSearchType(e.target.value)}
          >
            <option value="title">Search by Title</option>
            <option value="author">Search by Author</option>
          </select>
        </div>

        {/* Input field for title/author */}
        <div className="col-sm-6">
          <input
            type="text"
            className="form-control"
            placeholder={
              searchType === "title"
                ? 'Enter book title (e.g. "Moby Dick")'
                : 'Enter author name (e.g. "Agatha Christie")'
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search books"
          />
        </div>

        {/* Submit button */}
        <div className="col-sm-3 d-grid">
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </div>
      </form>

      {/* ========== Status Messages ========== */}
      {isLoading && <div className="alert alert-info">Loading results...</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      {!isLoading && !error && lastQuery && books.length === 0 && (
        <div className="alert alert-warning">
          No results found for <strong>{lastQuery}</strong> by{" "}
          {searchType === "title" ? "title" : "author"}.
        </div>
      )}
      {!isLoading && !error && lastQuery && numFound > 0 && (
        <p className="text-muted">
          Showing {books.length} of about {numFound} result(s) for{" "}
          <strong>{lastQuery}</strong> ({searchType} search)
        </p>
      )}

      {/* ========== Favorites Preview ========== */}
      {Object.keys(favorites).length > 0 && (
        <div className="mb-3">
          <h5>Saved favorites ({Object.keys(favorites).length})</h5>
          <div className="d-flex flex-row flex-wrap gap-2">
            {Object.values(favorites)
              .slice(0, 6)
              .map((fav) => {
                const cover = fav.cover_i
                  ? `https://covers.openlibrary.org/b/id/${fav.cover_i}-S.jpg`
                  : null;
                return (
                  <div
                    key={fav.key}
                    className="border rounded p-2"
                    style={{ minWidth: 120 }}
                  >
                    {cover ? (
                      <img
                        src={cover}
                        alt={fav.title}
                        style={{
                          width: "100%",
                          height: 80,
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <div
                        style={{
                          height: 80,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          background: "#e9ecef",
                        }}
                      >
                        No cover
                      </div>
                    )}
                    <small className="d-block mt-1">{fav.title}</small>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* ========== Results Grid ========== */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
        {books.map((b) => {
          const bookKey = b.key ?? `${b.title}-${b.first_publish_year}`;
          return (
            <div className="col" key={bookKey}>
              <BookCard
                book={b}
                isFavorited={!!favorites[bookKey]}
                onToggleFavorite={toggleFavorite}
              />
            </div>
          );
        })}
      </div>

      {/* ========== Load More Button ========== */}
      {books.length > 0 && books.length < numFound && (
        <div className="mt-4 text-center">
          <button
            className="btn btn-outline-primary"
            onClick={handleLoadMore}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Load more"}
          </button>
        </div>
      )}
    </div>
  );
}
