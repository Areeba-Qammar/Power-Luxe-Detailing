/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./config/**/*.js"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0D12",
        surface: "#151A23",
        accent: "#E5B24A",
        accentDim: "#B8892F",
        cream: "#F5F2EB",
        muted: "#8E97A3",
      },
      fontFamily: {
        display: ["Sora", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        floaty2: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(8px)" },
        },
        sweep: {
          "0%": { transform: "translateX(-150%) skewX(-18deg)" },
          "60%, 100%": { transform: "translateX(250%) skewX(-18deg)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "0.9" },
        },
        loaderSweep: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
      },
      animation: {
        marquee: "marquee 38s linear infinite",
        floaty: "floaty 5s ease-in-out infinite",
        floaty2: "floaty2 6s ease-in-out infinite",
        sweep: "sweep 4.5s ease-in-out infinite",
        pulseGlow: "pulseGlow 6s ease-in-out infinite",
        loaderSweep: "loaderSweep 1.1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
