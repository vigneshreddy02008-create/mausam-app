/**
 * MAUSAM - Storage Module
 * LocalStorage persistence for user preferences
 */

const MAUSAMStorage = {
    PREFIX: 'mausam_',

    get(key, defaultValue = null) {
        try {
            const value = localStorage.getItem(this.PREFIX + key);
            return value ? JSON.parse(value) : defaultValue;
        } catch (e) {
            return defaultValue;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(this.PREFIX + key, JSON.stringify(value));
        } catch (e) {
            console.warn('Storage write failed:', e);
        }
    },

    remove(key) {
        localStorage.removeItem(this.PREFIX + key);
    },

    clear() {
        Object.keys(localStorage)
            .filter(k => k.startsWith(this.PREFIX))
            .forEach(k => localStorage.removeItem(k));
    },

    // Convenience methods for specific data
    getLanguage() {
        return this.get('language', null);
    },

    setLanguage(lang) {
        this.set('language', lang);
    },

    getLocations() {
        return this.get('locations', {
            current: 'bengaluru',
            important: null,
            saved: []
        });
    },

    setLocations(locs) {
        this.set('locations', locs);
    },

    getPreferences() {
        return this.get('preferences', {
            fontSize: 'normal',
            highContrast: false,
            voiceFeedback: true,
            notifications: true,
            units: 'metric'
        });
    },

    setPreferences(prefs) {
        this.set('preferences', prefs);
    },

    getContext() {
        return this.get('context', {
            timeOfDay: 'afternoon',
            activity: 'general'
        });
    },

    setContext(ctx) {
        this.set('context', ctx);
    },

    getRecentQuestions() {
        return this.get('recentQuestions', []);
    },

    addRecentQuestion(q) {
        const questions = this.getRecentQuestions();
        questions.unshift(q);
        if (questions.length > 10) questions.pop();
        this.set('recentQuestions', questions);
    },

    getOnboarded() {
        return this.get('onboarded', false);
    },

    setOnboarded(val) {
        this.set('onboarded', val);
    }
};
