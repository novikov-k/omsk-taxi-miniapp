#!/bin/bash

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                                                                ║"
echo "║     🚀 АВТОМАТИЧЕСКИЙ ДЕПЛОЙ НА GITHUB PAGES 🚀               ║"
echo "║                                                                ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

# Цвета для вывода
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Функция для вывода с цветом
print_step() {
    echo -e "${BLUE}▶ $1${NC}"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

# Проверка наличия git
if ! command -v git &> /dev/null; then
    print_error "Git не установлен! Установите git и попробуйте снова."
    exit 1
fi

print_success "Git установлен"

# Шаг 1: Подготовка файлов
print_step "Шаг 1: Подготовка файлов для production..."
if [ -f "./prepare-deploy.sh" ]; then
    chmod +x ./prepare-deploy.sh
    ./prepare-deploy.sh
    if [ $? -eq 0 ]; then
        print_success "Файлы подготовлены"
    else
        print_error "Ошибка при подготовке файлов"
        exit 1
    fi
else
    print_error "prepare-deploy.sh не найден!"
    exit 1
fi

# Шаг 2: Запрос данных GitHub
echo ""
print_step "Шаг 2: Настройка GitHub репозитория"

echo -n "Введите ваш GitHub username: "
read GITHUB_USERNAME
if [ -z "$GITHUB_USERNAME" ]; then
    print_error "Username не может быть пустым!"
    exit 1
fi

echo -n "Введите название репозитория [omsk-taxi-miniapp]: "
read REPO_NAME
REPO_NAME=${REPO_NAME:-omsk-taxi-miniapp}

GITHUB_URL="https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"

echo ""
print_success "GitHub URL: $GITHUB_URL"

# Шаг 3: Инициализация Git
echo ""
print_step "Шаг 3: Инициализация Git..."

if [ -d .git ]; then
    print_warning "Git репозиторий уже инициализирован"
else
    git init
    print_success "Git репозиторий инициализирован"
fi

# Шаг 4: Проверка наличия удалённого репозитория
print_step "Шаг 4: Настройка удалённого репозитория..."

if git remote | grep -q "^origin$"; then
    print_warning "Remote 'origin' уже существует"
    echo -n "Обновить URL? (y/n): "
    read UPDATE_REMOTE
    if [ "$UPDATE_REMOTE" = "y" ]; then
        git remote set-url origin $GITHUB_URL
        print_success "URL обновлён"
    fi
else
    git remote add origin $GITHUB_URL
    print_success "Remote 'origin' добавлен"
fi

# Шаг 5: Добавление файлов
echo ""
print_step "Шаг 5: Добавление файлов..."

git add .
print_success "Файлы добавлены в staging"

# Шаг 6: Коммит
print_step "Шаг 6: Создание коммита..."

echo -n "Сообщение коммита [Initial commit: Omsk Taxi Mini App]: "
read COMMIT_MESSAGE
COMMIT_MESSAGE=${COMMIT_MESSAGE:-"Initial commit: Omsk Taxi Mini App"}

git commit -m "$COMMIT_MESSAGE"
if [ $? -eq 0 ]; then
    print_success "Коммит создан"
else
    print_warning "Нет изменений для коммита или коммит уже существует"
fi

# Шаг 7: Переименование ветки в main
print_step "Шаг 7: Переименование ветки в main..."

git branch -M main
print_success "Ветка переименована в main"

# Шаг 8: Push на GitHub
echo ""
print_step "Шаг 8: Отправка на GitHub..."

echo ""
print_warning "ВНИМАНИЕ: Убедитесь что репозиторий создан на GitHub!"
print_warning "Создайте репозиторий: https://github.com/new"
echo ""

echo -n "Репозиторий создан? Продолжить push? (y/n): "
read CONTINUE_PUSH

if [ "$CONTINUE_PUSH" != "y" ]; then
    print_warning "Push отменён. Создайте репозиторий и запустите скрипт снова."
    exit 0
fi

git push -u origin main

if [ $? -eq 0 ]; then
    print_success "Код отправлен на GitHub!"
else
    print_error "Ошибка при отправке на GitHub"
    print_warning "Возможно нужно:"
    echo "  1. Создать репозиторий на GitHub"
    echo "  2. Проверить права доступа (SSH ключ или Personal Access Token)"
    exit 1
fi

# Шаг 9: Инструкции для GitHub Pages
echo ""
echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                    ✅ КОД ОТПРАВЛЕН!                           ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

print_step "Следующие шаги:"
echo ""
echo "1. Откройте ваш репозиторий:"
print_success "   https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
echo ""

echo "2. Перейдите в Settings → Pages"
echo ""

echo "3. В секции 'Source' выберите:"
print_success "   GitHub Actions"
echo ""

echo "4. GitHub Actions автоматически задеплоит ваш Mini App!"
echo "   Проверьте вкладку 'Actions' для статуса деплоя"
echo ""

echo "5. После успешного деплоя, ваш Mini App будет доступен:"
print_success "   https://${GITHUB_USERNAME}.github.io/${REPO_NAME}/"
echo ""

echo "6. Зарегистрируйте Mini App в BotFather:"
echo "   - Откройте @BotFather в Telegram"
echo "   - Отправьте /newapp"
echo "   - Укажите URL: https://${GITHUB_USERNAME}.github.io/${REPO_NAME}/"
echo ""

echo "╔════════════════════════════════════════════════════════════════╗"
echo "║                    🎉 ГОТОВО!                                  ║"
echo "╚════════════════════════════════════════════════════════════════╝"
echo ""

print_success "Автодеплой завершён успешно! 🚀"
echo ""

# Открыть браузер
echo -n "Открыть репозиторий в браузере? (y/n): "
read OPEN_BROWSER

if [ "$OPEN_BROWSER" = "y" ]; then
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        open "https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
        # Linux
        xdg-open "https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    else
        print_warning "Не удалось определить команду для открытия браузера"
        echo "Откройте вручную: https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    fi
fi

echo ""
print_success "Спасибо за использование! 🚕💨"
