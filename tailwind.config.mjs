/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#E6EBF5',
          100: '#CCD6EB',
          200: '#99ADD6',
          300: '#6685C2',
          400: '#335CAD',
          500: '#001E6C',
          600: '#001856',
          700: '#001241',
          800: '#000C2B',
          900: '#000616',
        },
        secondary: {
          50: '#FFF4E6',
          100: '#FFE9CC',
          200: '#FFD299',
          300: '#FFBC66',
          400: '#FFA533',
          500: '#FF6B00',
          600: '#CC5600',
          700: '#994000',
          800: '#662B00',
          900: '#331500',
        },
        accent: {
          blue: '#0039A6',
          orange: '#FF8533',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      boxShadow: {
        'primary': '0 4px 14px 0 rgba(0, 30, 108, 0.15)',
        'secondary': '0 4px 14px 0 rgba(255, 107, 0, 0.15)',
        'xl-primary': '0 20px 40px -10px rgba(0, 30, 108, 0.2)',
        'xl-secondary': '0 20px 40px -10px rgba(255, 107, 0, 0.2)',
      },
    },
  },
  plugins: [],
}