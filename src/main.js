import './style.css';

// ============================================
// Timere — Main Application Logic
// ============================================

// ---------- Configuration ----------
const GOOGLE_FONTS = [
  'Inter', 'Roboto', 'Roboto Mono', 'Outfit', 'Poppins', 'Montserrat',
  'Open Sans', 'Lato', 'Raleway', 'Oswald', 'Playfair Display',
  'Merriweather', 'Source Code Pro', 'Fira Code', 'JetBrains Mono',
  'Space Mono', 'IBM Plex Mono', 'Orbitron', 'Share Tech Mono',
  'Digital Numbers', 'Press Start 2P', 'Silkscreen', 'Chakra Petch',
  'Kanit', 'Sarabun', 'Prompt', 'Noto Sans Thai', 'Noto Sans JP',
  'Noto Sans KR', 'Noto Sans SC'
];

const LOCALES = [
  { code: 'th-TH', label: '🇹🇭 ไทย' },
  { code: 'en-US', label: '🇺🇸 English (US)' },
  { code: 'en-GB', label: '🇬🇧 English (UK)' },
  { code: 'ja-JP', label: '🇯🇵 日本語' },
  { code: 'zh-CN', label: '🇨🇳 中文' },
  { code: 'ko-KR', label: '🇰🇷 한국어' },
  { code: 'de-DE', label: '🇩🇪 Deutsch' },
  { code: 'fr-FR', label: '🇫🇷 Français' },
  { code: 'es-ES', label: '🇪🇸 Español' },
  { code: 'pt-BR', label: '🇧🇷 Português' },
  { code: 'ru-RU', label: '🇷🇺 Русский' },
  { code: 'ar-SA', label: '🇸🇦 العربية' },
];

const STORAGE_KEY = 'timere_settings';

// ---------- State ----------
let state = loadSettings();
let currentTheme = localStorage.getItem('timere_theme') || 'light';

// ---------- DOM Elements ----------
const timeDisplay = document.getElementById('time-display');
const dateDisplay = document.getElementById('date-display');
const timezoneLabel = document.getElementById('timezone-label');
const settingsBtn = document.getElementById('settings-btn');
const settingsPanel = document.getElementById('settings-panel');
const settingsBackdrop = document.getElementById('settings-backdrop');
const settingsClose = document.getElementById('settings-close');
const timezoneSearch = document.getElementById('timezone-search');
const timezoneSelect = document.getElementById('timezone-select');
const fontSelect = document.getElementById('font-select');
const fontPreview = document.getElementById('font-preview');
const localeSelect = document.getElementById('locale-select');
const format24h = document.getElementById('format-24h');
const bgInput = document.getElementById('bg-input');
const bgPreview = document.getElementById('bg-preview');
const bgPreviewContainer = document.getElementById('bg-preview-container');
const bgRemove = document.getElementById('bg-remove');
const bgOverlay = document.getElementById('bg-overlay');
const googleFontLink = document.getElementById('google-font-link');
const fullscreenBtn = document.getElementById('fullscreen-btn');
const themeCheckbox = document.getElementById('theme-toggle-checkbox');
const resetBtn = document.getElementById('reset-settings');
const fontColorInput = document.getElementById('font-color');
const colorHexLabel = document.getElementById('color-hex-label');
const fontSizeSlider = document.getElementById('font-size-slider');
const fontSizeLabel = document.getElementById('font-size-label');

// ---------- Initialization ----------
function init() {
  applyTheme(currentTheme);
  themeCheckbox.checked = currentTheme === 'dark';
  populateTimezones();
  populateFonts();
  populateLocales();
  applySettings();
  startClock();
  bindEvents();
  updateFullscreenIcon();
}

// ---------- Clock Engine ----------
function startClock() {
  updateClock();
  setInterval(updateClock, 1000);
}

function updateClock() {
  const now = new Date();
  const timeOpts = {
    timeZone: state.timezone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: !state.is24h,
  };

  const dateOpts = {
    timeZone: state.timezone,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };

  try {
    const timeStr = new Intl.DateTimeFormat(state.locale, timeOpts).format(now);
    const dateStr = new Intl.DateTimeFormat(state.locale, dateOpts).format(now);

    timeDisplay.textContent = timeStr;
    dateDisplay.textContent = dateStr;
    timezoneLabel.textContent = state.timezone.replace(/_/g, ' ');
  } catch (e) {
    timeDisplay.textContent = now.toLocaleTimeString();
    dateDisplay.textContent = now.toLocaleDateString();
  }
}

