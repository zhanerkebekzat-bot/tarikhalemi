// Тарих әлемі — интерактивті функциялар
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(opened));
    });
  }

  // Оқиғалар кестесі: іздеу, кезең бойынша сүзгілеу және жыл бойынша сұрыптау.
  const events = [
    {year:"1465–1466 жж. (шамамен)", sort:1465, title:"Қазақ хандығының құрылуы", meaning:"Қазақ мемлекеттілігінің қалыптасуындағы маңызды кезең.", period:"medieval", label:"Орта ғасыр"},
    {year:"XV ғ. соңы", sort:1490, title:"Қазақ хандығының нығаюы", meaning:"Қазақ тайпаларының саяси бірігу үдерісі жалғасты.", period:"medieval", label:"Орта ғасыр"},
    {year:"XVI ғ.", sort:1550, title:"Қасым хан дәуірі", meaning:"Хандықтың аумағы мен халықаралық беделі өсті.", period:"medieval", label:"Орта ғасыр"},
    {year:"XVII ғ.", sort:1650, title:"Жәңгір хан және Орбұлақ шайқасы", meaning:"Қазақ жерін қорғау тарихындағы белгілі оқиғалардың бірі.", period:"medieval", label:"Орта ғасыр"},
    {year:"1723 ж.", sort:1723, title:"«Ақтабан шұбырынды» кезеңі", meaning:"Жоңғар шапқыншылығы салдарынан болған ауыр тарихи кезең.", period:"modern", label:"Жаңа заман"},
    {year:"1837–1847 жж.", sort:1837, title:"Кенесары Қасымұлы бастаған көтеріліс", meaning:"Қазақ халқының отаршылдыққа қарсы ұлт-азаттық қозғалысы.", period:"modern", label:"Жаңа заман"},
    {year:"1917 ж.", sort:1917, title:"Алаш қозғалысының саяси белсенділігі", meaning:"Ұлттық автономия мен жаңғыру идеялары көтерілді.", period:"modern", label:"Жаңа заман"},
    {year:"1991 ж. 16 желтоқсан", sort:1991, title:"Қазақстан тәуелсіздігінің жариялануы", meaning:"Қазақстан тәуелсіз, егемен мемлекет ретінде қалыптасты.", period:"independence", label:"Тәуелсіздік"}
  ];
  const tbody = document.getElementById("eventsBody");
  if (tbody) {
    const search = document.getElementById("eventSearch");
    const filter = document.getElementById("periodFilter");
    const sortButton = document.getElementById("sortEvents");
    const count = document.getElementById("eventCount");
    let ascending = true;
    function renderEvents() {
      const term = search.value.trim().toLocaleLowerCase("kk");
      let visible = events.filter(e => (filter.value === "all" || e.period === filter.value) &&
        (e.title.toLocaleLowerCase("kk").includes(term) || e.year.toLocaleLowerCase("kk").includes(term) || e.meaning.toLocaleLowerCase("kk").includes(term)));
      visible.sort((a,b) => ascending ? a.sort-b.sort : b.sort-a.sort);
      tbody.innerHTML = visible.length ? visible.map(e => `<tr><td>${e.year}</td><td><strong>${e.title}</strong></td><td>${e.meaning}</td><td>${e.label}</td></tr>`).join("") : `<tr><td colspan="4">Сұраныс бойынша оқиға табылмады.</td></tr>`;
      count.textContent = `${visible.length} оқиға`;
    }
    search.addEventListener("input", renderEvents);
    filter.addEventListener("change", renderEvents);
    sortButton.addEventListener("click", () => { ascending = !ascending; sortButton.textContent = ascending ? "Жылды сұрыптау ↑" : "Жылды сұрыптау ↓"; renderEvents(); });
    renderEvents();
  }

  // Картадағы тарихи орындарды таңдау.
  const places = {
    turkistan:{title:"Түркістан",description:"Түркістан — Қазақстанның оңтүстігіндегі көне тарихи және рухани орталық. Қожа Ахмет Ясауи кесенесі қаланың маңызды сәулет ескерткіші болып саналады.",period:"Орта ғасырлардан бүгінге дейін"},
    otyrar:{title:"Отырар",description:"Отырар — ортағасырлық ірі қала және сауда, қолөнер мен ғылым орталығы. Қала Ұлы Жібек жолы бойындағы маңызды мекендердің бірі болды.",period:"Орта ғасырлар"},
    saraishyk:{title:"Сарайшық",description:"Сарайшық — Жайық өзені бойында орналасқан ортағасырлық қала. Ол Алтын Орда және Ноғай Ордасы тарихымен байланысты.",period:"XIII–XVI ғасырлар"},
    tamgaly:{title:"Таңбалы",description:"Таңбалы — жартас суреттері мен археологиялық мұраларымен танымал тарихи-мәдени кешен. Петроглифтер ежелгі адамдардың дүниетанымы туралы мәлімет береді.",period:"Қола дәуірі және кейінгі кезеңдер"}
  };
  document.querySelectorAll(".map-pin").forEach(pin => pin.addEventListener("click", () => {
    const place = places[pin.dataset.place];
    document.getElementById("placeTitle").textContent = place.title;
    document.getElementById("placeDescription").textContent = place.description;
    document.getElementById("placePeriod").textContent = place.period;
  }));

  // Деректер жиынына негізделген тарихи дата агенті (AI API емес, оқу прототипі).
  const facts = {
    "1465":"Қазақ хандығының құрылуы XV ғасырдың ортасына жатады. Керей мен Жәнібек сұлтандардың көшуі мен дербес хандық құруы қазақ мемлекеттілігінің қалыптасуындағы маңызды кезең болды.",
    "1723":"1723 жыл «Ақтабан шұбырынды, Алқакөл сұлама» аталған ауыр кезеңнің басталуымен байланысты. Жоңғар шапқыншылығы халықтың тұрмысы мен демографиясына ауыр әсер етті.",
    "1837":"1837 жылы Кенесары Қасымұлы бастаған ұлт-азаттық қозғалыс өрістей бастады. Қозғалыс 1847 жылға дейін жалғасты.",
    "1917":"1917 жылы Алаш қозғалысының саяси қызметі күшейді. Алаш қайраткерлері ұлттық автономия, білім және қоғамдық жаңғыру мәселелерін көтерді.",
    "1991":"1991 жылғы 16 желтоқсанда Қазақстан Республикасының мемлекеттік тәуелсіздігі жарияланды. Бұл күн ел тарихындағы жаңа кезеңнің басталуын білдіреді."
  };
  const yearInput = document.getElementById("yearInput");
  const findYear = document.getElementById("findYear");
  if (findYear) findYear.addEventListener("click", () => {
    const year = yearInput.value.trim();
    const result = document.getElementById("agentResult");
    result.textContent = facts[year] || "Бұл дата әзірге шағын деректер қорына енгізілмеген. 1465, 1723, 1837, 1917 немесе 1991 жылдарын тексеріп көр.";
  });

  // Тақырыптық жауаптары бар демонстрациялық чат-бот.
  const chatInput = document.getElementById("chatInput");
  const sendChat = document.getElementById("sendChat");
  const messages = document.getElementById("chatMessages");
  function botReply(question) {
    const q = question.toLocaleLowerCase("kk");
    if (q.includes("хандық") || q.includes("1465") || q.includes("керей") || q.includes("жәнібек")) return "Қазақ хандығы XV ғасырдың ортасында құрылды. Оның негізін қалаған тұлғалар — Керей мен Жәнібек хандар. Құрылу мерзімі жөнінде әдебиетте 1465–1466 жылдар жиі көрсетіледі.";
    if (q.includes("тәуелсіз") || q.includes("1991")) return "Қазақстанның мемлекеттік тәуелсіздігі 1991 жылғы 16 желтоқсанда жарияланды. Бұл күн Қазақстан Республикасының тәуелсіз мемлекет ретінде дамуының басталуын білдіреді.";
    if (q.includes("абай")) return "Абай Құнанбайұлы (1845–1904) — қазақтың ұлы ақыны, ойшылы және ағартушысы. Оның мұрасы білімге, еңбекке және адамгершілікке үндейді.";
    if (q.includes("алаш") || q.includes("әлихан")) return "Алаш қозғалысы XX ғасыр басында ұлттық автономия, өзін-өзі басқару және ағарту идеяларын көтерді. Әлихан Бөкейхан қозғалыстың жетекшілерінің бірі болды.";
    if (q.includes("отырар")) return "Отырар — ортағасырлық ірі мәдениет пен сауда орталығы. Ол Ұлы Жібек жолы бойындағы қалалардың бірі ретінде белгілі.";
    return "Бұл сұрақ бойынша менің демо деректер қорымда нақты жауап жоқ. «Қазақ хандығы», «Абай», «Алаш», «Тәуелсіздік» немесе «Отырар» туралы сұрап көр.";
  }
  function sendMessage() {
    const question = chatInput.value.trim();
    if (!question) return;
    const user = document.createElement("div"); user.className = "user-message"; user.textContent = question; messages.appendChild(user);
    const answer = document.createElement("div"); answer.className = "bot-message"; answer.textContent = botReply(question); messages.appendChild(answer);
    chatInput.value = ""; messages.scrollTop = messages.scrollHeight;
  }
  if (sendChat) sendChat.addEventListener("click", sendMessage);
  if (chatInput) chatInput.addEventListener("keydown", e => { if (e.key === "Enter") sendMessage(); });
});
