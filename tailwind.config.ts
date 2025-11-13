import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f9ff',
          100: '#eaf2ff',
          200: '#cfe2ff',
          300: '#a6c8ff',
          400: '#74a6ff',
          500: '#4a86ff',
          600: '#2f65f0',
          700: '#234fd1',
          800: '#1f42a8',
          900: '#1e3b85'
        },
        card: '#ffffff',
        cardDark: '#1f1f23',
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.06)',
      },
      borderRadius: {
        xl: '1rem',
      },
    },
  },
  plugins: [],
}

export default config
