/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        background: '#1a1a1a',
        text: '#e0e0e0',
        gold: '#e5a91a',
        teal: '#26c6da',
        green: '#4caf50',
        coral: '#ff6b6b',
      },
    },
  },
  plugins: [],
};
