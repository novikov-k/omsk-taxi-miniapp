// Управление картой
class MapManager {
    constructor() {
        this.map = null;
        this.districtLayers = {};
        this.currentCoefficients = {};
    }

    // Инициализация карты
    init() {
        // Создаем карту
        this.map = L.map('map', {
            center: OMSK_CENTER,
            zoom: DEFAULT_ZOOM,
            zoomControl: true,
            attributionControl: false
        });

        // Добавляем тайлы OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 18,
            minZoom: 10
        }).addTo(this.map);

        // Создаем слои для районов
        this.createDistrictLayers();

        // Добавляем контрол зума в правый нижний угол
        this.map.zoomControl.setPosition('bottomleft');
    }

    // Создание слоев районов
    createDistrictLayers() {
        Object.entries(OMSK_DISTRICTS).forEach(([key, district]) => {
            // Создаем полигон района
            const polygon = L.polygon(district.coordinates, {
                color: '#3b82f6',
                fillColor: '#93c5fd',
                fillOpacity: 0.4,
                weight: 2,
                className: 'district-polygon'
            });

            // Добавляем подпись с названием района
            const label = L.marker(district.center, {
                icon: L.divIcon({
                    className: 'district-label',
                    html: `<div style="background: white; padding: 4px 8px; border-radius: 6px; font-size: 12px; font-weight: 600; box-shadow: 0 2px 4px rgba(0,0,0,0.1); white-space: nowrap;">${district.name}</div>`,
                    iconSize: [100, 30]
                }),
                interactive: false
            });

            // Обработчик клика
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
                district: district
            };
        });
    }

    // Обновление коэффициентов
    updateCoefficients(coefficients) {
        this.currentCoefficients = coefficients;

        Object.entries(coefficients).forEach(([districtKey, data]) => {
            const layer = this.districtLayers[districtKey];
            if (layer) {
                const coef = data.coefficient;
                const color = getColorByCoefficient(coef);
                
                // Обновляем цвет полигона
                layer.polygon.setStyle({
                    fillColor: color,
                    fillOpacity: 0.5 + (coef - 1.0) * 0.3, // Более высокая интенсивность при высоком коэфе
                    color: this.darkenColor(color, 20),
                    weight: 2
                });

                // Добавляем эффект пульсации для высоких коэффициентов
                if (coef >= 1.8) {
                    layer.polygon.getElement()?.classList.add('pulse');
                } else {
                    layer.polygon.getElement()?.classList.remove('pulse');
                }
            }
        });
    }

    // Затемнение цвета
    darkenColor(color, percent) {
        const num = parseInt(color.replace("#",""), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) - amt;
        const G = (num >> 8 & 0x00FF) - amt;
        const B = (num & 0x0000FF) - amt;
        return "#" + (0x1000000 + (R<255?R<1?0:R:255)*0x10000 +
            (G<255?G<1?0:G:255)*0x100 + (B<255?B<1?0:B:255))
            .toString(16).slice(1);
    }

    // Клик по району
    onDistrictClick(districtKey, district) {
        const data = this.currentCoefficients[districtKey];
        if (data) {
            window.app.showDistrictInfo(districtKey, district, data);
        }
    }

    // Анимация к району
    flyToDistrict(districtKey) {
        const layer = this.districtLayers[districtKey];
        if (layer) {
            this.map.flyTo(layer.district.center, 13, {
                duration: 1
            });
        }
    }

    // Подсветка района
    highlightDistrict(districtKey) {
        Object.keys(this.districtLayers).forEach(key => {
            const layer = this.districtLayers[key];
            if (key === districtKey) {
                layer.polygon.setStyle({ weight: 4 });
            } else {
                layer.polygon.setStyle({ weight: 2 });
            }
        });
    }
}

// CSS для пульсации
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { opacity: 0.5; }
        50% { opacity: 0.8; }
    }
    .pulse {
        animation: pulse 2s ease-in-out infinite;
    }
`;
document.head.appendChild(style);
