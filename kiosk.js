class KioskApp {
    constructor() {
        this.defaultSettings = {
            websiteUrl: 'https://www.example.com',
            timeoutMinutes: 5,
            adminPassword: this.hashPassword('admin123'),
            brandColor: '#4CAF50',
            enableGesture: true,
            gestureCorner: 'top-right'
        };

        this.settings = this.loadSettings();
        this.inactivityTimer = null;
        this.countdownTimer = null;
        this.countdownSeconds = 30;
        this.tapCount = 0;
        this.tapTimer = null;
        this.isAdminLoggedIn = false;
        this.adminSessionTimer = null;

        this.init();
    }

    init() {
        this.applyBrandColor();
        this.loadWebsite();
        this.setupEventListeners();
        this.startInactivityTimer();
        this.setupTripleTapGesture();
        this.checkFirstRun();
    }

    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return hash.toString();
    }

    loadSettings() {
        const saved = localStorage.getItem('kioskSettings');
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error('Failed to parse settings:', e);
                return { ...this.defaultSettings };
            }
        }
        return { ...this.defaultSettings };
    }

    saveSettings() {
        localStorage.setItem('kioskSettings', JSON.stringify(this.settings));
    }

    checkFirstRun() {
        const firstRun = localStorage.getItem('kioskFirstRun');
        if (!firstRun) {
            localStorage.setItem('kioskFirstRun', 'false');
            this.saveSettings();
            alert('Welcome! Default admin password is "admin123". Please change it in the admin panel.\n\nTriple-tap the top-right corner to access admin settings.');
        }
    }

    applyBrandColor() {
        document.documentElement.style.setProperty('--brand-color', this.settings.brandColor);
    }

    loadWebsite() {
        const iframe = document.getElementById('content-frame');
        iframe.src = this.settings.websiteUrl;
    }

    setupEventListeners() {
        const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'touchmove'];
        events.forEach(event => {
            document.addEventListener(event, () => this.resetInactivityTimer(), { passive: true });
        });

        document.getElementById('continue-btn').addEventListener('click', () => this.continueSession());
        document.getElementById('close-admin').addEventListener('click', () => this.closeAdminPanel());
        document.getElementById('login-btn').addEventListener('click', () => this.handleLogin());
        document.getElementById('admin-password').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.handleLogin();
        });

        document.getElementById('timeout-duration').addEventListener('input', (e) => {
            document.getElementById('timeout-value').textContent = e.target.value;
        });

        document.getElementById('save-settings-btn').addEventListener('click', () => this.saveAdminSettings());
        document.getElementById('reset-defaults-btn').addEventListener('click', () => this.resetToDefaults());
        document.getElementById('change-password-btn').addEventListener('click', () => this.changePassword());
        document.getElementById('test-url-btn').addEventListener('click', () => this.testUrl());
    }

    setupTripleTapGesture() {
        const tapZone = document.getElementById('triple-tap-zone');
        tapZone.className = `tap-zone ${this.settings.gestureCorner}`;

        tapZone.addEventListener('click', (e) => {
            if (!this.settings.enableGesture) return;

            this.tapCount++;
            
            if (this.tapTimer) {
                clearTimeout(this.tapTimer);
            }

            if (this.tapCount === 3) {
                this.openAdminPanel();
                this.tapCount = 0;
            } else {
                this.tapTimer = setTimeout(() => {
                    this.tapCount = 0;
                }, 500);
            }
        });
    }

    startInactivityTimer() {
        this.resetInactivityTimer();
    }

    resetInactivityTimer() {
        if (this.inactivityTimer) {
            clearTimeout(this.inactivityTimer);
        }

        const timeoutMs = this.settings.timeoutMinutes * 60 * 1000;
        this.inactivityTimer = setTimeout(() => this.showInactivityModal(), timeoutMs);
    }

    showInactivityModal() {
        const modal = document.getElementById('inactivity-modal');
        modal.classList.remove('hidden');
        this.startCountdown();
    }

    startCountdown() {
        this.countdownSeconds = 30;
        document.getElementById('countdown').textContent = this.countdownSeconds;

        this.countdownTimer = setInterval(() => {
            this.countdownSeconds--;
            document.getElementById('countdown').textContent = this.countdownSeconds;

            if (this.countdownSeconds <= 0) {
                this.resetSession();
            }
        }, 1000);
    }

    continueSession() {
        const modal = document.getElementById('inactivity-modal');
        modal.classList.add('hidden');
        
        if (this.countdownTimer) {
            clearInterval(this.countdownTimer);
        }

        this.resetInactivityTimer();
    }

    resetSession() {
        if (this.countdownTimer) {
            clearInterval(this.countdownTimer);
        }

        const modal = document.getElementById('inactivity-modal');
        modal.classList.add('hidden');

        this.loadWebsite();
        this.resetInactivityTimer();
    }

    openAdminPanel() {
        const panel = document.getElementById('admin-panel');
        panel.classList.remove('hidden');
        
        if (this.isAdminLoggedIn) {
            this.showSettingsSection();
            this.startAdminSessionTimer();
        } else {
            this.showLoginSection();
        }
    }

    closeAdminPanel() {
        const panel = document.getElementById('admin-panel');
        panel.classList.add('hidden');
        this.clearAdminSessionTimer();
    }

    showLoginSection() {
        document.getElementById('login-section').classList.remove('hidden');
        document.getElementById('settings-section').classList.add('hidden');
        document.getElementById('admin-password').value = '';
        document.getElementById('login-error').classList.add('hidden');
    }

    showSettingsSection() {
        document.getElementById('login-section').classList.add('hidden');
        document.getElementById('settings-section').classList.remove('hidden');
        this.populateSettings();
    }

    handleLogin() {
        const password = document.getElementById('admin-password').value;
        const hashedPassword = this.hashPassword(password);

        if (hashedPassword === this.settings.adminPassword) {
            this.isAdminLoggedIn = true;
            this.showSettingsSection();
            this.startAdminSessionTimer();
            document.getElementById('login-error').classList.add('hidden');
        } else {
            document.getElementById('login-error').classList.remove('hidden');
        }
    }

    startAdminSessionTimer() {
        this.clearAdminSessionTimer();
        this.adminSessionTimer = setTimeout(() => {
            this.isAdminLoggedIn = false;
            this.closeAdminPanel();
            alert('Admin session timed out for security.');
        }, 2 * 60 * 1000);
    }

    clearAdminSessionTimer() {
        if (this.adminSessionTimer) {
            clearTimeout(this.adminSessionTimer);
        }
    }

    populateSettings() {
        document.getElementById('website-url').value = this.settings.websiteUrl;
        document.getElementById('timeout-duration').value = this.settings.timeoutMinutes;
        document.getElementById('timeout-value').textContent = this.settings.timeoutMinutes;
        document.getElementById('brand-color').value = this.settings.brandColor;
        document.getElementById('enable-gesture').checked = this.settings.enableGesture;
        document.getElementById('gesture-corner').value = this.settings.gestureCorner;
    }

    saveAdminSettings() {
        const url = document.getElementById('website-url').value;
        
        if (!this.isValidUrl(url)) {
            alert('Please enter a valid URL starting with http:// or https://');
            return;
        }

        this.settings.websiteUrl = url;
        this.settings.timeoutMinutes = parseInt(document.getElementById('timeout-duration').value);
        this.settings.brandColor = document.getElementById('brand-color').value;
        this.settings.enableGesture = document.getElementById('enable-gesture').checked;
        this.settings.gestureCorner = document.getElementById('gesture-corner').value;

        this.saveSettings();
        this.applyBrandColor();
        this.setupTripleTapGesture();
        this.resetInactivityTimer();

        const successMsg = document.getElementById('settings-success');
        successMsg.classList.remove('hidden');
        setTimeout(() => successMsg.classList.add('hidden'), 3000);
        
        // Refresh page after 2 seconds to apply all changes
        setTimeout(() => {
            location.reload();
        }, 2000);
    }

    changePassword() {
        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const errorMsg = document.getElementById('password-error');

        if (!newPassword || newPassword.length < 6) {
            errorMsg.textContent = 'Password must be at least 6 characters';
            errorMsg.classList.remove('hidden');
            return;
        }

        if (newPassword !== confirmPassword) {
            errorMsg.textContent = 'Passwords do not match';
            errorMsg.classList.remove('hidden');
            return;
        }

        this.settings.adminPassword = this.hashPassword(newPassword);
        this.saveSettings();

        errorMsg.classList.add('hidden');
        document.getElementById('new-password').value = '';
        document.getElementById('confirm-password').value = '';

        alert('Password changed successfully!');
    }

    testUrl() {
        const url = document.getElementById('website-url').value;
        if (this.isValidUrl(url)) {
            window.open(url, '_blank');
        } else {
            alert('Please enter a valid URL starting with http:// or https://');
        }
    }

    isValidUrl(url) {
        try {
            const urlObj = new URL(url);
            return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
        } catch (e) {
            return false;
        }
    }

    resetToDefaults() {
        if (confirm('Are you sure you want to reset all settings to defaults? This will also reset the admin password to "admin123".')) {
            this.settings = { ...this.defaultSettings };
            this.saveSettings();
            this.populateSettings();
            this.applyBrandColor();
            this.loadWebsite();
            this.setupTripleTapGesture();
            this.resetInactivityTimer();
            alert('Settings reset to defaults. Admin password is now "admin123".');
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new KioskApp();
});
