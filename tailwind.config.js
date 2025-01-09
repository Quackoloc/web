import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  daisyui: {
    themes: [
      {
        quackolocLight: {
          primary: '#fbbf24',
          secondary: '#3b82f6',
          accent: '#c084fc',
          neutral: '#292524',
          'base-100': '#f6f6f6',
          info: '#00c9ff',
          success: '#16a34a',
          warning: '#fb923c',
          error: '#dc2626',
        },
      },
      {
        quackolocDark: {
          primary: '#fbbf24',
          secondary: '#3b82f6',
          accent: '#c084fc',
          neutral: '#f6f6f6',
          'base-100': '#292524',
          info: '#00c9ff',
          success: '#16a34a',
          warning: '#fb923c',
          error: '#dc2626',
        },
      },
    ],
  },
  plugins: [daisyui],
};
