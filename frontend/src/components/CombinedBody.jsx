// src/components/CombinedBody.jsx
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { assets } from "../assets/assets";
import SplashScreen from "./SplashScreen";
import TypingDots from "./TypingDots";

/**
 * CombinedBody.jsx
 * - Axios-based requests to backend (VITE_BACKEND_URL)
 * - SplashScreen + TypingDots integration
 * - Full-screen fixed chat container; messages scroll
 * - Responsive; hover/scale micro-interactions
 *
 * Drop-in replacement for previous CombinedBody.jsx
 */

const PRIMARY_RED = "#FF4A4A";
const NEON_BLUE = "#4A8BFF";
const NEON_CYAN = "#00D9FF";
const DARK_BG = "#0A0A0E";
const CLEAN_WHITE = "#F5F5F7";
const SESSION_KEY = "gemini_chat_session_id";

export default function CombinedBody() {
  const BACKEND = import.meta.env.VITE_BACKEND_URL || "";

  const [showSplash, setShowSplash] = useState(true);
  const [splashTitle, setSplashTitle] = useState("THE MOONCREST HEIST");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm your Gemini-powered assistant. Each browser gets its own session and memory. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState("");

  const messagesRef = useRef(null);
  const inputRef = useRef(null);

  // create/get session id
  useEffect(() => {
    let sid = localStorage.getItem(SESSION_KEY);
    if (!sid) {
      sid =
        window.crypto?.randomUUID?.() ||
        Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
      localStorage.setItem(SESSION_KEY, sid);
    }
    setSessionId(sid);
  }, []);

  // check backend reachability on mount
  useEffect(() => {
    if (!BACKEND) return;
    const check = async () => {
      try {
        // Try to reach the base URL. If err.response is undefined, it's likely a network error.
        await axios.get(BACKEND, { timeout: 3000 });
      } catch (err) {
        // If no response, server is likely unreachable
        if (!err.response) {
          setSplashTitle("JAMMER ACTIVATED");
          setShowSplash(true);
        }
      }
    };
    check();
  }, [BACKEND]);

  // auto-scroll when messages change
  useEffect(() => {
    const el = messagesRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, loading]);

  // helpers
  const appendMessage = (role, content) =>
    setMessages((m) => [...m, { role, content }]);

  const setLoadingState = (v) => {
    setLoading(v);
    if (!v) inputRef.current?.focus();
  };

  // send message using axios
  const sendMessageToBackend = async (text) => {
    if (!BACKEND) {
      throw new Error(
        "VITE_BACKEND_URL is not set. Add VITE_BACKEND_URL=http://localhost:8000 to your frontend .env"
      );
    }

    const url = `${BACKEND.replace(/\/$/, "")}/api/chat`;

    const payload = {
      session_id: sessionId,
      message: text,
    };

    const res = await axios.post(url, payload, {
      headers: { "Content-Type": "application/json" },
      timeout: 60000,
    });

    return res.data;
  };

  // main send handler (wired to form)
  const handleSend = async (e) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;

    // append user locally
    appendMessage("user", text);
    setInput("");
    setLoadingState(true);

    try {
      const data = await sendMessageToBackend(text);
      const reply = (data?.reply || "").toString();
      appendMessage("assistant", reply);
    } catch (err) {
      console.error("Send error:", err?.response?.data || err.message || err);
      const serverMsg =
        err?.response?.data?.detail ||
        err?.response?.data?.error ||
        "Sorry, something went wrong while contacting the server.";

      // Trigger splash animation on error (e.g. backend unreachable)
      setSplashTitle("JAMMER ACTIVATED");
      setShowSplash(true);
      appendMessage("assistant", serverMsg);
    } finally {
      setLoadingState(false);
    }
  };

  // keyboard handling (Enter to send, Shift+Enter newline)
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {showSplash && (
        <SplashScreen
          durationMs={3500}
          title={splashTitle}
          onFinish={() => {
            setShowSplash(false);
            setTimeout(() => inputRef.current?.focus(), 200);
          }}
        />
      )}

      <div
        className="relative w-full h-screen flex justify-center items-start overflow-hidden"
        style={{
          background: `linear-gradient(180deg, #05060a 0%, #020308 100%)`,
        }}
      >
        {/* soft poster behind scene using assets.poster_bg */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `url(${assets.poster_bg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.22,
            filter: "blur(6px) saturate(0.95)",
          }}
        />

        <div className="relative w-full max-w-4xl h-full flex flex-col p-4 lg:p-6 z-10">
          {/* Header logos (stack on mobile) */}
          <div className="w-full flex flex-col sm:flex-row items-center justify-between mb-4 gap-4 sm:gap-0">
            <img
              src={assets.logo_college}
              alt="College Logo"
              className="h-16 sm:h-20 object-contain transition-transform duration-200 hover:scale-[1.02]"
              style={{ filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.5))" }}
            />

            <div className="hidden sm:block flex-1" />

            <img
              src={assets.logo_club}
              alt="Club Logo"
              className="h-14 sm:h-20 object-contain transition-transform duration-200 hover:scale-[1.04]"
              style={{ filter: "drop-shadow(0 8px 18px rgba(0,0,0,0.5))" }}
            />
          </div>

          {/* Main fixed chat card */}
          <div
            className="flex flex-col flex-1 bg-[#071021]/80 backdrop-blur-md rounded-2xl overflow-hidden border border-[#4A8BFF33] shadow-2xl"
            style={{ minHeight: 0 }}
          >
            {/* internal header */}
            <div
              className="flex items-center justify-between px-5 py-4 border-b"
              style={{ borderColor: `${NEON_BLUE}33` }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-md flex items-center justify-center text-white font-bold"
                  style={{
                    background: `linear-gradient(90deg, ${PRIMARY_RED}, ${NEON_BLUE})`,
                  }}
                >
                  AI
                </div>
                <div>
                  <h2 className="text-white text-lg font-semibold tracking-wide">
                    EVOLVE.AI
                  </h2>
                  <p className="text-sm text-[#AFC2D9]">
                    THE MOONCREST HEIST — Session-aware
                  </p>
                </div>
              </div>

              <span className="text-sm text-[#AFC2D9]">Powered by Gemini</span>
            </div>

            {/* scrollable messages ONLY */}
            <div
              ref={messagesRef}
              className="flex-1 overflow-y-auto px-5 py-6 space-y-4"
            >
              {messages.map((m, idx) => {
                const isUser = m.role === "user";
                return (
                  <div
                    key={idx}
                    className={`flex w-full ${isUser ? "justify-end" : "justify-start"
                      }`}
                  >
                    <div className="max-w-[80%] transform-gpu transition-transform duration-150 hover:scale-[1.01]">
                      <div
                        className="px-4 py-3 text-sm leading-6 rounded-2xl whitespace-pre-wrap break-words"
                        style={{
                          background: isUser
                            ? `linear-gradient(90deg, ${PRIMARY_RED}, ${NEON_BLUE})`
                            : "#0C1A2A",
                          color: isUser ? CLEAN_WHITE : "#DCE8FF",
                          borderRadius: isUser
                            ? "18px 18px 6px 18px"
                            : "18px 18px 18px 6px",
                          boxShadow: isUser
                            ? `0 8px 22px ${PRIMARY_RED}22, 0 3px 9px ${NEON_BLUE}22`
                            : "0 6px 18px rgba(0,0,0,0.45)",
                        }}
                      >
                        {m.content}
                      </div>
                      <div className="mt-2 text-xs text-[#91A8C9]">
                        {isUser ? "You" : "Gemini"}
                      </div>
                    </div>
                  </div>
                );
              })}

              {loading && (
                <div className="flex justify-start">
                  <div className="max-w-[60%] px-4 py-3 text-sm rounded-2xl bg-[#0C1A2A] text-[#DCE8FF] animate-pulse flex items-center gap-3">
                    <span>Gemini is thinking</span>
                    <TypingDots />
                  </div>
                </div>
              )}
            </div>

            {/* input + small footer */}
            <div
              className="px-4 py-4 border-t"
              style={{ borderColor: `${NEON_BLUE}22` }}
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex gap-3 items-center"
              >
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything..."
                  className="flex-1 min-h-[44px] rounded-xl px-4 py-3 text-sm outline-none resize-none"
                  style={{ background: "#061122", color: "#CFE6FF", border: `1px solid ${NEON_BLUE}25` }}
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-full px-4 py-2 text-sm font-medium"
                  style={{ background: `linear-gradient(90deg, ${NEON_CYAN}, ${NEON_BLUE})`, color: DARK_BG }}
                >
                  {loading ? "Sending..." : "Send"}
                </button>
              </form>

              <div className="mt-4 px-3 py-3 bg-black/40 border border-[#4A8BFF22] rounded-xl flex flex-col sm:flex-row items-center justify-between gap-3">
                <p className="text-sm text-white font-medium">
                  Mohammed Saqib Junaid Khan
                </p>
                <div className="flex gap-4 text-sm">
                  <a href="https://github.com/" target="_blank" rel="noreferrer" className="text-[#00D9FF] hover:text-[#4A8BFF]">GitHub</a>
                  <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="text-[#00D9FF] hover:text-[#4A8BFF]">LinkedIn</a>
                  <a href="https://instagram.com/" target="_blank" rel="noreferrer" className="text-[#00D9FF] hover:text-[#4A8BFF]">Instagram</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
