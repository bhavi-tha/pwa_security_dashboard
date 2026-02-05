/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Look for Tailwind classes in all src files
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        cyberRed: "#ff4d4d",
        cyberBlue: "#3399ff",
        cyberYellow: "#ffcc00"
      }
    }
  },
  plugins: [],
};
