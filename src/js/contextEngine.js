/**
 * MAUSAM - Context Engine Module
 * Calculates priority scores for homepage cards based on user context
 */
const MAUSAMContextEngine = {
    // Calculate priority score for a card given current context
    calculatePriority(cardId, context) {
        const { timeOfDay, activity } = context;
        const weather = MAUSAMWeatherService.getCurrentWeather(MAUSAM.state.currentCity);
        const alerts = MAUSAMWeatherService.getAlerts(MAUSAM.state.currentCity);
        const aqi = weather.aqi;
        let score = 0;

        // Base priority (all cards get some baseline)
        const basePriority = {
            'weather-main': 50,
            'ask-mausam': 45,
            'alert': 40,
            'aqi': 30,
            'hourly-forecast': 35,
            'agriculture': 20,
            'marine': 15,
            'services': 25,
            'weather-warning': 35,
            '7day-forecast': 30,
            'dual-location': 20
        };
        score += basePriority[cardId] || 20;

        // Time-based adjustments
        if (timeOfDay === 'morning') {
            if (cardId === 'aqi') score += 4;          // AQI important in morning
            if (cardId === 'weather-main') score += 3;
            if (cardId === 'hourly-forecast') score += 2;
        } else if (timeOfDay === 'afternoon') {
            if (cardId === 'aqi') score += 3;
            if (cardId === 'weather-main') score += 2;
            if (cardId === 'agriculture') score += 3;
        } else if (timeOfDay === 'evening') {
            if (cardId === 'alert') score += 4;
            if (cardId === 'weather-warning') score += 3;
            if (cardId === 'hourly-forecast') score += 3;
        } else if (timeOfDay === 'night') {
            if (cardId === 'alert') score += 5;
            if (cardId === 'weather-main') score += 1;
            if (cardId === 'hourly-forecast') score += 4;
        }

        // Activity-based adjustments
        if (activity === 'farm') {
            if (cardId === 'agriculture') score += 15;
            if (cardId === 'weather-warning') score += 8;
            if (cardId === 'hourly-forecast') score += 5;
            if (cardId === 'alert') score += 6;
            if (cardId === 'dual-location') score += 8;
        } else if (activity === 'marine') {
            if (cardId === 'marine') score += 20;
            if (cardId === 'alert') score += 8;
            if (cardId === 'weather-warning') score += 5;
        } else if (activity === 'commute') {
            if (cardId === 'alert') score += 8;
            if (cardId === 'weather-warning') score += 6;
            if (cardId === 'hourly-forecast') score += 5;
            if (cardId === 'weather-main') score += 3;
        } else if (activity === 'outdoor') {
            if (cardId === 'aqi') score += 10;
            if (cardId === 'weather-main') score += 5;
            if (cardId === 'hourly-forecast') score += 3;
        } else if (activity === 'travel') {
            if (cardId === '7day-forecast') score += 10;
            if (cardId === 'alert') score += 6;
            if (cardId === 'dual-location') score += 5;
        }

        // Weather-condition-based adjustments
        if (aqi.value > 150 && cardId === 'aqi') score += 8;
        if (aqi.value > 200 && cardId === 'aqi') score += 12;

        const hasSevereAlert = alerts.some(a => a.severity === 'severe');
        const hasWarning = alerts.some(a => a.severity === 'warning');

        if (hasSevereAlert) {
            if (cardId === 'alert') score += 10;
            if (cardId === 'weather-warning') score += 8;
        } else if (hasWarning) {
            if (cardId === 'alert') score += 5;
            if (cardId === 'weather-warning') score += 4;
        }

        if (weather.current.rainProbability > 60) {
            if (cardId === 'hourly-forecast') score += 4;
            if (cardId === 'alert') score += 2;
        }

        return score;
    },

    // Get sorted card order for current context
    getCardOrder(context) {
        const cards = [
            'alert', 'weather-main', 'aqi', 'ask-mausam',
            'hourly-forecast', 'services', 'agriculture',
            'marine', 'weather-warning', 'dual-location', '7day-forecast'
        ];
        const scores = cards.map(id => ({
            id,
            score: this.calculatePriority(id, context)
        }));
        scores.sort((a, b) => b.score - a.score);
        return scores;
    },

    // Get context description for demo
    getContextDescription(context) {
        const key = `context.${context.activity}.${context.timeOfDay}`;
        const desc = t(key);
        if (desc !== key) return desc;
        return t('context.general.morning');
    }
};
