import flowbite from "flowbite/plugin";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "node_modules/flowbite-react/**/*.{js,jsx,ts,tsx}", // include Flowbite React
  ],
  theme: {
    extend: {},
  },
  plugins: [
    flowbite, // use imported plugin
  ],
};
