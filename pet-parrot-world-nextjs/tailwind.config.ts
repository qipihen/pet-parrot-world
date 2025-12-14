import type { Config } from "tailwindcss";

export default {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    DEFAULT: '#6B9F3E',
                    light: '#E8F4DD',
                    hover: '#5A8734',
                    text: '#FFFFFF',
                },
                olive: {
                    DEFAULT: '#8B7355',
                    light: '#F5F1ED',
                    hover: '#6F5C45',
                },
                navy: '#1E2A3A',
                paper: '#FAF9F7',
                heading: '#2C3E50',
                body: '#5A6C7D',
            },
            fontFamily: {
                sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', 'sans-serif'],
            },
            fontSize: {
                h1: ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
                h2: ['2rem', { lineHeight: '1.3', fontWeight: '700' }],
                h3: ['1.75rem', { lineHeight: '1.3', fontWeight: '700' }],
                h4: ['1.25rem', { lineHeight: '1.4', fontWeight: '700' }],
                h5: ['1rem', { lineHeight: '1.5', fontWeight: '600' }],
            },
        },
    },
    plugins: [],
} satisfies Config;
