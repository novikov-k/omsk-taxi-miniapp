# 🚀 Быстрый старт

## Запуск бота (5 минут)

### 1. Получите токен бота

1. Откройте [@BotFather](https://t.me/BotFather) в Telegram
2. Отправьте `/newbot`
3. Следуйте инструкциям
4. Скопируйте токен

### 2. Настройте .env

```bash
cp .env.example .env
nano .env
```

Добавьте ваш токен:
```
TELEGRAM_BOT_TOKEN=123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11
MINIAPP_URL=https://novikov-k.github.io/omsk-taxi-miniapp/
```

### 3. Запустите бота

```bash
./RUN_BOT.sh
```

### 4. Зарегистрируйте Mini App

1. Откройте [@BotFather](https://t.me/BotFather)
2. Выберите вашего бота
3. Отправьте `/newapp`
4. Заполните данные:
   - **Title**: Карта такси Омск
   - **Description**: Интерактивная карта коэффициентов
   - **Photo**: Загрузите иконку (512x512px)
   - **Web App URL**: `https://novikov-k.github.io/omsk-taxi-miniapp/`
   - **Short name**: `omsk_taxi`

### 5. Готово! 🎉

Откройте вашего бота в Telegram и нажмите "🗺 Открыть карту"!

---

## Что дальше?

- Настройте уведомления для районов
- Поделитесь ботом с друзьями
- Смотрите изменения коэффициентов в реальном времени

---

## Проблемы?

### Бот не запускается
```bash
# Проверьте токен
cat .env

# Установите зависимости вручную
pip install python-telegram-bot python-dotenv
```

### Mini App не открывается
- Проверьте что URL правильный в .env
- Убедитесь что Mini App зарегистрирован в BotFather

---

**Нужна помощь?** Читайте [README.md](README.md) или [DEPLOY_GUIDE.md](DEPLOY_GUIDE.md)
