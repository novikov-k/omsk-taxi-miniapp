#!/bin/bash

echo "🚀 Подготовка Mini App к деплою на GitHub Pages..."
echo ""

# Проверка наличия файлов
if [ ! -d "miniapp" ]; then
    echo "❌ Ошибка: директория miniapp не найдена!"
    exit 1
fi

# Копируем production версии файлов
echo "📝 Копирование production файлов..."

# Копируем index.html
if [ -f "miniapp/index.production.html" ]; then
    cp miniapp/index.production.html miniapp/index.html
    echo "  ✓ index.html обновлён"
else
    echo "  ⚠ index.production.html не найден, используется существующий index.html"
fi

# Копируем config.js
if [ -f "miniapp/static/js/config.production.js" ]; then
    cp miniapp/static/js/config.production.js miniapp/static/js/config.js
    echo "  ✓ config.js обновлён"
else
    echo "  ⚠ config.production.js не найден, используется существующий config.js"
fi

# Копируем app.js
if [ -f "miniapp/static/js/app.production.js" ]; then
    cp miniapp/static/js/app.production.js miniapp/static/js/app.js
    echo "  ✓ app.js обновлён"
else
    echo "  ⚠ app.production.js не найден, используется существующий app.js"
fi

echo ""
echo "✅ Production файлы готовы"

# Создаем .nojekyll для GitHub Pages
touch miniapp/.nojekyll
echo "✅ Создан .nojekyll для GitHub Pages"

# Создаем CNAME если нужен custom domain (опционально)
# Раскомментируйте и укажите ваш домен:
# echo "your-domain.com" > miniapp/CNAME
# echo "✅ CNAME создан"

echo ""
echo "✅ Подготовка завершена!"
echo ""
echo "📦 Следующие шаги:"
echo ""
echo "Автоматический деплой:"
echo "  ./auto-deploy.sh"
echo ""
echo "Или ручной деплой:"
echo "  git init"
echo "  git add ."
echo "  git commit -m 'Initial commit'"
echo "  git branch -M main"
echo "  git remote add origin https://github.com/username/repo.git"
echo "  git push -u origin main"
echo ""
echo "Затем в GitHub:"
echo "  Settings → Pages → Source: GitHub Actions"
echo ""
