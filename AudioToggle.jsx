import { useMemo } from "react";
import { motion } from "framer-motion";
import { letterLines } from "../data/memories";

function BackgroundStars({ count = 40 }) {
  const stars = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: 1 + Math.random() * 2,
        delay: Math.random() * 4,
      })),
    [count]
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {stars.map((s) => (
        <motion.span
          key={s.id}
          className="absolute rounded-full bg-candle"
          style={{ top: `${s.top}%`, left: `${s.left}%`, width: s.size, height: s.size }}
          animate={{ opacity: [0.15, 0.9, 0.15] }}
          transition={{ duration: 3 + Math.random() * 3, repeat: Infinity, delay: s.delay }}
        />
      ))}
    </div>
  );
}

export default function BirthdayLetter() {
  return (
    <section className="relative bg-duskGlow py-28 sm:py-36 px-6 overflow-hidden">
      <BackgroundStars />

      <div className="relative max-w-2xl mx-auto text-center">
        <motion.h2
          className="font-display italic text-3xl sm:text-5xl text-candle text-shadow-glow mb-14 sm:mb-16"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.2 }}
        >
          To the Kindest Soul I Know
        </motion.h2>

        <div className="font-hand text-2xl sm:text-3xl leading-relaxed text-cream/90 space-y-2">
          {letterLines.map((line, i) =>
            line === "" ? (
              <div key={i} className="h-3 sm:h-4" />
            ) : (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.9 }}
                transition={{ duration: 0.8, delay: i * 0.18 }}
              >
                {line}
              </motion.p>
            )
          )}
        </div>
      </div>
    </section>
  );
}
