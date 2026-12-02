/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        airway: {
          navy: '#2B4C6F',
          deep: '#1C334D',
          steel: '#35577C',
          cyan: '#64B2E4',
          cyanDark: '#3E92CA',
          cyanSoft: '#EBF5FC',
          alabaster: '#FBF9F5',
          stone: '#F5F3EF',
          ink: '#181716',
          // Akzent Gelb (Kursflyer / alte Homepage)
          sun: '#FCDC34',
          sunDeep: '#E9C200',
          sunSoft: '#FFF8DB',
          sunSurface: '#FDF1BF',
          sunInk: '#5C4A00',
        },
        surface: {
          50: '#FBF9F5',
          100: '#F7FAFC',
          200: '#EDF2F7',
          300: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['Ubuntu', 'system-ui', 'sans-serif'],
        display: ['Ubuntu', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        subtle: '0 1px 3px 0 rgba(24, 23, 22, 0.04), 0 1px 2px 0 rgba(24, 23, 22, 0.02)',
        premium: '0 10px 30px -5px rgba(28, 51, 77, 0.07), 0 4px 12px -2px rgba(28, 51, 77, 0.03)',
        elevated: '0 22px 45px -12px rgba(28, 51, 77, 0.10), 0 8px 18px -4px rgba(28, 51, 77, 0.04)',
      },
    },
  },
  plugins: [],
};
