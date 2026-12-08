/**
 * GidayGeez Virtual Keyboard Controller
 * Renders touch keyboard grid, vowel flyout popovers, physical key listener, and Web Audio API feedback.
 */

class GeezKeyboardController {
  constructor(engine, onInsertText) {
    this.engine = engine;
    this.onInsertText = onInsertText;
    this.soundEnabled = true;
    this.activeTab = 'consonants'; // 'consonants' | 'punctuation' | 'numerals'
    this.activePopover = null;
    this.audioCtx = null;

    this.gridContainer = document.getElementById('keyboard-grid');
    this.init();
  }

  init() {
    this.setupTabListeners();
    this.render();
    this.setupPhysicalKeyboardListeners();
  }

  setSoundEnabled(enabled) {
    this.soundEnabled = enabled;
  }

  playKeySound(freq = 440) {
    if (!this.soundEnabled) return;
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.08);
    } catch (e) {
      // Audio context fallback
    }
  }

  setupTabListeners() {
    const tabs = document.querySelectorAll('.kb-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        tabs.forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        this.activeTab = e.target.dataset.tab;
        this.closePopover();
        this.render();
      });
    });
  }

  render() {
    this.gridContainer.innerHTML = '';

    if (this.activeTab === 'consonants') {
      this.renderConsonants();
    } else if (this.activeTab === 'punctuation') {
      this.renderPunctuation();
    } else if (this.activeTab === 'numerals') {
      this.renderNumerals();
    }
  }

  renderConsonants() {
    const keys = Object.keys(GIDAY_GEEZ_MAPPINGS.consonants);
    keys.forEach(cKey => {
      const series = GIDAY_GEEZ_MAPPINGS.consonants[cKey];
      const baseGlyph = series[0]; // 1st Order

      const keyBtn = document.createElement('button');
      keyBtn.className = 'key-btn';
      keyBtn.setAttribute('data-key', cKey);

      const mainText = document.createElement('span');
      mainText.textContent = baseGlyph;

      const subText = document.createElement('span');
      subText.className = 'latin-sub';
      subText.textContent = cKey;

      keyBtn.appendChild(mainText);
      keyBtn.appendChild(subText);

      // Single Click -> Insert 1st Order
      keyBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.playKeySound(520);
        this.openVowelPopover(keyBtn, cKey, series);
      });

      this.gridContainer.appendChild(keyBtn);
    });
  }

  renderPunctuation() {
    GIDAY_GEEZ_MAPPINGS.punctuation.forEach(p => {
      const keyBtn = document.createElement('button');
      keyBtn.className = 'key-btn';

      const mainText = document.createElement('span');
      mainText.textContent = p.glyph;

      const subText = document.createElement('span');
      subText.className = 'latin-sub';
      subText.textContent = p.key;

      keyBtn.appendChild(mainText);
      keyBtn.appendChild(subText);

      keyBtn.addEventListener('click', () => {
        this.playKeySound(480);
        this.onInsertText(p.glyph, 0);
      });

      this.gridContainer.appendChild(keyBtn);
    });
  }

  renderNumerals() {
    GIDAY_GEEZ_MAPPINGS.numerals.forEach(n => {
      const keyBtn = document.createElement('button');
      keyBtn.className = 'key-btn';

      const mainText = document.createElement('span');
      mainText.textContent = n.glyph;

      const subText = document.createElement('span');
      subText.className = 'latin-sub';
      subText.textContent = n.value;

      keyBtn.appendChild(mainText);
      keyBtn.appendChild(subText);

      keyBtn.addEventListener('click', () => {
        this.playKeySound(600);
        this.onInsertText(n.glyph, 0);
      });

      this.gridContainer.appendChild(keyBtn);
    });
  }

  openVowelPopover(targetBtn, cKey, series) {
    this.closePopover();

    const popover = document.createElement('div');
    popover.className = 'vowel-popover';

    series.forEach((vGlyph, idx) => {
      const opt = document.createElement('div');
      opt.className = 'vowel-opt';
      opt.textContent = vGlyph;
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        this.playKeySound(580);
        this.onInsertText(vGlyph, 0);
        this.closePopover();
      });
      popover.appendChild(opt);
    });

    targetBtn.appendChild(popover);
    this.activePopover = popover;

    // Close popover when clicking outside
    const outsideListener = (e) => {
      if (!popover.contains(e.target) && e.target !== targetBtn) {
        this.closePopover();
        document.removeEventListener('click', outsideListener);
      }
    };
    setTimeout(() => document.addEventListener('click', outsideListener), 10);
  }

  closePopover() {
    if (this.activePopover) {
      this.activePopover.remove();
      this.activePopover = null;
    }
  }

  setupPhysicalKeyboardListeners() {
    document.addEventListener('keydown', (e) => {
      if (e.target.id !== 'geez-editor') return;

      const pressedKey = e.key;
      this.playKeySound(400);

      // Find matching key element and apply visual press highlight
      const keyBtns = this.gridContainer.querySelectorAll('.key-btn');
      keyBtns.forEach(btn => {
        if (btn.getAttribute('data-key') === pressedKey) {
          btn.classList.add('pressed');
          setTimeout(() => btn.classList.remove('pressed'), 180);
        }
      });
    });
  }
}
