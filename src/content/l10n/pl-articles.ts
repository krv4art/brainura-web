// Artykuły po polsku (02.12.2026): „Szybkie czytanie”, „Jak poprawić pamięć”, „Średnia szybkość czytania”.
// Rdzenie — docs/growth/seo/pages/learn/<key>.pl.md. Zasada: odpowiedź w pierwszych dwóch zdaniach leadu i w bloku
// „W skrócie”, potem kolejne poziomy szczegółów. Fakty i źródła jak EN/FR.
// 🔒 Norma czytania: polski ma własną normę IReST — 166 słów/min na głos, 18–35 lat.

import type { Article } from "../articles";

const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const RAYNER_1998 = {
  text: "Rayner, K. (1998). Eye movements in reading and information processing: 20 years of research. Psychological Bulletin, 124(3), 372–422.",
  url: "https://doi.org/10.1037/0033-2909.124.3.372",
};
const BRYSBAERT_2019 = {
  text: "Brysbaert, M. (2019). How many words do we read per minute? A review and meta-analysis of reading rate. Journal of Memory and Language, 109, 104047.",
  url: "https://doi.org/10.1016/j.jml.2019.104047",
};
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};
const DELGADO_2018 = {
  text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
  url: "https://doi.org/10.1016/j.edurev.2018.09.003",
};

