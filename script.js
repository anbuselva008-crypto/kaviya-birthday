// ── Auth config ──────────────────────────────────────────────
const SECRET = 'jalakkari';

// ── DOM references ───────────────────────────────────────────
const input      = document.getElementById('nicknameInput');
const unlockBtn  = document.getElementById('unlockBtn');
const errorMsg   = document.getElementById('errorMsg');
const successMsg = document.getElementById('successMsg');
const card       = document.querySelector('.glass-card');
const bgMusic    = document.getElementById('bgMusic');

let musicStarted = false;

// ── Music helper ─────────────────────────────────────────────
function startMusic() {
    if (!musicStarted) {
        bgMusic.volume = 0.3;
        bgMusic.play().catch(() => {});
        musicStarted = true;
    }
}

// ── Validate & redirect ──────────────────────────────────────
function checkPassword() {
    startMusic();

    const value = input.value.trim().toLowerCase();

    if (!value) {
        showError();
        return;
    }

    if (value === SECRET) {
        onSuccess();
    } else {
        onError();
    }
}

function onSuccess() {
    // Hide error, show warm welcome
    hideError();
    successMsg.textContent = 'Welcome, Jalakkari 💗';
    successMsg.style.opacity = '1';
    unlockBtn.disabled = true;
    input.disabled = true;

    setTimeout(() => {
        document.body.classList.add('success');
        setTimeout(() => {
            console.log("Navigating to happybday-main/happybday-main/second-page.html...");
            window.location.href = 'happybday-main/happybday-main/second-page.html';
        }, 1000);
    }, 1000);
}

function onError() {
    hideSuccess();
    errorMsg.style.opacity = '1';

    // Shake only the input field
    input.classList.remove('shake');
    void input.offsetWidth; // force reflow to restart animation
    input.classList.add('shake');

    setTimeout(() => {
        input.classList.remove('shake');
        errorMsg.style.opacity = '0';
        input.value = '';
        input.focus();
    }, 1800);
}

function showError() {
    onError();
}

function hideError() {
    errorMsg.style.opacity = '0';
}

function hideSuccess() {
    successMsg.style.opacity = '0';
}

// ── Event listeners ──────────────────────────────────────────
unlockBtn.addEventListener('click', checkPassword);

input.addEventListener('keydown', (e) => {
    startMusic();
    hideError();
    hideSuccess();
    if (e.key === 'Enter') checkPassword();
});

input.addEventListener('focus', startMusic);

// ── Animated background particles ────────────────────────────
const particlesContainer = document.getElementById('particles');
for (let i = 0; i < 40; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const size = Math.random() * 8 + 4;
    particle.style.width  = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left   = `${Math.random() * 100}vw`;
    particle.style.top    = `${Math.random() * 100 + 100}vh`;
    particle.style.animationDuration = `${Math.random() * 10 + 15}s`;
    particle.style.animationDelay    = `${Math.random() * 5}s`;

    particlesContainer.appendChild(particle);
}
