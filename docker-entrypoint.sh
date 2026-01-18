#!/bin/bash
set -e

echo "🚀 Starting Omsk Taxi Mini App..."

# Запуск Flask сервера в фоне
echo "🌐 Starting Flask server..."
python3 miniapp_server.py &

# Даем серверу время на запуск
sleep 5

# Запуск Telegram бота
echo "🤖 Starting Telegram bot..."
python3 bot_with_miniapp.py

# Ожидание завершения процессов
wait
