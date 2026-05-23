/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#5BC0BE',
          dark: '#4AA8A6',
          light: '#7DD1CF',
          50: '#E8F8F7',
          100: '#D1F1F0',
        },
        secondary: {
          DEFAULT: '#FF6B6B',
          dark: '#E85555',
        },
        accent: {
          DEFAULT: '#FFD166',
          dark: '#E5BC5C',
        },
        dark: {
          DEFAULT: '#1A1A2E',
          light: '#16213E',
        },
        gray: {
          50: '#F8F9FA',
          100: '#F1F3F5',
          200: '#E9ECEF',
          300: '#DEE2E6',
          400: '#CED4DA',
          500: '#ADB5BD',
          600: '#868E96',
          700: '#495057',
          800: '#343A40',
          900: '#212529',
        }
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(91, 192, 190, 0.15)',
        'card': '0 2px 12px rgba(0, 0, 0, 0.08)',
        'float': '0 8px 30px rgba(0, 0, 0, 0.12)',
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '20px',
        '3xl': '24px',
      }
    },
  },
  plugins: [],
}