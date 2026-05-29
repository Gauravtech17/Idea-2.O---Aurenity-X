/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        unionBlue: {
          light: '#1e5bbd',
          DEFAULT: '#0B3D91',
          dark: '#07275d',
        },
        unionRed: {
          light: '#f13b42',
          DEFAULT: '#D71920',
          dark: '#ab1217',
        },
        bankGray: {
          light: '#FAFBFC',
          DEFAULT: '#F5F7FA',
          dark: '#E4E7EB',
        },
        darkText: '#1F2937',
        success: '#10B981',
        warning: '#F59E0B',
        danger: '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
