import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0F0F19',
        accent: '#00C8FF',
        surface: '#1A1A2E',
        'surface-light': '#252540',
      },
    },
  },
  plugins: [],
}
export default config
