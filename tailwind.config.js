/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        heading: ["Cairo", "ui-sans-serif", "system-ui"],
        body: ["Tajawal", "ui-sans-serif", "system-ui"],
      },
      colors: {
        primary: {
          50: "#eef7ff",
          100: "#d9ecff",
          200: "#b9dcff",
          300: "#8bc5ff",
          400: "#5ca6ff",
          500: "#2a7bff",
          600: "#1d5dec",
          700: "#1a4bcc",
          800: "#1b3ca3",
          900: "#1b347f",
        },
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("tailwindcss-rtl"),
  ],
}

