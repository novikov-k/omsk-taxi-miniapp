#!/bin/bash

echo "🤖 Запуск Telegram бота с Mini App..."
echo ""

# Проверка .env
if [ ! -f ".env" ]; then
    echo "❌ Файл .env не найден!"
    echo "Создайте .env файл:"
    echo "  cp .env.example .env"
    echo "  nano .env"
    echo ""
    echo "Добавьте ваш TELEGRAM_BOT_TOKEN"
    exit 1
fi

# Проверка виртуального окружения
if [ ! -d "venv" ]; then
    echo "📦 Создание виртуального окружения..."
    python3 -m venv venv
fi

# Активация
source venv/bin/activate

# Установка зависимостей
echo "📥 Установка зависимостей..."
pip install -q python-telegram-bot python-dotenv

echo ""
echo "🚀 Запуск бота..."
echo ""

python3 bot_miniapp.py
