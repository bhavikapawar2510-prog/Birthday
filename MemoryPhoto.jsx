import { useMemo } from "react";
import { motion } from "framer-motion";

const COLORS = ["#F4C7C3", "#E39AA0", "#F6E3B4", "#C9A063"];

export default function FloatingPetals({ count = 16, className = "" }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 8 + Math.random() * 10,
        duration: 14 + Math.random() * 10,
        delay: Math.random() * -20,
        drift: (Math.random() - 0.5) * 120,
        color: COLORS[i % COLORS.length],
        rotate: Math.random() * 360,
      })),
    [count]
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {petals.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full blur-[0.5px] opacity-70"
          style={{
            left: `${p.left}%`,
            top: "-5%",
            width: p.size,
            height: p.size * 1.3,
            background: p.color,
            borderRadius: "60% 40% 55% 45% / 60% 45% 55% 40%",
          }}
          initial={{ y: "-10vh", x: 0, rotate: p.rotate, opacity: 0 }}
          animate={{
            y: "110vh",
            x: [0, p.drift * 0.5, p.drift],
            rotate: p.rotate + 180,
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
