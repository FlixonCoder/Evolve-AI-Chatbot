// SplashScreen.jsx
import React, { useEffect } from "react";
import { assets } from "../assets/assets"; // expects assets.logo_club & assets.poster_bg

/**
 * Cyber Heist Splash (Style B, soft glitch)
 * Props:
 *  - durationMs (default 1500)
 *  - onFinish() callback
 *
 * NOTE: uses your uploaded screenshot overlay at:
 * "/mnt/data/a9b837ce-9c5f-44a8-a7ae-5e037f07aabb.png"
 */

export default function SplashScreen({ durationMs = 1500, onFinish = () => { }, title = "THE MOONCREST HEIST" }) {
  useEffect(() => {
    const t = setTimeout(() => {
      onFinish();
    }, durationMs);
    return () => clearTimeout(t);
  }, [durationMs, onFinish]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center">
      <style>{`
        .splash-backdrop {
          position: absolute; inset: 0;
          background: radial-gradient(circle at 20% 10%, rgba(74,139,255,0.06), transparent 12%),
                      linear-gradient(180deg, rgba(3,6,12,0.65), rgba(3,6,12,0.9));
          backdrop-filter: blur(2px);
        }

        .splash-poster {
          position: absolute; inset: 0;
          background-image: url(${assets.poster_bg});
          background-size: cover;
          background-position: center;
          opacity: 0.14;
          filter: blur(6px) saturate(0.9);
        }

        /* user-upload overlay per developer instruction */
        .splash-overlay-file {
          position: absolute; inset: 0;
          background-image: url("/mnt/data/a9b837ce-9c5f-44a8-a7ae-5e037f07aabb.png");
          background-size: cover; background-position: center;
          opacity: 0.06; mix-blend-mode: screen;
        }

        .splash-card {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          padding: 28px 36px;
          border-radius: 16px;
          background: linear-gradient(180deg, rgba(6,10,18,0.55), rgba(6,10,18,0.45));
          box-shadow: 0 20px 60px rgba(3,6,12,0.6), 0 6px 18px rgba(74,139,255,0.06);
          border: 1px solid rgba(74,139,255,0.08);
          transform: translateY(0);
          animation: splashFloat 1200ms ease-out forwards;
        }

        @keyframes splashFloat {
          0% { opacity: 0; transform: translateY(8px) scale(0.98); }
          60% { opacity: 1; transform: translateY(-6px) scale(1.02); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* circuit lines */
        .circuit {
          width: 280px; height: 40px; overflow: visible;
          filter: drop-shadow(0 6px 14px rgba(74,139,255,0.12));
        }
        .line {
          stroke: rgba(74,139,255,0.14);
          stroke-width: 1.25;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: drawLine 1400ms cubic-bezier(.22,.9,.35,1) forwards;
        }
        @keyframes drawLine {
          to { stroke-dashoffset: 0; stroke: rgba(74,139,255,0.36); }
        }

        /* logo pulse */
        .logo-wrap img {
          width: 84px; height: auto;
          transform-origin: center;
          animation: logoPulse 1200ms ease-in-out;
        }
        @keyframes logoPulse {
          0% { transform: scale(0.9); filter: drop-shadow(0 6px 22px rgba(74,139,255,0.06)); }
          50% { transform: scale(1.06); filter: drop-shadow(0 22px 60px rgba(74,139,255,0.22)); }
          100% { transform: scale(1); }
        }

        /* soft glitch */
        .glitch {
          position: relative;
          color: #E9F5FF;
          font-weight: 700;
          font-size: 22px;
          letter-spacing: 1px;
          text-transform: uppercase;
          transform: translateZ(0);
        }
        .glitch::before,
        .glitch::after {
          content: attr(data-text);
          position: absolute; left: 0; top: 0;
          width: 100%;
          clip: rect(0,900px,0,0);
        }
        .glitch::before {
          left: 2px; text-shadow: -2px 0 #FF4A4A88; opacity: 0.85;
          animation: glitchTop 1400ms linear infinite;
        }
        .glitch::after {
          left: -2px; text-shadow: 2px 0 #4A8BFF88; opacity: 0.85;
          animation: glitchBottom 1100ms linear infinite;
        }
        @keyframes glitchTop {
          0% { clip: rect(0,9999px,0,0); transform: translateX(0);}
          10% { clip: rect(2px,9999px,18px,0); transform: translateX(-1px); }
          20% { clip: rect(8px,9999px,28px,0); transform: translateX(1px); }
          30% { clip: rect(0,9999px,10px,0); transform: translateX(0); }
          100% { clip: rect(0,9999px,0,0); transform: translateX(0); }
        }
        @keyframes glitchBottom {
          0% { clip: rect(0,9999px,0,0); transform: translateX(0);}
          15% { clip: rect(12px,9999px,36px,0); transform: translateX(1px); }
          30% { clip: rect(4px,9999px,20px,0); transform: translateX(-1px); }
          100% { clip: rect(0,9999px,0,0); transform: translateX(0); }
        }

        .skip-btn {
          font-size: 12px;
          color: #9FB7D6;
          background: transparent;
          border: 1px solid rgba(159,183,214,0.06);
          padding: 6px 10px;
          border-radius: 8px;
          cursor: pointer;
        }
        .skip-btn:hover { color: #FFF; transform: translateY(-2px); }
      `}</style>

      <div className="splash-backdrop" />
      <div className="splash-poster" />
      <div className="splash-overlay-file" />

      <div className="splash-card">
        {/* circuit svg */}
        <svg className="circuit" viewBox="0 0 280 40" preserveAspectRatio="xMidYMid meet" aria-hidden>
          <path className="line" d="M8 20h40a8 8 0 0 1 8 8v0a8 8 0 0 0 8 8h30" fill="none" />
          <path className="line" d="M80 8h40a6 6 0 0 1 6 6v0a6 6 0 0 0 6 6h60" fill="none" />
          <path className="line" d="M200 20h64" fill="none" />
        </svg>

        <div className="logo-wrap">
          <img src={assets.logo_club} alt="Evolve.AI" />
        </div>

        <div className="glitch" data-text={title}>{title}</div>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            className="skip-btn"
            onClick={() => onFinish()}
            aria-label="Skip intro"
            title="Skip intro"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
