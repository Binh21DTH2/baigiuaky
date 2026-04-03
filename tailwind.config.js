/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f6f9ff',
          100: '#eef4fe',
          200: '#dde9fd',
          300: '#c1d8fb',
          400: '#9ec3f7',
          500: '#76a4f3',
          600: '#5a85e8',
          700: '#4366d6',
          800: '#3a52ad',
          900: '#0f172a', // Main primary color
        },
        secondary: {
          50: '#fffbf5',
          100: '#fef7ec',
          200: '#fdecd3',
          300: '#fcddb5',
          400: '#fac17d',
          500: '#f8a945',
          600: '#e2b875', // Main secondary color (gold)
          700: '#c18c3a',
          800: '#9f6e2f',
          900: '#7d5621',
        },
        accent: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          500: '#22c55e', // Green accent for availability
          600: '#16a34a',
          700: '#15803d',
        },
        dark: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#0f172a',
        }
      },
      fontFamily: {
        sans: ['Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      boxShadow: {
        'luxury': '0 20px 60px rgba(15, 23, 42, 0.15)',
        'luxury-lg': '0 40px 80px rgba(15, 23, 42, 0.2)',
      },
    },
  },
  plugins: [],
}
