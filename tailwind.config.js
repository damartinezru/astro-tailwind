module.exports = {
  content: [
    './src/**/*.{astro,js,jsx,ts,tsx,mdx}',
  ],
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
  ],
};