/** @type {import('tailwindcss').Config} */
// Colours read CSS variables so each site theme (Blueprint, Neon Lab, Ember Shop) can recolour the whole UI.
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        carbon: v('carbon'),
        panel: v('panel'),
        bone: v('bone'),
        ember: v('ember'),
        laser: v('laser'),
        mute: v('mute'),
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'build-plate':
          'linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};
