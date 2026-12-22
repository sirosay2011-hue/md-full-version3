(function () {
  "use strict";

  /* Фон «код-дождь»: тонкие потоки символов падают позади страницы.
     Подключается на всех страницах: <script src="../rain.js" defer></script> */

  if (document.getElementById("rainCanvas")) return;

  const canvas = document.createElement("canvas");
  canvas.id = "rainCanvas";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const css = document.createElement("style");
  css.textContent = [
    "#rainCanvas{position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:.28}",
    "main,footer{position:relative;z-index:1}",
    "@media (max-width:750px){#rainCanvas{opacity:.18}}"
  ].join("\n");
  document.head.append(css);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CHARS = "0123456789ABCDEF<>/\\{}[]=+*#%&$";
  const FONT = '"Share Tech Mono", "IBM Plex Mono", monospace';
  const TRAIL = 14;

  const rand = (a, b) => a + Math.random() * (b - a);
  const char = () => CHARS[Math.floor(Math.random() * CHARS.length)];

  let w = 0, h = 0, dpr = 1, size = 15;
  let drops = [];

  function makeDrop(x, anywhere) {
    return {
      x,
      y: anywhere ? rand(0, h + TRAIL * size) : -rand(0, h * 0.8),
      speed: rand(1.2, 3.4),
      chars: Array.from({ length: TRAIL }, char)
    };
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    size = w < 750 ? 13 : 15;
    const step = size * (w < 750 ? 2.4 : 1.9);
    const count = Math.max(6, Math.floor(w / step));
    drops = [];
    for (let i = 0; i < count; i++) drops.push(makeDrop(i * step + step / 2, true));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.font = size + "px " + FONT;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (const d of drops) {
      for (let k = 0; k < TRAIL; k++) {
        const y = d.y - (TRAIL - 1 - k) * size;
        if (y < -size || y > h + size) continue;

        const t = k / (TRAIL - 1);
        ctx.fillStyle = k === TRAIL - 1
          ? "rgba(235, 255, 140, 0.95)"
          : "rgba(234, 255, 0, " + (0.08 + 0.6 * t) + ")";
        ctx.fillText(d.chars[k], d.x, y);
      }
    }
  }

  function update() {
    for (const d of drops) {
      d.y += d.speed;

      /* символы в потоке иногда меняются */
      if (Math.random() < 0.08) d.chars[Math.floor(Math.random() * TRAIL)] = char();

      if (d.y - TRAIL * size > h) {
        d.y = -rand(0, h * 0.4);
        d.speed = rand(1.2, 3.4);
        d.chars = Array.from({ length: TRAIL }, char);
      }
    }
  }

  let last = 0;

  function loop(now) {
    requestAnimationFrame(loop);
    if (document.hidden || now - last < 40) return;   /* ~25 кадров в секунду */
    last = now;
    update();
    draw();
  }

  let timer;
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { resize(); draw(); }, 200);
  });

  resize();
  draw();
  if (!reduceMotion) requestAnimationFrame(loop);
})();