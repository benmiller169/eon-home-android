import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        eon: {
          red: "#E2231A",
          coral: "#EF5A39",
          hill: "#C62B14",
          sun: "#FFC83D",
          cream: "#F7F3EE",
          card: "#FFFFFF",
          ink: "#211D4E",
          muted: "#6B6781",
          lilac: "#C9A2F0",
          mint: "#1FB6A6",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 24px rgba(33, 29, 78, 0.08)",
        nav: "0 -4px 20px rgba(33, 29, 78, 0.06)",
      },
      borderRadius: {
        card: "1.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
