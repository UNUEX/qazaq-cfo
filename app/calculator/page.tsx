"use client";
import { useState } from "react";
import { calculateTax, compareRegimes, formatMoney, type TaxInput, type TaxResult, type TaxRegime } from "@/lib/taxCalculator";

const regimes = [
  { value: "ip_uproschenka", label: "ИП — Упрощёнка" },
  { value: "ip_obshchiy", label: "ИП — Общий режим" },
  { value: "too_uproschenka", label: "ТОО — Упрощёнка" },
  { value: "too_obshchiy", label: "ТОО — Общий режим" },
];

export default function CalculatorPage() {
  const [input, setInput] = useState<TaxInput>({
    regime: "ip_uproschenka",
    revenue: 0,
    expenses: 0,
    employees: 0,
    avgSalary: 0,
    period: "month",
  });
  const [result, setResult] = useState<TaxResult | null>(null);
  const [comparison, setComparison] = useState<TaxResult[] | null>(null);
  const [showComparison, setShowComparison] = useState(false);

  const handleCalc = () => {
    const res = calculateTax(input);
    setResult(res);
    setComparison(null);
    setShowComparison(false);
  };

  const handleCompare = () => {
    const { regime, ...rest } = input;
    const comp = compareRegimes(rest);
    setComparison(comp);
    setShowComparison(true);
    setResult(null);
  };

  const set = (key: keyof TaxInput, value: string | number) => {
    setInput((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }

        body {
          background: var(--paper);
          color: var(--ink);
          font-family: 'Geist Mono', monospace;
        }

        .calc-wrap {
          max-width: 1100px;
          margin: 0 auto;
          padding: 60px 48px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: start;
        }

        .calc-header {
          grid-column: 1 / -1;
          animation: fadeUp 0.5s ease both;
        }

        .page-eyebrow {
          font-size: 0.65rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 16px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .page-eyebrow::before {
          content: '';
          display: block;
          width: 28px;
          height: 1px;
          background: var(--muted);
        }

        .page-title {
          font-family: 'Instrument Serif', serif;
          font-size: clamp(2rem, 4vw, 3rem);
          letter-spacing: -0.03em;
          line-height: 1.1;
          margin-bottom: 8px;
        }

        .page-sub {
          font-size: 0.75rem;
          color: var(--muted);
          line-height: 1.7;
        }

        /* FORM */
        .form-panel {
          border: 1px solid var(--border);
          padding: 36px;
          animation: fadeUp 0.5s 0.1s ease both;
        }

        .form-section-title {
          font-size: 0.62rem;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 20px;
          padding-bottom: 12px;
          border-bottom: 1px solid var(--border);
        }

        .field-group {
          margin-bottom: 20px;
        }

        .field-label {
          display: block;
          font-size: 0.62rem;
          letter-spacing: 0.1em;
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
          -moz-appearance: textfield;
        }

        .field-input::-webkit-outer-spin-button,
        .field-input::-webkit-inner-spin-button { -webkit-appearance: none; }

        .field-input:focus { border-color: var(--ink); }

        .field-select {
          width: 100%;
          background: var(--paper);
          border: 1px solid var(--border);
          padding: 12px 14px;
          font-family: 'Geist Mono', monospace;
          font-size: 0.82rem;
          color: var(--ink);
          outline: none;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg width='10' height='6' viewBox='0 0 10 6' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L5 5L9 1' stroke='%236b6560' stroke-width='1.5'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 14px center;
        }

        .period-tabs {
          display: flex;
          gap: 0;
        }

        .period-tab {
          flex: 1;
          padding: 10px;
          border: 1px solid var(--border);
          background: transparent;
          font-family: 'Geist Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--muted);
          cursor: pointer;
          transition: all 0.15s;
          margin-left: -1px;
        }

        .period-tab:first-child { margin-left: 0; }
        .period-tab:hover { color: var(--ink); }
        .period-tab.active {
          background: var(--ink);
          color: var(--accent);
          border-color: var(--ink);
          z-index: 1;
        }

        .two-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }

        .btn-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          margin-top: 28px;
        }

        .btn-primary {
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
        }

        .btn-primary:hover { opacity: 0.85; }

        .btn-secondary {
          background: transparent;
          color: var(--ink);
          border: 1px solid var(--border);
          padding: 14px;
          font-family: 'Geist Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          transition: border-color 0.15s;
        }

        .btn-secondary:hover { border-color: var(--ink); }

        /* RESULT */
        .result-panel {
          animation: fadeUp 0.5s 0.2s ease both;
        }

        .result-empty {
          border: 1px dashed var(--border);
          padding: 60px 36px;
          text-align: center;
          color: var(--muted);
        }

        .result-empty-icon {
          font-family: 'Instrument Serif', serif;
          font-size: 3rem;
          margin-bottom: 12px;
          opacity: 0.3;
        }

        .result-empty-text {
          font-size: 0.72rem;
          line-height: 1.7;
        }

        .result-card {
          border: 1px solid var(--ink);
          padding: 36px;
        }

        .result-regime {
          font-size: 0.62rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 8px;
        }

        .result-total {
          font-family: 'Instrument Serif', serif;
          font-size: 3rem;
          letter-spacing: -0.04em;
          line-height: 1;
          margin-bottom: 4px;
        }

        .result-rate {
          font-size: 0.72rem;
          color: var(--muted);
          margin-bottom: 28px;
        }

        .result-rate span {
          color: var(--ink);
          font-weight: 500;
        }

        .breakdown-title {
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted);
          margin-bottom: 12px;
        }

        .breakdown-list {
          border: 1px solid var(--border);
          margin-bottom: 20px;
        }

        .breakdown-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px 16px;
          border-bottom: 1px solid var(--border);
          gap: 12px;
        }

        .breakdown-item:last-child { border-bottom: none; }

        .breakdown-left { flex: 1; min-width: 0; }

        .breakdown-name {
          font-size: 0.75rem;
          margin-bottom: 2px;
        }

        .breakdown-desc {
          font-size: 0.6rem;
          color: var(--muted);
          line-height: 1.4;
        }

        .breakdown-right { text-align: right; flex-shrink: 0; }

        .breakdown-amount {
          font-size: 0.82rem;
          font-weight: 500;
        }

        .breakdown-rate {
          font-size: 0.6rem;
          color: var(--muted);
        }

        .net-profit-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px;
          background: var(--ink);
          color: var(--paper);
          margin-bottom: 20px;
        }

        .net-profit-label {
          font-size: 0.65rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .net-profit-value {
          font-family: 'Instrument Serif', serif;
          font-size: 1.4rem;
          letter-spacing: -0.02em;
          color: var(--accent);
        }

        .warnings-list { margin-bottom: 16px; }

        .warning-item {
          display: flex;
          gap: 10px;
          padding: 10px 14px;
          background: #fff3cd;
          border-left: 3px solid #f0a500;
          margin-bottom: 8px;
          font-size: 0.7rem;
          line-height: 1.5;
          color: #5a4000;
        }

        .rec-item {
          display: flex;
          gap: 10px;
          padding: 10px 14px;
          background: #e8f5e9;
          border-left: 3px solid var(--success);
          margin-bottom: 8px;
          font-size: 0.7rem;
          line-height: 1.5;
          color: #1b4d2a;
        }

        /* COMPARISON */
        .comparison-wrap {
          grid-column: 1 / -1;
          animation: fadeUp 0.4s ease both;
        }

        .comparison-title {
          font-family: 'Instrument Serif', serif;
          font-size: 1.4rem;
          letter-spacing: -0.02em;
          margin-bottom: 24px;
        }

        .comparison-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
        }

        .comp-card {
          background: var(--paper);
          padding: 28px 24px;
          position: relative;
          transition: background 0.15s;
        }

        .comp-card:hover { background: #ede8df; }

        .comp-card.best {
          background: var(--ink);
          color: var(--paper);
        }

        .comp-badge {
          position: absolute;
          top: -10px;
          left: 16px;
          background: var(--accent);
          color: var(--ink);
          font-size: 0.58rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 3px 8px;
        }

        .comp-rank {
          font-size: 0.6rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          opacity: 0.5;
          margin-bottom: 8px;
        }

        .comp-regime {
          font-family: 'Instrument Serif', serif;
          font-size: 1rem;
          letter-spacing: -0.01em;
          margin-bottom: 16px;
          line-height: 1.3;
        }

        .comp-tax {
          font-family: 'Instrument Serif', serif;
          font-size: 1.8rem;
          letter-spacing: -0.03em;
          line-height: 1;
          margin-bottom: 4px;
        }

        .comp-card.best .comp-tax { color: var(--accent); }

        .comp-rate {
          font-size: 0.65rem;
          opacity: 0.6;
          margin-bottom: 16px;
        }

        .comp-bar-wrap {
          height: 3px;
          background: rgba(0,0,0,0.1);
          margin-bottom: 12px;
        }

        .comp-card.best .comp-bar-wrap { background: rgba(255,255,255,0.2); }

        .comp-bar {
          height: 100%;
          background: var(--accent);
          transition: width 0.8s ease;
        }

        .comp-card.best .comp-bar { background: var(--accent); }

        .comp-net {
          font-size: 0.68rem;
          opacity: 0.7;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .calc-wrap { grid-template-columns: 1fr; padding: 40px 24px; gap: 24px; }
          .two-grid { grid-template-columns: 1fr; }
          .comparison-grid { grid-template-columns: 1fr 1fr; }
          .btn-row { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="calc-wrap">
        <div className="calc-header">
          <div className="page-eyebrow">Инструмент</div>
          <h1 className="page-title">Налоговый калькулятор</h1>
          <p className="page-sub">
            Введи данные своего бизнеса — получи точный расчёт по налоговому кодексу РК 2025
          </p>
        </div>

        {/* FORM */}
        <div className="form-panel">
          <div className="form-section-title">Параметры бизнеса</div>

          <div className="field-group">
            <label className="field-label">Налоговый режим</label>
            <select
              className="field-select"
              value={input.regime}
              onChange={(e) => set("regime", e.target.value as TaxRegime)}
            >
              {regimes.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
          </div>

          <div className="field-group">
            <label className="field-label">Период расчёта</label>
            <div className="period-tabs">
              {(["month", "quarter", "year"] as const).map((p) => (
                <button
                  key={p}
                  className={`period-tab ${input.period === p ? "active" : ""}`}
                  onClick={() => set("period", p)}
                >
                  {p === "month" ? "Месяц" : p === "quarter" ? "Квартал" : "Год"}
                </button>
              ))}
            </div>
          </div>

          <div className="two-grid">
            <div className="field-group">
              <label className="field-label">Доход (₸)</label>
              <input
                type="number"
                className="field-input"
                placeholder="1 000 000"
                value={input.revenue || ""}
                onChange={(e) => set("revenue", Number(e.target.value))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">Расходы (₸)</label>
              <input
                type="number"
                className="field-input"
                placeholder="400 000"
                value={input.expenses || ""}
                onChange={(e) => set("expenses", Number(e.target.value))}
              />
            </div>
          </div>

          <div className="form-section-title" style={{ marginTop: 8 }}>Сотрудники (если есть)</div>

          <div className="two-grid">
            <div className="field-group">
              <label className="field-label">Количество</label>
              <input
                type="number"
                className="field-input"
                placeholder="0"
                value={input.employees || ""}
                onChange={(e) => set("employees", Number(e.target.value))}
              />
            </div>
            <div className="field-group">
              <label className="field-label">Средняя зарплата (₸)</label>
              <input
                type="number"
                className="field-input"
                placeholder="200 000"
                value={input.avgSalary || ""}
                onChange={(e) => set("avgSalary", Number(e.target.value))}
              />
            </div>
          </div>

          <div className="btn-row">
            <button className="btn-primary" onClick={handleCalc}>
              Рассчитать →
            </button>
            <button className="btn-secondary" onClick={handleCompare}>
              Сравнить режимы
            </button>
          </div>
        </div>

        {/* RESULT */}
        <div className="result-panel">
          {!result && !showComparison && (
            <div className="result-empty">
              <div className="result-empty-icon">₸</div>
              <p className="result-empty-text">
                Введи данные и нажми<br />«Рассчитать» — получишь<br />полный налоговый расклад
              </p>
            </div>
          )}

          {result && (
            <div className="result-card">
              <div className="result-regime">{result.regimeName}</div>
              <div className="result-total">{formatMoney(result.totalTax)}</div>
              <div className="result-rate">
                Эффективная ставка: <span>{result.effectiveRate.toFixed(1)}%</span> от дохода
              </div>

              <div className="breakdown-title">Расшифровка</div>
              <div className="breakdown-list">
                {result.breakdown.map((item, i) => (
                  <div key={i} className="breakdown-item">
                    <div className="breakdown-left">
                      <div className="breakdown-name">{item.name}</div>
                      <div className="breakdown-desc">{item.description}</div>
                    </div>
                    <div className="breakdown-right">
                      <div className="breakdown-amount">{formatMoney(item.amount)}</div>
                      <div className="breakdown-rate">{item.rate}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="net-profit-row">
                <span className="net-profit-label">Чистая прибыль</span>
                <span className="net-profit-value">{formatMoney(result.netProfit)}</span>
              </div>

              {result.warnings.length > 0 && (
                <div className="warnings-list">
                  {result.warnings.map((w, i) => (
                    <div key={i} className="warning-item">⚠️ {w}</div>
                  ))}
                </div>
              )}

              {result.recommendations.length > 0 && (
                <div>
                  {result.recommendations.map((r, i) => (
                    <div key={i} className="rec-item">💡 {r}</div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* COMPARISON */}
        {showComparison && comparison && (
          <div className="comparison-wrap">
            <div className="comparison-title">Сравнение режимов — от выгодного к дорогому</div>
            <div className="comparison-grid">
              {comparison.map((res, i) => {
                const maxTax = comparison[comparison.length - 1].totalTax || 1;
                const barWidth = (res.totalTax / maxTax) * 100;
                return (
                  <div key={res.regime} className={`comp-card ${i === 0 ? "best" : ""}`}>
                    {i === 0 && <div className="comp-badge">Выгоднее всего</div>}
                    <div className="comp-rank">#{i + 1}</div>
                    <div className="comp-regime">{res.regimeName}</div>
                    <div className="comp-tax">{formatMoney(res.totalTax)}</div>
                    <div className="comp-rate">{res.effectiveRate.toFixed(1)}% от дохода</div>
                    <div className="comp-bar-wrap">
                      <div className="comp-bar" style={{ width: `${barWidth}%` }} />
                    </div>
                    <div className="comp-net">Чистая: {formatMoney(res.netProfit)}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </>
  );
}