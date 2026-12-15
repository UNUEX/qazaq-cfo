export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: "income" | "expense";
  category: string;
}

export interface ParsedData {
  transactions: Transaction[];
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
  byCategory: Record<string, number>;
  byMonth: Record<string, { income: number; expenses: number }>;
}

// Категоризация по ключевым словам
const CATEGORY_RULES: Record<string, string[]> = {
  "Зарплата": ["salary", "зарплата", "зп", "оклад", "выплата сотр"],
  "Аренда": ["аренда", "rent", "офис", "помещение"],
  "Маркетинг": ["реклама", "маркетинг", "ads", "facebook", "google", "instagram", "promotion"],
  "IT / Сервисы": ["aws", "vercel", "github", "figma", "notion", "slack", "zoom", "подписка", "software"],
  "Налоги": ["налог", "ндс", "кпн", "ипн", "пенсион", "опв", "осмс"],
  "Банк": ["комиссия банка", "bank fee", "обслуживание счёта"],
  "Транспорт": ["такси", "uber", "яндекс", "топливо", "бензин", "parking"],
  "Еда": ["кафе", "ресторан", "food", "lunch", "обед"],
  "Оборудование": ["ноутбук", "компьютер", "телефон", "equipment", "техника"],
  "Выручка": ["выручка", "оплата", "invoice", "счёт", "поступление", "revenue", "payment from", "оплата от"],
};

function categorize(description: string): string {
  const lower = description.toLowerCase();
  for (const [category, keywords] of Object.entries(CATEGORY_RULES)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return category;
    }
  }
  return "Прочее";
}

function parseAmount(raw: string): number {
  return parseFloat(raw.replace(/[^0-9.-]/g, "")) || 0;
}

function parseDate(raw: string): string {
  // Поддержка форматов: DD.MM.YYYY, YYYY-MM-DD, MM/DD/YYYY
  const clean = raw.trim();
  if (/^\d{2}\.\d{2}\.\d{4}$/.test(clean)) {
    const [d, m, y] = clean.split(".");
    return `${y}-${m}-${d}`;
  }
  if (/^\d{4}-\d{2}-\d{2}/.test(clean)) {
    return clean.slice(0, 10);
  }
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(clean)) {
    const [m, d, y] = clean.split("/");
    return `${y}-${m}-${d}`;
  }
  return clean;
}

