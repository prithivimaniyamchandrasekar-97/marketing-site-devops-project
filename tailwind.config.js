/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FACC15',
          dark: '#A16207',
          light: '#FEFCE8',
        },
        accent: {
          DEFAULT: '#7C3AED',
          dark: '#4C1D95',
          light: '#EDE9FE',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 25px 90px rgba(250, 204, 21, 0.15)',
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(250,204,21,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(67,56,202,0.04) 1px, transparent 1px)',
        'signal-radial':
          'radial-gradient(circle at 20% 20%, rgba(250,204,21,0.12), transparent 55%), radial-gradient(circle at 80% 0%, rgba(124,58,237,0.16), transparent 45%)',
      },
      backgroundSize: {
        'grid-size': '32px 32px',
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}

