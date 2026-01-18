# 🗺 Telegram Mini App - Карта коэффициентов Яндекс Такси Омск

> Интерактивная карта для мониторинга коэффициентов спроса в реальном времени

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Python](https://img.shields.io/badge/python-3.8+-green)
![License](https://img.shields.io/badge/license-MIT-orange)

---

## 📋 Оглавление

- [Описание](#-описание)
- [Возможности](#-возможности)
- [Демонстрация](#-демонстрация)
- [Быстрый старт](#-быстрый-старт)
- [Установка](#-установка)
- [Использование](#-использование)
- [API](#-api)
- [Деплой](#-деплой)
- [Разработка](#-разработка)
- [FAQ](#-faq)
- [Лицензия](#-лицензия)

---

## 📖 Описание

**Telegram Mini App** для мониторинга коэффициентов спроса Яндекс Такси в Омске. Приложение предоставляет интерактивную карту с визуализацией коэффициентов в реальном времени, систему уведомлений и возможность мониторинга выбранных районов.

### Зачем это нужно?

- 🚕 **Водителям такси**: выбрать район с высоким спросом
- 📊 **Аналитикам**: отслеживать изменения коэффициентов
- 💰 **Оптимизаторам**: максимизировать доход

---

## ✨ Возможности

### 🗺 Интерактивная карта
- ✅ Визуализация 5 районов Омска
- ✅ Цветовая индикация от зелёного (низкий спрос) до красного (высокий)
- ✅ Динамическая интенсивность заливки
- ✅ Эффект пульсации для высокого спроса (коэф >= 1.8)
- ✅ Плавные анимации и переходы

### 📊 Мониторинг
- ✅ Автообновление данных каждые 30 секунд
- ✅ Информационная панель при клике на район
- ✅ Мониторинг выбранного района
- ✅ Уведомления об изменениях коэффициентов

### 🎨 Интерфейс
- ✅ Адаптивный дизайн для мобильных устройств
- ✅ Поддержка тем Telegram (светлая/тёмная)
- ✅ Легенда с расшифровкой цветов
- ✅ Нативные элементы управления

### 🔧 Техническое
- ✅ Flask API backend
- ✅ CORS поддержка
- ✅ Docker контейнеризация
- ✅ Простой деплой

---

## 🎬 Демонстрация

### Главный экран

```
┌─────────────────────────────┐
│  🚕 Карта коэффициентов  🔄 │
├─────────────────────────────┤
│        🟢                    │
│    Центральный              │
│       1.2                   │
│                             │
│  🟡          🟢             │
│ Совет.     Ленин.          │
│  1.5        1.1            │
│                             │
│        🟡                   │
│    Кировский               │
│       1.4                  │
│                             │
│        🔴                   │
│    Октябрьский             │
│       2.0                  │
└─────────────────────────────┘
```

### Цветовая схема

| Коэффициент | Цвет | Статус |
|-------------|------|--------|
| 1.0 - 1.2 | 🟢 Зелёный | Низкий спрос |
| 1.2 - 1.5 | 🟡 Желто-зелёный | Нормальный |
| 1.5 - 1.8 | 🟡 Жёлтый | Повышенный |
| 1.8 - 2.0 | 🟠 Оранжевый | Высокий |
| 2.0+ | 🔴 Красный | Очень высокий |

---

## 🚀 Быстрый старт

### Требования

- Python 3.8+
- pip
- Telegram Bot Token

### За 5 минут!

```bash
# 1. Клонируйте репозиторий
cd ~/Documents/prj/omsk-taxi-bot

# 2. Установите зависимости
pip install -r requirements_miniapp.txt

# 3. Настройте .env
cp .env.example .env
nano .env  # Добавьте TELEGRAM_BOT_TOKEN

# 4. Запустите
./RUN_MINIAPP.sh

# 5. Откройте
# Браузер: http://localhost:8080
# Telegram: /start → "🗺 Открыть карту"
```

---

## 📦 Установка

### Шаг 1: Получение Bot Token

1. Откройте [@BotFather](https://t.me/BotFather)
2. Создайте бота: `/newbot`
3. Получите токен
4. Сохраните токен

### Шаг 2: Установка зависимостей

```bash
pip install -r requirements_miniapp.txt
```

Зависимости:
- Flask 3.0.0 - веб-сервер
- flask-cors 4.0.0 - CORS
- python-telegram-bot 21.0 - Telegram API
- python-dotenv 1.0.0 - переменные окружения

### Шаг 3: Конфигурация

Создайте `.env` файл:

```env
TELEGRAM_BOT_TOKEN=ваш_токен_здесь
MINIAPP_URL=http://localhost:8080
PORT=8080
```

### Шаг 4: Регистрация Mini App

1. Откройте [@BotFather](https://t.me/BotFather)
2. Выберите вашего бота
3. `/newapp` - создать Mini App
4. Укажите URL: `https://your-domain.com`
5. Загрузите иконку

---

## 💻 Использование

### Локальный запуск

```bash
# Простой способ
./RUN_MINIAPP.sh

# Или запускайте компоненты отдельно
python3 miniapp_server.py  # Flask сервер
python3 bot_with_miniapp.py  # Telegram бот
```

### Проверка работы

**1. Проверка API:**
```bash
curl http://localhost:8080/api/health
curl http://localhost:8080/api/coefficients
```

**2. Проверка в браузере:**
- Откройте: http://localhost:8080
- Должна отобразиться карта с районами

**3. Проверка в Telegram:**
- Найдите вашего бота
- Отправьте `/start`
- Нажмите "🗺 Открыть карту"

### Команды бота

- `/start` - Начать работу
- `/map` - Открыть карту
- `/districts` - Показать коэффициенты
- `/monitor` - Настроить мониторинг
- `/settings` - Настройки
- `/help` - Справка

---

## 📡 API

### Endpoints

#### GET /api/coefficients
Получить коэффициенты всех районов

**Пример запроса:**
```bash
curl http://localhost:8080/api/coefficients
```

**Пример ответа:**
```json
{
  "success": true,
  "data": {
    "Центральный": {
      "coefficient": 1.2,
      "timestamp": "2024-01-18T12:34:56",
      "status": "Низкий спрос",
      "source": "intelligent"
    }
  },
  "timestamp": "2024-01-18T12:34:56"
}
```

#### GET /api/district/<name>
Получить данные конкретного района

**Пример:**
```bash
curl http://localhost:8080/api/district/Центральный
```

#### POST /api/monitor
Начать мониторинг района

**Тело запроса:**
```json
{
  "user_id": 123456789,
  "district": "Центральный",
  "chat_id": 123456789
}
```

#### GET /api/health
Проверка здоровья сервиса

---

## 🌐 Деплой

### Вариант 1: Heroku

```bash
heroku login
heroku create your-app-name
heroku config:set TELEGRAM_BOT_TOKEN=your_token
heroku config:set MINIAPP_URL=https://your-app-name.herokuapp.com
git push heroku main
```

### Вариант 2: VPS (Ubuntu)

```bash
# Обновление системы
sudo apt update && sudo apt upgrade -y

# Установка зависимостей
sudo apt install python3-pip python3-venv nginx -y

# Клонирование
cd /var/www
sudo git clone https://github.com/your-repo/omsk-taxi-bot.git
cd omsk-taxi-bot

# Виртуальное окружение
python3 -m venv venv
source venv/bin/activate
pip install -r requirements_miniapp.txt

# Настройка .env
sudo nano .env

# Systemd сервис
sudo cp miniapp.service /etc/systemd/system/
sudo systemctl enable miniapp
sudo systemctl start miniapp

# Nginx
sudo cp nginx.conf /etc/nginx/sites-available/miniapp
sudo ln -s /etc/nginx/sites-available/miniapp /etc/nginx/sites-enabled/
sudo systemctl restart nginx
```

### Вариант 3: Docker

```bash
# Сборка
docker build -f Dockerfile.miniapp -t omsk-taxi-miniapp .

# Запуск через Docker Compose
docker-compose -f docker-compose.miniapp.yml up -d

# Логи
docker-compose -f docker-compose.miniapp.yml logs -f

# Остановка
docker-compose -f docker-compose.miniapp.yml down
```

---

## 🛠 Разработка

### Структура проекта

```
omsk-taxi-bot/
├── miniapp/                      # Frontend
│   ├── index.html               # Главная страница
│   └── static/
│       ├── css/
│       │   └── style.css        # Стили
│       └── js/
│           ├── config.js        # Конфигурация
│           ├── map.js           # Логика карты
│           └── app.js           # Приложение
├── miniapp_server.py            # Flask сервер
├── bot_with_miniapp.py          # Telegram бот
└── requirements_miniapp.txt     # Зависимости
```

### Технологии

**Frontend:**
- HTML5, CSS3, JavaScript ES6+
- Leaflet.js - карты
- Telegram Web App SDK
- OpenStreetMap

**Backend:**
- Python 3.8+
- Flask - веб-фреймворк
- python-telegram-bot

### Кастомизация

**Добавить район:**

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

**Изменить цвета:**

В `miniapp/static/js/config.js`:
```javascript
const COLOR_SCHEME = {
    ranges: [
        { min: 0, max: 1.2, color: '#your-color', label: 'Статус' }
    ]
};
```

**Изменить интервал:**

```javascript
const API_CONFIG = {
    updateInterval: 60000  // 60 секунд
};
```

---

## ❓ FAQ

**Q: Карта не открывается в Telegram**
> Проверьте, что MINIAPP_URL правильно указан в .env и зарегистрирован в BotFather

**Q: Не работают уведомления**
> Убедитесь, что бот запущен и токен корректен

**Q: Неправильные коэффициенты**
> Проверьте наличие `advanced_parser_v3.py` или настройте mock данные

**Q: Ошибка CORS**
> Flask-CORS должен быть установлен. Проверьте `requirements_miniapp.txt`

**Q: Как добавить свой город?**
> Измените OMSK_DISTRICTS в config.js, добавьте координаты районов

---

## 📚 Документация

- [QUICKSTART_MINIAPP.md](QUICKSTART_MINIAPP.md) - Быстрый старт
- [MINIAPP_SHOWCASE.md](MINIAPP_SHOWCASE.md) - Демонстрация
- [MINIAPP_SUMMARY.txt](MINIAPP_SUMMARY.txt) - Краткая справка

---

## 🤝 Вклад

Приветствуются любые contributions! 

1. Fork репозитория
2. Создайте feature branch
3. Commit изменения
4. Push в branch
5. Создайте Pull Request

---

## 📄 Лицензия

MIT License - см. [LICENSE](LICENSE)

---

## 👨‍💻 Автор

Разработано с ❤️ для водителей такси Омска

**Контакты:**
- 💬 Telegram: @support
- 📧 Email: support@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/your-repo/issues)

---

## 🙏 Благодарности

- Leaflet.js за отличную библиотеку карт
- Telegram за Web App API
- OpenStreetMap за карты

---

**⭐ Если проект был полезен, поставьте звёздочку на GitHub!**