export function parseCSV(csvText: string): ParsedData {
  const lines = csvText.trim().split("\n").filter(Boolean);
  if (lines.length < 2) return emptyData();

  // Определяем разделитель
  const delimiter = lines[0].includes(";") ? ";" : ",";
  const headers = lines[0].split(delimiter).map((h) => h.trim().toLowerCase().replace(/"/g, ""));

  // Пытаемся найти нужные колонки
  const dateCol = headers.findIndex((h) => ["date", "дата", "transaction date"].some(k => h.includes(k)));
  const descCol = headers.findIndex((h) => ["description", "описание", "назначение", "memo", "name"].some(k => h.includes(k)));
  const amountCol = headers.findIndex((h) => ["amount", "сумма", "sum"].some(k => h.includes(k)));
  const creditCol = headers.findIndex((h) => ["credit", "приход", "зачисление"].some(k => h.includes(k)));
  const debitCol = headers.findIndex((h) => ["debit", "расход", "списание"].some(k => h.includes(k)));

  const transactions: Transaction[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(delimiter).map((c) => c.trim().replace(/"/g, ""));
    if (cols.length < 2) continue;

    const date = dateCol >= 0 ? parseDate(cols[dateCol]) : new Date().toISOString().slice(0, 10);
    const description = descCol >= 0 ? cols[descCol] : cols[1] || "Транзакция";

    let amount = 0;
    let type: "income" | "expense" = "expense";

    if (creditCol >= 0 && debitCol >= 0) {
      const credit = parseAmount(cols[creditCol] || "0");
      const debit = parseAmount(cols[debitCol] || "0");
      if (credit > 0) { amount = credit; type = "income"; }
      else if (debit > 0) { amount = debit; type = "expense"; }
    } else if (amountCol >= 0) {
      amount = parseAmount(cols[amountCol]);
      type = amount >= 0 ? "income" : "expense";
      amount = Math.abs(amount);
    } else {
      amount = Math.abs(parseAmount(cols[cols.length - 1]));
    }

    if (amount === 0) continue;

    transactions.push({
      id: `tx-${i}`,
      date,
      description,
      amount,
      type,
      category: categorize(description),
    });
  }

  return aggregateData(transactions);
}

// Генерация демо-данных если нет CSV
export function generateDemoData(): ParsedData {
  const demoTransactions: Transaction[] = [
    { id: "1", date: "2025-01-05", description: "Оплата от клиента Techify", amount: 850000, type: "income", category: "Выручка" },
    { id: "2", date: "2025-01-08", description: "Оплата от клиента Nomad Labs", amount: 600000, type: "income", category: "Выручка" },
    { id: "3", date: "2025-01-10", description: "Зарплата сотрудникам", amount: 420000, type: "expense", category: "Зарплата" },
    { id: "4", date: "2025-01-12", description: "Аренда офиса", amount: 120000, type: "expense", category: "Аренда" },
    { id: "5", date: "2025-01-15", description: "AWS + Vercel подписка", amount: 45000, type: "expense", category: "IT / Сервисы" },
    { id: "6", date: "2025-01-18", description: "Реклама Instagram", amount: 80000, type: "expense", category: "Маркетинг" },
    { id: "7", date: "2025-01-20", description: "Оплата от клиента BuildKZ", amount: 1200000, type: "income", category: "Выручка" },
    { id: "8", date: "2025-01-25", description: "Налоги ИПН Q4", amount: 95000, type: "expense", category: "Налоги" },
    { id: "9", date: "2025-02-03", description: "Оплата от клиента Techify", amount: 850000, type: "income", category: "Выручка" },
    { id: "10", date: "2025-02-07", description: "Зарплата сотрудникам", amount: 420000, type: "expense", category: "Зарплата" },
    { id: "11", date: "2025-02-10", description: "Ноутбук MacBook", amount: 380000, type: "expense", category: "Оборудование" },
    { id: "12", date: "2025-02-14", description: "Оплата от клиента Стартап А", amount: 500000, type: "income", category: "Выручка" },
    { id: "13", date: "2025-02-15", description: "Аренда офиса", amount: 120000, type: "expense", category: "Аренда" },
    { id: "14", date: "2025-02-20", description: "Google Ads", amount: 95000, type: "expense", category: "Маркетинг" },
    { id: "15", date: "2025-03-02", description: "Оплата от клиента Nomad Labs", amount: 750000, type: "income", category: "Выручка" },
    { id: "16", date: "2025-03-05", description: "Зарплата сотрудникам", amount: 450000, type: "expense", category: "Зарплата" },
    { id: "17", date: "2025-03-10", description: "Аренда офиса", amount: 120000, type: "expense", category: "Аренда" },
    { id: "18", date: "2025-03-15", description: "Оплата от клиента BuildKZ", amount: 900000, type: "income", category: "Выручка" },
    { id: "19", date: "2025-03-20", description: "AWS + Figma подписка", amount: 52000, type: "expense", category: "IT / Сервисы" },
    { id: "20", date: "2025-03-25", description: "Налоги квартал Q1", amount: 105000, type: "expense", category: "Налоги" },
  ];

  return aggregateData(demoTransactions);
}

function aggregateData(transactions: Transaction[]): ParsedData {
  const totalIncome = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);

  const byCategory: Record<string, number> = {};
  transactions.filter(t => t.type === "expense").forEach(t => {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  });

  const byMonth: Record<string, { income: number; expenses: number }> = {};
  transactions.forEach(t => {
    const month = t.date.slice(0, 7); // YYYY-MM
    if (!byMonth[month]) byMonth[month] = { income: 0, expenses: 0 };
    if (t.type === "income") byMonth[month].income += t.amount;
    else byMonth[month].expenses += t.amount;
  });

  return {
    transactions: transactions.sort((a, b) => b.date.localeCompare(a.date)),
    totalIncome,
    totalExpenses,
    netProfit: totalIncome - totalExpenses,
    byCategory,
    byMonth,
  };
}

function emptyData(): ParsedData {
  return { transactions: [], totalIncome: 0, totalExpenses: 0, netProfit: 0, byCategory: {}, byMonth: {} };
}

export function formatMoney(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)} млн ₸`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(0)} тыс ₸`;
  return `${n.toFixed(0)} ₸`;
}

export function getMonthLabel(ym: string): string {
  const months = ["Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг","Сен","Окт","Ноя","Дек"];
  const [, m] = ym.split("-");
  return months[parseInt(m) - 1] || ym;
}