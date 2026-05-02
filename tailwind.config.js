/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0D1117',
        'tidy-blue': '#1FA1F0',
        'tidy-blue-dark': '#1779C7',
        'tidy-yellow': '#F4C430',
        ink: '#0F172A',
        slate: '#475569',
        muted: '#94A3B8',
        light: '#F1F5F9'
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Segoe UI', '-apple-system', 'BlinkMacSystemFont', 'Helvetica', 'sans-serif']
      }
    }
  },
  plugins: []
};
