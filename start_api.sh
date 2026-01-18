#!/bin/bash

echo "🚀 Запуск API сервера для Mini App..."
echo ""

# Переходим в правильную директорию
cd "$(dirname "$0")"

# Проверяем зависимости
python3 -c "import flask, flask_cors, aiohttp" 2>/dev/null
if [ $? -ne 0 ]; then
    echo "❌ Не установлены зависимости"
    echo "Запустите: pip3 install flask flask-cors aiohttp"
    exit 1
fi

echo "✅ Зависимости найдены"
echo ""

# Запускаем сервер
python3 api_server.py
