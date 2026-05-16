"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hasConsent = localStorage.getItem("cookie-consent");
    if (!hasConsent) {
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setShow(false);
  };

  const decline = () => {
    localStorage.setItem("cookie-consent", "declined");
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, type: "spring", bounce: 0.3 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:max-w-sm z-[9999] bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 p-6 rounded-2xl flex flex-col gap-4"
        >
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
              Pengaturan Cookie
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Kami menggunakan cookie untuk meningkatkan pengalaman Anda di situs web kami. Dengan melanjutkan, Anda menyetujui penggunaan cookie.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={acceptAll}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
            >
              Terima Semua
            </button>
            <button
              onClick={decline}
              className="flex-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-white px-4 py-2.5 rounded-xl text-sm font-medium transition-colors"
            >
              Tolak
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
