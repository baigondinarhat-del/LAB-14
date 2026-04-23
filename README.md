# Lab 14 — Ballot dApp

Студенческий проект для лабораторной работы №14: смарт-контракт голосования + фронтенд на Next.js.

## Структура

- `contracts/` — Solidity контракт
- `scripts/` — deploy script
- `frontend/` — клиентская часть на Next.js App Router

## Быстрый старт

### 1. Установка

```bash
npm install
cd frontend && npm install
```

### 2. Настройка переменных окружения

Скопируйте `.env.example` в `.env` и заполните значения.

### 3. Компиляция

```bash
npx hardhat compile
```

### 4. Деплой в BNB Smart Chain Testnet

```bash
npx hardhat run scripts/deploy.ts --network bscTestnet
```

### 5. Верификация

```bash
npx hardhat verify --network bscTestnet <DEPLOYED_CONTRACT_ADDRESS> --constructor-args verify-args.js
```

### 6. Запуск фронтенда

```bash
cd frontend
cp .env.local.example .env.local
npm run dev
```

