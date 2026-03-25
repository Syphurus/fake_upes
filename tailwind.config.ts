import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "upes-purple": "#4A2F8F",
        "upes-blue": "#2B5FD9",
        "upes-dark-blue": "#1E5799",
        "upes-light-blue": "#29B6F6",
        "upes-orange": "#FFA726",
        "upes-red": "#EF5350",
        "upes-green": "#22C55E",
        "upes-gray": "#6B7280",
        "upes-header": "#111827",
        "upes-bg": "#F3F4F6",
        "upes-card-alt": "#F9FAFB",
      },
      backgroundImage: {
        "sidebar-gradient":
          "linear-gradient(180deg, #4A2F8F 0%, #3D5DB8 50%, #2B5FD9 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
