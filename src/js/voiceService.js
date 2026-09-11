/**
 * MAUSAM - Voice Service Module
 * Web Speech API integration for voice recognition and synthesis
 */
const MAUSAMVoiceService = {
    recognition: null,
    synthesis: window.speechSynthesis,
    isListening: false,

    init() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            this.recognition = new SpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.interimResults = false;
        }
    },

    getLanguageCode(lang) {
        const codes = {
            en: 'en-IN',
            hi: 'hi-IN',
            kn: 'kn-IN',
            ml: 'ml-IN',
            te: 'te-IN',
            ta: 'ta-IN',
            mr: 'mr-IN',
            bn: 'bn-IN',
            or: 'or-IN',
            ur: 'ur-PK'
        };
        return codes[lang] || 'en-IN';
    },

    startListening(onResult, onEnd) {
        if (!this.recognition) {
            if (onEnd) onEnd('noSupport');
            return;
        }
        this.isListening = true;
        const lang = MAUSAM.state.language || 'en';
        this.recognition.lang = this.getLanguageCode(lang);

        this.recognition.onresult = (event) => {
            const result = event.results[0][0].transcript;
            if (onResult) onResult(result);
        };

        this.recognition.onerror = (event) => {
            this.isListening = false;
            if (onEnd) onEnd('error');
        };

        this.recognition.onend = () => {
            this.isListening = false;
            if (onEnd) onEnd('ended');
        };

        try {
            this.recognition.start();
        } catch (e) {
            this.isListening = false;
            if (onEnd) onEnd('error');
        }
    },

    stopListening() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
            this.isListening = false;
        }
    },

    speak(text, lang, callback) {
        if (!this.synthesis) {
            if (callback) callback();
            return;
        }
        this.synthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = this.getLanguageCode(lang || MAUSAM.state.language || 'en');
        utterance.rate = 1.0;
        utterance.pitch = 1.0;

        // Try to find a matching voice
        const voices = this.synthesis.getVoices();
        const langCode = this.getLanguageCode(lang || MAUSAM.state.language || 'en');
        const matchingVoice = voices.find(v => v.lang === langCode) ||
                              voices.find(v => v.lang.startsWith(langCode.split('-')[0]));
        if (matchingVoice) utterance.voice = matchingVoice;

        utterance.onend = () => { if (callback) callback(); };
        utterance.onerror = () => { if (callback) callback(); };
        this.synthesis.speak(utterance);
    },

    stopSpeaking() {
        if (this.synthesis) this.synthesis.cancel();
    }
};
