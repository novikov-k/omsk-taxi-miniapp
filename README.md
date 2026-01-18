# 🚕 Омск Такси Mini App

Telegram Mini App для мониторинга коэффициентов спроса Яндекс Такси в Омске в реальном времени.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.8+-green)

[🚀 Открыть Mini App](https://novikov-k.github.io/omsk-taxi-miniapp/) • [📖 Документация](DEPLOY_GUIDE.md)

---

## ✨ Возможности

- 🗺 **Интерактивная карта** Омска с 5 районами
- 🎨 **Цветовая индикация** коэффициентов (🟢 → 🔴)
- 🔄 **Автообновление** каждые 30 секунд
- 📊 **Информация о районах** при клике
- 📱 **Адаптивный дизайн** для мобильных
- 🤖 **Telegram бот** с уведомлениями

---

## 🚀 Быстрый старт

### 1. Запуск Telegram бота

```bash
# Клонируйте репозиторий
git clone https://github.com/novikov-k/omsk-taxi-miniapp.git
cd omsk-taxi-miniapp

# Настройте .env
cp .env.example .env
nano .env  # Добавьте TELEGRAM_BOT_TOKEN

# Запустите бота
./RUN_BOT.sh
```

### 2. Mini App уже развёрнут!

Mini App доступен по адресу: https://novikov-k.github.io/omsk-taxi-miniapp/

Просто откройте бота в Telegram и нажмите "🗺 Открыть карту"!

---

## 📦 Структура проекта

```
omsk-taxi-miniapp/
├── miniapp/              # Frontend (GitHub Pages)
│   ├── index.html
│   └── static/
│       ├── css/
│       └── js/
├── bot_miniapp.py        # Telegram бот
├── RUN_BOT.sh           # Скрипт запуска бота
├── .env.example         # Пример конфигурации
└── README.md            # Этот файл
```

---

## 🗺 Районы Омска

| Район | Центр | Описание |
|-------|-------|----------|
| Центральный | 54.9885, 73.3242 | Исторический центр |
| Советский | 54.9500, 73.3800 | Жилой район |
| Кировский | 54.9200, 73.4300 | Промышленный |
| Ленинский | 55.0300, 73.3500 | Северный |
| Октябрьский | 54.9700, 73.4800 | Восточный |

---

## 🎨 Цветовая схема

| Коэффициент | Цвет | Статус |
|-------------|------|--------|
| 1.0 - 1.2 | 🟢 Зеленый | Низкий спрос |
| 1.2 - 1.5 | 🟡 Желтый | Нормальный |
| 1.5 - 1.8 | 🟡 Оранжевый | Повышенный |
| 1.8 - 2.0 | 🟠 Красный | Высокий |
| 2.0+ | 🔴 Темно-красный | Очень высокий |

---

## 🤖 Команды бота

- `/start` - Начать работу
- `/map` - Открыть карту
- `/districts` - Список районов
- `/help` - Справка

---

## 🛠 Технологии

**Frontend:**
- HTML5, CSS3, JavaScript
- Leaflet.js - карты
- Telegram WebApp SDK
- OpenStreetMap

**Backend:**
- Python 3.8+
- python-telegram-bot
- GitHub Pages (hosting)

---

## 📝 Настройка

### Получение Bot Token

1. Откройте [@BotFather](https://t.me/BotFather)
2. Создайте бота: `/newbot`
3. Скопируйте токен
4. Добавьте в `.env`:
   ```
   TELEGRAM_BOT_TOKEN=ваш_токен
   ```

### Регистрация Mini App

1. Откройте [@BotFather](https://t.me/BotFather)
2. Выберите вашего бота
3. `/newapp`
4. URL: `https://novikov-k.github.io/omsk-taxi-miniapp/`

---

## 🔄 Обновление

Mini App обновляется автоматически при каждом push в `main` ветку через GitHub Actions.

---

## 📄 Лицензия

MIT License

---

## 👨‍💻 Автор

Разработано для водителей такси Омска с ❤️

**Контакты:**
- Telegram: @novikov_k
- GitHub: [@novikov-k](https://github.com/novikov-k)

---

## 🙏 Благодарности

- [Leaflet.js](https://leafletjs.com/) - библиотека карт
- [Telegram](https://telegram.org/) - платформа
- [OpenStreetMap](https://www.openstreetmap.org/) - карты

---

**⭐ Если проект был полезен, поставьте звёздочку!**
