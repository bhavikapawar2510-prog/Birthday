import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Drop your track at public/audio/piano-lofi.mp3 (see public/audio/README.txt).
 * Until then this toggle simply has nothing to play — no errors, no crash.
 */
export default function AudioToggle({ startSignal }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [hasTrack, setHasTrack] = useState(true);

  useEffect(() => {
    if (startSignal && audioRef.current && hasTrack) {
      audioRef.current.volume = 0.35;
      audioRef.current
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  }, [startSignal, hasTrack]);

  const toggle = () => {
    if (!audioRef.current || !hasTrack) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/piano-lofi.mp3"
        loop
        onError={() => setHasTrack(false)}
      />
      <motion.button
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed bottom-5 right-5 z-[60] w-11 h-11 rounded-full bg-cream/90 shadow-lg flex items-center justify-center text-ink"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        whileTap={{ scale: 0.9 }}
      >
        {playing ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="5" width="4" height="14" />
            <rect x="14" y="5" width="4" height="14" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        )}
      </motion.button>
    </>
  );
}
