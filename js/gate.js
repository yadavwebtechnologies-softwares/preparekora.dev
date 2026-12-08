(function (global) {
  'use strict';

  const $ = id => document.getElementById(id);

  let pinValue = '';
  let failCount = 0;
  const MAX_ATTEMPTS = 5;
  const MAX_LENGTH = 12;

  function getExpectedPassword() {
    const cfg = PKStore.loadCfg();
    return String(cfg?.password || '');
  }

  function updateDisplay() {
    const el = $('workspace-pin-input');
    if (el) el.value = pinValue;
  }

  function setMessage(text, type) {
    const el = $('workspace-pin-message');
    if (!el) return;
    el.textContent = text || '';
    el.classList.remove('error', 'success');
    if (type) el.classList.add(type);
  }

  function setLockout(text) {
    const el = $('workspace-pin-lockout');
    if (!el) return;
    el.textContent = text || '';
    el.hidden = !text;
  }

  function shakePanel() {
    const panel = $('workspace-pin-panel');
    if (!panel) return;
    panel.classList.remove('shake');
    void panel.offsetWidth;
    panel.classList.add('shake');
  }

  function pressKey(digit) {
    if (failCount >= MAX_ATTEMPTS) return;
    if (pinValue.length >= MAX_LENGTH) return;
    pinValue += String(digit);
    updateDisplay();
    const m = $('workspace-pin-message');
    if (m && m.textContent) setMessage('', null);
  }

  function backspace() {
    pinValue = pinValue.slice(0, -1);
    updateDisplay();
  }

  function clearPin() {
    pinValue = '';
    updateDisplay();
    const m = $('workspace-pin-message');
    if (m && m.textContent) setMessage('', null);
  }

  function submit() {
    const expected = getExpectedPassword();

    if (!expected) {
      setMessage('No password configured. Contact the administrator.', 'error');
      return;
    }

    if (!pinValue) {
      setMessage('Enter your PIN first.', 'error');
      return;
    }

    if (pinValue === expected) {
      setMessage('Unlocked.', 'success');
      try {
        if (typeof PKStore.saveSession === 'function') PKStore.saveSession();
      } catch (e) { /* ignore */ }
      setTimeout(() => {
        if (global.PKApp && typeof global.PKApp.showWorkspace === 'function') {
          global.PKApp.showWorkspace();
        }
      }, 150);
      return;
    }

    failCount++;
    shakePanel();

    if (failCount >= MAX_ATTEMPTS) {
      setMessage('Incorrect PIN.', 'error');
      setLockout('Too many failed attempts. Reload the page to try again.');
      const keypad = $('workspace-pin-keypad');
      if (keypad) {
        keypad.querySelectorAll('button').forEach(b => { b.disabled = true; });
      }
      const submitBtn = $('workspace-pin-submit');
      if (submitBtn) submitBtn.disabled = true;
      return;
    }

    const remaining = MAX_ATTEMPTS - failCount;
    setMessage(
      'Incorrect PIN. ' + remaining + ' attempt' + (remaining === 1 ? '' : 's') + ' remaining.',
      'error'
    );
    pinValue = '';
    updateDisplay();
  }

  function init() {
    const keypad = $('workspace-pin-keypad');
    if (!keypad) return;

    keypad.querySelectorAll('button[data-pin-key]').forEach(btn => {
      btn.addEventListener('click', () => pressKey(btn.dataset.pinKey));
    });

    const clearBtn = $('workspace-pin-clear');
    if (clearBtn) clearBtn.addEventListener('click', clearPin);

    const backBtn = $('workspace-pin-backspace');
    if (backBtn) backBtn.addEventListener('click', backspace);

    const submitBtn = $('workspace-pin-submit');
    if (submitBtn) submitBtn.addEventListener('click', submit);

    document.addEventListener('keydown', e => {
      const gate = $('gateScreen');
      if (!gate || gate.hidden) return;

      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        pressKey(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        backspace();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        submit();
      } else if (e.key === 'Escape') {
        clearPin();
      }
    });

    updateDisplay();
    setMessage('', null);
    setLockout('');
  }

  global.PKGate = { init };
})(window);
