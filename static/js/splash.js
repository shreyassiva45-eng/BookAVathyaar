/* BookAVathyaar — 2.5s Kuthuvilakku Startup Splash Controller */
(function () {
    const STORAGE_KEY = 'bav_splash_seen';
    const SPLASH_DURATION_MS = 2500;
    let hideTimer = null;

    function dismissSplash() {
        const splash = document.getElementById('temple-splash');
        if (!splash) return;
        if (hideTimer) {
            clearTimeout(hideTimer);
            hideTimer = null;
        }
        splash.classList.add('is-hidden');
        try {
            sessionStorage.setItem(STORAGE_KEY, '1');
        } catch (_) {}
    }

    function playSplash(force) {
        const splash = document.getElementById('temple-splash');
        if (!splash) return;

        let alreadySeen = false;
        try {
            alreadySeen = sessionStorage.getItem(STORAGE_KEY) === '1';
        } catch (_) {}

        if (alreadySeen && !force) {
            splash.classList.add('is-hidden');
            return;
        }

        // Restart CSS animations cleanly when replayed
        if (force) {
            splash.classList.remove('is-hidden');
            const clone = splash.cloneNode(true);
            splash.parentNode.replaceChild(clone, splash);
            bindSkipButton();
        } else {
            splash.classList.remove('is-hidden');
        }

        if (hideTimer) clearTimeout(hideTimer);
        hideTimer = setTimeout(dismissSplash, SPLASH_DURATION_MS);
    }

    function bindSkipButton() {
        const skipBtn = document.getElementById('splash-skip-btn');
        if (skipBtn) {
            skipBtn.addEventListener('click', dismissSplash);
        }
    }

    // Shared toast helper across the entire app
    window.showTempleToast = function (message) {
        let toast = document.getElementById('temple-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'temple-toast';
            toast.className = 'temple-toast';
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(toast._timer);
        toast._timer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2800);
    };

    window.replayTempleSplash = function () {
        playSplash(true);
    };

    document.addEventListener('DOMContentLoaded', function () {
        bindSkipButton();
        playSplash(false);
    });
})();
