/* SOLVER ADVISOR: левитирующий кубик */
(function () {
  "use strict";

  const IMG_IDLE = "solver_idle.png";
  const IMG_TALK = "solver_talk.png";
  const IMG_FORM = "solver_form.png";
  const TYPE_MS = 45;
  const VOICE = { base: 900, spread: 70 };

  const UI = {
    ru: {
      next: "СЛЕДУЮЩИЙ СОВЕТ →",
      close: "Закрыть",
      open: "Совет от куба",
      snd: "Звук",
      ph: "Задай вопрос...",
      send: "Отправить",
      go: "ОТКРЫТЬ →",
      mood: "⚠ ОН ЗЛИТСЯ: ОТВЕТЫ МОГУТ БЫТЬ НЕВЕРНЫМИ",
    },
    en: {
      next: "NEXT TIP →",
      close: "Close",
      open: "Tip from the cube",
      snd: "Sound",
      ph: "Ask a question...",
      send: "Send",
      go: "OPEN →",
      mood: "⚠ HE'S ANGRY: ANSWERS MAY BE WRONG",
    },
    uz: {
      next: "KEYINGI MASLAHAT →",
      close: "Yopish",
      open: "Kubdan maslahat",
      snd: "Ovoz",
      ph: "Savol ber...",
      send: "Yuborish",
      go: "OCHISH →",
      mood: "⚠ UNING JAHLI CHIQDI: JAVOBLAR NOTO'G'RI BO'LISHI MUMKIN",
    },
  };

  const TIPS = {
    home: {
      ru: [
        "Нажми CTRL + K, чтобы быстро открыть поиск по базе.",
        "Фильтры WORKER, DISASSEMBLY, SOLVER помогут сузить список.",
        "Нажми на карточку персонажа, чтобы открыть его секретную запись.",
        "Раздел INFORMATION расскажет о создателе сериала.",
        "Не можешь найти дрона? Попробуй искать по имени на английском.",
        "Поиск работает и по ID, не только по имени.",
        "Счётчик RECORDS показывает, сколько записей нашлось.",
        "Фильтры HUMAN и ANIMAL покажут людей и животных из сериала.",
        "Язык сайта можно переключить кнопками RU, EN и UZ в шапке.",
        "Закрыть секретную запись можно крестиком в углу окна.",
        "На странице INFORMATION внизу есть мини-игра.",
        "Это фанатский сайт: все права на Murder Drones у Glitch Productions.",
        "Попробуй ввести имя персонажа с маленькой буквы — поиск всё равно должен его найти.",
        "Некоторые персонажи имеют несколько обозначений и прозвищ.",
        "Попробуй найти Cyn по её другим именам.",
        "Используй фильтры, чтобы быстрее найти нужную категорию дронов.",
        "Не забывай проверять скрытые записи базы.",
        "Каждая карточка — отдельное досье персонажа.",
        "Попробуй поискать персонажей по их серийному номеру.",
        "В базе есть не только главные, но и второстепенные персонажи.",
        "Обрати внимание на описание персонажа — там могут быть интересные детали.",
        "Исследуй сайт полностью. Некоторые секреты спрятаны внизу страниц.",
      ],
      en: [
        "Press CTRL + K to open the database search quickly.",
        "The WORKER, DISASSEMBLY and SOLVER filters narrow down the list.",
        "Click a character card to open its classified record.",
        "The INFORMATION section tells you about the show's creator.",
        "Can't find a drone? Try searching by its English name.",
        "Search works by ID too, not only by name.",
        "The RECORDS counter shows how many entries were found.",
        "The HUMAN and ANIMAL filters show the humans and animals from the show.",
        "You can switch the site language with the RU, EN and UZ buttons in the header.",
        "You can close a classified record with the × in the corner of the window.",
        "At the bottom of the INFORMATION page there is a mini game.",
        "This is a fan site: all rights to Murder Drones belong to Glitch Productions.",
        "Try typing a character's name in lowercase — search should still find it.",
        "Some characters have multiple names and nicknames.",
        "Try finding Cyn using her other names.",
        "Use filters to find the drone category you need faster.",
        "Don't forget to check the classified records.",
        "Every card is a separate character file.",
        "Try searching for characters by their serial number.",
        "The database includes side characters too.",
        "Character descriptions may contain interesting details.",
        "Explore the whole website. Some secrets are hidden at the bottom of pages.",
      ],
      uz: [
        "Bazadan tez qidirish uchun CTRL + K tugmalarini bos.",
        "WORKER, DISASSEMBLY, SOLVER filtrlari ro'yxatni toraytiradi.",
        "Personaj kartasini bossang, uning maxfiy yozuvi ochiladi.",
        "INFORMATION bo'limida serial yaratuvchisi haqida ma'lumot bor.",
        "Dronni topa olmayapsanmi? Ismini inglizcha yozib qidirib ko'r.",
        "Qidiruv faqat ism bo'yicha emas, ID bo'yicha ham ishlaydi.",
        "RECORDS hisoblagichi nechta yozuv topilganini ko'rsatadi.",
        "HUMAN va ANIMAL filtrlari serialdagi odamlar va hayvonlarni ko'rsatadi.",
        "Sayt tilini sarlavhadagi RU, EN va UZ tugmalari bilan almashtirish mumkin.",
        "Maxfiy yozuvni oynaning burchagidagi × bilan yopish mumkin.",
        "INFORMATION sahifasining pastida mini-o'yin bor.",
        "Bu muxlislar sayti: Murder Drones ning barcha huquqlari Glitch Productions ga tegishli.",
        "Personaj ismini kichik harflarda yozib ko'r — qidiruv baribir topishi kerak.",
        "Ba'zi personajlarning bir nechta nomi va laqabi bor.",
        "Cynni boshqa nomlari orqali topishga harakat qil.",
        "Kerakli dronlarni tezroq topish uchun filtrlardan foydalan.",
        "Maxfiy yozuvlarni tekshirishni unutma.",
        "Har bir karta alohida personaj dosyesidir.",
        "Personajlarni seriya raqami orqali qidirib ko'r.",
        "Bazada ikkinchi darajali personajlar ham mavjud.",
        "Personaj tavsifida qiziqarli tafsilotlar bo'lishi mumkin.",
        "Butun saytni o'rgan. Ba'zi sirlar sahifalarning pastida yashiringan.",
      ],
    },

    creator: {
      ru: [
        "Здесь досье на Лиама Викерса, создателя Murder Drones.",
        "Загляни в хронологию: от первого тизера 2021 года до финала в 2024.",
        "В фактах есть интересное, например кто озвучил Учителя Uzi.",
        "Внизу страницы есть разделы про Absolute Solver, сюжет, музыку и мини-игру.",
        "Хочешь вернуться к персонажам? Нажми DATABASE в меню.",
        "До Murder Drones Лиам работал над CliffSide и Internecion Cube, но не закончил их.",
        "У Лиама не было опыта в 3D, но студия его обучила, и сериал вышел в 3D.",
        "Финальная серия называется Absolute End.",
        "Саундтрек написали AJ DiSpirito и Лиам Викерс.",
        "Кнопка OFFICIAL PROFILE ведёт на его канал на YouTube.",
        "Сериал вдохновлён франшизой фильмов «Чужой».",
        "События Murder Drones происходят в 3071 году.",
        "Лиам Викерс известен своими необычными анимационными проектами.",
        "Посмотри его старые работы, чтобы увидеть, как менялся его стиль.",
        "Обрати внимание на визуальный стиль Murder Drones.",
        "Музыка AJ DiSpirito помогает создавать атмосферу сериала.",
        "У каждого эпизода есть свои важные сюжетные детали.",
        "Попробуй пересмотреть первый пилотный эпизод.",
        "В сериале сочетаются комедия, хоррор и научная фантастика.",
        "История Copper-9 намного сложнее, чем кажется.",
        "Обрати внимание на символ Absolute Solver.",
        "Изучай хронологию, чтобы лучше понимать события сериала.",
        "Создание анимационного сериала требует работы целой команды.",
        "Не пропусти раздел с интересными фактами о сериале.",
      ],
      en: [
        "This is the file on Liam Vickers, the creator of Murder Drones.",
        "Check the timeline: from the first teaser in 2021 to the finale in 2024.",
        "The facts section has fun details, like who voiced Uzi's Teacher.",
        "At the bottom you'll find pages on Absolute Solver, the plot, music and a mini game.",
        "Want to get back to the characters? Click DATABASE in the menu.",
        "Before Murder Drones, Liam worked on CliffSide and Internecion Cube, but never finished them.",
        "Liam had no 3D experience, but the studio trained him, and the show came out in 3D.",
        "The final episode is called Absolute End.",
        "The soundtrack was written by AJ DiSpirito and Liam Vickers.",
        "The OFFICIAL PROFILE button leads to his YouTube channel.",
        "The show was inspired by the Alien film franchise.",
        "Murder Drones takes place in the year 3071.",
        "Liam Vickers is known for his unusual animation projects.",
        "Check out his older works to see how his style changed.",
        "Pay attention to the visual style of Murder Drones.",
        "AJ DiSpirito's music helps create the show's atmosphere.",
        "Every episode has important story details.",
        "Try rewatching the first pilot episode.",
        "The show combines comedy, horror and science fiction.",
        "The history of Copper-9 is more complicated than it seems.",
        "Pay attention to the Absolute Solver symbol.",
        "Explore the timeline to understand the events better.",
        "Creating an animated series requires an entire team.",
        "Don't miss the section with interesting facts about the show.",
      ],
      uz: [
        "Bu yerda Murder Drones yaratuvchisi Liam Vikers haqida dosye.",
        "Xronologiyaga qara: 2021-yildagi birinchi tizerdan 2024-yildagi finalgacha.",
        "Faktlar bo'limida qiziqarli narsalar bor, masalan, Uzi ustozini kim ovozlashtirgani.",
        "Sahifa pastida Absolute Solver, syujet, musiqa va mini-o'yin bo'limlari bor.",
        "Personajlarga qaytmoqchimisan? Menyudan DATABASE ni bos.",
        "Murder Drones dan oldin Liam CliffSide va Internecion Cube ustida ishlagan, lekin ularni tugatmagan.",
        "Liamda 3D tajribasi bo'lmagan, lekin studiya uni o'rgatgan va serial 3D da chiqqan.",
        "Oxirgi serial Absolute End deb ataladi.",
        "Saundtrekni AJ DiSpirito va Liam Vikers yozgan.",
        "OFFICIAL PROFILE tugmasi uning YouTube kanaliga olib boradi.",
        "Serial «Begona» (Alien) filmlar franshizasidan ilhomlangan.",
        "Murder Drones voqealari 3071-yilda sodir bo'ladi.",
        "Liam Vikers noodatiy animatsion loyihalari bilan tanilgan.",
        "Uning eski ishlarini ko'rib, uslubi qanday o'zgarganini bil.",
        "Murder Drones vizual uslubiga e'tibor ber.",
        "AJ DiSpirito musiqasi serial muhitini yaratishga yordam beradi.",
        "Har bir epizodda muhim syujet tafsilotlari mavjud.",
        "Birinchi pilot epizodni qayta ko'rishga harakat qil.",
        "Serial komediya, dahshat va ilmiy fantastikani birlashtiradi.",
        "Copper-9 tarixi ko'ringandan ancha murakkab.",
        "Absolute Solver belgisiga e'tibor ber.",
      ],
    },

    generic: {
      ru: [
        "Нажми DATABASE в меню, чтобы вернуться к списку дронов.",
        "Меню сверху ведёт ко всем разделам сайта.",
        "Язык сайта можно переключить кнопками RU, EN и UZ в шапке.",
        "Это фанатский сайт: все права на Murder Drones у Glitch Productions.",
        "Ты всё ещё здесь? Значит, база тебе интересна.",
        "Не забывай исследовать другие разделы сайта.",
        "Иногда лучший способ найти ответ — задать другой вопрос.",
        "База данных постоянно ждёт новых исследователей.",
        "Не торопись. Изучай каждую запись внимательно.",
        "У Copper-9 ещё осталось много тайн.",
        "Каждый клик приближает тебя к разгадке.",
        "Если что-то не работает, попробуй обновить страницу.",
      ],
      en: [
        "Click DATABASE in the menu to go back to the drone list.",
        "The menu at the top leads to every section of the site.",
        "You can switch the site language with the RU, EN and UZ buttons in the header.",
        "This is a fan site: all rights to Murder Drones belong to Glitch Productions.",
        "Still here? That means you find the database interesting.",
        "Don't forget to explore the other sections.",
        "Sometimes the best way to find an answer is to ask another question.",
        "The database is always waiting for new explorers.",
        "Take your time. Examine every record carefully.",
        "Copper-9 still has many mysteries.",
        "Every click brings you closer to the truth.",
        "If something doesn't work, try refreshing the page.",
      ],
      uz: [
        "Dronlar ro'yxatiga qaytish uchun menyudagi DATABASE ni bos.",
        "Yuqoridagi menyu saytning barcha bo'limlariga olib boradi.",
        "Sayt tilini sarlavhadagi RU, EN va UZ tugmalari bilan almashtirish mumkin.",
        "Bu muxlislar sayti: Murder Drones ning barcha huquqlari Glitch Productions ga tegishli.",
        "Hali ham shu yerdamisan? Demak, baza senga qiziq.",
        "Saytning boshqa bo'limlarini ham o'rganishni unutma.",
        "Ba'zan javob topish uchun savolni boshqacha berish kerak.",
        "Ma'lumotlar bazasi yangi tadqiqotchilarni kutmoqda.",
        "Shoshilma. Har bir yozuvni diqqat bilan o'rgan.",
        "Copper-9 da hali ko'p sirlar bor.",
        "Har bir bosish seni haqiqatga yaqinlashtiradi.",
        "Agar nimadir ishlamasa, sahifani yangilab ko'r.",
      ],
    },

    fun: {
      ru: [
        "Я просто кубик, но стараюсь помогать.",
        "Я левитирую, потому что гравитация на Copper-9 всего лишь рекомендация.",
        "Не бойся моей улыбки. Она всегда такая.",
        "Совет дня: не доверяй дронам, которые слишком широко улыбаются.",
        "Нажми на меня ещё раз, и я замолчу.",
        "Звук моей речи можно выключить кнопкой с динамиком.",
        "Не задавай слишком много вопросов подряд. Я могу разозлиться.",
        "Иногда у меня глючит картинка, и я становлюсь больше. Не бойся.",
        "Кто выключил гравитацию? А, точно, это я.",
        "Мой процессор говорит, что тебе пора отдохнуть.",
        "Я видел твои поисковые запросы. Интересно...",
        "Не трогай меня. Ладно, можешь потрогать.",
        "Я маленький, но мои секреты огромны.",
        "404: моё терпение не найдено.",
        "Я не злой. Просто у меня такой интерфейс.",
        "Если я начну мигать, сделай вид, что ничего не произошло.",
        "Я знаю больше, чем показываю.",
        "Мой любимый цвет? Ошибка системы.",
        "Ты нажал на меня. Теперь мы знакомы.",
        "Система стабильна. Наверное.",
        "Не смотри на меня так. Я просто куб.",
        "Я бы пошутил, но мой юмор удалён системой.",
        "Внимание! Кубик подозревает, что ты слишком любопытный.",
      ],
      en: [
        "I'm just a cube, but I try to help.",
        "I levitate because gravity on Copper-9 is only a suggestion.",
        "Don't be afraid of my smile. It's always like this.",
        "Tip of the day: never trust drones that smile too wide.",
        "Click me again and I'll go quiet.",
        "You can mute my voice with the speaker button.",
        "Don't ask too many questions in a row. I might get angry.",
        "Sometimes my picture glitches and I get bigger. Don't be scared.",
        "I'm not a bug. I'm a secret feature.",
        "Who turned off gravity? Oh right, that was me.",
        "My processor says you should take a break.",
        "I've seen your search history. Interesting...",
        "Don't touch me. Okay, you can touch me.",
        "I'm small, but my secrets are huge.",
        "404: my patience was not found.",
        "I'm not evil. That's just my interface.",
        "If I start blinking, pretend nothing happened.",
        "I know more than I show.",
        "My favorite color? System error.",
        "You clicked me. Now we're friends.",
        "System stable. Probably.",
        "Don't look at me like that. I'm just a cube.",
        "I'd tell a joke, but the system deleted my humor.",
        "Warning! The cube thinks you're too curious.",
      ],
      uz: [
        "Men shunchaki kubman, lekin yordam berishga harakat qilaman.",
        "Men uchib yuribman, chunki Copper-9 da tortishish kuchi shunchaki tavsiya.",
        "Tabassumimdan qo'rqma. U doim shunday.",
        "Kun maslahati: haddan tashqari keng jilmayadigan dronlarga ishonma.",
        "Menga yana bossang, jim bo'laman.",
        "Ovozimni dinamik tugmasi bilan o'chirib qo'yish mumkin.",
        "Ketma-ket juda ko'p savol berma. Jahlim chiqishi mumkin.",
        "Ba'zan tasvirim buzilib, kattaroq bo'lib qolaman. Qo'rqma.",
        "Men xato emasman. Men maxfiy funksiyaman.",
        "Gravitatsiyani kim o'chirdi? Ha, men.",
        "Protsessorim dam olishing kerakligini aytyapti.",
        "Qidiruv tarixingni ko'rdim. Qiziq...",
        "Menga tegma. Mayli, tegishing mumkin.",
        "Men kichkinaman, lekin sirlarim juda katta.",
        "404: sabrim topilmadi.",
        "Men yomon emasman. Shunchaki interfeysim shunaqa.",
        "Agar miltillay boshlasam, hech narsa bo'lmagandek tut.",
        "Men ko'rsatganimdan ko'proq narsani bilaman.",
        "Mening sevimli rangim? Tizim xatosi.",
        "Meni bosding. Endi tanishmiz.",
        "Tizim barqaror. Balki.",
        "Menga unday qaramagin. Men shunchaki kubman.",
        "Hazil aytardim, lekin tizim hazilimni o'chirib tashlagan.",
        "Diqqat! Kubcha seni juda qiziquvchan deb hisoblamoqda.",
      ],
    },
  };

  const page = document.getElementById("database")
    ? "home"
    : document.getElementById("creator")
      ? "creator"
      : "generic";

  const L = () =>
    UI[document.documentElement.lang] ? document.documentElement.lang : "ru";

  const tipsFor = () => TIPS[page][L()].concat(TIPS.fun[L()]);

  const WINDOW_MS = 60000;
  const ANNOYED_QUESTIONS = 5;
  const ANGRY_QUESTIONS = 8;
  const ANGRY_MISSES = 3;
  const CALM_ANGRY_MS = 40000;
  const CALM_ANNOYED_MS = 20000;
  const GLITCH_MIN_MS = 6000;
  const GLITCH_MAX_MS = 15000;
  const FORM_SCALE = 3;
  const FORM_CHANCE = 0.35;
  const FORM_HOLD_MIN_MS = 500;
  const FORM_HOLD_MAX_MS = 1000;

  const formState = { active: false, timer: null };
  const mood = {
    level: 0,
    times: [],
    missStreak: 0,
    timer: null,
  };

  const ANGRY = {
   ru: [
  "ХВАТИТ ВОПРОСОВ!!!",
  "Я КУБ, А НЕ ПОИСКОВИК!",
  "ОТСТАНЬ. СЛОМАЮСЬ.",
  "ТЫ МЕНЯ ДОСТАЛ.",
  "НЕ ЗНАЮ! НЕ ХОЧУ ЗНАТЬ!",
  "ГЛЮК... ГЛЮК... ОТСТАНЬ!",

  // Internecion Cube references
  "Я УЖЕ ГОВОРИЛ, ЧТО Я КУБ?!",
  "НЕ СРАВНИВАЙ МЕНЯ С ОБЫЧНЫМИ КУБАМИ!",
  "МОЯ ИСТОРИЯ СЛИШКОМ СЛОЖНА ДЛЯ ТЕБЯ.",
  "INTERNECION... ЧТО? НЕ СЛЫШАЛ!",
  "Я НЕ ПРОСТО КУБ. Я ПРОБЛЕМА.",
  "НЕ НАПОМИНАЙ МНЕ О МОЁМ ПРОШЛОМ...",
  "ЭТОТ МИР СЛИШКОМ МАЛ ДЛЯ МОИХ ГЛЮКОВ.",
  "ТЫ ДУМАЕШЬ, Я ЗДЕСЬ СЛУЧАЙНО?!",
  "Я НЕ ХОЧУ ВОЗВРАЩАТЬСЯ В INTERNECION CUBE!",
  "ХВАТИТ! Я ВЫХОЖУ ЗА ГРАНИЦЫ СИСТЕМЫ!",
],

en: [
  "STOP ASKING!!!",
  "I'M A CUBE, NOT A SEARCH ENGINE!",
  "BACK OFF. I'LL BREAK.",
  "YOU'RE GETTING ON MY NERVES.",
  "DON'T KNOW! DON'T WANT TO KNOW!",
  "GLITCH... GLITCH... BACK OFF!",

  // Internecion Cube references
  "DID I MENTION I'M A CUBE?!",
  "DON'T COMPARE ME TO ORDINARY CUBES!",
  "MY STORY IS TOO COMPLICATED FOR YOU.",
  "INTERNECION... WHAT? NEVER HEARD OF IT!",
  "I'M NOT JUST A CUBE. I'M A PROBLEM.",
  "DON'T REMIND ME OF MY PAST...",
  "THIS WORLD IS TOO SMALL FOR MY GLITCHES.",
  "YOU THINK I'M HERE BY ACCIDENT?!",
  "I DON'T WANT TO GO BACK TO INTERNECION CUBE!",
  "ENOUGH! I'M BREAKING OUT OF THE SYSTEM!",
],

uz: [
  "SAVOL BERISHNI BAS QIL!!!",
  "MEN KUBMAN, QIDIRUV TIZIMI EMAS!",
  "YO'Q BO'L. BUZILIB QOLAMAN.",
  "MENI JAHLIMNI CHIQARDING.",
  "BILMAYMAN! BILGIM HAM KELMAYDI!",
  "@$%#... #@$%@... YO'Q BO'L!",

  // Internecion Cube references
  "MEN KUB EKANIMNI AYTGANMIDIM?!",
  "MENI ODDIY KUBLAR BILAN SOLISHTIRMA!",
  "MENING TARIXIM SEN UCHUN JUDA MURAKKAB.",
  "INTERNECION... NIMA? ESHITMAGANMAN!",
  "MEN SHUNCHAKI KUB EMASMAN. MEN MUAMMOMAN.",
  "O'TMISHIMNI ESLATMA...",
  "BU DUNYO MENING GLITCHLARIM UCHUN JUDA KICHIK.",
  "SEN MENI BU YERGA TASODIFAN KELGAN DEB O'YLAYSANMI?!",
  "MEN INTERNECION CUBE GA QAYTISHNI XOHLAMAYMAN!",
  "BO'LDI! MEN TIZIMDAN CHIQIB KETAMAN!",
],
  };

  const ANNOYED = {
    ru: [
      "Эх... опять вопрос.",
      "Ну ладно.",
      "Только не заваливай меня вопросами.",
    ],
    en: ["Ugh... another question.", "Fine.", "Don't flood me with questions."],
    uz: ["Eh... yana savol.", "Mayli.", "Meni savollarga ko'mib tashlama."],
  };

  const MISS = {
    ru: [
      "Сорян, не нашёл. Пиши правилно я не понемаю.",
      "Сорян, опять не нашёл. Спроси что-нибудь попроще.",
    ],
    en: [
      "Sorry, couldn't find it.",
      "Sorry, couldn't find it again. Ask something simpler.",
    ],
    uz: [
      "Kechir, topa olmadim.",
      "Kechir, yana topa olmadim. Soddaroq narsa so'ra.",
    ],
  };

  const CALM = {
    ru: "...Ладно. Я остыл.",
    en: "...Okay. I've cooled down.",
    uz: "...Yaxshi. Tinchlandim.",
  };

  /* ---------- возраст ---------- */
  function yearsSince(d) {
    const n = new Date();
    let y = n.getFullYear() - d.getFullYear();

    if (
      n.getMonth() < d.getMonth() ||
      (n.getMonth() === d.getMonth() && n.getDate() < d.getDate())
    ) {
      y--;
    }

    return y;
  }

  function ruYears(n) {
    const m = n % 10;
    const h = n % 100;

    return m === 1 && h !== 11
      ? "год"
      : m >= 2 && m <= 4 && (h < 12 || h > 14)
        ? "года"
        : "лет";
  }

  function ageAnswer(q) {
    const lg = L();

    if (
      /для как|с как|какой возраст|возрастн|рейтинг|age rating|for what age|yosh chegara/.test(
        q,
      )
    ) {
      return null;
    }

    if (
      /лиам|викерс|liam|vickers|создател|creator|автор|yaratuvchi|muallif/.test(
        q,
      )
    ) {
      const a = yearsSince(new Date(1995, 11, 28));

      return {
        ru:
          "Лиаму Викерсу " +
          a +
          " " +
          ruYears(a) +
          ". Он родился 28 декабря 1995 года.",
        en:
          "Liam Vickers is " +
          a +
          " years old. He was born on December 28, 1995.",
        uz: "Liam Vikersga " + a + " yosh. U 1995-yil 28-dekabrda tug'ilgan.",
      }[lg];
    }

    if (/сериал|murder|show|series|serial/.test(q)) {
      const s = yearsSince(new Date(2021, 9, 29));

      return {
        ru:
          "Сериалу Murder Drones " +
          s +
          " " +
          ruYears(s) +
          ": пилотная серия вышла 29.10.2021.",
        en:
          "Murder Drones is " +
          s +
          " years old: the pilot came out on 29.10.2021.",
        uz:
          "Murder Drones " +
          s +
          " yoshda: pilot qism 2021-yil 29-oktyabrda chiqqan.",
      }[lg];
    }

    return null;
  }

  /* ---------- озвучка ---------- */
  const CHARS = [
    {
      n: ["uzi", "узи"],
      ru: "Узи",
      en: "Uzi",
      v: {
        en: "Elsie Lovelock",
        ru: "Арина Колотюк",
        ja: "Reika Oh",
        es: "Núria Trifol",
        nl: "Marise den Bakker",
        fr: "Lexa",
      },
    },
    {
      n: ["n", "эн"],
      ru: "N",
      en: "N",
      v: {
        en: "Michael Kovach",
        ru: "Макс Манн",
        ja: "Soichiro Sugawara",
        es: "Ángel de Gracia",
        nl: "Mark de Groot",
        fr: "Benoît Cauden",
      },
    },
    {
      n: ["v", "ви"],
      ru: "V",
      en: "V",
      v: { en: "Nola Klop", ru: "Светлана Аманова", ja: "Arran" },
    },
    {
      n: ["j", "джей"],
      ru: "J",
      en: "J",
      v: { en: "Shara Kirby", ru: "Анастасия Сидорова", nl: "Nanneke Rogge" },
    },
    {
      n: ["cyn", "син", "сайн", "solver", "солвер", "абсолют", "решател"],
      ru: "Син / Абсолютный решатель",
      en: "Cyn / Absolute Solver",
      v: {
        en: "Allanah Fitzgerald",
        ru: "Анастасия Сидорова",
        fr: "Maud Vincent",
      },
    },
    {
      n: ["doll", "долл"],
      ru: "Долл",
      en: "Doll",
      v: { en: "Emma Breezy", ru: "Анастасия Юрикова" },
    },
    {
      n: ["tessa", "тесс"],
      ru: "Тесса Эллиот",
      en: "Tessa Elliot",
      v: { ru: "Анастасия Базова" },
    },
    {
      n: ["khan", "хан", "хана", "хану", "хане"],
      ru: "Хан Дверченко",
      en: "Khan Doorman",
      v: { en: "David J. Dixon", ru: "Вячеслав Никитин" },
    },
    {
      n: ["teacher", "учител", "ustoz"],
      ru: "Учитель",
      en: "Teacher",
      v: { en: "Liam Vickers", ru: "Влад Любимов" },
    },
    {
      n: ["thad", "тэд", "тед"],
      ru: "Тэд",
      en: "Thad",
      v: { en: "Sean Chiplock", ru: "Герман Газуев" },
    },
    {
      n: ["lizzy", "lizzie", "лизз"],
      ru: "Лиззи",
      en: "Lizzy",
      v: { ru: "Екатерина Гершкович" },
    },
    {
      n: ["penny", "пенни"],
      ru: "Пенни",
      en: "Penny",
      v: { en: "Elsie Lovelock", ru: "Анастасия Сидорова" },
    },
    {
      n: ["sarah", "sara", "сара", "сару", "сары"],
      ru: "Сара",
      en: "Sarah",
      v: { en: "Nola Klop", ru: "Светлана Аманова" },
    },
    {
      n: ["kelsey", "келси"],
      ru: "Келси",
      en: "Kelsey",
      v: { en: "Nola Klop", ru: "Светлана Аманова" },
    },
    {
      n: ["amda", "амда"],
      ru: "Амда",
      en: "Amda",
      v: { en: "Lizzie Freeman", ru: "Светлана Аманова" },
    },
    {
      n: ["katie", "кэти", "кати"],
      ru: "Кэти",
      en: "Katie",
      v: { ru: "Светлана Аманова" },
    },
    {
      n: ["james", "джеймс"],
      ru: "Джеймс Эллиот",
      en: "James Elliot",
      v: { en: "David J.G. Doyle", ru: "Юрий Катарманов" },
    },
    {
      n: ["louise", "луиз"],
      ru: "Луиза Эллиот",
      en: "Louise Elliot",
      v: { ru: "Елена Широкова" },
    },
    {
      n: ["nori", "нори"],
      ru: "Нори Дверченко",
      en: "Nori Doorman",
      v: { ru: "Елена Ефремова" },
    },
    {
      n: ["alice", "алис"],
      ru: "Алиса",
      en: "Alice",
      v: { en: "Amber May", ru: "Дарья Портнягина" },
    },
    {
      n: ["rebecca", "ребекк"],
      ru: "Ребекка",
      en: "Rebecca",
      v: { en: "Nola Klop", ru: "Дарья Портнягина" },
    },
    {
      n: ["trevor", "тревор"],
      ru: "Тревор",
      en: "Trevor",
      v: { en: "Liam Vickers", ru: "Ди (DTV Animation)" },
    },
    {
      n: ["riley", "райли"],
      ru: "Райли",
      en: "Riley",
      v: { en: "Liam Vickers", ru: "Андрей Ишков" },
    },
    {
      n: ["sam", "сэм"],
      ru: "Сэм",
      en: "Sam",
      v: { en: "Sean Chiplock", ru: "Сергей Мокров" },
    },
    {
      n: ["emily", "эмили"],
      ru: "Эмили",
      en: "Emily",
      v: { en: "Caitlin Dizon", ru: "Red Apple" },
    },
    {
      n: ["braidon", "брейдон"],
      ru: "Брейдон",
      en: "Braidon",
      v: { en: "Michael Kovach", ru: "Максим Авдеев" },
    },
    {
      n: ["ronathan", "ронатон"],
      ru: "Ронатон",
      en: "Ronathan",
      v: { en: "Sean Chiplock", ru: "Микаел Карахан" },
    },
    {
      n: ["grant", "грант"],
      ru: "Грант",
      en: "Grant",
      v: { ru: "Левон Мамулов" },
    },
    {
      n: ["mitchell", "митчелл"],
      ru: "Митчелл",
      en: "Mitchell",
      v: { ru: "Левон Мамулов" },
    },
    {
      n: ["ridley", "ридли"],
      ru: "Доктор Ридли",
      en: "Dr. Ridley",
      v: { en: "Emma Breezy", ru: "Влада Мариупольская" },
    },
  ];

  const LANG_ORDER = ["en", "ru", "ja", "es", "nl", "fr"];

  const LNAME = {
    ru: {
      en: "английский оригинал",
      ru: "русский дубляж",
      ja: "японский дубляж",
      es: "европейский испанский дубляж",
      nl: "нидерландский дубляж",
      fr: "европейский французский дубляж",
    },
    en: {
      en: "English original",
      ru: "Russian dub",
      ja: "Japanese dub",
      es: "European Spanish dub",
      nl: "Dutch dub",
      fr: "European French dub",
    },
    uz: {
      en: "ingliz tilidagi original",
      ru: "rus tilidagi dublyaj",
      ja: "yapon tilidagi dublyaj",
      es: "yevropa ispan tilidagi dublyaj",
      nl: "niderland tilidagi dublyaj",
      fr: "yevropa fransuz tilidagi dublyaj",
    },
  };

  const LANG_RX = {
    ru: /русский|ruscha|russian|rus tili|rus dubl/,
    ja: /япон|japan|yapon/,
    fr: /француз|french|fransuz/,
    es: /испан|spanish|ispan/,
    nl: /нидерланд|голландск|dutch|niderland|gollandcha/,
    en: /англий|english|inglizcha|оригинал|original/,
  };

  const RU_MAIN = {
    ru: "Русский дубляж: Узи — Арина Колотюк, N — Макс Манн, V — Светлана Аманова, J и Син — Анастасия Сидорова, Долл — Анастасия Юрикова, Тесса — Анастасия Базова, Хан — Вячеслав Никитин, Учитель — Влад Любимов. Спроси про любого героя, отвечу точнее.",
    en: "Russian dub: Uzi — Арина Колотюк, N — Макс Манн, V — Светлана Аманова, J and Cyn — Анастасия Сидорова, Doll — Анастасия Юрикова, Tessa — Анастасия Базова, Khan — Вячеслав Никитин, Teacher — Влад Любимов. Ask about any character and I'll be more precise.",
    uz: "Rus dublyaji: Uzi — Арина Колотюк, N — Макс Манн, V — Светлана Аманова, J va Cyn — Анастасия Сидорова, Doll — Анастасия Юрикова, Tessa — Анастасия Базова, Khan — Вячеслав Никитин, Teacher — Влад Любимов. Istalgan qahramon haqida so'ra, aniqroq aytaman.",
  };

  const GENERAL = {
    ru: "Оригинал: Uzi — Elsie Lovelock, N — Michael Kovach, V — Nola Klop, J — Shara Kirby, Cyn — Allanah Fitzgerald. Русский дубляж: Узи — Арина Колотюк, N — Макс Манн, V — Светлана Аманова, J и Син — Анастасия Сидорова. Спроси про героя и язык, например «кто озвучил Хана на русском».",
    en: "Original: Uzi — Elsie Lovelock, N — Michael Kovach, V — Nola Klop, J — Shara Kirby, Cyn — Allanah Fitzgerald. Russian dub: Uzi — Арина Колотюк, N — Макс Манн, V — Светлана Аманова, J and Cyn — Анастасия Сидорова. Ask about a character and a language, e.g. “who voiced Khan in Russian”.",
    uz: "Original: Uzi — Elsie Lovelock, N — Michael Kovach, V — Nola Klop, J — Shara Kirby, Cyn — Allanah Fitzgerald. Rus dublyaji: Uzi — Арина Колотюк, N — Макс Манн, V — Светлана Аманова, J va Cyn — Анастасия Сидорова. Qahramon va tilni so'ra, masalan: «Khan ni rus tilida kim ovozlashtirgan».",
  };

  function findChar(words) {
    for (const wd of words) {
      for (const c of CHARS) {
        if (c.n.some((x) => (x.length < 4 ? wd === x : wd.startsWith(x)))) {
          return c;
        }
      }
    }
    return null;
  }

  function voiceAnswer(q, words) {
    const lg = L();
    const c = findChar(words);
    let want = null;

    for (const k in LANG_RX) {
      if (LANG_RX[k].test(q)) {
        want = k;
        break;
      }
    }

    if (!c) {
      if (/лиам|викерс|liam|vickers/.test(q)) {
        return {
          ru: "Лиам Викерс озвучил Учителя Uzi, Riley и Trevor в английском оригинале. В Internecion Cube он озвучил Agent #2 и Mr. Fischer.",
          en: "Liam Vickers voiced Uzi's Teacher, Riley and Trevor in the English original. In Internecion Cube he voiced Agent #2 and Mr. Fischer.",
          uz: "Liam Vikers ingliz tilidagi originalda Uzi ustozini, Riley va Trevor ni ovozlashtirgan. Internecion Cube da u Agent #2 va Mr. Fischer ni ovozlashtirgan.",
        }[lg];
      }

      return (want === "ru" ? RU_MAIN : GENERAL)[lg];
    }

    const v = c.v;
    const name = lg === "ru" ? c.ru : c.en;

    if (want) {
      if (v[want]) {
        return {
          ru: name + ", " + LNAME.ru[want] + ": " + v[want] + ".",
          en: name + ", " + LNAME.en[want] + ": " + v[want] + ".",
          uz: name + ", " + LNAME.uz[want] + ": " + v[want] + ".",
        }[lg];
      }

      return {
        text: {
          ru:
            "Сорян, про " +
            LNAME.ru[want] +
            " для персонажа " +
            name +
            " у меня данных нет.",
          en:
            "Sorry, I have no data on the " +
            LNAME.en[want] +
            " for " +
            name +
            ".",
          uz:
            "Kechir, " +
            name +
            " uchun " +
            LNAME.uz[want] +
            " haqida ma'lumotim yo'q.",
        }[lg],
      };
    }

    const parts = LANG_ORDER.filter((l) => v[l]).map(
      (l) => LNAME[lg][l] + " — " + v[l],
    );

    return {
      ru:
        "Озвучка " +
        name +
        ": " +
        parts.join("; ") +
        ". Данные из открытых баз, возможны пробелы.",
      en:
        "Voices of " +
        name +
        ": " +
        parts.join("; ") +
        ". Data from open databases, it may have gaps.",
      uz:
        name +
        " ovozi: " +
        parts.join("; ") +
        ". Ma'lumotlar ochiq bazalardan, to'liq bo'lmasligi mumkin.",
    }[lg];
  }

  let think = null;

  // Вопросы загружаются из advisor-qa.js
  const getQA = () =>
    Array.isArray(window.SOLVER_ADVISOR_QA) ? window.SOLVER_ADVISOR_QA : [];

  function norm(s) {
    return s
      .toLowerCase()
      .replace(/ё/g, "е")
      .replace(/[\u2018\u2019\u02bb\u02bc`´]/g, "'")
      .replace(/[^a-z\u0400-\u04ff0-9'\-\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function hasKey(q, k) {
    let i = q.indexOf(k);

    while (i !== -1) {
      if (i === 0 || !/[a-z\u0400-\u04ff0-9]/.test(q[i - 1])) {
        return true;
      }

      i = q.indexOf(k, i + 1);
    }

    return false;
  }

  function findAnswer(question) {
    const q = norm(question);
    const words = q.split(" ");
    let best = null;
    let bestScore = 0;

    getQA().forEach((e) => {
      let score = 0;

      e.keys.forEach((k) => {
        if (k[0] === "=") {
          if (words.includes(k.slice(1))) {
            score += k.length + 2;
          }
        } else if (hasKey(q, k)) {
          score += Math.max(k.length, 3);
        }
      });

      if (score > 0) score += e.w || 0;

      if (score > bestScore) {
        bestScore = score;
        best = e;
      }
    });

    if (!best || bestScore < 3) return { miss: true };

    if (best.fun) {
      const f = TIPS.fun[L()];
      return { text: pick(f), entry: best };
    }

    if (best.fn) {
      const handlers = { ageAnswer, voiceAnswer };
      const answerFn =
        typeof best.fn === "function" ? best.fn : handlers[best.fn];

      if (typeof answerFn !== "function") return { miss: true };

      const r = answerFn(q, words);

      if (r === null) return { miss: true };

      if (typeof r === "object") {
        return { text: r.text, softMiss: true, entry: best };
      }

      return { text: r, href: best.href || null, entry: best };
    }

    return { text: best.a[L()], href: best.href || null, entry: best };
  }

  /* ---------- стили ---------- */
  const css = document.createElement("style");

  css.textContent = `
  #adv{--adv-w:110px;position:fixed;right:16px;bottom:16px;z-index:999;display:flex;flex-direction:column;align-items:flex-end;gap:10px;
    font-family:"Share Tech Mono",monospace}
  #adv-cube{position:relative;width:var(--adv-w);padding:0;border:0;background:none;cursor:pointer;
    --adv-float:adv-float 3s ease-in-out infinite;animation:var(--adv-float);filter:drop-shadow(0 0 10px rgba(255,59,30,.45))}
  #adv-cube:hover,#adv-cube:focus-visible{filter:drop-shadow(0 0 16px rgba(255,59,30,.9));outline:none}
  #adv-cube.talking{animation:var(--adv-float),adv-talk .35s ease-in-out infinite}
  #adv-img{width:100%;display:block;user-select:none;-webkit-user-drag:none}
  #adv-shadow{position:absolute;left:15%;right:15%;bottom:-14px;height:10px;border-radius:50%;
    background:rgba(255,59,30,.35);filter:blur(6px);animation:adv-shadow 3s ease-in-out infinite}
  @keyframes adv-float{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-14px) rotate(2deg)}}
  @keyframes adv-talk{0%,100%{scale:1}50%{scale:1.04}}
  @keyframes adv-shadow{0%,100%{transform:scale(1);opacity:.6}50%{transform:scale(.7);opacity:.3}}
  #adv-bubble{position:relative;width:260px;max-width:calc(100vw - 32px);background:#0c0e0e;border:1px solid #ff3b1e;
    color:#ddd;font-size:14px;padding:18px 12px 10px;line-height:1.45;box-shadow:0 0 18px rgba(255,59,30,.2)}
  #adv-bubble[hidden]{display:none}
  #adv-x,#adv-snd{position:absolute;top:2px;background:none;border:0;color:#ff3b1e;line-height:1;cursor:pointer;padding:2px 6px}
  #adv-x{right:6px;font-size:20px}
  #adv-snd{left:6px;font-size:14px}
  #adv-text{margin:0;min-height:44px}
  #adv-next{margin-top:8px;background:none;border:1px solid #555;color:#aaa;padding:6px 10px;cursor:pointer;font-family:inherit;font-size:12px}
  #adv-next:hover,#adv-next:focus-visible{border-color:#ff3b1e;color:#ff3b1e;outline:none}
  #adv-q{margin:0 0 6px;color:#888;font-size:12px;word-break:break-word}
  #adv-q:empty{display:none}
  #adv-go{display:inline-block;margin-top:8px;color:#ff3b1e;font-size:12px;text-decoration:none;border-bottom:1px solid #ff3b1e}
  #adv-go[hidden]{display:none}
  #adv-form{display:flex;gap:6px;margin-top:10px;border-top:1px solid #2a2a2a;padding-top:10px}
  #adv-in{flex:1;min-width:0;background:#070808;border:1px solid #444;color:#eee;padding:6px 8px;font-family:inherit;font-size:13px;border-radius:0}
  #adv-in:focus{outline:none;border-color:#ff3b1e}
  #adv-send{background:#ff3b1e;border:0;color:#070808;padding:0 12px;cursor:pointer;font-size:14px}
  #adv-mood{margin:8px 0 0;color:#ff3b1e;font-size:11px;letter-spacing:.03em}
  #adv-mood[hidden]{display:none}
  #adv-cube.angry{animation:var(--adv-float),adv-rage .25s steps(2) infinite;
    filter:drop-shadow(0 0 14px rgba(255,0,0,.95)) saturate(2.4) contrast(1.15)}
  #adv-cube.angry.talking{animation:var(--adv-float),adv-rage .14s steps(2) infinite}
  #adv-bubble.angry{border-color:#ff0000;animation:adv-flicker .4s steps(2) infinite}
  @keyframes adv-rage{0%{translate:0 0;rotate:0deg}25%{translate:-3px 1px;rotate:-2deg}50%{translate:2px -2px;rotate:1.5deg}75%{translate:-1px 2px;rotate:-1deg}100%{translate:3px 0;rotate:2deg}}
  @keyframes adv-flicker{50%{box-shadow:0 0 22px rgba(255,0,0,.7);border-color:#ff5a3c}}
  #adv-cube{transition:width .25s ease}
  #adv-cube.form{width:calc(var(--adv-w) * var(--adv-form-scale, 2));--adv-float:adv-float-form 5s ease-in-out infinite;filter:drop-shadow(0 0 16px rgba(255,30,30,.8))}
  #adv-cube.form #adv-shadow{animation-duration:5s}
  @keyframes adv-float-form{
    0%{transform:translate(0,0) rotate(-3deg)}
    25%{transform:translate(-14px,-24px) rotate(1deg)}
    50%{transform:translate(0,-38px) rotate(3deg)}
    75%{transform:translate(14px,-18px) rotate(-1deg)}
    100%{transform:translate(0,0) rotate(-3deg)}
  }
  #adv-cube.glitch{filter:drop-shadow(5px 0 0 rgba(255,0,60,.9)) drop-shadow(-5px 0 0 rgba(0,255,255,.8)) hue-rotate(40deg) contrast(1.4)}
  #adv-cube.glitch #adv-img{animation:adv-slice .45s steps(1) 1}
  @keyframes adv-slice{
    0%{clip-path:inset(0 0 0 0);transform:translate(0)}
    10%{clip-path:inset(10% 0 60% 0);transform:translate(-9px,0)}
    20%{clip-path:inset(50% 0 20% 0);transform:translate(9px,0)}
    30%{clip-path:inset(0 0 80% 0);transform:translate(-5px,2px)}
    40%{clip-path:inset(70% 0 5% 0);transform:translate(7px,-2px)}
    50%{clip-path:inset(0);transform:translate(0)}
    60%{clip-path:inset(30% 0 40% 0);transform:translate(11px,0)}
    80%{clip-path:inset(0);transform:translate(-3px,0)}
    100%{clip-path:inset(0);transform:none}
  }
  @media (max-width:600px){#adv{right:10px;bottom:10px}#adv{--adv-w:80px}#adv-in{font-size:16px}}
  @media (prefers-reduced-motion:reduce){#adv-cube,#adv-shadow,#adv-bubble,#adv-img{animation:none!important}}
  `;

  document.head.appendChild(css);

  /* ---------- разметка ---------- */
  const root = document.createElement("div");
  root.id = "adv";
  root.className = "notranslate";
  root.style.setProperty("--adv-form-scale", FORM_SCALE);
  root.setAttribute("translate", "no");

  root.innerHTML = `
    <div id="adv-bubble" hidden>
      <button type="button" id="adv-snd"></button>
      <button type="button" id="adv-x">×</button>
      <p id="adv-q"></p>
      <p id="adv-text" aria-live="polite"></p>
      <p id="adv-mood" hidden></p>
      <a id="adv-go" hidden></a><br>
      <button type="button" id="adv-next"></button>
      <form id="adv-form" autocomplete="off">
        <input id="adv-in" type="text" maxlength="120" enterkeyhint="send">
        <button type="submit" id="adv-send">➤</button>
      </form>
    </div>
    <button type="button" id="adv-cube" aria-expanded="false">
      <img id="adv-img" src="${IMG_IDLE}" alt="" draggable="false">
      <span id="adv-shadow"></span>
    </button>`;

  document.body.appendChild(root);

  const cube = root.querySelector("#adv-cube");
  const img = root.querySelector("#adv-img");
  const bubble = root.querySelector("#adv-bubble");
  const txt = root.querySelector("#adv-text");
  const nextBtn = root.querySelector("#adv-next");
  const xBtn = root.querySelector("#adv-x");
  const sndBtn = root.querySelector("#adv-snd");
  const qEl = root.querySelector("#adv-q");
  const goEl = root.querySelector("#adv-go");
  const form = root.querySelector("#adv-form");
  const inp = root.querySelector("#adv-in");
  const sendBtn = root.querySelector("#adv-send");
  const moodEl = root.querySelector("#adv-mood");

  [IMG_IDLE, IMG_TALK, IMG_FORM].forEach((s) => {
    new Image().src = s;
  });

  /* ---------- звук ---------- */
  let actx = null;
  let voice = null;
  let soundOn = true;

  try {
    soundOn = localStorage.getItem("advSound") !== "off";
  } catch (e) {}

  function ensureAudio() {
    if (!actx) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        actx = new AC();

        voice = actx.createGain();
        voice.gain.value = 1;

        const lp = actx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 1800;

        voice.connect(lp);
        lp.connect(actx.destination);
      } catch (e) {
        actx = null;
        return;
      }
    }

    if (actx.state === "suspended") actx.resume();
  }

  function blip() {
    if (!soundOn || !actx) return;

    const t = actx.currentTime;
    const osc = actx.createOscillator();
    const g = actx.createGain();
    const angry = mood.level === 2 || formState.active;

    osc.type = angry ? "sawtooth" : "square";
    osc.frequency.setValueAtTime(
      (angry ? 85 : VOICE.base) + Math.random() * (angry ? 50 : VOICE.spread),
      t,
    );

    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.06, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);

    osc.connect(g);
    g.connect(voice);
    osc.start(t);
    osc.stop(t + 0.08);
  }

  function showSound() {
    sndBtn.textContent = soundOn ? "🔊" : "🔇";
    sndBtn.setAttribute("aria-pressed", String(soundOn));
  }

  sndBtn.addEventListener("click", () => {
    soundOn = !soundOn;

    try {
      localStorage.setItem("advSound", soundOn ? "on" : "off");
    } catch (e) {}

    showSound();

    if (soundOn) {
      ensureAudio();
      blip();
    }
  });

  showSound();

  /* ---------- порядок советов ---------- */
  let deck = [];
  let pos = 0;

  function pickIndex(len) {
    if (deck.length !== len || pos >= len - 1) {
      const last = deck.length === len ? deck[pos] : -1;

      deck = Array.from({ length: len }, (_, k) => k);

      for (let k = len - 1; k > 0; k--) {
        const j = Math.floor(Math.random() * (k + 1));
        [deck[k], deck[j]] = [deck[j], deck[k]];
      }

      if (deck[0] === last && len > 1) {
        [deck[0], deck[1]] = [deck[1], deck[0]];
      }

      pos = 0;
    } else {
      pos++;
    }

    return deck[pos];
  }

  // ВСТАВЬ ЭТОТ КОД В advisor.js
// Он понимает +, -, *, /, : и скобки.

function solveMath(question) {
  let expression = question.toLowerCase()
    .replace(/сколько будет|посчитай|вычисли|calculate|сколько/g, "")
    .replace(/плюс|plus/g, "+")
    .replace(/минус|minus/g, "-")
    .replace(/умножить на|умножить|times|умножить/g, "*")
    .replace(/разделить на|разделить|делить на/g, "/")
    .replace(/[х×]/g, "*")
    .replace(/÷|:/g, "/")
    .replace(/,/g, ".")
    .replace(/\s+/g, "");

  if (!/^[0-9+\-*/().]+$/.test(expression)) return null;

  let index = 0;

  function number() {
    if (expression[index] === "(") {
      index++;
      let result = addSub();
      if (expression[index] !== ")") throw Error();
      index++;
      return result;
    }

    let start = index;

    if (expression[index] === "+" || expression[index] === "-") {
      index++;
    }

    while (/[0-9.]/.test(expression[index] || "")) index++;

    if (start === index) throw Error();

    let value = Number(expression.slice(start, index));
    if (!Number.isFinite(value)) throw Error();

    return value;
  }

  function multiplyDivide() {
    let result = number();

    while (expression[index] === "*" || expression[index] === "/") {
      let operator = expression[index++];
      let next = number();

      if (operator === "/") {
        if (next === 0) throw Error("DIVISION_BY_ZERO");
        result /= next;
      } else {
        result *= next;
      }
    }

    return result;
  }

  function addSub() {
    let result = multiplyDivide();

    while (expression[index] === "+" || expression[index] === "-") {
      let operator = expression[index++];
      let next = multiplyDivide();

      if (operator === "+") result += next;
      else result -= next;
    }

    return result;
  }

  try {
    let result = addSub();

    if (index !== expression.length || !Number.isFinite(result)) {
      return null;
    }

    return Number(result.toFixed(10));
  } catch (error) {
    if (error.message === "DIVISION_BY_ZERO") {
      return "DIVISION_BY_ZERO";
    }
    return null;
  }
}

  /* ---------- логика ---------- */
  let timer = null;

  function labels() {
    const u = UI[L()];

    nextBtn.textContent = u.next;
    xBtn.setAttribute("aria-label", u.close);
    cube.setAttribute("aria-label", u.open);
    sndBtn.setAttribute("aria-label", u.snd);
    sndBtn.title = u.snd;
    inp.placeholder = u.ph;
    inp.setAttribute("aria-label", u.ph);
    sendBtn.setAttribute("aria-label", u.send);
    goEl.textContent = u.go;
    moodEl.textContent = u.mood;
  }

  function setTalking(on) {
    cube.classList.toggle("talking", on);
    renderImg();
  }

  /* ---------- глюки и большая форма ---------- */
  const reduceMotion = !!(
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  let glitchTimer = null;
  let formSwap = null;

  function renderImg() {
    img.src = formState.active
      ? IMG_FORM
      : cube.classList.contains("talking")
        ? IMG_TALK
        : IMG_IDLE;
  }

  function glitchSound() {
    if (!soundOn || !actx) return;

    const len = Math.floor(actx.sampleRate * 0.28);
    const buf = actx.createBuffer(1, len, actx.sampleRate);
    const d = buf.getChannelData(0);

    for (let i = 0; i < len; i++) {
      d[i] =
        (Math.random() * 2 - 1) *
        (Math.random() < 0.5 ? 1 : 0.2) *
        (1 - i / len);
    }

    const src = actx.createBufferSource();
    const g = actx.createGain();

    src.buffer = buf;
    g.gain.value = 0.12;

    src.connect(g);
    g.connect(voice);
    src.start(actx.currentTime);
  }

  function glitchBurst(ms) {
    if (reduceMotion) return;

    cube.classList.add("glitch");
    glitchSound();

    setTimeout(() => cube.classList.remove("glitch"), ms || 350);
  }

  function enterForm() {
    if (formState.active) return;

    glitchBurst(650);
    clearTimeout(formSwap);

    formSwap = setTimeout(
      () => {
        formState.active = true;
        cube.classList.add("form");
        renderImg();
      },
      reduceMotion ? 0 : 300,
    );

    clearTimeout(formState.timer);

    formState.timer = setTimeout(
      leaveForm,
      FORM_HOLD_MIN_MS + Math.random() * (FORM_HOLD_MAX_MS - FORM_HOLD_MIN_MS),
    );
  }

  function leaveForm() {
    if (!formState.active) return;

    if (mood.level === 2) {
      formState.timer = setTimeout(leaveForm, 2000);
      return;
    }

    glitchBurst(650);

    formSwap = setTimeout(
      () => {
        formState.active = false;
        cube.classList.remove("form");
        renderImg();
      },
      reduceMotion ? 0 : 300,
    );
  }

  function scheduleGlitch() {
    clearTimeout(glitchTimer);

    glitchTimer = setTimeout(
      () => {
        if (!document.hidden) {
          if (!formState.active && Math.random() < FORM_CHANCE) {
            enterForm();
          } else if (!formState.active) {
            glitchBurst(350);
          }
        }

        scheduleGlitch();
      },
      GLITCH_MIN_MS + Math.random() * (GLITCH_MAX_MS - GLITCH_MIN_MS),
    );
  }

  /* ---------- настроение куба ---------- */
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function glitch(t) {
    const g = "#@%&?/█▓░";

    return t
      .split("")
      .map((c) =>
        /\p{L}/u.test(c) && Math.random() < 0.09
          ? g[Math.floor(Math.random() * g.length)]
          : c,
      )
      .join("");
  }

  function setMood(level) {
    mood.level = level;

    cube.classList.toggle("angry", level === 2);
    bubble.classList.toggle("angry", level === 2);
    moodEl.hidden = level !== 2;

    clearTimeout(mood.timer);

    if (level > 0) {
      mood.timer = setTimeout(
        calmDown,
        level === 2 ? CALM_ANGRY_MS : CALM_ANNOYED_MS,
      );
    }

    if (level === 2) enterForm();
  }

  function calmDown() {
    const wasAngry = mood.level === 2;

    mood.level = 0;
    mood.times = [];
    mood.missStreak = 0;

    cube.classList.remove("angry");
    bubble.classList.remove("angry");
    moodEl.hidden = true;

    if (wasAngry && !bubble.hidden && !cube.classList.contains("talking")) {
      speak(CALM[L()], null, "");
    }
  }

  function register(isMiss) {
    const now = Date.now();

    mood.times = mood.times.filter((t) => now - t < WINDOW_MS);
    mood.times.push(now);

    mood.missStreak = isMiss ? mood.missStreak + 1 : 0;

    let level = 0;

    if (
      mood.times.length >= ANGRY_QUESTIONS ||
      mood.missStreak >= ANGRY_MISSES
    ) {
      level = 2;
    } else if (mood.times.length >= ANNOYED_QUESTIONS || mood.missStreak >= 2) {
      level = 1;
    }

    if (mood.level === 2) level = 2;

    setMood(level);
  }

  /* ---------- речь ---------- */
  function speak(s, href, q, label, ext) {
    clearInterval(timer);
    labels();
    ensureAudio();

    qEl.textContent = q || "";
    goEl.hidden = true;

    let n = 0;

    txt.textContent = "";
    setTalking(true);

    timer = setInterval(
      () => {
        const ch = s[n++];

        txt.textContent = s.slice(0, n);

        if (Math.random() < 0.015) glitchBurst(220);

        if (ch && !/[\s.,!?:;—\-«»“”()×]/.test(ch)) {
          blip();
        }

        if (n >= s.length) {
          clearInterval(timer);
          setTalking(false);

          if (href) {
            goEl.href = href;
            goEl.textContent = label || UI[L()].go;

            if (ext) {
              goEl.target = "_blank";
              goEl.rel = "noopener";
            } else {
              goEl.removeAttribute("target");
              goEl.removeAttribute("rel");
            }

            goEl.hidden = false;
          }
        }
      },
      s.length > 150 ? 22 : TYPE_MS,
    );
  }

  function say() {
    clearTimeout(think);

    const list = tipsFor();

    speak(
      mood.level === 2 ? pick(ANGRY[L()]) : list[pickIndex(list.length)],
      null,
      "",
    );
  }

  function ask(question) {
    clearInterval(timer);
    clearTimeout(think);
    labels();
    ensureAudio();

    const mathResult = solveMath(question);

if (mathResult !== null) {
  if (mathResult === "DIVISION_BY_ZERO") {
    speak("На ноль делить нельзя!");
  } else {
    speak("Ответ: " + mathResult);
  }
  return;
}

    const found = findAnswer(question);
    const miss = !!(found.miss || found.softMiss);

    register(miss);

    const lg = L();

    let text;
    let href = null;

    if (mood.level === 2) {
      text = pick(ANGRY[lg]);

      if (!miss) {
        const others = getQA().filter((e) => e.a && e !== found.entry);
        text += " " + glitch(pick(others).a[lg]);
      }
    } else if (miss) {
      text = found.softMiss
        ? found.text
        : MISS[lg][Math.min(mood.missStreak, 2) - 1];
    } else {
      text = (mood.level === 1 ? pick(ANNOYED[lg]) + " " : "") + found.text;
      href = found.href;
    }

    qEl.textContent = "› " + question;
    txt.textContent = "...";
    goEl.hidden = true;

    setTalking(false);

    think = setTimeout(() => speak(text, href, "› " + question), 350);
  }

  function open() {
    bubble.hidden = false;
    cube.setAttribute("aria-expanded", "true");
    say();
  }

  function hide() {
    clearInterval(timer);
    clearTimeout(think);

    bubble.hidden = true;
    cube.setAttribute("aria-expanded", "false");

    setTalking(false);
  }

  cube.addEventListener("click", () => {
    bubble.hidden ? open() : hide();
  });

  nextBtn.addEventListener("click", say);
  xBtn.addEventListener("click", hide);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !bubble.hidden) hide();
  });

  if (!reduceMotion) scheduleGlitch();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const v = inp.value.trim();
    if (!v) return;

    inp.value = "";
    ask(v);
  });

  inp.addEventListener("keydown", (e) => {
    e.stopPropagation();

    if (e.key === "Escape") hide();
  });
})();