// ---------- Populate Controls ----------
function populateTimezones() {
  let timezones;
  try {
    timezones = Intl.supportedValuesOf('timeZone');
  } catch {
    timezones = [
      'Asia/Bangkok', 'Asia/Tokyo', 'Asia/Seoul', 'Asia/Shanghai',
      'America/New_York', 'America/Los_Angeles', 'America/Chicago',
      'Europe/London', 'Europe/Paris', 'Europe/Berlin',
      'Australia/Sydney', 'Pacific/Auckland', 'UTC'
    ];
  }

  timezoneSelect.innerHTML = '';
  timezones.forEach(tz => {
    const opt = document.createElement('option');
    opt.value = tz;
    opt.textContent = tz.replace(/_/g, ' ');
    if (tz === state.timezone) opt.selected = true;
    timezoneSelect.appendChild(opt);
  });
}

function filterTimezones(query) {
  const options = timezoneSelect.options;
  const q = query.toLowerCase();
  for (let i = 0; i < options.length; i++) {
    const match = options[i].textContent.toLowerCase().includes(q) ||
      options[i].value.toLowerCase().includes(q);
    options[i].style.display = match ? '' : 'none';
    // Reset selection to first visible match
    if (match && !timezoneSelect.value.toLowerCase().includes(q)) {
      options[i].selected = true;
    }
  }
}

function populateFonts() {
  fontSelect.innerHTML = '';
  GOOGLE_FONTS.forEach(font => {
    const opt = document.createElement('option');
    opt.value = font;
    opt.textContent = font;
    if (font === state.font) opt.selected = true;
    fontSelect.appendChild(opt);
  });
}

function populateLocales() {
  localeSelect.innerHTML = '';
  LOCALES.forEach(loc => {
    const opt = document.createElement('option');
    opt.value = loc.code;
    opt.textContent = loc.label;
    if (loc.code === state.locale) opt.selected = true;
    localeSelect.appendChild(opt);
  });
}

// ---------- Settings Application ----------
function applySettings() {
  // Font
  loadGoogleFont(state.font);
  document.documentElement.style.setProperty('--font-clock', `'${state.font}', system-ui, sans-serif`);
  fontPreview.style.fontFamily = `'${state.font}', system-ui, sans-serif`;

  // Font color
  if (state.timeColor) {
    document.documentElement.style.setProperty('--time-color', state.timeColor);
    fontColorInput.value = state.timeColor;
    colorHexLabel.textContent = state.timeColor;
  }

  // Font size
  if (state.timeSize) {
    document.documentElement.style.setProperty('--time-size', `${state.timeSize}vw`);
    fontSizeSlider.value = state.timeSize;
    fontSizeLabel.textContent = `${state.timeSize}vw`;
  }

  // 24h format
  format24h.checked = state.is24h;

  // Background
  if (state.bgUrl) {
    document.body.style.backgroundImage = `url('${state.bgUrl}')`;
    document.body.classList.add('has-bg');
    bgPreview.src = state.bgUrl;
    bgPreviewContainer.classList.remove('hidden');
  } else {
    document.body.style.backgroundImage = '';
    document.body.classList.remove('has-bg');
    bgPreviewContainer.classList.add('hidden');
  }

  updateClock();
}

function loadGoogleFont(fontName) {
  const formatted = fontName.replace(/ /g, '+');
  const url = `https://fonts.googleapis.com/css2?family=${formatted}:wght@300;400;600;700&display=swap`;
  googleFontLink.href = url;
}

// ---------- Settings Persistence ----------
function loadSettings() {
  const defaults = {
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
    font: 'Inter',
    locale: 'th-TH',
    is24h: true,
    bgUrl: null,
    timeColor: '#6c5ce7',
    timeSize: 20,
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) {
      return { ...defaults, ...saved };
    }
  } catch { }

  return defaults;
}

