import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { preloadRoute } from "./routes";
import "./index.css";

// Keep the prerendered HTML on screen until the current page's code is loaded; rendering earlier
// would swap it for the blank Suspense fallback while the route chunk downloads.
preloadRoute(window.location.pathname)
  .catch(() => undefined)
  .finally(() => createRoot(document.getElementById("root")!).render(<App />));
