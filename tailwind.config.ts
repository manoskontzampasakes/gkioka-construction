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
        charcoal: "#20252D",
        ink: "#15191F",
        graphite: "#2A3038",
        brand: {
          DEFAULT: "#C92332",
          dark: "#A01C28",
          soft: "#F8E9EB",
        },
        /** @deprecated alias — prefer brand */
        gold: {
          DEFAULT: "#C92332",
          light: "#E0454C",
        },
        surface: "#F4F5F6",
        muted: "#737B85",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1180px",
      },
      boxShadow: {
        card: "0 12px 40px rgba(21, 25, 31, 0.08)",
        soft: "0 6px 20px rgba(21, 25, 31, 0.06)",
        nav: "0 8px 24px rgba(21, 25, 31, 0.18)",
      },
      borderRadius: {
        btn: "4px",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
} satisfies Config;
