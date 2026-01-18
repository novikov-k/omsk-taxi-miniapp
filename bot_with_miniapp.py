#!/usr/bin/env python3
"""
Telegram бот с поддержкой Mini App для мониторинга коэффициентов такси
"""

import os
import sys
import asyncio
import logging
from datetime import datetime
from typing import Dict, Any

from telegram import Update, WebAppInfo, KeyboardButton, ReplyKeyboardMarkup, InlineKeyboardMarkup, InlineKeyboardButton
from telegram.ext import Application, CommandHandler, MessageHandler, filters, ContextTypes
from dotenv import load_dotenv

# Загружаем переменные окружения
load_dotenv()

# Настройка логирования
logging.basicConfig(
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    level=logging.INFO
)
logger = logging.getLogger(__name__)

# Конфигурация
BOT_TOKEN = os.getenv('TELEGRAM_BOT_TOKEN')
MINIAPP_URL = os.getenv('MINIAPP_URL', 'https://your-domain.com')  # URL где размещен Mini App

# Хранилище пользователей (в продакшене использовать БД)
user_data: Dict[int, Dict[str, Any]] = {}


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Команда /start"""
    user = update.effective_user
    user_id = user.id
    
    # Инициализируем данные пользователя
    if user_id not in user_data:
        user_data[user_id] = {
            'monitoring': False,
            'district': None,
            'notifications': True
        }
    
    welcome_text = f"""
🚕 <b>Добро пожаловать в бот мониторинга коэффициентов Яндекс Такси!</b>

Привет, {user.first_name}! 👋

Я помогу тебе отслеживать коэффициенты спроса в разных районах Омска в реальном времени.

<b>Что я умею:</b>
🗺 Показывать интерактивную карту с коэффициентами
📊 Отслеживать изменения в реальном времени
🔔 Присылать уведомления о росте спроса
📍 Мониторить конкретный район

<b>Доступные команды:</b>
/map - Открыть интерактивную карту
/districts - Список районов и коэффициенты
/monitor - Настроить мониторинг
/settings - Настройки уведомлений
/help - Справка

Нажми кнопку ниже, чтобы открыть карту! 👇
"""
    
    # Создаем клавиатуру с кнопкой Mini App
    keyboard = [
        [KeyboardButton(
            text="🗺 Открыть карту",
            web_app=WebAppInfo(url=MINIAPP_URL)
        )],
        [KeyboardButton(text="📊 Районы"), KeyboardButton(text="⚙️ Настройки")]
    ]
    reply_markup = ReplyKeyboardMarkup(keyboard, resize_keyboard=True)
    
    await update.message.reply_text(
        welcome_text,
        parse_mode='HTML',
        reply_markup=reply_markup
    )


async def open_map(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Команда /map - открыть интерактивную карту"""
    keyboard = [[InlineKeyboardButton(
        text="🗺 Открыть интерактивную карту",
        web_app=WebAppInfo(url=MINIAPP_URL)
    )]]
    reply_markup = InlineKeyboardMarkup(keyboard)
    
    await update.message.reply_text(
        "Нажми на кнопку ниже, чтобы открыть интерактивную карту с коэффициентами:",
        reply_markup=reply_markup
    )


