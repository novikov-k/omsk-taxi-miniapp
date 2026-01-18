#!/bin/bash

echo "🚀 Запуск Mini App сервера и бота..."

# Проверяем наличие виртуального окружения
if [ ! -d "venv" ]; then
    echo "📦 Создание виртуального окружения..."
    python3 -m venv venv
fi

# Активируем виртуальное окружение
source venv/bin/activate

# Устанавливаем зависимости
echo "📥 Установка зависимостей..."
pip install -r requirements_miniapp.txt

# Проверяем .env файл
if [ ! -f ".env" ]; then
    echo "⚠️  .env файл не найден! Создайте его на основе .env.example"
    cp .env.example .env
    echo "📝 Отредактируйте .env файл и добавьте токен бота"
    exit 1
fi

# Запускаем Flask сервер в фоне
echo "🌐 Запуск Flask сервера..."
python3 miniapp_server.py &
SERVER_PID=$!

# Даем серверу время на запуск
sleep 3

# Запускаем бота
echo "🤖 Запуск Telegram бота..."
python3 bot_with_miniapp.py &
BOT_PID=$!

echo ""
echo "✅ Запущено!"
echo "📊 Flask сервер PID: $SERVER_PID"
echo "🤖 Telegram бот PID: $BOT_PID"
echo ""
echo "Для остановки нажмите Ctrl+C"

# Обработчик сигнала для корректной остановки
trap "echo '🛑 Остановка...'; kill $SERVER_PID $BOT_PID; exit" INT TERM

# Ждем завершения
wait
