/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#142642',
          deep: '#0E1C33',
          muted: '#243A5E',
          soft: '#EEF1F5',
        },
        espresso: {
          DEFAULT: '#3B281E',
          light: '#5A4032',
        },
        cream: {
          DEFAULT: '#F6F2EC',
          warm: '#EFE9DF',
          paper: '#FBF9F5',
        },
        stone: {
          panel: '#E9E7E3',
          line: '#DCD5CA',
          ink: '#555C66',
        },
        brass: {
          DEFAULT: '#9E6E32',
          dark: '#7D5523',
          soft: '#F2E7D8',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(20, 38, 66, 0.08)',
        card: '0 4px 18px -6px rgba(20, 38, 66, 0.06)',
      },
    },
  },
  plugins: [],
}
