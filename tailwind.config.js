/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        canvas: '#0B0B0C',
        surface: '#121214',
        elevated: '#18181B',
        line: '#232327',
        accent: {
          DEFAULT: '#FF5500',
          hover: '#E84D00',
        },
        ink: {
          primary: '#F3F3F0',
          secondary: '#A0A0A8',
          muted: '#6E6E77',
        },
      },
    },
  },
  plugins: [],
};
