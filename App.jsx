import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function OpeningScreen({ onContinue }) {
  const [step, setStep] = useState(0);
  // 0: first line, 1: second line, 2: show "begin" prompt

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 2600);
    const t2 = setTimeout(() => setStep(2), 5400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center text-center px-6"
      exit={{ opacity: 0, transition: { duration: 1.2 } }}
    >
      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.p
            key="line1"
            className="font-display italic text-2xl sm:text-3xl md:text-4xl text-cream/90 max-w-xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 1.6, ease: "easeInOut" }}
          >
            Someone very special has a birthday today&hellip;
          </motion.p>
        )}

        {step === 1 && (
          <motion.p
            key="line2"
            className="font-display text-4xl sm:text-5xl md:text-6xl text-candle text-shadow-glow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
          >
            Happy Birthday, Deepesh.
          </motion.p>
        )}

        {step === 2 && (
          <motion.div
            key="prompt"
            className="flex flex-col items-center gap-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <p className="font-display text-3xl sm:text-4xl md:text-5xl text-candle text-shadow-glow">
              Happy Birthday, Deepesh.
            </p>
            <motion.button
              onClick={onContinue}
              className="font-body tracking-[0.2em] uppercase text-xs sm:text-sm text-cream/70 border border-cream/30 rounded-full px-6 py-3 hover:text-cream hover:border-cream/70 transition-colors"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              whileTap={{ scale: 0.95 }}
            >
              begin
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
