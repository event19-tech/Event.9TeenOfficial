import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EASE_LUXURY } from "../animations/motionSystem";

export default function Preloader({ onDone }) {
  const [progress, setProgress] = useState(20);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t1 = setTimeout(() => setProgress(68), 160);
    const t2 = setTimeout(() => setProgress(100), 420);
    const t3 = setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 760);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: EASE_LUXURY } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080F29] px-6"
          aria-hidden="true"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: EASE_LUXURY }}
            className="w-56 sm:w-64 rounded-2xl border border-[#C89A45]/50 overflow-hidden shadow-2xl mb-6"
          >
            <img
              src="/images/event9teen-logo.png"
              alt="EVENT.9TEEN"
              className="w-full h-auto block"
            />
          </motion.div>

          <div className="w-44 h-0.5 bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#C89A45] via-[#F4B942] to-[#FF8A1E]"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
