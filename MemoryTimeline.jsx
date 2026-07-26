import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import MemoryPhoto from "./MemoryPhoto";
import { gardenPhotos } from "../data/memories";
import { useResponsiveScene } from "../hooks/useResponsiveScene";

function Flower({ position, hue, scale = 1 }) {
  return (
    <Float speed={1 + Math.random()} floatIntensity={1.2} rotationIntensity={0.4}>
      <group position={position} scale={scale}>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.015, 0.02, 0.5, 6]} />
          <meshStandardMaterial color="#7a9b6e" />
        </mesh>
        {Array.from({ length: 5 }).map((_, i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 0.09, 0.52, Math.sin(a) * 0.09]}
              rotation={[Math.PI / 2, 0, a]}
            >
              <sphereGeometry args={[0.07, 8, 8]} />
              <meshStandardMaterial color={hue} roughness={0.5} />
            </mesh>
          );
        })}
        <mesh position={[0, 0.52, 0]}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color="#F6E3B4" />
        </mesh>
      </group>
    </Float>
  );
}

function GardenScene({ isMobile }) {
  const group = useRef();
  const flowers = useMemo(() => {
    const hues = ["#E39AA0", "#F4C7C3", "#E8916B", "#F6E3B4"];
    const count = isMobile ? 12 : 22;
    return Array.from({ length: count }).map((_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * 8,
        -1.4 + Math.random() * 0.4,
        (Math.random() - 0.5) * 6 - 1,
      ],
      hue: hues[i % hues.length],
      scale: 0.8 + Math.random() * 0.9,
    }));
  }, [isMobile]);

  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime();
    camera.position.x = Math.sin(t * 0.08) * 1.4;
    camera.position.y = 0.4 + Math.sin(t * 0.05) * 0.3;
    camera.lookAt(0, 0, -2);
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.7} color="#fff2df" />
      <pointLight position={[2, 3, 2]} intensity={0.6} color="#F6E3B4" />
      {flowers.map((f) => (
        <Flower key={f.id} position={f.position} hue={f.hue} scale={f.scale} />
      ))}
      <Sparkles
        count={isMobile ? 60 : 120}
        scale={[10, 4, 8]}
        size={2.5}
        speed={0.25}
        opacity={0.5}
        color="#F4C7C3"
      />
      <fog attach="fog" args={["#3B2E42", 4, 13]} />
    </group>
  );
}

export default function MemoryGarden() {
  const [activeNote, setActiveNote] = useState(null);
  const { isMobile } = useResponsiveScene();

  // spread the hanging photos across the scrollable height of this section
  const positions = [
    { top: "14%", left: "12%" },
    { top: "34%", left: "68%" },
    { top: "58%", left: "20%" },
    { top: "78%", left: "62%" },
  ];

  return (
    <section
      className="relative w-full"
      style={{ height: isMobile ? "170vh" : "200vh", background: "#241B2F" }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <Canvas dpr={[1, isMobile ? 1.3 : 2]} camera={{ position: [0, 0.4, 6], fov: 50 }}>
          <GardenScene isMobile={isMobile} />
        </Canvas>

        <div className="absolute top-10 left-1/2 -translate-x-1/2 text-center px-6 pointer-events-none">
          <p className="font-display italic text-cream/80 text-lg sm:text-2xl">
            walk with me, for a while
          </p>
        </div>

        {gardenPhotos.map((photo, i) => {
          const pos = positions[i % positions.length];
          return (
            <motion.button
              key={photo.id}
              onClick={() => setActiveNote(photo)}
              className="absolute flex flex-col items-center"
              style={{ top: pos.top, left: pos.left }}
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px -10% 0px" }}
              transition={{ duration: 1, delay: i * 0.15 }}
              whileHover={{ scale: 1.05, rotate: 0 }}
            >
              <span className="w-px h-10 sm:h-14 bg-gold/60" />
              <span className="w-16 sm:w-24 aspect-[4/5] bg-cream p-1.5 shadow-xl rotate-[-3deg] animate-floatY">
                <MemoryPhoto image={photo.image} index={i} alt={photo.note} />
              </span>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {activeNote && (
          <motion.div
            className="fixed inset-0 z-50 bg-night/80 backdrop-blur-sm flex items-center justify-center px-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveNote(null)}
          >
            <motion.div
              className="bg-cream max-w-sm w-full rounded-sm p-8 text-center grain shadow-2xl"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-hand text-2xl sm:text-3xl text-ink leading-relaxed">
                {activeNote.note}
              </p>
              <button
                className="mt-6 text-xs uppercase tracking-widest text-ink/50 hover:text-ink"
                onClick={() => setActiveNote(null)}
              >
                close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
