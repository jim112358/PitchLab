/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: "#fefcf5",
          100: "#fdf6e3",
          200: "#f5e6c8",
          300: "#e8d5a3",
          400: "#d4b87a",
          500: "#c19a55",
          600: "#a67c3d",
          700: "#8b5e2f",
          800: "#704a26",
          900: "#5c3d20",
        },
        ink: {
          50: "#f5f0e8",
          100: "#e8dfcd",
          200: "#d4c5a9",
          300: "#b8a583",
          400: "#9c8967",
          500: "#7a6a50",
          600: "#5c4f3c",
          700: "#3d3427",
          800: "#2a231a",
          900: "#1a1510",
        },
        accent: {
          gold: "#d4a853",
          rust: "#c4734f",
          sage: "#8b9e7a",
          plum: "#7a5c7e",
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', '"Noto Serif"', "Georgia", "serif"],
        sans: ['"Noto Sans SC"', '"Noto Sans"', "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "paper-texture": "url('data:image/svg+xml,%3Csvg width=\"100\" height=\"100\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"noise\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.65\" numOctaves=\"3\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100\" height=\"100\" filter=\"url(%23noise)\" opacity=\"0.03\"/%3E%3C/svg%3E')",
      },
    },
  },
  plugins: [],
};
