
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import logo from "../assets/images/logo.png";

const Preloader = () => {
  const [loading, setLoading] = useState(() => {
    return !sessionStorage.getItem("portfolio-loaded");
  });

  useEffect(() => {
    if (!loading) return;

    const timer = setTimeout(() => {
      sessionStorage.setItem("portfolio-loaded", "true");
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-[#050505]"
        >
          <motion.img
            src={logo}
            alt="Dipti Mestry Logo"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="h-24 w-24 object-contain"
          />

          <p className="mt-3 text-sm tracking-[0.4em] text-gray-400">
            DIPTI MESTRY
          </p>

          <div className="mt-10 h-1 w-48 overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
              className="h-full rounded-full bg-accent"
            />
          </div>

          <p className="mt-4 text-xs tracking-widest text-gray-500">
            LOADING PORTFOLIO...
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
