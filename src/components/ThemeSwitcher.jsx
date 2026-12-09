import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "@phosphor-icons/react";
import useThemeStore, { THEMES } from "../store/useThemeStore";
import { EASE } from "../lib/motion";

// eslint-disable-next-line react/prop-types
export default function ThemeSwitcher({ className = "rounded-xl" }) {
  const theme = useThemeStore((s) => s.theme);
  const toggleTheme = useThemeStore((s) => s.toggleTheme);
  const isDark = theme === THEMES.dark;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`relative grid h-10 w-10 place-items-center overflow-hidden ${className} text-base-content/70 transition-colors duration-300 hover:bg-base-300 hover:text-base-content active:scale-[0.98]`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="grid place-items-center"
        >
          {isDark ? <Sun size={18} weight="bold" /> : <Moon size={18} weight="bold" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
