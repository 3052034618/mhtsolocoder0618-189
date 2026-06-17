/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "sm": "640px",
        "md": "768px",
        "lg": "1024px",
        "xl": "1200px",
      },
    },
    extend: {
      colors: {
        primary: {
          50: "#F0FAF8",
          100: "#D9F1EC",
          200: "#B0E2D8",
          300: "#7FCDC0",
          400: "#50B5A5",
          500: "#2A9D8F",
          600: "#207F73",
          700: "#1A655B",
          800: "#175049",
          900: "#15423C",
        },
        accent: {
          50: "#FFF8E8",
          100: "#FEEFC3",
          200: "#FDE088",
          300: "#FBD24D",
          400: "#F9C731",
          500: "#E9C46A",
          600: "#D4A93C",
          700: "#B0882C",
          800: "#8D6B24",
          900: "#73561C",
        },
        coral: {
          50: "#FEF2EA",
          100: "#FDE1CF",
          200: "#FAC89F",
          300: "#F7A96C",
          400: "#F58D46",
          500: "#F4A261",
          600: "#E07A30",
          700: "#B86020",
          800: "#944C1B",
          900: "#794019",
        },
        sand: {
          50: "#FDFBF8",
          100: "#FAF8F5",
          200: "#F5F0E8",
          300: "#EBE3D5",
          400: "#D9CCB6",
          500: "#C4B294",
        },
        ink: {
          50: "#F4F6F7",
          100: "#E3E8EA",
          200: "#C6CED3",
          300: "#9FA9B2",
          400: "#6B7280",
          500: "#4A5563",
          600: "#374151",
          700: "#264653",
          800: "#1E2A33",
          900: "#11181C",
        },
      },
      fontFamily: {
        serif: ['"Noto Serif SC"', '"Source Han Serif SC"', 'Georgia', 'serif'],
        sans: ['"PingFang SC"', '"Microsoft YaHei"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 8px rgba(38, 70, 83, 0.06), 0 1px 2px rgba(38, 70, 83, 0.04)',
        card: '0 4px 16px rgba(38, 70, 83, 0.08), 0 1px 3px rgba(38, 70, 83, 0.05)',
        pop: '0 8px 24px rgba(38, 70, 83, 0.12), 0 2px 6px rgba(38, 70, 83, 0.06)',
      },
      borderRadius: {
        xl: '14px',
        '2xl': '20px',
        '3xl': '28px',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-down': {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pop': {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.15)' },
          '100%': { transform: 'scale(1)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.4s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-down': 'slide-down 0.3s ease-out',
        'pop': 'pop 0.3s ease-out',
      },
    },
  },
  plugins: [],
};
