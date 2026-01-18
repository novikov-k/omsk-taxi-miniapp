// Главное приложение (Production версия с mock данными)
class TaxiApp {
    constructor() {
        this.mapManager = new MapManager();
        this.updateTimer = null;
        this.currentDistrict = null;
        this.tg = window.Telegram?.WebApp;
        this.useMockData = API_CONFIG.useMockData || true;
    }

    // Инициализация
    async init() {
        console.log('🚀 Инициализация Mini App...');
        
        // Инициализируем Telegram WebApp
        if (this.tg) {
            this.tg.ready();
            this.tg.expand();
            this.applyTelegramTheme();
            console.log('✅ Telegram WebApp инициализирован');
        } else {
            console.log('⚠️ Telegram WebApp недоступен (открыто в браузере)');
        }

        // Инициализируем карту
        this.mapManager.init();
        console.log('✅ Карта инициализирована');

        // Загружаем первоначальные данные
        await this.loadData();

        // Запускаем автообновление
        this.startAutoUpdate();

        // Скрываем загрузку
        this.hideLoading();
        
        console.log('✅ Mini App готов к работе');
    }

    // Применение темы Telegram
    applyTelegramTheme() {
        if (!this.tg) return;

        const colors = {
            '--tg-theme-bg-color': this.tg.themeParams.bg_color || '#ffffff',
            '--tg-theme-text-color': this.tg.themeParams.text_color || '#000000',
            '--tg-theme-hint-color': this.tg.themeParams.hint_color || '#999999',
            '--tg-theme-link-color': this.tg.themeParams.link_color || '#2481cc',
            '--tg-theme-button-color': this.tg.themeParams.button_color || '#2481cc',
            '--tg-theme-button-text-color': this.tg.themeParams.button_text_color || '#ffffff',
            '--tg-theme-secondary-bg-color': this.tg.themeParams.secondary_bg_color || '#f4f4f5'
        };

        Object.entries(colors).forEach(([key, value]) => {
            document.documentElement.style.setProperty(key, value);
        });
        
        console.log('🎨 Тема Telegram применена');
    }

    // Загрузка данных
    async loadData() {
        try {
            this.showLoading();
            let data;

            // Пытаемся загрузить из API если включено
            if (!this.useMockData) {
                try {
                    console.log('📡 Загрузка данных из API...');
                    const response = await fetch(`${API_CONFIG.baseUrl}${API_CONFIG.endpoints.coefficients}`, {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        mode: 'cors'
                    });
                    
                    if (response.ok) {
                        const result = await response.json();
                        data = result.data || result;
                        console.log('✅ Данные получены из API');
                    } else {
                        throw new Error(`API вернул статус: ${response.status}`);
                    }
                } catch (apiError) {
                    console.warn('⚠️ Ошибка API:', apiError.message);
                    console.log('🔄 Переключаемся на mock данные');
                    this.useMockData = true;
                }
            }

            // Используем mock данные
            if (this.useMockData) {
                console.log('🎲 Используем mock данные');
                data = this.generateMockData();
            }
            
            this.mapManager.updateCoefficients(data);
            console.log('✅ Карта обновлена');
            
        } catch (error) {
            console.error('❌ Ошибка загрузки данных:', error);
            this.showError('Не удалось загрузить данные');
        } finally {
            this.hideLoading();
        }
    }

    // Генерация тестовых данных (улучшенная версия)
    generateMockData() {
        const now = new Date();
        const hour = now.getHours();
        const minute = now.getMinutes();
        
        // Симуляция реалистичных коэффициентов в зависимости от времени
        const isRushHourMorning = (hour >= 7 && hour <= 9);
        const isRushHourEvening = (hour >= 17 && hour <= 19);
        const isEvening = hour >= 20 && hour <= 23;
        const isNight = hour >= 0 && hour <= 6;
        const isWeekend = now.getDay() === 0 || now.getDay() === 6;
        
        let baseCoef;
        if (isRushHourMorning || isRushHourEvening) {
            baseCoef = 1.7; // Час пик
        } else if (isEvening) {
            baseCoef = 1.4; // Вечер
        } else if (isNight) {
            baseCoef = 1.2; // Ночь
        } else {
            baseCoef = 1.1; // День
        }
        
        // В выходные немного выше
        if (isWeekend) {
            baseCoef += 0.2;
        }
        
        const variance = 0.4;
        const coefficients = {};
        
        // Разные коэффициенты для разных районов
        const districtMultipliers = {
            'Центральный': 1.1, // Центр всегда популярнее
            'Советский': 0.9,
            'Кировский': 0.95,
            'Ленинский': 1.0,
            'Октябрьский': 0.85
        };
        
        Object.keys(OMSK_DISTRICTS).forEach(key => {
            const multiplier = districtMultipliers[key] || 1.0;
            const randomFactor = (Math.random() - 0.5) * variance;
            const coef = Math.min(2.9, Math.max(1.0, (baseCoef * multiplier) + randomFactor));
            
            coefficients[key] = {
                coefficient: parseFloat(coef.toFixed(1)),
                timestamp: now.toISOString(),
                status: getStatusByCoefficient(coef),
                source: 'mock',
                trend: Math.random() > 0.5 ? 'up' : 'down' // Тренд для будущего использования
            };
        });

        return coefficients;
    }

