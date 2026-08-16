/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        factory: {
          base: '#050a08',
          pine: '#0b1712',
          card: '#12241d',
          editor: '#08110d',
          emerald: '#10b981',
          mint: '#34d399',
          cyan: '#06b6d4',
          amber: '#f59e0b',
          border: '#1b3b2f',
          text: '#f0fdf4',
          muted: '#86efac',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Menlo', 'monospace'],
      }
    },
  },
  plugins: [],
}
