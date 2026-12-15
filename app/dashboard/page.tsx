"use client";
import { useState, useCallback } from "react";
import { parseCSV, generateDemoData, formatMoney, getMonthLabel, type ParsedData, type Transaction } from "@/lib/csvParser";

const CATEGORY_COLORS: Record<string, string> = {
  "Зарплата": "#ff6b6b",
  "Аренда": "#ffa94d",
  "Маркетинг": "#a9e34b",
  "IT / Сервисы": "#4dabf7",
  "Налоги": "#f06595",
  "Банк": "#cc5de8",
  "Транспорт": "#66d9e8",
  "Еда": "#ffec99",
  "Оборудование": "#74c0fc",
  "Выручка": "#c8ff00",
  "Прочее": "#adb5bd",
};

export default function DashboardPage() {
  const [data, setData] = useState<ParsedData | null>(null);
  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "transactions" | "categories">("overview");

  const loadDemo = () => {
    setData(generateDemoData());
    setFileName("demo-data.csv");
  };

  const handleFile = (file: File) => {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setData(parseCSV(text));
    };
    reader.readAsText(file, "utf-8");
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file?.name.endsWith(".csv")) handleFile(file);
  }, []);

  const months = data ? Object.keys(data.byMonth).sort() : [];
  const maxBarVal = data ? Math.max(...months.map(m => Math.max(data.byMonth[m].income, data.byMonth[m].expenses))) : 1;

  const categoryEntries = data
    ? Object.entries(data.byCategory).sort((a, b) => b[1] - a[1])
    : [];
  const maxCatVal = categoryEntries[0]?.[1] || 1;

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }
        body { background: var(--paper); color: var(--ink); font-family: 'Geist Mono', monospace; }

        .dash-wrap { max-width: 1200px; margin: 0 auto; padding: 60px 48px; }

        .page-eyebrow {
          font-size: 0.65rem; letter-spacing: 0.18em; text-transform: uppercase;
          color: var(--muted); margin-bottom: 16px; display: flex; align-items: center; gap: 10px;
        }
        .page-eyebrow::before { content: ''; display: block; width: 28px; height: 1px; background: var(--muted); }

        .page-title {
          font-family: 'Instrument Serif', serif; font-size: clamp(2rem, 4vw, 3rem);
          letter-spacing: -0.03em; line-height: 1.1; margin-bottom: 8px;
        }

        .page-sub { font-size: 0.75rem; color: var(--muted); line-height: 1.7; margin-bottom: 48px; }

        /* UPLOAD ZONE */
        .upload-zone {
          border: 1px dashed var(--border); padding: 60px 40px; text-align: center;
          transition: border-color 0.2s, background 0.2s; cursor: pointer; margin-bottom: 48px;
          animation: fadeUp 0.5s ease both;
        }
        .upload-zone.dragging { border-color: var(--ink); background: #ede8df; }

        .upload-icon {
          font-family: 'Instrument Serif', serif; font-size: 2.5rem; margin-bottom: 12px; opacity: 0.4;
        }
        .upload-title { font-size: 0.85rem; margin-bottom: 8px; }
        .upload-sub { font-size: 0.68rem; color: var(--muted); line-height: 1.6; margin-bottom: 24px; }

        .upload-btn-row { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }

        .btn-primary {
          background: var(--ink); color: var(--accent); border: none; padding: 12px 24px;
          font-family: 'Geist Mono', monospace; font-size: 0.72rem; letter-spacing: 0.1em;
          text-transform: uppercase; cursor: pointer; transition: opacity 0.15s;
        }
        .btn-primary:hover { opacity: 0.85; }

        .btn-ghost {
          background: transparent; color: var(--ink); border: 1px solid var(--border); padding: 12px 24px;
          font-family: 'Geist Mono', monospace; font-size: 0.72rem; letter-spacing: 0.1em;
          text-transform: uppercase; cursor: pointer; transition: border-color 0.15s;
        }
        .btn-ghost:hover { border-color: var(--ink); }

        /* KPI CARDS */
        .kpi-grid {
          display: grid; grid-template-columns: repeat(4, 1fr);
          gap: 1px; background: var(--border); border: 1px solid var(--border);
          margin-bottom: 32px; animation: fadeUp 0.5s 0.1s ease both;
        }

        .kpi-card { background: var(--paper); padding: 28px 24px; transition: background 0.15s; }
        .kpi-card:hover { background: #ede8df; }
        .kpi-card.accent { background: var(--ink); }

        .kpi-label {
          font-size: 0.6rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin-bottom: 8px;
        }
        .kpi-card.accent .kpi-label { color: rgba(255,255,255,0.5); }

        .kpi-value {
          font-family: 'Instrument Serif', serif; font-size: 1.8rem; letter-spacing: -0.03em; line-height: 1;
        }
        .kpi-card.accent .kpi-value { color: var(--accent); }

        .kpi-sub { font-size: 0.62rem; color: var(--muted); margin-top: 4px; }
        .kpi-card.accent .kpi-sub { color: rgba(255,255,255,0.4); }

        /* TABS */
        .tabs {
          display: flex; gap: 0; border-bottom: 1px solid var(--border); margin-bottom: 32px;
          animation: fadeUp 0.5s 0.15s ease both;
        }

        .tab-btn {
          padding: 12px 24px; background: transparent; border: none; border-bottom: 2px solid transparent;
          font-family: 'Geist Mono', monospace; font-size: 0.7rem; letter-spacing: 0.1em;
          text-transform: uppercase; color: var(--muted); cursor: pointer;
          transition: color 0.15s, border-color 0.15s; margin-bottom: -1px;
        }
        .tab-btn:hover { color: var(--ink); }
        .tab-btn.active { color: var(--ink); border-bottom-color: var(--ink); }

        /* CHART AREA */
        .chart-section { animation: fadeUp 0.5s 0.2s ease both; margin-bottom: 32px; }

        .section-label {
          font-size: 0.62rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted);
          margin-bottom: 20px; padding-bottom: 12px; border-bottom: 1px solid var(--border);
          display: flex; justify-content: space-between; align-items: center;
        }

        .bar-chart { display: flex; gap: 8px; align-items: flex-end; height: 180px; padding: 0 4px; }

        .bar-group { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; }

        .bar-pair { display: flex; gap: 3px; align-items: flex-end; width: 100%; height: 160px; }

        .bar {
          flex: 1; min-height: 2px; transition: height 0.6s ease;
          position: relative; cursor: pointer;
        }
        .bar-income { background: var(--accent); }
        .bar-expense { background: var(--ink); opacity: 0.7; }

        .bar-month { font-size: 0.58rem; color: var(--muted); text-align: center; letter-spacing: 0.06em; }

        .chart-legend {
          display: flex; gap: 20px; margin-top: 16px; justify-content: flex-end;
        }
        .legend-item { display: flex; align-items: center; gap: 6px; font-size: 0.62rem; color: var(--muted); }
        .legend-dot { width: 8px; height: 8px; }
        .legend-dot.income { background: var(--accent); }
        .legend-dot.expense { background: var(--ink); opacity: 0.7; }

        /* CATEGORIES */
        .cat-list { display: flex; flex-direction: column; gap: 12px; }

        .cat-item { display: flex; flex-direction: column; gap: 6px; }

        .cat-header { display: flex; justify-content: space-between; align-items: center; }

        .cat-name { font-size: 0.75rem; }
        .cat-amount { font-size: 0.75rem; font-weight: 500; }
        .cat-pct { font-size: 0.6rem; color: var(--muted); }

        .cat-bar-bg { height: 4px; background: var(--border); }
        .cat-bar-fill { height: 100%; transition: width 0.8s ease; }

        /* TRANSACTIONS */
        .tx-table { width: 100%; border-collapse: collapse; border: 1px solid var(--border); }

        .tx-table th {
          font-size: 0.6rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--muted);
          padding: 12px 16px; text-align: left; border-bottom: 1px solid var(--border);
          background: var(--paper);
        }

        .tx-table td {
          font-size: 0.75rem; padding: 12px 16px; border-bottom: 1px solid var(--border);
          vertical-align: middle;
        }

        .tx-table tr:last-child td { border-bottom: none; }
        .tx-table tr:hover td { background: #ede8df; }

        .tx-income { color: #2d8a4e; font-weight: 500; }
        .tx-expense { color: #c0392b; font-weight: 500; }

        .cat-badge {
          display: inline-block; padding: 2px 8px; font-size: 0.6rem;
          border-radius: 0; background: var(--border);
        }

        .file-tag {
          display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px;
          border: 1px solid var(--border); font-size: 0.65rem; color: var(--muted); margin-bottom: 24px;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 768px) {
          .dash-wrap { padding: 40px 24px; }
          .kpi-grid { grid-template-columns: 1fr 1fr; }
        }
      `}</style>

      <div className="dash-wrap">
        <div className="page-eyebrow">Финансы</div>
        <h1 className="page-title">Дашборд</h1>
        <p className="page-sub">Загрузи CSV-выписку из банка или посмотри на демо-данных</p>

        {/* UPLOAD */}
        {!data && (
          <div
            className={`upload-zone ${dragging ? "dragging" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
          >
            <div className="upload-icon">↑</div>
            <div className="upload-title">Перетащи CSV-файл сюда</div>
            <p className="upload-sub">
              Поддерживаются выписки Kaspi, Halyk, ForteBank и любые CSV с колонками<br />
              date, description, amount (или credit/debit)
            </p>
            <div className="upload-btn-row">
              <label className="btn-primary" style={{ cursor: "pointer" }}>
                Выбрать файл
                <input
                  type="file" accept=".csv" style={{ display: "none" }}
                  onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                />
              </label>
              <button className="btn-ghost" onClick={loadDemo}>
                Посмотреть демо →
              </button>
            </div>
          </div>
        )}

        {/* DATA VIEW */}
        {data && (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <div className="file-tag">
                📄 {fileName} · {data.transactions.length} транзакций
              </div>
              <button className="btn-ghost" onClick={() => { setData(null); setFileName(""); }}>
                ← Загрузить другой
              </button>
            </div>

            {/* KPIs */}
            <div className="kpi-grid">
              <div className="kpi-card">
                <div className="kpi-label">Доходы</div>
                <div className="kpi-value">{formatMoney(data.totalIncome)}</div>
                <div className="kpi-sub">{data.transactions.filter(t => t.type === "income").length} поступлений</div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Расходы</div>
                <div className="kpi-value">{formatMoney(data.totalExpenses)}</div>
                <div className="kpi-sub">{data.transactions.filter(t => t.type === "expense").length} списаний</div>
              </div>
              <div className="kpi-card accent">
                <div className="kpi-label">Чистая прибыль</div>
                <div className="kpi-value">{formatMoney(data.netProfit)}</div>
                <div className="kpi-sub">
                  Маржа {data.totalIncome > 0 ? ((data.netProfit / data.totalIncome) * 100).toFixed(0) : 0}%
                </div>
              </div>
              <div className="kpi-card">
                <div className="kpi-label">Категорий расходов</div>
                <div className="kpi-value">{Object.keys(data.byCategory).length}</div>
                <div className="kpi-sub">AI-категоризация</div>
              </div>
            </div>

            {/* TABS */}
            <div className="tabs">
              {(["overview", "categories", "transactions"] as const).map((tab) => (
                <button
                  key={tab}
                  className={`tab-btn ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab === "overview" ? "Обзор" : tab === "categories" ? "Категории" : "Транзакции"}
                </button>
              ))}
            </div>

            {/* OVERVIEW */}
            {activeTab === "overview" && months.length > 0 && (
              <div className="chart-section">
                <div className="section-label">
                  <span>Доходы vs Расходы по месяцам</span>
                  <span>{months.length} мес.</span>
                </div>
                <div className="bar-chart">
                  {months.map((m) => {
                    const inc = data.byMonth[m].income;
                    const exp = data.byMonth[m].expenses;
                    return (
                      <div key={m} className="bar-group">
                        <div className="bar-pair">
                          <div
                            className="bar bar-income"
                            style={{ height: `${(inc / maxBarVal) * 100}%` }}
                            title={`Доход: ${formatMoney(inc)}`}
                          />
                          <div
                            className="bar bar-expense"
                            style={{ height: `${(exp / maxBarVal) * 100}%` }}
                            title={`Расход: ${formatMoney(exp)}`}
                          />
                        </div>
                        <div className="bar-month">{getMonthLabel(m)}</div>
                      </div>
                    );
                  })}
                </div>
                <div className="chart-legend">
                  <div className="legend-item"><div className="legend-dot income" />Доходы</div>
                  <div className="legend-item"><div className="legend-dot expense" />Расходы</div>
                </div>
              </div>
            )}

            {/* CATEGORIES */}
            {activeTab === "categories" && (
              <div className="chart-section">
                <div className="section-label">
                  <span>Расходы по категориям</span>
                  <span>{formatMoney(data.totalExpenses)} всего</span>
                </div>
                <div className="cat-list">
                  {categoryEntries.map(([cat, amt]) => {
                    const pct = ((amt / data.totalExpenses) * 100).toFixed(0);
                    const color = CATEGORY_COLORS[cat] || "#adb5bd";
                    return (
                      <div key={cat} className="cat-item">
                        <div className="cat-header">
                          <span className="cat-name">{cat}</span>
                          <span style={{ display: "flex", gap: 12, alignItems: "center" }}>
                            <span className="cat-pct">{pct}%</span>
                            <span className="cat-amount">{formatMoney(amt)}</span>
                          </span>
                        </div>
                        <div className="cat-bar-bg">
                          <div
                            className="cat-bar-fill"
                            style={{ width: `${(amt / maxCatVal) * 100}%`, background: color }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TRANSACTIONS */}
            {activeTab === "transactions" && (
              <div className="chart-section">
                <div className="section-label">
                  <span>Все транзакции</span>
                  <span>{data.transactions.length} записей</span>
                </div>
                <table className="tx-table">
                  <thead>
                    <tr>
                      <th>Дата</th>
                      <th>Описание</th>
                      <th>Категория</th>
                      <th style={{ textAlign: "right" }}>Сумма</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.transactions.map((tx: Transaction) => (
                      <tr key={tx.id}>
                        <td style={{ color: "var(--muted)", whiteSpace: "nowrap" }}>{tx.date}</td>
                        <td>{tx.description}</td>
                        <td>
                          <span
                            className="cat-badge"
                            style={{ background: CATEGORY_COLORS[tx.category] + "33" }}
                          >
                            {tx.category}
                          </span>
                        </td>
                        <td style={{ textAlign: "right" }}>
                          <span className={tx.type === "income" ? "tx-income" : "tx-expense"}>
                            {tx.type === "income" ? "+" : "−"}{formatMoney(tx.amount)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}