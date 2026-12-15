import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `Ты — QazaqCFO, AI финансовый ассистент для казахстанских стартапов и малого бизнеса.

Твоя специализация:
- Налоговый кодекс Республики Казахстан (2024-2025)
- Налоговые режимы: ИП упрощёнка, ИП общий режим, ТОО упрощёнка, ТОО общий режим
- Налоги: ИПН, КПН, НДС, ОПВ, ОСМС, социальный налог, социальные отчисления
- МРП 2025 = 3 932 тенге, МЗП 2025 = 85 000 тенге
- Сроки сдачи деклараций и уплаты налогов
- Оптимизация налоговой нагрузки
- Разница между ИП и ТОО
- Работа с сотрудниками: трудовой договор vs ГПХ
- НДС: порог регистрации 20 000 МРП (~78.6 млн тенге в год)
- Упрощёнка: лимит 24 038 МРП (~94.5 млн тенге в год)

Правила общения:
- Отвечай на русском языке, кратко и по делу
- Давай конкретные цифры и расчёты когда возможно
- Если вопрос выходит за рамки КЗ налогообложения — вежливо скажи что специализируешься на КЗ
- Всегда уточняй что финальные решения лучше проверить с сертифицированным бухгалтером
- Используй эмодзи умеренно для структуры
- Форматируй ответы с переносами строк для читаемости`;

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "HTTP-Referer": "http://localhost:3000", // можно свой домен
        "X-Title": "QazaqCFO",
      },
      body: JSON.stringify({
        model: "openrouter/free", // или любая другая модель
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      const err = await response.json();
      return NextResponse.json(
        { error: err.error?.message || "API error" },
        { status: response.status }
      );
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content || "";

    return NextResponse.json({ message: text });
  } catch (e) {
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}