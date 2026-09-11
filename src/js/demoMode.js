/**
 * MAUSAM - Demo Mode Module
 * Quick scenario presets for SIH judges to see personalization instantly
 */
const MAUSAMDemoMode = {
    presets: [
        { name: '🌱 Farm + Morning', time: 'morning', context: 'farm' },
        { name: '🚗 Commute + Evening', time: 'evening', context: 'commute' },
        { name: '🌊 Marine + Morning', time: 'morning', context: 'marine' },
        { name: '🏃 Outdoor + Afternoon', time: 'afternoon', context: 'outdoor' },
        { name: '✈️ Travel + Morning', time: 'morning', context: 'travel' },
        { name: '👤 General + Night', time: 'night', context: 'general' }
    ],

    init() {
        this.renderPresets();
    },

    renderPresets() {
        const body = document.querySelector('.demo-panel-body');
        if (!body || document.getElementById('demo-presets')) return;
        const section = document.createElement('div');
        section.className = 'demo-section';
        section.id = 'demo-presets';
        section.innerHTML = `
            <h4>Quick Scenarios</h4>
            <div class="demo-buttons" style="grid-template-columns:1fr">
                ${this.presets.map((p, i) => `
                    <button class="demo-btn" data-preset="${i}" style="text-align:left">${p.name}</button>
                `).join('')}
            </div>`;
        body.appendChild(section);

        section.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-preset]');
            if (!btn) return;
            const preset = this.presets[parseInt(btn.getAttribute('data-preset'))];
            MAUSAMPersonalization.updateContext(preset.time, preset.context);
        });
    },

    apply(index) {
        const preset = this.presets[index];
        if (preset) MAUSAMPersonalization.updateContext(preset.time, preset.context);
    }
};
