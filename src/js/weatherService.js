/**
 * MAUSAM - Weather Service Module
 * Handles weather data retrieval from mock data
 */
const MAUSAMWeatherService = {
    getCurrentWeather(cityId) {
        return MAUSAM_DATA.cities[cityId] || MAUSAM_DATA.cities.bengaluru;
    },

    getHourlyForecast(cityId) {
        // Use rain variant for certain cities
        const rainyCities = ['mumbai', 'kolkata', 'kochi'];
        if (rainyCities.includes(cityId)) {
            return MAUSAM_DATA.hourlyForecast.rain;
        }
        return MAUSAM_DATA.hourlyForecast.default;
    },

    getWeeklyForecast(cityId) {
        return MAUSAM_DATA.weeklyForecast.default;
    },

    getAlerts(cityId) {
        return MAUSAM_DATA.alerts[cityId] || MAUSAM_DATA.alerts.bengaluru;
    },

    getAgriculture(cityId) {
        const rainyCities = ['mumbai', 'kolkata', 'kochi'];
        if (rainyCities.includes(cityId)) {
            return MAUSAM_DATA.agriculture.heavyRain;
        }
        return MAUSAM_DATA.agriculture.default;
    },

    getMarine(cityId) {
        const roughCities = ['mumbai', 'kolkata'];
        if (roughCities.includes(cityId)) {
            return MAUSAM_DATA.marine.rough;
        }
        return MAUSAM_DATA.marine.default;
    },

    getAQI(cityId) {
        const city = MAUSAM_DATA.cities[cityId];
        return city ? city.aqi : { value: 79, status: 'Satisfactory', badge: 'satisfactory' };
    },

    getWindDirection(degrees) {
        const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
        const idx = Math.round(degrees / 22.5) % 16;
        return dirs[idx];
    },

    getAQIClass(value) {
        if (value <= 50) return 'good';
        if (value <= 100) return 'satisfactory';
        if (value <= 200) return 'moderate';
        if (value <= 300) return 'poor';
        if (value <= 400) return 'very-poor';
        return 'severe';
    },

    getAQIStatus(value, lang) {
        const statuses = {
            en: ['Good', 'Satisfactory', 'Moderate', 'Poor', 'Very Poor', 'Severe'],
            hi: ['अच्छा', 'संतोषजनक', 'मध्यम', 'खराब', 'बहुत खराब', 'गंभीर']
        };
        const arr = statuses[lang] || statuses.en;
        if (value <= 50) return arr[0];
        if (value <= 100) return arr[1];
        if (value <= 200) return arr[2];
        if (value <= 300) return arr[3];
        if (value <= 400) return arr[4];
        return arr[5];
    }
};
