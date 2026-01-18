# 🗺 Telegram Mini App - Карта коэффициентов такси

Интерактивная карта для мониторинга коэффициентов спроса Яндекс Такси в Омске.

## 📋 Содержание

- [Возможности](#возможности)
- [Установка](#установка)
- [Настройка](#настройка)
- [Запуск](#запуск)
- [Деплой](#деплой)
- [API](#api)
- [Разработка](#разработка)

## ✨ Возможности

### 🗺 Интерактивная карта
- Визуализация всех районов Омска
- Цветовая индикация коэффициента спроса
- Динамическое обновление данных
- Плавные анимации и переходы

### 📊 Мониторинг
- Отслеживание коэффициентов в реальном времени
- Уведомления об изменениях
- История изменений
- Статистика по районам

### 🎨 Интерфейс
- Адаптивный дизайн
- Поддержка темной темы Telegram
- Оптимизация для мобильных устройств
- Нативные элементы управления

### 🔔 Уведомления
- Алерты при росте коэффициента
- Настраиваемые пороги
- Мониторинг выбранного района

## 🚀 Установка

### Требования
- Python 3.8+
- pip
- Telegram Bot Token

### Шаг 1: Клонирование

```bash
git clone https://github.com/your-repo/omsk-taxi-bot.git
cd omsk-taxi-bot
```

### Шаг 2: Установка зависимостей

```bash
pip install -r requirements_miniapp.txt
```

### Шаг 3: Создание .env файла

```bash
cp .env.example .env
```

Отредактируйте `.env` и добавьте ваши данные:

```env
TELEGRAM_BOT_TOKEN=your_bot_token_here
MINIAPP_URL=http://localhost:8080
PORT=8080
```

## ⚙️ Настройка

### Получение Bot Token

1. Откройте [@BotFather](https://t.me/BotFather) в Telegram
2. Создайте нового бота командой `/newbot`
3. Получите токен
4. Добавьте токен в `.env` файл

### Настройка Mini App URL

Для разработки используйте локальный адрес:
```
MINIAPP_URL=http://localhost:8080
```

Для продакшена укажите публичный URL:
```
MINIAPP_URL=https://your-domain.com
```

### Регистрация Mini App в BotFather

1. Откройте [@BotFather](https://t.me/BotFather)
2. Выберите вашего бота
3. Команда `/newapp`
4. Укажите URL вашего Mini App
5. Загрузите иконку и картинки

## 🎯 Запуск

### Локальный запуск

```bash
./RUN_MINIAPP.sh
```

Или запускайте компоненты отдельно:

#### Запуск Flask сервера
```bash
python3 miniapp_server.py
```

#### Запуск Telegram бота
```bash
python3 bot_with_miniapp.py
```

### Проверка работы

1. Откройте браузер: http://localhost:8080
2. Откройте бота в Telegram
3. Нажмите кнопку "Открыть карту"

## 🌐 Деплой

### Вариант 1: Heroku

```bash
# Установите Heroku CLI
heroku login

# Создайте приложение
heroku create your-app-name

# Добавьте переменные окружения
heroku config:set TELEGRAM_BOT_TOKEN=your_token
heroku config:set MINIAPP_URL=https://your-app-name.herokuapp.com

# Деплой
git push heroku main
```

### Вариант 2: VPS (Ubuntu)

```bash
# Обновите систему
sudo apt update && sudo apt upgrade -y

# Установите Python и зависимости
sudo apt install python3-pip python3-venv nginx -y

# Клонируйте репозиторий
cd /var/www
sudo git clone https://github.com/your-repo/omsk-taxi-bot.git
cd omsk-taxi-bot

# Создайте виртуальное окружение
python3 -m venv venv
source venv/bin/activate

# Установите зависимости
pip install -r requirements_miniapp.txt

# Настройте .env
sudo nano .env

# Настройте systemd сервис
sudo cp miniapp.service /etc/systemd/system/
sudo systemctl enable miniapp
sudo systemctl start miniapp

# Настройте Nginx
sudo cp nginx.conf /etc/nginx/sites-available/miniapp
sudo ln -s /etc/nginx/sites-available/miniapp /etc/nginx/sites-enabled/
sudo systemctl restart nginx
```

### Вариант 3: Docker

```bash
# Сборка
docker build -t omsk-taxi-miniapp .

# Запуск
docker run -d \
  -p 8080:8080 \
  -e TELEGRAM_BOT_TOKEN=your_token \
  -e MINIAPP_URL=https://your-domain.com \
  omsk-taxi-miniapp
```

## 📡 API

### Получить коэффициенты всех районов

```http
GET /api/coefficients
```

**Ответ:**
```json
{
  "success": true,
  "data": {
    "Центральный": {
      "coefficient": 1.2,
      "timestamp": "2024-01-18T12:00:00",
      "status": "Низкий спрос"
    },
    ...
  }
}
```

### Получить данные по району

```http
GET /api/district/<district_name>
```

**Ответ:**
```json
{
  "success": true,
  "data": {
    "name": "Центральный",
    "coefficient": 1.2,
    "status": "Низкий спрос",
    "coordinates": {
      "lat": 54.9885,
      "lon": 73.3242
    }
  }
}
```

### Начать мониторинг

```http
POST /api/monitor
```

**Тело запроса:**
```json
{
  "user_id": 123456789,
  "district": "Центральный",
  "chat_id": 123456789
}
```

## 🛠 Разработка

### Структура проекта

```
omsk-taxi-bot/
├── miniapp/                    # Frontend
│   ├── index.html             # Главная страница
│   └── static/
│       ├── css/
│       │   └── style.css      # Стили
│       └── js/
│           ├── config.js      # Конфигурация
│           ├── map.js         # Логика карты
│           └── app.js         # Основное приложение
├── miniapp_server.py          # Flask API сервер
├── bot_with_miniapp.py        # Telegram бот
├── requirements_miniapp.txt   # Зависимости
├── RUN_MINIAPP.sh            # Скрипт запуска
└── MINIAPP_README.md         # Документация
```

### Технологии

**Frontend:**
- HTML5, CSS3, JavaScript (ES6+)
- Leaflet.js - карты
- Telegram Web App SDK

**Backend:**
- Python 3.8+
- Flask - веб-сервер
- python-telegram-bot - Telegram API

### Цветовая схема

Коэффициент | Цвет | Статус
--- | --- | ---
1.0 - 1.2 | 🟢 Зеленый | Низкий спрос
1.2 - 1.5 | 🟡 Желто-зеленый | Нормальный спрос
1.5 - 1.8 | 🟡 Желтый | Повышенный спрос
1.8 - 2.0 | 🟠 Оранжевый | Высокий спрос
2.0+ | 🔴 Красный | Очень высокий спрос

### Кастомизация

#### Изменить районы

Отредактируйте `miniapp/static/js/config.js`:

```javascript
const OMSK_DISTRICTS = {
    "Новый район": {
        name: "Новый район",
        center: [55.0000, 73.0000],
        coordinates: [
            [55.0100, 73.0100],
            [55.0100, 73.0200],
            [55.0000, 73.0200],
            [55.0000, 73.0100]
        ]
    }
};
```

#### Изменить цвета

Отредактируйте `miniapp/static/js/config.js`:

```javascript
const COLOR_SCHEME = {
    ranges: [
        { min: 0, max: 1.2, color: '#your-color', label: 'Ваш статус' },
        // ...
    ]
};
```

#### Изменить интервал обновления

В `miniapp/static/js/config.js`:

```javascript
const API_CONFIG = {
    updateInterval: 30000 // миллисекунды
};
```

## 🐛 Отладка

### Проверка API

```bash
# Проверка здоровья
curl http://localhost:8080/api/health

# Получение коэффициентов
curl http://localhost:8080/api/coefficients
```

### Логи

```bash
# Flask сервер
tail -f miniapp_server.log

# Telegram бот
tail -f bot.log
```

### Проблемы и решения

**Проблема:** Карта не загружается
- Проверьте CORS настройки
- Убедитесь что Flask сервер запущен
- Проверьте URL в настройках бота

**Проблема:** Не работают уведомления
- Проверьте токен бота
- Убедитесь что бот запущен
- Проверьте права бота

**Проблема:** Неправильные коэффициенты
- Проверьте парсер `advanced_parser_v3.py`
- Убедитесь что координаты районов корректны

## 📝 TODO

- [ ] Добавить базу данных для истории
- [ ] Реализовать аналитику
- [ ] Добавить графики изменений
- [ ] Поддержка других городов
- [ ] Экспорт данных в CSV
- [ ] Push-уведомления
- [ ] Темная тема

## 🤝 Поддержка

Если у вас возникли вопросы:
- Создайте Issue на GitHub
- Напишите в Telegram: @support
- Email: support@example.com

## 📄 Лицензия

MIT License - см. LICENSE файл

## 👨‍💻 Автор

Разработано с ❤️ для водителей такси Омска
