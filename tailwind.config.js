/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Baloo 2"', 'system-ui', 'sans-serif'],
        body: ['"Nunito"', 'system-ui', 'sans-serif']
      },
      colors: {
        foster: {
          pink: '#FBB1BD',
          purple: '#C5B3FF',
          blue: '#A3D5FF',
          yellow: '#FFE59D',
          teal: '#A0E7E5'
        }
      },
      borderRadius: {
        '3xl': '1.75rem'
      },
      boxShadow: {
        soft: '0 18px 45px rgba(15, 23, 42, 0.12)'
      }
    }
  },
  plugins: []
};

