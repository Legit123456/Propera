import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// export default defineConfig({
//   plugins: [
//     react(),
//     tailwindcss(),
//   ],
// })

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#8B5CF6", // main purple
        secondary: "#9333EA", // darker purple
        accent: "#84cc16", // green accent
        dark: "#111111",
        olive: "#3f4219", // used for green icons background
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(180deg, #8B5CF6 0%, #9333EA 100%)',
      },
    },
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
}