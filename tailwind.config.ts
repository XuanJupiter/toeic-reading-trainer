import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#18222f",
        mist: "#f5f1ea",
        latte: "#f2e8d8",
        paper: "#fffdf9",
        slate: "#617182",
        coral: "#dd6b4d",
        ocean: "#1f7a8c",
        pine: "#166c63",
        glow: "#f7c987",
        danger: "#b42318"
      },
      fontFamily: {
        display: ["Avenir Next", "Segoe UI", "Trebuchet MS", "sans-serif"],
        body: ["Avenir", "Helvetica Neue", "Segoe UI", "sans-serif"],
        reading: ["Iowan Old Style", "Palatino Linotype", "Book Antiqua", "serif"]
      },
      boxShadow: {
        card: "0 18px 45px rgba(24, 34, 47, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
