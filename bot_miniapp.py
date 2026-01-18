#!/usr/bin/env python3
"""
Telegram бот с Mini App для мониторинга коэффициентов такси Омск
"""

import os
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
MINIAPP_URL = os.getenv('MINIAPP_URL', 'https://novikov-k.github.io/omsk-taxi-miniapp/')

# Хранилище пользователей
user_data: Dict[int, Dict[str, Any]] = {}


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Команда /start"""
    user = update.effective_user
    user_id = user.id
    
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
/help - Справка

Нажми кнопку ниже, чтобы открыть карту! 👇
"""
    
    keyboard = [
        [KeyboardButton(
            text="🗺 Открыть карту",
            web_app=WebAppInfo(url=MINIAPP_URL)
        )],
        [KeyboardButton(text="📊 Районы"), KeyboardButton(text="❓ Помощь")]
    ]
    reply_markup = ReplyKeyboardMarkup(keyboard, resize_keyboard=True)
    
    await update.message.reply_text(
        welcome_text,
        parse_mode='HTML',
        reply_markup=reply_markup
    )


async def open_map(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Команда /map"""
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
    """Команда /districts"""
    
    districts_info = """
📊 <b>Районы Омска</b>

Доступны для мониторинга:
• Центральный
• Советский
• Кировский
• Ленинский
• Октябрьский

Для просмотра актуальных коэффициентов откройте интерактивную карту! 👇
"""
    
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


async def help_command(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Команда /help"""
    help_text = """
📖 <b>Справка</b>

<b>Основные команды:</b>
/start - Начать работу с ботом
/map - Открыть интерактивную карту
/districts - Показать список районов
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

<b>Mini App обновляется каждые 30 секунд автоматически!</b>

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
    elif text == "❓ Помощь":
        await help_command(update, context)


def main():
    """Запуск бота"""
    
    if not BOT_TOKEN:
        logger.error("❌ TELEGRAM_BOT_TOKEN не найден в .env файле!")
        print("\n⚠️  Создайте .env файл и добавьте:")
        print("   TELEGRAM_BOT_TOKEN=ваш_токен")
        print(f"   MINIAPP_URL={MINIAPP_URL}")
        return
    
    logger.info("🤖 Запуск бота с Mini App...")
    logger.info(f"🌐 Mini App URL: {MINIAPP_URL}")
    
    application = Application.builder().token(BOT_TOKEN).build()
    
    # Регистрируем обработчики
    application.add_handler(CommandHandler("start", start))
    application.add_handler(CommandHandler("map", open_map))
    application.add_handler(CommandHandler("districts", districts))
    application.add_handler(CommandHandler("help", help_command))
    
    application.add_handler(MessageHandler(filters.StatusUpdate.WEB_APP_DATA, handle_web_app_data))
    application.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, handle_text))
    
    logger.info("✅ Бот запущен!")
    application.run_polling(allowed_updates=Update.ALL_TYPES)


if __name__ == '__main__':
    main()
