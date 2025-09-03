/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        'primary': '#3B82F6',
        'secondary': '#64748B',
        'accent': '#F59E0B',
      }
    },
  },
  plugins: [],
}

