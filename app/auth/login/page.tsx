"use client";
import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setError("");
    // TODO: подключить auth (Supabase / NextAuth)
    setTimeout(() => {
      setLoading(false);
      setError("Auth ещё не подключён — coming soon");
    }, 800);
  };

  return (
    <>
      <style>{`
        .auth-wrap {
          min-height: calc(100vh - 65px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 24px;
        }

        .auth-card {
          width: 100%;
          max-width: 420px;
          border: 1px solid var(--border);
          padding: 48px 40px;
          animation: fadeUp 0.4s ease both;
          position: relative;
        }

        .auth-card::before {
          content: '//login';
          position: absolute;
          top: -10px;
          left: 24px;
          background: var(--paper);
          padding: 0 8px;
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          color: var(--muted);
        }

        .auth-title {
          font-family: 'Instrument Serif', serif;
          font-size: 2rem;
          letter-spacing: -0.03em;
          margin-bottom: 6px;
        }

        .auth-sub {
          font-size: 0.72rem;
          color: var(--muted);
          line-height: 1.6;
          margin-bottom: 36px;
        }

        .field-group {
          margin-bottom: 20px;
        }

        .field-label {
          display: block;
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 8px;
        }

        .field-input {
          width: 100%;
          background: transparent;
          border: 1px solid var(--border);
          padding: 12px 14px;
          font-family: 'Geist Mono', monospace;
          font-size: 0.82rem;
          color: var(--ink);
          outline: none;
          transition: border-color 0.15s;
        }

        .field-input:focus { border-color: var(--ink); }
        .field-input::placeholder { color: var(--muted); }

        .btn-primary {
          width: 100%;
          background: var(--ink);
          color: var(--accent);
          border: none;
          padding: 14px;
          font-family: 'Geist Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: opacity 0.15s;
          margin-top: 8px;
        }

        .btn-primary:hover { opacity: 0.85; }
        .btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }

        .auth-error {
          font-size: 0.7rem;
          color: var(--danger);
          border: 1px solid var(--danger);
          padding: 10px 14px;
          margin-top: 12px;
        }

        .auth-footer {
          margin-top: 28px;
          font-size: 0.68rem;
          color: var(--muted);
          text-align: center;
        }

        .auth-footer a {
          color: var(--ink);
          border-bottom: 1px solid var(--border);
          transition: border-color 0.15s;
        }

        .auth-footer a:hover { border-color: var(--ink); }

        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 24px 0;
        }

        .divider::before,
        .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--border);
        }

        .divider span {
          font-size: 0.6rem;
          letter-spacing: 0.1em;
          color: var(--muted);
          text-transform: uppercase;
        }
      `}</style>

      <div className="auth-wrap">
        <div className="auth-card">
          <div className="auth-title">Войти</div>
          <p className="auth-sub">QazaqCFO · Личный кабинет</p>

          <form onSubmit={handleSubmit}>
            <div className="field-group">
              <label className="field-label">Email</label>
              <input
                type="email"
                className="field-input"
                placeholder="founder@startup.kz"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="field-group">
              <label className="field-label">Пароль</label>
              <input
                type="password"
                className="field-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button className="btn-primary" type="submit" disabled={loading}>
              {loading ? "Входим..." : "Войти →"}
            </button>

            {error && <div className="auth-error">⚠️ {error}</div>}
          </form>

          <div className="auth-footer">
            Нет аккаунта?{" "}
            <Link href="/auth/register">Зарегистрироваться</Link>
          </div>
        </div>
      </div>
    </>
  );
}