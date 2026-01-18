# 🚀 Руководство по деплою Mini App на GitHub Pages

## 📋 Содержание

- [Быстрый старт](#быстрый-старт)
- [Подробная инструкция](#подробная-инструкция)
- [Настройка Custom Domain](#настройка-custom-domain)
- [Обновление приложения](#обновление-приложения)
- [Troubleshooting](#troubleshooting)

---

## 🚀 Быстрый старт

### За 5 минут на GitHub Pages!

```bash
# 1. Подготовка файлов
cd ~/Documents/prj/omsk-taxi-bot
./prepare-deploy.sh

# 2. Инициализация Git
git init
git add .
git commit -m "Initial commit: Omsk Taxi Mini App"

# 3. Создайте репозиторий на GitHub
# Перейдите на https://github.com/new
# Назовите его: omsk-taxi-miniapp

# 4. Отправка на GitHub
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/omsk-taxi-miniapp.git
git push -u origin main

# 5. Включите GitHub Pages
# Settings → Pages → Source: GitHub Actions
```

**Готово!** Ваш Mini App будет доступен по адресу:
`https://YOUR_USERNAME.github.io/omsk-taxi-miniapp/`

---

## 📖 Подробная инструкция

### Шаг 1: Подготовка проекта

```bash
cd ~/Documents/prj/omsk-taxi-bot

# Запустите скрипт подготовки
./prepare-deploy.sh
```

Скрипт автоматически:
- ✅ Копирует production версии файлов
- ✅ Создаёт `.nojekyll` для GitHub Pages
- ✅ Настраивает конфигурацию

### Шаг 2: Создание репозитория на GitHub

1. Откройте https://github.com/new
2. Заполните форму:
   - **Repository name**: `omsk-taxi-miniapp`
   - **Description**: "Interactive map for Yandex Taxi coefficients in Omsk"
   - **Public** ✅ (обязательно для бесплатного GitHub Pages)
   - **Add a README**: ❌ (у нас уже есть)
3. Нажмите **Create repository**

### Шаг 3: Инициализация Git и отправка

```bash
# Инициализация
git init

# Добавление всех файлов
git add .

# Первый коммит
git commit -m "Initial commit: Omsk Taxi Mini App

- Frontend with Leaflet.js map
- 5 districts of Omsk
- Color-coded coefficients
- Auto-update every 30 seconds
- Responsive design
- Telegram WebApp integration"

# Переименование ветки в main
git branch -M main

# Подключение удалённого репозитория
git remote add origin https://github.com/YOUR_USERNAME/omsk-taxi-miniapp.git

# Отправка на GitHub
git push -u origin main
```

**Замените** `YOUR_USERNAME` на ваше имя пользователя GitHub!

### Шаг 4: Настройка GitHub Pages

#### Вариант A: Через GitHub Actions (рекомендуется) ✨

1. Откройте ваш репозиторий на GitHub
2. Перейдите в **Settings** → **Pages**
3. В секции **Source** выберите: **GitHub Actions**
4. Workflow уже настроен в `.github/workflows/deploy-miniapp.yml`
5. GitHub Actions автоматически задеплоит ваше приложение!

#### Вариант B: Через Branch

1. **Settings** → **Pages**
2. **Source**: Deploy from a branch
3. **Branch**: `main` → `/miniapp` (или `/root`)
4. **Save**

### Шаг 5: Проверка деплоя

1. Перейдите во вкладку **Actions**
2. Дождитесь завершения workflow (обычно 1-2 минуты)
3. Статус должен быть: ✅ **Success**

### Шаг 6: Открытие Mini App

Ваш Mini App доступен по адресу:

```
https://YOUR_USERNAME.github.io/omsk-taxi-miniapp/
```

**Проверьте:**
- ✅ Карта загружается
- ✅ Районы отображаются
- ✅ Цвета соответствуют коэффициентам
- ✅ Клики по районам работают
- ✅ Автообновление каждые 30 секунд

---

## 🌐 Настройка Custom Domain

### Использование собственного домена

1. **Купите домен** (например, на Namecheap, GoDaddy)

2. **Настройте DNS записи:**
   ```
   Type: CNAME
   Name: www (или @)
   Value: YOUR_USERNAME.github.io
   ```

3. **Добавьте CNAME в репозиторий:**
   ```bash
   echo "your-domain.com" > miniapp/CNAME
   git add miniapp/CNAME
   git commit -m "Add custom domain"
   git push
   ```

4. **Настройте в GitHub:**
   - **Settings** → **Pages**
   - **Custom domain**: `your-domain.com`
   - **Enforce HTTPS**: ✅

### Поддомен

Для поддомена (например, `taxi.your-domain.com`):

```bash
# DNS
Type: CNAME
Name: taxi
Value: YOUR_USERNAME.github.io

# CNAME файл
echo "taxi.your-domain.com" > miniapp/CNAME
```

---

## 🔄 Обновление приложения

### Внесение изменений

```bash
# 1. Внесите изменения в файлы
nano miniapp/static/js/config.production.js

# 2. Подготовка
./prepare-deploy.sh

# 3. Коммит и пуш
git add .
git commit -m "Update: описание изменений"
git push

# 4. GitHub Actions автоматически задеплоит обновление!
```

### Откат к предыдущей версии

```bash
# Посмотреть историю
git log --oneline

# Откат на конкретный коммит
git revert <commit-hash>
git push

# Или force push (осторожно!)
git reset --hard <commit-hash>
git push --force
```

---

## 🔧 Настройка Telegram бота

### Регистрация Mini App в BotFather

1. Откройте [@BotFather](https://t.me/BotFather)
2. Отправьте `/newapp`
3. Выберите вашего бота
4. **Title**: "Карта коэффициентов такси"
5. **Description**: "Интерактивная карта коэффициентов Яндекс Такси в Омске"
6. **Photo**: Загрузите иконку (512x512 px)
7. **Demo GIF/Video**: Опционально
8. **Web App URL**: 
   ```
   https://YOUR_USERNAME.github.io/omsk-taxi-miniapp/
   ```
9. **Short name**: `omsk_taxi_map`

### Обновление URL в боте

Отредактируйте `bot_with_miniapp.py`:

```python
# Замените
MINIAPP_URL = os.getenv('MINIAPP_URL', 'https://your-domain.com')

# На
MINIAPP_URL = 'https://YOUR_USERNAME.github.io/omsk-taxi-miniapp/'
```

### Деплой бота

Backend (бот) можно задеплоить на:
- **Heroku** (бесплатный tier)
- **Railway** (бесплатный tier)
- **Vercel** (для Flask нужны workarounds)
- **VPS** (DigitalOcean, Linode)

---

## 🐛 Troubleshooting

### Проблема: Страница 404

**Причина**: Неправильный путь к файлам

**Решение:**
```bash
# Проверьте структуру
ls -la miniapp/

# Должно быть:
# miniapp/
#   index.html
#   static/
#     css/
#     js/

# Если структура неверная, скопируйте файлы правильно
./prepare-deploy.sh
git add .
git commit -m "Fix: file structure"
git push
```

### Проблема: Карта не загружается

**Причина**: Проблемы с Leaflet CDN

**Решение:**
1. Проверьте консоль браузера (F12)
2. Убедитесь что CDN доступен
3. Проверьте integrity hash в index.html

### Проблема: Нет автообновления

**Причина**: Mock данные не генерируются

**Решение:**
```javascript
// В app.production.js проверьте:
const API_CONFIG = {
    useMockData: true // Должно быть true
};
```

### Проблема: GitHub Actions провалился

**Причина**: Неправильные права доступа

**Решение:**
1. **Settings** → **Actions** → **General**
2. **Workflow permissions**: Read and write permissions ✅
3. **Save**
4. Повторите деплой:
   ```bash
   git commit --allow-empty -m "Trigger deploy"
   git push
   ```

### Проблема: Кириллица отображается неправильно

**Причина**: Неправильная кодировка

**Решение:**
Убедитесь что в `index.html`:
```html
<meta charset="UTF-8">
```

И файлы сохранены в UTF-8:
```bash
file -I miniapp/index.html
# Должно быть: charset=utf-8
```

### Проблема: Стили не применяются

**Причина**: Неправильные пути к CSS/JS

**Решение:**
Проверьте пути в `index.html`:
```html
<!-- Правильно: -->
<link rel="stylesheet" href="static/css/style.css">
<script src="static/js/config.js"></script>

<!-- Неправильно: -->
<link rel="stylesheet" href="/static/css/style.css">
```

---

## 📊 Мониторинг

### GitHub Actions статус

Добавьте badge в README:
```markdown
![Deploy](https://github.com/YOUR_USERNAME/omsk-taxi-miniapp/workflows/Deploy%20Mini%20App%20to%20GitHub%20Pages/badge.svg)
```

### Аналитика

Добавьте Google Analytics:
```html
<!-- В index.html перед </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

---

## 🎯 Чек-лист перед деплоем

- [ ] Запущен `./prepare-deploy.sh`
- [ ] Файлы добавлены в Git
- [ ] Репозиторий создан на GitHub
- [ ] Код отправлен на GitHub
- [ ] GitHub Pages включён (Actions)
- [ ] Workflow выполнен успешно
- [ ] URL работает
- [ ] Карта загружается
- [ ] Районы кликабельны
- [ ] Автообновление работает
- [ ] Mini App зарегистрирован в BotFather
- [ ] URL обновлён в боте

---

## 📚 Дополнительные ресурсы

- [GitHub Pages документация](https://docs.github.com/en/pages)
- [GitHub Actions документация](https://docs.github.com/en/actions)
- [Leaflet.js документация](https://leafletjs.com/)
- [Telegram WebApp API](https://core.telegram.org/bots/webapps)

---

## 🤝 Поддержка

Если возникли проблемы:
1. Проверьте логи GitHub Actions
2. Откройте консоль браузера (F12)
3. Создайте Issue на GitHub
4. Напишите в Telegram: @support

---

## 🎉 Готово!

Ваш Mini App теперь работает на GitHub Pages! 

**URL**: `https://YOUR_USERNAME.github.io/omsk-taxi-miniapp/`

Поделитесь ссылкой с друзьями! 🚕💨

---

**Сделано с ❤️ для водителей такси Омска**
