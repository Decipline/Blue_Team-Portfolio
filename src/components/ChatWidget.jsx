import { useEffect, useRef, useState } from "react";

const MODES = {
  recruiter: {
    label: "Recruiter",
    questions: [
      "Why should I consider Hemant for SOC Analyst L1?",
      "Does he have professional experience?",
      "What is his educational qualification?",
      "What is the current status of his projects?",
      "How can I contact him?",
    ],
  },
  technical: {
    label: "Technical",
    questions: [
      "What experience does he have with Splunk?",
      "Explain his Wazuh project.",
      "What are his strongest technical skills?",
      "What networking experience does he have?",
      "What does he know about Windows Event Logs?",
    ],
  },
  projects: {
    label: "Projects",
    questions: [
      "Explain his Wazuh project.",
      "What has he done with Splunk?",
      "Tell me about the Windows Event Log analysis.",
      "Where can I see his technical documentation?",
      "What is the current status of his projects?",
    ],
  },
  contact: {
    label: "Contact & CV",
    questions: [
      "How can I contact him?",
      "Where can I download his CV?",
      "What are his LinkedIn and GitHub profiles?",
      "Is he open to SOC Analyst opportunities?",
    ],
  },
};

const WELCOME = {
  role: "assistant",
  text: "Hi, I'm Hemant's Portfolio Assistant. I can answer questions about his education, experience, skills, projects, and training based on verified portfolio information. What would you like to know?",
};

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-1 py-2" aria-label="Assistant is typing">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-2 w-2 animate-bounce rounded-full bg-mint-400/70"
          style={{ animationDelay: `${i * 150}ms` }}
        />
      ))}
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [error, setError] = useState(null);
  const [mode, setMode] = useState("recruiter");
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-assistant", onOpen);
    return () => window.removeEventListener("open-assistant", onOpen);
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  const send = async (text) => {
    const message = (text ?? input).trim();
    if (!message || typing) return;

    setError(null);
    setInput("");
    setMessages((m) => [...m, { role: "user", text: message }]);
    setTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || `Request failed (${res.status})`);
      }
      setMessages((m) => [
        ...m,
        { role: "assistant", text: data.reply, links: data.links || [] },
      ]);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: "Sorry — I couldn't reach the assistant service right now. Please try again in a moment, or use the contact form to reach Hemant directly.",
          links: [{ label: "Contact form", href: "/#contact" }],
        },
      ]);
    } finally {
      setTyping(false);
    }
  };

  const clearChat = () => {
    setMessages([WELCOME]);
    setError(null);
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-mint-400/40 bg-ink-800/90 text-mint-300 shadow-lg backdrop-blur transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
      >
        {open ? (
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
        ) : (
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>
        )}
      </button>

      {/* Chat panel */}
      <div
        className={`fixed bottom-24 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-xl border border-ink-600 bg-ink-900/95 shadow-2xl backdrop-blur transition-all duration-300 sm:bottom-24 sm:right-6 ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        role="dialog"
        aria-label="Hemant's Portfolio Assistant"
        aria-hidden={!open}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-ink-700 bg-ink-850 px-4 py-3">
          <div>
            <p className="text-sm font-semibold text-white">Hemant's Portfolio Assistant</p>
            <p className="font-mono text-[10px] text-slate-500">AI · grounded in verified portfolio data</p>
          </div>
          <button
            onClick={clearChat}
            className="rounded-md border border-ink-600 px-2.5 py-1 font-mono text-[10px] text-slate-400 transition-colors hover:border-mint-400/50 hover:text-mint-300"
          >
            clear
          </button>
        </div>

        {/* Messages */}
        <div ref={listRef} className="h-80 space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-mint-400/15 text-slate-100"
                    : "border border-ink-700 bg-ink-800/70 text-slate-300"
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.text}</p>
                {msg.links?.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {msg.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target={l.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="rounded-md border border-mint-400/40 bg-mint-400/10 px-2.5 py-1 font-mono text-[10px] text-mint-300 transition-colors hover:bg-mint-400/20"
                      >
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="rounded-xl border border-ink-700 bg-ink-800/70 px-3.5 py-2">
                <TypingIndicator />
              </div>
            </div>
          )}
          {error && (
            <p className="text-center font-mono text-[10px] text-red-400/80">{error}</p>
          )}
        </div>

        {/* Mode selector */}
        <div className="flex gap-1 border-b border-ink-700/60 px-3 py-2">
          {Object.entries(MODES).map(([key, m]) => (
            <button
              key={key}
              onClick={() => setMode(key)}
              className={`rounded-md px-2.5 py-1 font-mono text-[10px] transition-colors ${
                mode === key
                  ? "bg-mint-400/15 text-mint-300"
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Suggestions */}
        {messages.length <= 2 && (
          <div className="border-t border-ink-700/60 px-4 py-3">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-slate-500">
              suggested · {MODES[mode].label.toLowerCase()}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {MODES[mode].questions.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  disabled={typing}
                  className="rounded-full border border-ink-600 bg-ink-800/60 px-3 py-1 text-[11px] text-slate-300 transition-colors hover:border-mint-400/40 hover:text-mint-200 disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
          className="flex items-center gap-2 border-t border-ink-700 bg-ink-850 p-3"
        >
          <label htmlFor="chat-input" className="sr-only">Ask the portfolio assistant</label>
          <input
            id="chat-input"
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Hemant's portfolio…"
            maxLength={500}
            className="min-w-0 flex-1 rounded-lg border border-ink-600 bg-ink-900/70 px-3.5 py-2.5 text-sm text-slate-200 placeholder-slate-600 outline-none transition-colors focus:border-mint-400/60"
          />
          <button
            type="submit"
            disabled={typing || !input.trim()}
            aria-label="Send message"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-mint-400 text-ink-950 transition-colors hover:bg-mint-300 disabled:opacity-40"
          >
            <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg>
          </button>
        </form>
      </div>
    </>
  );
}
