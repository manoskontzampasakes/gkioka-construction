import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#171A1F",
        graphite: "#252A30",
        brand: {
          DEFAULT: "#D71921",
          dark: "#A6262C",
          soft: "#F8E8E9",
        },
        /** @deprecated alias — prefer brand */
        gold: {
          DEFAULT: "#D71921",
          light: "#E0454C",
        },
        surface: "#F5F5F5",
        muted: "#6B7280",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1200px",
      },
      boxShadow: {
        card: "0 8px 28px rgba(23, 26, 31, 0.08)",
        soft: "0 4px 16px rgba(23, 26, 31, 0.06)",
      },
      borderRadius: {
        btn: "6px",
      },
    },
  },
  plugins: [],
} satisfies Config;
