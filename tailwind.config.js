/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        apple: {
          50: '#f5f5f7',
          100: '#efefef',
          200: '#e5e5e7',
          300: '#d2d2d7',
          400: '#a1a1a6',
          500: '#86868b',
          600: '#5a5a5f',
          700: '#424245',
          800: '#1d1d1f',
          900: '#0a0a0a',
          950: '#000000',
          blue: '#0071e3',
          'blue-hover': '#0077ed',
        },
      },
      fontFamily: {
        system: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', '"Helvetica Neue"', 'sans-serif'],
      },
      borderRadius: {
        'apple-sm': '6px',
        'apple-md': '8px',
        'apple-lg': '12px',
        'apple-xl': '16px',
      },
      boxShadow: {
        'apple-sm': '0 2px 10px rgba(0, 0, 0, 0.08)',
        'apple-md': '0 8px 24px rgba(0, 0, 0, 0.12)',
        'apple-lg': '0 16px 40px rgba(0, 0, 0, 0.16)',
      },
      spacing: {
        safe: 'max(1rem, env(safe-area-inset-bottom))',
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out',
        'slide-down': 'slide-down 0.3s ease-out',
      },
    },
  },
  plugins: [],
}

