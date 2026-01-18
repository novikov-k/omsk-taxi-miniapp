# 🚀 Деплой API на Heroku - Пошаговая инструкция

## 📋 Что вам понадобится

- Аккаунт на Heroku (бесплатно): https://signup.heroku.com/
- Heroku CLI установлен на компьютере
- Git установлен

---

## 🎯 Быстрый старт (5 команд)

```bash
# 1. Войти в Heroku
heroku login

# 2. Создать приложение
heroku create omsk-taxi-api

# 3. Добавить файлы
git add .
git commit -m "Deploy to Heroku"

# 4. Деплой
git push heroku main

# 5. Открыть
heroku open
```

---

## 📦 Шаг 1: Установка Heroku CLI

### macOS
```bash
brew install heroku/brew/heroku
```

### Windows
Скачайте установщик: https://devcenter.heroku.com/articles/heroku-cli

### Linux
```bash
curl https://cli-assets.heroku.com/install.sh | sh
```

**Проверка установки:**
```bash
heroku --version
# Должно вывести: heroku/8.x.x
```

---

## 🔐 Шаг 2: Вход в Heroku

```bash
heroku login
```

Откроется браузер для входа. После входа вернитесь в терминал.

---

## 🆕 Шаг 3: Создание приложения на Heroku

```bash
cd /Users/kirnovikov/Documents/prj/omsk-taxi-bot

# Создать приложение (имя должно быть уникальным)
heroku create omsk-taxi-api

# Или с автоматическим именем:
heroku create
```

**Результат:**
```
Creating app... done, ⬢ omsk-taxi-api
https://omsk-taxi-api.herokuapp.com/ | https://git.heroku.com/omsk-taxi-api.git
```

Скопируйте URL: `https://omsk-taxi-api.herokuapp.com` - это будет адрес вашего API!

---

## 📁 Шаг 4: Проверка файлов

Убедитесь что все файлы на месте:

```bash
ls -la
```

Должны быть:
- ✅ `Procfile` - команда запуска
- ✅ `runtime.txt` - версия Python
- ✅ `requirements.txt` - зависимости
- ✅ `api_server.py` - сам API сервер

**Все эти файлы УЖЕ СОЗДАНЫ!**

---

## 🔧 Шаг 5: Настройка Git (если еще не настроен)

Проверьте:
```bash
git status
```

Если не git-репозиторий, инициализируйте:
```bash
git init
git add .
git commit -m "Initial commit for Heroku"
```

Если уже git-репозиторий, просто добавьте изменения:
```bash
git add Procfile runtime.txt requirements.txt api_server.py
git commit -m "Add Heroku deployment files"
```

---

## 🚀 Шаг 6: Деплой на Heroku

```bash
# Если вы создали приложение с именем
git push heroku main

# Если у вас ветка master, а не main:
git push heroku master

# Если получаете ошибку, принудительно:
git push heroku main --force
```

**Что произойдет:**
```
Enumerating objects: 10, done.
Counting objects: 100% (10/10), done.
Delta compression using up to 8 threads
Compressing objects: 100% (8/8), done.
Writing objects: 100% (10/10), 12.34 KiB | 1.23 MiB/s, done.

-----> Building on the Heroku-22 stack
-----> Using buildpack: heroku/python
-----> Python app detected
-----> Installing python-3.12.0
-----> Installing pip
-----> Installing dependencies
       Collecting flask==3.0.0
       Collecting flask-cors==4.0.0
       Collecting aiohttp==3.9.1
       ...
-----> Discovering process types
       Procfile declares types -> web
-----> Compressing...
-----> Launching...
       Released v1
       https://omsk-taxi-api.herokuapp.com/ deployed to Heroku
```

---

## ✅ Шаг 7: Проверка работы

### Проверка в браузере
Откройте:
```
https://omsk-taxi-api.herokuapp.com/api/health
```

Должны увидеть:
```json
{
  "status": "ok",
  "timestamp": "2024-01-18T23:30:00",
  "version": "1.0"
}
```

### Проверка коэффициентов
```
https://omsk-taxi-api.herokuapp.com/api/coefficients
```

### Через терминал
```bash
# Health check
curl https://omsk-taxi-api.herokuapp.com/api/health

# Коэффициенты
curl https://omsk-taxi-api.herokuapp.com/api/coefficients

# Конкретный район
curl https://omsk-taxi-api.herokuapp.com/api/district/Центральный
```

---

## 📊 Шаг 8: Просмотр логов

```bash
# Логи в реальном времени
heroku logs --tail

# Последние 100 строк
heroku logs -n 100

# Логи за последний час
heroku logs --tail --since 1h
```

Вы увидите:
```
2024-01-18T23:30:00.000000+00:00 app[web.1]: 🚀 Запуск API сервера...
2024-01-18T23:30:00.000000+00:00 app[web.1]: 📍 Доступные районы: Центральный, Советский...
2024-01-18T23:30:05.000000+00:00 app[web.1]: ✅ Центральный: 1.4x
2024-01-18T23:30:06.000000+00:00 app[web.1]: ✅ Советский: 1.2x
```

---

## 🔧 Шаг 9: Обновление config.production.js

Теперь обновите miniapp чтобы он использовал Heroku API:

