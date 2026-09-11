/**
 * MAUSAM - Mock Data Module
 * Contains all prototype weather data for 9 Indian cities
 */

const MAUSAM_DATA = {
    cities: {
        bengaluru: {
            name: "Bengaluru",
            nameLocal: "ಬೆಂಗಳೂರು",
            state: "Karnataka",
            lat: 12.97,
            lon: 77.59,
            current: {
                temp: 26.9,
                feelsLike: 27.9,
                max: 32.0,
                min: 22.7,
                humidity: 59,
                windSpeed: 4.3,
                windDirection: 225,
                windDirLabel: "SW",
                condition: "Partly Cloudy",
                conditionIcon: "⛅",
                updatedAt: "08:30 PM",
                pressure: 1012,
                visibility: 8,
                rainProbability: 45,
                uvIndex: 6
            },
            aqi: { value: 79, status: "Satisfactory", badge: "satisfactory" },
            sunrise: "06:12",
            sunset: "18:32"
        },
        chennai: {
            name: "Chennai",
            nameLocal: "சென்னை",
            state: "Tamil Nadu",
            lat: 13.08,
            lon: 80.27,
            current: {
                temp: 31.2,
                feelsLike: 35.8,
                max: 34.5,
                min: 27.1,
                humidity: 72,
                windSpeed: 12.5,
                windDirection: 180,
                windDirLabel: "S",
                condition: "Humid & Partly Cloudy",
                conditionIcon: "🌤️",
                updatedAt: "08:30 PM",
                pressure: 1008,
                visibility: 6,
                rainProbability: 65,
                uvIndex: 8
            },
            aqi: { value: 102, status: "Moderate", badge: "moderate" },
            sunrise: "06:05",
            sunset: "18:20"
        },
        coimbatore: {
            name: "Coimbatore",
            nameLocal: "கோயம்புத்தூர்",
            state: "Tamil Nadu",
            lat: 11.01,
            lon: 76.96,
            current: {
                temp: 28.5,
                feelsLike: 31.2,
                max: 33.0,
                min: 23.5,
                humidity: 65,
                windSpeed: 8.2,
                windDirection: 200,
                windDirLabel: "SSW",
                condition: "Cloudy",
                conditionIcon: "☁️",
                updatedAt: "08:30 PM",
                pressure: 1010,
                visibility: 7,
                rainProbability: 70,
                uvIndex: 5
            },
            aqi: { value: 65, status: "Satisfactory", badge: "satisfactory" },
            sunrise: "06:10",
            sunset: "18:28"
        },
        delhi: {
            name: "Delhi",
            nameLocal: "दिल्ली",
            state: "NCT of Delhi",
            lat: 28.61,
            lon: 77.23,
            current: {
                temp: 34.1,
                feelsLike: 39.5,
                max: 37.2,
                min: 26.8,
                humidity: 55,
                windSpeed: 6.7,
                windDirection: 270,
                windDirLabel: "W",
                condition: "Haze",
                conditionIcon: "🌫️",
                updatedAt: "08:30 PM",
                pressure: 1005,
                visibility: 4,
                rainProbability: 20,
                uvIndex: 9
            },
            aqi: { value: 178, status: "Poor", badge: "poor" },
            sunrise: "06:15",
            sunset: "18:40"
        },
        mumbai: {
            name: "Mumbai",
            nameLocal: "मुंबई",
            state: "Maharashtra",
            lat: 19.07,
            lon: 72.88,
            current: {
                temp: 29.3,
                feelsLike: 33.7,
                max: 31.8,
                min: 26.5,
                humidity: 78,
                windSpeed: 15.3,
                windDirection: 250,
                windDirLabel: "WSW",
                condition: "Overcast",
                conditionIcon: "☁️",
                updatedAt: "08:30 PM",
                pressure: 1006,
                visibility: 5,
                rainProbability: 80,
                uvIndex: 4
            },
            aqi: { value: 95, status: "Satisfactory", badge: "satisfactory" },
            sunrise: "06:20",
            sunset: "18:35"
        },
        kochi: {
            name: "Kochi",
            nameLocal: "കൊച്ചി",
            state: "Kerala",
            lat: 9.93,
            lon: 76.27,
            current: {
                temp: 27.8,
                feelsLike: 31.4,
                max: 30.5,
                min: 24.2,
                humidity: 82,
                windSpeed: 11.2,
                windDirection: 220,
                windDirLabel: "SW",
                condition: "Light Rain",
                conditionIcon: "🌦️",
                updatedAt: "08:30 PM",
                pressure: 1009,
                visibility: 6,
                rainProbability: 85,
                uvIndex: 3
            },
            aqi: { value: 42, status: "Good", badge: "good" },
            sunrise: "06:15",
            sunset: "18:30"
        },
        kolkata: {
            name: "Kolkata",
            nameLocal: "কলকাতা",
            state: "West Bengal",
            lat: 22.57,
            lon: 88.36,
            current: {
                temp: 32.4,
                feelsLike: 38.2,
                max: 35.1,
                min: 27.9,
                humidity: 70,
                windSpeed: 9.8,
                windDirection: 160,
                windDirLabel: "SSE",
                condition: "Thunderstorm",
                conditionIcon: "⛈️",
                updatedAt: "08:30 PM",
                pressure: 1004,
                visibility: 5,
                rainProbability: 90,
                uvIndex: 7
            },
            aqi: { value: 112, status: "Moderate", badge: "moderate" },
            sunrise: "05:50",
            sunset: "18:10"
        },
        bhubaneswar: {
            name: "Bhubaneswar",
            nameLocal: "ଭୁବନେଶ୍ୱର",
            state: "Odisha",
            lat: 20.30,
            lon: 85.82,
            current: {
                temp: 30.8,
                feelsLike: 36.1,
                max: 33.5,
                min: 26.3,
                humidity: 75,
                windSpeed: 13.4,
                windDirection: 195,
                windDirLabel: "SSW",
                condition: "Partly Cloudy",
                conditionIcon: "⛅",
                updatedAt: "08:30 PM",
                pressure: 1007,
                visibility: 7,
                rainProbability: 55,
                uvIndex: 7
            },
            aqi: { value: 88, status: "Satisfactory", badge: "satisfactory" },
            sunrise: "05:45",
            sunset: "18:00"
        },
        hyderabad: {
            name: "Hyderabad",
            nameLocal: "హైదరాబాద్",
            state: "Telangana",
            lat: 17.38,
            lon: 78.49,
            current: {
                temp: 29.6,
                feelsLike: 33.4,
                max: 33.2,
                min: 24.1,
                humidity: 62,
                windSpeed: 7.5,
                windDirection: 240,
                windDirLabel: "WSW",
                condition: "Partly Cloudy",
                conditionIcon: "⛅",
                updatedAt: "08:30 PM",
                pressure: 1010,
                visibility: 9,
                rainProbability: 35,
                uvIndex: 7
            },
            aqi: { value: 92, status: "Satisfactory", badge: "satisfactory" },
            sunrise: "06:05",
            sunset: "18:25"
        }
    },

    // 3-hourly forecast data
    hourlyForecast: {
        default: [
            { date: "11 Sep", time: "20:30", icon: "☁️", condition: "Overcast Sky", temp: 27.2, humidity: 47 },
            { date: "11 Sep", time: "23:30", icon: "☁️", condition: "Overcast Sky", temp: 24.8, humidity: 58 },
            { date: "12 Sep", time: "02:30", icon: "☁️", condition: "Overcast Sky", temp: 22.2, humidity: 71 },
            { date: "12 Sep", time: "05:30", icon: "🌤️", condition: "Partly Cloudy", temp: 21.8, humidity: 75 },
            { date: "12 Sep", time: "08:30", icon: "🌤️", condition: "Partly Cloudy", temp: 24.5, humidity: 65 },
            { date: "12 Sep", time: "11:30", icon: "⛅", condition: "Cloudy", temp: 28.3, humidity: 52 },
            { date: "12 Sep", time: "14:30", icon: "🌦️", condition: "Light Rain", temp: 30.1, humidity: 58 },
            { date: "12 Sep", time: "17:30", icon: "🌧️", condition: "Rain", temp: 27.5, humidity: 72 }
        ],
        rain: [
            { date: "11 Sep", time: "20:30", icon: "🌧️", condition: "Rain", temp: 25.2, humidity: 78 },
            { date: "11 Sep", time: "23:30", icon: "🌧️", condition: "Heavy Rain", temp: 23.8, humidity: 85 },
            { date: "12 Sep", time: "02:30", icon: "⛈️", condition: "Thunderstorm", temp: 22.5, humidity: 88 },
            { date: "12 Sep", time: "05:30", icon: "🌧️", condition: "Light Rain", temp: 22.0, humidity: 82 },
            { date: "12 Sep", time: "08:30", icon: "☁️", condition: "Overcast", temp: 24.0, humidity: 72 },
            { date: "12 Sep", time: "11:30", icon: "🌤️", condition: "Partly Cloudy", temp: 27.5, humidity: 60 },
            { date: "12 Sep", time: "14:30", icon: "⛅", condition: "Cloudy", temp: 29.0, humidity: 55 },
            { date: "12 Sep", time: "17:30", icon: "🌧️", condition: "Light Rain", temp: 26.5, humidity: 70 }
        ]
    },

    // 7-day forecast
    weeklyForecast: {
        default: [
            { date: "11/09", day: "Today", icon: "⛅", min: 22.0, max: 31.0, condition: "Partly Cloudy" },
            { date: "12/09", day: "Saturday", icon: "🌧️", min: 22.0, max: 32.0, condition: "Rain" },
            { date: "13/09", day: "Sunday", icon: "🌧️", min: 21.0, max: 30.0, condition: "Rain" },
            { date: "14/09", day: "Monday", icon: "☁️", min: 20.0, max: 30.0, condition: "Cloudy" },
            { date: "15/09", day: "Tuesday", icon: "🌧️", min: 21.0, max: 31.0, condition: "Light Rain" },
            { date: "16/09", day: "Wednesday", icon: "🌧️", min: 21.0, max: 31.0, condition: "Rain" },
            { date: "17/09", day: "Thursday", icon: "🌤️", min: 21.0, max: 31.0, condition: "Partly Cloudy" }
        ]
    },

    // Weather alerts
    alerts: {
        bengaluru: [
            {
                id: "alert-1",
                type: "weather",
                severity: "safe",
                title: "Bangalore Urban",
                icon: "📍",
                status: "No Weather Warning",
                statusIcon: "⚠️",
                issueDate: "2026-09-11 1900 Hours",
                validTill: "2026-09-11 2200 Hours",
                badge: "NO WARNING (NO ACTION)"
            }
        ],
        chennai: [
            {
                id: "alert-2",
                type: "weather",
                severity: "warning",
                title: "Chennai District",
                icon: "📍",
                status: "Heavy Rainfall Expected",
                statusIcon: "🌧️",
                issueDate: "2026-09-11 1400 Hours",
                validTill: "2026-09-12 0800 Hours",
                badge: "BE PREPARED"
            }
        ],
        delhi: [
            {
                id: "alert-3",
                type: "air",
                severity: "warning",
                title: "Delhi NCR",
                icon: "💨",
                status: "AQI has deteriorated to Poor levels",
                statusIcon: "⚠️",
                issueDate: "2026-09-11 1200 Hours",
                validTill: "2026-09-12 1200 Hours",
                badge: "LIMIT OUTDOOR ACTIVITY"
            }
        ],
        mumbai: [
            {
                id: "alert-4",
                type: "weather",
                severity: "severe",
                title: "Mumbai",
                icon: "⛈️",
                status: "Severe Thunderstorm Warning",
                statusIcon: "⛈️",
                issueDate: "2026-09-11 1600 Hours",
                validTill: "2026-09-12 0200 Hours",
                badge: "TAKE PRECAUTIONS"
            }
        ],
        kolkata: [
            {
                id: "alert-5",
                type: "weather",
                severity: "severe",
                title: "Kolkata",
                icon: "⛈️",
                status: "Severe Thunderstorm with Heavy Rain",
                statusIcon: "⛈️",
                issueDate: "2026-09-11 1500 Hours",
                validTill: "2026-09-12 0600 Hours",
                badge: "STAY INDOORS"
            }
        ],
        kochi: [
            {
                id: "alert-6",
                type: "marine",
                severity: "warning",
                title: "Kerala Coast",
                icon: "🌊",
                status: "High Wave Alert",
                statusIcon: "🌊",
                issueDate: "2026-09-11 1000 Hours",
                validTill: "2026-09-12 1000 Hours",
                badge: "AVOID FISHING"
            }
        ],
        coimbatore: [
            {
                id: "alert-7",
                type: "weather",
                severity: "info",
                title: "Coimbatore",
                icon: "🌧️",
                status: "Moderate Rain Expected",
                statusIcon: "🌧️",
                issueDate: "2026-09-11 1800 Hours",
                validTill: "2026-09-12 1200 Hours",
                badge: "ADVISORY"
            }
        ],
        bhubaneswar: [
            {
                id: "alert-8",
                type: "weather",
                severity: "warning",
                title: "Odisha Coast",
                icon: "🌀",
                status: "Cyclone Watch",
                statusIcon: "🌀",
                issueDate: "2026-09-11 0800 Hours",
                validTill: "2026-09-13 0800 Hours",
                badge: "MONITOR CLOSELY"
            }
        ],
        hyderabad: [
            {
                id: "alert-9",
                type: "weather",
                severity: "safe",
                title: "Hyderabad",
                icon: "📍",
                status: "No Weather Warning",
                statusIcon: "⚠️",
                issueDate: "2026-09-11 1900 Hours",
                validTill: "2026-09-11 2200 Hours",
                badge: "NO WARNING (NO ACTION)"
            }
        ]
    },

    // Agriculture advisory
    agriculture: {
        default: {
            title: "Agriculture Advisory",
            icon: "🌱",
            rainfall: "Rain expected this afternoon",
            advisory: "Delay pesticide spray. Ensure proper drainage in fields.",
            irrigation: "Avoid irrigation for next 24 hours",
            cropAdvisory: "Harvest mature crops before rainfall"
        },
        heavyRain: {
            title: "Agriculture Advisory",
            icon: "🌱",
            rainfall: "Heavy rainfall expected in next 6 hours",
            advisory: "Postpone all field activities. Ensure crop protection.",
            irrigation: "Stop all irrigation. Check drainage systems.",
            cropAdvisory: "Protect harvested crops from water damage"
        }
    },

    // Marine data
    marine: {
        default: {
            title: "Marine Conditions",
            icon: "🌊",
            waveHeight: "1.2m",
            waveDirection: "SW",
            seaState: "Slight",
            windSpeed: "12 km/h",
            visibility: "6 km",
            advisory: "Safe for small fishing boats near shore"
        },
        rough: {
            title: "Marine Conditions",
            icon: "🌊",
            waveHeight: "3.5m",
            waveDirection: "W",
            seaState: "Rough",
            windSpeed: "28 km/h",
            visibility: "3 km",
            advisory: "Avoid going out to sea. Fishermen advised to stay ashore"
        }
    },

    // Available cities for selection
    availableCities: [
        { id: "bengaluru", name: "Bengaluru", state: "Karnataka" },
        { id: "chennai", name: "Chennai", state: "Tamil Nadu" },
        { id: "coimbatore", name: "Coimbatore", state: "Tamil Nadu" },
        { id: "delhi", name: "Delhi", state: "Delhi" },
        { id: "mumbai", name: "Mumbai", state: "Maharashtra" },
        { id: "kochi", name: "Kochi", state: "Kerala" },
        { id: "kolkata", name: "Kolkata", state: "West Bengal" },
        { id: "bhubaneswar", name: "Bhubaneswar", state: "Odisha" },
        { id: "hyderabad", name: "Hyderabad", state: "Telangana" }
    ],

    // Simulated map locations
    mapLocations: [
        { name: "Bengaluru", x: "45%", y: "60%" },
        { name: "Chennai", x: "65%", y: "55%" },
        { name: "Delhi", x: "42%", y: "15%" },
        { name: "Mumbai", x: "25%", y: "45%" },
        { name: "Kolkata", x: "72%", y: "35%" },
        { name: "Kochi", x: "40%", y: "80%" },
        { name: "Hyderabad", x: "50%", y: "50%" },
        { name: "Bhubaneswar", x: "65%", y: "40%" }
    ],

    // Notifications
    notifications: [
        { type: "severe", icon: "⛈️", title: "Severe Thunderstorm", message: "Heavy rainfall expected in your area this evening", time: "2 hours ago" },
        { type: "warning", icon: "🌧️", title: "Rain Alert", message: "Rain likely in the next 2 hours", time: "4 hours ago" },
        { type: "info", icon: "🌊", title: "Marine Advisory", message: "High waves expected along the coast", time: "6 hours ago" },
        { type: "info", icon: "💨", title: "AQI Update", message: "Air quality has improved to satisfactory levels", time: "8 hours ago" },
        { type: "warning", icon: "🌡️", title: "Heat Advisory", titleKey: "heatAdvisory", message: "High temperatures expected tomorrow", time: "1 day ago" }
    ]
};
