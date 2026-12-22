(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* localStorage может быть недоступен (приватный режим), поэтому всё в try/catch */
  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* не страшно */ }
    }
  };

  /* ============================ ЭКВАЛАЙЗЕР ============================ */

  const eq = document.getElementById("eq");

  if (eq) {
    for (let i = 0; i < 36; i++) {
      const bar = document.createElement("i");
      bar.style.setProperty("--h", (0.3 + Math.random() * 0.7).toFixed(2));
      bar.style.setProperty("--t", (0.55 + Math.random() * 0.9).toFixed(2) + "s");
      bar.style.setProperty("--d", "-" + (Math.random() * 1.5).toFixed(2) + "s");
      eq.append(bar);
    }
  }


  /* ============================ РЕЙТИНГ ============================ */

  const EPISODES = [
    ["ep1", "PILOT", "29.10.2021"],
    ["ep2", "HEARTBEAT", "18.11.2022"],
    ["ep3", "THE PROMENING", "17.02.2023"],
    ["ep4", "CABIN FEVER", "07.04.2023"],
    ["ep5", "HOME", "09.06.2023"],
    ["ep6", "DEAD END", "18.08.2023"],
    ["ep7", "MASS DESTRUCTION", "29.03.2024"],
    ["ep8", "ABSOLUTE END", "23.08.2024"]
  ];

  const RATINGS_KEY = "md_ratings_v1";
  const ratings = store.get(RATINGS_KEY, {});

  EPISODES.forEach(([id]) => {
    const r = ratings[id] || {};
    ratings[id] = { e: Number(r.e) || 0, m: Number(r.m) || 0 };
  });

  const rateList = document.getElementById("rateList");
  const boardEl = document.getElementById("board");
  const boardMsg = document.getElementById("boardMsg");
  const boardTabs = document.querySelectorAll("#boardTabs button");

  let sortMode = "total";

  const rows = {};     // элементы строк рейтинга
  const items = {};    // элементы строк топа

  function pipGroup(id, kind, label) {
    const wrap = document.createElement("div");
    wrap.className = "pip-row";

    const name = document.createElement("span");
    name.textContent = label;

    const pips = document.createElement("div");
    pips.className = "pips";
    pips.setAttribute("role", "radiogroup");
    pips.setAttribute("aria-label", label + ": " + id);

    /* кнопки в обратном порядке: row-reverse в CSS показывает их как 1…10 */
    for (let v = 10; v >= 1; v--) {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.v = v;
      b.setAttribute("role", "radio");
      b.setAttribute("aria-label", "Оценка " + v + " из 10");
      b.addEventListener("click", () => setRating(id, kind, v));
      pips.append(b);
    }

    const val = document.createElement("span");
    val.className = "pip-val";

    wrap.append(name, pips, val);
    return { wrap, pips, val };
  }

  EPISODES.forEach(([id, name, date], i) => {
    const row = document.createElement("div");
    row.className = "rate";

    const num = document.createElement("b");
    num.textContent = String(i + 1).padStart(2, "0");

    const h = document.createElement("h4");
    h.textContent = name;
    const small = document.createElement("small");
    small.textContent = date;
    h.append(small);

    const ep = pipGroup(id, "e", "СЕРИЯ");
    const mu = pipGroup(id, "m", "МУЗЫКА");

    row.append(num, h, ep.wrap, mu.wrap);
    rateList.append(row);
    rows[id] = { row, e: ep, m: mu };

    const li = document.createElement("li");
    const rank = document.createElement("span");
    rank.className = "rank";
    const mid = document.createElement("div");
    const t = document.createElement("div");
    t.textContent = name;
    const bar = document.createElement("div");
    bar.className = "bar";
    const fill = document.createElement("i");
    bar.append(fill);
    mid.append(t, bar);
    const score = document.createElement("span");
    score.className = "score";
    li.append(rank, mid, score);
    items[id] = { li, rank, fill, score, name };
  });

  function paintPips(id) {
    const r = ratings[id];

    ["e", "m"].forEach((kind) => {
      const g = rows[id][kind];
      g.pips.querySelectorAll("button").forEach((b) => {
        const on = Number(b.dataset.v) <= r[kind];
        b.classList.toggle("on", on);
        b.setAttribute("aria-checked", Number(b.dataset.v) === r[kind] ? "true" : "false");
      });
      g.val.textContent = r[kind] ? r[kind] : "–";
    });

    rows[id].row.classList.toggle("rated", r.e > 0 || r.m > 0);
  }

  function scoreOf(id) {
    const r = ratings[id];

    if (sortMode === "e") return r.e || null;
    if (sortMode === "m") return r.m || null;

    const parts = [r.e, r.m].filter(Boolean);
    return parts.length ? parts.reduce((a, b) => a + b, 0) / parts.length : null;
  }

  /* FLIP: строки плавно переезжают на новые места, когда меняется порядок */
  function renderBoard() {
    const first = {};
    EPISODES.forEach(([id]) => { first[id] = items[id].li.getBoundingClientRect().top; });

    const sorted = EPISODES.map(([id], i) => ({ id, i, s: scoreOf(id) }))
      .sort((a, b) => (b.s ?? -1) - (a.s ?? -1) || a.i - b.i);

    sorted.forEach((o, place) => {
      const it = items[o.id];
      it.li.className = "";
      it.li.classList.toggle("unrated", o.s === null);
      if (o.s !== null && place < 3) it.li.classList.add("top" + (place + 1));
      it.rank.textContent = place + 1;
      it.score.textContent = o.s === null ? "–" : o.s.toFixed(1);
      it.fill.style.width = o.s === null ? "0%" : (o.s * 10) + "%";
      boardEl.append(it.li);
    });

    if (!reduceMotion) {
      EPISODES.forEach(([id]) => {
        const li = items[id].li;
        const dy = first[id] - li.getBoundingClientRect().top;
        if (!dy) return;
        li.style.transition = "none";
        li.style.transform = "translateY(" + dy + "px)";
        requestAnimationFrame(() => {
          li.style.transition = "transform 0.45s ease";
          li.style.transform = "";
        });
      });
    }
  }

  function setRating(id, kind, v) {
    ratings[id][kind] = ratings[id][kind] === v ? 0 : v;
    store.set(RATINGS_KEY, ratings);
    paintPips(id);
    renderBoard();
  }

  boardTabs.forEach((b) => {
    b.addEventListener("click", () => {
      sortMode = b.dataset.sort;
      boardTabs.forEach((x) => {
        x.classList.toggle("active", x === b);
        x.setAttribute("aria-selected", x === b ? "true" : "false");
      });
      renderBoard();
    });
  });

  function say(text) {
    boardMsg.textContent = text;
    clearTimeout(say.t);
    say.t = setTimeout(() => { boardMsg.textContent = ""; }, 3500);
  }

  document.getElementById("copyTop").addEventListener("click", () => {
    const ranked = EPISODES.map(([id, name], i) => ({ name, s: scoreOf(id), i }))
      .filter((o) => o.s !== null)
      .sort((a, b) => b.s - a.s || a.i - b.i);

    if (!ranked.length) { say("Сначала поставьте хотя бы одну оценку."); return; }

    const title = { total: "общий", e: "по сериям", m: "по музыке" }[sortMode];
    const text = "Мой топ серий Murder Drones (" + title + "):\n" +
      ranked.map((o, k) => (k + 1) + ". " + o.name + " — " + o.s.toFixed(1)).join("\n");

    const done = () => say("Топ скопирован в буфер обмена.");

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, () => say("Не удалось скопировать."));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.append(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { say("Не удалось скопировать."); }
      ta.remove();
    }
  });

  /* сброс с подтверждением на самой кнопке, без всплывающих окон */
  const resetBtn = document.getElementById("resetRatings");
  let resetArmed = false;

  resetBtn.addEventListener("click", () => {
    if (!resetArmed) {
      resetArmed = true;
      resetBtn.textContent = "ТОЧНО СБРОСИТЬ?";
      setTimeout(() => { resetArmed = false; resetBtn.textContent = "СБРОСИТЬ"; }, 3000);
      return;
    }

    resetArmed = false;
    resetBtn.textContent = "СБРОСИТЬ";
    EPISODES.forEach(([id]) => { ratings[id] = { e: 0, m: 0 }; paintPips(id); });
    store.set(RATINGS_KEY, ratings);
    renderBoard();
    say("Рейтинг сброшен.");
  });

  EPISODES.forEach(([id]) => paintPips(id));
  renderBoard();


  /* ============================ ТРЕКИ ============================ */

  /* Vol.1: полный список из Deezer (альбом 417801927). Четвёртое значение: ID трека для плеера */
  const TRACKS = [
    ["01", "Spooky Flashback? ooooo", "1:04", "2192520677"],
    ["02", "Buddies Chillin’", "1:42", "2192520687"],
    ["03", "Heart Emoji", "1:13", "2192520697"],
    ["04", "Buddies Chillin’, But Outside", "0:54", "2192520707"],
    ["05", "Gimme a Hand", "1:28", "2192520717"],
    ["06", "Aaaahhh", "0:50", "2192520727"],
    ["07", "Eldritch J XD", "1:42", "2192520737"],
    ["08", "кукла", "1:14", "2192520747"],
    ["09", "Gimme an Arm", "1:19", "2192520757"],
    ["10", "Uuugghhh", "1:44", "2192520767"],
    ["11", "Dapper", "2:06", "2192520777"],
    ["12", "BATHTUB", "1:30", "2192520787"],
    ["13", "Get Prommed :3", "3:55", "2192520797"],
    ["14", "The Knife Dance", "1:11", "2192520807"],
    ["15", "Yum Yum", "2:26", "2192520817"],
    ["16", "Space Girl", "0:55", "2192520827"]
  ];

  /* Остальные треки: у них нет ID Deezer, поэтому вместо плеера открывается поиск на YouTube.
     Названия взяты из плейлистов и каталогов, длительность неизвестна. */
  const PILOT = [
    ["01", "Murder Drones", "—"],
    ["02", "Murder Brings (Trailer Theme)", "—"],
    ["03", "Click", "—"],
    ["04", "The Dad-ening 2: It's Actually Personal", "—"],
    ["05", "Whispers in the Sky", "—"],
    ["06", "Goth Girl Anime Lover Vs Wholesome Killer Boy", "—"],
    ["07", "Uzi Needs a Time Out", "—"],
    ["08", "Gin Rummy", "—"],
    ["09", "Uzi Doesn't Read The Assignment", "—"],
    ["10", "V and J Seem Nice", "—"]
  ];

  const MORE = [
    ["01", "Forever", "—"],
    ["02", "Eternal DESTROYER", "—"],
    ["03", "Uzi and N: The Drone Killers", "—"],
    ["04", "Falling With You", "—"],
    ["05", "Falling... For You??", "—"],
    ["06", "Bite Me (feat. Zephyrianna)", "—"],
    ["07", "Solver Uzi", "—"],
    ["08", "Criss-Cross Apple Sauce", "—"],
    ["09", "ok yeah that's Pretty Dark", "—"]
  ];

  const GROUPS = [
    { id: "tracks", list: TRACKS },
    { id: "tracksPilot", list: PILOT },
    { id: "tracksMore", list: MORE }
  ];
  const ALL = GROUPS.reduce((acc, g) => acc.concat(g.list), []);

  const LIKES_KEY = "md_likes_v1";
  let likes = store.get(LIKES_KEY, []);
  if (!Array.isArray(likes)) likes = [];

  const likeList = document.getElementById("likeList");
  const likeCount = document.getElementById("likeCount");
  const trackEls = {};

  /* мини-плеер: настоящий трек подгружается через виджет Deezer только по клику на название */
  const trackPlayer = document.createElement("div");
  trackPlayer.className = "track-player";
  trackPlayer.hidden = true;
  document.getElementById("tracks").before(trackPlayer);

  function playTrack(name) {
    const t = ALL.find((x) => x[1] === name);
    if (!t) return;

    if (typeof stopRiff === "function" && riffTimer) stopRiff();

    ALL.forEach(([, n]) => trackEls[n].li.classList.toggle("playing", n === name));

    const label = document.createElement("div");
    label.className = "tp-label";
    label.textContent = "СЕЙЧАС ИГРАЕТ // " + t[0] + " " + t[1];

    const link = document.createElement("a");
    link.target = "_blank";
    link.rel = "noopener";

    if (t[3]) {
      const frame = document.createElement("iframe");
      frame.src = "https://widget.deezer.com/widget/dark/track/" + t[3] + "?tracklist=false&autoplay=true";
      frame.title = "Deezer: " + t[1];
      frame.allow = "autoplay; encrypted-media; clipboard-write";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      link.href = "https://www.deezer.com/track/" + t[3];
      link.textContent = "ОТКРЫТЬ НА DEEZER →";
      trackPlayer.textContent = "";
      trackPlayer.append(label, frame, link);
    } else {
      link.href = "https://www.youtube.com/results?search_query=" +
        encodeURIComponent("Murder Drones " + t[1] + " AJ DiSpirito");
      link.textContent = "СЛУШАТЬ НА YOUTUBE →";
      trackPlayer.textContent = "";
      trackPlayer.append(label, link);
    }

    trackPlayer.hidden = false;
  }

  GROUPS.forEach((g) => g.list.forEach(([n, name, dur]) => {
    const li = document.createElement("li");
    li.dataset.n = n;

    const title = document.createElement("button");
    title.type = "button";
    title.className = "t-play";
    title.textContent = name;
    title.setAttribute("aria-label", "Слушать: " + name);
    title.addEventListener("click", () => playTrack(name));

    const d = document.createElement("span");
    d.className = "dur";
    d.textContent = dur;

    const heart = document.createElement("button");
    heart.type = "button";
    heart.className = "heart";
    heart.setAttribute("aria-label", "Добавить в любимые: " + name);
    heart.setAttribute("aria-pressed", "false");
    heart.addEventListener("click", () => toggleLike(name));

    li.append(title, d, heart);
    document.getElementById(g.id).append(li);
    trackEls[name] = { li, heart };
  }));

  function toggleLike(name) {
    const i = likes.indexOf(name);
    if (i >= 0) likes.splice(i, 1); else likes.push(name);
    store.set(LIKES_KEY, likes);
    renderLikes();
  }

  function renderLikes() {
    ALL.forEach(([, name]) => {
      const on = likes.includes(name);
      trackEls[name].li.classList.toggle("liked", on);
      trackEls[name].heart.setAttribute("aria-pressed", on ? "true" : "false");
    });

    likeCount.textContent = likes.length;
    likeList.textContent = "";

    if (!likes.length) {
      const empty = document.createElement("li");
      empty.className = "empty";
      empty.textContent = "Пока пусто: нажмите на сердце у любого трека.";
      likeList.append(empty);
      return;
    }

    likes.forEach((name) => {
      const li = document.createElement("li");
      li.textContent = name;
      likeList.append(li);
    });
  }

  renderLikes();


  /* ============================ КЛИП ============================ */

  const player = document.getElementById("player");

  if (player) {
    const VIDEO = { id: "cEWQlcRYY3o", title: "FIGHT TIL' I'M GOOD ENOUGH", sub: "Официальный клип GLITCH и The Living Tombstone" };

    const facade = document.createElement("button");
    facade.type = "button";
    facade.className = "facade";
    facade.setAttribute("aria-label", "Запустить клип: " + VIDEO.title);

    const img = document.createElement("img");
    img.alt = "";
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.src = "https://i.ytimg.com/vi/" + VIDEO.id + "/hqdefault.jpg";
    img.addEventListener("error", () => img.remove());

    const play = document.createElement("span");
    play.className = "play";
    const t = document.createElement("span");
    t.className = "ftitle";
    t.textContent = VIDEO.title;
    const s = document.createElement("span");
    s.className = "fsub";
    s.textContent = VIDEO.sub;

    facade.append(img, play, t, s);

    /* настоящий плеер YouTube подключается только после клика */
    facade.addEventListener("click", () => {
      const frame = document.createElement("iframe");
      frame.src = "https://www.youtube-nocookie.com/embed/" + VIDEO.id + "?autoplay=1&rel=0";
      frame.title = VIDEO.title;
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen";
      frame.allowFullscreen = true;
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      player.textContent = "";
      player.append(frame);
    });

    player.append(facade);
  }


  /* ============================ СИНТЕЗАТОР ============================ */

  /* Тембры сделаны в духе электронной музыки сериала: грубый лид с дисторшном,
     басовый «вобл», глитч-заикание и 8-битный арпеджио. Мелодий из сериала здесь нет. */

  const NOTES = [
    ["A", "A3", 220.0], ["S", "C4", 261.63], ["D", "D4", 293.66], ["F", "E4", 329.63],
    ["G", "G4", 392.0], ["H", "A4", 440.0], ["J", "C5", 523.25], ["K", "D5", 587.33]
  ];

  const RIFF = [0, 2, 4, 2, 5, 4, 2, 0, 1, 3, 4, 3, 6, 4, 2, 1];

  const padsEl = document.getElementById("pads");
  const waveSel = document.getElementById("wave");
  const riffBtn = document.getElementById("riff");
  const scope = document.getElementById("scope");
  const sctx = scope.getContext("2d");

  let ac = null;
  let analyser = null;
  let master = null;
  let sendIn = null;
  let noiseBuf = null;
  let DIST = null;
  let DIST_HARD = null;
  let CRUSH = null;
  const padEls = [];

  /* кривые для дисторшна и «битовой» крошки */
  function distCurve(k) {
    const c = new Float32Array(1024);
    for (let i = 0; i < c.length; i++) {
      const x = (i / (c.length - 1)) * 2 - 1;
      c[i] = ((1 + k) * x) / (1 + k * Math.abs(x));
    }
    return c;
  }

  function crushCurve(bits) {
    const steps = Math.pow(2, bits);
    const c = new Float32Array(1024);
    for (let i = 0; i < c.length; i++) {
      const x = (i / (c.length - 1)) * 2 - 1;
      c[i] = Math.round(x * steps) / steps;
    }
    return c;
  }

  function impulse(sec, decay) {
    const len = Math.floor(ac.sampleRate * sec);
    const buf = ac.createBuffer(2, len, ac.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
    }
    return buf;
  }

  function ensureAudio() {
    if (ac) {
      if (ac.state === "suspended") ac.resume();
      return true;
    }

    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();

      master = ac.createGain();
      master.gain.value = 0.55;

      const comp = ac.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 6;
      comp.attack.value = 0.003;
      comp.release.value = 0.2;

      analyser = ac.createAnalyser();
      analyser.fftSize = 1024;

      master.connect(comp);
      comp.connect(analyser);
      analyser.connect(ac.destination);

      /* общая шина эффектов: тёмное эхо и короткая реверберация */
      sendIn = ac.createGain();

      const delay = ac.createDelay(1);
      delay.delayTime.value = 0.285;
      const fbLp = ac.createBiquadFilter();
      fbLp.type = "lowpass";
      fbLp.frequency.value = 2400;
      const fb = ac.createGain();
      fb.gain.value = 0.38;
      const delayOut = ac.createGain();
      delayOut.gain.value = 0.35;

      sendIn.connect(delay);
      delay.connect(fbLp);
      fbLp.connect(fb);
      fb.connect(delay);
      fbLp.connect(delayOut);
      delayOut.connect(master);

      const reverb = ac.createConvolver();
      reverb.buffer = impulse(1.6, 3);
      const rvOut = ac.createGain();
      rvOut.gain.value = 0.22;
      sendIn.connect(reverb);
      reverb.connect(rvOut);
      rvOut.connect(master);

      /* шум для щелчков, хэта и глитч-атаки */
      noiseBuf = ac.createBuffer(1, Math.floor(ac.sampleRate * 0.25), ac.sampleRate);
      const nd = noiseBuf.getChannelData(0);
      for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

      DIST = distCurve(18);
      DIST_HARD = distCurve(60);
      CRUSH = crushCurve(4);

      return true;
    } catch (e) {
      return false;
    }
  }

  function flash(i) {
    const el = padEls[i];
    el.classList.add("hit");
    setTimeout(() => el.classList.remove("hit"), 130);
  }

  /* выход голоса: сухой сигнал + отправка в эхо/реверб */
  function voiceOut(sendLevel) {
    const out = ac.createGain();
    out.connect(master);
    const send = ac.createGain();
    send.gain.value = sendLevel;
    out.connect(send);
    send.connect(sendIn);
    return out;
  }

  function osc(type, freq, t, detune) {
    const o = ac.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (detune) o.detune.value = detune;
    return o;
  }

  function shaper(curve) {
    const s = ac.createWaveShaper();
    s.curve = curve;
    s.oversample = "2x";
    return s;
  }

  /* SOLVER: три расстроенные пилы + суб, фильтр «хлопает» на атаке, жёсткий дисторшн */
  function voiceSolver(freq, t) {
    const dur = 0.95;
    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 7;
    lp.frequency.setValueAtTime(320, t);
    lp.frequency.exponentialRampToValueAtTime(5200, t + 0.035);
    lp.frequency.exponentialRampToValueAtTime(520, t + 0.55);

    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.22, t + 0.28);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    const pre = ac.createGain();
    pre.gain.value = 0.5;

    [-14, 0, 14].forEach((d) => {
      const o = osc("sawtooth", freq, t, d);
      o.connect(pre);
      o.start(t);
      o.stop(t + dur + 0.05);
    });

    const sub = osc("sine", freq / 2, t);
    const subG = ac.createGain();
    subG.gain.value = 0.6;
    sub.connect(subG);
    subG.connect(pre);
    sub.start(t);
    sub.stop(t + dur + 0.05);

    pre.connect(lp);
    const ws = shaper(DIST);
    lp.connect(ws);
    ws.connect(g);
    g.connect(voiceOut(0.5));
  }

  /* ДРОН: низкий вобл-бас, фильтр качается LFO */
  function voiceDrone(freq, t) {
    const dur = 0.6;
    const f = freq / 2;

    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.Q.value = 9;
    lp.frequency.setValueAtTime(700, t);

    const lfo = osc("sine", 7, t);
    const lfoG = ac.createGain();
    lfoG.gain.value = 520;
    lfo.connect(lfoG);
    lfoG.connect(lp.frequency);
    lfo.start(t);
    lfo.stop(t + dur + 0.05);

    const pre = ac.createGain();
    pre.gain.value = 0.55;

    [["square", 0], ["sawtooth", 7], ["sawtooth", -7]].forEach(([type, d]) => {
      const o = osc(type, f, t, d);
      o.connect(pre);
      o.start(t);
      o.stop(t + dur + 0.05);
    });

    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.6, t + 0.01);
    g.gain.setValueAtTime(0.5, t + dur - 0.15);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    const ws = shaper(DIST_HARD);
    pre.connect(lp);
    lp.connect(ws);
    ws.connect(g);
    g.connect(voiceOut(0.12));
  }

  /* ГЛИТЧ: заикающийся квадрат с «битовой крошкой» и щелчком */
  function voiceGlitch(freq, t) {
    const dur = 0.42;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);

    const o = osc("square", freq, t);
    const ratios = [1, 1.5, 1, 2, 0.75, 1];
    ratios.forEach((r, k) => {
      const at = t + k * 0.065;
      o.frequency.setValueAtTime(freq * r, at);
      g.gain.setValueAtTime(0.45, at);
      g.gain.setValueAtTime(0.0001, at + 0.045);
    });

    const hp = ac.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 180;

    const crush = shaper(CRUSH);
    o.connect(crush);
    crush.connect(hp);
    hp.connect(g);
    g.connect(voiceOut(0.35));
    o.start(t);
    o.stop(t + dur);

    const n = ac.createBufferSource();
    n.buffer = noiseBuf;
    const nhp = ac.createBiquadFilter();
    nhp.type = "highpass";
    nhp.frequency.value = 3500;
    const ng = ac.createGain();
    ng.gain.setValueAtTime(0.3, t);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
    n.connect(nhp);
    nhp.connect(ng);
    ng.connect(voiceOut(0));
    n.start(t);
    n.stop(t + 0.05);
  }

  /* ПИКСЕЛЬ: быстрое 8-битное арпеджио */
  function voicePixel(freq, t) {
    const dur = 0.45;
    const o = osc("square", freq, t);
    const steps = [1, 1.25, 1.5, 2, 1.5, 1.25];
    steps.forEach((r, k) => o.frequency.setValueAtTime(freq * r, t + k * 0.045));

    const lp = ac.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 6000;

    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.38, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    const crush = shaper(crushCurve(6));
    o.connect(crush);
    crush.connect(lp);
    lp.connect(g);
    g.connect(voiceOut(0.3));
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  /* простые волны, как раньше */
  function voiceBasic(type, freq, t) {
    const o = osc(type, freq, t);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);
    o.connect(g);
    g.connect(voiceOut(0.15));
    o.start(t);
    o.stop(t + 0.6);
  }

  function trigger(freq, kind) {
    const t = ac.currentTime + 0.005;
    if (kind === "solver") voiceSolver(freq, t);
    else if (kind === "drone") voiceDrone(freq, t);
    else if (kind === "glitch") voiceGlitch(freq, t);
    else if (kind === "pixel") voicePixel(freq, t);
    else voiceBasic(kind, freq, t);
  }

  function playNote(i) {
    if (!ensureAudio()) return;
    trigger(NOTES[i][2], waveSel.value);
    flash(i);
  }

  /* ударные для авто-риффа */
  function kick() {
    const t = ac.currentTime + 0.005;
    const o = osc("sine", 150, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    const g = ac.createGain();
    g.gain.setValueAtTime(0.9, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    o.connect(g);
    g.connect(master);
    o.start(t);
    o.stop(t + 0.32);
  }

  function hat() {
    const t = ac.currentTime + 0.005;
    const n = ac.createBufferSource();
    n.buffer = noiseBuf;
    const hp = ac.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 7000;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.22, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    n.connect(hp);
    hp.connect(g);
    g.connect(master);
    n.start(t);
    n.stop(t + 0.06);
  }

  NOTES.forEach(([key, name], i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "pad";
    b.setAttribute("aria-label", "Нота " + name + ", клавиша " + key);
    b.textContent = key;

    const small = document.createElement("small");
    small.textContent = name;
    b.append(small);

    b.addEventListener("pointerdown", (e) => { e.preventDefault(); playNote(i); });
    padsEl.append(b);
    padEls.push(b);
  });

  document.addEventListener("keydown", (e) => {
    if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;

    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    const i = NOTES.findIndex((n) => n[0] === e.key.toUpperCase());
    if (i >= 0) playNote(i);
  });

  /* авто-риф с ударными и басом: придуман для этого сайта */
  let riffTimer = null;
  let riffStep = 0;

  function stopRiff() {
    clearInterval(riffTimer);
    riffTimer = null;
    riffBtn.classList.remove("on");
    riffBtn.textContent = "▶ АВТО-РИФФ";
  }

  riffBtn.addEventListener("click", () => {
    if (riffTimer) { stopRiff(); return; }

    if (!ensureAudio()) return;

    riffStep = 0;
    riffBtn.classList.add("on");
    riffBtn.textContent = "■ СТОП";

    riffTimer = setInterval(() => {
      const step = riffStep % RIFF.length;

      if (step % 4 === 0) kick();
      if (step % 2 === 1) hat();
      if (step % 8 === 0) trigger(110, "drone");

      playNote(RIFF[step]);
      riffStep++;
    }, 190);
  });

  /* осциллограф: пока звука нет, рисуется спокойная волна */
  const SW = scope.width;
  const SH = scope.height;
  let phase = 0;

  function drawScope() {
    sctx.clearRect(0, 0, SW, SH);
    sctx.lineWidth = 2;
    sctx.strokeStyle = "#eaff00";
    sctx.shadowColor = "#eaff00";
    sctx.shadowBlur = 8;
    sctx.beginPath();

    if (analyser) {
      const data = new Uint8Array(analyser.fftSize);
      analyser.getByteTimeDomainData(data);

      for (let x = 0; x < SW; x++) {
        const v = data[Math.floor((x / SW) * data.length)] / 128 - 1;
        const y = SH / 2 + v * (SH / 2 - 6);
        if (x === 0) sctx.moveTo(x, y); else sctx.lineTo(x, y);
      }
    } else {
      phase += 0.03;
      for (let x = 0; x < SW; x++) {
        const y = SH / 2 + Math.sin(x / 38 + phase) * 6 + Math.sin(x / 11 - phase * 2) * 2;
        if (x === 0) sctx.moveTo(x, y); else sctx.lineTo(x, y);
      }
    }

    sctx.stroke();
    requestAnimationFrame(drawScope);
  }

  drawScope();
})();
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// Заранее создаём буфер шума, чтобы не генерировать его при каждом клике
const noiseBuffer = (() => {
  const size = Math.floor(audioCtx.sampleRate * 0.05);
  const buffer = audioCtx.createBuffer(1, size, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < size; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / size, 3);
  }
  return buffer;
})();

