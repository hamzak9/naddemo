import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Core backgrounds
                bg: "#F8FAFC",          // page background
                surface: "#FFFFFF",     // cards
                "surface-2": "#F1F5F9", // subtle sections
                // Borders
                border: "#E2E8F0",
                "border-strong": "#CBD5E1",
                // Text
                ink: "#0F172A",         // primary text
                muted: "#64748B",       // secondary text
                faint: "#94A3B8",       // placeholder
                // Brand
                primary: "#DC2626",     // automotive red
                "primary-dark": "#B91C1C",
                "primary-light": "#FEE2E2",
                // Header / Footer
                navy: "#0C1A2E",
                "navy-2": "#162032",
                // Sale/highlight
                amber: "#F59E0B",
                "amber-light": "#FEF3C7",
                // Keep for part number accents
                electric: "#0EA5E9",    // part number blue (subtle)
                success: "#16A34A",
                danger: "#DC2626",
            },
            fontFamily: {
                sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
                mono: ["var(--font-jetbrains)", "Courier New", "monospace"],
            },
            keyframes: {
                shimmer: {
                    "0%": { backgroundPosition: "200% 0" },
                    "100%": { backgroundPosition: "-200% 0" },
                },
                "slide-in": {
                    from: { transform: "translateX(100%)" },
                    to: { transform: "translateX(0)" },
                },
            },
            animation: {
                shimmer: "shimmer 1.6s infinite",
                "slide-in": "slide-in 0.3s ease",
            },
            boxShadow: {
                card: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)",
                "card-hover": "0 4px 16px rgba(0,0,0,0.12)",
                "primary-sm": "0 4px 12px rgba(220,38,38,0.25)",
            },
        },
    },
    darkMode: "class",
};

export default config;
