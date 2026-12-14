import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import { preloadRoute } from "./routes";
import "./index.css";

// Keep the prerendered HTML on screen until the current page's code is loaded; rendering earlier
// would swap it for the blank Suspense fallback while the route chunk downloads.
preloadRoute(window.location.pathname)
  .catch(() => undefined)
  .finally(() => {
    const root = document.getElementById("root")!;
    // Pages prerendered by React itself (see renderHydratablePages) are hydrated in place: the DOM
    // is kept, so there is no second paint. The others carry template HTML and are re-rendered.
    if (root.hasAttribute("data-hydrate")) hydrateRoot(root, <App />);
    else createRoot(root).render(<App />);
  });
