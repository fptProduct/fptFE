// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HeroUIProvider } from "@heroui/react";

import { initializePWA } from "./utils/pwaDetection";
import App from "./App.tsx";

import "./index.css";
// import "@heroui/theme/styles.css";
initializePWA();

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <HeroUIProvider>
    <App />
  </HeroUIProvider>,
  // </StrictMode>,
);
