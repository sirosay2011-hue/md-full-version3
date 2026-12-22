/* =========================
   АНИМАЦИИ СТРАНИЦЫ CREATOR
========================= */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------- полоса прокрутки сверху ---------- */

const progress = document.getElementById("progress");
let ticking = false;

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
  progress.style.transform = "scaleX(" + ratio + ")";
  ticking = false;
}

window.addEventListener("scroll", () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(updateProgress);
  }
}, { passive: true });

updateProgress();


/* ---------- появление блоков при прокрутке ---------- */

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("in"));
}


/* ---------- цифры считаются от начального значения ---------- */

function countUp(el) {
  const target = Number(el.dataset.count);
  const from = Number(el.dataset.from || 0);
  const duration = 1400;
  const start = performance.now();

  function frame(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(from + (target - from) * eased);
    if (t < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

const counters = document.querySelectorAll("[data-count]");

if ("IntersectionObserver" in window && !reduceMotion) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  counters.forEach(el => counterObserver.observe(el));
}


/* ---------- печатающийся заголовок ---------- */

const typed = document.querySelector("[data-type]");

if (typed && !reduceMotion) {
  const full = typed.dataset.type;
  typed.setAttribute("aria-label", full);
  typed.textContent = "";
  typed.classList.add("typing");

  let i = 0;
  const timer = setInterval(() => {
    i++;
    typed.textContent = full.slice(0, i);
    if (i >= full.length) {
      clearInterval(timer);
      setTimeout(() => typed.classList.remove("typing"), 1200);
    }
  }, 55);
}


/* ---------- подсветка текущего раздела в меню ---------- */

const spyLinks = document.querySelectorAll("nav a[data-spy]");

if ("IntersectionObserver" in window && spyLinks.length) {
  const spyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      spyLinks.forEach(link => {
        link.classList.toggle("active", link.dataset.spy === entry.target.id);
      });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });

  spyLinks.forEach(link => {
    const section = document.getElementById(link.dataset.spy);
    if (section) spyObserver.observe(section);
  });
}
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