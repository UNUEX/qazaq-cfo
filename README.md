# QazaqCFO

Tax assistant for entrepreneurs in Kazakhstan.

![Finance dashboard with demo data](docs/screenshot.png)

## What it does

- Calculates taxes for sole proprietors (ИП) and companies (ТОО)
- Compares the simplified and general tax regimes
- Reads a bank statement in CSV and shows income, expenses and categories
- Answers tax questions in an AI chat

**Status:** prototype. Sign-in is a demo and there is no direct bank connection, only CSV upload. Tax rates are set for 2025. Results do not replace an accountant. The interface is in Russian.

## Stack

Next.js, React, TypeScript, OpenRouter

## Run

```bash
npm install
cp .env.example .env.local   # add your keys
npm run dev
```

Open http://localhost:3000.

The key is needed only for the AI chat. The calculator and the dashboard work without it.
