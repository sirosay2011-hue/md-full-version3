(function () {
  "use strict";

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


  /* ---------- ЭТАПЫ ---------- */

  const STEPS = [
    ["01 // ЗАРАЖЕНИЕ",
     "Solver попадает в код дрона. В Cabin Fever Labs сотрудники сами добавляли его в код Worker Drones и записывали, как меняются способности и поведение. Заражение возможно и у «зомби»-дронов: так называют дронов, которых неправильно выключили, а потом они ожили."],
    ["02 // ПРОБУЖДЕНИЕ",
     "Заражённый дрон получает доступ к силам Solver: телекинез, управление предметами, искажение реальности. Над глазом носителя может появляться символ Solver, как у Doll. Worker Drones с Solver умеют управлять материей."],
    ["03 // КОНТРОЛЬ",
     "Solver может брать носителя под контроль. В Dead End Uzi временно оказывается им одержима. А в Mass Destruction Solver овладевает Nori, и это помогает ему обрушить ядро Copper-9."],
    ["04 // РЕГЕНЕРАЦИЯ",
     "Solver восстанавливает повреждения носителя, поэтому Disassembly Drones почти невозможно уничтожить обычным способом. По данным вики, у носителей может быть «ядро»: запасная форма на случай, если тело разрушено."],
    ["05 // ЦЕНА",
     "У силы есть побочные эффекты: Disassembly Drones нужно пить масло убитых дронов, и они плохо переносят солнечный свет. По данным вики, Solver создал их, чтобы остановить дальнейшие исследования."]
  ];

  const stepper = document.getElementById("stepper");
  const stepButtons = document.querySelectorAll(".step");
  const stepPanel = document.querySelector(".step-panel");
  const stepTitle = document.getElementById("stepTitle");
  const stepText = document.getElementById("stepText");
  const stepBar = document.getElementById("stepBar");

  let currentStep = 0;
  let autoplay = null;

  function setStep(index) {
    currentStep = (index + STEPS.length) % STEPS.length;

    stepButtons.forEach((btn, i) => {
      const active = i === currentStep;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.tabIndex = active ? 0 : -1;               // вкладки переключаются стрелками
    });

    stepPanel.setAttribute("aria-labelledby", "tab" + currentStep);
    stepTitle.textContent = STEPS[currentStep][0];
    stepText.textContent = STEPS[currentStep][1];
    stepBar.style.width = ((currentStep + 1) / STEPS.length * 100) + "%";

    stepPanel.classList.remove("swap");
    void stepPanel.offsetWidth;          // перезапуск анимации
    stepPanel.classList.add("swap");
  }

  function stopAutoplay() {
    if (autoplay) {
      clearInterval(autoplay);
      autoplay = null;
    }
  }

  /* как только человек сам взаимодействует с блоком, автопоказ выключается насовсем */
  function userTookOver() {
    stopAutoplay();
    if (stepper) stepper.dataset.touched = "1";
  }

  stepButtons.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      userTookOver();
      setStep(i);
    });

    btn.addEventListener("keydown", event => {
      let next = null;

      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = currentStep + 1;
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = currentStep - 1;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = STEPS.length - 1;

      if (next === null) return;

      event.preventDefault();
      userTookOver();
      setStep(next);
      stepButtons[currentStep].focus();
    });
  });

  /* автопоказ запускается, когда блок на экране, и не мешает, пока на него наведена мышь */
  if (stepper && "IntersectionObserver" in window && !reduce) {
    new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        if (!autoplay && !stepper.dataset.touched) {
          autoplay = setInterval(() => {
            if (stepper.matches(":hover, :focus-within")) return;
            setStep(currentStep + 1);
          }, 7000);
        }
      } else {
        stopAutoplay();
      }
    }, { threshold: 0.4 }).observe(stepper);
  }

  setStep(0);


  /* ---------- ТЕРМИНАЛ ---------- */

  const termOut = document.getElementById("termOut");
  const termInput = document.getElementById("termInput");

  const FACTS = [
    "Cyn и Absolute Solver озвучивает Allanah Fitzgerald.",
    "По данным вики, лишь около 0,7% неправильно перезагруженных дронов заражаются Solver.",
    "Worker Drones с Solver умеют управлять материей, а Disassembly Drones этого не умеют.",
    "По данным вики, Disassembly Drones создал сам Solver, чтобы помешать исследованиям.",
    "Лаборатории Cabin Fever Labs размещались в арендованном соборе.",
    "В Dead End Sparky кусает руку Solver в облике Tessa."
  ];

  /* первое предложение этапа, всегда с одной точкой на конце */
  function firstSentence(text) {
    return text.split(". ")[0].replace(/\.$/, "") + ".";
  }

  /* объект без прототипа: ввод вроде "constructor" или "toString" не найдёт чужие методы */
  const COMMANDS = Object.assign(Object.create(null), {
    help: () => [
      "Доступные команды:",
      "  about   что такое Absolute Solver",
      "  how     как он работает, по этапам",
      "  hosts   известные носители",
      "  log     следы Solver в сериях",
      "  null    что такое [NULL]",
      "  facts   случайный факт",
      "  clear   очистить экран"
    ],
    about: () => [
      "ABSOLUTE SOLVER: компьютерная программа, которую в обзорах и вики называют ИИ.",
      "Заражает дронов и даёт им необычные силы. Copper-9 был последним оплотом людей в борьбе с ним."
    ],
    how: () => STEPS.map(s => s[0] + ": " + firstSentence(s[1])),
    hosts: () => [
      "CYN    первый известный «зомби»-носитель",
      "DOLL   телекинез и телепортация",
      "UZI    силы достались от матери Nori",
      "NORI   подопытная; Solver использовал её, чтобы обрушить ядро",
      "N V J  Disassembly Drones, малые носители",
      "TESSA  облик, в котором в Dead End появляется Solver"
    ],
    log: () => [
      "02 HEARTBEAT         Solver убивает Frank и Tim",
      "04 CABIN FEVER       силы Uzi выходят из-под контроля",
      "05 HOME              Uzi помогает N вспомнить прошлое",
      "06 DEAD END          Solver в облике Tessa; Uzi одержима",
      "07 MASS DESTRUCTION  Solver овладевает Nori",
      "08 ABSOLUTE END      Uzi и N против Cyn"
    ],
    null: () => [
      "[NULL]: сингулярность (чёрная дыра), которую создаёт Solver.",
      "По данным вики, так была уничтожена Земля: [null]-сингулярность в её центре.",
      "На Copper-9 [null]-поле связано с Nori; после него происходит частичный коллапс ядра."
    ],
    facts: () => [FACTS[Math.floor(Math.random() * FACTS.length)]]
  });

  const ALIASES = Object.assign(Object.create(null), {
    "?": "help", solver: "about", episodes: "log", episode: "log", fact: "facts"
  });

  /* powers.js дополняет этот объект командой powers */
  window.COMMANDS = COMMANDS;

  let busy = false;

  function line(text, cls) {
    const p = document.createElement("p");
    if (cls) p.className = cls;
    p.textContent = text;
    termOut.append(p);
    termOut.scrollTop = termOut.scrollHeight;
  }

  /* строки появляются по очереди, как будто терминал «печатает» */
  function printLines(lines, done) {
    busy = true;
    let i = 0;

    function next() {
      if (i >= lines.length) {
        busy = false;
        if (done) done();
        return;
      }
      line(lines[i++]);
      setTimeout(next, reduce ? 0 : 110);
    }

    next();
  }

  function run(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd || busy) return;

    line("> " + raw.trim(), "cmd-echo");

    if (cmd === "clear") {
      termOut.textContent = "";
      return;
    }

    const handler = COMMANDS[ALIASES[cmd] || cmd];

    if (handler) {
      printLines(handler());
    } else {
      line("команда не найдена: " + cmd + ". Введите help.", "err");
    }
  }

  termInput.addEventListener("keydown", event => {
    if (event.key !== "Enter" || event.isComposing) return;

    /* пока терминал печатает, ввод не стираем: человек не теряет набранное */
    if (busy) return;

    run(termInput.value);
    termInput.value = "";
  });

  document.getElementById("chips").addEventListener("click", event => {
    const btn = event.target.closest("button[data-cmd]");
    if (btn) run(btn.dataset.cmd);
  });

  /* приветствие печатается один раз, когда терминал появляется на экране */
  const term = document.getElementById("term");
  let greeted = false;

  function greet() {
    if (greeted) return;
    greeted = true;
    printLines([
      "ABSOLUTE SOLVER // SYSTEM FILE v3071",
      "Соединение с Copper-9 установлено.",
      "Введите help, чтобы увидеть команды."
    ]);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries, observer) => {
      if (entries[0].isIntersecting) {
        greet();
        observer.disconnect();
      }
    }, { threshold: 0.3 }).observe(term);
  } else {
    greet();
  }
})();
