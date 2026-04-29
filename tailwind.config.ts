import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#fbf7f1",
          100: "#f6eee3"
        },
        mocha: {
          600: "#7b4e3b",
          700: "#633a2c",
          800: "#45261d"
        },
        biscuit: {
          DEFAULT: "#d8b48a",
          light: "#e8cdb0",
          dark: "#c49a6e"
        },
        cocoa: {
          DEFAULT: "#3a241a"
        }
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 10px 30px rgba(17, 12, 8, 0.10)"
      }
    }
  },
  plugins: []
} satisfies Config;

