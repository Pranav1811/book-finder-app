// src/App.jsx
// Main app component - sets up routes and main layout.

import React from "react";
import { Routes, Route } from "react-router-dom";

import SiteNavbar from "./components/SiteNavbar";
import Home from "./pages/Home";
import BookFinder from "./pages/BookFinder";
import About from "./pages/About";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div>
      {/* Site-wide navigation bar */}
      <SiteNavbar />

      {/* Bootstrap container gives consistent left/right padding */}
      <main className="container my-4">
        {/* Define routes for different pages */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bookfinder" element={<BookFinder />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {/* fallback to Home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </div>
  );
}
