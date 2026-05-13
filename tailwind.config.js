export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#0062FF',     /* Primary Action */
          purple: '#6B46C1',   /* Secondary Accent */
          heading: '#1A202C',  /* Gunmetal Blue */
          body: '#4A5568',     /* Charcoal Gray */
          divider: '#EDF2F7',  /* Light Divider */
          cyan: '#0DF2FF',
          magenta: '#D633FF',
          indigo: '#6366F1',
          offwhite: '#F8FAFC',
          softwhite: '#FBFCFE',
          white: '#FFFFFF'
        }
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #0DF2FF 0%, #6B46C1 50%, #D633FF 100%)',
        'brand-gradient-alt': 'linear-gradient(135deg, #0062FF 0%, #D633FF 100%)'
      }
    },
  },
  plugins: [],
}
