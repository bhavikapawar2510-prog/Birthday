import { placeholderPalettes } from "../data/memories";

/**
 * Renders a real photo if `image` is provided, otherwise a warm gradient
 * placeholder card so the layout still feels intentional.
 * Swap in real photos via src/data/memories.js.
 */
export default function MemoryPhoto({ image, index = 0, alt = "a memory", className = "" }) {
  if (image) {
    return (
      <img
        src={image}
        alt={alt}
        className={`w-full h-full object-cover ${className}`}
        draggable={false}
      />
    );
  }

  const [from, to] = placeholderPalettes[index % placeholderPalettes.length];

  return (
    <div
      className={`w-full h-full flex items-center justify-center relative overflow-hidden ${className}`}
      style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
    >
      <svg
        width="34%"
        height="34%"
        viewBox="0 0 24 24"
        fill="none"
        className="opacity-70"
      >
        <path
          d="M4 8a2 2 0 012-2h2l1-1.5h6L16 6h2a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2V8z"
          stroke="#FBF3E7"
          strokeWidth="1.2"
        />
        <circle cx="12" cy="13" r="3" stroke="#FBF3E7" strokeWidth="1.2" />
      </svg>
    </div>
  );
}
