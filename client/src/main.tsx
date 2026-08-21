/** Style: Serpent Constellation — restores a requested multi-page route after GitHub Pages sends an unknown path to 404.html. */
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const requestedPath = sessionStorage.getItem("glitchserpent-redirect");
if (requestedPath) {
  sessionStorage.removeItem("glitchserpent-redirect");
  window.history.replaceState(null, "", requestedPath);
}

createRoot(document.getElementById("root")!).render(<App />);
