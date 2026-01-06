import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Głębokie tła
                'void': '#020617',
                'void-light': '#0f172a',
                'void-dark': '#000208',

                // Główny akcent - Neon Cyan/Blue
                'neon-blue': {
                    DEFAULT: '#06b6d4',
                    glow: '#22d3ee',
                    bright: '#67e8f9',
                    dim: 'rgba(6, 182, 212, 0.1)',
                    muted: 'rgba(6, 182, 212, 0.3)',
                },

                // Drugi akcent - Electric Purple/Magenta
                'neon-purple': {
                    DEFAULT: '#d946ef',
                    glow: '#e879f9',
                    dim: 'rgba(217, 70, 239, 0.1)',
                },

                // Warm akcenty dla kontrastu (CTA, urgency)
                'neon-orange': {
                    DEFAULT: '#f97316',
                    glow: '#fb923c',
                },
                'neon-rose': {
                    DEFAULT: '#f43f5e',
                    glow: '#fb7185',
                },
                'neon-green': {
                    DEFAULT: '#10b981',
                    glow: '#34d399',
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'glass': 'linear-gradient(145deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%)',
                'shimmer': 'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.1) 50%, rgba(255,255,255,0) 100%)',
                // Premium gradients
                'gradient-cyber': 'linear-gradient(135deg, #06b6d4 0%, #d946ef 100%)',
                'gradient-sunset': 'linear-gradient(135deg, #f97316 0%, #f43f5e 100%)',
                'gradient-aurora': 'linear-gradient(135deg, #10b981 0%, #06b6d4 50%, #d946ef 100%)',
                'gradient-mesh': 'radial-gradient(at 40% 20%, hsla(180,100%,50%,0.3) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(280,100%,50%,0.2) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(200,100%,50%,0.2) 0px, transparent 50%)',
                // Card backgrounds
                'card-gradient': 'linear-gradient(180deg, rgba(15, 23, 42, 0.8) 0%, rgba(2, 6, 23, 0.9) 100%)',
                'card-shine': 'linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.03) 45%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.03) 55%, transparent 60%)',
            },
            animation: {
                // Float variants
                'float': 'float 6s ease-in-out infinite',
                'float-slow': 'float 8s ease-in-out infinite',
                'float-fast': 'float 4s ease-in-out infinite',
                'float-delayed': 'float 6s ease-in-out infinite 2s',

                // Glow variants
                'glow': 'glow 2s ease-in-out infinite alternate',
                'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
                'glow-intense': 'glow-intense 1.5s ease-in-out infinite alternate',

                // Shimmer
                'shimmer': 'shimmer 2s linear infinite',
                'shimmer-slow': 'shimmer 3s linear infinite',

                // Pulse variants
                'pulse-fast': 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',

                // Marquee
                'marquee': 'marquee 30s linear infinite',
                'marquee-fast': 'marquee 20s linear infinite',

                // Spin variants
                'spin-slow': 'spin 8s linear infinite',

                // Scale pulse
                'scale-pulse': 'scale-pulse 2s ease-in-out infinite',

                // Gradient shift
                'gradient-shift': 'gradient-shift 3s ease infinite',

                // Bounce subtle
                'bounce-subtle': 'bounce-subtle 2s ease-in-out infinite',

                // Fade in variants
                'fade-in': 'fade-in 0.5s ease-out',
                'fade-in-up': 'fade-in-up 0.6s ease-out',
                'fade-in-down': 'fade-in-down 0.6s ease-out',
            },
            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
                glow: {
                    '0%': { boxShadow: '0 0 10px rgba(6, 182, 212, 0.5)' },
                    '100%': { boxShadow: '0 0 30px rgba(6, 182, 212, 0.8), 0 0 60px rgba(6, 182, 212, 0.4)' },
                },
                'glow-pulse': {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(6, 182, 212, 0.4)' },
                    '50%': { boxShadow: '0 0 40px rgba(6, 182, 212, 0.7), 0 0 80px rgba(6, 182, 212, 0.3)' },
                },
                'glow-intense': {
                    '0%': { boxShadow: '0 0 20px rgba(6, 182, 212, 0.6), inset 0 0 20px rgba(6, 182, 212, 0.1)' },
                    '100%': { boxShadow: '0 0 40px rgba(6, 182, 212, 1), 0 0 80px rgba(217, 70, 239, 0.5), inset 0 0 30px rgba(6, 182, 212, 0.2)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                marquee: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                'scale-pulse': {
                    '0%, 100%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.05)' },
                },
                'gradient-shift': {
                    '0%, 100%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                },
                'bounce-subtle': {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-5px)' },
                },
                'fade-in': {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                'fade-in-up': {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'fade-in-down': {
                    '0%': { opacity: '0', transform: 'translateY(-20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
            boxShadow: {
                'glow-sm': '0 0 10px rgba(6, 182, 212, 0.3)',
                'glow-md': '0 0 20px rgba(6, 182, 212, 0.4)',
                'glow-lg': '0 0 40px rgba(6, 182, 212, 0.5)',
                'glow-xl': '0 0 60px rgba(6, 182, 212, 0.6)',
                'glow-purple': '0 0 30px rgba(217, 70, 239, 0.4)',
                'glow-orange': '0 0 30px rgba(249, 115, 22, 0.4)',
                'glow-rose': '0 0 30px rgba(244, 63, 94, 0.4)',
                'inner-glow': 'inset 0 0 20px rgba(6, 182, 212, 0.2)',
                'card': '0 4px 40px rgba(0, 0, 0, 0.3)',
                'card-hover': '0 8px 60px rgba(0, 0, 0, 0.4), 0 0 40px rgba(6, 182, 212, 0.15)',
            },
            fontFamily: {
                'display': ['var(--font-outfit)', 'system-ui', 'sans-serif'],
                'body': ['var(--font-inter)', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
};
export default config;
