import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        foreground: "#f4f4f5",
        obsidian: {
          900: "#0a0a0a",
          800: "#111111",
          700: "#1a1a1a",
        },
        crimson: {
          red: "#dc2626",
          glow: "#ef4444",
          dark: "#7f1d1d",
        },
        electric: {
          blue: "#2563eb",
          glow: "#3b82f6",
        }
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 15s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '1', filter: 'drop-shadow(0 0 15px rgba(239, 68, 68, 0.8))' },
          '50%': { opacity: '.7', filter: 'drop-shadow(0 0 5px rgba(220, 38, 38, 0.5))' },
        }
      }
    },
  },
  plugins: [],
};
export default config;
