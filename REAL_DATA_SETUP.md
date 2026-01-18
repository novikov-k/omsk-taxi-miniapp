# 🚀 Настройка работы с реальными данными

## 📋 Как это работает

```
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐
│  GitHub Pages   │ ───► │   API Server     │ ───► │  Telegram Bot   │
│   (Mini App)    │      │  (Flask + CORS)  │      │   + Parser      │
└─────────────────┘      └──────────────────┘      └─────────────────┘
     Запрашивает            Получает данные         Парсит Яндекс
     каждые 30 сек          из парсера              Такси API
```

---

## 🎯 Быстрый старт

### 1. Установите зависимости

```bash
cd /Users/kirnovikov/Documents/prj/omsk-taxi-bot
pip3 install flask flask-cors
```

### 2. Запустите API сервер

```bash
python3 api_server.py
```

Вы увидите:
```
🚀 Запуск API сервера...
📍 Доступные районы: Центральный, Советский, Кировский, Ленинский, Октябрьский
🌐 API будет доступен на: http://localhost:5000
📊 Endpoint коэффициентов: http://localhost:5000/api/coefficients

============================================================

🔄 Загрузка первоначальных данных...
✅ Центральный: 1.4x
✅ Советский: 1.2x
✅ Кировский: 1.3x
✅ Ленинский: 1.1x
✅ Октябрьский: 1.5x

✅ API сервер готов к работе!
```

### 3. Проверьте что API работает

Откройте в браузере:
```
http://localhost:5000/api/coefficients
```

Вы должны увидеть JSON с данными:
```json
{
  "success": true,
  "data": {
    "Центральный": {
      "coefficient": 1.4,
      "available": true,
      "name": "Центральный район",
      "timestamp": "2024-01-18T23:30:00"
    },
    ...
  }
}
```

### 4. Для локальной разработки

Откройте `miniapp/index.html` в браузере - он будет запрашивать данные из API.

### 5. Для деплоя на GitHub Pages

Нужно развернуть API сервер на публичном хостинге (см. ниже).

---

## 🌐 API Endpoints

### GET `/api/health`
Проверка работоспособности
```bash
curl http://localhost:5000/api/health
```

### GET `/api/coefficients`
Коэффициенты всех районов
```bash
curl http://localhost:5000/api/coefficients
```

### GET `/api/district/<name>`
Данные конкретного района
```bash
curl http://localhost:5000/api/district/Центральный
```

### GET `/api/districts`
Список всех районов
```bash
curl http://localhost:5000/api/districts
```

---

## 🚀 Деплой API на продакшн

API сервер нужно развернуть на публичном хостинге, чтобы GitHub Pages мог к нему обращаться.

### Вариант 1: Heroku (бесплатно до 550 часов/месяц)

1. **Установите Heroku CLI**
```bash
brew install heroku/brew/heroku  # macOS
# или скачайте с https://devcenter.heroku.com/articles/heroku-cli
```

2. **Создайте файлы для Heroku**

`Procfile`:
```
web: python api_server.py
```

`requirements.txt`:
```
flask==3.0.0
flask-cors==4.0.0
aiohttp==3.9.1
```

3. **Деплой**
```bash
heroku login
heroku create omsk-taxi-api
git add .
git commit -m "Add API server"
git push heroku main
```

4. **Получите URL**
```bash
heroku info
# Скопируйте URL: https://omsk-taxi-api.herokuapp.com
```

5. **Обновите config.production.js**
```javascript
const API_CONFIG = {
    baseUrl: 'https://omsk-taxi-api.herokuapp.com',
    endpoints: {
        coefficients: '/api/coefficients',
        district: '/api/district',
        districts: '/api/districts'
    },
    updateInterval: 30000,
    useMockData: false
};
```

### Вариант 2: Railway (бесплатно $5 кредита)

1. **Зарегистрируйтесь на Railway.app**

2. **Создайте новый проект**
   - New Project → Deploy from GitHub
   - Выберите репозиторий
   - Root directory: `/omsk-taxi-bot`

3. **Настройте запуск**
   - Start Command: `python3 api_server.py`
   - Add Port: 5000

