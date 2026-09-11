/**
 * MAUSAM - Router Module
 * Handles screen navigation and transitions
 */
const MAUSAMRouter = {
    currentScreen: 'splash',
    currentTab: 'home',
    history: [],

    init() {
        // Bottom nav
        document.querySelectorAll('.nav-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const screen = btn.getAttribute('data-screen');
                this.switchTab(screen);
            });
        });
        // Menu button
        document.getElementById('btn-menu')?.addEventListener('click', () => this.toggleMenu());
        document.getElementById('side-menu-overlay')?.addEventListener('click', () => this.closeMenu());
        // Search
        document.getElementById('btn-search')?.addEventListener('click', () => this.openSearch());
        document.getElementById('btn-search-back')?.addEventListener('click', () => this.closeSearch());
        // Notifications
        document.getElementById('btn-notifications')?.addEventListener('click', () => this.openNotifications());
        document.getElementById('btn-notification-close')?.addEventListener('click', () => this.closeNotifications());
        // Side menu items
        document.querySelectorAll('.side-menu-item').forEach(item => {
            item.addEventListener('click', () => {
                const action = item.getAttribute('data-action');
                this.closeMenu();
                setTimeout(() => this.openOverlay(action), 200);
            });
        });
        // Search input
        document.getElementById('search-input')?.addEventListener('input', (e) => {
            this.filterSearch(e.target.value);
        });
    },

    showScreen(id) {
        document.querySelectorAll('.screen').forEach(s => {
            s.classList.remove('active');
            s.style.display = 'none';
        });
        const el = document.getElementById(id);
        if (el) {
            el.style.display = 'flex';
            el.classList.add('active');
        }
        this.currentScreen = id;
    },

    showAppShell() {
        document.querySelectorAll('.screen').forEach(s => {
            s.classList.remove('active');
            s.style.display = 'none';
        });
        const shell = document.getElementById('app-shell');
        shell.style.display = 'flex';
        shell.classList.add('active');
        this.switchTab('home');
    },

    switchTab(tab) {
        this.currentTab = tab;
        document.querySelectorAll('.app-screen').forEach(s => s.classList.remove('active'));
        document.getElementById('screen-' + tab)?.classList.add('active');
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        document.querySelector(`.nav-item[data-screen="${tab}"]`)?.classList.add('active');
        // Scroll to top
        document.getElementById('app-content')?.scrollTo(0, 0);
    },

    toggleMenu() {
        const menu = document.getElementById('side-menu');
        menu.style.display = 'block';
    },

    closeMenu() {
        const menu = document.getElementById('side-menu');
        menu.style.display = 'none';
    },

    openSearch() {
        document.getElementById('search-panel').style.display = 'block';
        document.getElementById('search-input').value = '';
        document.getElementById('search-input').focus();
        this.filterSearch('');
    },

    closeSearch() {
        document.getElementById('search-panel').style.display = 'none';
    },

    filterSearch(query) {
        const results = document.getElementById('search-results');
        const cities = MAUSAM_DATA.availableCities;
        const filtered = query.trim()
            ? cities.filter(c => c.name.toLowerCase().includes(query.toLowerCase()) || c.state.toLowerCase().includes(query.toLowerCase()))
            : cities;
        results.innerHTML = filtered.map(c => `
            <div class="search-result-item" onclick="MAUSAMRouter.selectCity('${c.id}')">
                <span>📍</span>
                <div>
                    <div style="font-weight:600">${c.name}</div>
                    <div style="font-size:12px;color:var(--text-muted)">${c.state}</div>
                </div>
            </div>
        `).join('');
    },

    selectCity(cityId) {
        this.closeSearch();
        const locs = MAUSAMStorage.getLocations();
        locs.current = cityId;
        MAUSAMStorage.setLocations(locs);
        if (window.MAUSAM) {
            MAUSAM.state.locations = locs;
            MAUSAM.state.currentCity = cityId;
        }
        MAUSAMHomepageRenderer.render();
        this.updateHeaderLocation();
    },

    updateHeaderLocation() {
        const city = MAUSAM_DATA.cities[MAUSAM.state.currentCity];
        if (city) {
            document.getElementById('header-location-name').textContent = city.name;
            const now = new Date();
            const options = { day: 'numeric', month: 'long', year: 'numeric' };
            document.getElementById('header-date').textContent = now.toLocaleDateString('en-IN', options);
        }
    },

    openNotifications() {
        const panel = document.getElementById('notification-panel');
        const list = document.getElementById('notification-list');
        const notifs = MAUSAM_DATA.notifications;
        list.innerHTML = notifs.map(n => `
            <div class="notification-item ${n.type}">
                <div class="notification-icon">${n.icon}</div>
                <div class="notification-text">
                    <h4>${n.title}</h4>
                    <p>${n.message}</p>
                    <p style="margin-top:4px;opacity:0.6;font-size:11px">${n.time}</p>
                </div>
            </div>
        `).join('');
        panel.style.display = 'block';
    },

    closeNotifications() {
        document.getElementById('notification-panel').style.display = 'none';
    },

    openOverlay(type) {
        const id = 'overlay-' + type;
        const el = document.getElementById(id);
        if (!el) return;
        el.style.display = 'block';
        switch (type) {
            case 'ask-mausam': MAUSAMAskMausam.init(); break;
            case 'saved-locations': this.renderSavedLocations(); break;
            case 'settings': this.renderSettings(); break;
            case 'accessibility': this.renderAccessibility(); break;
            case 'about': this.renderAbout(); break;
            case 'weather-details': this.renderWeatherDetails(); break;
        }
    },

    closeOverlay(id) {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    },

    renderSavedLocations() {
        const container = document.getElementById('saved-locations-container');
        const locs = MAUSAMStorage.getLocations();
        const currentCity = MAUSAM_DATA.cities[locs.current];
        const importantCity = locs.important ? MAUSAM_DATA.cities[locs.important] : null;
        let html = `
            <div class="saved-locations-header">
                <button class="ask-back" onclick="MAUSAMRouter.closeOverlay('overlay-saved-locations')">←</button>
                <h2>${t('saved.title')}</h2>
            </div>
            <div class="saved-location-list">
                <div class="saved-location-item">
                    <div class="saved-location-icon">📍</div>
                    <div class="saved-location-info">
                        <div class="saved-location-name">${currentCity?.name || 'Unknown'}</div>
                        <div class="saved-location-type">${t('saved.current')}</div>
                    </div>
                    <div class="saved-location-temp">${currentCity?.current.temp || '--'}°</div>
                    <div class="saved-location-badge">${t('saved.current')}</div>
                </div>`;
        if (importantCity) {
            html += `
                <div class="saved-location-item">
                    <div class="saved-location-icon">⭐</div>
                    <div class="saved-location-info">
                        <div class="saved-location-name">${importantCity.name}</div>
                        <div class="saved-location-type">${t('saved.important')}</div>
                    </div>
                    <div class="saved-location-temp">${importantCity.current.temp}°</div>
                    <div class="saved-location-badge">${t('saved.important')}</div>
                </div>`;
        }
        (locs.saved || []).forEach(s => {
            const city = MAUSAM_DATA.cities[s];
            if (city) {
                html += `
                <div class="saved-location-item">
                    <div class="saved-location-icon">📌</div>
                    <div class="saved-location-info">
                        <div class="saved-location-name">${city.name}</div>
                        <div class="saved-location-type">${city.state}</div>
                    </div>
                    <div class="saved-location-temp">${city.current.temp}°</div>
                </div>`;
            }
        });
        html += `</div>
            <button class="add-location-btn" onclick="MAUSAMRouter.showAddLocationModal()">+ ${t('saved.add')}</button>`;
        container.innerHTML = html;
    },

    showAddLocationModal() {
        const cities = MAUSAM_DATA.availableCities;
        const locs = MAUSAMStorage.getLocations();
        const available = cities.filter(c => c.id !== locs.current && c.id !== locs.important && !(locs.saved || []).includes(c.id));
        if (available.length === 0) {
            MAUSAMApp.showToast('All cities already added');
            return;
        }
        const html = `
            <div class="modal-overlay" id="add-location-modal">
                <div class="modal-content">
                    <div class="modal-title">${t('saved.add')}</div>
                    <select class="modal-select" id="new-location-select">
                        ${available.map(c => `<option value="${c.id}">${c.name}, ${c.state}</option>`).join('')}
                    </select>
                    <div class="modal-actions">
                        <button class="btn-secondary" onclick="document.getElementById('add-location-modal').remove()">Cancel</button>
                        <button class="btn-primary" onclick="MAUSAMRouter.confirmAddLocation()">Add</button>
                    </div>
                </div>
            </div>`;
        document.body.insertAdjacentHTML('beforeend', html);
    },

    confirmAddLocation() {
        const sel = document.getElementById('new-location-select');
        if (!sel) return;
        const cityId = sel.value;
        const locs = MAUSAMStorage.getLocations();
        if (!locs.saved) locs.saved = [];
        if (!locs.saved.includes(cityId)) locs.saved.push(cityId);
        MAUSAMStorage.setLocations(locs);
        document.getElementById('add-location-modal')?.remove();
        this.renderSavedLocations();
        MAUSAMApp.showToast('Location added!');
    },

    renderSettings() {
        const container = document.getElementById('settings-container');
        const prefs = MAUSAMStorage.getPreferences();
        container.innerHTML = `
            <div class="settings-header">
                <button class="ask-back" onclick="MAUSAMRouter.closeOverlay('overlay-settings')">←</button>
                <h2>${t('settings.title')}</h2>
            </div>
            <div class="settings-list">
                <div class="settings-item" onclick="MAUSAMRouter.openOverlay('saved-locations'); MAUSAMRouter.closeOverlay('overlay-settings');">
                    <div class="settings-item-left">
                        <span class="settings-item-icon">📍</span>
                        <span class="settings-item-label">${t('more.savedLocations')}</span>
                    </div>
                    <span class="settings-item-arrow">›</span>
                </div>
                <div class="settings-item">
                    <div class="settings-item-left">
                        <span class="settings-item-icon">🌐</span>
                        <span class="settings-item-label">${t('settings.language')}</span>
                    </div>
                    <span class="settings-item-arrow" style="font-size:13px">${MAUSAM_LANGUAGES[MAUSAM.state.language]?.nativeName || 'English'}</span>
                </div>
                <div class="settings-item">
                    <div class="settings-item-left">
                        <span class="settings-item-icon">🔔</span>
                        <span class="settings-item-label">${t('settings.notifications')}</span>
                    </div>
                    <div class="toggle-switch ${prefs.notifications ? 'active' : ''}" onclick="MAUSAMApp.togglePref('notifications', this)"></div>
                </div>
                <div class="settings-item">
                    <div class="settings-item-left">
                        <span class="settings-item-icon">🎙️</span>
                        <span class="settings-item-label">${t('settings.voice')}</span>
                    </div>
                    <div class="toggle-switch ${prefs.voiceFeedback ? 'active' : ''}" onclick="MAUSAMApp.togglePref('voiceFeedback', this)"></div>
                </div>
                <div class="settings-item" onclick="MAUSAMRouter.openOverlay('accessibility'); MAUSAMRouter.closeOverlay('overlay-settings');">
                    <div class="settings-item-left">
                        <span class="settings-item-icon">♿</span>
                        <span class="settings-item-label">${t('settings.accessibility')}</span>
                    </div>
                    <span class="settings-item-arrow">›</span>
                </div>
                <div class="settings-item" onclick="MAUSAMRouter.openOverlay('about'); MAUSAMRouter.closeOverlay('overlay-settings');">
                    <div class="settings-item-left">
                        <span class="settings-item-icon">ℹ️</span>
                        <span class="settings-item-label">${t('settings.about')}</span>
                    </div>
                    <span class="settings-item-arrow">›</span>
                </div>
            </div>`;
    },

    renderAccessibility() {
        const container = document.getElementById('accessibility-container');
        const prefs = MAUSAMStorage.getPreferences();
        container.innerHTML = `
            <div class="accessibility-header">
                <button class="ask-back" onclick="MAUSAMRouter.closeOverlay('overlay-accessibility')">←</button>
                <h2>${t('accessibility.title')}</h2>
            </div>
            <div class="accessibility-section">
                <h3>${t('accessibility.fontSize')}</h3>
                <div class="accessibility-option">
                    <span>${t('accessibility.largeText')}</span>
                    <div class="font-size-controls">
                        <button class="font-size-btn" onclick="MAUSAMApp.changeFontSize(-1)">A-</button>
                        <span class="font-size-preview">${prefs.fontSize === 'large' ? '18px' : prefs.fontSize === 'xlarge' ? '20px' : '15px'}</span>
                        <button class="font-size-btn" onclick="MAUSAMApp.changeFontSize(1)">A+</button>
                    </div>
                </div>
            </div>
            <div class="accessibility-section">
                <h3>${t('accessibility.highContrast')}</h3>
                <div class="accessibility-option">
                    <span>${t('accessibility.highContrast')}</span>
                    <div class="toggle-switch ${prefs.highContrast ? 'active' : ''}" onclick="MAUSAMApp.togglePref('highContrast', this)"></div>
                </div>
            </div>
            <div class="accessibility-section">
                <h3>${t('accessibility.voiceFeedback')}</h3>
                <div class="accessibility-option">
                    <span>${t('accessibility.voiceFeedback')}</span>
                    <div class="toggle-switch ${prefs.voiceFeedback ? 'active' : ''}" onclick="MAUSAMApp.togglePref('voiceFeedback', this)"></div>
                </div>
            </div>`;
    },

    renderAbout() {
        const container = document.getElementById('about-container');
        container.innerHTML = `
            <div class="about-header">
                <button class="ask-back" onclick="MAUSAMRouter.closeOverlay('overlay-about')">←</button>
                <h2>${t('about.title')}</h2>
            </div>
            <div class="about-logo">
                <div class="about-icon">🌤️</div>
                <h1>MAUSAM</h1>
                <p class="about-tagline">${t('splash.subtitle')}</p>
            </div>
            <div class="about-info">
                <div class="about-info-item">
                    <span class="about-info-label">${t('about.version')}</span>
                    <span class="about-info-value">2.0.0 Personalized</span>
                </div>
                <div class="about-info-item">
                    <span class="about-info-label">${t('about.developedBy')}</span>
                    <span class="about-info-value">${t('about.imd')}</span>
                </div>
                <div class="about-info-item">
                    <span class="about-info-label">Ministry</span>
                    <span class="about-info-value">${t('about.ministry')}</span>
                </div>
                <div class="about-info-item">
                    <span class="about-info-label">Project</span>
                    <span class="about-info-value">${t('about.project')}</span>
                </div>
                <div class="about-info-item">
                    <span class="about-info-label">Problem</span>
                    <span class="about-info-value">${t('about.problem')}</span>
                </div>
            </div>`;
    },

    renderWeatherDetails() {
        const container = document.getElementById('weather-details-container');
        const city = MAUSAM_DATA.cities[MAUSAM.state.currentCity];
        if (!city) return;
        const c = city.current;
        container.innerHTML = `
            <div class="weather-details-header">
                <button class="ask-back" onclick="MAUSAMRouter.closeOverlay('overlay-weather-details')">←</button>
                <h2>Weather Details</h2>
            </div>
            <div class="details-grid">
                <div class="detail-card">
                    <div class="detail-card-icon">🌡️</div>
                    <div class="detail-card-value">${c.temp}°C</div>
                    <div class="detail-card-label">${t('weather.temp')}</div>
                </div>
                <div class="detail-card">
                    <div class="detail-card-icon">🤒</div>
                    <div class="detail-card-value">${c.feelsLike}°C</div>
                    <div class="detail-card-label">${t('weather.feelsLike')}</div>
                </div>
                <div class="detail-card">
                    <div class="detail-card-icon">💧</div>
                    <div class="detail-card-value">${c.humidity}%</div>
                    <div class="detail-card-label">${t('weather.humidity')}</div>
                </div>
                <div class="detail-card">
                    <div class="detail-card-icon">💨</div>
                    <div class="detail-card-value">${c.windSpeed} ${t('weather.kmh')}</div>
                    <div class="detail-card-label">${t('weather.wind')} ${c.windDirLabel}</div>
                </div>
                <div class="detail-card">
                    <div class="detail-card-icon">📊</div>
                    <div class="detail-card-value">${c.pressure} ${t('weather.hpa')}</div>
                    <div class="detail-card-label">${t('weather.pressure')}</div>
                </div>
                <div class="detail-card">
                    <div class="detail-card-icon">👁️</div>
                    <div class="detail-card-value">${c.visibility} ${t('weather.km')}</div>
                    <div class="detail-card-label">${t('weather.visibility')}</div>
                </div>
                <div class="detail-card">
                    <div class="detail-card-icon">🌧️</div>
                    <div class="detail-card-value">${c.rainProbability}%</div>
                    <div class="detail-card-label">${t('weather.rainProb')}</div>
                </div>
                <div class="detail-card">
                    <div class="detail-card-icon">☀️</div>
                    <div class="detail-card-value">${c.uvIndex}</div>
                    <div class="detail-card-label">${t('weather.uvIndex')}</div>
                </div>
                <div class="detail-card detail-card-wide">
                    <div class="sun-times">
                        <div class="sun-time">
                            <div class="sun-time-icon">🌅</div>
                            <div class="sun-time-value">${city.sunrise}</div>
                            <div class="sun-time-label">${t('weather.sunrise')}</div>
                        </div>
                        <div class="sun-time">
                            <div class="sun-time-icon">🌇</div>
                            <div class="sun-time-value">${city.sunset}</div>
                            <div class="sun-time-label">${t('weather.sunset')}</div>
                        </div>
                    </div>
                </div>
            </div>`;
    }
};
