/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // ---- MOON theme: dreamy pastel-to-jewel violet palette ----
        navy: "#2B0E3F",      // deepest — headings / body text on light cards
        deep: "#420D4B",      // strong accent text, links, icon chips
        steel: "#8A7BA6",     // muted lavender-grey — secondary text / borders
        teal: "#7B337E",      // magenta-purple — gradient partner / mid accent
        aqua: "#9E8FCB",      // soft periwinkle — light accent
        sky: "#6667AB",       // primary periwinkle — buttons / active states
        mist: "#E7DCF2",      // pale lavender wash — soft backgrounds, badges
        cloud: "#FBF5FA",     // near-white blush — page background base
        ink: "#210635",       // near-black violet — deepest gradient stop
        blush: "#F5D5E0",     // soft pink — dreamy highlight tint
        gold: "#F0B429",      // warm accent for stars / achievements
        ok: "#6FCF97",
        bad: "#E8607F",
        cream: "#FFFFFF"
      },
      fontFamily: {
        display: ["Baloo 2", "system-ui", "sans-serif"],
        body: ["Quicksand", "Inter", "system-ui", "sans-serif"]
      },
      borderRadius: {
        blob: "40% 60% 55% 45% / 45% 40% 60% 55%",
        "4xl": "2rem",
        "5xl": "2.5rem"
      },
      boxShadow: {
        // soft, diffused "dreamy" shadows instead of hard 3D pop
        pop: "0 14px 30px -10px rgba(66,13,75,0.35), 0 2px 0 rgba(255,255,255,0.5) inset",
        popSm: "0 8px 18px -8px rgba(66,13,75,0.3)",
        popGhost: "0 10px 22px -10px rgba(66,13,75,0.18)",
        card: "0 20px 46px -22px rgba(66,13,75,0.28), 0 2px 0 rgba(255,255,255,0.6) inset",
        cardHover: "0 26px 55px -20px rgba(66,13,75,0.35), 0 2px 0 rgba(255,255,255,0.6) inset",
        glow: "0 0 60px rgba(123,51,126,0.28)",
        glowSoft: "0 0 34px rgba(102,103,171,0.28)",
        inner: "inset 0 2px 6px rgba(66,13,75,0.08)"
      },
      backgroundImage: {
        "moon-dreamy":
          "radial-gradient(circle at 12% -5%, rgba(245,213,224,0.9), transparent 45%), radial-gradient(circle at 100% 0%, rgba(102,103,171,0.35), transparent 40%), radial-gradient(circle at 90% 90%, rgba(123,51,126,0.18), transparent 45%), linear-gradient(180deg, #FBF5FA 0%, #F3E9F6 55%, #ECE1F3 100%)",
        "moon-panel": "linear-gradient(135deg, #7B337E 0%, #420D4B 55%, #210635 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(-1deg)" },
          "50%": { transform: "translateY(-16px) rotate(1deg)" }
        },
        squish: {
          "0%, 100%": { transform: "scaleX(1) scaleY(1)" },
          "50%": { transform: "scaleX(1.05) scaleY(0.95)" }
        },
        blink: {
          "0%, 90%, 100%": { transform: "scaleY(1)" },
          "95%": { transform: "scaleY(0.1)" }
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" }
        },
        popIn: {
          "0%": { transform: "scale(0.85)", opacity: "0" },
          "60%": { transform: "scale(1.03)", opacity: "1" },
          "100%": { transform: "scale(1)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" }
        },
        sparkle: {
          "0%, 100%": { opacity: "0.3", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.15)" }
        },
        drift: {
          "0%, 100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(14px,-18px)" }
        }
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        squish: "squish 3.2s ease-in-out infinite",
        blink: "blink 4.2s ease-in-out infinite",
        bob: "bob 2.4s ease-in-out infinite",
        wiggle: "wiggle 1.6s ease-in-out infinite",
        popIn: "popIn 0.45s cubic-bezier(.34,1.56,.64,1) both",
        shimmer: "shimmer 3s linear infinite",
        sparkle: "sparkle 1.8s ease-in-out infinite",
        drift: "drift 8s ease-in-out infinite"
      }
    }
  },
  plugins: []
};
