/**
 * MAUSAM - Ask MAUSAM Module
 * Voice/text assistant with contextual weather responses
 */
const MAUSAMAskMausam = {
    initialized: false,
    isRecording: false,

    demoQuestions: {
        en: "Will it rain today?",
        hi: "आज बारिश होगी क्या?",
        kn: "ಇವತ್ತು ಮಳೆ ಬರುತ್ತಾ?",
        ml: "നാളെ മഴ പെയ്യുമോ?",
        te: "ఈ రోజు వర్షం పడుతుందా?",
        ta: "இன்று மழை பெய்யுமா?",
        mr: "आज पाऊस पडेल का?",
        bn: "আজ বৃষ্টি হবে কি?",
        or: "ଆଜି ବର୍ଷା ହେବ କି?",
        ur: "کیا آج بارش ہوگی؟"
    },

    // Keyword patterns for question understanding
    keywords: {
        rain: ['rain', 'barish', 'baris', 'varsha', 'male', 'maaze', 'bristi', 'barsa', 'barsh', 'मळे', 'ಮಳೆ', 'मल्ले', 'മഴ', 'వర్షం', 'மழை', 'पाऊस', 'বৃষ্টি', 'ବର୍ଷା', 'بارش', 'मळई', 'rain!', 'मले', 'male!', 'मळे!', 'mauzam', 'barish!', 'मले!', 'ಮಳೆ!', 'മഴ!', 'వర్షం!', 'மழை!', 'पाऊस!', 'বৃষ্টি!', 'ବର୍ଷା!', 'بارش!'],
        temp: ['temperature', 'hot', 'cold', 'garmi', 'thand', 'temp', 'उष्णता', 'बिसिल', 'गरम', 'चूड', 'ചൂട്', 'వేడి', 'வெப்பம்', 'उष्णता!', 'गर्मी', 'ठंड', 'গরম', 'ঠান্ডা', 'ଗରମ', 'گرمی', 'வெப்ப'],
        wind: ['wind', 'hava', 'gali', 'ಗಾಳಿ', 'हवा', 'കാറ്റ്', 'గాలి', 'காற்று', 'वारा', 'বাতাস', 'ପବନ', 'ہوا', 'कमाल'],
        aqi: ['aqi', 'pollution', 'air', 'quality', 'प्रदूषण', 'ವಾಯು', 'वायु', 'വായു', 'గాలి', 'காற்று', 'हवा', 'বায়ু', 'ବାୟୁ', 'ہوا'],
        tomorrow: ['tomorrow', 'kal', 'naale', 'नाळे', 'कल', 'नल', 'നാളെ', 'రేపు', 'நாளை', 'उद्या', 'আগামী', 'ଆସନ୍ତାକାଲି', 'کل'],
        today: ['today', 'aaj', 'ivattu', 'आज', 'ಇವತ್ತು', 'आजच', 'ഇന്ന്', 'ఈ రోజు', 'இன்று', 'आज!', 'আজ', 'ଆଜି', 'آج'],
        marine: ['sea', 'fish', 'marine', 'fishing', 'samudra', 'ಸಮುದ್ರ', 'समुद्र', 'കടൽ', 'సముద్రం', 'கடல்', 'समुद्र!', 'সমুদ্র', 'ସମୁଦ୍ର', 'سمندر'],
        farm: ['farm', 'crop', 'agriculture', 'kheti', 'sheti', 'beeku', 'खेती', 'ಬೆಳೆ', 'शेती', 'കൃഷി', 'వ్యవసాయం', 'விவசாயம்', 'फार्म', 'ফসল', 'ଚାଷ', 'کھیتی']
    },

    init() {
        const container = document.getElementById('ask-mausam-container');
        if (!container) return;
        const lang = MAUSAM.state.language || 'en';
        const demoQ = this.demoQuestions[lang] || this.demoQuestions.en;

        container.innerHTML = `
            <div class="ask-mausam-header">
                <button class="ask-back" onclick="MAUSAMRouter.closeOverlay('overlay-ask-mausam')">←</button>
                <div>
                    <h2>🎙️ ${t('ask.title')}</h2>
                    <div style="font-size:12px;color:var(--text-muted)">${t('ask.subtitle')}</div>
                </div>
            </div>
            <div class="ask-mausam-body">
                <div class="ask-chat-area" id="ask-chat-area">
                    <div class="ask-message assistant">
                        ${this.getWelcomeMessage()}
                    </div>
                </div>
                <div class="ask-demo-questions">
                    <div class="ask-demo-title">💡 Try asking:</div>
                    <button class="ask-demo-q" onclick="MAUSAMAskMausam.askDemoQuestion()">"${demoQ}"</button>
                </div>
                <div class="ask-input-area">
                    <button class="ask-mic-btn" id="ask-mic-btn" onclick="MAUSAMAskMausam.toggleMic()">🎤</button>
                    <input type="text" class="ask-text-input" id="ask-text-input"
                        placeholder="${t('ask.placeholder')}"
                        onkeypress="if(event.key==='Enter')MAUSAMAskMausam.submitText()">
                    <button class="ask-send-btn" onclick="MAUSAMAskMausam.submitText()">➤</button>
                </div>
            </div>`;
        this.initialized = true;
    },

    getWelcomeMessage() {
        const lang = MAUSAM.state.language || 'en';
        const messages = {
            en: "👋 Hello! I'm your MAUSAM assistant. Ask me about weather, rain, temperature, wind, air quality — in your own language!",
            hi: "👋 नमस्ते! मैं आपका MAUSAM सहायक हूँ। मुझसे मौसम, बारिश, तापमान, हवा, वायु गुणवत्ता के बारे में पूछें — अपनी भाषा में!",
            kn: "👋 ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ MAUSAM ಸಹಾಯಕ. ಹವಾಮಾನ, ಮಳೆ, ತಾಪಮಾನ, ಗಾಳಿ, ವಾಯು ಗುಣಮಟ್ಟ ಬಗ್ಗೆ ಕೇಳಿ — ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ!",
            ml: "👋 നമസ്കാരം! ഞാൻ നിങ്ങളുടെ MAUSAM സഹായി. കാലാവസ്ഥ, മഴ, താപനില, കാറ്റ്, വായു നിലവാരം എന്നിവയെക്കുറിച്ച് ചോദിക്കൂ — നിങ്ങളുടെ ഭാഷയിൽ!",
            te: "👋 నమస్కారం! నేను మీ MAUSAM సహాయకుడను. వాతావరణం, వర్షం, ఉష్ణోగ్రత, గాలి, గాలి నాణ్యత గురించి అడగండి — మీ భాషలో!",
            ta: "👋 வணக்கம்! நான் உங்கள் MAUSAM உதவியாளர். வானிலை, மழை, வெப்பநிலை, காற்று, காற்று தரம் பற்றி கேளுங்கள் — உங்கள் மொழியில்!",
            mr: "👋 नमस्कार! मी तुमचा MAUSAM मदतनीस आहे. हवामान, पाऊस, तापमान, वारा, हवा गुणवत्ता बद्दल विचारा — तुमच्या भाषेत!",
            bn: "👋 নমস্কার! আমি আপনার MAUSAM সহকারী। আবহাওয়া, বৃষ্টি, তাপমাত্রা, বাতাস, বায়ুর গুণমান সম্পর্কে জিজ্ঞাসা করুন — আপনার ভাষায়!",
            or: "👋 ନମସ୍କାର! ମୁଁ ଆପଣଙ୍କ MAUSAM ସହାୟକ। ପାଣିପାଗ, ବର୍ଷା, ତାପମାତ୍ରା, ପବନ, ବାୟୁ ଗୁଣବତ୍ତା ବିଷୟରେ ପଚାରନ୍ତୁ — ଆପଣଙ୍କ ଭାଷାରେ!",
            ur: "👋 سلام! میں آپ کا MAUSAM معاون ہوں۔ موسم، بارش، درجہ حرارت، ہوا، ہوا کے معیار کے بارے میں پوچھیں — اپنی زبان میں!"
        };
        return messages[lang] || messages.en;
    },

    askDemoQuestion() {
        const lang = MAUSAM.state.language || 'en';
        const q = this.demoQuestions[lang] || this.demoQuestions.en;
        this.processQuestion(q);
    },

    toggleMic() {
        if (this.isRecording) {
            MAUSAMVoiceService.stopListening();
            return;
        }
        const micBtn = document.getElementById('ask-mic-btn');
        const chatArea = document.getElementById('ask-chat-area');
        if (!MAUSAMVoiceService.recognition) {
            this.addMessage('assistant', `⚠️ ${t('ask.noSupport')}`);
            return;
        }
        this.isRecording = true;
        micBtn.classList.add('recording');
        micBtn.textContent = '⏹️';
        this.addMessage('assistant', `🎙️ <em>${t('ask.listening')}</em>`, true);

        MAUSAMVoiceService.startListening(
            (result) => {
                this.removeThinking();
                this.processQuestion(result);
            },
            (status) => {
                this.isRecording = false;
                micBtn.classList.remove('recording');
                micBtn.textContent = '🎤';
                this.removeThinking();
                if (status === 'error' || status === 'noSupport') {
                    this.addMessage('assistant', `⚠️ ${t('ask.noSpeech')}`);
                }
            }
        );
    },

    submitText() {
        const input = document.getElementById('ask-text-input');
        const q = input.value.trim();
        if (!q) return;
        input.value = '';
        this.processQuestion(q);
    },

    processQuestion(question) {
        this.addMessage('user', question);
        MAUSAMStorage.addRecentQuestion(question);
        // Show thinking indicator
        this.addMessage('assistant', '💭 <em>' + t('ask.thinking') + '</em>', true);
        setTimeout(() => {
            this.removeThinking();
            const answer = this.generateAnswer(question);
            this.addMessage('assistant', answer.text, false, true);
            // Speak response if voice feedback enabled
            const prefs = MAUSAMStorage.getPreferences();
            if (prefs.voiceFeedback) {
                MAUSAMVoiceService.speak(answer.speakable || answer.text, MAUSAM.state.language);
            }
        }, 600);
    },

    addMessage(type, html, thinking = false, speakable = false) {
        const chatArea = document.getElementById('ask-chat-area');
        if (!chatArea) return;
        const div = document.createElement('div');
        div.className = `ask-message ${type}`;
        if (thinking) div.classList.add('thinking-msg');
        div.innerHTML = html;
        chatArea.appendChild(div);
        chatArea.scrollTop = chatArea.scrollHeight;
    },

    removeThinking() {
        document.querySelectorAll('.thinking-msg').forEach(m => m.remove());
    },

    detectIntent(question) {
        const q = question.toLowerCase();
        const has = (keywords) => keywords.some(k => q.includes(k.toLowerCase()));

        if (has(this.keywords.rain)) return 'rain';
        if (has(this.keywords.temp)) return 'temp';
        if (has(this.keywords.wind)) return 'wind';
        if (has(this.keywords.aqi)) return 'aqi';
        if (has(this.keywords.marine)) return 'marine';
        if (has(this.keywords.farm)) return 'farm';
        return 'general';
    },

    generateAnswer(question) {
        const city = MAUSAMWeatherService.getCurrentWeather(MAUSAM.state.currentCity);
        const intent = this.detectIntent(question);
        const lang = MAUSAM.state.language || 'en';
        const c = city.current;

        const isTomorrow = this.keywords.tomorrow.some(k => question.toLowerCase().includes(k.toLowerCase()));

        const responses = {
            rain: {
                en: c.rainProbability > 60
                    ? `Yes, there's a good chance of rain ${isTomorrow ? 'tomorrow' : 'today'} (${c.rainProbability}%). You may want to carry an umbrella! ☔`
                    : c.rainProbability > 35
                    ? `There's a slight chance of rain ${isTomorrow ? 'tomorrow' : 'today'} (${c.rainProbability}%). The sky is mostly ${c.condition.toLowerCase()}.`
                    : `No, rain is unlikely ${isTomorrow ? 'tomorrow' : 'today'} (only ${c.rainProbability}% chance). Enjoy your day! ☀️`,
                hi: c.rainProbability > 60
                    ? `हाँ, ${isTomorrow ? 'कल' : 'आज'} बारिश होने की अच्छी संभावना है (${c.rainProbability}%)। छाता ले जाना बेहतर होगा! ☔`
                    : `आज बारिश की थोड़ी संभावना है (${c.rainProbability}%)।`,
                kn: c.rainProbability > 60
                    ? `ಹೌದು, ಇಂದು ಮಳೆಯಾಗುವ ಸಾಧ್ಯತೆ ಹೆಚ್ಚು (${c.rainProbability}%)। ಛತ್ರಿ ತೆಗೆದುಕೊಳ್ಳುವುದು ಒಳ್ಳೆಯದು! ☔`
                    : `ಇಂದು ಮಳೆಯ ಸಾಧ್ಯತೆ ಕಡಿಮೆ (${c.rainProbability}%)।`,
                ml: c.rainProbability > 60
                    ? `അതെ, ഇന്ന് മഴയ്ക്ക് നല്ല സാധ്യതയുണ്ട് (${c.rainProbability}%). കുട കൊണ്ടുപോകുന്നത് നല്ലത്! ☔`
                    : `ഇന്ന് മഴയ്ക്ക് സാധ്യത കുറവാണ് (${c.rainProbability}%).`,
                ta: c.rainProbability > 60
                    ? `ஆமான், இன்று மழை பெய்யும் வாய்ப்பு அதிகம் (${c.rainProbability}%). குடை எடுத்துச் செல்வது நல்லது! ☔`
                    : `இன்று மழை வாய்ப்பு குறைவு (${c.rainProbability}%).`
            },
            temp: {
                en: `It's currently ${c.temp}°C in ${city.name}, feeling like ${c.feelsLike}°C. Today's high is ${c.max}°C and low is ${c.min}°C.`,
                hi: `${city.name} में अभी ${c.temp}°C है, ${c.feelsLike}°C जैसा महसूस होता है। आज का अधिकतम ${c.max}°C और न्यूनतम ${c.min}°C है।`,
                kn: `${city.name} ನಲ್ಲಿ ಈಗ ${c.temp}°C ಇದೆ, ${c.feelsLike}°C ಅನುಭವವಾಗುತ್ತದೆ. ಇಂದಿನ ಗರಿಷ್ಠ ${c.max}°C ಮತ್ತು ಕನಿಷ್ಠ ${c.min}°C.`,
                ml: `${city.name}-ൽ ഇപ്പോൾ ${c.temp}°C ആണ്, ${c.feelsLike}°C പോലെ തോന്നുന്നു. ഇന്നത്തെ പരമാവധി ${c.max}°C, കുറഞ്ഞത് ${c.min}°C.`,
                ta: `${city.name} இல் இப்போது ${c.temp}°C உள்ளது, ${c.feelsLike}°C போல் உணரப்படுகிறது. இன்று அதிகபட்ச ${c.max}°C, குறைந்தபட்ச ${c.min}°C.`
            },
            wind: {
                en: `Wind is blowing at ${c.windSpeed} km/h from the ${c.windDirLabel} direction in ${city.name}.`,
                hi: `${city.name} में हवा ${c.windSpeed} किमी/घंटा की गति से ${c.windDirLabel} दिशा से चल रही है।`,
                kn: `${city.name} ನಲ್ಲಿ ಗಾಳಿ ${c.windSpeed} ಕಿಮೀ/ಗಂಟೆಗೆ ${c.windDirLabel} ದಿಕ್ಕಿನಿಂದ ಬೀಸುತ್ತಿದೆ.`
            },
            aqi: {
                en: `Air quality in ${city.name} is ${city.aqi.status} (AQI ${city.aqi.value}). ${city.aqi.value > 150 ? "It's better to limit outdoor activity." : "It's safe for outdoor activities!"}`,
                hi: `${city.name} में हवा की गुणवत्ता ${city.aqi.value} (AQI) है। ${city.aqi.value > 150 ? "बाहर की गतिविधि सीमित करें।" : "बाहर की गतिविधियों के लिए सुरक्षित है!"}`
            },
            marine: {
                en: `Sea conditions near ${city.name}: ${MAUSAMWeatherService.getMarine(MAUSAM.state.currentCity).advisory}. Wave height: ${MAUSAMWeatherService.getMarine(MAUSAM.state.currentCity).waveHeight}.`,
                hi: `${city.name} के पास समुद्री स्थिति: ${MAUSAMWeatherService.getMarine(MAUSAM.state.currentCity).advisory}। लहरों की ऊंचाई: ${MAUSAMWeatherService.getMarine(MAUSAM.state.currentCity).waveHeight}।`
            },
            farm: {
                en: `Agriculture advisory for ${city.name}: ${MAUSAMWeatherService.getAgriculture(MAUSAM.state.currentCity).advisory} ${MAUSAMWeatherService.getAgriculture(MAUSAM.state.currentCity).irrigation}.`,
                hi: `${city.name} के लिए कृषि सलाह: ${MAUSAMWeatherService.getAgriculture(MAUSAM.state.currentCity).advisory}`
            },
            general: {
                en: `${city.current.conditionIcon} In ${city.name}, it's ${c.condition} at ${c.temp}°C (feels like ${c.feelsLike}°C). Humidity is ${c.humidity}% and wind is ${c.windSpeed} km/h. Rain chance is ${c.rainProbability}%.`,
                hi: `${city.current.conditionIcon} ${city.name} में ${c.condition} है, ${c.temp}°C (${c.feelsLike}°C जैसा)। नमी ${c.humidity}% है और हवा ${c.windSpeed} किमी/घंटा है। बारिश की संभावना ${c.rainProbability}% है।`,
                kn: `${city.current.conditionIcon} ${city.name} ನಲ್ಲಿ ${c.condition}, ${c.temp}°C. ಆರ್ದ್ರತೆ ${c.humidity}% ಮತ್ತು ಗಾಳಿ ${c.windSpeed} ಕಿಮೀ/ಗಂ.`,
                ml: `${city.current.conditionIcon} ${city.name}-ൽ ${c.condition}, ${c.temp}°C.`,
                ta: `${city.current.conditionIcon} ${city.name} இல் ${c.condition}, ${c.temp}°C.`
            }
        };

        const langResponses = responses[intent];
        const answer = langResponses[lang] || langResponses.en;
        return { text: answer, speakable: answer };
    }
};
