# 🚀 ДЕПЛОЙ ПРЯМО СЕЙЧАС!

## ⚡ За 3 минуты на GitHub Pages

### Вариант 1: Автоматический скрипт (РЕКОМЕНДУЕТСЯ) 🤖

```bash
cd ~/Documents/prj/omsk-taxi-bot
./auto-deploy.sh
```

Скрипт сделает всё за вас:
1. ✅ Подготовит файлы
2. ✅ Инициализирует Git
3. ✅ Создаст коммит
4. ✅ Отправит на GitHub
5. ✅ Даст инструкции для GitHub Pages

### Вариант 2: Ручной деплой 🛠

#### Шаг 1: Создайте репозиторий на GitHub
1. Откройте: https://github.com/new
2. Repository name: `omsk-taxi-miniapp`
3. Выберите: **Public** ✅
4. Не добавляйте README
5. Нажмите **Create repository**

#### Шаг 2: Выполните команды

```bash
cd ~/Documents/prj/omsk-taxi-bot

# Подготовка
./prepare-deploy.sh

# Git
git init
git add .
git commit -m "Initial commit: Omsk Taxi Mini App"
git branch -M main

# Замените YOUR_USERNAME на ваш GitHub username!
git remote add origin https://github.com/YOUR_USERNAME/omsk-taxi-miniapp.git
git push -u origin main
```

#### Шаг 3: Включите GitHub Pages
1. Откройте ваш репозиторий на GitHub
2. **Settings** → **Pages**
3. **Source**: **GitHub Actions** ✅
4. Готово! Workflow запустится автоматически

#### Шаг 4: Проверьте деплой
1. Перейдите во вкладку **Actions**
2. Дождитесь завершения (1-2 минуты)
3. Статус должен быть: ✅ **Success**

#### Шаг 5: Откройте Mini App
```
https://YOUR_USERNAME.github.io/omsk-taxi-miniapp/
```

### Вариант 3: Через GitHub Desktop 🖥

1. Откройте GitHub Desktop
2. File → Add Local Repository
3. Выберите: `~/Documents/prj/omsk-taxi-bot`
4. Publish repository
5. Name: `omsk-taxi-miniapp`
6. Public ✅
7. Publish!
8. Включите Pages: Settings → Pages → Source: GitHub Actions

---

## 🤖 Регистрация в BotFather

После деплоя зарегистрируйте Mini App:

1. Откройте [@BotFather](https://t.me/BotFather)
2. Отправьте: `/newapp`
3. Выберите вашего бота
4. **Title**: "Карта коэффициентов такси"
5. **Description**: "Интерактивная карта коэффициентов Яндекс Такси в Омске"
6. **Photo**: Загрузите иконку (512x512px)
7. **Web App URL**: 
   ```
   https://YOUR_USERNAME.github.io/omsk-taxi-miniapp/
   ```
8. **Short name**: `omsk_taxi_map`

---

## ✅ Проверьте работу

### В браузере:
```
https://YOUR_USERNAME.github.io/omsk-taxi-miniapp/
```

Должно быть:
- ✅ Карта загружается
- ✅ 5 районов Омска
- ✅ Цветные полигоны
- ✅ Клик по району открывает панель
- ✅ Автообновление каждые 30 сек

### В Telegram:
1. Найдите вашего бота
2. `/start`
3. Нажмите "🗺 Открыть карту"
4. Приложение должно открыться внутри Telegram

---

## 🔄 Обновление

После внесения изменений:

```bash
git add .
git commit -m "Update: описание изменений"
git push
```

GitHub Actions автоматически задеплоит обновление!

---

## 🐛 Проблемы?

### Страница 404
```bash
# Проверьте что файлы в правильном месте
ls -la miniapp/

# Должно быть:
# miniapp/index.html
# miniapp/static/css/style.css
# miniapp/static/js/*.js
```

### Actions не запускаются
1. Settings → Actions → General
2. Workflow permissions: **Read and write permissions** ✅
3. Save

### Нет прав на push
```bash
# Используйте Personal Access Token
# Settings → Developer settings → Personal access tokens
# Создайте token с repo правами
# При push используйте token вместо пароля
```

---

## 📚 Дополнительная информация

- [📖 DEPLOY_GUIDE.md](DEPLOY_GUIDE.md) - Полное руководство
- [🚀 QUICKSTART_MINIAPP.md](QUICKSTART_MINIAPP.md) - Быстрый старт
- [📄 README.md](README.md) - Общая информация

---

## 🎉 Готово!

Ваш Mini App теперь работает на GitHub Pages!

**URL**: `https://YOUR_USERNAME.github.io/omsk-taxi-miniapp/`

Поделитесь с друзьями! 🚕💨

---

**Нужна помощь?** Напишите в Issues или Telegram: @support