Откройте `miniapp/static/js/config.production.js` и замените:

```javascript
const API_CONFIG = {
    baseUrl: 'https://omsk-taxi-api.herokuapp.com',  // ← Ваш URL от Heroku
    endpoints: {
        coefficients: '/api/coefficients',
        district: '/api/district',
        districts: '/api/districts'
    },
    updateInterval: 30000,
    useMockData: false  // ← false для реальных данных
};
```

---

## 🚀 Шаг 10: Деплой miniapp на GitHub Pages

```bash
# Добавьте обновленный config
git add miniapp/static/js/config.production.js
git commit -m "Update API URL to Heroku"
git push origin main

# Подождите 1-2 минуты
```

Откройте: https://novikov-k.github.io/omsk-taxi-miniapp/

**Готово! Теперь miniapp получает реальные данные с Heroku!** 🎉

---

## 🔄 Обновление после изменений

Когда вы обновляете код:

```bash
# 1. Закоммитьте изменения
git add .
git commit -m "Update API"

# 2. Отправьте на Heroku
git push heroku main

# 3. Проверьте логи
heroku logs --tail
```

---

## ⚙️ Полезные команды Heroku

```bash
# Информация о приложении
heroku info

# Открыть в браузере
heroku open

# Перезапустить
heroku restart

# Список приложений
heroku apps

# Переименовать приложение
heroku rename new-name

# Удалить приложение
heroku apps:destroy omsk-taxi-api
```

---

## 📈 Масштабирование (если нужно больше мощности)

```bash
# Посмотреть текущие dyno
heroku ps

# Увеличить количество dyno (платно)
heroku ps:scale web=2

# Вернуть обратно
heroku ps:scale web=1
```

---

## 🐛 Решение проблем

### Ошибка: "Push rejected"

**Проблема:** Heroku отклоняет push

**Решение:**
```bash
# Убедитесь что вы в правильной ветке
git branch

# Если нужно, создайте ветку main
git checkout -b main
git push heroku main
```

### Ошибка: "Application error"

**Проблема:** Приложение не запускается

**Решение:**
```bash
# Смотрите логи
heroku logs --tail

# Часто это отсутствие зависимостей
# Проверьте requirements.txt
```

### Ошибка: "No module named 'advanced_parser'"

**Проблема:** Парсер не найден

**Решение:**
Парсер находится в `../yandex-taxi-bot/`. Нужно либо:

1. **Скопировать парсер в проект:**
```bash
cp ../yandex-taxi-bot/advanced_parser.py .
git add advanced_parser.py
git commit -m "Add parser"
git push heroku main
```

2. **Или использовать git submodule** (сложнее)

### Ошибка: CORS

**Проблема:** Браузер блокирует запросы

**Решение:**
В `api_server.py` уже настроен CORS:
```python
from flask_cors import CORS
CORS(app)  # Разрешает все домены
```

---

## 💰 Тарифы Heroku

### Eco Dyno ($5/месяц за аккаунт)
- ✅ Подходит для вашего проекта
- ✅ Не спит
- ✅ 1000 часов в месяц

### Free Dyno (устарел, но возможен)
- ⚠️ Спит через 30 минут неактивности
- ⚠️ Холодный старт ~10 секунд

### Hobby ($7/месяц за приложение)
- ✅ Не спит
- ✅ Метрики
- ✅ SSL сертификаты

**Рекомендация:** Eco Dyno за $5 - идеально для вас!

---

## 🔐 Переменные окружения

Если нужны секретные ключи:

```bash
# Добавить переменную
heroku config:set API_KEY=your_secret_key

# Посмотреть все переменные
heroku config

# Удалить переменную
heroku config:unset API_KEY
```

В коде использовать:
```python
api_key = os.environ.get('API_KEY')
```

---

## 📊 Мониторинг

```bash
# Использование dyno
heroku ps

# Логи ошибок
heroku logs --tail | grep ERROR

# Метрики (нужен платный план)
heroku addons:create librato
```

---

## 🎯 Checklist развертывания

- [ ] Heroku CLI установлен
- [ ] Вход в Heroku выполнен
- [ ] Приложение создано
- [ ] Файлы Procfile, runtime.txt, requirements.txt на месте
- [ ] Git репозиторий инициализирован
- [ ] Код отправлен на Heroku
- [ ] API отвечает на запросы
- [ ] Логи показывают успешный запуск
- [ ] config.production.js обновлен
- [ ] Miniapp на GitHub Pages получает данные

---

## 🎉 Готово!

Теперь у вас:

✅ API развернут на Heroku  
✅ Работает 24/7  
✅ Обновляется коэффициенты  
✅ Miniapp получает реальные данные  
✅ Всё работает на продакшне!  

**URL вашего API:** https://omsk-taxi-api.herokuapp.com

**Тестирование:**
```bash
curl https://omsk-taxi-api.herokuapp.com/api/coefficients
```

---

## 📞 Дополнительные ресурсы

- [Heroku Dev Center](https://devcenter.heroku.com/)
- [Python on Heroku](https://devcenter.heroku.com/categories/python-support)
- [Heroku Pricing](https://www.heroku.com/pricing)
- [Heroku Status](https://status.heroku.com/)

**Вопросы?** Проверьте логи: `heroku logs --tail`
