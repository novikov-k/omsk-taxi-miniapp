// Управление картой
class MapManager {
    constructor() {
        this.map = null;
        this.districtLayers = {};
        this.currentCoefficients = {};
        this.userMarker = null;
        this.userCircle = null;
        this.watchId = null;
    }

    // Инициализация карты
    init() {
        // Создаем карту
        this.map = L.map('map', {
            center: OMSK_CENTER,
            zoom: DEFAULT_ZOOM,
            zoomControl: true,
            attributionControl: false,
            preferCanvas: true // Улучшает производительность
        });

        // Добавляем тайлы OpenStreetMap с более красивым стилем
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 18,
            minZoom: 10,
            className: 'map-tiles'
        }).addTo(this.map);

        // Создаем слои для районов
        this.createDistrictLayers();

        // Добавляем контрол зума в правый нижний угол
        this.map.zoomControl.setPosition('bottomright');

        // Добавляем легенду
        this.addLegend();

        // Запрашиваем геолокацию пользователя
        this.initUserLocation();
    }

    // Создание слоев районов
    createDistrictLayers() {
        Object.entries(OMSK_DISTRICTS).forEach(([key, district]) => {
            // Создаем полигон района с улучшенным стилем
            const polygon = L.polygon(district.coordinates, {
                color: '#3b82f6',
                fillColor: '#93c5fd',
                fillOpacity: 0.35,
                weight: 2.5,
                opacity: 0.8,
                smoothFactor: 1.5, // Сглаживание границ
                className: 'district-polygon',
                // Добавляем анимацию при наведении
                bubblingMouseEvents: true
            });

            // Добавляем подпись с названием района
            const label = L.marker(district.center, {
                icon: L.divIcon({
                    className: 'district-label',
                    html: `
                        <div class="label-content">
                            <div class="label-name">${district.name}</div>
                            <div class="label-coef" id="label-${key}">...</div>
                        </div>
                    `,
                    iconSize: [120, 50],
                    iconAnchor: [60, 25]
                }),
                interactive: false,
                zIndexOffset: 1000
            });

            // Обработчики событий мыши для интерактивности
            polygon.on('mouseover', (e) => {
                this.onDistrictHover(key, e);
            });

            polygon.on('mouseout', (e) => {
                this.onDistrictLeave(key, e);
            });

            polygon.on('click', () => {
                this.onDistrictClick(key, district);
            });

            // Добавляем на карту
            polygon.addTo(this.map);
            label.addTo(this.map);

            // Сохраняем ссылки
            this.districtLayers[key] = {
                polygon: polygon,
                label: label,
                district: district,
                isHighlighted: false
            };
        });
    }

    // Добавление легенды
    addLegend() {
        const legend = L.control({ position: 'bottomleft' });

        legend.onAdd = function() {
            const div = L.DomUtil.create('div', 'map-legend');

            // Кнопка сворачивания/разворачивания
            const toggleBtn = document.createElement('div');
            toggleBtn.className = 'legend-toggle';
            toggleBtn.innerHTML = '📊';
            toggleBtn.onclick = function() {
                div.classList.toggle('collapsed');
                toggleBtn.innerHTML = div.classList.contains('collapsed') ? '📊' : '✕';
            };

            const content = document.createElement('div');
            content.className = 'legend-content';
            content.innerHTML = `
                <div class="legend-title">Уровень спроса</div>
                ${COLOR_SCHEME.ranges.map(range => `
                    <div class="legend-item">
                        <span class="legend-color" style="background-color: ${range.color}"></span>
                        <span class="legend-label">${range.label}</span>
                    </div>
                `).join('')}
            `;

            div.appendChild(toggleBtn);
            div.appendChild(content);

            // На мобильных устройствах легенда свернута по умолчанию
            if (window.innerWidth < 768) {
                div.classList.add('collapsed');
            }

            return div;
        };

        legend.addTo(this.map);
    }

    // Инициализация геолокации пользователя
    initUserLocation() {
        if (!navigator.geolocation) {
            console.log('Геолокация не поддерживается');
            return;
        }

        // Запрашиваем текущую позицию
        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.updateUserLocation(position.coords.latitude, position.coords.longitude, position.coords.accuracy);
            },
            (error) => {
                console.log('Ошибка получения геолокации:', error.message);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );

        // Отслеживаем изменения позиции
        this.watchId = navigator.geolocation.watchPosition(
            (position) => {
                this.updateUserLocation(position.coords.latitude, position.coords.longitude, position.coords.accuracy);
            },
            (error) => {
                console.log('Ошибка отслеживания геолокации:', error.message);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 30000
            }
        );
    }

    // Обновление позиции пользователя на карте
    updateUserLocation(lat, lon, accuracy) {
        // Удаляем старые маркеры
        if (this.userMarker) {
            this.map.removeLayer(this.userMarker);
        }
        if (this.userCircle) {
            this.map.removeLayer(this.userCircle);
        }

        // Создаем круг точности
        this.userCircle = L.circle([lat, lon], {
            radius: accuracy,
            color: '#4285F4',
            fillColor: '#4285F4',
            fillOpacity: 0.15,
            weight: 1,
            opacity: 0.3
        }).addTo(this.map);

        // Создаем маркер пользователя
        const userIcon = L.divIcon({
            className: 'user-location-marker',
            html: `
                <div class="user-marker-outer">
                    <div class="user-marker-inner"></div>
                </div>
            `,
            iconSize: [24, 24],
            iconAnchor: [12, 12]
        });

        this.userMarker = L.marker([lat, lon], {
            icon: userIcon,
            zIndexOffset: 2000
        }).addTo(this.map);

        // Добавляем popup с информацией
        this.userMarker.bindPopup(`
            <div style="text-align: center;">
                <strong>📍 Вы здесь</strong><br>
                <small>Точность: ±${Math.round(accuracy)}м</small>
            </div>
        `);
    }

    // Очистка отслеживания геолокации
    stopLocationTracking() {
        if (this.watchId) {
            navigator.geolocation.clearWatch(this.watchId);
            this.watchId = null;
        }
    }

    // Обновление коэффициентов
    updateCoefficients(coefficients) {
        this.currentCoefficients = coefficients;

        Object.entries(coefficients).forEach(([districtKey, data]) => {
            const layer = this.districtLayers[districtKey];
            if (layer) {
                const coef = data.coefficient;
                const color = getColorByCoefficient(coef);

                // Обновляем цвет полигона с плавным переходом
                const fillOpacity = 0.35 + (Math.min(coef - 1.0, 1.5) * 0.2);

                layer.polygon.setStyle({
                    fillColor: color,
                    fillOpacity: fillOpacity,
                    color: this.darkenColor(color, 25),
                    weight: layer.isHighlighted ? 4 : 2.5,
                    opacity: 0.9
                });

                // Обновляем текст на метке
                const labelElement = document.getElementById(`label-${districtKey}`);
                if (labelElement) {
                    labelElement.textContent = `${coef.toFixed(1)}x`;
                    labelElement.style.color = this.getTextColorForBackground(color);

                    // Добавляем класс для анимации
                    if (coef >= 1.8) {
                        labelElement.classList.add('high-surge');
                    } else {
                        labelElement.classList.remove('high-surge');
                    }
                }

                // Добавляем эффект пульсации для очень высоких коэффициентов
                const element = layer.polygon.getElement();
                if (element) {
                    if (coef >= 2.0) {
                        element.classList.add('pulse-strong');
                        element.classList.remove('pulse-medium');
                    } else if (coef >= 1.8) {
                        element.classList.add('pulse-medium');
                        element.classList.remove('pulse-strong');
                    } else {
                        element.classList.remove('pulse-strong', 'pulse-medium');
                    }
                }
            }
        });
    }

    // Наведение на район
    onDistrictHover(districtKey, e) {
        const layer = this.districtLayers[districtKey];
        if (layer && !layer.isHighlighted) {
            const currentStyle = layer.polygon.options;
            layer.polygon.setStyle({
                weight: 4,
                opacity: 1,
                fillOpacity: Math.min(currentStyle.fillOpacity + 0.15, 0.8)
            });

            // Показываем тултип
            const data = this.currentCoefficients[districtKey];
            if (data) {
                const status = getStatusByCoefficient(data.coefficient);
                layer.polygon.bindTooltip(`
                    <div class="custom-tooltip">
                        <strong>${layer.district.name}</strong><br>
                        Коэффициент: <strong>${data.coefficient.toFixed(1)}x</strong><br>
                        <em>${status}</em>
                    </div>
                `, {
                    className: 'leaflet-tooltip-custom',
                    direction: 'top',
                    permanent: false
                }).openTooltip(e.latlng);
            }
        }
    }

    // Уход с района
    onDistrictLeave(districtKey, e) {
        const layer = this.districtLayers[districtKey];
        if (layer && !layer.isHighlighted) {
            const currentStyle = layer.polygon.options;
            const data = this.currentCoefficients[districtKey];
            const coef = data ? data.coefficient : 1.0;
            const fillOpacity = 0.35 + (Math.min(coef - 1.0, 1.5) * 0.2);

            layer.polygon.setStyle({
                weight: 2.5,
                opacity: 0.9,
                fillOpacity: fillOpacity
            });

            layer.polygon.closeTooltip();
        }
    }

    // Клик по району
    onDistrictClick(districtKey, district) {
        const data = this.currentCoefficients[districtKey];
        if (data) {
            // Подсвечиваем выбранный район
            this.highlightDistrict(districtKey);

            // Летим к району
            this.flyToDistrict(districtKey);

            // Показываем информацию
            window.app.showDistrictInfo(districtKey, district, data);
        }
    }

    // Анимация к району
    flyToDistrict(districtKey) {
        const layer = this.districtLayers[districtKey];
        if (layer) {
            this.map.flyTo(layer.district.center, 13, {
                duration: 1.2,
                easeLinearity: 0.25
            });
        }
    }

    // Подсветка района
    highlightDistrict(districtKey) {
        Object.keys(this.districtLayers).forEach(key => {
            const layer = this.districtLayers[key];
            const data = this.currentCoefficients[key];
            const coef = data ? data.coefficient : 1.0;
            const fillOpacity = 0.35 + (Math.min(coef - 1.0, 1.5) * 0.2);

            if (key === districtKey) {
                layer.isHighlighted = true;
                layer.polygon.setStyle({
                    weight: 5,
                    opacity: 1,
                    fillOpacity: Math.min(fillOpacity + 0.2, 0.9)
                });
            } else {
                layer.isHighlighted = false;
                layer.polygon.setStyle({
                    weight: 2.5,
                    opacity: 0.7,
                    fillOpacity: fillOpacity * 0.6
                });
            }
        });
    }

    // Сброс подсветки
    resetHighlight() {
        Object.keys(this.districtLayers).forEach(key => {
            const layer = this.districtLayers[key];
            const data = this.currentCoefficients[key];
            const coef = data ? data.coefficient : 1.0;
            const fillOpacity = 0.35 + (Math.min(coef - 1.0, 1.5) * 0.2);

            layer.isHighlighted = false;
            layer.polygon.setStyle({
                weight: 2.5,
                opacity: 0.9,
                fillOpacity: fillOpacity
            });
        });
    }

    // Затемнение цвета
    darkenColor(color, percent) {
        const num = parseInt(color.replace("#",""), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.max((num >> 16) - amt, 0);
        const G = Math.max((num >> 8 & 0x00FF) - amt, 0);
        const B = Math.max((num & 0x0000FF) - amt, 0);
        return "#" + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    }

    // Определение цвета текста на основе фона
    getTextColorForBackground(bgColor) {
        // Конвертируем hex в RGB
        const hex = bgColor.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);

        // Вычисляем яркость
        const brightness = (r * 299 + g * 587 + b * 114) / 1000;

        // Возвращаем черный или белый в зависимости от яркости
        return brightness > 155 ? '#1f2937' : '#ffffff';
    }
}

