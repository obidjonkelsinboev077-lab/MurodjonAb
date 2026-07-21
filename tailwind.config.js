/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        dark: '#0a0e27',
        'dark-light': '#1a1f3a',
        gold: '#d4af37',
        gray: {
          300: '#e2e8f0',
          400: '#94a3b8',
        },
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'subtle-grid': `
          linear-gradient(rgba(212, 175, 55, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(212, 175, 55, 0.03) 1px, transparent 1px)
        `,
      },
      backgroundSize: {
        'subtle-grid': '100px 100px',
      },
      boxShadow: {
        glow: '0 0 30px rgba(212, 175, 55, 0.3)',
      },
    },
  },
  plugins: [],
};
