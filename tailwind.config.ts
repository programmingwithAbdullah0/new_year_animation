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
        background: "var(--background)",
        foreground: "var(--foreground)",
        plasma: {
          dark: '#0a0a23',
          deep: '#1a0033',
          violet: '#4400cc',
        },
        neon: {
          gold: '#ffd700',
          cyan: '#00f5ff',
          magenta: '#ff00ff',
        },
      },
      animation: {
        'plasma-slow': 'plasma 12s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 0.8s ease-in-out infinite',
        'scanline': 'scanline 2s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'rotate-slow': 'rotateSlow 20s linear infinite',
        'shimmer': 'shimmer 3s linear infinite',
      },
      keyframes: {
        plasma: {
          '0%, 100%': {
            transform: 'scale(1) rotate(0deg)',
            opacity: '0.8',
          },
          '50%': {
            transform: 'scale(1.1) rotate(180deg)',
            opacity: '1',
          },
        },
        pulseGlow: {
          '0%, 100%': {
            boxShadow: '0 0 20px currentColor, 0 0 40px currentColor',
            transform: 'scale(1)',
          },
          '50%': {
            boxShadow: '0 0 30px currentColor, 0 0 60px currentColor, 0 0 90px currentColor',
            transform: 'scale(1.05)',
          },
        },
        scanline: {
          '0%': {
            transform: 'translateY(-100%)',
          },
          '100%': {
            transform: 'translateY(200%)',
          },
        },
        float: {
          '0%, 100%': {
            transform: 'translateY(0px)',
          },
          '50%': {
            transform: 'translateY(-20px)',
          },
        },
        rotateSlow: {
          '0%': {
            transform: 'rotate(0deg)',
          },
          '100%': {
            transform: 'rotate(360deg)',
          },
        },
        shimmer: {
          '0%': {
            transform: 'translateX(-100%)',
          },
          '100%': {
            transform: 'translateX(100%)',
          },
        },
      },
      boxShadow: {
        'neon-cyan': '0 0 20px #00f5ff, 0 0 40px #00f5ff, 0 0 60px #00f5ff',
        'neon-magenta': '0 0 20px #ff00ff, 0 0 40px #ff00ff, 0 0 60px #ff00ff',
        'neon-gold': '0 0 20px #ffd700, 0 0 40px #ffd700, 0 0 60px #ffd700',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};

export default config;
