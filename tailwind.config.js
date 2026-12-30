/** @type {import('tailwindcss').Config} */
module.exports = {
  important: true,
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  // darkMode: 'selector',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-schibsted)', 'sans-serif'],
        mono: ['var(--font-roboto-mono)', 'monospace'],
      },
      // Escala única: tamanho, entrelinha, espaçamento e peso andam juntos
      fontSize: {
        // O min() impede que uma palavra passe da tela quando a fonte do aparelho está grande
        display: ['min(12.5vw, clamp(2.5rem, 1.75rem + 3.2vw, 4.25rem))', { lineHeight: '1.04', letterSpacing: '-0.035em', fontWeight: '600' }],
        title: ['min(11.25vw, clamp(2.25rem, 1.9rem + 1.5vw, 3.25rem))', { lineHeight: '1.08', letterSpacing: '-0.03em', fontWeight: '600' }],
        heading: ['clamp(1.625rem, 1.5rem + 0.6vw, 2rem)', { lineHeight: '1.2', letterSpacing: '-0.022em', fontWeight: '600' }],
        item: ['1.25rem', { lineHeight: '1.35', letterSpacing: '-0.012em', fontWeight: '600' }],
        lead: ['1.125rem', { lineHeight: '1.6' }],
      },
      colors: {
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        link: "var(--link)",
        error: "var(--error)",
        success: "var(--success)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
      },
    },
  },
  plugins: [],
};