function playKeySound() {
  if (audioCtx.state === 'suspended') audioCtx.resume();
  const t = audioCtx.currentTime;

  // Небольшая случайность, чтобы каждый клик звучал чуть по-разному
  const variation = 0.9 + Math.random() * 0.2;

  const master = audioCtx.createGain();
  master.gain.value = 0.5; // общая громкость (0-1)
  master.connect(audioCtx.destination);

  // 1. Резкий "клак" (пластик клавиши)
  const noise = audioCtx.createBufferSource();
  noise.buffer = noiseBuffer;
  const bandpass = audioCtx.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.value = 3500 * variation;
  bandpass.Q.value = 0.8;
  const noiseGain = audioCtx.createGain();
  noiseGain.gain.setValueAtTime(1, t);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
  noise.connect(bandpass);
  bandpass.connect(noiseGain);
  noiseGain.connect(master);
  noise.start(t);

  // 2. Глухой "стук" (клавиша бьёт по основанию)
  const osc = audioCtx.createOscillator();
  const oscGain = audioCtx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(220 * variation, t);
  osc.frequency.exponentialRampToValueAtTime(70, t + 0.04);
  oscGain.gain.setValueAtTime(0.7, t);
  oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  osc.connect(oscGain);
  oscGain.connect(master);
  osc.start(t);
  osc.stop(t + 0.06);
}

// Звук на кнопки и ссылки
document.addEventListener('click', (e) => {
  const el = e.target.closest('button, a[href], input[type="button"], input[type="submit"], [role="button"]');
  if (!el || el.disabled || el.classList.contains('no-sound')) return;

  playKeySound();

  // Для ссылок на другую страницу: короткая задержка, чтобы звук успел сыграть
  const isLink = el.tagName === 'A';
  const sameTab = !el.target || el.target === '_self';
  const plainClick = !(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0);
  const isHash = el.getAttribute('href')?.startsWith('#');

  if (isLink && sameTab && plainClick && !isHash && !e.defaultPrevented) {
    e.preventDefault();
    setTimeout(() => { window.location.href = el.href; }, 100);
  }
});