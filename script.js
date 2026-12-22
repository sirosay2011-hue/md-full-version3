/* =========================
   ДАННЫЕ ПЕРСОНАЖЕЙ
   [тип, имя, картинка, короткое описание, полное описание]
   Без описания — подставится текст по умолчанию.
   Чтобы добавить персонажа, допишите строку в конец списка.
========================= */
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

const CHARACTERS = [
  ["worker", "UZI", "https://i.redd.it/scxruk3yh2fb1.jpg", "Главная героиня сериала. Дрон-подросток, дочь Khan и Nori Doorman, с фиолетовыми волосами и неоновыми глазами.", "Главная героиня сериала Murder Drones. Worker Drone-подросток, единственная дочь Khan и Nori Doorman: от матери ей достались фиолетовые волосы и неоновые фиолетовые глаза. Учится в одном классе с Thad, Lizzy и Doll. Объединяется с N против других Disassembly Drones, а позже взламывает Cyn и не даёт ей убить N."],
  ["worker", "KHAN", "https://pbs.twimg.com/profile_images/1979263788944650240/_ARJo4H9_400x400.jpg", "Отец Uzi и лидер выживших в бункере. Муж Nori.", "Khan Doorman, отец Uzi и муж Nori. Worker Drone, который защищает остальных выживших в бункере: когда на Uzi нападает N, Khan закрывает дверь, чтобы уберечь остальных. На старых фотографиях из Camp 98.7 он снят вместе с Nori, Yeva и Sarah."],
  ["worker", "LIZZY", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlQvMkLZNS02oNSRg638MclO-i5SlR_kbibnotnP6N2twvppfLONvuvYyf&s=10", "Одноклассница Uzi, популярная и язвительная девочка. Подруга V.", "Одноклассница Uzi, популярная и язвительная Worker Drone. Подруга V: именно Lizzy задумывает впустить V в школу. Дружит с Doll."],
  ["worker", "THAD", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt7IN05FSvicGPr-1VqVAzQ2ZGnGtaIw0AIQ6WBDGX-usL-N2iYrAdFaXJ&s=10", "Одноклассник Uzi, спокойный и дружелюбный спортсмен. Друг N.", "Thad, одноклассник Uzi. Спокойный и дружелюбный спортсмен, друг N. Именно он возвращает Uzi её рейлган и рассказывает ей и N об исчезновении тела J и о недавних убийствах в колонии."],
  ["worker", "SAM", "https://i.redd.it/2o8sl8hmqalg1.jpg"],
  ["worker", "BUTLER N", "https://i.redd.it/txjia6ypjddc1.jpg", "Образ N, связанный с его прошлым слуги.", "Образ N, связанный с его прошлым слуги в особняке Tessa. Подробности можно дополнить."],
  ["worker", "HOUSEMAID V", "https://preview.redd.it/guys-is-there-some-reason-why-butler-v-looks-shy-while-in-v0-s5wta2z35p4e1.jpeg?auto=webp&s=d7abe89497c0b006bfea2861fa1244613763479e", "Образ V, связанный с её прошлым слуги.", "Образ V, связанный с её прошлым слуги в особняке Tessa. Подробности можно дополнить."],
  ["worker", "HOUSEMAID J", "https://i.redd.it/057y2dg8npid1.jpg", "Образ J, связанный с её прошлым слуги.", "Образ J, связанный с её прошлым слуги в особняке Tessa. Подробности можно дополнить."],
  ["worker", "TEACHER", "https://i.pinimg.com/736x/bc/73/03/bc7303ccc40c85e6eee36ed43560fd2a.jpg", "Школьный учитель Uzi.", "Школьный учитель Uzi и её одноклассников. На встрече с родителями он рассказывает Khan, что Uzi однажды взяла под контроль сознание Braidon."],
  ["worker", "ALICE", "https://preview.redd.it/alice-inadvertently-saved-the-world-v0-cyjmx81ximfe1.jpeg?width=1125&format=pjpg&auto=webp&s=e520dcb4e5047a4ef004ede12f7bb170eb972381", "Worker Drone, в фандомных вики отнесена к антагонистам.", "Worker Drone, которую фандомные вики относят к антагонистам. Входит в число шести Worker Drones, убивавших других Worker Drones."],
  ["worker", "BEAU", "https://preview.redd.it/what-do-you-think-about-beau-v0-ik0q1gaijguc1.jpeg?auto=webp&s=47e65d75269883926ded7f48c2585634957d667f", "Worker Drone, в фандомных вики отнесён к антагонистам.", "Worker Drone, которого фандомные вики относят к антагонистам. Остальные подробности можно дополнить."],
  ["worker", "AMDA", "https://i.redd.it/fn94lv8l68jd1.jpg"],
  ["worker", "DARREN", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnpc2Xp7e766OBfUDQzQUmS7blKaRShjF1WIBUx_SgEjSooyZAJPDlh_F1&s=10", "Worker Drone из серии Cabin Fever. Убит Uzi.", "Worker Drone, появившийся в серии Cabin Fever. Был убит Uzi. Часто упоминается в паре с Rebecca."],
  ["worker", "BRAXTON", "https://static.wikia.nocookie.net/3f04a580-1877-40f3-ba1c-4ba58782912d/scale-to-width/755"],
  ["worker", "BRAIDEN", "https://i.pinimg.com/1200x/59/19/f5/5919f52c24f1d018e84ddeefca710b7d.jpg", "Одноклассник Uzi. Стреляет в соседа по стрельбе из лука.", "Одноклассник Uzi, Thad, Lizzy и Doll. Uzi однажды берёт под контроль его сознание. Во время стрельбы из лука он убивает стоящего рядом Worker Drone. В оригинале имя пишется Braidon."],
  ["worker", "GRANT", "https://preview.redd.it/what-is-the-most-gruesome-death-in-murder-drones-v0-23sedv2u9hre1.png?width=1080&format=png&auto=webp&s=d8e25653717bbd0c060bdb98dfc2733fa1e9c967"],
  ["worker", "EMILY", "https://ella.janitorai.com/bot-avatars/0788e02c-a49c-407e-9d19-63451351ec8a_e6458369-3593-4b69-b8da-855790282d24.png?width=1200", "Worker Drone, в фандомных вики отнесена к антагонистам.", "Worker Drone, которую фандомные вики относят к антагонистам. Остальные подробности можно дополнить."],
  ["worker", "PENNY", "https://static.wikia.nocookie.net/fe502fca-5108-4f7f-9950-549c16dbf1d3/scale-to-width/755"],
  ["worker", "MAKAROV", "https://static.wikia.nocookie.net/a755fa36-85ca-4808-9f0b-6ca14aaed919/scale-to-width/370"],
  ["worker", "REID", "https://static.wikia.nocookie.net/1fa91442-44a8-4caa-b1bd-5e65bbf982d2/scale-to-width/370"],
  ["worker", "REBECCA", "https://i.pinimg.com/236x/e3/16/cb/e316cb7a897918b5c3fdc0f991cef64d.jpg", "Worker Drone, часто упоминается вместе с Darren.", "Worker Drone, которую фандомные вики относят к антагонистам. Часто упоминается в паре с Darren."],
  ["worker", "RON", "https://assets.mycast.io/characters/ronathon-157988908-normal.jpg", "Ronathon, сотрудник Worker Defense Force.", "Ronathon, представитель Worker Defense Force. Привозит школьников, включая Uzi, в Camp 98.7."],
  ["worker", "RILEY", "https://static.wikia.nocookie.net/44d6f28a-3b54-4060-b8fe-cdf4a1e10538/scale-to-width/755"],
  ["worker", "TIM", "https://preview.redd.it/match-2-of-the-side-character-tournament-vote-for-your-v0-o0pyreddwowd1.png?width=617&format=png&auto=webp&s=dc26321ea81702ec761ad6b4874447c52cb2d7ae"],
  ["worker", "SARAH", "https://i.pinimg.com/736x/8c/0a/40/8c0a407edb9b54a7c374739faa4e5655.jpg", "Worker Drone, замечена на старых фото из Camp 98.7.", "Worker Drone, которая появляется на старых фотографиях из Camp 98.7 рядом с Khan, Nori, Yeva и другими. Лично в кадре не показана."],
  ["disassembly", "N", "https://i.redd.it/hcnga68qoq3b1.jpg", "Disassembly Drone с серийным обозначением N. Сочувствует Uzi и становится её союзником.", "Disassembly Drone с серийным обозначением N. Задаёт вопросы директиве, за что J пытается его уничтожить, но Uzi его спасает. Позже выясняется, что когда-то он был Worker Drone и служил вместе с V, J и Cyn в особняке Tessa."],
  ["disassembly", "N CORE", "https://preview.redd.it/why-do-hearts-look-so-cute-v0-8yr7kcr3spyf1.jpg?width=873&format=pjpg&auto=webp&s=31ef57de4e8ce2ff109ed8f73500cdd423b10b08", "Особая версия N. Описание ещё уточняется.", "Особая версия персонажа N. Подробности можно дополнить."],
  ["disassembly", "V", "https://m.media-amazon.com/images/M/MV5BN2M5NjM3ZjktYTE4NC00NWM5LWJiMmEtYzhhOTMxM2UyYmRiXkEyXkFqcGc@._V1_.jpg", "Disassembly Drone с серийным обозначением V. Подруга Lizzy.", "Disassembly Drone с серийным обозначением V. Спасает Uzi, выстрелив в Doll, позже оказывается под контролем Cyn. В конце остаётся сражаться с Sentinels, прощаясь с друзьями салютом."],
  ["disassembly", "J", "https://preview.redd.it/how-much-redeemable-is-j-in-your-opinion-v0-ctttyqxj0vqe1.jpeg?auto=webp&s=9f72c56f2c21a95d421da6111208b682fdd2acc2", "Disassembly Drone с серийным обозначением J. Жёстко следует директиве.", "Disassembly Drone с серийным обозначением J. Пытается убить N за вопросы о директиве. Тело J позже использует Absolute Solver. Вместе с Tessa сражается против Cyn."],
  ["solver", "CYNTESSA", "https://preview.redd.it/now-that-the-series-is-over-what-yalls-opinion-on-cyn-v0-8x0wqxm41jkd1.jpeg?auto=webp&s=4de4087eac12f53df971a3e8ff836cc8f351c519", "Образ Absolute Solver, связанный с Cyn и Tessa Elliott.", "Образ, объединяющий Cyn, Absolute Solver и Tessa Elliott. Подробности можно дополнить."],
  ["solver", "UZI WITCH", "https://i.redd.it/0c1cjxb77wxd1.png", "Альтернативная версия Uzi. Описание ещё уточняется.", "Альтернативная версия персонажа Uzi под названием Witch. Подробности можно дополнить."],
  ["solver,worker", "DOLL", "https://i.redd.it/n17znxddd0ag1.jpg", "Одноклассница Uzi и подруга Lizzy со своими целями.", "Одноклассница Uzi, подруга Lizzy, у которой есть собственная цель. Охотится на Uzi в серии исчезновений в школе. В комнате Doll находят тела многих Worker Drones, включая её родителей."],
  ["solver,worker", "NORI", "https://i.redd.it/j9jmxb1e6pac1.png", "Мать Uzi и жена Khan.", "Nori Doorman, мать Uzi и жена Khan. Говорит N, что все люди, включая Mitchell, погибли. Вместе с Yeva и Khan видна на старых фотографиях Camp 98.7."],
  ["solver,worker", "YEVA", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGGy7KerbFlBUQ2dEVJCsye1sKcpj6mVsJKRf_Ra9cCnQGjd7VWVgo4mA&s=10", "Worker Drone из старых фото Camp 98.7. Связана с семьёй Doll.", "Worker Drone, которая появляется на старых фотографиях из Camp 98.7 вместе с Khan, Nori и Sarah. Жена отца Doll. Подробности можно дополнить."],
  ["solver,worker", "CYN", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ8b2I6y89t6O4rewNxQ4TMlbN7qKpxokt1pak9V75cu19Up--tt_Ac0LP&s=10", "Worker Drone, первый носитель Absolute Solver.", "Worker Drone, ставшая первым носителем Absolute Solver. В прошлом, как «зомби»-дрон, служила в особняке Tessa вместе с N, V и J. Главный противник в финале сериала."],
  ["solver", "NORI CORE", "https://i.redd.it/576ncr8h64re1.jpeg", "Особая версия Nori. Описание ещё уточняется.", "Особая версия персонажа Nori. Подробности можно дополнить."],
  ["human", "JAMES ELLIOTT", "https://static.wikia.nocookie.net/murder-drones/images/2/22/Bro_yelled_At_His_Daughter_for_trying_to_save_everyone.png/revision/latest/scale-to-width-down/250?cb=20230612134838", "Член семьи Elliott, хозяев особняка из прошлого.", "Человек из семьи Elliott. Связан с Tessa Elliott и особняком, где N, V, J и Cyn служили слугами. Подробности можно дополнить."],
  ["human", "LUISA ELLIOTT", "https://static.wikia.nocookie.net/villains/images/8/8f/Louisa_Elliot.webp/revision/latest?cb=20230814081953", "Член семьи Elliott, хозяев особняка из прошлого.", "Человек из семьи Elliott. Связана с Tessa Elliott и особняком, где N, V, J и Cyn служили слугами. Подробности можно дополнить."],
  ["human", "TESSA ELLIOTT", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX5JddmbcRVTLWWRexdCD_av4MEQEYFRURIDbdTEgmpLHw3pSJZjueBT-X&s=10", "Человеческая девочка, которой служили N, V, J и Cyn.", "Tessa Elliott, человеческая девочка, которой служили N, V, J и Cyn. Позже вместе с J сражается против Cyn."],
  ["human", "MITCHELL", "https://preview.redd.it/can-we-talk-about-the-clutch-mitchell-intern-pulled-off-v0-zofrgiu3jfud1.jpeg?width=1080&crop=smart&auto=webp&s=91aa74a58403ee5b86c038c9755ed2c1bd56efbc", "Человек. По словам Nori, погиб вместе со всеми людьми.", "Человек из предыстории Copper-9. Nori рассказывает N, что все люди, включая Mitchell, погибли."],
  ["human", "DR. CHAMBERS", "https://i.redd.it/5dldjpj0t8pc1.png", "Человек, один из персонажей-людей сериала.", "Человек с титулом доктора, один из персонажей-людей из предыстории Copper-9. Подробности можно дополнить."],
  ["human", "DR. RIDLEY", "https://static.wikia.nocookie.net/supermarioglitchy4/images/d/d7/Dr._Ridley.png/revision/latest/scale-to-width-down/1200?cb=20240329231655", "Человек, один из персонажей-людей сериала.", "Человек с титулом доктора, один из персонажей-людей из предыстории Copper-9. Подробности можно дополнить."],
  ["human", "TESSA", "https://i.redd.it/un5wf0xte9uc1.jpeg", "Человеческая девочка, которой служили N, V, J и Cyn.", "Tessa Elliott, человеческая девочка, которой служили N, V, J и Cyn. Позже вместе с J сражается против Cyn."],
  ["animal", "SENTINELS", "https://i.redd.it/m5d9x6t91sge1.png", "Противники, связанные с Absolute Solver.", "Sentinels, противники, связанные с Absolute Solver. В серии Dead End V остаётся одна сражаться с ними."],
  ["animal", "SPARKY", "https://preview.redd.it/i-used-to-think-sparky-was-being-controlled-by-doll-v0-1zb9895vch8f1.jpeg?auto=webp&s=b3f202f18b2b65eee47cc5d58d23ed132974a8e9", "Sentinel по имени Sparky.", "Sentinel по имени Sparky. Подробности можно дополнить."],
  ["animal", "ZOMBIE SPARKY", "https://preview.redd.it/cyns-new-feats-i-know-its-just-an-official-music-video-but-v0-sw9eoi16kqvf1.png?width=640&crop=smart&auto=webp&s=00958a667513d4a68328894eb360d0ebf104be19", "Зомби-версия Sparky.", "Зомби-версия Sentinel по имени Sparky. Подробности можно дополнить."],
  ["animal", "DARK WOLF 17 (UZI)", "https://i.pinimg.com/736x/12/89/59/128959cd770560cc17a627dfc18f57a1.jpg"],
  ["animal", "BUG", "https://i.redd.it/tumrc8gezjsd1.jpg"],
  ["animal", "KEY BUG", "https://static.wikia.nocookie.net/8e285537-0ab7-4b62-b1c2-91dab2b43240/scale-to-width/370"]
];

const DEFAULT_TEXT = {
  worker: "Worker Drone из колонии Copper-9. Подробная информация о персонаже пока не добавлена.",
  other:  "Подробная информация пока не добавлена."
};

const TYPES = {
  worker:      { label: "WORKER DRONE",      tag: "WORKER",      threat: "HIGH",     cls: "",         status: "UNKNOWN" },
  disassembly: { label: "DISASSEMBLY DRONE", tag: "DISASSEMBLY", threat: "CRITICAL", cls: "critical", status: "UNKNOWN" },
  solver:      { label: "ABSOLUTE SOLVER",   tag: "SOLVER",      threat: "UNKNOWN",  cls: "critical", status: "CLASSIFIED" },
  human:       { label: "HUMAN",             tag: "HUMAN",       threat: "LOW",      cls: "low",      status: "CLASSIFIED" },
  animal:      { label: "ANIMAL",            tag: "ANIMAL",      threat: ":p",       cls: "low",      status: "CLASSIFIED" }
};

/* =========================
   СОЗДАНИЕ КАРТОЧЕК
========================= */
const cardsBox = document.getElementById("cards");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

CHARACTERS.forEach(([type, name, img, shortText, fullText]) => {
  const kind = type.split(",")[0];
  const t = TYPES[kind];
  const short = shortText || DEFAULT_TEXT[kind] || DEFAULT_TEXT.other;
  const full = fullText || short;

  const card = el("article", "card");
  card.dataset.type = type;
  card.dataset.name = name;

  const imageBox = el("div", "card-image");
  const photo = document.createElement("img");
  photo.src = img;
  photo.alt = name;
  photo.loading = "lazy";
  photo.referrerPolicy = "no-referrer";
  photo.onerror = () => photo.remove();
  imageBox.append(
    photo,
    el("div", "image-placeholder", "NO SIGNAL"),
    el("span", "card-id", name),
    el("span", ("danger " + t.cls).trim(), t.threat)
  );

  const tags = el("div", "tags");
  tags.append(el("span", "", t.tag), el("span", "", t.status));

  const button = el("button", "details", "ACCESS FILE ↗");
  button.type = "button";
  button.addEventListener("click", () => openCard(name, t.label, t.threat, full));

  const content = el("div", "card-content");
  content.append(
    el("p", "designation", t.label),
    el("h3", "", name),
    el("p", "card-description", short),
    tags,
    button
  );

  card.append(imageBox, content);
  cardsBox.append(card);
});

const search = document.getElementById("search");
const cards = document.querySelectorAll(".card"); // карточки уже созданы выше
const filters = document.querySelectorAll(".filter");
const counter = document.getElementById("counter");
const noResults = document.getElementById("noResults");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalDesignation = document.getElementById("modalDesignation");
const modalThreat = document.getElementById("modalThreat");
const modalDescription = document.getElementById("modalDescription");

let currentFilter = "all";
let lastFocused = null;

/* Ищем только по имени персонажа */
const searchIndex = new Map();

cards.forEach(card => {
    searchIndex.set(card, (card.dataset.name || "").toLowerCase().trim());
});


/* =========================
   ПОИСК И ФИЛЬТРЫ
========================= */

function updateCards() {
    const text = search.value.toLowerCase().trim();
    let visibleCards = 0;

    cards.forEach(card => {
        const type = card.dataset.type.toLowerCase();

        const searchMatch = searchIndex.get(card).includes(text);
        const filterMatch = currentFilter === "all" || type.includes(currentFilter);
        const wasHidden = card.style.display === "none";

        if (searchMatch && filterMatch) {
            card.style.display = "";
            visibleCards++;

            if (wasHidden) {
                card.classList.add("appear");
                card.addEventListener(
                    "animationend",
                    () => card.classList.remove("appear"),
                    { once: true }
                );
            }
        } else {
            card.style.display = "none";
        }
    });

    counter.textContent = visibleCards;
    noResults.classList.toggle("show", visibleCards === 0);
}

search.addEventListener("input", updateCards);

filters.forEach(button => {
    button.addEventListener("click", function () {
        filters.forEach(item => item.classList.remove("active"));
        this.classList.add("active");
        currentFilter = this.dataset.filter;
        updateCards();
    });
});


/* =========================
   ОКНО КАРТОЧКИ
========================= */

function openCard(title, designation, threat, description) {
    modalTitle.textContent = title;
    modalDesignation.textContent = designation;
    modalThreat.textContent = threat;
    modalDescription.textContent = description;

    lastFocused = document.activeElement;
    modal.classList.add("open");
    document.body.style.overflow = "hidden";

    modal.querySelector(".close").focus();
}

function closeCard() {
    if (!modal.classList.contains("open")) return;

    modal.classList.remove("open");
    document.body.style.overflow = "";

    if (lastFocused) lastFocused.focus();
}

modal.addEventListener("click", event => {
    if (event.target === modal) closeCard();
});


/* =========================
   CTRL + K  /  ESC
========================= */

document.addEventListener("keydown", event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        search.focus();
        search.select();
    }

    if (event.key === "Escape") {
        closeCard();
    }
});

/* =========================
   ФОН: КОД ABSOLUTE SOLVER
========================= */
(function () {
  const canvas = document.getElementById("solverRain");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const hero = canvas.parentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const CHARS = "01ABSOLUTESOLVER<>/{}[]=+*#$%&".split("");
  const COMMANDS = [
    "//:absoluteSolver_access",
    "//:absoluteSolver_execute",
    "//:absoluteSolver_core",
    "//:system_error_01101100",
    "//:unknown_entity",
    "//:terminateNode[0]"
  ];

  const SIZE = 16;       // размер символа
  const STEP_MS = 55;    // скорость (больше число — медленнее)

  let w = 0, h = 0, drops = [], speeds = [];
  let timer = null, lastTime = 0, visible = true;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = hero.clientWidth;
    h = hero.clientHeight;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.font = SIZE + 'px "Share Tech Mono", "IBM Plex Mono", monospace';
    ctx.textBaseline = "top";

    const cols = Math.ceil(w / SIZE);
    drops = Array.from({ length: cols }, () => Math.random() * -(h / SIZE));
    speeds = Array.from({ length: cols }, () => 0.5 + Math.random() * 0.8);
  }

  function step() {
    // плавное затухание следа без закрашивания фона
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0, 0, 0, 0.09)";
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";

    for (let i = 0; i < drops.length; i++) {
      const y = drops[i] * SIZE;

      if (y > 0 && y < h) {
        const char = CHARS[(Math.random() * CHARS.length) | 0];
        ctx.fillStyle = Math.random() < 0.06
          ? "rgba(255, 255, 255, 0.9)"      // редкая белая вспышка
          : "rgba(234, 255, 0, 0.85)";      // жёлтый «солвер»
        ctx.fillText(char, i * SIZE, y);
      }

      drops[i] += speeds[i];

      if (y > h && Math.random() > 0.975) {
        drops[i] = 0;
        speeds[i] = 0.5 + Math.random() * 0.8;
      }
    }

    // иногда на экране мелькает команда системы
    if (Math.random() < 0.03) {
      const text = COMMANDS[(Math.random() * COMMANDS.length) | 0];
      ctx.fillStyle = "rgba(234, 255, 0, 0.7)";
      ctx.fillText(text, Math.random() * Math.max(w - 260, 1), Math.random() * h);
    }
  }

  function loop(time) {
    if (!visible || document.hidden) { timer = null; return; }
    if (time - lastTime >= STEP_MS) {
      lastTime = time;
      step();
    }
    timer = requestAnimationFrame(loop);
  }

  function start() {
    if (reduceMotion || timer) return;
    timer = requestAnimationFrame(loop);
  }

  resize();

  if (reduceMotion) {
    // без движения: один статичный кадр
    for (let i = 0; i < 80; i++) step();
  } else {
    start();

    // не тратим ресурсы, когда герой не виден или вкладка скрыта
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) start();
    }).observe(hero);

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) start();
    });
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 150);
  });
})();

updateCards();