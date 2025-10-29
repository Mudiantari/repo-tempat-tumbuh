/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{html,js}"],
    theme: {
        extend: {
            screens: {
                'xs': '300px',
                'sm': '640px',
                'md': '768px',
                'lg': '1024px',
                'xl': '1280px',
                '2xl': '1536px',
                '3xl': '1700px',
                '4xl': '2000px',
            },
            colors: {
                'custom1': '#FCFCFC',
                'custom2': '#3D37A4',
                'custom3': '#222222',
                'custom4': '#DCB65C',
                'custom5': '#04CB97',
                'custom6': '#86D1DA',
                'custom7': '#D9D9D9',
                'custom8': '#03946E',
                'custom9': '#D2A12E',
                'custom10': '#5BC1CD'
            },
            fontFamily: {
                'Quicksand': ['Quicksand'],
                'Inter': ['Inter'],
            }
        },
    },
    plugins: [],
};
