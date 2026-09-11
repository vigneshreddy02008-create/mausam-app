/**
 * MAUSAM - Main App Module
 * Application bootstrap, onboarding flow, and global utilities
 */
const MAUSAMApp = {
    state: {
        language: 'en',
        currentCity: 'bengaluru',
        locations: { current: 'bengaluru', important: null, saved: [] }
    },

    init() {
        // Restore state from storage
        const savedLang = MAUSAMStorage.getLanguage();
        if (savedLang) this.state.language = savedLang;

        const locs = MAUSAMStorage.getLocations();
        this.state.locations = locs;
        this.state.currentCity = locs.current;

        // Initialize modules
        MAUSAMVoiceService.init();
        MAUSAMRouter.init();
        MAUSAMPersonalization.init();
        MAUSAMDemoMode.init();

        // Start flow: splash → language → location → app (or straight to app if onboarded)
        if (MAUSAMStorage.getOnboarded()) {
            setTimeout(() => this.enterApp(), 1200);
        } else {
            setTimeout(() => this.showLanguageScreen(), 2000);
        }

        // Update date in header
        this.updateHeaderDate();
    },

    updateHeaderDate() {
        const now = new Date();
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        const el = document.getElementById('header-date');
        if (el) el.textContent = now.toLocaleDateString('en-IN', options);
    },

    showLanguageScreen() {
        MAUSAMRouter.showScreen('screen-language');
        this.renderLanguageGrid();
    },

    renderLanguageGrid() {
        const grid = document.getElementById('language-grid');
        if (!grid) return;
        grid.innerHTML = '';
        Object.values(MAUSAM_LANGUAGES).forEach(lang => {
            const btn = document.createElement('button');
            btn.className = 'lang-btn';
            btn.setAttribute('data-lang', lang.code);
            btn.innerHTML = `
                <span class="lang-btn-native">${lang.nativeName}</span>
                <span class="lang-btn-english">${lang.name}</span>`;
            btn.addEventListener('click', () => this.selectLanguage(lang.code));
            grid.appendChild(btn);
        });
        // Highlight saved selection
        if (this.state.language) {
            const btn = grid.querySelector(`[data-lang="${this.state.language}"]`);
            if (btn) btn.classList.add('selected');
        }
    },

    selectLanguage(langCode) {
        this.state.language = langCode;
        MAUSAMStorage.setLanguage(langCode);

        // Highlight selection
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('selected'));
        document.querySelector(`.lang-btn[data-lang="${langCode}"]`)?.classList.add('selected');

        // Show continue button and apply translations
        const nextBtn = document.getElementById('btn-language-next');
        if (nextBtn) {
            nextBtn.style.display = 'block';
            nextBtn.textContent = t('language.continue');
        }
        updateTranslations();
    },

    showLocationScreen() {
        MAUSAMRouter.showScreen('screen-location');
        updateTranslations();
        this.renderLocationSelects();
    },

    renderLocationSelects() {
        const cities = MAUSAM_DATA.availableCities;
        const currentSel = document.getElementById('current-location-select');
        const importantSel = document.getElementById('important-location-select');

        const options = cities.map(c =>
            `<option value="${c.id}">${c.name}, ${c.state}</option>`
        ).join('');

        currentSel.innerHTML = `
            <select onchange="MAUSAMApp.setCurrentLocation(this.value)">
                <option value="">${t('location.select')}</option>
                ${options}
            </select>`;
        importantSel.innerHTML = `
            <select onchange="MAUSAMApp.setImportantLocation(this.value)">
                <option value="">${t('location.select')}</option>
                ${options}
            </select>`;

        // Restore previous selections
        currentSel.querySelector('select').value = this.state.locations.current || '';
        importantSel.querySelector('select').value = this.state.locations.important || '';
    },

    setCurrentLocation(cityId) {
        if (!cityId) return;
        this.state.locations.current = cityId;
        this.state.currentCity = cityId;
        MAUSAMStorage.setLocations(this.state.locations);
    },

    setImportantLocation(cityId) {
        this.state.locations.important = cityId || null;
        MAUSAMStorage.setLocations(this.state.locations);
    },

    enterApp() {
        MAUSAMStorage.setOnboarded(true);
        MAUSAMRouter.showAppShell();
        updateTranslations();
        MAUSAMRouter.updateHeaderLocation();
        MAUSAMHomepageRenderer.render();
        MAUSAMVoiceService.speak(t('splash.subtitle'), this.state.language);
    },

    // ===== Global UI helpers =====

    togglePref(key, el) {
        const prefs = MAUSAMStorage.getPreferences();
        prefs[key] = !prefs[key];
        MAUSAMStorage.setPreferences(prefs);
        el.classList.toggle('active', prefs[key]);

        if (key === 'highContrast') {
            document.body.classList.toggle('high-contrast', prefs.highContrast);
        }
    },

    changeFontSize(direction) {
        const prefs = MAUSAMStorage.getPreferences();
        const sizes = ['normal', 'large', 'xlarge'];
        const currentIdx = sizes.indexOf(prefs.fontSize);
        const newIdx = Math.min(Math.max(currentIdx + direction, 0), sizes.length - 1);
        prefs.fontSize = sizes[newIdx];
        MAUSAMStorage.setPreferences(prefs);

        // Apply font size to root
        const baseSize = prefs.fontSize === 'large' ? 17 : prefs.fontSize === 'xlarge' ? 19 : 15;
        document.documentElement.style.fontSize = baseSize + 'px';

        // Update displays
        document.querySelectorAll('.font-size-preview').forEach(el => {
            el.textContent = baseSize + 'px';
        });
    },

    showToast(message) {
        // Remove existing toast
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        document.body.appendChild(toast);

        setTimeout(() => toast.remove(), 2500);
    }
};

// Wire onboarding buttons
document.getElementById('btn-language-next')?.addEventListener('click', () => MAUSAMApp.showLocationScreen());
document.getElementById('btn-location-done')?.addEventListener('click', () => MAUSAMApp.enterApp());

// Boot the app
document.addEventListener('DOMContentLoaded', () => MAUSAMApp.init());

// Expose global MAUSAM namespace for module access
window.MAUSAM = MAUSAMApp;
