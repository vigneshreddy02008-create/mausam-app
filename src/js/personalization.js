/**
 * MAUSAM - Personalization Module
 * Manages user context state and personalization preferences
 */
const MAUSAMPersonalization = {
    init() {
        // Load saved context
        const savedCtx = MAUSAMStorage.getContext();
        this.updateContext(savedCtx.timeOfDay, savedCtx.activity, false);

        // Demo time buttons
        document.getElementById('demo-time-buttons')?.addEventListener('click', (e) => {
            const btn = e.target.closest('.demo-btn');
            if (!btn) return;
            document.querySelectorAll('#demo-time-buttons .demo-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const time = btn.getAttribute('data-time');
            const ctx = MAUSAMStorage.getContext();
            this.updateContext(time, ctx.activity);
        });

        // Demo context buttons
        document.getElementById('demo-context-buttons')?.addEventListener('click', (e) => {
            const btn = e.target.closest('.demo-btn');
            if (!btn) return;
            document.querySelectorAll('#demo-context-buttons .demo-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const context = btn.getAttribute('data-context');
            const ctx = MAUSAMStorage.getContext();
            this.updateContext(ctx.timeOfDay, context);
        });

        // Demo toggle
        document.getElementById('btn-demo-toggle')?.addEventListener('click', () => {
            const panel = document.getElementById('demo-panel');
            panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        });
        document.getElementById('btn-demo-close')?.addEventListener('click', () => {
            document.getElementById('demo-panel').style.display = 'none';
        });
    },

    updateContext(timeOfDay, activity, reRender = true) {
        const context = { timeOfDay, activity };
        MAUSAMStorage.setContext(context);

        // Update demo button states
        document.querySelectorAll('#demo-time-buttons .demo-btn').forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-time') === timeOfDay);
        });
        document.querySelectorAll('#demo-context-buttons .demo-btn').forEach(b => {
            b.classList.toggle('active', b.getAttribute('data-context') === activity);
        });

        if (reRender) {
            MAUSAMHomepageRenderer.render();
            MAUSAMApp.showToast(MAUSAMContextEngine.getContextDescription(context));
        }
    },

    getContext() {
        return MAUSAMStorage.getContext();
    }
};
