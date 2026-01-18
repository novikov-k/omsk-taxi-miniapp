#!/bin/bash

echo "📦 Установка зависимостей для API сервера..."
echo ""

pip3 install flask flask-cors --quiet

if [ $? -eq 0 ]; then
    echo "✅ Flask и Flask-CORS установлены"
else
    echo "❌ Ошибка установки"
    exit 1
fi

echo ""
echo "✅ Всё готово! Теперь запустите:"
echo "   python3 api_server.py"
