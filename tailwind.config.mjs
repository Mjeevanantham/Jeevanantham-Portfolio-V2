/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: 'var(--color-bg)',
        onSurface: 'var(--color-text)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
