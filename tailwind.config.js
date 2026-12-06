/** Design tokens come straight from the brief: no default Tailwind palette or fonts. */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      paper: '#FAFAF9',
      ink: '#111827',
      cobalt: '#1D4ED8',
      lime: '#D9F99D',
    },
    fontFamily: {
      display: ['"Space Grotesk"', 'sans-serif'],
      sans: ['"DM Sans"', 'sans-serif'],
      mono: ['"IBM Plex Mono"', 'monospace'],
    },
    extend: {},
  },
  plugins: [],
}
