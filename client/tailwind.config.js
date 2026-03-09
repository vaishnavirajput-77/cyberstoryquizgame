/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                neonBlue: '#00d2ff',
                neonPurple: '#b026ff',
                darkBg: '#0a0a0f',
            },
            fontFamily: {
                cyber: ['Orbitron', 'sans-serif'],
                code: ['Fira Code', 'monospace']
            }
        },
    },
    plugins: [],
}
