// TypingDots.jsx
import React from "react";

/**
 * Neon typing dots. Use <TypingDots /> where loading is true.
 */

export default function TypingDots({ size = 6 }) {
  return (
    <>
      <style>{`
        .typing-dots { display: inline-flex; gap: 6px; align-items:center; }
        .dot {
          width: ${size}px; height: ${size}px; border-radius: 999px;
          background: linear-gradient(90deg, #00D9FF, #4A8BFF);
          box-shadow: 0 6px 16px rgba(74,139,255,0.18), 0 1px 0 rgba(0,217,255,0.06);
          opacity: 0.14;
          transform: translateY(0);
          animation: dotsPulse 1.1s infinite ease-in-out;
        }
        .dot:nth-child(1) { animation-delay: 0s; }
        .dot:nth-child(2) { animation-delay: 0.15s; }
        .dot:nth-child(3) { animation-delay: 0.3s; }

        @keyframes dotsPulse {
          0% { opacity: 0.14; transform: translateY(0); filter: blur(0px);}
          30% { opacity: 1; transform: translateY(-6px); filter: blur(0px);}
          60% { opacity: 0.5; transform: translateY(0); filter: blur(0px);}
          100% { opacity: 0.14; transform: translateY(0); filter: blur(0px);}
        }
      `}</style>

      <span className="typing-dots" aria-hidden>
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
      </span>
    </>
  );
}
