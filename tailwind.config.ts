import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        alabaster: '#F7F7F5',
        sheet: '#FFFFFF',
        rail: '#ECECE8',
        'border-stone': '#DCDCD6',
        carbon: '#16181B',
        'carbon-soft': '#22252A',
        crimson: '#C4161C',
        'crimson-hover': '#9F1116',
        'crimson-soft': '#FCEFEF',
        'crimson-deep': '#8E1015',
        'ink-main': '#181A1E',
        'ink-muted': '#525760',
        'open-green': '#157347',
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
