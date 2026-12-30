// StrictMode helps find mistakes during development
import { StrictMode } from "react";
// createRoot connects React to the HTML page
import { createRoot } from "react-dom/client";
// BrowserRouter enables navigation without page refresh
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./Style.css";

// "root" is the <div id="root"> inside index.html
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* App is inside BrowserRouter, so all pages can use routing */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);