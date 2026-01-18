#!/usr/bin/env python3
"""
Flask сервер для Telegram Mini App
Предоставляет API для получения коэффициентов такси
"""

import os
import sys
from flask import Flask, jsonify, send_from_directory, request
from flask_cors import CORS
from datetime import datetime
import logging

# Добавляем текущую директорию в путь для импорта
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

try:
    from advanced_parser_v3 import AdvancedParser
    PARSER_AVAILABLE = True
except ImportError:
    PARSER_AVAILABLE = False
    print("⚠️  advanced_parser_v3.py не найден, будут использоваться моковые данные")

# Настройка логирования
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Создаем Flask приложение
app = Flask(__name__, static_folder='miniapp/static', template_folder='miniapp')
CORS(app)  # Разрешаем CORS для всех доменов

# Инициализируем парсер
parser = AdvancedParser() if PARSER_AVAILABLE else None

# Районы Омска
DISTRICTS = {
    "Центральный": {"lat": 54.9885, "lon": 73.3242},
    "Советский": {"lat": 54.9500, "lon": 73.3800},
    "Кировский": {"lat": 54.9200, "lon": 73.4300},
    "Ленинский": {"lat": 55.0300, "lon": 73.3500},
    "Октябрьский": {"lat": 54.9700, "lon": 73.4800}
}


@app.route('/')
def index():
    """Главная страница Mini App"""
    return send_from_directory('miniapp', 'index.html')


@app.route('/api/coefficients', methods=['GET'])
def get_coefficients():
    """
    Получить коэффициенты для всех районов
    
    Returns:
        JSON с коэффициентами для каждого района
    """
    try:
        coefficients = {}
        
        if parser and PARSER_AVAILABLE:
            # Используем реальный парсер
            for district_name, coords in DISTRICTS.items():
                try:
                    data = parser.get_surge_coefficient(
                        coords['lat'], 
                        coords['lon']
                    )
                    coefficients[district_name] = {
                        'coefficient': data.get('coefficient', 1.0),
                        'timestamp': datetime.now().isoformat(),
                        'status': get_status_text(data.get('coefficient', 1.0)),
                        'source': data.get('source', 'unknown')
                    }
                except Exception as e:
                    logger.error(f"Ошибка получения данных для {district_name}: {e}")
                    coefficients[district_name] = get_mock_coefficient(district_name)
        else:
            # Используем моковые данные
            for district_name in DISTRICTS.keys():
                coefficients[district_name] = get_mock_coefficient(district_name)
        
        return jsonify({
            'success': True,
            'data': coefficients,
            'timestamp': datetime.now().isoformat()
        })
    
    except Exception as e:
        logger.error(f"Ошибка в get_coefficients: {e}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/district/<district_name>', methods=['GET'])
def get_district(district_name):
    """
    Получить данные для конкретного района
    
    Args:
        district_name: Название района
        
    Returns:
        JSON с данными района
    """
    try:
        if district_name not in DISTRICTS:
            return jsonify({
                'success': False,
                'error': 'Район не найден'
            }), 404
        
        coords = DISTRICTS[district_name]
        
        if parser and PARSER_AVAILABLE:
            data = parser.get_surge_coefficient(coords['lat'], coords['lon'])
            coefficient = data.get('coefficient', 1.0)
        else:
            coefficient = get_mock_coefficient(district_name)['coefficient']
        
        return jsonify({
            'success': True,
            'data': {
                'name': district_name,
                'coefficient': coefficient,
                'timestamp': datetime.now().isoformat(),
                'status': get_status_text(coefficient),
                'coordinates': coords
            }
        })
    
    except Exception as e:
        logger.error(f"Ошибка в get_district: {e}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/monitor', methods=['POST'])
def start_monitoring():
    """
    Начать мониторинг района
    
    Expects JSON:
        {
            "user_id": int,
            "district": str,
            "chat_id": int
        }
    """
    try:
        data = request.get_json()
        
        user_id = data.get('user_id')
        district = data.get('district')
        chat_id = data.get('chat_id')
        
        if not all([user_id, district, chat_id]):
            return jsonify({
                'success': False,
                'error': 'Не все параметры указаны'
            }), 400
        
        if district not in DISTRICTS:
            return jsonify({
                'success': False,
                'error': 'Район не найден'
            }), 404
        
        # TODO: Сохранить в БД или отправить боту
        logger.info(f"Запущен мониторинг района {district} для пользователя {user_id}")
        
        return jsonify({
            'success': True,
            'message': f'Мониторинг района {district} запущен'
        })
    
    except Exception as e:
        logger.error(f"Ошибка в start_monitoring: {e}")
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@app.route('/api/health', methods=['GET'])
def health():
    """Проверка здоровья API"""
    return jsonify({
        'status': 'ok',
        'parser_available': PARSER_AVAILABLE,
        'timestamp': datetime.now().isoformat()
    })


def get_mock_coefficient(district_name):
    """Генерация тестовых данных"""
    import random
    from datetime import datetime
    
    hour = datetime.now().hour
    
    # Симуляция реалистичных коэффициентов
    is_rush_hour = (7 <= hour <= 9) or (17 <= hour <= 19)
    is_evening = 20 <= hour <= 23
    
    base_coef = 1.5 if is_rush_hour else (1.3 if is_evening else 1.1)
    variance = 0.3
    
    coef = round(min(2.5, base_coef + random.random() * variance), 1)
    
    return {
        'coefficient': coef,
        'timestamp': datetime.now().isoformat(),
        'status': get_status_text(coef),
        'source': 'mock'
    }


def get_status_text(coefficient):
    """Получить текстовый статус по коэффициенту"""
    if coefficient < 1.2:
        return 'Низкий спрос'
    elif coefficient < 1.5:
        return 'Нормальный спрос'
    elif coefficient < 1.8:
        return 'Повышенный спрос'
    elif coefficient < 2.0:
        return 'Высокий спрос'
    else:
        return 'Очень высокий спрос'


if __name__ == '__main__':
    # Проверяем наличие директории miniapp
    if not os.path.exists('miniapp'):
        logger.error("❌ Директория miniapp не найдена!")
        sys.exit(1)
    
    # Получаем порт из переменной окружения или используем 8080
    port = int(os.environ.get('PORT', 8080))
    
    logger.info(f"🚀 Запуск Mini App сервера на порту {port}")
    logger.info(f"📊 Парсер: {'Доступен' if PARSER_AVAILABLE else 'Недоступен (моковые данные)'}")
    logger.info(f"🌐 Откройте: http://localhost:{port}")
    
    # Запускаем сервер
    app.run(
        host='0.0.0.0',
        port=port,
        debug=True
    )
