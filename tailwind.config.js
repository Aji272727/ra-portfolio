/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#059669", // Emerald 600
          dark: "#047857",    // Emerald 700
          soft: "#ECFDF5",    // Emerald 50
        },
        ink: {
          DEFAULT: "#0F172A", // Slate 900
          muted: "#475569",   // Slate 600
          subtle: "#64748B",  // Slate 500
        },
        surface: {
          DEFAULT: "#FFFFFF",
          page: "#FAFAFA",
          alt: "#F4F4F5",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        'card': '0 1px 2px rgba(15, 23, 42, 0.06), 0 6px 20px rgba(15, 23, 42, 0.06)',
        'card-hover': '0 4px 12px rgba(15, 23, 42, 0.08), 0 14px 32px rgba(15, 23, 42, 0.10)',
      },
    },
  },
  plugins: [],
};
