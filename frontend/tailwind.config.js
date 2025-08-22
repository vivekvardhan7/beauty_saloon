/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFCFA',
          100: '#FBF8F5',
          200: '#F5EFE9',
          300: '#EFE6DD',
          400: '#E9DDD1',
          500: '#E3D4C5',
          600: '#D7C4B1',
          700: '#CBB49D',
          800: '#BFA489',
          900: '#B39475',
        },
        brown: {
          50: '#F7F3F1',
          100: '#EFE7E3',
          200: '#DFCFC7',
          300: '#CFB7AB',
          400: '#BF9F8F',
          500: '#6B3A2A',
          600: '#5F3426',
          700: '#532E22',
          800: '#47281E',
          900: '#3B221A',
        },
        'dark-brown': {
          50: '#F2EDEB',
          100: '#E5DBD7',
          200: '#CBB7AF',
          300: '#B19387',
          400: '#976F5F',
          500: '#4A1F16',
          600: '#431C14',
          700: '#3C1912',
          800: '#351610',
          900: '#2E130E',
        },
        'dark-red': {
          50: '#F5E6E6',
          100: '#EBCFCF',
          200: '#D79F9F',
          300: '#C36F6F',
          400: '#AF3F3F',
          500: '#8B0000',
          600: '#7D0000',
          700: '#6F0000',
          800: '#610000',
          900: '#530000',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'strong': '0 10px 40px -10px rgba(0, 0, 0, 0.15), 0 2px 10px -2px rgba(0, 0, 0, 0.05)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },
    },
  },
  plugins: [],
}
