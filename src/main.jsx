// src/main.jsx
// Entry point for the React application.
// We import Bootstrap CSS here so it is available globally.

import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// Bootstrap CSS - provides grid, cards, buttons, etc.
import "bootstrap/dist/css/bootstrap.min.css";
// Optional: small custom css file for minor tweaks
import "./styles.css";

import App from "./App";

// 'root' is the div in index.html where React will mount.
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* BrowserRouter enables routing (multi-page feel) */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
