export default {
  darkMode: 'class',
  content: [
    './index.html',
    './js/**/*.js',
  ],
  theme: {
    extend: {
      // Mesmos valores das variáveis em css/style.css
      colors: {
        'surface': '#2A2A2A',
        'surface-container-low': '#242424',
        'surface-container': '#2A2A2A',
        'surface-container-highest': '#333333',
        'surface-highest': '#333333',
        'on-surface': '#ffffff',
        'on-surface-variant': '#adaaaa',
        'primary': 'rgba(var(--accent-color-rgb), <alpha-value>)',
      },
      opacity: { 6: '0.06', 8: '0.08', 12: '0.12', 88: '0.88' },
      transitionDuration: { 400: '400ms' },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
