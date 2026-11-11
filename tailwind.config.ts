import type { Config } from "tailwindcss";

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: v("paper"), band: v("band"), sheet: v("sheet"),
        ink: v("ink"), mute: v("mute"), faint: v("faint"),
        accent: v("accent"), onaccent: v("on-accent"),
        field: v("field"), onfield: v("on-field"),
        rule: "var(--rule)", rulesoft: "var(--rule-soft)",
      },
      maxWidth: { wrap: "1400px" },
      transitionTimingFunction: { out: "cubic-bezier(.16,1,.3,1)" },
      zIndex: { bars: "60", overlay: "90" },
    },
  },
  plugins: [],
} satisfies Config;
