import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Line, Sparkles } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import { useResponsiveScene } from "../hooks/useResponsiveScene";

// A small heart-shaped constellation — the signature moment of this scene.
function heartPoints(count = 14, scale = 1.15) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const t = (i / (count - 1)) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
      13 * Math.cos(t) -
      5 * Math.cos(2 * t) -
      2 * Math.cos(3 * t) -
      Math.cos(4 * t);
    pts.push(new THREE.Vector3((x / 16) * scale, (y / 16) * scale + 0.3, 0));
  }
  return pts;
}

function Constellation() {
  const points = useMemo(() => heartPoints(), []);
  const group = useRef();

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.15) * 0.03;
    }
  });

  return (
    <group ref={group} position={[0, 0.4, -2]}>
      <Line points={points} color="#F6E3B4" lineWidth={1} transparent opacity={0.55} />
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color="#FBF3E7" />
        </mesh>
      ))}
    </group>
  );
}

function Moon() {
  return (
    <group position={[3.2, 2, -4]}>
      <mesh>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshStandardMaterial color="#FBF3E7" emissive="#F6E3B4" emissiveIntensity={0.6} roughness={0.9} />
      </mesh>
      <Sparkles count={30} scale={[2.5, 2.5, 2.5]} size={3} speed={0.15} color="#F6E3B4" opacity={0.4} />
    </group>
  );
}

function SkyScene({ isMobile }) {
  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime();
    camera.position.x = Math.sin(t * 0.06) * 0.8;
    camera.lookAt(0, 0.3, -2);
  });

  return (
    <>
      <ambientLight intensity={0.3} color="#8f8ac0" />
      <Stars
        radius={60}
        depth={30}
        count={isMobile ? 2500 : 6000}
        factor={3}
        saturation={0}
        fade
        speed={0.5}
      />
      <Moon />
      <Constellation />
    </>
  );
}

export default function NightSky() {
  const { isMobile } = useResponsiveScene();

  return (
    <section className="relative h-[130vh] sm:h-[150vh] bg-night">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <Canvas dpr={[1, isMobile ? 1.3 : 2]} camera={{ position: [0, 0.3, 6], fov: 55 }}>
          <SkyScene isMobile={isMobile} />
        </Canvas>

        <div className="absolute inset-0 flex items-center justify-center px-6 pointer-events-none">
          <motion.p
            className="font-display italic text-2xl sm:text-4xl md:text-5xl text-cream text-shadow-glow text-center max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.6 }}
          >
            In every lifetime, I'd still be grateful I met you.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
