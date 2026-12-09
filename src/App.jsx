import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";

import Navbar from "./components/Navbar.jsx";
import ConsentBanner from "./components/ConsentBanner.jsx";
import ScrollProgress from "./components/ui/ScrollProgress.jsx";
import Home from "./pages/Home.jsx";
import useThemeStore from "./store/useThemeStore.js";
import { SECTION_ROUTES } from "./lib/site.js";

// Small pages, imported directly so the build prerender can render them.
import NotFound from "./pages/NotFound.jsx";
import Privacy from "./pages/Privacy.jsx";

const App = () => {
  const theme = useThemeStore((s) => s.theme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <MotionConfig reducedMotion="user">
      <>
        <a
          href="#main"
          className="button-sm sr-only z-[200] rounded-xl bg-primary px-3 py-2 text-primary-content focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          {Object.entries(SECTION_ROUTES).map(([path, id]) => (
            <Route key={path} path={path} element={<Home section={id} />} />
          ))}
          <Route
            path="/privacy"
            element={<Privacy />}
          />
          <Route
            path="*"
            element={<NotFound />}
          />
        </Routes>
        <ConsentBanner />
      </>
    </MotionConfig>
  );
};

export default App;
