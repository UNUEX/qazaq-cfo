// Налоговый калькулятор для Казахстана
// Актуально на 2024-2025 год

export type TaxRegime = "ip_uproschenka" | "ip_obshchiy" | "too_uproschenka" | "too_obshchiy";

export interface TaxInput {
  regime: TaxRegime;
  revenue: number;        // Доход за период (тенге)
  expenses: number;       // Расходы за период (тенге)
  employees: number;      // Количество сотрудников
  avgSalary: number;      // Средняя зарплата (тенге)
  period: "month" | "quarter" | "year";
}

export interface TaxBreakdown {
  name: string;
  rate: string;
  amount: number;
  description: string;
}

export interface TaxResult {
  regime: TaxRegime;
  regimeName: string;
  totalTax: number;
  effectiveRate: number;
  netProfit: number;
  breakdown: TaxBreakdown[];
  warnings: string[];
  recommendations: string[];
}

// МРП 2025 = 3 932 тенге
// МЗП 2025 = 85 000 тенге
const MRP = 3932;
const MZP = 85000;

export function calculateTax(input: TaxInput): TaxResult {
  const { regime, revenue, expenses, employees, avgSalary, period } = input;

  // Множитель периода для годового пересчёта
  const periodMultiplier = period === "month" ? 12 : period === "quarter" ? 4 : 1;
  const annualRevenue = revenue * periodMultiplier;

  const warnings: string[] = [];
  const recommendations: string[] = [];
  let breakdown: TaxBreakdown[] = [];
  let totalTax = 0;

  switch (regime) {
    case "ip_uproschenka": {
      // ИП на упрощёнке: 3% от дохода (1.5% ИПН + 1.5% соц.налог)
      // Лимит: 24 038 МРП = ~94.5 млн тенге в год (2025)
      const limit = 24038 * MRP;

      if (annualRevenue > limit) {
        warnings.push(`Доход превышает лимит упрощёнки (${formatMoney(limit)} тг/год). Нужно менять режим.`);
      }

      const mainTax = revenue * 0.03;
      breakdown = [
        {
          name: "ИПН + Соц.налог",
          rate: "3%",
          amount: mainTax,
          description: "1.5% ИПН + 1.5% социальный налог от дохода",
        },
      ];

      // ОПВ за себя: 10% от дохода, но не более 50 МРП
      const opv = Math.min(revenue * 0.1, 50 * MRP);
      breakdown.push({
        name: "ОПВ (пенсионные)",
        rate: "10%",
        amount: opv,
        description: "Обязательные пенсионные взносы за ИП",
      });

      // ОСМС за себя: 5% от 1.4 МЗП
      const osms = MZP * 1.4 * 0.05;
      breakdown.push({
        name: "ОСМС",
        rate: "5% от 1.4 МЗП",
        amount: osms,
        description: "Обязательное соц.медицинское страхование",
      });

      totalTax = mainTax + opv + osms;

      if (annualRevenue < 10_000_000) {
        recommendations.push("Упрощёнка — оптимальный режим для вашего уровня дохода.");
      }
      break;
    }

    case "ip_obshchiy": {
      // ИП на общем режиме: ИПН 10% от чистого дохода
      const netIncome = Math.max(0, revenue - expenses);

      const ipn = netIncome * 0.10;
      breakdown = [
        {
          name: "ИПН",
          rate: "10%",
          amount: ipn,
          description: "Индивидуальный подоходный налог от чистого дохода",
        },
      ];

      // Соц.налог: 2 МРП - соц.отчисления
      const socialTax = Math.max(0, 2 * MRP - MZP * 0.035);
      breakdown.push({
        name: "Социальный налог",
        rate: "2 МРП",
        amount: socialTax,
        description: "Фиксированный соц.налог за ИП",
      });

      const opv = Math.min(revenue * 0.1, 50 * MRP);
      breakdown.push({
        name: "ОПВ",
        rate: "10%",
        amount: opv,
        description: "Пенсионные взносы",
      });

      totalTax = ipn + socialTax + opv;

      if (expenses / revenue > 0.6) {
        recommendations.push("У вас высокие расходы (>60%) — общий режим выгоднее упрощёнки.");
      }
      break;
    }

    case "too_uproschenka": {
      // ТОО на упрощёнке: 3% от дохода
      const limit = 24038 * MRP;

      if (annualRevenue > limit) {
        warnings.push(`Доход превышает лимит упрощёнки для ТОО (${formatMoney(limit)} тг/год).`);
      }

      const mainTax = revenue * 0.03;
      breakdown = [
        {
          name: "КПН + Соц.налог",
          rate: "3%",
          amount: mainTax,
          description: "Корпоративный подоходный налог по упрощёнке",
        },
      ];

      totalTax = mainTax;

      recommendations.push("ТОО на упрощёнке удобно если нет крупных расходов.");
      break;
    }

    case "too_obshchiy": {
      // ТОО на общем режиме: КПН 20% от чистой прибыли
      const netIncome = Math.max(0, revenue - expenses);
      const kpn = netIncome * 0.20;

      breakdown = [
        {
          name: "КПН",
          rate: "20%",
          amount: kpn,
          description: "Корпоративный подоходный налог",
        },
      ];

      // НДС если оборот > 20 000 МРП
      const ndsLimit = 20000 * MRP;
      if (annualRevenue > ndsLimit) {
        const nds = revenue * 0.12;
        breakdown.push({
          name: "НДС",
          rate: "12%",
          amount: nds,
          description: "Налог на добавленную стоимость (оборот превышает порог)",
        });
        totalTax += nds;
        warnings.push(`Оборот превышает ${formatMoney(ndsLimit)} тг — необходима регистрация по НДС.`);
      }

      totalTax += kpn;

      if (netIncome / revenue < 0.3) {
        recommendations.push("Маржа ниже 30% — рассмотрите оптимизацию расходов.");
      }
      break;
    }
  }

  // Налоги на зарплату сотрудников
  if (employees > 0 && avgSalary > 0) {
    const totalSalary = employees * avgSalary;

    const ipnSalary = totalSalary * 0.1;
    const opvSalary = totalSalary * 0.1;
    const sosOtch = totalSalary * 0.035;
    const osmsSalary = totalSalary * 0.02;
    const socialTaxEmp = Math.max(0, totalSalary * 0.095 - sosOtch);

    const empTaxTotal = ipnSalary + opvSalary + sosOtch + osmsSalary + socialTaxEmp;

    breakdown.push({
      name: "Налоги с зарплат",
      rate: "~34%",
      amount: empTaxTotal,
      description: `ИПН 10% + ОПВ 10% + СО 3.5% + ОСМС 2% + Соц.налог за ${employees} сотр.`,
    });

    totalTax += empTaxTotal;

    if (employees >= 3) {
      recommendations.push("Рассмотрите ГПХ для некоторых сотрудников — экономия до 15% на налогах.");
    }
  }

  const profit = revenue - expenses - totalTax;
  const effectiveRate = revenue > 0 ? (totalTax / revenue) * 100 : 0;

  return {
    regime,
    regimeName: getRegimeName(regime),
    totalTax,
    effectiveRate,
    netProfit: profit,
    breakdown,
    warnings,
    recommendations,
  };
}

export function compareRegimes(input: Omit<TaxInput, "regime">): TaxResult[] {
  const regimes: TaxRegime[] = ["ip_uproschenka", "ip_obshchiy", "too_uproschenka", "too_obshchiy"];
  return regimes
    .map((regime) => calculateTax({ ...input, regime }))
    .sort((a, b) => a.totalTax - b.totalTax);
}

export function getRegimeName(regime: TaxRegime): string {
  const names: Record<TaxRegime, string> = {
    ip_uproschenka: "ИП — Упрощёнка",
    ip_obshchiy: "ИП — Общий режим",
    too_uproschenka: "ТОО — Упрощёнка",
    too_obshchiy: "ТОО — Общий режим",
  };
  return names[regime];
}

export function formatMoney(amount: number): string {
  if (amount >= 1_000_000) {
    return `${(amount / 1_000_000).toFixed(1)} млн ₸`;
  }
  if (amount >= 1_000) {
    return `${(amount / 1_000).toFixed(0)} тыс ₸`;
  }
  return `${amount.toFixed(0)} ₸`;
}