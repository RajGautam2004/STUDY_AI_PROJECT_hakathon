import React, { useEffect, useState } from "react";

const GREETINGS = [
  "Ready to learn something today?",
  "Let's turn your goals into a plan!",
  "One page at a time — you've got this.",
  "I found a few things for you to study.",
  "Small steps, every day. Let's go!"
];

/**
 * Nova — a friendly robot buddy that guides the app.
 * Pure SVG + CSS animation, no external assets.
 *
 * mood: "idle" | "happy" | "thinking" | "celebrate" | "sleepy" | "curious"
 */
export default function Mascot({ size = 140, speak = true, message, mood = "idle" }) {
  const [text, setText] = useState(message || GREETINGS[0]);

  useEffect(() => {
    if (message) {
      setText(message);
      return;
    }
    setText(GREETINGS[Math.floor(Math.random() * GREETINGS.length)]);
  }, [message]);

  const bounce = mood === "celebrate" ? "animate-bob" : "animate-float";

  return (
    <div className="flex flex-col items-center select-none">
      <div className={bounce}>
        <div className="animate-squish" style={{ transformOrigin: "center 92%" }}>
          <svg width={size} height={size} viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="rglow" cx="50%" cy="32%" r="60%">
                <stop offset="0%" stopColor="#7B337E" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#7B337E" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="shell" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#F1E9F6" />
                <stop offset="100%" stopColor="#D9C6E8" />
              </linearGradient>
              <linearGradient id="visor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#420D4B" />
                <stop offset="100%" stopColor="#210635" />
              </linearGradient>
              <linearGradient id="chest" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6667AB" />
                <stop offset="100%" stopColor="#7B337E" />
              </linearGradient>
            </defs>

            <circle cx="110" cy="112" r="100" fill="url(#rglow)" />

            {/* antenna */}
            <g className="animate-wiggle" style={{ transformOrigin: "110px 46px" }}>
              <line x1="110" y1="46" x2="110" y2="22" stroke="#A98FC4" strokeWidth="4" strokeLinecap="round" />
              <circle cx="110" cy="17" r="7" fill="#F0B429" className="animate-sparkle" />
            </g>

            {/* ears / side modules */}
            <rect x="24" y="96" width="14" height="30" rx="7" fill="#B9A6D6" />
            <rect x="182" y="96" width="14" height="30" rx="7" fill="#B9A6D6" />

            {/* head */}
            <rect x="52" y="46" width="116" height="82" rx="30" fill="url(#shell)" stroke="#D9C6E8" strokeWidth="1.5" />

            {/* visor / screen face */}
            <rect x="70" y="66" width="80" height="46" rx="20" fill="url(#visor)" />

            {/* eyes */}
            {mood === "sleepy" ? (
              <>
                <path d="M90 89 Q98 95 106 89" stroke="#F0ABFC" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M114 89 Q122 95 130 89" stroke="#F0ABFC" strokeWidth="4" fill="none" strokeLinecap="round" />
              </>
            ) : mood === "celebrate" || mood === "happy" ? (
              <>
                <path d="M89 92 Q98 82 107 92" stroke="#F0ABFC" strokeWidth="4.5" fill="none" strokeLinecap="round" />
                <path d="M113 92 Q122 82 131 92" stroke="#F0ABFC" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              </>
            ) : (
              <>
                <circle className="animate-blink" cx={mood === "curious" ? 100 : 98} cy="89" r="7" fill="#F0ABFC" style={{ transformOrigin: "98px 89px" }} />
                <circle className="animate-blink" cx={mood === "curious" ? 124 : 122} cy="89" r="7" fill="#F0ABFC" style={{ transformOrigin: "122px 89px" }} />
              </>
            )}

            {/* mouth indicator on visor */}
            {mood === "thinking" ? (
              <rect x="103" y="100" width="14" height="4" rx="2" fill="#F0ABFC" opacity="0.8" />
            ) : (
              <rect x="98" y="100" width="24" height="3" rx="1.5" fill="#F0ABFC" opacity="0.55" />
            )}

            {/* thinking bubble */}
            {mood === "thinking" && (
              <g className="animate-sparkle">
                <circle cx="168" cy="52" r="5" fill="#7B337E" />
                <circle cx="180" cy="36" r="7" fill="#7B337E" />
                <circle cx="196" cy="18" r="10" fill="#F1E9F6" stroke="#7B337E" strokeWidth="2" />
              </g>
            )}

            {/* celebrate sparkles */}
            {mood === "celebrate" && (
              <>
                <g className="animate-sparkle" style={{ transformOrigin: "34px 56px" }}>
                  <path d="M34 48 L37 56 L45 59 L37 62 L34 70 L31 62 L23 59 L31 56 Z" fill="#F0B429" />
                </g>
                <g className="animate-sparkle" style={{ animationDelay: "0.4s", transformOrigin: "188px 76px" }}>
                  <path d="M188 68 L191 76 L199 79 L191 82 L188 90 L185 82 L177 79 L185 76 Z" fill="#7B337E" />
                </g>
              </>
            )}

            {/* body */}
            <rect x="62" y="132" width="96" height="62" rx="24" fill="url(#shell)" stroke="#D9C6E8" strokeWidth="1.5" />
            {/* chest plate */}
            <rect x="90" y="148" width="40" height="26" rx="13" fill="url(#chest)" />
            <circle cx="110" cy="161" r="4.5" fill="#F0ABFC" className={mood === "celebrate" ? "animate-sparkle" : ""} />

            {/* arms */}
            <rect x="40" y="140" width="16" height="34" rx="8" fill="#D9C6E8" />
            <rect x="164" y="140" width="16" height="34" rx="8" fill="#D9C6E8" />

            {/* feet */}
            <rect x="78" y="196" width="24" height="12" rx="6" fill="#A98FC4" opacity="0.85" />
            <rect x="118" y="196" width="24" height="12" rx="6" fill="#A98FC4" opacity="0.85" />
          </svg>
        </div>
      </div>

      {speak && <div className="mt-3 max-w-xs animate-popIn"><div className="speech-bubble">{text}</div></div>}
    </div>
  );
}
