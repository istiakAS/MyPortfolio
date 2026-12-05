/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        mist: {
          alabaster: '#F8FAFC',
          indigo: '#EEF2FF',
          mint: '#F0FDFA',
        },
        slateInk: {
          primary: '#0F172A',
          secondary: '#475569',
          active: '#1E293B',
        },
        cobalt: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          tint: '#EFF6FF',
          tintHover: '#DBEAFE',
          border: '#BFDBFE',
        },
        violetAccent: {
          DEFAULT: '#7C3AED',
          hover: '#6D28D9',
        },
        tealAccent: {
          DEFAULT: '#0D9488',
          hover: '#0F766E',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.03em',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(15, 23, 42, 0.06)',
        card: '0 8px 30px rgba(15, 23, 42, 0.04)',
        'cta-primary': '0 4px 14px 0 rgba(37, 99, 235, 0.35)',
      },
      animation: {
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}
