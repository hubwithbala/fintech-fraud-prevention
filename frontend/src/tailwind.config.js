/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. Tell Tailwind where to look for your CSS classes
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}", // Included just in case you use Next.js App Router later
  ],
  theme: {
    extend: {
      // 2. Custom theme extensions for your Fintech Dashboard
      colors: {
        dashboard: {
          bg: '#0f172a',      // Deep slate background for the Admin Command Center
          card: '#1e293b',    // Slightly lighter slate for cards/charts
          border: '#334155',  // Subtle borders
        },
        brand: {
          blue: '#2563eb',    // Primary action color (Proceed to Pay)
          hover: '#1d4ed8',   // Hover state for primary actions
        },
        alert: {
          critical: '#ef4444', // Flashing red for HIGH RISK blocks
          warning: '#f59e0b',  // Yellow for MEDIUM RISK (OTP required)
          safe: '#10b981',     // Green for LOW RISK (Success)
        }
      },
      // Optional: Add custom animations for your live WebSocket alerts
      animation: {
        'pulse-fast': 'pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [
    // You can add plugins here later, like '@tailwindcss/forms' if needed
  ],
}