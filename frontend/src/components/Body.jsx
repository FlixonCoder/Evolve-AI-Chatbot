// Body.jsx
import React, { useEffect, useRef, useState } from "react";
import { assets } from "../assets/assets";

/**
 * Chat UI converted from your static HTML/CSS/JS into React + Tailwind.
 * Theme: Neon Cyber Heist (uses colors from the project theme).
 *
 * Uses localStorage session id and POSTs to /api/chat with { session_id, message }.
 *
 * Background image uses uploaded local file: /mnt/data/eveent_poster_bg.jpg
 */

const PRIMARY_RED = "#FF4A4A";
const NEON_BLUE = "#4A8BFF";
const NEON_CYAN = "#00D9FF";
const DARK_BG = "#0A0A0E";
const CLEAN_WHITE = "#F5F5F7";

const SESSION_KEY = "gemini_chat_session_id";

export default function Body() {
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
      if (window.crypto && window.crypto.randomUUID) {
        sid = window.crypto.randomUUID();
      } else {
        sid =
          Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
      }
      localStorage.setItem(SESSION_KEY, sid);
    }
    setSessionId(sid);
    // focus input
    setTimeout(() => inputRef.current?.focus(), 100);
  }, []);

  // auto-scroll when messages change
  useEffect(() => {
    const el = messagesRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, loading]);

  // helpers
  const appendMessage = (role, content) =>
    setMessages((m) => [...m, { role, content }]);

  const setLoadingState = (v) => {
    setLoading(v);
    if (!v) inputRef.current?.focus();
  };

  // send handler
  const handleSend = async (e) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text) return;
    appendMessage("user", text);
    setInput("");
    setLoadingState(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionId, message: text }),
      });

      const data = await res.json();

      if (!res.ok) {
        const errorMsg =
          data && (data.detail || data.error)
            ? data.detail || data.error
            : "Request failed.";
        appendMessage("assistant", "Error: " + errorMsg);
      } else {
        const reply = (data.reply || "").trim();
        appendMessage("assistant", reply || "No reply received.");
      }
    } catch (err) {
      console.error(err);
      appendMessage(
        "assistant",
        "Sorry, something went wrong while contacting the server."
      );
    } finally {
      setLoadingState(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-6"
      style={{
        background: `radial-gradient(circle at top, rgba(90,100,255,0.06) 0%, rgba(10,10,14,0.5) 40%), linear-gradient(180deg, #0a0a0e 0%, #0a0a0e 100%)`,
      }}
    >
      {/* faint poster background overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("/mnt/data/eveent_poster_bg.jpg")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.06,
          filter: "blur(0px) saturate(1.05)",
          zIndex: 0,
        }}
      />
             {/* THis is just for the sake of a push */}
      <main
        className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl"
        style={{ zIndex: 10 }}
      >
        <div
          className="flex flex-col h-[82vh] bg-gradient-to-b from-[#071021] to-[#0d0d12] rounded-2xl"
          role="region"
          aria-label="Chat"
        >
          {/* Header */}
          <header className="flex items-center justify-between px-5 py-4 border-b"
            style={{ borderColor: `${NEON_BLUE}33`, background: `linear-gradient(90deg, rgba(10,10,14,0.75), rgba(10,10,14,0.85))` }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-md flex items-center justify-center text-white font-bold"
                style={{
                  background: `linear-gradient(180deg, ${PRIMARY_RED}, ${NEON_BLUE})`,
                  boxShadow: `0 6px 18px ${NEON_BLUE}55, 0 1px 0 ${PRIMARY_RED}55`,
                }}
              >
                AI
              </div>
              <div>
                <h1 className="text-white font-semibold text-lg">EVOLVE.AI</h1>
                <p className="text-sm text-[#B9C7D9]">THE MOONCREST HEIST — Session-aware</p>
              </div>
            </div>

            <div className="text-right">
              <span className="text-sm text-[#9FB7D6]">Powered by Gemini</span>
            </div>
          </header>

          {/* Messages */}
          <div
            id="messages"
            ref={messagesRef}
            className="flex-1 overflow-y-auto px-5 py-6 space-y-4 bg-transparent"
          >
            {messages.map((m, idx) => {
              const isUser = m.role === "user";
              return (
                <div
                  key={idx}
                  className={`flex ${isUser ? "justify-end" : "justify-start"} w-full`}
                >
                  <div className={`max-w-[85%]`}>
                    <div
                      className={`inline-block break-words whitespace-pre-wrap px-4 py-3 text-sm leading-6 rounded-2xl`}
                      style={{
                        background: isUser ? `linear-gradient(90deg, ${PRIMARY_RED}, ${NEON_BLUE})` : "#0f1724",
                        color: isUser ? CLEAN_WHITE : "#DCE9FF",
                        borderRadius: isUser ? "18px 18px 6px 18px" : "18px 18px 18px 6px",
                        boxShadow: isUser
                          ? `0 6px 20px ${PRIMARY_RED}33, 0 2px 2px ${NEON_BLUE}22`
                          : `0 4px 14px rgba(6,10,20,0.45)`,
                      }}
                    >
                      {m.content}
                    </div>

                    <div className="mt-2 text-xs text-[#7E99B7]">
                      {isUser ? "You" : "Gemini"}
                    </div>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex justify-start">
                <div className="max-w-[60%]">
                  <div
                    className="px-4 py-3 rounded-2xl text-sm animate-pulse"
                    style={{
                      background: "#0f1724",
                      color: "#DCE9FF",
                      boxShadow: `0 4px 12px rgba(6,10,20,0.45)`,
                    }}
                  >
                    Gemini is thinking...
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div
            className="px-4 py-4 border-t"
            style={{ borderColor: `${NEON_BLUE}22`, background: `linear-gradient(180deg, rgba(6,8,15,0.85), rgba(6,8,15,0.9))` }}
          >
            <form
              id="chat-form"
              className="flex gap-3 items-center max-w-3xl mx-auto"
              onSubmit={handleSend}
            >
              <input
                id="user-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 min-h-[44px] rounded-full px-4 py-2 text-sm outline-none"
                style={{
                  background: "#061122",
                  color: "#CFE6FF",
                  border: `1px solid ${NEON_BLUE}20`,
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.02)`,
                }}
                disabled={loading}
                aria-label="Message input"
                required
              />

              <button
                type="submit"
                id="send-btn"
                disabled={loading}
                className="rounded-full px-4 py-2 text-sm font-medium shadow"
                style={{
                  background: `linear-gradient(90deg, ${NEON_CYAN}, ${NEON_BLUE})`,
                  color: DARK_BG,
                  boxShadow: `0 8px 22px ${NEON_BLUE}33, inset 0 -2px 0 ${NEON_CYAN}22`,
                }}
              >
                {loading ? "Sending..." : "Send"}
              </button>
            </form>

            <div className="mt-2 text-xs text-[#8EAED4] min-h-[1.1em]">
              {loading ? "Gemini is thinking…" : ""}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
