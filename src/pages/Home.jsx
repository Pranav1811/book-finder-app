// src/pages/Home.jsx
// Simple Home page redesigned with a background image and overlay.

import React from "react";
import { Link } from "react-router-dom";
import "../styles.css"; // ✅ ensures background and overlay CSS is available

export default function Home() {
  return (
    <div className="home-hero text-center text-white d-flex flex-column justify-content-center align-items-center">
      {/* Dark overlay to reduce image brightness */}
      <div className="overlay"></div>

      {/* Main content section */}
      <div className="content position-relative">
        <h1 className="display-4 fw-bold mb-3">Welcome to BookFinder</h1>
        <p className="lead mb-4">
          Search millions of books by title or author using the Open Library API.
        </p>
        <div>
          <Link to="/bookfinder" className="btn btn-primary btn-lg me-2">
            Go to Book Finder
          </Link>
          <Link to="/about" className="btn btn-outline-light btn-lg">
            About
          </Link>
        </div>
      </div>

      {/* Footer at the bottom */}
      <footer className="position-absolute bottom-0 text-center text-white-50 mb-3 small">
        © 2025 BookFinder | Built with React, Vite & Open Library API
      </footer>
    </div>
  );
}
