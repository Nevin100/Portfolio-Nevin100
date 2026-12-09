import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { MotionConfig } from "framer-motion";

import Navbar from "./components/Navbar.jsx";
import ConsentBanner from "./components/ConsentBanner.jsx";
import ScrollProgress from "./components/ui/ScrollProgress.jsx";
import Home from "./pages/Home.jsx";
import useThemeStore from "./store/useThemeStore.js";

// Small pages, imported directly so the build prerender can render them.
import NotFound from "./pages/NotFound.jsx";
import Privacy from "./pages/Privacy.jsx";

// Old standalone pages now live as sections of the single home page.
// Each legacy path renders Home and scrolls to its section, so no links break.
const SECTION_ROUTES = {
  "/about": "about",
  "/technologies": "stack",
  "/stack": "stack",
  "/experience": "experience",
  "/leadership": "leadership",
  "/faq": "faq",
  "/community": "geekroom",
  "/geekroom": "geekroom",
  "/geek-room": "geekroom",
  "/growth": "growth",
  "/writing": "growth",
  "/activities": "geekroom",
  "/projects": "work",
  "/work": "work",
  "/connect": "contact",
  "/contacts": "contact",
  "/contact": "contact",
};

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
