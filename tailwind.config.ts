import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: 'var(--color-bg)',
        fg: 'var(--color-fg)',
        accent: 'var(--color-accent)',
        surface: 'var(--color-surface)',
        primary: 'var(--color-primary)',
      },
      borderRadius: {
        'card': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px rgba(0, 82, 255, 0.12)',
        'glow': '0 0 15px rgba(0, 82, 255, 0.7)',
      },
    },
  },
  plugins: [],
}

export default config