    // Показать информацию о районе
    showDistrictInfo(districtKey, district, data) {
        this.currentDistrict = districtKey;
        
        const panel = document.getElementById('district-info');
        const name = document.getElementById('district-name');
        const coefValue = document.getElementById('coef-value');
        const statusText = document.getElementById('status-text');
        const updateTime = document.getElementById('update-time');

        name.textContent = district.name;
        coefValue.textContent = data.coefficient.toFixed(1);
        statusText.textContent = data.status;
        
        const time = new Date(data.timestamp);
        updateTime.textContent = `Обновлено: ${time.toLocaleTimeString('ru-RU')}`;

        // Меняем цвет панели в зависимости от коэффициента
        const color = getColorByCoefficient(data.coefficient);
        const coefDisplay = document.querySelector('.coef-display');
        coefDisplay.style.background = `linear-gradient(135deg, ${color} 0%, ${this.mapManager.darkenColor(color, 20)} 100%)`;

        panel.classList.remove('hidden');
        setTimeout(() => panel.classList.add('visible'), 10);

        // Подсвечиваем район
        this.mapManager.highlightDistrict(districtKey);
        
        // Haptic feedback
        if (this.tg?.HapticFeedback) {
            this.tg.HapticFeedback.impactOccurred('light');
        }
        
        console.log(`📍 Открыта информация о районе: ${districtKey}`);
    }

    // Обновление данных
    async refreshData() {
        console.log('🔄 Обновление данных...');
        const btn = document.querySelector('.refresh-btn');
        btn.style.transform = 'rotate(360deg)';
        
        await this.loadData();
        
        setTimeout(() => {
            btn.style.transform = 'rotate(0deg)';
        }, 600);

        if (this.tg?.HapticFeedback) {
            this.tg.HapticFeedback.impactOccurred('light');
        }
    }

    // Автообновление
    startAutoUpdate() {
        console.log(`⏱ Автообновление запущено (интервал: ${API_CONFIG.updateInterval / 1000}с)`);
        this.updateTimer = setInterval(() => {
            console.log('🔄 Автообновление...');
            this.loadData();
        }, API_CONFIG.updateInterval);
    }

    stopAutoUpdate() {
        if (this.updateTimer) {
            clearInterval(this.updateTimer);
            this.updateTimer = null;
            console.log('⏹ Автообновление остановлено');
        }
    }

    // Начать мониторинг района
    startMonitoring() {
        if (!this.currentDistrict) return;

        const districtName = OMSK_DISTRICTS[this.currentDistrict].name;
        
        if (this.tg) {
            // Отправляем данные обратно в бота
            this.tg.sendData(JSON.stringify({
                action: 'start_monitoring',
                district: this.currentDistrict
            }));
            
            this.tg.showAlert(`Мониторинг района ${districtName} запущен! 🎉`);
            console.log(`✅ Мониторинг запущен: ${this.currentDistrict}`);
        } else {
            alert(`Мониторинг района ${districtName} запущен!\n\nОткройте приложение в Telegram для получения уведомлений.`);
            console.log(`⚠️ Мониторинг запущен вне Telegram: ${this.currentDistrict}`);
        }

        this.closeInfo();
    }

    // Закрыть информацию
    closeInfo() {
        const panel = document.getElementById('district-info');
        panel.classList.remove('visible');
        setTimeout(() => panel.classList.add('hidden'), 300);
        
        this.currentDistrict = null;
        
        // Убираем подсветку
        Object.keys(this.mapManager.districtLayers).forEach(key => {
            this.mapManager.districtLayers[key].polygon.setStyle({ weight: 2 });
        });
        
        console.log('❌ Информационная панель закрыта');
    }

    // Загрузка
    showLoading() {
        document.getElementById('loading').classList.remove('hidden');
    }

    hideLoading() {
        document.getElementById('loading').classList.add('hidden');
    }

    // Ошибки
    showError(message) {
        console.error('❌', message);
        if (this.tg) {
            this.tg.showAlert(message);
        } else {
            alert(message);
        }
    }
}

// Глобальные функции для HTML
function refreshData() {
    window.app.refreshData();
}

function closeInfo() {
    window.app.closeInfo();
}

function startMonitoring() {
    window.app.startMonitoring();
}

// Запуск приложения
window.app = new TaxiApp();

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 DOM загружен, запуск приложения...');
    window.app.init();
});

// Debug info
console.log(`
╔════════════════════════════════════════╗
║  🗺 OMSK TAXI MINI APP                ║
║  Version: 1.0.0                       ║
║  Mode: Production (GitHub Pages)      ║
╚════════════════════════════════════════╝
`);