// CSS стили для анимаций и улучшенного вида
const style = document.createElement('style');
style.textContent = `
    /* Анимация пульсации */
    @keyframes pulse-medium {
        0%, 100% {
            opacity: 0.6;
            transform: scale(1);
        }
        50% {
            opacity: 0.85;
            transform: scale(1.02);
        }
    }

    @keyframes pulse-strong {
        0%, 100% {
            opacity: 0.5;
            transform: scale(1);
        }
        50% {
            opacity: 0.95;
            transform: scale(1.05);
        }
    }

    .pulse-medium {
        animation: pulse-medium 2s ease-in-out infinite;
    }

    .pulse-strong {
        animation: pulse-strong 1.5s ease-in-out infinite;
    }

    /* Стили для меток районов */
    .district-label {
        background: none !important;
        border: none !important;
    }

    .label-content {
        background: rgba(255, 255, 255, 0.95);
        padding: 8px 12px;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        white-space: nowrap;
        text-align: center;
        backdrop-filter: blur(10px);
        border: 2px solid rgba(59, 130, 246, 0.3);
        transition: all 0.3s ease;
    }

    .label-name {
        color: #1f2937;
        font-size: 12px;
        margin-bottom: 2px;
    }

    .label-coef {
        color: #3b82f6;
        font-size: 16px;
        font-weight: 700;
        transition: color 0.3s ease;
    }

    .label-coef.high-surge {
        animation: pulse-text 1s ease-in-out infinite;
        color: #ef4444;
    }

    @keyframes pulse-text {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }

    /* Стили для полигонов */
    .district-polygon {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        cursor: pointer;
    }

    .district-polygon:hover {
        filter: brightness(1.1);
    }

    /* Кастомный тултип */
    .leaflet-tooltip-custom {
        background: rgba(255, 255, 255, 0.98);
        border: none;
        border-radius: 8px;
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
        padding: 12px 16px;
        font-size: 14px;
        line-height: 1.6;
        backdrop-filter: blur(10px);
    }

    .custom-tooltip {
        color: #1f2937;
    }

    .custom-tooltip strong {
        color: #3b82f6;
    }

    .custom-tooltip em {
        color: #6b7280;
        font-size: 12px;
    }

    /* Легенда карты */
    .map-legend {
        background: rgba(255, 255, 255, 0.95);
        padding: 12px 16px;
        border-radius: 10px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        font-size: 13px;
        line-height: 1.6;
        backdrop-filter: blur(10px);
        border: 2px solid rgba(59, 130, 246, 0.2);
    }

    .legend-title {
        font-weight: 700;
        margin-bottom: 8px;
        color: #1f2937;
        font-size: 14px;
    }

    .legend-item {
        display: flex;
        align-items: center;
        margin: 6px 0;
    }

    .legend-color {
        width: 24px;
        height: 16px;
        border-radius: 4px;
        margin-right: 8px;
        border: 1px solid rgba(0, 0, 0, 0.1);
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    }

    .legend-label {
        color: #374151;
        font-size: 12px;
    }

    /* Плавные переходы для тайлов карты */
    .map-tiles {
        filter: brightness(0.97) contrast(1.05);
    }

    /* Улучшенные контролы зума */
    .leaflet-control-zoom {
        border: none !important;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
        border-radius: 8px !important;
        overflow: hidden;
    }

    .leaflet-control-zoom a {
        border: none !important;
        background: rgba(255, 255, 255, 0.95) !important;
        color: #3b82f6 !important;
        font-weight: 700 !important;
        transition: all 0.2s ease !important;
    }

    .leaflet-control-zoom a:hover {
        background: #3b82f6 !important;
        color: white !important;
    }
`;
document.head.appendChild(style);
