import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { HelmetProvider } from "react-helmet-async";
import { StrictMode } from "react";
import { BrowserRouter } from "react-router-dom";

// The build prerenders HTML into #root for crawlers; the client render
// replaces it rather than hydrating, so live values (the run clock, the saved
// theme) never cause a mismatch.
ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);