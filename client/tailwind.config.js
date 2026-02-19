/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2D2B55", // Deep Purple Background
        secondary: "#1E1E3F", // Darker Purple
        accent: "#FF007F", // Hot Pink
        highlight: "#00E5FF", // Cyan
        warning: "#FFD700", // Anime Gold/Yellow
        success: "#00FF9F", // Neon Green
        muted: "#A599E9", // Light Purple/Blue text
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'], // More rounded, friendly font
        display: ['Fredoka', 'sans-serif'], // Anime-style rounded headings
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
        'float': 'float 6s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      }
    },
  },
  plugins: [],
}