function saveSettings() {
  try {
    // Don't save blob URLs (they expire)
    const toSave = { ...state };
    if (toSave.bgUrl && toSave.bgUrl.startsWith('blob:')) {
      // Convert to data URL for persistence
      convertBlobToDataUrl(toSave.bgUrl).then(dataUrl => {
        toSave.bgUrl = dataUrl;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
      });
    } else {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    }
  } catch { }
}

function convertBlobToDataUrl(blobUrl) {
  return fetch(blobUrl)
    .then(r => r.blob())
    .then(blob => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(blob);
      });
    });
}

// ---------- Event Bindings ----------
function bindEvents() {
  // Fullscreen toggle
  fullscreenBtn.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', updateFullscreenIcon);

  // Settings panel
  settingsBtn.addEventListener('click', openSettings);
  settingsClose.addEventListener('click', closeSettings);
  settingsBackdrop.addEventListener('click', closeSettings);

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSettings();
  });

  // Timezone
  timezoneSearch.addEventListener('input', (e) => {
    filterTimezones(e.target.value);
  });

  timezoneSelect.addEventListener('change', (e) => {
    state.timezone = e.target.value;
    saveSettings();
    applySettings();
  });

  // Font
  fontSelect.addEventListener('change', (e) => {
    state.font = e.target.value;
    saveSettings();
    applySettings();
  });

  // Font color
  fontColorInput.addEventListener('input', (e) => {
    state.timeColor = e.target.value;
    colorHexLabel.textContent = e.target.value;
    document.documentElement.style.setProperty('--time-color', e.target.value);
  });
  fontColorInput.addEventListener('change', () => {
    saveSettings();
  });

  // Font size
  fontSizeSlider.addEventListener('input', (e) => {
    const val = e.target.value;
    state.timeSize = parseFloat(val);
    fontSizeLabel.textContent = `${val}vw`;
    document.documentElement.style.setProperty('--time-size', `${val}vw`);
  });
  fontSizeSlider.addEventListener('change', () => {
    saveSettings();
  });

  // Locale
  localeSelect.addEventListener('change', (e) => {
    state.locale = e.target.value;
    saveSettings();
    applySettings();
  });

  // 24h format toggle
  format24h.addEventListener('change', (e) => {
    state.is24h = e.target.checked;
    saveSettings();
    applySettings();
  });

  // Background image
  bgInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      state.bgUrl = url;
      saveSettings();
      applySettings();
    }
  });

  bgRemove.addEventListener('click', () => {
    if (state.bgUrl && state.bgUrl.startsWith('blob:')) {
      URL.revokeObjectURL(state.bgUrl);
    }
    state.bgUrl = null;
    bgInput.value = '';
    saveSettings();
    applySettings();
  });

  // Drag & drop for background
  const uploadArea = document.getElementById('bg-upload-area');
  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = 'var(--accent)';
    uploadArea.style.background = 'var(--accent-glow)';
  });

  uploadArea.addEventListener('dragleave', () => {
    uploadArea.style.borderColor = '';
    uploadArea.style.background = '';
  });

  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '';
    uploadArea.style.background = '';
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const url = URL.createObjectURL(file);
      state.bgUrl = url;
      saveSettings();
      applySettings();
    }
  });

  // Dark mode toggle (in settings)
  themeCheckbox.addEventListener('change', (e) => {
    currentTheme = e.target.checked ? 'dark' : 'light';
    applyTheme(currentTheme);
    localStorage.setItem('timere_theme', currentTheme);
  });

  // Reset all settings
  resetBtn.addEventListener('click', () => {
    if (confirm('Reset all settings to default?')) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('timere_theme');
      location.reload();
    }
  });
}
// ---------- Panel Open/Close ----------
function openSettings() {
  settingsPanel.classList.remove('hidden');
  settingsBackdrop.classList.remove('hidden');
}

function closeSettings() {
  settingsPanel.classList.add('hidden');
  settingsBackdrop.classList.add('hidden');
}

// ---------- Theme ----------
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
}

// ---------- Fullscreen ----------
function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen().catch(() => { });
  } else {
    document.exitFullscreen().catch(() => { });
  }
}

function updateFullscreenIcon() {
  if (document.fullscreenElement) {
    fullscreenBtn.classList.add('is-fullscreen');
  } else {
    fullscreenBtn.classList.remove('is-fullscreen');
  }
}

// ---------- Start ----------
init();
