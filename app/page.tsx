"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const TICKER_ITEMS = [
  "ИПН · 10%",
  "КПН · 20%",
  "НДС · 12%",
  "ОПВ · 10%",
  "ОСМС · 2%",
  "Упрощёнка · 3%",
  "МРП 2025 · 3 932 ₸",
  "МЗП 2025 · 85 000 ₸",
  "Лимит упрощёнки · 94.5 млн ₸",
  "Порог НДС · 78.6 млн ₸",
];

const FEATURES = [
  {
    num: "01",
    name: "Авто-бухгалтерия",
    desc: "Подключи банк или загрузи CSV — расходы категоризируются автоматически. P&L и cashflow без ручного ввода.",
    tag: "CSV · Kaspi · Halyk",
  },
  {
    num: "02",
    name: "Налоги в реальном времени",
    desc: "Сколько ты должен прямо сейчас — один экран. Напоминания дедлайнов, автогенерация деклараций.",
    tag: "ИПН · КПН · НДС",
  },
  {
    num: "03",
    name: "Риск-аналитика",
    desc: "AI замечает аномалии раньше налоговой. «Ты переплачиваешь», «подозрительная транзакция», «риск проверки».",
    tag: "AI · Мониторинг",
  },
  {
    num: "04",
    name: "Оптимизация режима",
    desc: "ИП или ТОО? Когда менять режим? AI считает и объясняет где ты теряешь деньги прямо сейчас.",
    tag: "ИП · ТОО · Сравнение",
  },
  {
    num: "05",
    name: "AI-консультант",
    desc: "Чат с доступом к твоим данным и знанием налогового кодекса КЗ. Не просто советы — конкретные цифры.",
    tag: "24/7 · На русском",
  },
  {
    num: "06",
    name: "Финансовый прогноз",
    desc: "Runway, кэш-прогноз, когда поднимать раунд. Уровень стартап-аналитики без найма CFO.",
    tag: "Runway · Cashflow",
  },
];

