/* WOODCRAFT chat helper — floating round button + chat panel.
   Self-contained: injects its own CSS. No other file needs to change except index.html (one <script> line).

   AI режимі (міндетті емес): төмендегі AI_ENDPOINT-ке Cloudflare Worker сілтемесін қойсаңыз
   (worker/chat-worker.js қараңыз), чат кез келген сұраққа нақты AI арқылы жауап береді.
   Бос қалдырсаңыз — чат сайт пен жиһаз жасау туралы дайын білім базасымен жұмыс істейді. */
(function () {
  "use strict";
  var AI_ENDPOINT = ""; // мысалы: "https://woodcraft-chat.YOURNAME.workers.dev"

  /* ---------- білім базасы ---------- */
  var KB = [
    { k: ["сәлем", "салем", "сәлеметсіз", "ассалау", "привет", "здравств", "добрый", "қайырлы", " hello ", " hi ", " hey "],
      kk: "Сәлем! Мен WOODCRAFT көмекшісімін. Сайт, 3D шеберхана, ағаш, құрал, құрастыру, әрлеу туралы сұрай бер.",
      ru: "Привет! Я помощник WOODCRAFT. Спрашивайте про сайт, 3D-мастерскую, дерево, инструменты, сборку и отделку.",
      en: "Hi! I'm the WOODCRAFT helper. Ask me about the site, the 3D workshop, wood, tools, assembly or finishing." },
    { k: ["рақмет", "рахмет", "спасибо", "благодар", "thank", "сау бол", "пока", " bye "],
      kk: "Оқасы жоқ! Тағы сұрақ болса, жаза бер.", ru: "Пожалуйста! Если будут ещё вопросы, пишите.", en: "You're welcome! Ask anytime." },
    { k: ["сен кімсің", "кімсің", "кто ты", "ты кто", "who are you", "жасанды интеллект", "нейросет", "бот ", " бот", " ai "],
      kk: "Мен WOODCRAFT сайтының чат-көмекшісімін. Сайт пен жиһаз жасау туралы сұрақтарға жауап беремін.",
      ru: "Я чат-помощник сайта WOODCRAFT. Отвечаю на вопросы о сайте и изготовлении мебели.",
      en: "I'm the WOODCRAFT site assistant. I answer questions about the site and furniture making." },
    { k: ["көмек", "помощь", "помоги", "help", "не умеешь", "что умеешь", "не істей аласың", "нені білесің"],
      kk: "Мен мыналар туралы айта аламын: сайт және бөлімдері, 3D шеберхана және басқару, тіркелу, ағаш түрлері, құралдар, өлшеу, кесу, тегістеу, құрастыру, лак/май, қауіпсіздік.",
      ru: "Могу рассказать про: разделы сайта, 3D-мастерскую и управление, регистрацию, породы дерева, инструменты, разметку, распил, шлифовку, сборку, лак/масло, безопасность.",
      en: "I can help with: site sections, the 3D workshop and controls, registration, wood types, tools, measuring, cutting, sanding, assembly, finishing and safety." },
    { k: ["сайт туралы", "біз туралы", "woodcraft деген", "не за сайт", "о проекте", "о сайте", "what is woodcraft", "about the site", "платформа", "академия", "академиясы", "не үшін"],
      kk: "WOODCRAFT — жиһаз жасауды үйрететін оқу платформасы (дүкен емес). Мұнда сұрақ-жауап, жобалар галереясы, шеберлер қауымдастығы және 3D шеберхана ойыны бар.",
      ru: "WOODCRAFT — учебная платформа по изготовлению мебели (не магазин). Здесь есть вопросы и ответы, галерея проектов, сообщество мастеров и 3D-мастерская.",
      en: "WOODCRAFT is an educational furniture-making platform (not a shop): Q&A, project gallery, maker community and a 3D workshop game.", go: "#about" },
    { k: ["сату", "сатып ал", "дүкен", "купить", "магазин", "заказ", "тапсырыс", " buy", " shop", "баға", "бағасы", "цена", "стоимост", "price", "тегін бе", "бесплатно", "free"],
      kk: "Бұл сайт дүкен емес, мұнда ештеңе сатылмайды. Платформа оқу мақсатында жасалған.",
      ru: "Это не магазин, здесь ничего не продаётся. Платформа создана для обучения.",
      en: "This is not a shop and nothing is for sale. The platform is for learning." },
    { k: ["3d", "шеберхана", "мастерск", "игра", "ойын", "workshop", "game", "симулятор", "виртуал"],
      kk: "3D шеберхана — бірінші бетті көру ойыны: тақтаны алып, кесіп, тегістеп, жиһазды бөлшектеп құрастырасың. Басты беттегі «3D шеберханаға кіру» батырмасын бас.",
      ru: "3D-мастерская — игра от первого лица: берёте доски, пилите, шлифуете и собираете мебель по частям. Нажмите «Войти в 3D-мастерскую» на главной.",
      en: "The 3D workshop is a first-person game: pick up boards, cut, sand and assemble furniture piece by piece. Use the “Enter 3D Workshop” button.", go: "#game" },
    { k: ["басқару", "управлен", "клавиш", "controls", "wasd", "как ходить", "қалай жүр", "қозғал", "мышь", "тінтуір", "mouse", "keyboard", "пернетақта"],
      kk: "Басқару: W A S D — жүру (Shift — жүгіру), тінтуірмен қарау (сахнаны бас), E/F — алу және қою, E-ні ұстап тұру — кесу/тегістеу/бекіту/өңдеу, 1–5 немесе дөңгелек — қоржын ұясы, G — тастау, Esc — кідірту. Телефонда экрандағы батырмалар бар.",
      ru: "Управление: W A S D — ходьба (Shift — бег), мышь — обзор (кликните по сцене), E/F — взять и положить, удержание E — пилить/шлифовать/крепить/покрывать, 1–5 или колесо — слот инвентаря, G — бросить, Esc — пауза. На телефоне есть экранные кнопки.",
      en: "Controls: W A S D move (Shift run), mouse look (click the scene), E/F pick up and place, hold E to cut/sand/fasten/finish, 1–5 or wheel for inventory, G put down, Esc pause. Phones get on-screen controls.", go: "#game" },
    { k: ["деңгей", "уровн", "level", "табурет", "stool", "bookshelf", "кітап сөре", "книжн", "шкаф", "кухн", "kitchen"],
      kk: "Ойында 5 деңгей бар: табурет, үстел, кітап сөресі, шкаф, ас үй жиһазы. Деңгейлер ретімен ашылады.",
      ru: "В игре 5 уровней: табурет, стол, книжная полка, шкаф, кухонный модуль. Уровни открываются по порядку.",
      en: "There are five levels: stool, table, bookshelf, cabinet, kitchen unit. They unlock in order.", go: "#game" },
    { k: ["тіркел", "тиркел", "регистр", "register", "sign up", "signup", "аккаунт", "кабинет", "профиль", "профайл", "кіру", "войти", "вход", "login", "log in", "пароль", "құпиясөз", "купиясоз"],
      kk: "Тіркелу үшін «Тіркелу» бетін ашып, аты-жөніңді, email мен құпиясөзді енгіз. Кейін «Кіру» арқылы кіресің. Профиль мен нәтиже «Жеке кабинетте» көрінеді. Ескерту: бұл демо, деректер тек осы браузерде сақталады.",
      ru: "Откройте страницу «Регистрация», введите имя, email и пароль, затем входите через «Вход». Профиль и прогресс — в личном кабинете. Это демо: данные хранятся только в вашем браузере.",
      en: "Open the Register page, enter your name, email and password, then log in. Your profile and progress are in the Personal account. This is a demo: data stays in your browser only.", go: "#register" },
    { k: ["дерек", "данны", "privacy", "құпиялылық", "конфиденц", "localstorage", "сақталад", "хранятс", "сервер", "personal data", "жеке дерек"],
      kk: "Барлық дерек (профиль, нәтиже, жазбалар) тек сенің браузеріңде (LocalStorage) сақталады. Серверге жіберілмейді, сондықтан басқа құрылғыда көрінбейді.",
      ru: "Все данные (профиль, прогресс, записи) хранятся только в вашем браузере (LocalStorage). На сервер ничего не отправляется, поэтому на другом устройстве их не будет.",
      en: "All data (profile, progress, posts) is stored only in your browser's LocalStorage. Nothing is sent to a server, so it won't appear on another device.", go: "#privacy" },
    { k: ["байланыс", "связаться", "связь", "contact", "почта", "пошта", "email", "телефон", "phone", "адрес", "мекенжай", "жазу керек"],
      kk: "«Байланыс» бетінде сұрақ жіберуге болады. Ескерту: форма демо режимде, хабарлама ешқайда жіберілмейді, тек браузерде сақталады.",
      ru: "На странице «Контакты» можно отправить вопрос. Форма работает в демо-режиме: сообщение никуда не отправляется, а сохраняется в браузере.",
      en: "Use the Contact page. Note the form is a demo: messages are only saved in your browser, not sent.", go: "#contact" },
    { k: ["жариял", "опубликов", "publish", "портфолио", "portfolio", "жоба қос", "добавить проект", "share my", "өз жұмысым"],
      kk: "Жиһазыңды жариялау үшін алдымен тіркеліп кір, содан кейін «Жеке кабинет» немесе «Жобалар галереясы» арқылы өз жобаңды қос.",
      ru: "Чтобы опубликовать мебель, войдите в аккаунт и добавьте проект через личный кабинет или галерею проектов.",
      en: "Log in, then add your project from your Personal account or the Project Gallery.", go: "#gallery" },
    { k: ["галерея", "gallery", "шеберлер", "мастера", "сообществ", "community", "жазыл", "подписа", "follow"],
      kk: "«Жобалар галереясында» мүшелер жасаған жиһаздарды көруге болады, ал «Шеберлер» бөлімінде профильдерді оқып, жазыла аласың.",
      ru: "В «Галерее проектов» мебель участников, а в «Мастерах» можно читать профили и подписываться.",
      en: "The Project Gallery shows furniture built by members; in Community you can read profiles and follow makers.", go: "#gallery" },
    { k: ["сұрақ қой", "сұрақ-жауап", "задать вопрос", "вопрос-ответ", "q&a", "ask a question", "q and a"],
      kk: "«Сұрақ-жауап» бөлімінде 10 тақырып бар. Тақырыпты таңдап, бұрынғы сұрақтарды оқуға немесе жаңа сұрақ қоюға болады.",
      ru: "В разделе «Вопрос-ответ» 10 тем. Выберите тему, читайте прежние вопросы или задайте свой.",
      en: "The Q&A section has 10 topics. Pick one, read earlier questions or ask your own.", go: "#qa" },
    { k: ["ағаш түр", "порода", "wood type", "қарағай", "сосна", "pine", "емен", "дуб", "oak", "қайың", "береза", "birch", "жаңғақ", "орех", "walnut", "ағаш таңда", "қандай ағаш", "ағаш жақсы", "қай ағаш", "кандай агаш", "какое дерево", "какая древесина", "дерево лучше", "which wood", "массив", "ағаш қасиет"],
      kk: "Жұмсақ ағаштар (қарағай, шырша) жеңіл өңделеді және арзан, бастаушыларға ыңғайлы. Қатты ағаштар (емен, қайың, жаңғақ) берік және әдемі, бірақ қиынырақ кесіледі. Табурет пен үстелге емен/қайың, оқу жобасына қарағай жақсы.",
      ru: "Мягкие породы (сосна, ель) легко обрабатываются и дешевле, хороши для новичков. Твёрдые (дуб, берёза, орех) прочнее и красивее, но сложнее в работе. Для стола и табурета — дуб/берёза, для учебного проекта — сосна.",
      en: "Softwoods (pine, spruce) are cheap and easy to work, ideal for beginners. Hardwoods (oak, birch, walnut) are stronger and prettier but harder to cut. Pine for practice, oak or birch for stools and tables." },
    { k: ["лдсп", "мдф", "mdf", "фанер", "plywood", "шпон", "veneer", "плита", "плит", "chipboard", "ldsp", "dsp", "двп"],
      kk: "ЛДСП — арзан, шкаф пен ас үйге кең қолданылады, бірақ ылғалдан қорқады. МДФ — тегіс, фрезерлеуге және бояуға жақсы. Фанера — жеңіл әрі берік, қабаттары бір-біріне желімделген. Массив ағаш — ең берік, бірақ қымбат.",
      ru: "ЛДСП дешёвая, подходит для шкафов и кухонь, но боится влаги. МДФ ровная, хороша для фрезеровки и покраски. Фанера лёгкая и прочная. Массив самый прочный, но дорогой.",
      en: "Chipboard is cheap and common for cabinets but fears moisture. MDF is smooth and good for routing and painting. Plywood is light and strong. Solid wood is the strongest but costs more." },
    { k: ["құрал", "инструмент", "tool", "рубанок", "plane", "стамеск", "chisel", "шуруповерт", "drill", "бұрғы", "дрель", "лобзик", "jigsaw", "фрезер", "router"],
      kk: "Бастауға керегі: рулетка, қарындаш, ара (қол арасы немесе лобзик), шағын рубанок, стамеска, бұрғы/шуруповерт, тегістеу қағазы, қысқыш. Қысқыш көп қателіктің алдын алады.",
      ru: "Для старта: рулетка, карандаш, пила (ножовка или лобзик), небольшой рубанок, стамеска, дрель/шуруповёрт, шкурка, струбцины. Струбцины спасают от многих ошибок.",
      en: "To start: tape measure, pencil, saw (hand saw or jigsaw), small plane, chisel, drill/driver, sandpaper and clamps. Clamps prevent many mistakes.", go: "#qa" },
    { k: ["өлшеу", "өлшем", "замер", "измер", "measure", "рулетка", "белгіле", "разметк", "размет", "mark", "угольник", "square"],
      kk: "Екі рет өлше, бір рет кес. Өлшемді қарындашпен белгіле, бұрыштарды бұрыштамамен (угольник) тексер. Кесу сызығы белгіден сәл сыртында жүруі керек: ара ағаштың біраз қалыңдығын алып кетеді.",
      ru: "Дважды отмерьте, один раз отрежьте. Размечайте карандашом, углы проверяйте угольником. Пропил должен идти по внешней стороне линии: пила съедает часть материала.",
      en: "Measure twice, cut once. Mark with a pencil and check angles with a square. Cut just outside the line because the saw blade removes material." },
    { k: ["кесу", "кесіп", "распил", "пилить", "отрез", "cutting", " cut ", "кескіш"],
      kk: "Тақтаны қысқышпен бекіт. Арамен баяу, бірқалыпты жүр, күш салма. Кесу аяқталар кезде кесілетін бөлікті ұстап тұр, әйтпесе жиегі сынып кетеді. Таза кесік үшін ұсақ тісті ара қолдан.",
      ru: "Закрепите доску струбциной, пилите ровно и без нажима. В конце реза поддерживайте отрезаемый край, чтобы не отколоть. Для чистого реза используйте мелкозубую пилу.",
      en: "Clamp the board, saw steadily without forcing it, and support the offcut at the end of the cut so it doesn't splinter. A fine-tooth saw gives a cleaner edge." },
    { k: ["тегістеу", "тегістей", "шлифов", "шлифу", "sand", "наждак", "зерн", "grit", "шкурка", "қағаз"],
      kk: "Тегістеуді ірі қағаздан бастап (80–120), кейін ұсағына көш (180–240). Әрқашан ағаш талшығының бойымен тегістеу керек. Лак жаққанға дейін шаңды сүртіп таста.",
      ru: "Начинайте с крупной шкурки (80–120), затем переходите к мелкой (180–240). Шлифуйте вдоль волокон. Перед лаком сотрите пыль.",
      en: "Start with coarse paper (80–120), move to fine (180–240), and always sand along the grain. Wipe off dust before finishing.", go: "#qa" },
    { k: ["құрастыр", "сборк", "собра", "assembl", "жалғау", "соединен", "joint", "шип", "tenon", "mortise", "дюбел", "dowel", "шуруп", "бұранда", "саморез", "screw", "желім", "клей", "glue"],
      kk: "Құрастыру алдында бөлшектерді құрғақ қойып тексер. Желім мен шипті қолдансаң, қысқышпен қыс. Бұрандаға алдын ала тесік бұрғыла, сонда ағаш жарылмайды. Соңында диагональдарды өлшеп, бұрыштардың тік екенін тексер.",
      ru: "Перед сборкой сделайте сухую подгонку. Клей и шипы затягивайте струбцинами. Под саморезы сверлите направляющие отверстия, чтобы дерево не раскололось. В конце проверьте диагонали на прямоугольность.",
      en: "Dry-fit the parts first. Clamp glued joints, and pre-drill holes for screws to avoid splitting. Finally check the diagonals to confirm the frame is square." },
    { k: ["әрлеу", "әрле", "лак", "мұнай", "май ", "масло", "oil", "varnish", "finish", "бояу", "краска", "морилка", "морил", "stain", "покрыт", "полиуретан"],
      kk: "Әрлеу алдында бетті мұқият тегістеп, шаңнан тазала. Май (масло) ағаштың табиғи көрінісін сақтайды, лак қатты қабық жасайды. Жұқа қабаттармен жағып, әр қабат кепкен соң ұсақ қағазбен жеңіл тегістеп отыр.",
      ru: "Перед отделкой тщательно отшлифуйте и очистите поверхность. Масло сохраняет природный вид дерева, лак даёт твёрдую плёнку. Наносите тонкими слоями и слегка шлифуйте между слоями.",
      en: "Sand and dust the surface first. Oil keeps the natural look; varnish forms a hard film. Apply thin coats and lightly sand between them." },
    { k: ["қауіпсіздік", "безопасн", "safety", "көзілдірік", "очки", "қорғаныс", "защит", "перчатк", "glasses", "шаң", "пыль", "dust", "респиратор", "наушник"],
      kk: "Қауіпсіздік: қорғаныс көзілдірігін киіп, шаңнан маска мен құлаққап қолдан. Станокпен жұмыс істегенде қолғап кимеңіз (қолды тартып әкетуі мүмкін), ұзын шашты байла. Құралды өшіріп барып ауыстыр.",
      ru: "Безопасность: надевайте очки, маску от пыли и наушники. У станков не работайте в перчатках (затянет), убирайте длинные волосы. Меняйте оснастку только при отключённом инструменте.",
      en: "Wear safety glasses, a dust mask and ear protection. Don't wear gloves near rotating machines, tie back long hair, and unplug tools before changing blades.", go: "#qa" },
    { k: ["ылғал", "влаж", "жарыл", "трещин", "crack", "humid", "moisture", "деформ", "warp", "кебу", "усадк", "қурап"],
      kk: "Ағаш ылғалға қарай ісініп, кеуіп, қозғалады. Жұмыс алдында тақтаны бөлмеде бірнеше күн жатқызып қой, талшық бағытын ескер және бекітпелерде сәл саңылау қалдыр. Бұл жарылу мен қисаюдың алдын алады.",
      ru: "Дерево набухает и усыхает от влажности. Дайте доскам несколько дней полежать в помещении, учитывайте направление волокон и оставляйте зазоры в креплениях. Это защищает от трещин и коробления.",
      en: "Wood swells and shrinks with humidity. Let boards acclimate indoors for a few days, mind grain direction and leave movement gaps. That prevents cracks and warping." },
    { k: ["жобалау", "чертеж", "сызба", "дизайн", "design", "этап", "кезең", "қадам", "step", "сегіз", "eight", "процесс", "process"],
      kk: "Әр жоба 8 қадамнан тұрады: жобалау, өлшеу, материал дайындау, кесу, тегістеу, құрастыру, әрлеу, сапаны тексеру. 3D шеберханадағы тапсырмалар осы ретпен құрылған.",
      ru: "Каждый проект проходит 8 шагов: проектирование, замеры, подготовка материала, распил, шлифовка, сборка, отделка, проверка качества. Задания в 3D-мастерской идут в этом порядке.",
      en: "Every project follows eight steps: design, measurement, material preparation, cutting, sanding, assembly, finishing and quality inspection. The workshop tasks follow this order." }
  ];

  var TXT = {
    kk: { title: "WOODCRAFT көмекшісі", ph: "Сұрағыңды жаз…", send: "Жіберу", open: "Чатты ашу", close: "Жабу", go: "Бетке өту →",
      hello: "Сәлем! Мен WOODCRAFT көмекшісімін. Сайт, 3D шеберхана немесе жиһаз жасау туралы сұра.",
      miss: "Бұл сұраққа нақты жауап таба алмадым. Мына тақырыптардың бірін сұрап көр:",
      err: "Байланыс қатесі. Кейінірек қайталап көр.", think: "Жазып жатыр…",
      chips: ["3D шеберхана қалай ашылады?", "Қандай ағаш таңдаймын?", "Тіркелу қалай?", "Лакты қалай жағамын?"] },
    ru: { title: "Помощник WOODCRAFT", ph: "Напишите вопрос…", send: "Отправить", open: "Открыть чат", close: "Закрыть", go: "Перейти →",
      hello: "Привет! Я помощник WOODCRAFT. Спрашивайте про сайт, 3D-мастерскую или изготовление мебели.",
      miss: "Не нашёл точного ответа. Попробуйте спросить об одном из этого:",
      err: "Ошибка связи. Попробуйте позже.", think: "Печатает…",
      chips: ["Как войти в 3D-мастерскую?", "Какое дерево выбрать?", "Как зарегистрироваться?", "Чем покрыть мебель?"] },
    en: { title: "WOODCRAFT helper", ph: "Type your question…", send: "Send", open: "Open chat", close: "Close", go: "Go to page →",
      hello: "Hi! I'm the WOODCRAFT helper. Ask about the site, the 3D workshop or furniture making.",
      miss: "I couldn't find an exact answer. Try asking about one of these:",
      err: "Connection error. Please try again later.", think: "Typing…",
      chips: ["How do I enter the 3D workshop?", "Which wood should I pick?", "How do I register?", "How do I finish furniture?"] }
  };

  /* ---------- көмекші функциялар ---------- */
  function detectLang(s) {
    if (/[әғқңөұүһі]/i.test(s)) return "kk";
    if (/(кандай|калай|кайда|кайсы|болады|болма|жасай|ушин|туралы|маган|саган|керек пе|бар ма|жок)/i.test(s)) return "kk";
    if (/[а-яё]/i.test(s)) return "ru";
    if (/[a-z]/i.test(s)) return "en";
    return "kk";
  }
  function norm(s) { return " " + String(s).toLowerCase().replace(/ё/g, "е").replace(/[^\wа-яәғқңөұүһі]+/gi, " ").replace(/\s+/g, " ") + " "; }
  function normKey(k) { return k.toLowerCase().replace(/ё/g, "е"); }

  function localAnswer(q) {
    var t = norm(q), best = null, bs = 0;
    KB.forEach(function (e) {
      var sc = 0;
      e.k.forEach(function (key) { var kk = normKey(key); if (t.indexOf(kk) !== -1) sc += kk.trim().length; });
      if (sc > bs) { bs = sc; best = e; }
    });
    return bs >= 3 ? best : null;
  }

  var store = { get: function (k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } },
                set: function (k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

  /* ---------- CSS ---------- */
  var css = "\
.wcc-fab{position:fixed;right:calc(20px + env(safe-area-inset-right,0px));bottom:calc(20px + env(safe-area-inset-bottom,0px));width:58px;height:58px;border-radius:50%;border:2px solid var(--walnut,#38291F);background:var(--copper,#B78A5A);color:#20201E;display:grid;place-items:center;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.35);z-index:50;padding:0;transition:transform .2s,background .2s}\
.wcc-fab:hover{transform:scale(1.07);background:var(--beige,#E9DFD0)}\
.wcc-fab svg{width:26px;height:26px}\
.wcc-fab.hide{display:none}\
.wcc-panel{position:fixed;right:calc(20px + env(safe-area-inset-right,0px));bottom:calc(90px + env(safe-area-inset-bottom,0px));width:370px;max-width:calc(100vw - 24px);height:520px;max-height:calc(100vh - 130px);background:var(--bg,#F7F4EE);color:var(--fg,#20201E);border:1px solid var(--line,#d8ccb9);border-radius:10px;box-shadow:0 18px 50px rgba(0,0,0,.4);display:none;flex-direction:column;overflow:hidden;z-index:50;font:400 15px/1.5 var(--sans,system-ui,sans-serif)}\
.wcc-panel.open{display:flex}\
.wcc-head{display:flex;align-items:center;gap:10px;padding:12px 14px;background:var(--char,#20201E);color:#F7F4EE;border-bottom:2px solid var(--copper,#B78A5A)}\
.wcc-head b{font:700 16px var(--serif,Georgia,serif);flex:1}\
.wcc-x{background:none;border:0;color:inherit;font-size:24px;line-height:1;cursor:pointer;padding:2px 6px}\
.wcc-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}\
.wcc-m{max-width:86%;padding:9px 12px;border-radius:12px;white-space:pre-wrap;word-wrap:break-word}\
.wcc-m.bot{align-self:flex-start;background:var(--panel,#E9DFD0);border-bottom-left-radius:3px}\
.wcc-m.me{align-self:flex-end;background:var(--copper,#B78A5A);color:#20201E;border-bottom-right-radius:3px}\
.wcc-m a{display:inline-block;margin-top:6px;font-weight:700;color:inherit;text-decoration:underline}\
.wcc-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}\
.wcc-chip{border:1.5px solid var(--copper,#B78A5A);background:none;color:inherit;border-radius:16px;padding:5px 11px;font:500 13px var(--sans,system-ui,sans-serif);cursor:pointer}\
.wcc-chip:hover{background:var(--copper,#B78A5A);color:#20201E}\
.wcc-row{display:flex;gap:8px;padding:10px;border-top:1px solid var(--line,#d8ccb9);background:var(--bg,#F7F4EE)}\
.wcc-in{flex:1;min-width:0;padding:10px 12px;border:1px solid var(--line,#d8ccb9);border-radius:6px;background:var(--panel,#E9DFD0);color:inherit;font:400 16px var(--sans,system-ui,sans-serif)}\
.wcc-send{border:0;border-radius:6px;background:var(--copper,#B78A5A);color:#20201E;font:700 14px var(--sans,system-ui,sans-serif);padding:0 14px;cursor:pointer}\
.wcc-send:disabled{opacity:.5;cursor:default}\
@media(max-width:520px){.wcc-panel{right:8px;left:8px;width:auto;max-width:none;bottom:calc(84px + env(safe-area-inset-bottom,0px));height:calc(100vh - 130px)}}";

  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- UI ---------- */
  var lang = "kk", hist = store.get("wc_chat") || [], busy = false;
  var fab = document.createElement("button");
  fab.className = "wcc-fab"; fab.type = "button";
  fab.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.5-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/></svg>';
  var panel = document.createElement("div");
  panel.className = "wcc-panel"; panel.setAttribute("role", "dialog");
  panel.innerHTML = '<div class="wcc-head"><b></b><button class="wcc-x" type="button">&times;</button></div><div class="wcc-log" aria-live="polite"></div><div class="wcc-row"><input class="wcc-in" type="text" autocomplete="off" maxlength="500"><button class="wcc-send" type="button"></button></div>';
  document.body.appendChild(fab); document.body.appendChild(panel);

  var $ = function (s) { return panel.querySelector(s); };
  var log = $(".wcc-log"), inp = $(".wcc-in"), snd = $(".wcc-send");

  function setLang(l) {
    lang = l; var T = TXT[l];
    $(".wcc-head b").textContent = T.title; $(".wcc-x").setAttribute("aria-label", T.close);
    inp.placeholder = T.ph; inp.setAttribute("aria-label", T.ph);
    snd.textContent = T.send; fab.setAttribute("aria-label", T.open); fab.title = T.open;
  }
  function add(role, text, go) {
    var d = document.createElement("div"); d.className = "wcc-m " + (role === "me" ? "me" : "bot");
    d.textContent = text;
    if (go) { var a = document.createElement("a"); a.href = go; a.textContent = TXT[lang].go; d.appendChild(document.createElement("br")); d.appendChild(a); }
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }
  function chips(list) {
    var w = document.createElement("div"); w.className = "wcc-chips";
    list.forEach(function (c) { var b = document.createElement("button"); b.type = "button"; b.className = "wcc-chip"; b.textContent = c; b.onclick = function () { w.remove(); ask(c); }; w.appendChild(b); });
    log.appendChild(w); log.scrollTop = log.scrollHeight;
  }
  function save() { store.set("wc_chat", hist.slice(-30)); }
  function render() {
    log.innerHTML = "";
    if (!hist.length) { add("bot", TXT[lang].hello); chips(TXT[lang].chips); }
    else hist.forEach(function (m) { add(m.r, m.t, m.g); });
  }

  function remote(q) {
    var msgs = hist.slice(-9).map(function (m) { return { role: m.r === "me" ? "user" : "assistant", content: m.t }; });
    msgs.push({ role: "user", content: q });
    var ctl = new AbortController(), to = setTimeout(function () { ctl.abort(); }, 25000);
    return fetch(AI_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: msgs }), signal: ctl.signal })
      .then(function (r) { clearTimeout(to); if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (j) { if (!j || !j.reply) throw new Error("empty"); return j.reply; });
  }

  function ask(q) {
    q = (q || "").trim(); if (!q || busy) return;
    lang = detectLang(q); setLang(lang);
    add("me", q); hist.push({ r: "me", t: q }); inp.value = "";
    var done = function (text, go) { hist.push({ r: "bot", t: text, g: go || undefined }); save(); add("bot", text, go); busy = false; snd.disabled = false; };
    var local = function () {
      var e = localAnswer(q);
      if (e) return done(e[lang], e.go);
      done(TXT[lang].miss); chips(TXT[lang].chips);
    };
    busy = true; snd.disabled = true;
    if (AI_ENDPOINT) {
      var wait = add("bot", TXT[lang].think);
      remote(q).then(function (t) { wait.remove(); done(t); })
        .catch(function () { wait.remove(); var e = localAnswer(q); if (e) done(e[lang], e.go); else done(TXT[lang].err); });
    } else {
      setTimeout(local, 250);
    }
  }

  function toggle(open) {
    var o = open === undefined ? !panel.classList.contains("open") : open;
    panel.classList.toggle("open", o); fab.setAttribute("aria-expanded", o);
    if (o) { if (!log.children.length) render(); setTimeout(function () { inp.focus(); log.scrollTop = log.scrollHeight; }, 50); }
  }
  fab.onclick = function () { toggle(); };
  $(".wcc-x").onclick = function () { toggle(false); };
  snd.onclick = function () { ask(inp.value); };
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); ask(inp.value); } e.stopPropagation(); });
  inp.addEventListener("keyup", function (e) { e.stopPropagation(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("open") && document.activeElement === inp) toggle(false); });

  // 3D ойын бетінде (#game) дөңгелек батырма мен чатты жасырамыз, ойын басқаруына кедергі болмасын
  function vis() { var g = location.hash === "#game"; fab.classList.toggle("hide", g); if (g) toggle(false); }
  addEventListener("hashchange", vis); vis();
  setLang("kk");
})();
