"use client";
import { useState, useRef, useEffect } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "Сколько налогов платит ИП на упрощёнке с доходом 1 млн тенге?",
  "Что выгоднее открыть — ИП или ТОО?",
  "Когда нужно регистрироваться по НДС?",
  "Как рассчитать налоги с зарплаты сотрудника?",
  "В чём разница между ГПХ и трудовым договором?",
  "Какие дедлайны по налогам в этом квартале?",
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    setError("");

    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Ошибка запроса");
        setLoading(false);
        return;
      }

      setMessages([...newMessages, { role: "assistant", content: data.message }]);
    } catch {
      setError("Не удалось подключиться к серверу");
    }

    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  const formatMessage = (text: string) => {
    return text.split("\n").map((line, i) => (
      <span key={i}>
        {line}
        {i < text.split("\n").length - 1 && <br />}
      </span>
    ));
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        body { background: var(--paper); color: var(--ink); font-family: 'Geist Mono', monospace; }

        .chat-layout {
          display: flex;
          flex-direction: column;
          height: calc(100vh - 65px);
          max-width: 860px;
          margin: 0 auto;
          padding: 0 48px;
        }

        /* HEADER */
        .chat-header {
          padding: 32px 0 20px;
          border-bottom: 1px solid var(--border);
          flex-shrink: 0;
          animation: fadeUp 0.4s ease both;
        }

        .chat-title-row {
          display: flex;
          align-items: baseline;
          gap: 16px;
          margin-bottom: 4px;
        }

        .chat-title {
          font-family: 'Instrument Serif', serif;
          font-size: 1.6rem;
          letter-spacing: -0.02em;
        }

        .chat-badge {
          font-size: 0.6rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 3px 10px;
          border: 1px solid var(--border);
          color: var(--muted);
        }

        .chat-sub {
          font-size: 0.68rem;
          color: var(--muted);
          line-height: 1.5;
        }

        /* MESSAGES */
        .messages-area {
          flex: 1;
          overflow-y: auto;
          padding: 28px 0;
          display: flex;
          flex-direction: column;
          gap: 24px;
          scrollbar-width: thin;
          scrollbar-color: var(--border) transparent;
        }

        /* EMPTY STATE */
        .empty-state {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 40px 0;
          animation: fadeUp 0.5s 0.1s ease both;
        }

        .empty-icon {
          font-family: 'Instrument Serif', serif;
          font-size: 3.5rem;
          line-height: 1;
          margin-bottom: 16px;
          opacity: 0.2;
        }

        .empty-title {
          font-family: 'Instrument Serif', serif;
          font-size: 1.4rem;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
        }

        .empty-sub {
          font-size: 0.7rem;
          color: var(--muted);
          line-height: 1.7;
          margin-bottom: 32px;
          max-width: 360px;
        }

        .suggestions {
          display: flex;
          flex-direction: column;
          gap: 8px;
          width: 100%;
          max-width: 520px;
        }

        .suggestion-btn {
          background: transparent;
          border: 1px solid var(--border);
          padding: 12px 16px;
          font-family: 'Geist Mono', monospace;
          font-size: 0.72rem;
          color: var(--muted);
          cursor: pointer;
          text-align: left;
          transition: all 0.15s;
          line-height: 1.4;
        }

        .suggestion-btn:hover {
          border-color: var(--ink);
          color: var(--ink);
          background: #ede8df;
        }

        /* MESSAGE BUBBLES */
        .msg {
          display: flex;
          gap: 14px;
          animation: fadeUp 0.3s ease both;
        }

        .msg.user { flex-direction: row-reverse; }

        .msg-avatar {
          width: 28px;
          height: 28px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.6rem;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          border: 1px solid var(--border);
          margin-top: 2px;
        }

        .msg.user .msg-avatar {
          background: var(--ink);
          color: var(--accent);
          border-color: var(--ink);
        }

        .msg-body { max-width: 72%; }

        .msg-role {
          font-size: 0.58rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 6px;
        }

        .msg.user .msg-role { text-align: right; }

        .msg-text {
          font-size: 0.8rem;
          line-height: 1.8;
          padding: 14px 18px;
          border: 1px solid var(--border);
        }

        .msg.user .msg-text {
          background: var(--ink);
          color: var(--paper);
          border-color: var(--ink);
        }

        .msg.assistant .msg-text {
          background: var(--paper);
        }

        /* TYPING */
        .typing-indicator {
          display: flex;
          gap: 4px;
          padding: 16px 18px;
          border: 1px solid var(--border);
          width: fit-content;
        }

        .typing-dot {
          width: 5px;
          height: 5px;
          background: var(--muted);
          border-radius: 50%;
          animation: typingBounce 1.2s ease infinite;
        }

        .typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .typing-dot:nth-child(3) { animation-delay: 0.4s; }

        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-5px); opacity: 1; }
        }

        /* ERROR */
        .error-bar {
          font-size: 0.7rem;
          color: #c0392b;
          padding: 10px 14px;
          border: 1px solid #e74c3c;
          background: #fdf0ef;
          margin-bottom: 8px;
          flex-shrink: 0;
        }

        /* INPUT */
        .input-area {
          border-top: 1px solid var(--border);
          padding: 20px 0 28px;
          flex-shrink: 0;
        }

        .input-wrap {
          display: flex;
          gap: 0;
          border: 1px solid var(--border);
          transition: border-color 0.15s;
        }

        .input-wrap:focus-within { border-color: var(--ink); }

        .chat-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 14px 16px;
          font-family: 'Geist Mono', monospace;
          font-size: 0.8rem;
          color: var(--ink);
          outline: none;
          resize: none;
          min-height: 48px;
          max-height: 140px;
          line-height: 1.5;
        }

        .chat-input::placeholder { color: var(--muted); }

        .send-btn {
          background: var(--ink);
          color: var(--accent);
          border: none;
          padding: 0 20px;
          font-family: 'Geist Mono', monospace;
          font-size: 0.75rem;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: opacity 0.15s;
          flex-shrink: 0;
          align-self: stretch;
        }

        .send-btn:hover { opacity: 0.85; }
        .send-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        .input-hint {
          font-size: 0.6rem;
          color: var(--muted);
          margin-top: 8px;
          text-align: right;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .chat-layout { padding: 0 20px; height: calc(100vh - 57px); }
          .msg-body { max-width: 85%; }
        }
      `}</style>

      <div className="chat-layout">
        {/* HEADER */}
        <div className="chat-header">
          <div className="chat-title-row">
            <div className="chat-title">AI Консультант</div>
            <div className="chat-badge">Налоги КЗ · 2025</div>
          </div>
          <p className="chat-sub">
            Спроси про налоги, режимы, дедлайны и оптимизацию — отвечу по налоговому кодексу РК
          </p>
        </div>

        {/* MESSAGES */}
        <div className="messages-area">
          {messages.length === 0 && !loading ? (
            <div className="empty-state">
              <div className="empty-icon">₸</div>
              <div className="empty-title">Чем могу помочь?</div>
              <p className="empty-sub">
                Задай любой вопрос про налоги в Казахстане — дам конкретный ответ с цифрами
              </p>
              <div className="suggestions">
                {SUGGESTIONS.map((s, i) => (
                  <button key={i} className="suggestion-btn" onClick={() => send(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((msg, i) => (
                <div key={i} className={`msg ${msg.role}`}>
                  <div className="msg-avatar">
                    {msg.role === "user" ? "Вы" : "AI"}
                  </div>
                  <div className="msg-body">
                    <div className="msg-role">
                      {msg.role === "user" ? "Вы" : "QazaqCFO"}
                    </div>
                    <div className="msg-text">
                      {formatMessage(msg.content)}
                    </div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="msg assistant">
                  <div className="msg-avatar">AI</div>
                  <div className="msg-body">
                    <div className="msg-role">QazaqCFO</div>
                    <div className="typing-indicator">
                      <div className="typing-dot" />
                      <div className="typing-dot" />
                      <div className="typing-dot" />
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
          <div ref={bottomRef} />
        </div>

        {/* ERROR */}
        {error && (
          <div className="error-bar">
            ⚠️ {error}
            {error.includes("API") && " — проверь ANTHROPIC_API_KEY в .env.local"}
          </div>
        )}

        {/* INPUT */}
        <div className="input-area">
          <div className="input-wrap">
            <textarea
              ref={inputRef}
              className="chat-input"
              placeholder="Напиши вопрос про налоги..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
            />
            <button
              className="send-btn"
              onClick={() => send(input)}
              disabled={loading || !input.trim()}
            >
              {loading ? "..." : "→"}
            </button>
          </div>
          <div className="input-hint">Enter — отправить · Shift+Enter — новая строка</div>
        </div>
      </div>
    </>
  );
}