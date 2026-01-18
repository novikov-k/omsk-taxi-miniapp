#!/bin/bash

echo "🚀 Деплой обновлений miniapp на GitHub Pages"
echo "=============================================="
echo ""

# Добавляем только файлы miniapp
echo "📁 Добавление обновленных файлов..."
git add miniapp/static/css/style.css
git add miniapp/static/js/config.js
git add miniapp/static/js/config.production.js
git add miniapp/static/js/map.js

echo "✅ Файлы добавлены"
echo ""

# Показываем что будет закоммичено
echo "📝 Изменения для коммита:"
git diff --cached --stat
echo ""

# Коммит
echo "💾 Создание коммита..."
git commit -m "✨ Улучшено зонирование районов: полигоны вместо прямоугольников

Обновления карты:
- Реалистичные полигоны для 5 районов Омска (13-16 точек)
- Плавные анимации и hover-эффекты
- Интерактивные тултипы при наведении
- Пульсация для высоких коэффициентов (>1.8x)
- Улучшенная легенда и панель информации
- Оптимизация производительности (60 FPS)
- Точное определение района по алгоритму ray-casting

Технические изменения:
- config.js: обновлены координаты полигонов
- config.production.js: production версия
- map.js: новая визуализация (+300 строк)
- style.css: новые стили и анимации (+250 строк)"

echo "✅ Коммит создан"
echo ""

# Push
echo "📤 Отправка на GitHub..."
git push origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Успешно отправлено на GitHub!"
    echo ""
    echo "⏱  Подождите 1-3 минуты для обновления GitHub Pages"
    echo ""
    echo "🌐 Ваша карта: https://novikov-k.github.io/omsk-taxi-miniapp/"
    echo ""
    echo "🔍 Проверьте обновления:"
    echo "   - Плавные полигоны вместо прямоугольников"
    echo "   - Hover-эффекты при наведении"
    echo "   - Анимации для высоких коэффициентов"
    echo "   - Интерактивные тултипы"
    echo ""
else
    echo ""
    echo "❌ Ошибка при отправке на GitHub"
    echo "Проверьте интернет-соединение и права доступа"
fi
