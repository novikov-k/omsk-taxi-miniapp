// Конфигурация для Production (GitHub Pages)
const OMSK_DISTRICTS = {
    "Центральный": {
        name: "Центральный район",
        center: [54.9885, 73.3242],
        coordinates: [
            [55.0100, 73.2800],
            [55.0100, 73.3700],
            [54.9700, 73.3700],
            [54.9700, 73.2800]
        ]
    },
    "Советский": {
        name: "Советский район",
        center: [54.9500, 73.3800],
        coordinates: [
            [54.9700, 73.3400],
            [54.9700, 73.4200],
            [54.9300, 73.4200],
            [54.9300, 73.3400]
        ]
    },
    "Кировский": {
        name: "Кировский район",
        center: [54.9200, 73.4300],
        coordinates: [
            [54.9400, 73.4000],
            [54.9400, 73.4600],
            [54.9000, 73.4600],
            [54.9000, 73.4000]
        ]
    },
    "Ленинский": {
        name: "Ленинский район",
        center: [55.0300, 73.3500],
        coordinates: [
            [55.0500, 73.3200],
            [55.0500, 73.3800],
            [55.0100, 73.3800],
            [55.0100, 73.3200]
        ]
    },
    "Октябрьский": {
        name: "Октябрьский район",
        center: [54.9700, 73.4800],
        coordinates: [
            [54.9900, 73.4500],
            [54.9900, 73.5100],
            [54.9500, 73.5100],
            [54.9500, 73.4500]
        ]
    }
};

// API конфигурация для Production
// Укажите здесь URL вашего backend API (например, Heroku, Vercel, Railway)
const API_CONFIG = {
    // Замените на ваш backend URL после деплоя
    baseUrl: 'https://your-backend-api.herokuapp.com', // TODO: Обновить после деплоя backend
    endpoints: {
        coefficients: '/api/coefficients',
        district: '/api/district',
        monitor: '/api/monitor'
    },
    updateInterval: 30000, // 30 секунд
    useMockData: true // Включить mock данные, если API недоступен
};

// Цветовая схема для коэффициентов
const COLOR_SCHEME = {
    ranges: [
        { min: 0, max: 1.2, color: '#22c55e', label: 'Низкий спрос' },
        { min: 1.2, max: 1.5, color: '#84cc16', label: 'Нормальный спрос' },
        { min: 1.5, max: 1.8, color: '#eab308', label: 'Повышенный спрос' },
        { min: 1.8, max: 2.0, color: '#f97316', label: 'Высокий спрос' },
        { min: 2.0, max: 5.0, color: '#ef4444', label: 'Очень высокий спрос' }
    ]
};

// Получить цвет по коэффициенту
function getColorByCoefficient(coef) {
    for (let range of COLOR_SCHEME.ranges) {
        if (coef >= range.min && coef < range.max) {
            return range.color;
        }
    }
    return COLOR_SCHEME.ranges[COLOR_SCHEME.ranges.length - 1].color;
}

// Получить статус по коэффициенту
function getStatusByCoefficient(coef) {
    for (let range of COLOR_SCHEME.ranges) {
        if (coef >= range.min && coef < range.max) {
            return range.label;
        }
    }
    return COLOR_SCHEME.ranges[COLOR_SCHEME.ranges.length - 1].label;
}

// Омск центр
const OMSK_CENTER = [54.9885, 73.3242];
const DEFAULT_ZOOM = 12;
