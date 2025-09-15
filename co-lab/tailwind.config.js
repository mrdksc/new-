/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./app/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        bg: "#E3F0E7",
        mint: "#F1F7F4",
        card: "#FFFFFF",
        border: "#D9E6DF",
        teal: {
          DEFAULT: "#2A6E7B",
          hover: "#255F6A",
          dark: "#0F4A46"
        },
        muted: "#335A57"
      },
      boxShadow: {
        soft: "0 6px 20px rgba(0,0,0,0.06)"
      },
      borderRadius: {
        '2xl': '1rem'
      }
    },
  },
  plugins: [],
}
