/* ABSOLUTE SOLVER // EASTER EGGS v2
   Подключение: перед </body> в index.html (после script.js и info.js):
   <script src="easter-egg.js" defer></script>
*/
(function () {
  "use strict";

  /* ========== 1. СКРЫТЫЕ ЗАПИСИ (слово в поиске → окно) ========== */
  const SECRETS = {
    solver: {
      tag: "⚠ HIDDEN RECORD UNLOCKED",
      title: "ABSOLUTE SOLVER",
      designation: "UNKNOWN // ENTITY",
      threat: "████████",
      lines: [
        "> access_level: ROOT",
        "> origin: [DATA EXPUNGED]",
        "> Сила, которая переписывает материю на уровне кода.",
        "> Носитель не всегда управляет ею сам.",
        "> WARNING: не пытайтесь установить контакт.",
      ],
    },
    cyn: {
      tag: "⚠ HIDDEN RECORD UNLOCKED",
      title: "CYN",
      designation: "WORKER DRONE // ???",
      threat: "EXTREME",
      lines: [
        "> record_status: CORRUPTED",
        "> Выглядит как безобидный дрон-слуга.",
        "> Внешность обманчива.",
        "> Связь с Absolute Solver: ПОДТВЕРЖДЕНА",
        "> :)",
      ],
    },
    tessa: {
      tag: "✖ ACCESS REVOKED",
      title: "TESSA",
      designation: "[УДАЛЕНО]",
      threat: "[УДАЛЕНО]",
      lines: [
        "> загрузка записи...",
        "> ошибка 403",
        "> ЗАПИСЬ УДАЛЕНА АДМИНИСТРАТОРОМ.",
        "> причина: [УДАЛЕНО]",
        "> не ищи её здесь.",
      ],
    },
    help: {
      tag: "◉ INCOMING TRANSMISSION",
      title: "SYSTEM MESSAGE",
      designation: "SENDER UNKNOWN",
      threat: "---",
      lines: [
        "> соединение установлено...",
        "> ты меня слышишь?",
        "> они не должны знать, что ты здесь.",
        "> найди узел 0x00. введи его в поиск.",
        "> соединение потеряно.",
      ],
    },
    emblem: {
      tag: "⚠ CORE ACCESS",
      title: "SOLVER CORE",
      designation: "EMBLEM // ACTIVE",
      threat: "MAXIMUM",
      lines: [
        "> ты нажал слишком много раз.",
        "> ядро пробуждается...",
        "> //:absoluteSolver_execute",
        "> отмена невозможна.",
      ],
    },
  };
  SECRETS["01000001"] = SECRETS.help; // двоичный код тоже работает

  /* ========== СТИЛИ ========== */
  const css = `
  .ee-glitch{animation:ee-shake .08s steps(2) 8,ee-hue .7s linear 1}
  @keyframes ee-shake{0%{transform:translate(3px,-2px)}50%{transform:translate(-4px,3px)}100%{transform:translate(2px,1px)}}
  @keyframes ee-hue{30%{filter:hue-rotate(180deg) saturate(4) contrast(1.6)}60%{filter:invert(1)}}
  .ee-overlay{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;
    background:rgba(7,8,8,.92);font-family:"Share Tech Mono","Courier New",monospace;opacity:0;transition:opacity .2s}
  .ee-overlay.show{opacity:1}
  .ee-overlay::before{content:"";position:absolute;inset:0;pointer-events:none;
    background:repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 1px,transparent 1px 3px)}
  .ee-box{position:relative;width:100%;max-width:520px;border:1px solid #ff2a4d;background:#0d0f0f;color:#e8e8e8;
    padding:22px;box-shadow:0 0 30px rgba(255,42,77,.35)}
  .ee-tag{color:#ff2a4d;font-size:12px;letter-spacing:.15em}
  .ee-title{margin:8px 0 14px;font-size:30px;color:#fff;text-shadow:2px 0 #ff2a4d,-2px 0 #00e5ff;animation:ee-split 1.2s infinite}
  @keyframes ee-split{95%{text-shadow:-6px 0 #ff2a4d,6px 0 #00e5ff}}
  .ee-row{font-size:14px;margin:4px 0}.ee-row b{color:#ffd23f}
  .ee-log{margin-top:14px;min-height:120px;font-size:14px;line-height:1.6;white-space:pre-wrap;color:#9dffb0}
  .ee-close{position:absolute;top:8px;right:12px;background:none;border:0;color:#ff2a4d;font-size:24px;cursor:pointer}
  .ee-close:focus-visible{outline:2px solid #ffd23f}
  .ee-flip{transform:rotate(180deg)!important;transition:transform .8s}
  .ee-spin{animation:ee-spin 1.5s cubic-bezier(.5,0,.2,1)}
  @keyframes ee-spin{to{transform:rotate(1080deg)}}
  body.ee-infected{filter:sepia(1) hue-rotate(-50deg) saturate(5)}
  .ee-compromised{color:#ff2a4d!important;animation:ee-blink .5s steps(1) infinite}
  @keyframes ee-blink{50%{opacity:.3}}
  body.ee-night{filter:brightness(.7) contrast(1.1)}
  .ee-watching{position:fixed;right:14px;bottom:14px;z-index:9999;font:12px "Share Tech Mono",monospace;
    color:#ff2a4d;opacity:.6;letter-spacing:.2em;pointer-events:none;animation:ee-blink 2s steps(1) infinite}
  body.ee-idle{animation:ee-idle 6s ease-in-out infinite}
  @keyframes ee-idle{50%{filter:hue-rotate(40deg) blur(.6px) contrast(1.3)}}
  .binary{cursor:pointer}
  @media (prefers-reduced-motion:reduce){.ee-glitch,.ee-title,.ee-spin,body.ee-idle,.ee-compromised,.ee-watching{animation:none}}
  `;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  function glitch() {
    document.body.classList.add("ee-glitch");
    setTimeout(() => document.body.classList.remove("ee-glitch"), 800);
  }

  /* ========== ОКНО СКРЫТОЙ ЗАПИСИ ========== */
  let open = false;
  function showSecret(key) {
    const s = SECRETS[key];
    if (open || !s) return;
    open = true;
    glitch();
    const ov = document.createElement("div");
    ov.className = "ee-overlay";
    ov.innerHTML = `<div class="ee-box" role="dialog" aria-modal="true" aria-label="Скрытая запись">
      <button class="ee-close" aria-label="Закрыть">×</button>
      <div class="ee-tag"></div><div class="ee-title"></div>
      <div class="ee-row">DESIGNATION: <b class="ee-d"></b></div>
      <div class="ee-row">THREAT: <b class="ee-t"></b></div>
      <div class="ee-log"></div></div>`;
    ov.querySelector(".ee-tag").textContent = s.tag;
    ov.querySelector(".ee-title").textContent = s.title;
    ov.querySelector(".ee-d").textContent = s.designation;
    ov.querySelector(".ee-t").textContent = s.threat;
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add("show"));

    const log = ov.querySelector(".ee-log");
    const text = s.lines.join("\n");
    let i = 0;
    const timer = setInterval(() => {
      log.textContent = text.slice(0, ++i);
      if (i >= text.length) clearInterval(timer);
    }, 25);

    function close() {
      clearInterval(timer);
      ov.remove();
      open = false;
      document.removeEventListener("keydown", onKey);
    }
    function onKey(e) {
      if (e.key === "Escape") close();
    }
    ov.querySelector(".ee-close").onclick = close;
    ov.addEventListener("click", (e) => {
      if (e.target === ov) close();
    });
    document.addEventListener("keydown", onKey);
    ov.querySelector(".ee-close").focus();
  }

  /* ========== 2. ПОИСК: секретные слова + имя задом наперёд ========== */
  const search = document.getElementById("search");
  if (search) {
    search.addEventListener("input", () => {
      const value = search.value.trim().toLowerCase();
      if (SECRETS[value] && value !== "emblem") return showSecret(value);

      // секретный узел: ввести "0x00" в поиск → переход на скрытую страницу
      if (value === "0x00") {
        glitch();
        document.body.classList.add("ee-infected");
        setTimeout(() => {
          window.location.href = "solver.html";
        }, 900);
        return;
      }

      // имя задом наперёд: "izu" → карточка UZI вверх ногами
      if (value.length < 3) return;
      const reversed = value.split("").reverse().join("");
      if (reversed === value) return;
      const card = [...document.querySelectorAll(".card")].find(
        (c) => (c.dataset.name || "").toLowerCase() === reversed,
      );
      if (!card) return;
      setTimeout(() => {
        search.value = reversed;
        search.dispatchEvent(new Event("input"));
        glitch();
        card.classList.add("ee-flip");
        setTimeout(() => card.classList.remove("ee-flip"), 4000);
      }, 400);
    });
  }

  /* ========== 3. KONAMI-КОД → режим заражения ========== */
  const KONAMI = [
    "arrowup",
    "arrowup",
    "arrowdown",
    "arrowdown",
    "arrowleft",
    "arrowright",
    "arrowleft",
    "arrowright",
    "b",
    "a",
  ];
  let konamiPos = 0;
  let infectTimer = null;
  const GLITCH_CHARS = "▓▒░█#@%&$/\\|<>?!";

  function toggleInfection() {
    const on = document.body.classList.toggle("ee-infected");
    glitch();
    clearInterval(infectTimer);
    if (!on) return;
    infectTimer = setInterval(() => {
      const els = [...document.querySelectorAll("h2, h3, .mini-title")].filter(
        (el) => el.children.length === 0 && el.textContent.trim(),
      );
      const el = els[Math.floor(Math.random() * els.length)];
      if (!el || el.dataset.eeBusy) return;
      el.dataset.eeBusy = "1";
      const original = el.textContent;
      el.textContent = original.replace(/\S/g, (ch) =>
        Math.random() < 0.35
          ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
          : ch,
      );
      setTimeout(() => {
        el.textContent = original;
        delete el.dataset.eeBusy;
      }, 300);
    }, 400);
  }

  /* ========== 4. НАБРАТЬ «solver» БЕЗ ПОЛЯ ВВОДА ========== */
  let typed = "";

  document.addEventListener("keydown", (e) => {
    const key = e.key.toLowerCase();

    // Konami работает везде
    konamiPos =
      key === KONAMI[konamiPos] ? konamiPos + 1 : key === KONAMI[0] ? 1 : 0;
    if (konamiPos === KONAMI.length) {
      konamiPos = 0;
      toggleInfection();
    }

    // слово «solver» — только когда не печатаешь в поле
    const t = e.target;
    if (t.matches && t.matches("input, textarea, [contenteditable]")) return;
    if (key.length !== 1) return;
    typed = (typed + key).slice(-10);
    if (typed.endsWith("solver")) {
      typed = "";
      showSecret("solver");
    }
  });

  /* ========== 5. 7 КЛИКОВ ПО ЭМБЛЕМЕ ========== */
  document
    .querySelectorAll(".solver-icon img, .logo-symbol img")
    .forEach((img) => {
      let clicks = 0,
        resetTimer;
      img.style.cursor = "pointer";
      img.addEventListener("click", () => {
        clicks++;
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => (clicks = 0), 2000);
        if (clicks < 7) return;
        clicks = 0;
        img.classList.add("ee-spin");
        setTimeout(() => {
          img.classList.remove("ee-spin");
          showSecret("emblem");
        }, 1500);
      });
    });

  /* ========== 6. ДОЛГОЕ НАЖАТИЕ НА «ONLINE» ========== */
  const online = document.querySelector(".online");
  if (online) {
    const originalText = online.textContent;
    let holdTimer;
    const start = (e) => {
      e.preventDefault();
      holdTimer = setTimeout(() => {
        const hacked = online.classList.toggle("ee-compromised");
        online.textContent = hacked ? "● COMPROMISED" : originalText;
        glitch();
      }, 1500);
    };
    const stop = () => clearTimeout(holdTimer);
    online.style.cursor = "pointer";
    online.style.userSelect = "none";
    online.addEventListener("mousedown", start);
    online.addEventListener("touchstart", start, { passive: false });
    ["mouseup", "mouseleave", "touchend", "touchcancel"].forEach((ev) =>
      online.addEventListener(ev, stop),
    );
  }

  /* ========== 7. НОЧНОЙ РЕЖИМ (00:00–03:00) ========== */
  if (new Date().getHours() < 3) {
    document.body.classList.add("ee-night");
    const w = document.createElement("div");
    w.className = "ee-watching";
    w.textContent = "they are watching";
    document.body.appendChild(w);
  }

  /* ========== 8. БЕЗДЕЙСТВИЕ 3 МИНУТЫ → экран «глючит» ========== */
  let idleTimer;
  function resetIdle() {
    document.body.classList.remove("ee-idle");
    clearTimeout(idleTimer);
    idleTimer = setTimeout(
      () => document.body.classList.add("ee-idle"),
      3 * 60 * 1000,
    );
  }
  ["mousemove", "keydown", "scroll", "touchstart", "click"].forEach((ev) =>
    window.addEventListener(ev, resetIdle, { passive: true }),
  );
  resetIdle();

  /* ========== 9. ДВОИЧНЫЙ КОД В ОКНЕ ПЕРСОНАЖА → расшифровка ========== */
  document.querySelectorAll(".binary").forEach((bin) => {
    const originalHTML = bin.innerHTML;
    let decoded = false,
      busy = false;
    bin.title = "decode?";
    bin.addEventListener("click", () => {
      if (busy) return;
      if (decoded) {
        bin.innerHTML = originalHTML;
        decoded = false;
        return;
      }
      busy = true;
      const target = "ABSOLUTE SOLVER";
      let step = 0;
      const timer = setInterval(() => {
        step++;
        bin.textContent = target
          .split("")
          .map((ch, i) =>
            i < step / 2 || ch === " " ? ch : Math.random() < 0.5 ? "0" : "1",
          )
          .join("");
        if (step / 2 >= target.length) {
          clearInterval(timer);
          busy = false;
          decoded = true;
        }
      }, 40);
    });
  });

  /* ========== 11. СКРИМЕР: много тапов по карточке CYN ========== */
  const SCREAMER_IMG = "cyn-screamer.png"; // картинка лежит рядом с index.html
  const TAPS_NEEDED = 6;
  const SCREAMER_CARDS = ["cyn", "cyntessa"]; // на каких карточках срабатывает
  const preload = new Image();
  preload.src = SCREAMER_IMG;

  const scrCss = document.createElement("style");
  scrCss.textContent = `
  .ee-scream{position:fixed;inset:0;z-index:100000;background:#000;display:flex;align-items:center;justify-content:center;
    overflow:hidden;cursor:pointer}
  .ee-scream img{width:100vmax;height:100vmax;object-fit:cover;animation:ee-zoom .25s ease-out forwards,ee-quake .05s linear infinite}
  .ee-scream::after{content:"";position:absolute;inset:0;background:#ff0000;mix-blend-mode:overlay;animation:ee-flash .12s steps(1) infinite}
  @keyframes ee-zoom{from{transform:scale(.3)}to{transform:scale(1.15)}}
  @keyframes ee-quake{0%{translate:8px -6px}25%{translate:-10px 5px}50%{translate:6px 9px}75%{translate:-7px -8px}}
  @keyframes ee-flash{50%{opacity:0}}
  @media (prefers-reduced-motion:reduce){.ee-scream img,.ee-scream::after{animation:none}}
  `;
  document.head.appendChild(scrCss);

  function screamSound() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const len = ctx.sampleRate * 1.4;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const osc = ctx.createOscillator();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(900, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 1.4);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.35, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.4);
      noise.connect(gain);
      osc.connect(gain);
      gain.connect(ctx.destination);
      noise.start();
      osc.start();
      noise.stop(ctx.currentTime + 1.4);
      osc.stop(ctx.currentTime + 1.4);
      setTimeout(() => ctx.close(), 1600);
    } catch (e) {}
  }

  function showScreamer() {
    if (document.querySelector(".ee-scream")) return;
    // закрываем окно персонажа, если открылось
    if (typeof closeCard === "function") closeCard();
    const box = document.createElement("div");
    box.className = "ee-scream";
    const img = document.createElement("img");
    img.src = SCREAMER_IMG;
    img.alt = "";
    box.append(img);
    document.body.append(box);
    screamSound();
    if (navigator.vibrate) navigator.vibrate([200, 50, 300]);
    const remove = () => box.remove();
    box.addEventListener("click", remove);
    setTimeout(remove, 1500);
  }

  let cynTaps = 0,
    cynTimer;
  document.addEventListener(
    "click",
    (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (
        !card ||
        !SCREAMER_CARDS.includes((card.dataset.name || "").toLowerCase())
      )
        return;
      cynTaps++;
      clearTimeout(cynTimer);
      cynTimer = setTimeout(() => (cynTaps = 0), 1500);
      if (cynTaps >= TAPS_NEEDED) {
        cynTaps = 0;
        setTimeout(showScreamer, 50);
      }
    },
    true,
  );

  /* ========== 10. СООБЩЕНИЕ В КОНСОЛИ (F12) ========== */
  console.log(
    "%cACCESS DENIED",
    "color:#ff2a4d;font-size:28px;font-weight:bold;text-shadow:2px 0 #00e5ff",
  );
  console.log("%cnice try. но раз ты здесь...", "color:#9dffb0;font-size:14px");
  console.log("%c//: hidden node → 0x00", "color:#ffd23f;font-size:12px");
})();
