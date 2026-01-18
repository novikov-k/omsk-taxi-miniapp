#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
API сервер для Mini App
Предоставляет реальные данные о коэффициентах такси
"""

import asyncio
import os
import sys
from datetime import datetime

# Импортируем парсер (теперь локально в проекте)
from advanced_parser import YandexTaxiSmartParser
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Разрешаем CORS для доступа с GitHub Pages

# Инициализируем парсер
parser = YandexTaxiSmartParser()

# Координаты районов Омска
OMSK_DISTRICTS = {
    "Центральный": {"lat": 54.9885, "lon": 73.3650, "name": "Центральный район"},
    "Советский": {"lat": 54.9500, "lon": 73.4100, "name": "Советский район"},
    "Кировский": {"lat": 54.9700, "lon": 73.3050, "name": "Кировский район"},
    "Ленинский": {"lat": 55.0350, "lon": 73.3150, "name": "Ленинский район"},
    "Октябрьский": {"lat": 55.0450, "lon": 73.4150, "name": "Октябрьский район"},
}

# Кэш данных
cache = {
    "data": {},
    "timestamp": None,
    "ttl": 30,  # Время жизни кэша в секундах
}


def get_cached_or_fetch():
    """Получить данные из кэша или запросить новые"""
    now = datetime.now()

    # Проверяем кэш
    if cache["timestamp"] and cache["data"]:
        elapsed = (now - cache["timestamp"]).total_seconds()
        if elapsed < cache["ttl"]:
            return cache["data"]

    # Получаем новые данные
    print(f"🔄 Обновление данных... {now.strftime('%H:%M:%S')}")

    loop = asyncio.new_event_loop()
    asyncio.set_event_loop(loop)

    data = {}
    for district_key, district_info in OMSK_DISTRICTS.items():
        try:
            result = loop.run_until_complete(
                parser.get_surge_with_smart_fallback(
                    district_info["lat"], district_info["lon"]
                )
            )

            data[district_key] = {
                "coefficient": result.get("surge", 1.0),
                "available": result.get("available", True),
                "method": result.get("method", "unknown"),
                "timestamp": result.get("timestamp", now.isoformat()),
                "classes": result.get("classes", {}),
                "name": district_info["name"],
            }

            print(f"✅ {district_key}: {data[district_key]['coefficient']}x")

        except Exception as e:
            print(f"❌ Ошибка для {district_key}: {e}")
            data[district_key] = {
                "coefficient": 1.0,
                "available": False,
                "method": "fallback",
                "timestamp": now.isoformat(),
                "classes": {},
                "name": district_info["name"],
                "error": str(e),
            }

    loop.close()

    # Обновляем кэш
    cache["data"] = data
    cache["timestamp"] = now

    return data


@app.route("/api/health")
def health():
    """Проверка работоспособности API"""
    return jsonify(
        {"status": "ok", "timestamp": datetime.now().isoformat(), "version": "1.0"}
    )


@app.route("/api/coefficients")
def get_coefficients():
    """Получить коэффициенты для всех районов"""
    try:
        data = get_cached_or_fetch()

        return jsonify(
            {
                "success": True,
                "data": data,
                "timestamp": datetime.now().isoformat(),
                "cached": (datetime.now() - cache["timestamp"]).total_seconds()
                < cache["ttl"]
                if cache["timestamp"]
                else False,
            }
        )

    except Exception as e:
        print(f"❌ Ошибка в /api/coefficients: {e}")
        return jsonify(
            {"success": False, "error": str(e), "timestamp": datetime.now().isoformat()}
        ), 500


@app.route("/api/district/<district_name>")
def get_district(district_name):
    """Получить данные для конкретного района"""
    try:
        data = get_cached_or_fetch()

        if district_name not in data:
            return jsonify(
                {
                    "success": False,
                    "error": f"Район {district_name} не найден",
                    "available_districts": list(OMSK_DISTRICTS.keys()),
                }
            ), 404

        return jsonify(
            {
                "success": True,
                "data": data[district_name],
                "timestamp": datetime.now().isoformat(),
            }
        )

    except Exception as e:
        print(f"❌ Ошибка в /api/district/{district_name}: {e}")
        return jsonify(
            {"success": False, "error": str(e), "timestamp": datetime.now().isoformat()}
        ), 500


@app.route("/api/districts")
def get_districts():
    """Получить список всех районов"""
    return jsonify(
        {
            "success": True,
            "districts": OMSK_DISTRICTS,
            "timestamp": datetime.now().isoformat(),
        }
    )


@app.route("/")
def index():
    """Главная страница API"""
    return jsonify(
        {
            "name": "Omsk Taxi API",
            "version": "1.0",
            "endpoints": {
                "/api/health": "Проверка работоспособности",
                "/api/coefficients": "Коэффициенты всех районов",
                "/api/district/<name>": "Данные конкретного района",
                "/api/districts": "Список районов",
            },
            "timestamp": datetime.now().isoformat(),
        }
    )


if __name__ == "__main__":
    print("🚀 Запуск API сервера...")
    print(f"📍 Доступные районы: {', '.join(OMSK_DISTRICTS.keys())}")
    port = int(os.environ.get("PORT", 5000))
    print(f"🌐 API будет доступен на: http://0.0.0.0:{port}")
    print(f"📊 Endpoint коэффициентов: http://0.0.0.0:{port}/api/coefficients")
    print("\n" + "=" * 60)

    # Получаем первоначальные данные
    print("\n🔄 Загрузка первоначальных данных...")
    get_cached_or_fetch()
    print("\n✅ API сервер готов к работе!\n")

    # Используем порт от Heroku или 5000 для локальной разработки
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)
