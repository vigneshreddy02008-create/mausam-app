/**
 * MAUSAM - Homepage Renderer Module
 * Dynamically renders and reorders homepage cards based on context
 */
const MAUSAMHomepageRenderer = {
    render() {
        const container = document.getElementById('home-cards');
        if (!container) return;

        const context = MAUSAMPersonalization.getContext();
        const cardOrder = MAUSAMContextEngine.getCardOrder(context);
        const cityId = MAUSAM.state.currentCity;
        const city = MAUSAMWeatherService.getCurrentWeather(cityId);
        const alerts = MAUSAMWeatherService.getAlerts(cityId);

        container.innerHTML = '';

        cardOrder.forEach((item, index) => {
            const cardHtml = this.renderCard(item.id, city, alerts, cityId);
            if (cardHtml) {
                const wrapper = document.createElement('div');
                wrapper.innerHTML = cardHtml;
                const card = wrapper.firstElementChild;
                card.style.animationDelay = `${index * 0.05}s`;
                container.appendChild(card);
            }
        });
    },

    renderCard(cardId, city, alerts, cityId) {
        const c = city.current;
        switch (cardId) {
            case 'weather-main':
                return this.renderWeatherMain(c, city);
            case 'alert':
                return this.renderAlertCard(alerts);
            case 'aqi':
                return this.renderAQI(city.aqi);
            case 'ask-mausam':
                return this.renderAskMausamCard();
            case 'hourly-forecast':
                return this.renderHourlyForecast(cityId);
            case 'services':
                return this.renderServices();
            case 'agriculture':
                return this.renderAgriculture(cityId);
            case 'marine':
                return this.renderMarine(cityId);
            case 'weather-warning':
                return this.renderWeatherWarning(alerts);
            case '7day-forecast':
                return this.render7DayForecast(cityId);
            case 'dual-location':
                return this.renderDualLocation();
            default:
                return '';
        }
    },

    renderWeatherMain(c, city) {
        const windDeg = c.windDirection || 0;
        return `
        <div class="home-card weather-main card-clickable" onclick="MAUSAMRouter.openOverlay('weather-details')">
            <div class="weather-main-top">
                <div class="weather-temp-section">
                    <div class="weather-temp">${c.temp}°C</div>
                    <div class="weather-updated">${t('weather.updatedAt')} ${c.updatedAt}</div>
                    <div class="weather-condition">${c.conditionIcon} ${c.condition}</div>
                    <div class="weather-feels-like">${t('weather.feelsLike')} ${c.feelsLike}°C</div>
                </div>
                <div class="weather-wind-section">
                    <div class="wind-compass">
                        <div class="wind-compass-bg">
                            <span class="wind-compass-label wind-compass-n">N</span>
                            <span class="wind-compass-label wind-compass-s">S</span>
                            <span class="wind-compass-label wind-compass-e">E</span>
                            <span class="wind-compass-label wind-compass-w">W</span>
                            <div class="wind-compass-needle" style="transform: translate(-50%, -100%) rotate(${windDeg}deg)"></div>
                            <div class="wind-compass-center"></div>
                        </div>
                    </div>
                    <div class="wind-speed-text">${c.windSpeed}</div>
                    <div class="wind-unit">${t('weather.kmh')}</div>
                </div>
            </div>
            <div class="weather-max-min">
                <span>${t('weather.max')} ${c.max}°C</span>
                <span>${t('weather.min')} ${c.min}°C</span>
            </div>
            <div class="weather-details-row">
                <div class="weather-detail">
                    <span class="weather-detail-icon">💧</span>
                    <span class="weather-detail-value">${c.humidity}%</span>
                </div>
            </div>
        </div>`;
    },

    renderAlertCard(alerts) {
        if (!alerts || alerts.length === 0) return '';
        const alert = alerts[0];
        return `
        <div class="home-card alert-card card-clickable ${alert.severity}" onclick="MAUSAMRouter.switchTab('alerts')">
            <div class="alert-card-header">
                <span class="alert-card-icon">${alert.icon}</span>
                <span class="alert-card-title">${alert.title}</span>
            </div>
            <div class="alert-card-body">
                <div>${alert.statusIcon} - ${alert.status}</div>
            </div>
            <div class="alert-card-footer">
                <div><strong>${t('alerts.issueDate')}</strong><br>${alert.issueDate}</div>
                <div><strong>${t('alerts.validTill')}</strong><br>${alert.validTill}</div>
            </div>
            <div class="alert-card-badge ${alert.severity}">${alert.badge}</div>
        </div>`;
    },

    renderAQI(aqi) {
        if (!aqi) return '';
        return `
        <div class="home-card" style="padding:12px 16px">
            <div class="aqi-section">
                <div>
                    <div style="display:flex;align-items:center;gap:8px">
                        <span style="font-size:20px">💨</span>
                        <span class="aqi-badge ${aqi.badge}">AQI ${aqi.value}</span>
                        <span class="aqi-status">${aqi.status}</span>
                    </div>
                    <div class="aqi-source" style="margin-top:4px">${t('aqi.source')}</div>
                </div>
            </div>
        </div>`;
    },

    renderAskMausamCard() {
        return `
        <div class="home-card ask-mausam-card card-clickable" onclick="MAUSAMRouter.openOverlay('ask-mausam')">
            <div class="ask-header">
                <div class="ask-icon">🎙️</div>
                <div>
                    <div class="ask-title">${t('ask.title')}</div>
                    <div class="ask-subtitle">${t('ask.subtitle')}</div>
                </div>
            </div>
            <button class="ask-button">🎤 ${t('ask.tapToSpeak')}</button>
        </div>`;
    },

    renderHourlyForecast(cityId) {
        const forecast = MAUSAMWeatherService.getHourlyForecast(cityId);
        const items = forecast.slice(0, 4).map(f => `
            <div class="hourly-item">
                <div class="hourly-date">${f.date}</div>
                <div class="hourly-time">${f.time}</div>
                <div class="hourly-icon">${f.icon}</div>
                <div class="hourly-condition">${f.condition}</div>
                <div class="hourly-temp">${f.temp}°C</div>
                <div class="hourly-humidity">💧 ${f.humidity}%</div>
            </div>
        `).join('');
        return `
        <div class="home-card">
            <div class="hourly-forecast">${items}</div>
            <button class="btn-view-more" onclick="MAUSAMRouter.switchTab('forecast')">
                ${t('forecast.viewMore')}
            </button>
        </div>`;
    },

    renderServices() {
        return `
        <div class="home-card" style="padding:12px">
            <div class="service-buttons">
                <button class="service-btn" onclick="MAUSAMRouter.switchTab('forecast')">
                    <span class="service-btn-icon">🌱</span>
                    <span>${t('service.agromet')}</span>
                </button>
                <button class="service-btn">
                    <span class="service-btn-icon">👥</span>
                    <span>${t('service.crowdsource')}</span>
                </button>
            </div>
        </div>`;
    },

    renderAgriculture(cityId) {
        const agri = MAUSAMWeatherService.getAgriculture(cityId);
        return `
        <div class="home-card card-clickable">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
                <span style="font-size:24px">${agri.icon}</span>
                <span style="font-size:17px;font-weight:700">${agri.title}</span>
            </div>
            <div style="font-size:13px;color:var(--text-secondary);line-height:1.6">
                <div style="margin-bottom:6px">🌧️ <strong>${t('agri.rainfall')}:</strong> ${agri.rainfall}</div>
                <div style="margin-bottom:6px">📋 <strong>${t('agri.advisory')}:</strong> ${agri.advisory}</div>
                <div style="margin-bottom:6px">💧 <strong>${t('agri.irrigation')}:</strong> ${agri.irrigation}</div>
                <div>🌾 <strong>${t('agri.crop')}:</strong> ${agri.cropAdvisory}</div>
            </div>
        </div>`;
    },

    renderMarine(cityId) {
        const marine = MAUSAMWeatherService.getMarine(cityId);
        return `
        <div class="home-card card-clickable">
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">
                <span style="font-size:24px">${marine.icon}</span>
                <span style="font-size:17px;font-weight:700">${marine.title}</span>
            </div>
            <div style="font-size:13px;color:var(--text-secondary);line-height:1.8">
                <div>🌊 ${t('marine.waveHeight')}: <strong>${marine.waveHeight}</strong></div>
                <div>🧭 ${t('marine.waveDir')}: <strong>${marine.waveDirection}</strong></div>
                <div>🌊 ${t('marine.seaState')}: <strong>${marine.seaState}</strong></div>
                <div>💨 ${t('marine.wind')}: <strong>${marine.windSpeed}</strong></div>
                <div>👁️ ${t('marine.visibility')}: <strong>${marine.visibility}</strong></div>
                <div style="margin-top:8px;padding:8px;background:rgba(255,255,255,0.08);border-radius:8px">📋 ${marine.advisory}</div>
            </div>
        </div>`;
    },

    renderWeatherWarning(alerts) {
        if (!alerts || alerts.length === 0) return '';
        const alert = alerts[0];
        const sevClass = alert.severity === 'safe' ? 'safe' : alert.severity === 'severe' ? 'severe' : 'warning';
        return `
        <div class="home-card warning-card-mausam">
            <div class="warning-header">
                <span>📍</span>
                <span>${alert.title.toUpperCase()}</span>
            </div>
            <div class="warning-status">
                <span>${alert.statusIcon}</span>
                <span>- ${alert.status}</span>
            </div>
            <div class="warning-dates">
                <div class="warning-date-box">
                    <span class="date-label">${t('warning.issueDate')}</span>
                    <span class="date-value">${alert.issueDate}</span>
                </div>
                <div class="warning-date-box">
                    <span class="date-label">${t('warning.validTill')}</span>
                    <span class="date-value">${alert.validTill}</span>
                </div>
            </div>
            <div class="warning-badge ${sevClass}">${alert.badge}</div>
        </div>`;
    },

    render7DayForecast(cityId) {
        const forecast = MAUSAMWeatherService.getWeeklyForecast(cityId);
        const days = forecast.map(f => `
            <div class="forecast-day" onclick="MAUSAMRouter.switchTab('forecast')">
                <div class="forecast-day-date">
                    <div class="date-num">${f.date}</div>
                    <div class="date-day">${f.day}</div>
                </div>
                <div class="forecast-day-icon">${f.icon}</div>
                <div class="forecast-day-temp">
                    <span class="forecast-day-min">${f.min}°</span>
                    <div class="forecast-day-bar"></div>
                    <span class="forecast-day-max">${f.max}°</span>
                </div>
                <span class="forecast-day-arrow">›</span>
            </div>
        `).join('');
        return `
        <div class="home-card">
            <div style="font-size:17px;font-weight:700;margin-bottom:12px">${t('forecast.weekly')}</div>
            <div class="forecast-7day">${days}</div>
        </div>`;
    },

    renderDualLocation() {
        const locs = MAUSAMStorage.getLocations();
        const currentCity = MAUSAM_DATA.cities[locs.current];
        const importantCity = locs.important ? MAUSAM_DATA.cities[locs.important] : null;
        if (!importantCity) return '';
        return `
        <div class="home-card" style="padding:12px 16px">
            <div style="font-size:13px;font-weight:600;color:var(--text-muted);margin-bottom:10px;text-transform:uppercase;letter-spacing:1px">📍 Dual Location</div>
            <div style="display:flex;gap:12px">
                <div style="flex:1;padding:10px;background:rgba(255,255,255,0.08);border-radius:10px;text-align:center">
                    <div style="font-size:11px;color:var(--text-muted)">📍 Current</div>
                    <div style="font-size:15px;font-weight:700;margin:4px 0">${currentCity?.name || '--'}</div>
                    <div style="font-size:20px;font-weight:800">${currentCity?.current.temp || '--'}°</div>
                </div>
                <div style="flex:1;padding:10px;background:rgba(255,255,255,0.08);border-radius:10px;text-align:center">
                    <div style="font-size:11px;color:var(--text-muted)">⭐ Important</div>
                    <div style="font-size:15px;font-weight:700;margin:4px 0">${importantCity.name}</div>
                    <div style="font-size:20px;font-weight:800">${importantCity.current.temp}°</div>
                    <div style="font-size:11px;color:var(--text-muted);margin-top:2px">🌧️ ${importantCity.current.rainProbability}% rain</div>
                </div>
            </div>
        </div>`;
    }
};
