/**
 * GidayGeez Main Application Orchestration
 * Coordinates Editor, IME Engine, Virtual Keyboard, Toolbar Actions, and Modal.
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Element References
  const editor = document.getElementById('geez-editor');
  const bufferDisplay = document.getElementById('active-buffer');
  const charCountEl = document.getElementById('char-count');
  const wordCountEl = document.getElementById('word-count');

  const btnCopy = document.getElementById('btn-copy');
  const btnDownload = document.getElementById('btn-download');
  const btnUndo = document.getElementById('btn-undo');
  const btnRedo = document.getElementById('btn-redo');
  const btnClear = document.getElementById('btn-clear');
  const btnSoundToggle = document.getElementById('btn-sound-toggle');
  const iconSoundOn = document.getElementById('icon-sound-on');
  const iconSoundOff = document.getElementById('icon-sound-off');

  const btnCheatsheet = document.getElementById('btn-cheatsheet');
  const modalOverlay = document.getElementById('modal-overlay');
  const btnCloseModal = document.getElementById('btn-close-modal');

  const toastContainer = document.getElementById('toast-container');

  // History Stack for Undo/Redo
  const historyStack = [''];
  let historyIndex = 0;

  // Initialize IME Engine & Virtual Keyboard
  const engine = new GeezIMEEngine();

  const handleInsertText = (text, replaceLen = 0) => {
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const currentVal = editor.value;

    let newVal = '';
    let newCursorPos = start;

    if (replaceLen > 0) {
      const replaceStart = Math.max(0, start - replaceLen);
      newVal = currentVal.substring(0, replaceStart) + text + currentVal.substring(end);
      newCursorPos = replaceStart + text.length;
    } else {
      newVal = currentVal.substring(0, start) + text + currentVal.substring(end);
      newCursorPos = start + text.length;
    }

    editor.value = newVal;
    editor.selectionStart = newCursorPos;
    editor.selectionEnd = newCursorPos;

    updateStats();
    saveHistory(newVal);
  };

  const keyboard = new GeezKeyboardController(engine, handleInsertText);

  // Setup Language Mode Buttons
  const modeBtns = document.querySelectorAll('.btn-mode');
  modeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      modeBtns.forEach(b => b.classList.remove('active'));
      const targetBtn = e.currentTarget;
      targetBtn.classList.add('active');
      const selectedMode = targetBtn.dataset.mode;
      engine.setMode(selectedMode);
      bufferDisplay.textContent = '--';
      showToast(`Switched to ${selectedMode.toUpperCase()} mode`);
    });
  });

  // Handle Editor Physical Keydown for Phonetic IME
  editor.addEventListener('keydown', (e) => {
    // Intercept standard single-character keypresses for IME
    if (e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
      e.preventDefault();
      const res = engine.processKey(e.key);
      bufferDisplay.textContent = res.buffer || '--';
      if (res.resultText) {
        handleInsertText(res.resultText, res.replaceLength);
      }
    } else if (e.key === 'Backspace') {
      if (engine.buffer.length > 0) {
        e.preventDefault();
        const res = engine.processKey('Backspace');
        bufferDisplay.textContent = res.buffer || '--';
        if (res.replaceLength > 0) {
          handleInsertText('', res.replaceLength);
        }
      }
    } else if (e.key === ' ' || e.key === 'Enter') {
      engine.resetBuffer();
      bufferDisplay.textContent = '--';
    }
  });

  // Update Character & Word Counter
  const updateStats = () => {
    const val = editor.value;
    const charCount = val.length;
    const words = val.trim() ? val.trim().split(/\s+/) : [];
    charCountEl.textContent = `${charCount} character${charCount !== 1 ? 's' : ''}`;
    wordCountEl.textContent = `${words.length} word${words.length !== 1 ? 's' : ''}`;
  };

  // History Undo / Redo Manager
  const saveHistory = (text) => {
    if (historyStack[historyIndex] === text) return;
    historyStack.splice(historyIndex + 1);
    historyStack.push(text);
    historyIndex = historyStack.length - 1;
  };

  btnUndo.addEventListener('click', () => {
    if (historyIndex > 0) {
      historyIndex--;
      editor.value = historyStack[historyIndex];
      updateStats();
      showToast('Undo');
    }
  });

  btnRedo.addEventListener('click', () => {
    if (historyIndex < historyStack.length - 1) {
      historyIndex++;
      editor.value = historyStack[historyIndex];
      updateStats();
      showToast('Redo');
    }
  });

  // Copy to Clipboard
  btnCopy.addEventListener('click', async () => {
    if (!editor.value) {
      showToast('Nothing to copy!');
      return;
    }
    try {
      await navigator.clipboard.writeText(editor.value);
      showToast('Copied to Clipboard! (ተቐዲሑ)');
    } catch (err) {
      editor.select();
      document.execCommand('copy');
      showToast('Copied to Clipboard!');
    }
  });

  // Download Text File
  btnDownload.addEventListener('click', () => {
    if (!editor.value) {
      showToast('Editor is empty!');
      return;
    }
    const blob = new Blob([editor.value], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GidayGeez_Text_${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('File Exported!');
  });

  // Clear Text
  btnClear.addEventListener('click', () => {
    if (editor.value && confirm('Are you sure you want to clear all text?')) {
      editor.value = '';
      engine.resetBuffer();
      bufferDisplay.textContent = '--';
      updateStats();
      saveHistory('');
      showToast('Text Cleared');
    }
  });

  // Sound Toggle
  let soundOn = true;
  btnSoundToggle.addEventListener('click', () => {
    soundOn = !soundOn;
    keyboard.setSoundEnabled(soundOn);
    if (soundOn) {
      iconSoundOn.classList.remove('hidden');
      iconSoundOff.classList.add('hidden');
      btnSoundToggle.classList.add('active-toggle');
      showToast('Sound On');
    } else {
      iconSoundOn.classList.add('hidden');
      iconSoundOff.classList.remove('hidden');
      btnSoundToggle.classList.remove('active-toggle');
      showToast('Sound Muted');
    }
  });

  // Cheat Sheet Modal Controller
  btnCheatsheet.addEventListener('click', () => {
    modalOverlay.classList.remove('hidden');
  });

  btnCloseModal.addEventListener('click', () => {
    modalOverlay.classList.add('hidden');
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.add('hidden');
    }
  });

  // Toast Notification System
  const showToast = (message) => {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>✨</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2800);
  };
});
