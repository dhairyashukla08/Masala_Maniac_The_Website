// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }









/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class', // Enable dark mode with the 'dark' class
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#f59e0b', // yellow-500 for light mode
          dark: '#d97706',  // yellow-600 for dark mode
        },
        text: {
          primary: {
            light: '#111827', // gray-900 for light mode
            dark: '#f3f4f6',  // gray-100 for dark mode
          },
          secondary: {
            light: '#374151', // gray-700 for light mode
            dark: '#9ca3af',  // gray-400 for dark mode
          },
        },
        background: {
          light: '#f9fafb', // gray-50 for light mode
          dark: '#1f2937',  // gray-800 for dark mode
          secondary: {
            light: '#e5e7eb', // gray-200 for light mode
            dark: '#374151',  // gray-700 for dark mode
          },
        },
        border: {
          light: '#d1d5db', // gray-300 for light mode
          dark: '#4b5563',  // gray-600 for dark mode
        },
      },
    },
  },
  plugins: [],
};