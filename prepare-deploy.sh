#!/bin/bash

echo "🚀 Подготовка Mini App к деплою на GitHub Pages..."

# Копируем production версии файлов
echo "📝 Копирование production файлов..."
cp miniapp/index.production.html miniapp/index.html
cp miniapp/static/js/config.production.js miniapp/static/js/config.js
cp miniapp/static/js/app.production.js miniapp/static/js/app.js

echo "✅ Production файлы готовы"

# Создаем .nojekyll для GitHub Pages
touch miniapp/.nojekyll

# Создаем CNAME если нужен custom domain (опционально)
# echo "your-domain.com" > miniapp/CNAME

echo "✅ Подготовка завершена!"
echo ""
echo "📦 Следующие шаги:"
echo "1. Создайте репозиторий на GitHub"
echo "2. git init"
echo "3. git add ."
echo "4. git commit -m 'Initial commit'"
echo "5. git branch -M main"
echo "6. git remote add origin https://github.com/username/repo.git"
echo "7. git push -u origin main"
echo ""
echo "8. В настройках репозитория:"
echo "   Settings → Pages → Source: GitHub Actions"
echo ""
echo "9. GitHub Actions автоматически задеплоит ваш Mini App!"
