/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: { center: true, screens: { sm: '640px', md: '768px', lg: '1024px', xl: '1240px' } },
    extend: {
      colors: {
        sdblue: { DEFAULT: '#03C6F0', 600: '#00AFD6', 700: '#0284A8' },
        sdgreen: { DEFAULT: '#8CE88B', 600: '#6EE074' },
        ink: '#0A1626',
        sdtext: '#0f172a',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Helvetica Neue', 'Arial'],
      },
    },
  },
  plugins: [],
}