4. **Получите публичный URL**

### Вариант 3: Render (бесплатно)

1. **Зарегистрируйтесь на Render.com**

2. **Создайте Web Service**
   - New → Web Service
   - Connect GitHub repository
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `python api_server.py`

3. **Получите URL**

### Вариант 4: VPS (полный контроль)

Если у вас есть VPS (DigitalOcean, Linode и т.д.):

```bash
# На сервере
git clone your-repo
cd omsk-taxi-bot
pip3 install -r requirements.txt

# Запуск с supervisor или systemd
python3 api_server.py
```

---

## ⚙️ Настройка CORS

API уже настроен с CORS для работы с GitHub Pages:

```python
from flask_cors import CORS
app = Flask(__name__)
CORS(app)  # Разрешает запросы со всех доменов
```

Если нужно ограничить только вашим доменом:
```python
CORS(app, origins=["https://novikov-k.github.io"])
```

---

## 🔧 Кэширование

API кэширует данные на 30 секунд:

```python
cache = {
    'data': {},
    'timestamp': None,
    'ttl': 30  # секунд
}
```

Изменить можно в `api_server.py`, строка 44.

---

## 📊 Мониторинг

### Просмотр логов (локально)
```bash
python3 api_server.py
```

### Просмотр логов (Heroku)
```bash
heroku logs --tail
```

### Проверка работоспособности
```bash
# Каждую минуту
watch -n 60 curl http://localhost:5000/api/health
```

---

## 🐛 Решение проблем

### CORS ошибка в браузере
**Проблема:** `Access to fetch has been blocked by CORS policy`

**Решение:**
```bash
pip3 install flask-cors
```

Убедитесь что в `api_server.py` есть:
```python
from flask_cors import CORS
CORS(app)
```

### API не возвращает данные
**Проблема:** `{"success": false, "error": "..."}`

**Решение:**
1. Проверьте что парсер работает:
```bash
cd ../yandex-taxi-bot
python3 test_districts.py
```

2. Проверьте импорт в `api_server.py`:
```python
from advanced_parser import YandexTaxiSmartParser
```

### Таймаут при получении данных
**Проблема:** Запрос долго выполняется

**Решение:** Увеличьте TTL кэша в `api_server.py`:
```python
'ttl': 60  # 60 секунд вместо 30
```

### Miniapp показывает mock данные
**Проблема:** API работает, но miniapp использует mock

**Решение:** Проверьте `config.js`:
```javascript
useMockData: false  // Должно быть false
```

---

## 🔄 Обновление данных

### Локально
Просто перезапустите API сервер:
```bash
python3 api_server.py
```

### На продакшне (Heroku)
```bash
git add .
git commit -m "Update API"
git push heroku main
```

### Автоматическое обновление
API автоматически обновляет данные каждые 30 секунд при запросе.

---

## 📱 Работа с Telegram Bot

API сервер **независим** от Telegram бота. Они могут работать отдельно:

- **API сервер** - отдает данные для miniapp
- **Telegram бот** - обрабатывает команды в чате

### Запуск обоих вместе

**Терминал 1:**
```bash
python3 api_server.py
```

**Терминал 2:**
```bash
python3 bot_miniapp.py
```

---

## ✅ Чеклист настройки

- [ ] Установлен Flask и flask-cors
- [ ] API сервер запускается локально
- [ ] Endpoint `/api/coefficients` возвращает данные
- [ ] Miniapp локально получает данные из API
- [ ] API развернут на публичном хостинге
- [ ] Обновлен `config.production.js` с URL API
- [ ] Miniapp на GitHub Pages получает данные

---

## 🎉 Готово!

Теперь ваш miniapp работает с **реальными данными** из парсера Яндекс Такси!

**Архитектура:**
```
Пользователь → GitHub Pages (Miniapp)
                     ↓
              HTTP запрос каждые 30 сек
                     ↓
              API Server (Flask)
                     ↓
              YandexTaxiSmartParser
                     ↓
              Реальные коэффициенты
```

**Вопросы?** Смотрите логи API сервера!