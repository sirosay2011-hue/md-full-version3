/* ПЕРЕКЛЮЧАТЕЛЬ ЯЗЫКА RU / EN / UZ
   Подключение: в index.html перед </body>, после остальных скриптов:
   <script src="lang-switch.js" defer></script>
   Перевод делает Google Translate (автоматически, весь сайт, включая описания персонажей).
*/
(function () {
  "use strict";

  const LANGS = [
    { code: "ru", label: "RU" },
    { code: "en", label: "EN" },
    { code: "uz", label: "UZ" }
  ];
  const SOURCE = "ru"; // язык, на котором написан сайт

  /* ---- текущий язык (из cookie, которую читает Google) ---- */
  function getCookie(name) {
    const m = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
    return m ? decodeURIComponent(m[1]) : "";
  }
  function currentLang() {
    const m = getCookie("googtrans").match(/^\/[a-z-]+\/([a-z-]+)$/i);
    return m && LANGS.some(l => l.code === m[1]) ? m[1] : SOURCE;
  }
  function setLang(code) {
    const past = "expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/";
    if (code === SOURCE) {
      document.cookie = "googtrans=; " + past;
      document.cookie = "googtrans=; " + past + "; domain=" + location.hostname;
    } else {
      document.cookie = "googtrans=/" + SOURCE + "/" + code + "; path=/";
    }
    try { localStorage.setItem("lang", code); } catch (e) {}
    location.reload();
  }

  const lang = currentLang();
  document.documentElement.lang = lang;

  /* ---- стили: прячем виджет Google, оформляем кнопки ---- */
  const style = document.createElement("style");
  style.textContent = `
    .goog-te-banner-frame, .skiptranslate iframe, #goog-gt-tt, .goog-te-balloon-frame,
    .goog-tooltip, .goog-te-gadget-icon { display: none !important; }
    body { top: 0 !important; }
    .goog-text-highlight { background: none !important; box-shadow: none !important; }
    #google_translate_element { position: absolute; left: -9999px; top: 0; }
    .lang-switch { display: flex; gap: 4px; margin: 0 14px; font-family: "Share Tech Mono", monospace; }
    .lang-switch button { background: transparent; color: inherit; border: 1px solid currentColor; opacity: .5;
      padding: 4px 8px; font: inherit; font-size: 12px; letter-spacing: .08em; cursor: pointer; }
    .lang-switch button:hover { opacity: .85; }
    .lang-switch button.active { opacity: 1; background: rgba(255,255,255,.12); }
    .lang-switch button:focus-visible { outline: 2px solid #ffd23f; }
  `;
  document.head.appendChild(style);

  /* ---- кнопки RU / EN / UZ в шапке ---- */
  const box = document.createElement("div");
  box.className = "lang-switch notranslate";
  box.setAttribute("translate", "no");
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "Language");
  LANGS.forEach(l => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = l.label;
    if (l.code === lang) { b.classList.add("active"); b.setAttribute("aria-pressed", "true"); }
    b.addEventListener("click", () => { if (l.code !== lang) setLang(l.code); });
    box.appendChild(b);
  });
  const navbar = document.querySelector(".navbar");
  const online = document.querySelector(".online");
  if (navbar && online) navbar.insertBefore(box, online);
  else if (navbar) navbar.appendChild(box);
  else { box.style.cssText = "position:fixed;top:10px;right:10px;z-index:9999"; document.body.appendChild(box); }

  if (lang === SOURCE) return; // русский — перевод не нужен

  /* ---- имена персонажей и названия не переводим ---- */
  document.querySelectorAll(".card").forEach(card => {
    const name = (card.dataset.name || "").trim();
    card.querySelectorAll("*").forEach(el => {
      if (!el.children.length && el.textContent.trim() === name) {
        el.setAttribute("translate", "no");
        el.classList.add("notranslate");
      }
    });
  });
  /* ---- заголовки и главные элементы не переводим ----
     Добавляй сюда свои селекторы, если хочешь оставить что-то на оригинальном языке */
  const NO_TRANSLATE = "h1, h2, h3, h4, .mini-title, .logo, nav a, .filter, .main-button, .records:has(#counter), .section-number, .online, footer, #modalTitle, .ep-num, .ep-title";

  function markNoTranslate(root) {
    const list = root.matches && root.matches(NO_TRANSLATE) ? [root] : [];
    root.querySelectorAll && list.push(...root.querySelectorAll(NO_TRANSLATE));
    list.forEach(el => {
      el.setAttribute("translate", "no");
      el.classList.add("notranslate");
    });
  }
  markNoTranslate(document.body);

  // элементы, которые скрипты сайта добавят позже (например, раздел серий)
  new MutationObserver(muts => muts.forEach(m =>
    m.addedNodes.forEach(n => n.nodeType === 1 && markNoTranslate(n))
  )).observe(document.body, { childList: true, subtree: true });

  /* ---- подключаем Google Translate ---- */
  const holder = document.createElement("div");
  holder.id = "google_translate_element";
  document.body.appendChild(holder);

  window.__initGoogleTranslate = function () {
    new google.translate.TranslateElement({
      pageLanguage: SOURCE,
      includedLanguages: LANGS.map(l => l.code).join(","),
      autoDisplay: false
    }, "google_translate_element");
  };
  const s = document.createElement("script");
  s.src = "https://translate.google.com/translate_a/element.js?cb=__initGoogleTranslate";
  s.async = true;
  document.body.appendChild(s);

  /* ---- повторный перевод для текста, который скрипты сайта вставляют ПОСЛЕ загрузки ----
     (окно персонажа: описание, дебют, озвучка; ответы викторины; названия видео и т.д.)
     Google сам такой текст часто пропускает, поэтому мы просим его перевести страницу ещё раз. */
  let ignoreUntil = 0, retimer = null;

  function retranslate() {
    const sel = document.querySelector(".goog-te-combo");
    if (!sel) return;
    ignoreUntil = Date.now() + 900;       // не реагируем на изменения от самого Google
    sel.value = lang;
    sel.dispatchEvent(new Event("change"));
  }

  function isGoogleChange(rec) {
    const isFont = n => n.nodeName === "FONT";
    if ([...rec.addedNodes, ...rec.removedNodes].some(isFont)) return true;
    const el = rec.target.nodeType === 1 ? rec.target : rec.target.parentElement;
    return !!(el && el.closest("font, .skiptranslate, #google_translate_element, .lang-switch, #adv"));
  }

  new MutationObserver(recs => {
    if (Date.now() < ignoreUntil) return;
    if (recs.every(isGoogleChange)) return;
    clearTimeout(retimer);
    retimer = setTimeout(retranslate, 500);
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
})();