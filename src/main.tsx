import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// @ts-expect-error: Side-effect import for CSS
import "./index.css";
import AppRouter from "./app/router/index.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppRouter />
  </StrictMode>,
);
