/** @type {import('tailwindcss').Config} */
const defaultTheme = require("tailwindcss/defaultTheme");
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    screens: {
      xs: "475px",
      ...defaultTheme.screens,
    },
    container: {
      center: true,
      padding: {
        DEFAULT: "10px",
        // sm: "1rem",
        // lg: "2rem",
        // xl: "3rem",
        // "2xl": "4rem",
      },
    },
    extend: {
      colors: {
        primary: "#095EB2",
        secondary: "#2EE5C2",
        elderly: "#07A0A0",
        parents: "#DB7575",
        women: "#C63030",
        teachers: "#C1A633",
        teens: "#64508C",
        childern: "#78D5D7",
      },
      screens: {
        sm: "640px",
        md: "650px", // Updated 'md' breakpoint
        lg: "1024px",
        xl: "1280px",
        "2xl": "1536px",
      },
    },
    fontFamily: {
      sans: ["Almarai", ...defaultTheme.fontFamily.sans],
    },
  },
  plugins: [require("@tailwindcss/forms")],
};