export const PL_ARTICLES: Article[] = [
  // ───────────────────────────── Szybkie czytanie ─────────────────────────────
  {
    key: "speed-reading",
    slug: "szybkie-czytanie",
    name: "Szybkie czytanie",
    blurb: "Czy szybkie czytanie działa? Co mówią badania i jak naprawdę czytać szybciej.",
    title: "Szybkie czytanie: techniki, ćwiczenia i co działa",
    description:
      "Szybkie czytanie: co mówią badania o technikach i jak czytać szybciej bez utraty rozumienia. Z tabelą technik i ćwiczeniami.",
    h1: "Szybkie czytanie: co naprawdę działa",
    cluster: "techniki · jak szybko czytać · ćwiczenia · nauka",
    lead:
      "Szybkie czytanie daje niewiele: z praktyką czytasz trochę szybciej, ale kilka razy szybciej — tylko kosztem rozumienia. Poniżej krótko, dlaczego tak jest, które techniki badacze sprawdzili i co naprawdę pomaga czytać szybciej.",
    takeaways: [
      "Oczy nie suną po wierszu, tylko **skaczą i się zatrzymują**; czytamy w czasie przystanków, z których każdy trwa około ćwierci sekundy.",
      "Ostro widzisz tylko małe okno: około **14–15 liter** na prawo od punktu fiksacji. Żadne ćwiczenie nie poszerza go wyraźnie.",
      "Przy szybkości dużo wyższej od normalnej **rozumienie spada** — to główny wniosek dużego przeglądu z 2016 roku.",
      "Naprawdę pomaga to, co mało efektowne: więcej czytać, poszerzać słownictwo i wiedzę, świadomie przeglądać, usuwać rozpraszacze.",
    ],
    sections: [
      {
        id: "jak-czytamy",
        h2: "Jak naprawdę działa czytanie",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "trwa zwykły przystanek wzroku: wtedy czytasz" },
              { value: "7–9", label: "liter ma typowy skok oczu w angielskim" },
              { value: "14–15", label: "liter na prawo oko rozpoznaje ostro" },
            ],
          },
          {
            t: "p",
            text: "Oczy przesuwają się po wierszu szybkimi skokami, **sakadami**, i zatrzymują się w **fiksacjach**. W czasie skoku prawie nic nie widzimy; czytamy podczas przystanków. Wprawny czytelnik robi kilka fiksacji na sekundę.",
          },
          {
            t: "figure",
            id: "sakady-i-fiksacje",
            alt: "Schemat ruchów oczu wzdłuż wiersza: fiksacje jako punkty, sakady jako strzałki, jedna regresja do tyłu",
            caption: "Fiksacje (punkty) i sakady (strzałki) w wierszu tekstu. Od czasu do czasu wzrok wraca: to regresja.",
            brief: "Схема 16:9: строка польского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-польски: fiksacja, sakada, regresja.",
          },
          {
            t: "p",
            text: "Przy każdej fiksacji ostra jest tylko mała strefa: około 14–15 liter na prawo od punktu i kilka na lewo. Dalej słowa są zbyt rozmyte, żeby je rozpoznać. To ograniczenie oka jest głównym powodem, dla którego wielkie obietnice kursów odbijają się od ściany.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Około 10–15% ruchów oczu w czasie czytania idzie **do tyłu**. Te regresje pojawiają się zwykle wtedy, gdy coś nie zostało zrozumiane. Są częścią pracy rozumienia, a nie złym nawykiem do wyplenienia.",
          },
        ],
      },
      {
        id: "techniki",
        h2: "Techniki szybkiego czytania i co mówią badania",
        blocks: [
          {
            t: "p",
            text: "W 2016 roku grupa czołowych badaczy czytania dokładnie sprawdziła obietnice takich kursów i metod. Tak wypadły najpopularniejsze techniki.",
          },
          {
            t: "table",
            head: ["Technika", "Co obiecuje", "Co pokazują badania"],
            rows: [
              ["**Czytanie z palcem albo wskaźnikiem**", "Oczy idą płynnie", "Pomaga trzymać tempo i uwagę. Brak dowodów, że tak czyta się kilka razy szybciej z pełnym rozumieniem."],
              ["**Czytanie całego wiersza naraz**", "Wykorzystać widzenie peryferyjne i objąć więcej", "Ostre okno to około 15 liter. Słów poza nim nie rozpoznajemy: „widzieć” nie znaczy czytać."],
              ["**Wyłączenie wewnętrznego głosu**", "Subwokalizacja spowalnia", "Wewnętrzny głos wydaje się pomagać w rozumieniu, zwłaszcza trudnych tekstów."],
              ["**Aplikacje „słowo po słowie”** (RSVP)", "Bez zbędnych ruchów oczu", "Zabierają możliwość powrotu, a rozumienie trudnych tekstów spada."],
              ["**Czytanie przeglądowe**", "Czytać tylko to, co ważne", "Uprawniona strategia, o ile wiesz, że oddajesz szczegóły za szybkość."],
            ],
          },
          {
            t: "compare",
            good: { title: "Wytrzymuje sprawdzenie", items: ["Przeglądanie, gdy liczy się tylko sedno", "Wskaźnik, żeby trzymać uwagę na stronie", "Rzut oka na nagłówki przed czytaniem"] },
            bad: { title: "Nie wytrzymuje sprawdzenia", items: ["Trzy razy szybciej przy tym samym rozumieniu", "Ćwiczenie „widzenia” całej strony naraz", "Wyłączanie wewnętrznego głosu"] },
          },
        ],
      },
      {
        id: "jak-szybko-czytac",
        h2: "Jak szybko czytać: co naprawdę pomaga",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Czytaj więcej i różnie", text: "Wprawni czytelnicy są szybcy głównie dlatego, że rozpoznają słowa od razu. A to dlatego, że widzieli je już wiele razy." },
              { title: "Poszerzaj słownictwo", text: "Każde nieznane słowo to mały przystanek. Mniej przystanków — szybsze czytanie." },
              { title: "Buduj wiedzę o temacie", text: "Znane tematy czyta się szybciej i lepiej rozumie: jest mniej nowego do przetworzenia." },
              { title: "Rzuć okiem przed czytaniem", text: "Spójrz na nagłówki, pierwszy akapit i zakończenie. Gdy wiesz, dokąd zmierza tekst, czytasz łatwiej." },
              { title: "Przeglądaj świadomie", text: "Przy wielu codziennych tekstach przeglądanie to dokładnie to, czego trzeba. Ważne, żeby uczciwie wiedzieć, że się przegląda." },
              { title: "Usuń rozpraszacze", text: "Ponowne czytanie, bo uwaga uciekła, kosztuje więcej, niż oszczędza jakakolwiek technika dla oczu." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Porównuj „przed” i „po”, patrząc na szybkość **i** rozumienie: weź tekst o podobnej trudności, zmierz czas, policz słowa na minutę i streść przeczytane. Powtórz po miesiącu regularnego czytania.",
          },
        ],
      },
      {
        id: "cwiczenia",
        h2: "Ćwiczenia szybkiego czytania: tablice Schultego i inne treningi",
        blocks: [
          {
            t: "p",
            text: "Tablice Schultego i podobne treningi online są częścią wielu takich kursów. To przyjemna i mierzalna rozgrzewka uwagi, a na tablicy naprawdę robisz się szybszy. Dane nie pokazują jednak, że zyskuje na tym czytanie z pełnym rozumieniem. Ćwicz więc dla przyjemności samego ćwiczenia.",
          },
          {
            t: "cta",
            href: "/testy-kognitywne/tablica-schultego",
            title: "Tablica Schultego online",
            text: "Znajdź liczby od 1 do 25 po kolei jak najszybciej. Tablice od 3×3 do 7×7.",
            button: "Graj",
          },
        ],
      },
      {
        id: "mity",
        h2: "Czy szybkie czytanie działa? Mity i fakty",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Z dobrymi technikami czyta się 1000 słów na minutę, rozumiejąc wszystko.", fact: "Rozumienie spada, gdy szybkość jest dużo wyższa od normalnej. Przy bardzo wysokich szybkościach chodzi o przeglądanie." },
              { myth: "Wracanie wzrokiem w wierszu to zły nawyk.", fact: "Regresje są normalną częścią czytania: pomagają poprawić nieporozumienia." },
              { myth: "Aplikacje pokazujące jedno słowo naraz to najkrótsza droga do lepszego czytania.", fact: "Zabierają możliwość powrotu, a trudne teksty rozumie się gorzej." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Co to jest szybkie czytanie?", a: "Zestaw technik, które obiecują duży wzrost szybkości czytania: wskaźnik, czytanie całych wierszy, rezygnacja z subwokalizacji, słowa pokazywane po jednym. Kursy obiecują wielokrotność zwykłego tempa." },
      { q: "Czy szybkie czytanie działa?", a: "Czytać trochę szybciej z praktyką — tak. Kilka razy szybciej przy tym samym rozumieniu — nie: badania pokazują, że przy bardzo dużych szybkościach ludzie przeglądają tekst." },
      { q: "Czy nauka szybkiego czytania ma sens?", a: "Ma sens nauka świadomego przeglądania i dobrych nawyków: regularnego czytania, poszerzania słownictwa, usuwania rozpraszaczy. Kursy obiecujące wielokrotne przyspieszenie przy pełnym rozumieniu obiecują więcej, niż dają badania." },
      { q: "Jakie są techniki szybkiego czytania?", a: "Wskaźnik, przeglądanie i czytanie całych wierszy, tłumienie wewnętrznego głosu, prezentacja słowo po słowie (RSVP) i czytanie wstępne. Z nich naprawdę bronią się tylko świadome zarządzanie uwagą i przeglądanie, gdy liczy się samo sedno." },
      { q: "Czy trzeba przestać subwokalizować?", a: "Badania pokazują, że wewnętrzny głos pomaga rozumieć, zwłaszcza trudne teksty. Kto go tłumi, zwykle płaci rozumieniem." },
      { q: "Jaki wynik jest realny?", a: "Wygodne czytanie w górnej części normalnego przedziału, z pełnym rozumieniem. Regularne czytanie i bogate słownictwo z czasem doprowadzają tam większość osób." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/testy-kognitywne/tablica-schultego", title: "Tablica Schultego online", body: "Trening uwagi, który uwielbiają kursy czytania." },
      { href: "/testy-kognitywne/test-szybkosci-czytania", title: "Test szybkości czytania", body: "Ile słów na minutę czytasz, ze sprawdzeniem rozumienia." },
      { href: "/artykuly/jak-poprawic-pamiec", title: "Jak poprawić pamięć", body: "Co działa, a co nie, według badań." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────────── Jak poprawić pamięć ─────────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "jak-poprawic-pamiec",
    name: "Jak poprawić pamięć",
    blurb: "Co potwierdzają badania, czy gry logiczne pomagają i które nawyki działają najlepiej.",
    title: "Jak poprawić pamięć: co działa, a co nie",
    description:
      "Jak poprawić pamięć: co potwierdzają badania (sen, samosprawdzanie, powtórki rozłożone w czasie, ruch) i czy gry na pamięć naprawdę pomagają.",
    h1: "Jak poprawić pamięć: co działa, a co nie",
    cluster: "jak ćwiczyć pamięć · trening pamięci · ćwiczenia na pamięć dla dorosłych",
    lead:
      "Pamięci najbardziej pomagają sen, samosprawdzanie zamiast ponownego czytania, powtórki rozłożone w czasie i regularny ruch. Gry logiczne poprawiają wynik w samej grze, ale na codzienną pamięć działają słabo. Poniżej — jak poprawić pamięć według badań.",
    takeaways: [
      "**Sen** utrwala wspomnienia; niewyspanie niezawodnie pogarsza uwagę i uczenie się.",
      "**Samosprawdzanie** (przypominanie zamiast czytania od nowa) pomaga pamięci bardziej niż ponowne czytanie.",
      "**Powtórki rozłożone w czasie** na kilka dni wygrywają z nauką na raz.",
      "**Ruch aerobowy** wiąże się z lepszą pamięcią u osób starszych.",
      "**Gry logiczne** niezawodnie podnoszą wynik w grze, ale słabo wpływają na codzienną pamięć: trzy duże źródła są zgodne.",
    ],
    sections: [
      {
        id: "co-dziala",
        h2: "Jak poprawić pamięć: co jest udowodnione",
        blocks: [
          {
            t: "table",
            head: ["Nawyk", "Dlaczego pomaga", "Jak zacząć"],
            rows: [
              ["**Sen**", "Utrwalanie wspomnień dzieje się w dużej mierze we śnie; krótki sen pogarsza uwagę i uczenie się", "Kłaść się o stałej porze, zwłaszcza przed dniami nauki"],
              ["**Samosprawdzanie**", "Przypominanie informacji pomaga pamięci bardziej niż ponowne czytanie", "Po lekturze zamknąć książkę i zapisać, co zostało w głowie"],
              ["**Powtórki rozłożone w czasie**", "Powtarzanie przez kilka dni działa lepiej niż nauka w jednej sesji", "Powtórzyć następnego dnia, po kilku dniach i po tygodniu"],
              ["**Ruch**", "Aktywność aerobowa wiąże się u osób starszych z lepszą pamięcią i większym hipokampem", "Szybki marsz prawie każdego dnia tygodnia"],
            ],
          },
          {
            t: "p",
            text: "Kontakty z ludźmi i nauka naprawdę nowych umiejętności, jak język czy instrument, też wiążą się z czasem z lepszym zdrowiem poznawczym.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Co pogarsza pamięć?",
            text: "Najczęściej powody są zwyczajne: niewyspanie, stres, wielozadaniowość, informacje przejrzane zamiast przyswojone. Czego nigdy naprawdę nie zapisano w pamięci, tego nie da się odtworzyć. Jeśli zapominanie wyraźnie różni się od zwykłego, porozmawiaj z lekarzem.",
          },
        ],
      },
      {
        id: "gry",
        h2: "Gry na pamięć: czy naprawdę pomagają?",
        blocks: [
          { t: "p", text: "Badacze odróżniają dwa rodzaje poprawy. Różnica między nimi to cała historia treningu mózgu." },
          {
            t: "compare",
            good: { title: "Bliski transfer: pewny", items: ["Wyższy wynik w ćwiczonej grze", "Lepsze wyniki w bardzo podobnych zadaniach", "Widoczny po dniach albo tygodniach"] },
            bad: { title: "Daleki transfer: mało danych", items: ["Pamiętanie imion i spotkań", "Śledzenie długiej rozmowy", "Inteligencja i codzienne życie w ogóle"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "dorosłych ćwiczyło online przez 6 tygodni (2010)" },
              { value: "2832", label: "osoby starsze obserwowane przez 10 lat (ACTIVE)" },
              { value: "2016", label: "duży przegląd danych o treningu mózgu" },
            ],
          },
          {
            t: "table",
            head: ["Badanie", "Co zrobiono", "Co wyszło"],
            rows: [
              ["**Owen i in., 2010** (Nature)", "11 430 dorosłych ćwiczyło online przez sześć tygodni pamięć, rozumowanie i uwagę", "Postępy w ćwiczonych zadaniach; w testach niećwiczonych prawie żadnej poprawy, nawet w podobnych"],
              ["**ACTIVE**, 10 lat obserwacji (2014)", "2832 osoby po 65. roku życia przeszły trening pamięci, rozumowania albo szybkości przetwarzania", "Zysk w rozumowaniu i szybkości się utrzymał; w grupie pamięci zniknął. Wszystkie grupy zgłaszały mniej trudności na co dzień (samoocena)"],
              ["**Simons i in., 2016** (przegląd)", "Psycholodzy sprawdzili badania cytowane przez firmy od treningu mózgu", "Dużo danych o postępach w ćwiczonych zadaniach, mniej w pokrewnych, prawie żadnych o codziennych umiejętnościach"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "W 2016 roku amerykański urząd ochrony konsumentów (FTC) zawarł ponadto ugodę z firmą od treningu mózgu za obietnice reklamowe uznane za nieudowodnione. Wielkie obietnice dotyczące pamięci, ocen czy spowolnienia starzenia to powód do sceptycyzmu.",
          },
        ],
      },
      {
        id: "jak-cwiczyc",
        h2: "Jak ćwiczyć pamięć: trening pamięci w pięć minut dziennie",
        blocks: [
          { t: "p", text: "Ćwiczenia na pamięć dla dorosłych w pięć minut: połącz gry logiczne z tym, co mają za sobą dane. Prosty plan na każdy dzień." },
          {
            t: "steps",
            items: [
              { title: "Rozgrzewka z grą (2 min)", text: "Wybierz tę, która cię bawi: łamigłówkę, grę w pary albo tablicę Schultego." },
              { title: "Przypomnij sobie coś prawdziwego (2 min)", text: "Zapisz bez notatek trzy rzeczy z wczorajszej nauki. To jest samosprawdzanie." },
              { title: "Zaplanuj powtórkę (1 min)", text: "Zanotuj, co powtórzysz za kilka dni: tak działają odstępy." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Jeśli pamięć cię niepokoi",
            text: "Gry nie zastąpią wizyty u lekarza. Jeśli niepokoją cię zmiany pamięci u siebie albo bliskiej osoby, porozmawiaj z lekarzem: są do tego zwalidowane narzędzia. Ostrożnie też z suplementami i „domowymi sposobami” na pamięć: ich obietnice wyprzedzają dowody.",
          },
        ],
      },
      {
        id: "po-co-grac",
        h2: "To po co grać?",
        blocks: [
          { t: "p", text: "Krótka codzienna gra może być dobrym nawykiem sama w sobie. Wystarczy wybrać ją z właściwych powodów." },
          {
            t: "ul",
            items: [
              "**Pięć minut prawdziwej uwagi.** Bez powiadomień, jedno zadanie.",
              "**Widoczny postęp.** Lepszy wynik w tym, co ćwiczysz, cieszy — i to prawdziwy postęp w tej umiejętności.",
              "**Codzienny pomiar.** Wyniki zmieniają się przy niewyspaniu, stresie i o różnych porach dnia, a to coś o tobie mówi.",
              "**Przyjemność.** Łamigłówka, którą lubisz, jest lepsza niż nieskończony feed.",
            ],
          },
          {
            t: "p",
            text: "Brainura to aplikacja treningowa i rozrywkowa: mówimy, że gry ćwiczą zadania, na których są oparte, i nie obiecujemy rozpoznawania, leczenia ani zapobiegania czemukolwiek.",
          },
        ],
      },
    ],
    faq: [
      { q: "Czy gry logiczne pomagają poprawić pamięć?", a: "Niezawodnie poprawiają wynik w samych grach i w bardzo podobnych zadaniach. Danych o tym, że poprawiają codzienną pamięć, prawie nie ma." },
      { q: "Co najbardziej poprawia pamięć?", a: "Dobry sen, samosprawdzanie zamiast ponownego czytania, powtórki rozłożone w czasie oraz ruch i kontakty z ludźmi są lepiej udokumentowane niż same gry." },
      { q: "Jak ćwiczyć pamięć na co dzień?", a: "Połącz kilka nawyków: regularny sen, codzienne przypominanie sobie bez notatek tego, czego się uczysz, powtórki po kilku dniach i marsz albo inny ruch aerobowy. Efekt narasta przez tygodnie." },
      { q: "Jak ćwiczyć pamięć wzrokową?", a: "Ćwiczenie konkretnego zadania, jak gra w pary albo zapamiętywanie położenia przedmiotów, poprawia właśnie to zadanie. Żeby skorzystało codzienne życie, potrzeba świadomych technik: nazywać słowami to, co widzisz, i wyobrażać sobie scenę." },
      { q: "Ile czasu dziennie poświęcać na gry logiczne?", a: "Wystarczy kilka minut. Krótkie, regularne sesje łatwiej utrzymać, a długie dają więcej zmęczenia niż korzyści." },
    ],
    sources: [
      { text: "Owen, A. M., et al. (2010). Putting brain training to the test. Nature, 465(7299), 775–778.", url: "https://doi.org/10.1038/nature09042" },
      {
        text: "Rebok, G. W., et al. (2014). Ten-year effects of the Advanced Cognitive Training for Independent and Vital Elderly cognitive training trial on cognition and everyday functioning in older adults. Journal of the American Geriatrics Society, 62(1), 16–24.",
        url: "https://doi.org/10.1111/jgs.12607",
      },
      { text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.", url: "https://doi.org/10.1177/1529100616661983" },
      { text: "Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
      {
        text: "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.",
        url: "https://doi.org/10.1037/0033-2909.132.3.354",
      },
      { text: "Diekelmann, S., & Born, J. (2010). The memory function of sleep. Nature Reviews Neuroscience, 11(2), 114–126.", url: "https://doi.org/10.1038/nrn2762" },
      {
        text: "Erickson, K. I., et al. (2011). Exercise training increases size of hippocampus and improves memory. Proceedings of the National Academy of Sciences, 108(7), 3017–3022.",
        url: "https://doi.org/10.1073/pnas.1015950108",
      },
    ],
    related: [
      { href: "/testy-kognitywne/test-pamieci", title: "Test pamięci online", body: "Zakres pamięci krótkotrwałej i roboczej w dwie minuty." },
      { href: "/artykuly/pamiec-robocza", title: "Pamięć robocza", body: "Czym jest pamięć robocza i co ją rozwija." },
      { href: "/gry-logiczne/gra-w-pary", title: "Gra w pary online", body: "Gra na pamięć z kartami, do zagrania od razu." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────────── Średnia szybkość czytania ─────────────────────────────
  {
    key: "average-reading-speed",
    slug: "srednia-szybkosc-czytania",
    name: "Średnia szybkość czytania",
    blurb: "Ile słów na minutę czyta dorosły i od czego to zależy.",
    title: "Średnia szybkość czytania: ile słów na minutę?",
    description:
      "Średnia szybkość czytania dorosłego po polsku: co mówią badania, ile trwa przeczytanie 100 stron i co sądzić o „1000 słowach na minutę”.",
    h1: "Średnia szybkość czytania: ile słów na minutę czyta dorosły",
    cluster: "średnia szybkość czytania · słów na minutę · tempo czytania",
    lead:
      "Średnia szybkość czytania na głos dorosłego po polsku to **166 słów na minutę**: tyle czytały osoby w wieku 18–35 lat w międzynarodowym badaniu IReST. Po cichu większość czyta szybciej. Tutaj znajdziesz, skąd są te liczby, ile trwają codzienne teksty i co sądzić o „1000 słowach na minutę”.",
    takeaways: [
      "Polski ma własną, starannie zmierzoną normę: **166 słów na minutę** na głos, dorośli w wieku 18–35 lat (IReST, 2012).",
      "Po angielsku to 228 na głos — nie dlatego, że Anglicy czytają szybciej, tylko dlatego, że angielskie słowa są średnio **krótsze**.",
      "Po cichu czyta się szybciej. Dla angielskiego duży przegląd podaje **238** słów na minutę po cichu. Między językami tych liczb nie da się przenosić wprost.",
      "Czytanie dużo szybsze od normy to przeglądanie: za szybkość płaci się rozumieniem.",
      "Własną liczbę poznasz w [teście szybkości czytania](/testy-kognitywne/test-szybkosci-czytania), w około dwie minuty.",
    ],
    sections: [
      {
        id: "liczby",
        h2: "Tempo czytania dorosłych: liczby",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "166", label: "słów na minutę, polski na głos" },
              { value: "228", label: "słów na minutę, angielski na głos" },
              { value: "17", label: "języków zmierzonych w ten sam sposób (IReST)" },
              { value: "238", label: "słów na minutę, angielski po cichu (przegląd z 2019)" },
            ],
          },
          {
            t: "p",
            text: "Liczby pochodzą z **badania IReST** (Trauzettel-Klosinski i Dietz, 2012): teksty popularnonaukowe o równej trudności w 17 językach, czytane na głos przez rodzimych użytkowników każdego języka. To najczystsze porównanie norm czytania w różnych językach, a polski jest w nim od początku.",
          },
          {
            t: "bars",
            title: "Czytanie na głos, dorośli 18–35 lat",
            unit: "słów/min",
            items: [
              { label: "Polski", value: 166, highlight: true },
              { label: "Niemiecki", value: 179 },
              { label: "Francuski", value: 195 },
              { label: "Hiszpański", value: 218 },
              { label: "Angielski", value: 228 },
            ],
            note: "Źródło: IReST (2012), Table 2. Różnice między językami wynikają głównie z długości słów, a nie z „szybkości” czytelników.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Dlaczego „na głos”?",
            text: "Czytanie na głos mierzy się prościej i uczciwiej: słychać, że każde słowo zostało naprawdę przeczytane. Czytanie po cichu jest szybsze. Dla angielskiego jest norma **238 słów na minutę** po cichu (przegląd Brysbaerta, 2019, 190 badań); dla polskiego tak szerokiego przeglądu nie ma.",
          },
        ],
      },
      {
        id: "100-stron",
        h2: "Ile trwa przeczytanie 100 stron?",
        blocks: [
          {
            t: "p",
            text: "Słowa na minutę są abstrakcyjne. Oto co znaczą dla codziennych tekstów. Strona zwykłej książki ma około 250–300 słów, ale gęstość mocno zależy od wydania.",
          },
          {
            t: "table",
            caption: "Czas czytania przy dwóch szybkościach",
            head: ["Tekst", "Słowa", "170 słów/min", "250 słów/min"],
            rows: [
              ["Strona książki", "≈ 250", "≈ 1 min 30 s", "≈ 1 min"],
              ["Artykuł w gazecie", "≈ 700", "≈ 4 min", "≈ 3 min"],
              ["Długi reportaż", "≈ 4500", "≈ 26 min", "≈ 18 min"],
              ["**100 stron powieści**", "≈ 25 000", "≈ 2 h 25 min", "≈ 1 h 40 min"],
              ["Krótka powieść", "≈ 50 000", "≈ 4 h 55 min", "≈ 3 h 20 min"],
              ["Gruba powieść", "≈ 120 000", "≈ 11 h 45 min", "≈ 8 h"],
            ],
            note: "Prosty rachunek: słowa ÷ słowa na minutę. W prawdziwym życiu są przerwy, powroty i trudne fragmenty.",
          },
          {
            t: "p",
            text: "Przy średniej szybkości czytasz około **40–60 stron na godzinę** zwykłej książki, więc 100 stron to mniej więcej dwie godziny. Trudny esej może łatwo zmniejszyć to tempo o połowę: to normalne i nie świadczy o wolnym czytaniu.",
          },
        ],
      },
      {
        id: "cel",
        h2: "Szybkość czytania zależy od tego, po co czytasz",
        blocks: [
          { t: "p", text: "Nie ma jednej szybkości czytania. Ta sama osoba czyta bardzo różnie w zależności od zadania. Żaden tryb nie jest zły: to różne narzędzia." },
          {
            t: "table",
            head: ["Rodzaj czytania", "Szybkość", "Co daje"],
            rows: [
              ["**Nauka**: czytać, żeby zapamiętać", "Wolniej niż zwykle", "Szczegóły, powiązania, trwałe wspomnienie"],
              ["**Zwykłe czytanie** ze zrozumieniem", "Twoja zwykła szybkość", "Pełne rozumienie tekstu"],
              ["**Przeglądanie**: nagłówki, pierwsze zdania, słowa kluczowe", "Dużo szybciej", "Ogólny sens, szczegóły giną"],
              ["**Szukanie** danej albo nazwiska", "Najszybciej", "Jedna odpowiedź i niewiele więcej"],
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Zdecyduj najpierw: uczę się, czytam czy przeglądam? Świadomy wybór to najprostszy sposób, żeby tracić mniej czasu i nie gubić tego, co ważne.",
          },
        ],
      },
      {
        id: "czynniki",
        h2: "Co przyspiesza, a co spowalnia czytanie",
        blocks: [
          {
            t: "ul",
            items: [
              "**Tekst.** Znany temat, częste słowa i krótkie zdania czyta się szybko; teksty techniczne, długie zdania i nowe słowa spowalniają każdego.",
              "**Słownictwo i praktyka.** Kto dużo czyta, rozpoznaje więcej słów od razu, a płynne czytanie opiera się właśnie na tym natychmiastowym rozpoznawaniu.",
              "**Wiedza o temacie.** Im więcej wiesz, tym mniej nowego w tekście i tym szybciej idziesz.",
              "**Uwaga.** Duża część „wolnego czytania” to czytanie od nowa po tym, jak myśli odpłynęły.",
              "**Język.** Polskie słowa są dłuższe od angielskich, dlatego przy tej samej sprawności po polsku wychodzi mniej „słów na minutę”.",
              "**Ekran czy papier.** W szybkości różnica jest zwykle mała, ale rozumienie długich tekstów popularnonaukowych często jest trochę lepsze na papierze, zwłaszcza pod presją czasu.",
            ],
          },
          {
            t: "figure",
            id: "what-changes-speed",
            alt: "Ilustracja czynników, które zmieniają szybkość czytania: trudność tekstu, słownictwo, uwaga",
            caption: "Szybkość czytania zmienia głównie tekst i znajomość tematu, a nie oczy.",
            brief: "Иллюстрация 16:9: человек читает, вокруг иконки факторов — сложность текста, словарный запас, отвлечения (телефон), знакомая тема. Стиль сайта, светлый фон. Подписи по-польски.",
          },
        ],
      },
      {
        id: "mity",
        h2: "Mity o średniej szybkości czytania",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Zwykły dorosły czyta 300 słów na minutę i więcej.", fact: "Nawet dla angielskiego, gdzie słowa są krótsze, najlepsze oszacowanie dla czytania po cichu to około 238 słów na minutę. Na głos, po polsku, to 166." },
              { myth: "Z treningiem każdy może czytać 1000 słów na minutę z pełnym rozumieniem.", fact: "Badania nad czytaniem widzą kompromis: dużo powyżej normalnej szybkości rozumienie spada. Bardzo wysokie szybkości to przeglądanie." },
              { myth: "Wymawianie słów w myślach to zły nawyk.", fact: "Wewnętrzny głos wydaje się pomagać w rozumieniu, zwłaszcza trudnych tekstów. Kto go tłumi, zwykle płaci rozumieniem." },
            ],
          },
          { t: "p", text: "Techniki szybkiego czytania jedną po drugiej omawiamy w artykule o [szybkim czytaniu](/artykuly/szybkie-czytanie)." },
        ],
      },
      {
        id: "zmierz",
        h2: "Jak zmierzyć swoją szybkość czytania",
        blocks: [
          {
            t: "cta",
            href: "/testy-kognitywne/test-szybkosci-czytania",
            title: "Szybka droga: nasz test czytania",
            text: "Krótki tekst po polsku, niewidoczny stoper i trzy pytania: szybkość liczy się tylko razem z rozumieniem.",
            button: "Do testu",
          },
          { t: "h3", text: "Albo ręcznie, z dowolną książką" },
          {
            t: "steps",
            items: [
              { title: "Weź zwykłą prozę", text: "Stronę nieznanej powieści albo eseju. Bez podręczników i poezji." },
              { title: "Policz słowa", text: "Policz słowa w trzech pełnych wierszach, weź średnią i pomnóż przez liczbę wierszy na stronie." },
              { title: "Czytaj przez minutę", text: "Nastaw minutnik i czytaj w zwykłym tempie, tak żeby zapamiętać treść." },
              { title: "Policz", text: "Przeczytane słowa ÷ minuty = twoje słowa na minutę." },
              { title: "Sprawdź", text: "Streść przeczytane w dwóch zdaniach. Szybkość bez rozumienia to nie szybkość czytania." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Ile słów na minutę powinien czytać dorosły?", a: "„Powinien” to złe słowo: normy dla dorosłych opisują średnią, a nie obowiązek. Na głos dorośli w wieku 18–35 lat czytają polskie teksty średnio w tempie 166 słów na minutę, po cichu szybciej. Dobra szybkość to taka, przy której rozumiesz i zapamiętujesz to, co czytasz." },
      { q: "Ile stron czyta się w godzinę?", a: "Przy średniej szybkości około 40–60 stron zwykłej książki, zależnie od gęstości strony i trudności tekstu; 100 stron to więc mniej więcej dwie godziny." },
      { q: "A jak jest u dzieci?", a: "Szkolne sprawdziany techniki i tempa czytania dotyczą dzieci, czytania na głos i oceny w klasie. Rosną z roku na rok i nie mają nic wspólnego z normami dla dorosłych." },
      { q: "Czy można zwiększyć tempo czytania?", a: "Więcej czytania, bogatsze słownictwo i czytanie o znanych tematach sprawiają, że czyta się szybciej i łatwiej. Techniki obiecujące potrojenie zwykle zamieniają czytanie w przeglądanie." },
    ],
    sources: [IREST_2012, BRYSBAERT_2019, RAYNER_2016, DELGADO_2018],
    related: [
      { href: "/testy-kognitywne/test-szybkosci-czytania", title: "Test szybkości czytania", body: "Twoje słowa na minutę, ze sprawdzeniem rozumienia." },
      { href: "/artykuly/szybkie-czytanie", title: "Szybkie czytanie", body: "Co ruchy oczu mówią o szybkim czytaniu." },
      { href: "/gry-logiczne/czytanie-w-lustrze", title: "Czytanie w lustrze", body: "Przeczytaj odbity tekst i odpowiedz na pytanie." },
    ],
    published: "2026-12-02",
  },
];