const STEPS = [
  { n: "1", title: "Загрузи данные", desc: "CSV из банка или подключи Kaspi напрямую. Занимает 2 минуты." },
  { n: "2", title: "AI категоризирует", desc: "Все транзакции автоматически разбиваются по категориям и месяцам." },
  { n: "3", title: "Получи расчёт", desc: "Налоги, риски, рекомендации — всё на одном экране." },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const tickerRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  useEffect(() => {
    const t = setInterval(() => setActiveFeature((p) => (p + 1) % FEATURES.length), 3000);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <style>{`
        .grain {
          position: fixed; inset: 0; pointer-events: none; z-index: 200; opacity: 0.04;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 180px;
        }

        /* TICKER */
        .ticker-wrap {
          border-bottom: 1px solid var(--border);
          overflow: hidden;
          height: 36px;
          display: flex;
          align-items: center;
          background: var(--ink);
        }

        .ticker-track {
          display: flex;
          animation: ticker 30s linear infinite;
          white-space: nowrap;
          will-change: transform;
        }

        .ticker-item {
          font-size: 0.6rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.4);
          padding: 0 28px;
          border-right: 1px solid rgba(255,255,255,0.08);
          display: flex;
          align-items: center;
          gap: 8px;
          height: 36px;
          flex-shrink: 0;
        }

        .ticker-item b { color: var(--accent); font-weight: 400; }

        @keyframes ticker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }

        /* HERO */
        .hero {
          max-width: 1140px;
          margin: 0 auto;
          padding: 96px 48px 80px;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 72px;
          align-items: start;
        }

        .hero-left { animation: fadeUp 0.7s 0.05s ease both; }
        .hero-right { animation: fadeUp 0.7s 0.2s ease both; }

        .eyebrow {
          font-size: 0.62rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 28px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .eyebrow-dot {
          width: 5px; height: 5px;
          background: var(--accent);
          border-radius: 50%;
          animation: pulse 2s ease infinite;
          flex-shrink: 0;
        }

        .hero h1 {
          font-family: 'Instrument Serif', serif;
          font-size: clamp(3.2rem, 5.5vw, 5rem);
          line-height: 1.02;
          letter-spacing: -0.04em;
          margin-bottom: 32px;
        }

        .hero h1 em {
          font-style: italic;
          position: relative;
          display: inline-block;
        }

        .hero h1 em::after {
          content: '';
          position: absolute;
          bottom: 6px; left: 0; right: 0;
          height: 4px;
          background: var(--accent);
          transform: skewX(-3deg);
        }

        .hero-desc {
          font-size: 0.88rem;
          line-height: 1.85;
          color: var(--muted);
          max-width: 400px;
          margin-bottom: 40px;
        }

        .hero-links {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .btn-demo {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 1px solid var(--border);
          padding: 12px 22px;
          font-family: 'Geist Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--muted);
          text-decoration: none;
          transition: all 0.15s;
        }

        .btn-demo:hover { border-color: var(--ink); color: var(--ink); }

        /* STATS */
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
          margin-top: 52px;
        }

        .stat {
          background: var(--paper);
          padding: 24px 22px;
          transition: background 0.15s;
        }

        .stat:hover { background: #ede8df; }

        .stat-num {
          font-family: 'Instrument Serif', serif;
          font-size: 2.6rem;
          line-height: 1;
          letter-spacing: -0.05em;
          margin-bottom: 5px;
        }

        .stat-num mark {
          background: var(--ink);
          color: var(--accent);
          padding: 0 5px;
          font-style: italic;
        }

        .stat-label {
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted);
        }

        /* FORM CARD */
        .form-card {
          border: 1px solid var(--border);
          padding: 44px 40px;
          position: relative;
          background: var(--paper);
        }

        .form-card::before {
          content: '// ранний доступ';
          position: absolute;
          top: -10px; left: 24px;
          background: var(--paper);
          padding: 0 8px;
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          color: var(--muted);
        }

        .form-title {
          font-family: 'Instrument Serif', serif;
          font-size: 1.75rem;
          letter-spacing: -0.03em;
          margin-bottom: 20px;
          line-height: 1.1;
        }

        .form-perks {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 28px;
        }

        .form-perk {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.72rem;
          color: var(--muted);
        }

        .perk-check {
          width: 16px; height: 16px;
          background: var(--ink);
          color: var(--accent);
          display: flex; align-items: center; justify-content: center;
          font-size: 0.5rem;
          flex-shrink: 0;
        }

        .email-row {
          display: flex;
          border: 1px solid var(--border);
          margin-bottom: 12px;
          transition: border-color 0.15s;
        }

        .email-row:focus-within { border-color: var(--ink); }

        .email-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 14px 16px;
          font-family: 'Geist Mono', monospace;
          font-size: 0.8rem;
          color: var(--ink);
          outline: none;
          min-width: 0;
        }

        .email-input::placeholder { color: var(--muted); }

        .submit-btn {
          background: var(--ink);
          color: var(--accent);
          border: none;
          padding: 0 22px;
          font-family: 'Geist Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: opacity 0.15s;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .submit-btn:hover { opacity: 0.85; }

        .form-hint {
          font-size: 0.6rem;
          color: var(--muted);
          line-height: 1.6;
        }

        .success-block { text-align: center; padding: 16px 0; }

        .success-icon {
          width: 52px; height: 52px;
          background: var(--ink);
          color: var(--accent);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.4rem;
          margin: 0 auto 16px;
        }

        .success-title {
          font-family: 'Instrument Serif', serif;
          font-size: 1.5rem;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
        }

        .success-text {
          font-size: 0.72rem;
          color: var(--muted);
          line-height: 1.7;
        }

        .section-divider { border: none; border-top: 1px solid var(--border); }

        /* HOW IT WORKS */
        .how-section {
          max-width: 1140px;
          margin: 0 auto;
          padding: 80px 48px;
        }

        .section-eyebrow {
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .section-eyebrow::before {
          content: '';
          width: 24px; height: 1px;
          background: var(--muted);
          display: block;
        }

        .section-title {
          font-family: 'Instrument Serif', serif;
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          letter-spacing: -0.03em;
          margin-bottom: 48px;
          line-height: 1.1;
        }

        .steps-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
        }

        .step-card {
          background: var(--paper);
          padding: 40px 32px;
          position: relative;
          overflow: hidden;
          transition: background 0.15s;
        }

        .step-card:hover { background: #ede8df; }

        .step-card::after {
          content: attr(data-n);
          position: absolute;
          bottom: -20px; right: -4px;
          font-family: 'Instrument Serif', serif;
          font-size: 8rem;
          color: var(--border);
          line-height: 1;
          pointer-events: none;
          letter-spacing: -0.06em;
        }

        .step-num {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 28px; height: 28px;
          background: var(--ink);
          color: var(--accent);
          font-size: 0.65rem;
          margin-bottom: 20px;
        }

        .step-title {
          font-family: 'Instrument Serif', serif;
          font-size: 1.3rem;
          letter-spacing: -0.02em;
          margin-bottom: 10px;
        }

        .step-desc {
          font-size: 0.72rem;
          color: var(--muted);
          line-height: 1.75;
          position: relative;
          z-index: 1;
        }

        /* FEATURES */
        .features-section {
          max-width: 1140px;
          margin: 0 auto;
          padding: 80px 48px;
        }

        .features-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
        }

        .feature-item {
          background: var(--paper);
          padding: 32px 28px;
          cursor: pointer;
          border-left: 3px solid transparent;
          transition: all 0.2s;
        }

        .feature-item:hover { background: #ede8df; }

        .feature-item.active {
          background: var(--ink);
          border-left-color: var(--accent);
        }

        .feature-item.active .feature-num,
        .feature-item.active .feature-name,
        .feature-item.active .feature-desc { color: var(--paper); }

        .feature-item.active .feature-tag {
          border-color: rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.35);
        }

        .feat-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 12px;
        }

        .feature-num {
          font-size: 0.58rem;
          letter-spacing: 0.14em;
          color: var(--muted);
          transition: color 0.2s;
        }

        .feature-tag {
          font-size: 0.55rem;
          letter-spacing: 0.1em;
          color: var(--muted);
          border: 1px solid var(--border);
          padding: 2px 7px;
          transition: all 0.2s;
        }

        .feature-name {
          font-family: 'Instrument Serif', serif;
          font-size: 1.15rem;
          letter-spacing: -0.01em;
          margin-bottom: 8px;
          transition: color 0.2s;
        }

        .feature-desc {
          font-size: 0.7rem;
          line-height: 1.72;
          color: var(--muted);
          transition: color 0.2s;
        }

        /* REVIEWS */
        .reviews-section {
          border-top: 1px solid var(--border);
          padding: 80px 48px;
        }

        .reviews-inner { max-width: 1140px; margin: 0 auto; }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
          margin-top: 48px;
        }

        .review-card {
          background: var(--paper);
          padding: 32px 28px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 24px;
          transition: background 0.15s;
        }

        .review-card:hover { background: #ede8df; }

        .review-quote {
          font-family: 'Instrument Serif', serif;
          font-size: 1.05rem;
          line-height: 1.65;
          letter-spacing: -0.01em;
        }

        .review-quote::before {
          content: '"';
          display: block;
          font-size: 2.8rem;
          line-height: 1;
          color: var(--border);
          margin-bottom: 8px;
          font-style: italic;
        }

        .review-name { font-size: 0.72rem; letter-spacing: 0.04em; }
        .review-role { font-size: 0.62rem; color: var(--muted); margin-top: 3px; }

        /* CTA */
        .cta-section {
          border-top: 1px solid var(--border);
          background: var(--ink);
          padding: 80px 48px;
        }

        .cta-inner {
          max-width: 1140px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 48px;
          align-items: center;
        }

        .cta-title {
          font-family: 'Instrument Serif', serif;
          font-size: clamp(2rem, 3.5vw, 3rem);
          letter-spacing: -0.04em;
          line-height: 1.1;
          color: var(--paper);
        }

        .cta-title em { font-style: italic; color: var(--accent); }

        .cta-sub {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.35);
          margin-top: 12px;
          line-height: 1.6;
        }

        .cta-btn {
          display: inline-block;
          background: var(--accent);
          color: var(--ink);
          border: none;
          padding: 18px 36px;
          font-family: 'Geist Mono', monospace;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          text-decoration: none;
          white-space: nowrap;
          transition: opacity 0.15s;
          font-weight: 500;
        }

        .cta-btn:hover { opacity: 0.88; }

        /* FOOTER */
        footer {
          border-top: 1px solid rgba(255,255,255,0.06);
          padding: 24px 48px;
          background: var(--ink);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer-logo {
          font-family: 'Instrument Serif', serif;
          font-size: 1rem;
          letter-spacing: -0.02em;
          color: rgba(255,255,255,0.35);
        }

        .footer-logo span {
          background: var(--accent);
          color: var(--ink);
          padding: 0 4px;
          font-style: italic;
          margin-left: 3px;
        }

        .footer-links { display: flex; gap: 20px; }

        .footer-link {
          font-size: 0.62rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.28);
          text-decoration: none;
          transition: color 0.15s;
        }

        .footer-link:hover { color: rgba(255,255,255,0.65); }

        .kz-badge {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 0.6rem;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.28);
        }

        .kz-dot {
          width: 5px; height: 5px;
          background: var(--accent);
          border-radius: 50%;
          animation: pulse 2.5s ease infinite;
        }

        @media (max-width: 900px) {
          .hero { grid-template-columns: 1fr; padding: 60px 24px 40px; gap: 40px; }
          .how-section, .features-section { padding: 60px 24px; }
          .steps-row { grid-template-columns: 1fr; }
          .features-layout { grid-template-columns: 1fr; }
          .reviews-section { padding: 60px 24px; }
          .reviews-grid { grid-template-columns: 1fr; }
          .cta-section { padding: 60px 24px; }
          .cta-inner { grid-template-columns: 1fr; gap: 28px; }
          footer { padding: 20px 24px; flex-direction: column; gap: 16px; text-align: center; }
          .footer-links { justify-content: center; }
        }
      `}</style>

      <div className="grain" />

      {/* TICKER */}
      <div className="ticker-wrap" aria-hidden="true">
        <div className="ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => {
            const [label, val] = item.split(" · ");
            return (
              <div key={i} className="ticker-item">
                {label} · <b>{val}</b>
              </div>
            );
          })}
        </div>
      </div>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-left">
            <div className="eyebrow">
              <span className="eyebrow-dot" />
              AI Financial Operator · Казахстан 2025
            </div>
            <h1>
              Налоги<br />
              на <em>автопилоте</em>
            </h1>
            <p className="hero-desc">
              Финансовый AI-оператор для казахстанских стартапов.
              Считает налоги, следит за дедлайнами, находит способы экономить —
              пока вы строите продукт.
            </p>
            <div className="hero-links">
              <Link href="/dashboard" className="btn-demo">Попробовать демо →</Link>
              <Link href="/calculator" className="btn-demo">Калькулятор</Link>
            </div>
            <div className="stats-grid">
              <div className="stat">
                <div className="stat-num">−<mark>40%</mark></div>
                <div className="stat-label">налоговой нагрузки</div>
              </div>
              <div className="stat">
                <div className="stat-num">0</div>
                <div className="stat-label">пропущенных дедлайнов</div>
              </div>
              <div className="stat">
                <div className="stat-num">5</div>
                <div className="stat-label">минут на подключение</div>
              </div>
              <div className="stat">
                <div className="stat-num">24/7</div>
                <div className="stat-label">мониторинг рисков</div>
              </div>
            </div>
          </div>

          <div className="hero-right">
            <div className="form-card">
              {!submitted ? (
                <>
                  <div className="form-title">Войти первым</div>
                  <div className="form-perks">
                    {["Бесплатный ранний доступ", "Специальные условия навсегда", "Влияй на продукт"].map((p) => (
                      <div key={p} className="form-perk">
                        <div className="perk-check">✓</div>
                        {p}
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleSubmit}>
                    <div className="email-row">
                      <input
                        type="email"
                        className="email-input"
                        placeholder="founder@startup.kz"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                      <button type="submit" className="submit-btn">Войти →</button>
                    </div>
                  </form>
                  <p className="form-hint">Без спама. Только когда откроем доступ.</p>
                </>
              ) : (
                <div className="success-block">
                  <div className="success-icon">✓</div>
                  <div className="success-title">Вы в списке</div>
                  <p className="success-text">
                    Мы напишем на {email}<br />
                    когда откроем доступ.<br />
                    Спасибо, что верите в продукт.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        <hr className="section-divider" />

        {/* HOW IT WORKS */}
        <section className="how-section">
          <div className="section-eyebrow">Как это работает</div>
          <div className="section-title">Три шага до<br />полного контроля</div>
          <div className="steps-row">
            {STEPS.map((s) => (
              <div key={s.n} className="step-card" data-n={s.n}>
                <div className="step-num">{s.n}</div>
                <div className="step-title">{s.title}</div>
                <p className="step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="section-divider" />

        {/* FEATURES */}
        <section className="features-section">
          <div className="section-eyebrow">Возможности</div>
          <div className="section-title">Что умеет QazaqCFO</div>
          <div className="features-layout">
            {FEATURES.map((f, i) => (
              <div
                key={f.num}
                className={`feature-item ${activeFeature === i ? "active" : ""}`}
                onMouseEnter={() => setActiveFeature(i)}
              >
                <div className="feat-top">
                  <div className="feature-num">{f.num}</div>
                  <div className="feature-tag">{f.tag}</div>
                </div>
                <div className="feature-name">{f.name}</div>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="cta-inner">
            <div>
              <div className="cta-title">
                Перестань переплачивать<br />
                <em>налоги вручную</em>
              </div>
              <p className="cta-sub">
                Попробуй калькулятор и дашборд прямо сейчас — без регистрации.
              </p>
            </div>
            <Link href="/dashboard" className="cta-btn">
              Начать бесплатно →
            </Link>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-logo">Qazaq<span>CFO</span></div>
        <div className="footer-links">
          <Link href="/calculator" className="footer-link">Калькулятор</Link>
          <Link href="/dashboard" className="footer-link">Дашборд</Link>
          <Link href="/chat" className="footer-link">AI Чат</Link>
        </div>
        <div className="kz-badge">
          <div className="kz-dot" />
          Налоговый кодекс РК · 2025
        </div>
      </footer>
    </>
  );
}