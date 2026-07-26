import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MemoryPhoto from "./MemoryPhoto";
import { polaroids } from "../data/memories";

const STICKERS = ["✦", "♥", "✧", "☾"];

function Tape({ className }) {
  return (
    <span
      className={`absolute w-14 h-5 bg-cream/70 border border-white/40 shadow-sm ${className}`}
      style={{ backdropFilter: "blur(1px)" }}
    />
  );
}

export default function PolaroidWall() {
  const wallRef = useRef(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(null);

  useEffect(() => {
    let raf;
    const handleMove = (e) => {
      const rect = wallRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      raf = requestAnimationFrame(() => setMouse({ x, y }));
    };
    const el = wallRef.current;
    el?.addEventListener("mousemove", handleMove);
    return () => {
      el?.removeEventListener("mousemove", handleMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={wallRef}
      className="relative bg-beige grain py-24 sm:py-32 px-6 overflow-hidden"
    >
      <h2 className="font-display italic text-center text-3xl sm:text-5xl text-ink mb-16 sm:mb-24">
        our scrapbook wall
      </h2>

      <div className="relative max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 sm:gap-10">
        {polaroids.map((p, i) => {
          const depth = 8 + (i % 3) * 6;
          const stickerIdx = i % STICKERS.length;
          return (
            <motion.button
              key={p.id}
              onClick={() => setActive(p)}
              className="relative bg-cream p-3 pb-8 shadow-xl text-left"
              style={{ rotate: p.rotate }}
              animate={{
                x: mouse.x * depth,
                y: mouse.y * depth,
              }}
              transition={{ type: "spring", stiffness: 60, damping: 14 }}
              whileHover={{ scale: 1.06, rotate: 0, zIndex: 10 }}
              whileTap={{ scale: 0.97 }}
            >
              <Tape className="-top-2.5 left-1/2 -translate-x-1/2 rotate-2" />
              <span className="absolute -top-3 -right-3 text-lg text-rose select-none">
                {STICKERS[stickerIdx]}
              </span>
              <div className="aspect-square">
                <MemoryPhoto image={p.image} index={i} alt={p.caption} />
              </div>
              <p className="font-hand text-lg text-ink/80 mt-2 text-center">
                {p.caption}
              </p>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 bg-night/85 backdrop-blur-sm flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="bg-cream p-4 pb-10 max-w-sm w-full shadow-2xl"
              initial={{ scale: 0.8, rotate: -4, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: "spring", stiffness: 170, damping: 18 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-square">
                <MemoryPhoto image={active.image} index={polaroids.indexOf(active)} alt={active.caption} />
              </div>
              <p className="font-hand text-2xl text-ink/80 mt-3 text-center">
                {active.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
