import { useMemo } from "react";
import { motion } from "framer-motion";
import MemoryPhoto from "./MemoryPhoto";
import { polaroids } from "../data/memories";
import FloatingPetals from "./FloatingPetals";

function Cake() {
  return (
    <div className="relative flex flex-col items-center">
      {/* flame + candle */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          className="w-3 h-4 rounded-full"
          style={{
            background: "radial-gradient(circle, #FFF7DE 0%, #F6E3B4 45%, #E8916B 90%)",
            boxShadow: "0 0 16px 6px rgba(246,227,180,0.7)",
          }}
          animate={{ scaleY: [1, 1.15, 0.95, 1.1, 1], opacity: [1, 0.9, 1, 0.85, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="w-1.5 h-6 bg-gold" />
      </div>

      {/* tiers */}
      <div className="w-40 sm:w-48 h-10 sm:h-12 bg-blush rounded-t-3xl -mt-1 shadow-lg border-b-4 border-rose/40" />
      <div className="w-52 sm:w-64 h-16 sm:h-20 bg-cream rounded-t-2xl shadow-xl border-b-4 border-gold/30" />
      <div className="w-64 sm:w-80 h-8 sm:h-10 bg-gold/70 rounded-b-xl shadow-2xl" />

      <div
        className="absolute -inset-10 -z-10 rounded-full blur-3xl opacity-40"
        style={{ background: "radial-gradient(circle, #F6E3B4, transparent 70%)" }}
      />
    </div>
  );
}

export default function FinalScene() {
  const floaters = useMemo(
    () =>
      polaroids.slice(0, 6).map((p, i) => ({
        ...p,
        top: 10 + ((i * 37) % 70),
        left: i % 2 === 0 ? 4 + ((i * 13) % 18) : 78 - ((i * 11) % 18),
        duration: 6 + (i % 3),
      })),
    []
  );

  return (
    <section className="relative min-h-screen bg-duskGlow overflow-hidden flex flex-col items-center justify-center px-6 py-28">
      <FloatingPetals count={12} />

      {floaters.map((f, i) => (
        <motion.div
          key={f.id}
          className="hidden sm:block absolute w-20 aspect-[4/5] bg-cream p-1 shadow-xl opacity-70"
          style={{ top: `${f.top}%`, left: `${f.left}%`, rotate: f.rotate }}
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 0.7, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1 }}
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: f.duration, repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
            className="w-full h-full"
          >
            <MemoryPhoto image={f.image} index={i} alt={f.caption} />
          </motion.div>
        </motion.div>
      ))}

      <motion.div
        className="relative flex flex-col items-center text-center"
        initial={{ opacity: 0, scale: 1.25 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      >
        <Cake />

        <motion.h2
          className="font-display italic text-4xl sm:text-6xl text-candle text-shadow-glow mt-12"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          Happy Birthday, Deepesh.
        </motion.h2>

        <div className="mt-8 space-y-1 font-hand text-2xl sm:text-3xl text-cream/90">
          {["Thank you for existing.", "Thank you for staying.", "Thank you for being you."].map(
            (line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.9 + i * 0.4 }}
              >
                {line}
              </motion.p>
            )
          )}
        </div>

        <motion.p
          className="mt-10 font-display italic text-xl sm:text-2xl text-gold"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 2.4 }}
        >
          — Your Bhavika
        </motion.p>
      </motion.div>
    </section>
  );
}
