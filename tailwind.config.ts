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
        primary: {
          50: '#f0f4f8',
          100: '#d9e2ec',
          200: '#bcccdc',
          300: '#9fb3c8',
          400: '#829ab1',
          500: '#627d98',
          600: '#486581',
          700: '#334e68',
          800: '#243b53',
          900: '#102a43',
        },
        accent: {
          50: '#fffbf0',
          100: '#fef5dd',
          200: '#fceabb',
          300: '#fbdf99',
          400: '#f9d477',
          500: '#d4af37',
          600: '#c5a028',
          700: '#9a7d1f',
          800: '#6f5a16',
          900: '#44370e',
        },
        navy: {
          50: '#e8eef5',
          100: '#d1dce8',
          200: '#a3b9d1',
          300: '#7596ba',
          400: '#4773a3',
          500: '#1a5490',
          600: '#154373',
          700: '#103256',
          800: '#0b2139',
          900: '#06101c',
        },
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '65ch',
            color: '#333',
            lineHeight: '1.8',
            'h2': {
              marginTop: '2em',
              marginBottom: '1em',
            },
            'h3': {
              marginTop: '1.6em',
              marginBottom: '0.6em',
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
export default config
