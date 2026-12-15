"use client";
import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [form, setForm] = useState({ email: "", password: "", company: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const set = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    // TODO: подключить auth (Supabase / NextAuth)
    setTimeout(() => {
      setLoading(false);
      setDone(true);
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
          content: '//register';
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

        .field-group { margin-bottom: 20px; }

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

        .success-block {
          text-align: center;
          padding: 12px 0;
        }

        .success-icon {
          font-family: 'Instrument Serif', serif;
          font-size: 3rem;
          line-height: 1;
          margin-bottom: 16px;
        }

        .success-title {
          font-family: 'Instrument Serif', serif;
          font-size: 1.6rem;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
        }

        .success-text {
          font-size: 0.72rem;
          color: var(--muted);
          line-height: 1.7;
        }

        .hint {
          font-size: 0.62rem;
          color: var(--muted);
          line-height: 1.6;
          margin-top: 16px;
          padding: 10px 14px;
          border: 1px solid var(--border);
        }
      `}</style>

      <div className="auth-wrap">
        <div className="auth-card">
          {done ? (
            <div className="success-block">
              <div className="success-icon">✓</div>
              <div className="success-title">Аккаунт создан</div>
              <p className="success-text">
                Добро пожаловать в QazaqCFO.<br />
                <Link href="/dashboard" style={{ color: "var(--ink)", borderBottom: "1px solid var(--border)" }}>
                  Перейти в дашборд →
                </Link>
              </p>
            </div>
          ) : (
            <>
              <div className="auth-title">Регистрация</div>
              <p className="auth-sub">Создай аккаунт — это бесплатно</p>

              <form onSubmit={handleSubmit}>
                <div className="field-group">
                  <label className="field-label">Название компании</label>
                  <input
                    type="text"
                    className="field-input"
                    placeholder="Startup Inc."
                    value={form.company}
                    onChange={(e) => set("company", e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label className="field-label">Email</label>
                  <input
                    type="email"
                    className="field-input"
                    placeholder="founder@startup.kz"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    required
                  />
                </div>

                <div className="field-group">
                  <label className="field-label">Пароль</label>
                  <input
                    type="password"
                    className="field-input"
                    placeholder="Минимум 8 символов"
                    value={form.password}
                    onChange={(e) => set("password", e.target.value)}
                    minLength={8}
                    required
                  />
                </div>

                <button className="btn-primary" type="submit" disabled={loading}>
                  {loading ? "Создаём..." : "Создать аккаунт →"}
                </button>

                {error && <div className="auth-error">⚠️ {error}</div>}
              </form>

              <div className="hint">
                Регистрируясь, вы соглашаетесь с условиями использования сервиса QazaqCFO.
              </div>

              <div className="auth-footer">
                Уже есть аккаунт?{" "}
                <Link href="/auth/login">Войти</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}