/** @type {import('tailwindcss').Config} */
export default {
    content: ['src/**/*.{vue,ts,tsx}'],
    prefix: 'tw-',
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                header: 'var(--color-header)',
            },
            borderRadius: {
                base: 'var(--radius-base)',
            },
            fontFamily: {
                body: ['var(--font-body)', 'sans-serif'],
            },
        },
    },
}
