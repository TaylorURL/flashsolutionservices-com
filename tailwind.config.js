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
        ink: { DEFAULT: token('ink'), body: token('ink-body'), line: token('ink-line'), edge: token('ink-edge'), pale: token('ink-pale') },
        panel: token('panel'),
        accent: { DEFAULT: token('accent'), deep: token('accent-deep') },
        flash: { DEFAULT: token('flash'), hover: token('flash-hover') },
        danger: token('danger'),
      },
      fontFamily: {
        sans: ['Instrument Sans', 'Instrument Sans Fallback', 'system-ui', 'sans-serif'],
      },
      borderRadius: { DEFAULT: '3px' },
      boxShadow: { lift: token('lift') },
      minHeight: { control: token('control-height') },
      minWidth: { control: token('control-height') },
      spacing: { header: token('header-height'), gutter: token('gutter') },
    },
  },
  plugins: [],
};
