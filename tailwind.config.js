/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#4F46E5',
          dark: '#312E81',
          light: '#EEF2FF',
        },
        accent: {
          DEFAULT: '#0EA5E9',
          dark: '#0369A1',
          light: '#E0F2FE',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 20px 80px rgba(79, 70, 229, 0.15)',
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(79,70,229,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(79,70,229,0.08) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-size': '32px 32px',
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}

