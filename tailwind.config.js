// Every color resolves to a custom property in src/styles/index.css; no color values live here.
const token = (name) => `var(--${name})`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  future: {
    // Keeps a tap on a touch screen from leaving a hover state stuck on.
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      colors: {
        wall: token('wall'),
        panel: token('panel'),
        ink: { DEFAULT: token('ink'), body: token('ink-body'), line: token('ink-line'), pale: token('ink-pale') },
        tape: { DEFAULT: token('tape'), deep: token('tape-deep') },
        flash: { DEFAULT: token('flash'), hover: token('flash-hover') },
        danger: token('danger'),
        paint: {
          clay: token('paint-clay'),
          mint: token('paint-mint'),
          butter: token('paint-butter'),
          sage: token('paint-sage'),
          sky: token('paint-sky'),
          grass: token('paint-grass'),
        },
      },
      fontFamily: {
        sans: ['Instrument Sans', 'Instrument Sans Fallback', 'system-ui', 'sans-serif'],
        display: ['Bricolage Grotesque', 'Bricolage Grotesque Fallback', 'system-ui', 'sans-serif'],
      },
      borderRadius: { DEFAULT: '2px' },
      minHeight: { control: token('control-height') },
      minWidth: { control: token('control-height') },
      spacing: { header: token('header-height'), gutter: token('gutter') },
    },
  },
  plugins: [],
};
