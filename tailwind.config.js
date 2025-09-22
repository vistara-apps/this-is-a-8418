/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(230 40% 15%)',
        accent: 'hsl(180 60% 50%)',
        primary: 'hsl(250 70% 55%)',
        surface: 'hsl(230 40% 20%)',
        textPrimary: 'hsl(0 0% 95%)',
        textSecondary: 'hsl(0 0% 70%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 5px 15px hsla(0, 0%, 0%, 0.1)',
      },
      spacing: {
        'lg': '24px',
        'md': '16px',
        'sm': '8px',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.25, 0.8, 0.25, 1)',
        'slide-up': 'slideUp 400ms cubic-bezier(0.25, 0.8, 0.25, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}