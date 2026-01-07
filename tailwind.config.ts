import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6366f1",
      },
      boxShadow: {
        glass: "0 20px 40px rgba(0,0,0,0.5)",
      },
    },
  },
};

export default config;
