/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FBF3E7",
        beige: "#EFE2CE",
        blush: "#F4C7C3",
        rose: "#E39AA0",
        candle: "#F6E3B4",
        gold: "#C9A063",
        ink: "#4A3B32",
        dusk: "#3B2E42",
        sunset: "#E8916B",
        night: "#241B2F",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "serif"],
        hand: ["'Caveat'", "cursive"],
        body: ["'Quicksand'", "sans-serif"],
      },
      backgroundImage: {
        paper: "radial-gradient(ellipse at top, #FBF3E7 0%, #EFE2CE 60%, #E8D3B0 100%)",
        duskGlow: "radial-gradient(ellipse at 50% 30%, #4a3450 0%, #241B2F 70%)",
      },
      keyframes: {
        flicker: {
          "0%,100%": { opacity: 1 },
          "50%": { opacity: 0.85 },
        },
        floatY: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
      },
      animation: {
        flicker: "flicker 3s ease-in-out infinite",
        floatY: "floatY 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