async def districts(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Команда /districts - показать список районов"""
    
    # TODO: Получить реальные данные из API
    districts_info = """
📊 <b>Коэффициенты по районам Омска</b>

🟢 <b>Центральный</b>: 1.2
   Низкий спрос

🟡 <b>Советский</b>: 1.5
   Повышенный спрос

🟡 <b>Кировский</b>: 1.4
   Нормальный спрос

🟢 <b>Ленинский</b>: 1.1
   Низкий спрос

🔴 <b>Октябрьский</b>: 2.0
   Высокий спрос

<i>Обновлено: {}</i>

Для более детальной информации откройте интерактивную карту! 👇
""".format(datetime.now().strftime('%H:%M:%S'))
    
    keyboard = [[InlineKeyboardButton(
        text="🗺 Открыть карту",
        web_app=WebAppInfo(url=MINIAPP_URL)
    )]]
    reply_markup = InlineKeyboardMarkup(keyboard)
    
    await update.message.reply_text(
        districts_info,
        parse_mode='HTML',
        reply_markup=reply_markup
    )


async def monitor(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Команда /monitor - настройка мониторинга"""
    user_id = update.effective_user.id
    
    if user_id not in user_data:
        user_data[user_id] = {
            'monitoring': False,
            'district': None,
            'notifications': True
        }
    
    current_status = "включен" if user_data[user_id]['monitoring'] else "выключен"
    current_district = user_data[user_id]['district'] or "не выбран"
    
    text = f"""
📍 <b>Настройка мониторинга</b>

Статус: {current_status}
Район: {current_district}

Откройте карту и выберите район для мониторинга. Когда коэффициент изменится, я пришлю уведомление! 📱
"""
    
    keyboard = [
        [InlineKeyboardButton(
            text="🗺 Выбрать район на карте",
            web_app=WebAppInfo(url=MINIAPP_URL)
        )],
        [
            InlineKeyboardButton(
                text="🔔 Вкл. уведомления" if not user_data[user_id]['notifications'] else "🔕 Выкл. уведомления",
                callback_data="toggle_notifications"
            )
        ]
    ]
    reply_markup = InlineKeyboardMarkup(keyboard)
    
    await update.message.reply_text(text, parse_mode='HTML', reply_markup=reply_markup)


async def settings(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Команда /settings - настройки"""
    user_id = update.effective_user.id
    
    if user_id not in user_data:
        user_data[user_id] = {
            'monitoring': False,
            'district': None,
            'notifications': True
        }
    
    notifications_status = "✅ Включены" if user_data[user_id]['notifications'] else "❌ Выключены"
    monitoring_status = "✅ Активен" if user_data[user_id]['monitoring'] else "❌ Неактивен"
    
    text = f"""
⚙️ <b>Настройки</b>

📊 Мониторинг: {monitoring_status}
🔔 Уведомления: {notifications_status}
📍 Район: {user_data[user_id]['district'] or 'Не выбран'}

Используйте команды для управления:
/monitor - Настроить мониторинг
/map - Открыть карту
"""
    
    keyboard = [
        [
            InlineKeyboardButton(
                text="🔔 Вкл/выкл уведомления",
                callback_data="toggle_notifications"
            )
        ],
        [InlineKeyboardButton(
            text="🗺 Открыть карту",
            web_app=WebAppInfo(url=MINIAPP_URL)
        )]
    ]
    reply_markup = InlineKeyboardMarkup(keyboard)
    
    await update.message.reply_text(text, parse_mode='HTML', reply_markup=reply_markup)


async def help_command(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Команда /help"""
    help_text = """
📖 <b>Справка</b>

<b>Основные команды:</b>
/start - Начать работу с ботом
/map - Открыть интерактивную карту
/districts - Показать коэффициенты по районам
/monitor - Настроить мониторинг района
/settings - Настройки бота
/help - Эта справка

<b>Как пользоваться картой:</b>
1️⃣ Нажмите кнопку "Открыть карту"
2️⃣ Выберите интересующий район
3️⃣ Посмотрите текущий коэффициент
4️⃣ Настройте мониторинг для уведомлений

<b>Цвета на карте:</b>
🟢 Зеленый - низкий спрос (1.0-1.2)
🟡 Желтый - нормальный (1.2-1.5)
🟠 Оранжевый - повышенный (1.5-1.8)
🔴 Красный - высокий (1.8+)

<b>Мониторинг:</b>
Выберите район на карте и нажмите "Мониторить район". Вы будете получать уведомления об изменениях коэффициента.

По вопросам: @support
"""
    
    await update.message.reply_text(help_text, parse_mode='HTML')


async def handle_web_app_data(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Обработка данных от Web App"""
    try:
        import json
        data = json.loads(update.effective_message.web_app_data.data)
        
        user_id = update.effective_user.id
        action = data.get('action')
        
        if action == 'start_monitoring':
            district = data.get('district')
            
            if user_id not in user_data:
                user_data[user_id] = {}
            
            user_data[user_id]['monitoring'] = True
            user_data[user_id]['district'] = district
            
            await update.message.reply_text(
                f"✅ Мониторинг района <b>{district}</b> запущен!\n\n"
                f"Вы будете получать уведомления об изменении коэффициента.",
                parse_mode='HTML'
            )
            
            logger.info(f"Пользователь {user_id} запустил мониторинг района {district}")
    
    except Exception as e:
        logger.error(f"Ошибка обработки данных Web App: {e}")


async def handle_text(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Обработка текстовых сообщений"""
    text = update.message.text
    
    if text == "🗺 Открыть карту":
        await open_map(update, context)
    elif text == "📊 Районы":
        await districts(update, context)
    elif text == "⚙️ Настройки":
        await settings(update, context)


async def callback_handler(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Обработка callback кнопок"""
    query = update.callback_query
    await query.answer()
    
    user_id = update.effective_user.id
    
    if query.data == "toggle_notifications":
        if user_id in user_data:
            user_data[user_id]['notifications'] = not user_data[user_id]['notifications']
            status = "включены" if user_data[user_id]['notifications'] else "выключены"
            await query.edit_message_text(
                f"🔔 Уведомления {status}",
                parse_mode='HTML'
            )


def main():
    """Запуск бота"""
    
    if not BOT_TOKEN:
        logger.error("❌ TELEGRAM_BOT_TOKEN не найден в .env файле!")
        sys.exit(1)
    
    logger.info("🤖 Запуск бота с Mini App...")
    logger.info(f"🌐 Mini App URL: {MINIAPP_URL}")
    
    # Создаем приложение
    application = Application.builder().token(BOT_TOKEN).build()
    
    # Регистрируем обработчики
    application.add_handler(CommandHandler("start", start))
    application.add_handler(CommandHandler("map", open_map))
    application.add_handler(CommandHandler("districts", districts))
    application.add_handler(CommandHandler("monitor", monitor))
    application.add_handler(CommandHandler("settings", settings))
    application.add_handler(CommandHandler("help", help_command))
    
    # Обработчики сообщений
    application.add_handler(MessageHandler(filters.StatusUpdate.WEB_APP_DATA, handle_web_app_data))
    application.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_text))
    application.add_handler(MessageHandler(filters.CallbackQuery, callback_handler))
    
    # Запускаем бота
    logger.info("✅ Бот запущен!")
    application.run_polling(allowed_updates=Update.ALL_TYPES)


if __name__ == '__main__':
    main()
