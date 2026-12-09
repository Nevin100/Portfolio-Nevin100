import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";

import { EASE } from "../lib/motion";
import { GA_ID, loadAnalytics, readConsent, saveConsent } from "../lib/analytics";

/** Shown only when analytics is configured and the visitor has not chosen yet. */
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const choice = readConsent();
    if (choice === "granted") loadAnalytics();
    else if (choice !== "denied") setOpen(true);
  }, []);

  const choose = (value) => {
    saveConsent(value);
    if (value === "granted") loadAnalytics();
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label="Analytics consent"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-x-4 bottom-4 z-[150] mx-auto flex max-w-xl flex-col gap-4 rounded-2xl border bg-base-200/95 p-4 shadow-lift backdrop-blur-md sm:flex-row sm:items-center hairline"
        >
          <p className="body-6 flex-1 text-base-content/70">
            May I count your visit with Google Analytics? Nothing loads unless you allow it.{" "}
            <Link to="/privacy" className="text-primary underline underline-offset-4">
              Privacy policy
            </Link>
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => choose("denied")} className="btn-ghost-ember">
              Decline
            </button>
            <button type="button" onClick={() => choose("granted")} className="btn-primary-ember">
              Allow
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
