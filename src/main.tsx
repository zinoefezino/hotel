import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/manrope";
import "./styles/global.css";
import App from "./App";

// Arm scroll reveals only when motion is welcome; CSS keeps every
// [data-reveal] element visible otherwise (and without JS).
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("reveal-ready");
}

createRoot(document.getElementById("root")!).render(
  <StrictMode><App /></StrictMode>,
);



