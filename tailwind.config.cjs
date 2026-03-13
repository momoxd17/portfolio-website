/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      container: {
        center: true,
        padding: "1.5rem"
      },
      colors: {
        "bg-main": "#020617"
      },
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "Inter", "sans-serif"]
      },
      borderRadius: {
        xl: "1.25rem"
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(circle at top, rgba(96,165,250,0.14), transparent 55%)"
      },
      animation: {
        "slow-spin": "slow-spin 20s linear infinite",
        float: "float 8s ease-in-out infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        "gradient-x": "gradient-x 18s ease infinite alternate"
      },
      keyframes: {
        "slow-spin": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" }
        },
        "pulse-soft": {
          "0%, 100%": { opacity: 0.45 },
          "50%": { opacity: 0.8 }
        },
        "gradient-x": {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        }
      }
    }
  },
  plugins: []
};

