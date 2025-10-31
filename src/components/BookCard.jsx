// src/components/BookCard.jsx
// Presentational component for a single book card.
// Accepts: book (object), isFavorited (bool), onToggleFavorite (function)

import React from "react";

export default function BookCard({ book, isFavorited, onToggleFavorite }) {
  // Open Library uses `cover_i` as the cover id (if present)
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : null;

  // Some fields may be missing so we provide fallbacks
  const authors = book.author_name ? book.author_name.join(", ") : "Unknown author";
  const title = book.title ?? "No title";
  const year = book.first_publish_year ?? "—";

  // Each book object from OL has a key like "/works/OL12345W"
  const key = book.key ?? `${title}-${year}`;

  return (
    <div className="card h-100">
      {/* show cover image if available, otherwise a placeholder box */}
      {coverUrl ? (
        <img src={coverUrl} className="card-img-top book-cover" alt={`${title} cover`} />
      ) : (
        <div className="placeholder-cover">No cover</div>
      )}

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>

        {/* show authors and first publish year */}
        <p className="card-text mb-1"><strong>Author(s):</strong> {authors}</p>
        <p className="card-text mb-3"><strong>First published:</strong> {year}</p>

        <div className="mt-auto d-flex justify-content-between">
          {/* Favorite button toggles saved state */}
          <button
            className={`btn btn-sm ${isFavorited ? "btn-success" : "btn-outline-primary"} btn-fav`}
            onClick={() => onToggleFavorite(key, book)}
          >
            {isFavorited ? "Saved ✓" : "Save Favorite"}
          </button>

          {/* Link to Open Library page for more details */}
          <a
            className="btn btn-sm btn-outline-secondary"
            href={`https://openlibrary.org${book.key}`}
            target="_blank"
            rel="noreferrer"
          >
            Open (OL)
          </a>
        </div>
      </div>
    </div>
  );
}
