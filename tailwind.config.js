/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        foreground: "#fafafa",
        accent: {
          DEFAULT: '#3b82f6',
          muted: 'rgba(59, 130, 246, 0.1)',
        },
      },
    },
  },
  plugins: [],
};