import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { initializePWA } from "./utils/pwaDetection";
import App from "./App.tsx";

import "./index.css";

initializePWA();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
