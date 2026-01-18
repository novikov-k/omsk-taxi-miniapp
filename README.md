# 🗺 Omsk Taxi Mini App

> Интерактивная карта коэффициентов спроса Яндекс Такси в Омске

[![Deploy](https://img.shields.io/badge/deploy-GitHub%20Pages-success)](https://pages.github.com/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Telegram](https://img.shields.io/badge/Telegram-Bot-blue?logo=telegram)](https://t.me/your_bot)

[🚀 Демо](https://your-username.github.io/omsk-taxi-miniapp/) • [📖 Документация](DEPLOY_GUIDE.md) • [🐛 Issues](../../issues)

---

## 📱 Скриншоты

### Главный экран
![Main Screen](https://via.placeholder.com/800x400/22c55e/ffffff?text=Interactive+Map+with+Districts)

### Информация о районе
![District Info](https://via.placeholder.com/800x400/3b82f6/ffffff?text=District+Information+Panel)

---

## ✨ Возможности

- 🗺 **Интерактивная карта** с Leaflet.js
- 🎨 **Цветовая индикация** коэффициентов (🟢 → 🔴)
- 🔄 **Автообновление** каждые 30 секунд
- 📊 **Информационная панель** для каждого района
- 📍 **Мониторинг** выбранного района
- 🔔 **Уведомления** через Telegram бот
- 📱 **Адаптивный дизайн** для мобильных
- 🌓 **Поддержка тем** Telegram
- ✨ **Анимации** и плавные переходы
- 🐳 **Docker ready**

---

## 🚀 Быстрый старт

### Локальная разработка

```bash
# Клонирование
git clone https://github.com/YOUR_USERNAME/omsk-taxi-miniapp.git
cd omsk-taxi-miniapp

# Установка зависимостей
pip install -r requirements_miniapp.txt

# Настройка
cp .env.example .env
# Отредактируйте .env и добавьте TELEGRAM_BOT_TOKEN

# Запуск
./RUN_MINIAPP.sh

# Открыть
open http://localhost:8080
```

### Деплой на GitHub Pages

```bash
# Подготовка
./prepare-deploy.sh

# Git
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/omsk-taxi-miniapp.git
git push -u origin main

# Включите GitHub Pages в Settings → Pages → Source: GitHub Actions
```

**Подробнее**: [📖 DEPLOY_GUIDE.md](DEPLOY_GUIDE.md)

---

## 🗺 Районы Омска

| Район | Координаты | Описание |
|-------|------------|----------|
| Центральный | 54.9885, 73.3242 | Исторический центр |
| Советский | 54.9500, 73.3800 | Жилой район |
| Кировский | 54.9200, 73.4300 | Промышленный район |
| Ленинский | 55.0300, 73.3500 | Северный район |
| Октябрьский | 54.9700, 73.4800 | Восточный район |

---

## 🎨 Цветовая схема

| Коэффициент | Цвет | Статус |
|-------------|------|--------|
| 1.0 - 1.2 | 🟢 `#22c55e` | Низкий спрос |
| 1.2 - 1.5 | 🟡 `#84cc16` | Нормальный |
| 1.5 - 1.8 | 🟡 `#eab308` | Повышенный |
| 1.8 - 2.0 | 🟠 `#f97316` | Высокий |
| 2.0+ | 🔴 `#ef4444` | Очень высокий |

---

## 🏗 Архитектура

```
┌─────────────────────────────────────┐
│         Telegram Client             │
└──────────────┬──────────────────────┘
               │ Opens Mini App
               ▼
┌─────────────────────────────────────┐
│     Mini App (GitHub Pages)         │
│  ┌───────────────────────────────┐ │
│  │  index.html + Leaflet.js      │ │
│  │  config.js + map.js + app.js  │ │
│  └───────────────────────────────┘ │
└──────────────┬──────────────────────┘
               │ API Requests (optional)
               ▼
┌─────────────────────────────────────┐
│   Backend API (Heroku/Railway)      │
│  ┌───────────────────────────────┐ │
│  │  Flask Server                 │ │
│  │  Advanced Parser v3           │ │
│  └───────────────────────────────┘ │
└─────────────────────────────────────┘
```

---

## 📚 Документация

- [📖 DEPLOY_GUIDE.md](DEPLOY_GUIDE.md) - Полное руководство по деплою
- [🚀 QUICKSTART_MINIAPP.md](QUICKSTART_MINIAPP.md) - Быстрый старт
- [🎨 MINIAPP_SHOWCASE.md](MINIAPP_SHOWCASE.md) - Демонстрация
- [📋 MINIAPP_SUMMARY.txt](MINIAPP_SUMMARY.txt) - Краткая справка
- [📄 FILES_LIST.txt](FILES_LIST.txt) - Список файлов

---

## 🛠 Технологии

**Frontend:**
- HTML5, CSS3, JavaScript ES6+
- [Leaflet.js](https://leafletjs.com/) - карты
- [Telegram WebApp SDK](https://core.telegram.org/bots/webapps)
- [OpenStreetMap](https://www.openstreetmap.org/) - тайлы

**Backend:**
- Python 3.8+
- Flask - веб-фреймворк
- python-telegram-bot

**DevOps:**
- GitHub Actions - CI/CD
- GitHub Pages - хостинг
- Docker - контейнеризация

---

## 🔧 Кастомизация

### Добавить район

Отредактируйте `miniapp/static/js/config.js`:

```javascript
const OMSK_DISTRICTS = {
    "Новый район": {
        name: "Новый район",
        center: [55.0000, 73.0000],
        coordinates: [/* координаты полигона */]
    }
};
```

### Изменить цвета

```javascript
const COLOR_SCHEME = {
    ranges: [
        { min: 0, max: 1.2, color: '#your-color', label: 'Статус' }
    ]
};
```

### Изменить интервал обновления

```javascript
const API_CONFIG = {
    updateInterval: 60000 // 60 секунд
};
```

---

## 📡 API

### Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Mini App HTML |
| GET | `/api/coefficients` | Все коэффициенты |
| GET | `/api/district/:name` | Данные района |
| POST | `/api/monitor` | Начать мониторинг |
| GET | `/api/health` | Health check |

**Пример:**
```bash
curl https://api.example.com/api/coefficients
```

---

## 🐳 Docker

```bash
# Сборка
docker build -f Dockerfile.miniapp -t omsk-taxi-miniapp .

# Запуск
docker-compose -f docker-compose.miniapp.yml up -d

# Логи
docker-compose -f docker-compose.miniapp.yml logs -f
```

---

## 🤝 Вклад

Contributions приветствуются! 

1. Fork репозитория
2. Создайте feature branch (`git checkout -b feature/amazing`)
3. Commit изменения (`git commit -m 'Add amazing feature'`)
4. Push в branch (`git push origin feature/amazing`)
5. Создайте Pull Request

---

## 📝 Roadmap

- [ ] База данных для истории
- [ ] Графики изменений
- [ ] Тепловая карта
- [ ] Временная шкала
- [ ] Экспорт в CSV
- [ ] Push-уведомления
- [ ] Геолокация пользователя
- [ ] Мультиязычность

---

## 🐛 Известные проблемы

- Mock данные используются по умолчанию (требуется backend API для реальных данных)
- Уведомления работают только в Telegram (не в браузере)

---

## 📄 Лицензия

MIT License - см. [LICENSE](LICENSE)

---

## 👨‍💻 Автор

Разработано с ❤️ для водителей такси Омска

**Контакты:**
- 💬 Telegram: [@support](https://t.me/support)
- 📧 Email: support@example.com
- 🐛 Issues: [GitHub Issues](../../issues)

---

## 🙏 Благодарности

- [Leaflet.js](https://leafletjs.com/) - за отличную библиотеку карт
- [Telegram](https://telegram.org/) - за Web App API
- [OpenStreetMap](https://www.openstreetmap.org/) - за карты
- Все contributors проекта

---

## 📊 Статистика

![GitHub stars](https://img.shields.io/github/stars/YOUR_USERNAME/omsk-taxi-miniapp?style=social)
![GitHub forks](https://img.shields.io/github/forks/YOUR_USERNAME/omsk-taxi-miniapp?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/YOUR_USERNAME/omsk-taxi-miniapp?style=social)

---

**⭐ Если проект был полезен, поставьте звёздочку!**

---

Made with 🚕 in Omsk, Russia
