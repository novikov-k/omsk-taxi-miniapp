# 🚀 Быстрый старт Mini App

## За 5 минут до запуска!

### 1️⃣ Установка (1 минута)

```bash
cd ~/Documents/prj/omsk-taxi-bot
pip install -r requirements_miniapp.txt
```

### 2️⃣ Настройка (2 минуты)

Создайте `.env` файл:

```bash
cp .env.example .env
nano .env
```

Добавьте ваш токен:

```env
TELEGRAM_BOT_TOKEN=123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11
MINIAPP_URL=http://localhost:8080
PORT=8080
```

### 3️⃣ Запуск (1 минута)

```bash
./RUN_MINIAPP.sh
```

### 4️⃣ Проверка (1 минута)

1. Откройте браузер: http://localhost:8080
2. Откройте вашего бота в Telegram
3. Нажмите `/start`
4. Нажмите "🗺 Открыть карту"

## 🎉 Готово!

Теперь у вас работает интерактивная карта с коэффициентами!

## 📊 Что дальше?

- Изучите [MINIAPP_README.md](MINIAPP_README.md) для деплоя
- Настройте мониторинг районов
- Кастомизируйте цвета и районы

## 🆘 Проблемы?

**Карта не открывается:**
```bash
# Проверьте что сервер запущен
curl http://localhost:8080/api/health
```

**Бот не отвечает:**
```bash
# Проверьте токен в .env файле
cat .env | grep TELEGRAM_BOT_TOKEN
```

**Порт занят:**
```bash
# Измените порт в .env
PORT=8081
```

## 🐳 Docker (Альтернатива)

```bash
# Запуск в Docker
docker-compose -f docker-compose.miniapp.yml up -d

# Просмотр логов
docker-compose -f docker-compose.miniapp.yml logs -f

# Остановка
docker-compose -f docker-compose.miniapp.yml down
```

---

**Нужна помощь?** Откройте Issue на GitHub или напишите @support
