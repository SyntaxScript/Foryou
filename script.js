(() => {
  'use strict';

  // 60 ways to say «I love you» — used to fill the heart silhouette.
  const LOVE_PHRASES = [
    { lang: 'Русский', text: 'Я люблю тебя' },
    { lang: 'English', text: 'I love you' },
    { lang: '日本語', text: '愛してる' },
    { lang: 'Français', text: "Je t'aime" },
    { lang: 'Español', text: 'Te amo' },
    { lang: '한국어', text: '사랑해요' },
    { lang: 'Deutsch', text: 'Ich liebe dich' },
    { lang: 'Italiano', text: 'Ti amo' },
    { lang: 'العربية', text: 'أحبك' },
    { lang: '中文', text: '我爱你' },
    { lang: 'Português', text: 'Eu te amo' },
    { lang: 'Nederlands', text: 'Ik hou van je' },
    { lang: 'Polski', text: 'Kocham cię' },
    { lang: 'Українська', text: 'Я кохаю тебе' },
    { lang: 'Türkçe', text: 'Seni seviyorum' },
    { lang: 'Svenska', text: 'Jag älskar dig' },
    { lang: 'Norsk', text: 'Jeg elsker deg' },
    { lang: 'Dansk', text: 'Jeg elsker dig' },
    { lang: 'Suomi', text: 'Rakastan sinua' },
    { lang: 'Čeština', text: 'Miluji tě' },
    { lang: 'Slovenčina', text: 'Ľubím ťa' },
    { lang: 'Magyar', text: 'Szeretlek' },
    { lang: 'Română', text: 'Te iubesc' },
    { lang: 'Български', text: 'Обичам те' },
    { lang: 'Ελληνικά', text: "Σ' αγαπώ" },
    { lang: 'עברית', text: 'אני אוהב אותך' },
    { lang: 'हिन्दी', text: 'मैं तुमसे प्यार करता हूँ' },
    { lang: 'ไทย', text: 'ฉันรักคุณ' },
    { lang: 'Tiếng Việt', text: 'Anh yêu em' },
    { lang: 'Bahasa Indonesia', text: 'Aku cinta kamu' },
    { lang: 'Bahasa Melayu', text: 'Saya cintakan awak' },
    { lang: 'Filipino', text: 'Mahal kita' },
    { lang: 'Kiswahili', text: 'Nakupenda' },
    { lang: 'isiZulu', text: 'Ngiyakuthanda' },
    { lang: 'Yorùbá', text: 'Mo fẹ́ rẹ' },
    { lang: 'فارسی', text: 'دوستت دارم' },
    { lang: 'اردو', text: 'میں تم سے پیار کرتا ہوں' },
    { lang: 'বাংলা', text: 'আমি তোমাকে ভালোবাসি' },
    { lang: 'தமிழ்', text: 'நான் உன்னை காதலிக்கிறேன்' },
    { lang: 'తెలుగు', text: 'నేను నిన్ను ప్రేమిస్తున్నాను' },
    { lang: 'ქართული', text: 'მიყვარხარ' },
    { lang: 'Հայերեն', text: 'Ես քեզ սիրում եմ' },
    { lang: 'Azərbaycan', text: 'Səni sevirəm' },
    { lang: 'Қазақша', text: 'Мен сені сүйемін' },
    { lang: 'Oʻzbekcha', text: 'Men seni sevaman' },
    { lang: 'Eesti', text: 'Ma armastan sind' },
    { lang: 'Latviešu', text: 'Es tevi mīlu' },
    { lang: 'Lietuvių', text: 'Aš tave myliu' },
    { lang: 'Gaeilge', text: 'Tá grá agam duit' },
    { lang: 'Cymraeg', text: "Rwy'n dy garu di" },
    { lang: 'Íslenska', text: 'Ég elska þig' },
    { lang: 'Català', text: "T'estimo" },
    { lang: 'Hrvatski', text: 'Volim te' },
    { lang: 'Српски', text: 'Волим те' },
    { lang: 'Slovenščina', text: 'Ljubim te' },
    { lang: 'Bosanski', text: 'Volim te' },
    { lang: 'Esperanto', text: 'Mi amas vin' },
    { lang: 'Latina', text: 'Te amo' },
    { lang: 'ʻŌlelo Hawaiʻi', text: 'Aloha au iā ʻoe' },
    { lang: 'Te Reo Māori', text: 'Aroha ahau ki a koe' }
  ];

  const BOOT_LOGS = [
    { text: '> initializing heartbeat.sys ...', ok: '[OK]' },
    { text: '> bypassing_distance_firewall ...', ok: '[OK]' },
    { text: '> decrypting_feelings ...', ok: '[OK]' },
    { text: '> loading love_dictionary [60/60] ...', ok: '[OK]' },
    { text: '> rendering heart.shape ...', ok: '[DONE]' },
    { text: '> overriding_protocol: FOREVER', ok: '[YES]', accent: true }
  ];

  const FINAL_MESSAGE = '[ACCESS GRANTED: HEART UNLOCKED]';
  const MONO_FONT = '"JetBrains Mono", "Fira Code", "SFMono-Regular", Consolas, "Courier New", "Noto Sans Mono CJK JP", "Noto Sans CJK JP", "Noto Sans CJK KR", "Noto Sans CJK SC", "Noto Sans Arabic", "Noto Sans Devanagari", "Noto Sans Tamil", "Noto Sans Telugu", "Noto Sans Thai", "Noto Sans Hebrew", "Noto Sans Bengali", "Noto Sans Armenian", "Noto Sans Georgian", monospace';
  const MATRIX_CHARS = 'アイウエオカキクケコサシスセソタチツテトナニヌネノ01<>{}[]/\\#$%&*+=-';
  const COLOR_START = [0, 255, 65];    // #00ff41
  const COLOR_END = [255, 0, 85];      // #ff0055
  const COLOR_FLASH = [224, 255, 232]; // neon white-green flash

  const REVEAL_DURATION_MS = 8800;
  const WORD_FLASH_SECONDS = 0.72;
  const SCALE_LEVELS = [1, 0.85, 0.72];

  const app = document.getElementById('app');
  const matrixCanvas = document.getElementById('matrix-canvas');
  const heartCanvas = document.getElementById('heart-canvas');
  const heartWrap = document.getElementById('heart-wrap');
  const intro = document.getElementById('intro');
  const hackButton = document.getElementById('hack-button');
  const terminalLogs = document.getElementById('terminal-logs');
  const finalLine = document.getElementById('final-line');
  const finalLineText = document.getElementById('final-line-text');
  const hudStatus = document.getElementById('hud-status');
  const rebootButton = document.getElementById('reboot-button');

  const heartCtx = heartCanvas.getContext('2d');
  const settledCanvas = document.createElement('canvas');
  const settledCtx = settledCanvas.getContext('2d');

  const timers = new Set();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  let state = 'idle'; // idle | starting | revealing | complete
  let heartRafId = 0;
  let revealStartTimestamp = 0;
  let words = [];
  let phraseMetrics = [];
  let phraseCursor = 0;
  let heartGeometry = { width: 0, height: 0, cx: 0, cy: 0, unit: 1, fontSize: 10 };
  let settledCount = 0;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
  const rgb = (c, alpha = 1) => `rgba(${Math.round(c[0])}, ${Math.round(c[1])}, ${Math.round(c[2])}, ${alpha})`;
  const mixColor = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

  // Telegram Mini App integration (no-op outside Telegram).
  const telegram = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;

  function setupTelegramShell() {
    if (!telegram) return;

    document.documentElement.classList.add('telegram-web-app');
    telegram.ready();
    telegram.expand();

    if (typeof telegram.disableVerticalSwipes === 'function') telegram.disableVerticalSwipes();
    if (typeof telegram.setHeaderColor === 'function') telegram.setHeaderColor('#050505');
    if (typeof telegram.setBackgroundColor === 'function') telegram.setBackgroundColor('#050505');

    if (telegram.MainButton) {
      telegram.MainButton.setText('ОТКРЫТЬ СЕРДЦЕ');
      telegram.MainButton.color = '#050505';
      telegram.MainButton.textColor = '#00ff41';
      telegram.MainButton.show();

      telegram.MainButton.onClick(() => {
        if (state === 'idle') runBootSequence();
      });
    }

    if (telegram.BackButton) {
      telegram.BackButton.onClick(() => {
        resetExperience();
        if (telegram.MainButton) {
          telegram.MainButton.setText('ОТКРЫТЬ СЕРДЦЕ');
          telegram.MainButton.show();
        }
        if (telegram.BackButton) telegram.BackButton.hide();
      });
    }
  }

  function showTelegramBackButton() {
    if (telegram && telegram.BackButton && typeof telegram.BackButton.show === 'function') {
      telegram.BackButton.show();
    }
  }

  function hideTelegramMainButton() {
    if (telegram && telegram.MainButton && typeof telegram.MainButton.hide === 'function') {
      telegram.MainButton.hide();
    }
  }

  function showTelegramMainButton() {
    if (telegram && telegram.MainButton && typeof telegram.MainButton.show === 'function') {
      telegram.MainButton.setText('ОТКРЫТЬ СЕРДЦЕ');
      telegram.MainButton.show();
    }
  }


  // Deterministic pseudo-random value in [0, 1) so resize keeps the same reveal order.
  const seededNoise = (index) => {
    const value = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
    return value - Math.floor(value);
  };

  function schedule(callback, delay) {
    const id = window.setTimeout(() => {
      timers.delete(id);
      callback();
    }, delay);
    timers.add(id);
    return id;
  }

  function clearScheduledTimers() {
    timers.forEach((id) => window.clearTimeout(id));
    timers.clear();
  }

  /* ----------------------------------------------------------
     Matrix rain — capped DPR and 28 FPS to stay light on phones
     ---------------------------------------------------------- */
  const matrixRain = (() => {
    const ctx = matrixCanvas.getContext('2d');
    const fontSize = 15;
    const frameInterval = 1000 / 28;
    let columns = [];
    let width = 0;
    let height = 0;
    let lastFrame = 0;
    let rafId = 0;
    let running = false;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      matrixCanvas.width = Math.floor(width * dpr);
      matrixCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px ${MONO_FONT}`;
      ctx.textBaseline = 'top';

      const columnCount = Math.ceil(width / fontSize);
      columns = Array.from({ length: columnCount }, () => -Math.floor(Math.random() * (height / fontSize)));
    }

    function render(timestamp) {
      if (!running) return;
      rafId = window.requestAnimationFrame(render);
      if (timestamp - lastFrame < frameInterval) return;
      lastFrame = timestamp;

      if (!reducedMotion.matches) {
        ctx.fillStyle = 'rgba(5, 5, 5, 0.09)';
        ctx.fillRect(0, 0, width, height);
        ctx.font = `${fontSize}px ${MONO_FONT}`;

        for (let index = 0; index < columns.length; index += 1) {
          const char = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
          const x = index * fontSize;
          const y = columns[index] * fontSize;

          if (y >= 0) {
            ctx.fillStyle = Math.random() > 0.96 ? '#c8ffd4' : '#00ff41';
            ctx.fillText(char, x, y);
          }

          if (y > height && Math.random() > 0.975) {
            columns[index] = -Math.floor(Math.random() * 12);
          } else {
            columns[index] += 1;
          }
        }
      }
    }

    return {
      start() {
        if (running) return;
        resize();
        running = true;
        lastFrame = 0;
        rafId = window.requestAnimationFrame(render);
      },
      stop() {
        running = false;
        window.cancelAnimationFrame(rafId);
      },
      resize
    };
  })();

  /* ----------------------------------------------------------
     Heart geometry: implicit curve (x² + y² - 1)³ - x²y³ <= 0
     Rows are packed with phrases so both contour and interior
     are dense and the silhouette reads clearly.
     ---------------------------------------------------------- */
  function isInsideHeart(x, y, geometry) {
    const u = (x - geometry.cx) / geometry.unit;
    const v = 0.12 - (y - geometry.cy) / geometry.unit;
    const term = u * u + v * v - 1;
    return term * term * term - u * u * v * v * v <= 0;
  }

  function measurePhrases(fontSize) {
    heartCtx.font = `${fontSize}px ${MONO_FONT}`;
    phraseMetrics = LOVE_PHRASES.map((phrase) => ({
      text: phrase.text,
      width: heartCtx.measureText(phrase.text).width
    }));
    phraseCursor = 0;
  }

  function choosePhrase(maxWidth) {
    for (const scale of SCALE_LEVELS) {
      const candidates = phraseMetrics.filter((item) => item.width * scale <= maxWidth);
      if (candidates.length > 0) {
        const chosen = candidates[phraseCursor % candidates.length];
        phraseCursor += 1;
        return { text: chosen.text, width: chosen.width * scale, scale };
      }
    }
    return null;
  }

  function collectInsideSegments(rowY, width, geometry) {
    const segments = [];
    const step = 2;
    let segmentStart = null;

    for (let x = 0; x <= width; x += step) {
      const inside = isInsideHeart(x, rowY, geometry);
      if (inside && segmentStart === null) {
        segmentStart = x;
      } else if (!inside && segmentStart !== null) {
        segments.push([segmentStart, x]);
        segmentStart = null;
      }
    }
    if (segmentStart !== null) segments.push([segmentStart, width]);
    return segments;
  }

  function buildHeartWords(width, height) {
    const unit = Math.min(width * 0.4, height * 0.345);
    const fontSize = clamp(Math.round(unit / 22), 8, 14);
    const geometry = {
      width,
      height,
      cx: width / 2,
      cy: height * 0.44,
      unit,
      fontSize,
      lineHeight: fontSize * 1.42
    };
    heartGeometry = geometry;
    measurePhrases(fontSize);

    const placed = [];
    const topY = geometry.cy - 1.30 * unit;
    const bottomY = geometry.cy + 1.16 * unit;

    for (let rowY = topY; rowY <= bottomY; rowY += geometry.lineHeight) {
      const segments = collectInsideSegments(rowY, width, geometry);
      for (const [segmentStart, segmentEnd] of segments) {
        let cursorX = segmentStart + 2;
        const limitX = segmentEnd - 2;

        while (cursorX < limitX - fontSize * 0.8) {
          const maxWidth = limitX - cursorX;
          const choice = choosePhrase(maxWidth);
          if (!choice) {
            cursorX += Math.max(1, fontSize * 0.3);
            continue;
          }

          placed.push({
            text: choice.text,
            x: cursorX,
            y: rowY,
            fontSize: fontSize * choice.scale,
            width: choice.width,
            settled: false
          });
          cursorX += choice.width + fontSize * 0.35;
        }
      }
    }

    // Reveal top-to-bottom with slight jitter, like decoding lines.
    const revealKey = (word) => word.y + (word.x - geometry.cx) * 0.05 + seededNoise(word.x * 0.017 + word.y * 0.031) * geometry.lineHeight * 0.8;
    placed.sort((first, second) => revealKey(first) - revealKey(second));

    const total = Math.max(1, placed.length - 1);
    return placed.map((word, index) => ({
      ...word,
      revealAt: index / Math.max(1, placed.length),
      color: mixColor(COLOR_START, COLOR_END, index / total)
    }));
  }

  function sizeHeartCanvases(width, height) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const canvas of [heartCanvas, settledCanvas]) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }
    heartCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    settledCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    heartCtx.textBaseline = 'middle';
    settledCtx.textBaseline = 'middle';
  }

  function drawWord(ctx, word, color, alpha, shadowBlur) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `${word.fontSize.toFixed(1)}px ${MONO_FONT}`;
    ctx.fillStyle = rgb(color);
    ctx.shadowColor = rgb(color, 0.85);
    ctx.shadowBlur = shadowBlur;
    ctx.fillText(word.text, word.x, word.y);
    ctx.restore();
  }

  function compositeSettledLayer() {
    heartCtx.save();
    heartCtx.setTransform(1, 0, 0, 1, 0, 0);
    heartCtx.clearRect(0, 0, heartCanvas.width, heartCanvas.height);
    heartCtx.drawImage(settledCanvas, 0, 0);
    heartCtx.restore();
  }

  function settleWord(word) {
    drawWord(settledCtx, word, word.color, 0.92, 3);
    // Paint onto the visible canvas too, so the final word is not lost
    // if its settle lands on the same frame as the completion check.
    drawWord(heartCtx, word, word.color, 0.92, 3);
    settledCount += 1;
    word.settled = true;
  }

  function renderHeartFrame(timestamp) {
    if (state !== 'revealing') return;

    const elapsedSeconds = (timestamp - revealStartTimestamp) / 1000;
    const durationSeconds = REVEAL_DURATION_MS / 1000;
    compositeSettledLayer();

    for (let index = 0; index < words.length; index += 1) {
      const word = words[index];
      const wordStart = word.revealAt * durationSeconds;
      const age = elapsedSeconds - wordStart;
      if (age < 0 || word.settled) continue;

      if (age >= WORD_FLASH_SECONDS) {
        settleWord(word);
        continue;
      }

      const progress = age / WORD_FLASH_SECONDS;
      const alpha = easeOutCubic(clamp(age / 0.16, 0, 1));
      const color = mixColor(COLOR_FLASH, word.color, progress);
      const shadowBlur = lerp(20, 5, progress);
      drawWord(heartCtx, word, color, alpha, shadowBlur);
    }

    if (settledCount === words.length) {
      finishHeart();
      return;
    }
    heartRafId = window.requestAnimationFrame(renderHeartFrame);
  }

  function rebuildHeart(elapsedSeconds = 0) {
    const width = heartWrap.clientWidth || window.innerWidth;
    const height = heartWrap.clientHeight || window.innerHeight;
    sizeHeartCanvases(width, height);
    words = buildHeartWords(width, height);
    settledCount = 0;
    settledCtx.clearRect(0, 0, settledCanvas.width, settledCanvas.height);

    const durationSeconds = REVEAL_DURATION_MS / 1000;
    for (const word of words) {
      if (elapsedSeconds >= word.revealAt * durationSeconds + WORD_FLASH_SECONDS) {
        settleWord(word);
      }
    }
    compositeSettledLayer();
  }

  function typeFinalMessage() {
    finalLine.classList.add('is-visible');
    const reduced = reducedMotion.matches;
    const stepMs = reduced ? 0 : 42;

    const typeCharacter = (index) => {
      if (state !== 'complete') return;
      finalLineText.textContent = FINAL_MESSAGE.slice(0, index);
      if (index < FINAL_MESSAGE.length) {
        schedule(() => typeCharacter(index + 1), stepMs);
      }
    };
    typeCharacter(0);
  }

  function finishHeart() {
    state = 'complete';
    heartRafId = 0;
    app.classList.add('is-complete');
    hudStatus.textContent = 'STATUS: HEART UNLOCKED';
    matrixRain.stop();
    typeFinalMessage();
  }

  function startHeartReveal() {
    state = 'revealing';
    app.classList.add('is-revealing');
    heartWrap.classList.add('is-active');
    hudStatus.textContent = 'STATUS: DECRYPTING...';
    rebuildHeart(0);
    revealStartTimestamp = performance.now();
    heartRafId = window.requestAnimationFrame(renderHeartFrame);
  }

  function runBootSequence() {
    state = 'starting';
    app.classList.add('is-started');
    hackButton.classList.add('is-glitching');
    hideTelegramMainButton();
    showTelegramBackButton();

    const glitchDuration = reducedMotion.matches ? 120 : 420;
    schedule(() => {
      intro.classList.add('is-hidden');
      terminalLogs.classList.add('is-active');

      BOOT_LOGS.forEach((entry, index) => {
        schedule(() => {
          const line = document.createElement('p');
          line.className = `log-line${entry.accent ? ' log-line--pink' : ''}`;
          line.textContent = entry.text;
          const ok = document.createElement('span');
          ok.className = 'log-line__ok';
          ok.textContent = entry.ok;
          line.appendChild(ok);
          terminalLogs.appendChild(line);
        }, index * (reducedMotion.matches ? 40 : 135));
      });

      const logsDuration = BOOT_LOGS.length * (reducedMotion.matches ? 40 : 135) + 420;
      schedule(() => {
        terminalLogs.classList.add('is-done');
        startHeartReveal();
      }, logsDuration);
    }, glitchDuration);
  }

  function resetExperience() {
    clearScheduledTimers();
    window.cancelAnimationFrame(heartRafId);
    heartRafId = 0;
    state = 'idle';
    settledCount = 0;
    words = [];
    phraseCursor = 0;

    app.classList.remove('is-started', 'is-revealing', 'is-complete');
    intro.classList.remove('is-hidden');
    hackButton.classList.remove('is-glitching');
    terminalLogs.classList.remove('is-active', 'is-done');
    terminalLogs.textContent = '';
    heartWrap.classList.remove('is-active');
    finalLine.classList.remove('is-visible');
    finalLineText.textContent = '';
    hudStatus.textContent = 'STATUS: LOCKED';

    heartCtx.clearRect(0, 0, heartCanvas.width, heartCanvas.height);
    settledCtx.clearRect(0, 0, settledCanvas.width, settledCanvas.height);
    matrixRain.start();
    showTelegramMainButton();
    if (telegram && telegram.BackButton && typeof telegram.BackButton.hide === 'function') {
      telegram.BackButton.hide();
    }
  }

  // Rebuild on resize while preserving the current reveal progress.
  let resizeTimeout = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimeout);
    resizeTimeout = window.setTimeout(() => {
      matrixRain.resize();
      if (state === 'revealing') {
        const elapsed = Math.max(0, (performance.now() - revealStartTimestamp) / 1000);
        const wasComplete = settledCount === words.length;
        rebuildHeart(elapsed);
        if (wasComplete) finishHeart();
      } else if (state === 'complete') {
        rebuildHeart(REVEAL_DURATION_MS / 1000 + WORD_FLASH_SECONDS);
      }
    }, 160);
  });

  hackButton.addEventListener('click', () => {
    if (state === 'idle') runBootSequence();
  });

  rebootButton.addEventListener('click', resetExperience);

  setupTelegramShell();
  matrixRain.start();
})();
