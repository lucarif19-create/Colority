let currentPalette = [];
let similarPalettes = [];

// DOM Elements
const paletteGrid = document.getElementById('paletteGrid');
const similarList = document.getElementById('similarList');
const toast = document.getElementById('toast');

function hslToHex(h, s, l) {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = n => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
}

function generateHarmoniousPalette() {
    const baseHue = Math.random() * 360;
    const strategies = [
        // Analogous
        () => [0, 30, 60, -30, -60, 15].map(o => (baseHue + o + 360) % 360),
        // Complementary split
        () => [0, 150, 210, 30, 180, 330].map(o => (baseHue + o) % 360),
        // Triadic
        () => [0, 120, 240, 60, 180, 300].map(o => (baseHue + o) % 360),
        // Monochromatic
        () => [baseHue, baseHue, baseHue, baseHue, baseHue, baseHue],
    ];
    const hues = strategies[Math.floor(Math.random() * strategies.length)]();
    return hues.map((h, i) => {
        const s = 40 + Math.random() * 45;
        const l = 35 + Math.random() * 40;
        return hslToHex(h, s, l);
    });
}

function generatePalette() {
    currentPalette = generateHarmoniousPalette();
    renderPalette();
}

function generateSimilar() {
    similarPalettes = Array.from({ length: 5 }, () => generateHarmoniousPalette());
    renderSimilar();
}

function renderPalette() {
    paletteGrid.innerHTML = currentPalette.map(color => `
        <div class="palette-swatch" onclick="copyColor('${color}')">
            <div class="swatch-dot" style="background:${color}"></div>
            <span class="swatch-hex">${color}</span>
        </div>
    `).join('');
}

function renderSimilar() {
    similarList.innerHTML = similarPalettes.map((palette, i) => `
        <div class="similar-row" onclick="copyPalette(${i})">
            <div class="similar-dots">
                ${palette.map(c => `<div class="similar-dot" style="background:${c}"></div>`).join('')}
            </div>
            <button class="copy-row-btn" onclick="event.stopPropagation(); copyPalette(${i})">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
            </button>
        </div>
    `).join('');
}

function copyColor(hex) {
    navigator.clipboard?.writeText(hex).then(() => showToast(`Copied ${hex}`));
}

function copyPalette(index) {
    const text = similarPalettes[index].join(', ');
    navigator.clipboard?.writeText(text).then(() => showToast('Palette copied!'));
}

function exportPalette() {
    const text = currentPalette.join('\n');
    navigator.clipboard?.writeText(text).then(() => showToast('Palette exported!'));
}

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._tid);
    toast._tid = setTimeout(() => toast.classList.remove('show'), 1800);
}

// Event Listeners
document.getElementById('generateBtn').addEventListener('click', generatePalette);
document.getElementById('refreshBtn').addEventListener('click', generateSimilar);
document.getElementById('exportBtn').addEventListener('click', exportPalette);

// Initialize on load
generatePalette();
generateSimilar();

