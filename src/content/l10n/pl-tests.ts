// Strony testów po polsku (pl.brainura.app, 02.12.2026, decyzja właściciela: ten sam zestaw stron co en/…/fr).
// Rdzenie — docs/growth/seo/pages/tests/<key>.pl.md, stan — STATUS_pl.md (repozytorium aplikacji).
// Częstotliwości: Google Keyword Planner, Polska, 01.12.2026 (semantics_pl.md).
// Zasada: nad zgięciem narzędzie i jedno zdanie, co robić; niżej kolejne poziomy szczegółów.
// Fakty i źródła jak w EN/FR. Forma „ty” (jak w aplikacji), cudzysłów „…”. Płeć użytkownika nieznana —
// bez form czasu przeszłego 2. osoby i przymiotników o nim.

import type { TestPageContent } from "./index";

const U = "2026-12-02";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};

/** Polskie adresy (do linków w tekście). */
const P = {
  schulte: "/testy-kognitywne/tablica-schultego",
  reaction: "/testy-kognitywne/test-reakcji",
  stroop: "/testy-kognitywne/test-stroopa",
  memory: "/testy-kognitywne/test-pamieci",
  reading: "/testy-kognitywne/test-szybkosci-czytania",
};

export const PL_TESTS: TestPageContent[] = [
  // ───────────────────────── Tablica Schultego ─────────────────────────
  {
    key: "schulte-table",
    slug: "tablica-schultego",
    name: "Tablica Schultego",
    blurb: "Znajdź liczby od 1 do 25 po kolei. Klasyczne ćwiczenie uwagi i wyszukiwania wzrokowego.",
    title: "Tablica Schultego online: darmowe ćwiczenie uwagi",
    description:
      "Tablica Schultego online: znajdź liczby po kolei na siatce od 3×3 do 7×7 i zmierz czas. Instrukcja, plan treningu i ćwiczenia widzenia peryferyjnego.",
    h1: "Tablica Schultego online",
    lead:
      "Znajdź liczby od 1 do 25 po kolei, jak najszybciej: wybierz siatkę, naciśnij „Start” i stukaj liczby jedna po drugiej. Błędy są liczone, ale nie zatrzymują stopera.",
    sections: [
      {
        id: "co-to-jest",
        h2: "Co to jest tablica Schultego?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klasyczna tablica, liczby od 1 do 25" },
              { value: "3×3 – 7×7", label: "rozmiary na tej stronie" },
              { value: "≈ 5 min", label: "dziennie w zupełności wystarczy" },
            ],
          },
          {
            t: "p",
            text: "Kwadrat z losowo rozmieszczonymi liczbami: zadanie polega na znalezieniu ich w kolejności rosnącej. Tablica nosi nazwisko niemieckiego psychiatry Waltera Schultego i powstała, żeby obserwować uwagę: jak szybko ktoś wchodzi w zadanie, czy utrzymuje równe tempo i kiedy przychodzi zmęczenie.",
          },
          {
            t: "p",
            text: "Dziś tablica służy głównie do treningu: na kursach szybkiego czytania przyzwyczaja oczy do obejmowania większej części tekstu jednym spojrzeniem, a wiele osób używa jej po prostu jako krótkiej rozgrzewki uwagi przed pracą albo nauką.",
          },
        ],
      },
      {
        id: "instrukcja",
        h2: "Jak to działa: instrukcja krok po kroku",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Wybierz siatkę", text: "Na początek dobre są 3×3 albo 4×4; klasyka to 5×5." },
              { title: "Naciśnij „Start”", text: "Pojawiają się liczby i rusza czas." },
              { title: "Stukaj po kolei", text: "Najpierw 1, potem 2, 3 i tak dalej aż do ostatniej. Znalezione liczby bledną." },
              { title: "Sprawdź wynik", text: "Przy ostatniej liczbie stoper się zatrzymuje i pokazuje czas oraz błędy." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Wzrok na środku",
            text: "W siatkach o parzystym boku (4×4, 6×6) środek zaznacza mała czerwona kropka, w nieparzystych — środkowe pole. Trzymaj tam wzrok i szukaj kolejnej liczby widzeniem peryferyjnym, zamiast przeglądać pola jedno po drugim.",
          },
        ],
      },
      {
        id: "plan",
        h2: "Jak ćwiczyć: prosty plan na tydzień",
        blocks: [
          {
            t: "table",
            head: ["Dzień", "Co robić", "Po co"],
            rows: [
              ["1–2", "Dwie albo trzy tablice 4×4, bez pośpiechu", "Złapać rytm: środek, wzrok, kolejność"],
              ["3–4", "Trzy tablice 5×5", "Klasyczny rozmiar, pierwszy rekord"],
              ["5", "Jedna 5×5 i jedna 6×6", "Sprawdzić, czy postęp nie jest przypadkiem"],
              ["6–7", "Od trzech do pięciu tablic 5×5 o wybranej porze", "Porównać rano i wieczór"],
            ],
            note: "Przykład, nie reguła: regularność jest ważniejsza niż liczba tablic.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Częste błędy",
            text: "Gonienie za czasem kosztem dokładności, wpatrywanie się w każdą liczbę zamiast używania widzenia peryferyjnego i ćwiczenie dalej, kiedy zmęczenie już obniża wynik.",
          },
        ],
      },
      {
        id: "widzenie-peryferyjne",
        h2: "Widzenie peryferyjne: ćwiczenia, które przyspieszają",
        blocks: [
          {
            t: "ul",
            items: [
              "**Rozluźnij wzrok.** Skakanie z pola na pole jest wolne; miękkie spojrzenie na środek pomaga zauważać liczby na brzegach.",
              "**Najpierw obejmij całą tablicę.** Zanim zaczniesz szukać 1, przesuń wzrokiem po wszystkich polach: część położeń zostanie w głowie sama.",
              "**Trzymaj równe tempo.** Pośpiech daje błędy i szukanie już klikniętych liczb. Najpierw dokładność, szybkość przyjdzie sama.",
              "**Przejdź na większą siatkę, gdy robi się łatwo.** Jeśli 5×5 idzie gładko, spróbuj 6×6 i 7×7.",
              "**Kończ, póki jest postęp.** Wystarczy trzy do pięciu tablic; gdy czas znowu rośnie, to sygnał, żeby przestać.",
            ],
          },
          {
            t: "p",
            text: "Jeśli ćwiczysz z myślą o [szybkim czytaniu](/artykuly/szybkie-czytanie), przeczytaj też, co mówią o nim badania: widzenie peryferyjne ma granice, których trening nie przesuwa.",
          },
        ],
      },
      {
        id: "czerwono-czarna",
        h2: "Czerwono-czarna tablica Gorbowa i inne warianty",
        blocks: [
          {
            t: "table",
            head: ["Wariant", "Jak wygląda", "Co dodaje"],
            rows: [
              ["**Litery**", "Alfabet zamiast liczb", "Nową kolejność do szukania"],
              ["**Od końca**", "Od 25 do 1", "Łamie nawyk liczenia w przód"],
              ["**Tablica czerwono-czarna** (Gorbowa-Schultego)", "Liczby w dwóch kolorach: czarne rosnąco, czerwone malejąco, na zmianę", "Przełączanie uwagi między dwoma zadaniami"],
            ],
          },
          {
            t: "p",
            text: "Czerwono-czarna tablica Gorbowa uchodzi za dużo trudniejszą od zwykłej: trzeba trzymać w głowie dwa liczenia naraz, co jest już ćwiczeniem elastyczności uwagi. Warianty mają sens, gdy klasyczna wersja stała się łatwa.",
          },
        ],
      },
      {
        id: "korzysci",
        h2: "Co daje to ćwiczenie, a czego nie",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Daje",
              items: ["Coraz szybsze szukanie liczb w tablicy", "Krótką i uczciwą rozgrzewkę uwagi", "Sposób, żeby zobaczyć, jak sen i zmęczenie wpływają na skupienie"],
            },
            bad: {
              title: "Nie daje (według obecnych danych)",
              items: ["Dużo szybszego czytania przy tym samym rozumieniu", "Lepszej uwagi na co dzień, poza tablicą"],
            },
          },
          {
            t: "p",
            text: "Przegląd badań nad czytaniem pokazuje, że ćwiczenia oczu nie sprawiają, że czytamy dużo szybciej bez utraty rozumienia. Z kolei przegląd badań nad treningiem mózgu wykazał, że poprawa zostaje głównie w ćwiczonym zadaniu. Traktuj więc tablicę jako trening uwagi, a nie skrót do szybkiego czytania.",
          },
          {
            t: "cta",
            href: P.stroop,
            title: "Inne ćwiczenie uwagi",
            text: "Test Stroopa: wskaż kolor tuszu, a nie słowo, i zobacz, jak automatyczne czytanie wchodzi w drogę.",
            button: "Do testu",
          },
          {
            t: "p",
            text: "Czystą szybkość zmierzysz w [teście reakcji](/testy-kognitywne/test-reakcji).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Co to jest tablica Schultego?",
        a: "Kwadratowa tablica (klasycznie 5×5) z liczbami od 1 do 25 rozmieszczonymi losowo. Trzeba je znaleźć i wskazać w kolejności rosnącej jak najszybciej. Służy do ćwiczenia uwagi, wyszukiwania wzrokowego i widzenia peryferyjnego.",
      },
      {
        q: "Co ćwiczy tablica Schultego?",
        a: "Przede wszystkim wyszukiwanie wzrokowe i stabilność uwagi: uczysz się szybko znajdować właściwą liczbę wśród podobnych. Często mówi się, że poszerza pole widzenia, ale przekonujących dowodów na to nie ma. Uczciwiej jest mówić o treningu tego konkretnego zadania.",
      },
      {
        q: "Jaki czas na tablicy 5×5 jest dobry?",
        a: "Dla wersji online nie ma wspólnej normy: czas zależy od urządzenia, rozmiaru siatki i sposobu stukania. Na pierwszych treningach wynik zwykle szybko się poprawia, więc patrz na swój rekord, a nie na innych.",
      },
      {
        q: "Ile ćwiczyć dziennie?",
        a: "Wystarczy kilka tablic, około 5 minut dziennie. Krótkie, regularne sesje działają lepiej niż jedna długa, a gdy przychodzi zmęczenie, czas przestaje się poprawiać.",
      },
      {
        q: "Czy tablica Schultego pomaga szybciej czytać?",
        a: "Na kursach szybkiego czytania służy do przyzwyczajania oczu do obejmowania większej części tekstu jednym spojrzeniem. Badacze czytania są sceptyczni: sama tablica nie przyspiesza czytania przy tym samym rozumieniu. To trening uwagi, a nie skrót do szybkiego czytania.",
      },
      {
        q: "Gdzie patrzeć: ruszać oczami czy trzymać wzrok na środku?",
        a: "Klasyczna rada to trzymać wzrok blisko środka i szukać liczb widzeniem peryferyjnym. Zacznij od swobodnego szukania, a stałe spojrzenie na środek wypróbuj, gdy będzie szło szybciej.",
      },
      {
        q: "Co to jest tablica czerwono-czarna?",
        a: "Trudniejszy wariant (tablica Gorbowa-Schultego) z liczbami w dwóch kolorach. Trzeba na zmianę wskazywać czarne rosnąco i czerwone malejąco, ciągle przełączając się między zadaniami.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Tablice Schultego codziennie, w kieszeni",
      body: "Gra „Tablice Schulte'a” w Brainura rośnie razem z tobą poziom po poziomie — obok 26 innych krótkich gier na pamięć, uwagę i logikę. Bez reklam.",
    },
    updated: U,
  },

  // ───────────────────────── Test reakcji ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "test-reakcji",
    name: "Test reakcji",
    blurb: "Stuknij, gdy pole zrobi się zielone. Pięć prób, średnia w milisekundach.",
    title: "Test reakcji online: zmierz swój czas reakcji",
    description:
      "Darmowy test czasu reakcji: kliknij, gdy pole zrobi się zielone, i zmierz refleks w milisekundach. Jaki czas reakcji jest normalny i co na niego wpływa.",
    h1: "Test reakcji online: twój czas reakcji",
    lead:
      "Poczekaj, aż pole zrobi się zielone, i kliknij jak najszybciej (albo stuknij ekran, albo naciśnij spację). Po pięciu próbach ten test refleksu poda twój średni czas reakcji w milisekundach. Za darmo, bez rejestracji.",
    sections: [
      {
        id: "jak-dziala",
        h2: "Test reakcji: jak działa test czasu reakcji",
        blocks: [
          { t: "p", text: "To test **reakcji prostej**: jeden sygnał, jedna odpowiedź." },
          {
            t: "steps",
            items: [
              { title: "Start", text: "Kliknij pole: zrobi się czerwone." },
              { title: "Czekaj", text: "Od 1,5 do 4,5 sekundy — momentu nie da się odgadnąć z góry." },
              { title: "Kliknij na zielone", text: "Czas rusza, gdy pole zmienia kolor na zielony, i staje po twoim kliknięciu, stuknięciu albo klawiszu." },
              { title: "Pięć razy", text: "Widzisz każdy czas, najszybszą i najwolniejszą próbę oraz średnią." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "W uczciwym teście reakcji patrz na **średnią**, nie na pojedyncze kliknięcia: jeden szczęśliwy strzał nic nie mówi, pięć prób z rzędu wyrównuje przypadek. Najlepsza średnia zapisuje się w tej przeglądarce.",
          },
        ],
      },
      {
        id: "norma",
        h2: "Czas reakcji człowieka: jaka jest norma?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "na światło, w laboratorium" },
              { value: "≈ 160 ms", label: "na dźwięk, w laboratorium" },
              { value: "250–350 ms", label: "typowo w testach w przeglądarce" },
            ],
          },
          {
            t: "p",
            text: "Czas reakcji człowieka mierzy się od ponad 150 lat. Przeglądy badań laboratoryjnych podają dla studentów około 190 ms na światło i 160 ms na dźwięk, mierzone sprzętem, który prawie nie dodaje opóźnienia.",
          },
          {
            t: "p",
            text: "Test online zawsze pokazuje więcej. Ekran 60 Hz rysuje obraz tylko co 16,7 ms, przeglądarka potrzebuje chwili, żeby pokazać zieleń, a mysz, klawiatura i zwłaszcza ekran dotykowy dokładają własne opóźnienie. U tej samej osoby różnica między dwoma urządzeniami może sięgać 30–60 ms.",
          },
          {
            t: "table",
            head: ["Średnia w tym teście", "Co zwykle oznacza"],
            rows: [
              ["Poniżej 200 ms", "Bardzo szybko albo bardzo szybki sprzęt (mysz przewodowa, ekran o wysokim odświeżaniu)"],
              ["200–250 ms", "Szybka reakcja"],
              ["250–350 ms", "Typowy przedział testów w przeglądarce"],
              ["Powyżej 350 ms", "Wolniej niż zwykle: często telefon, zmęczenie albo rozproszenie"],
            ],
            note: "Punkt odniesienia, nie norma. Test nie zastępuje badania lekarskiego: wynik nic nie mówi o zdrowiu.",
          },
        ],
      },
      {
        id: "swiatlo-dzwiek",
        h2: "Światło czy dźwięk: na co reagujemy szybciej?",
        blocks: [
          {
            t: "p",
            text: "Na dźwięki reagujemy szybciej niż na światło: w laboratorium około 160 ms wobec 190 ms. Test z sygnałem dźwiękowym zawsze da więc lepsze liczby niż wzrokowy, a wyników różnych testów nie da się porównywać wprost.",
          },
          {
            t: "p",
            text: "Tutaj sygnał jest wzrokowy: pole zmienia kolor. Na wynik wpływa więc też ekran, odległość, z jakiej na niego patrzysz, i światło w pokoju.",
          },
        ],
      },
      {
        id: "czynniki",
        h2: "Co wpływa na czas reakcji",
        blocks: [
          {
            t: "table",
            head: ["Czynnik", "Wpływ"],
            rows: [
              ["**Sen**", "Niewyspanie niezawodnie spowalnia reakcję, czyni ją mniej równą i powoduje luki w uwadze."],
              ["**Wiek**", "Analiza danych tysięcy dorosłych z Wielkiej Brytanii pokazała, że reakcja prosta stopniowo zwalnia z wiekiem, a różnice między ludźmi rosną."],
              ["**Uwaga**", "Błądzące myśli, wibrujący telefon albo długa seria kosztują milisekundy."],
              ["**Rozgrzewka**", "Pierwsze próby serii są zwykle najwolniejsze."],
              ["**Urządzenie**", "Odświeżanie ekranu, opóźnienie wejścia i obciążenie przeglądarki."],
            ],
          },
        ],
      },
      {
        id: "prosta-z-wyborem",
        h2: "Reakcja prosta i reakcja z wyborem",
        blocks: [
          {
            t: "table",
            head: ["Zadanie", "Co musi zrobić mózg", "Przykład"],
            rows: [
              ["**Prosta**", "Zauważyć sygnał i dać jedną odpowiedź", "Ten test"],
              ["**Z wyborem**", "Wybrać jedną z kilku odpowiedzi: czas decyzji rośnie z liczbą opcji (prawo Hicka, 1952)", "Inny klawisz dla każdego koloru"],
              ["**Z interferencją**", "Dodatkowo zahamować automatyczną, błędną odpowiedź", "[Test Stroopa](/testy-kognitywne/test-stroopa)"],
            ],
          },
        ],
      },
      {
        id: "uczciwy-wynik",
        h2: "Jak uzyskać uczciwy wynik",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Przygotuj się", text: "Połóż palec na przycisku myszy, touchpadzie albo spacji." },
              { title: "Odciąż komputer", text: "Zamknij ciężkie karty i wyłącz tryb oszczędzania energii w laptopie." },
              { title: "Rozgrzej się", text: "Zrób jedną serię próbną i licz dopiero dwie, trzy kolejne." },
              { title: "Porównuj uczciwie", text: "Tylko ze swoimi wcześniejszymi wynikami, na tym samym urządzeniu." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "A czas reakcji kierowcy?",
            text: "Przy obliczaniu drogi hamowania często przyjmuje się, że kierowca reaguje w około sekundę. To nie przeczy 250 ms z tego testu: za kierownicą trzeba najpierw zauważyć niespodziewane zagrożenie, rozpoznać je, zdecydować o hamowaniu i przenieść stopę na pedał. Tutaj czekasz na jeden znany sygnał z palcem w gotowości.",
          },
        ],
      },
      {
        id: "trening",
        h2: "Czy da się wytrenować refleks?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Kto ćwiczy refleks w grze, staje się szybszy we wszystkim.",
                fact: "Szybszy robisz się w zadaniu, które ćwiczysz. Dowodów na przeniesienie efektu na zupełnie inne codzienne umiejętności jest dużo mniej.",
              },
            ],
          },
          {
            t: "p",
            text: "Solidne podstawy szybkiej reakcji to sen, regularny ruch i mniej rozpraszaczy. Jeśli lubisz takie wyzwania, w Brainura jest gra „Refleks” i 26 innych krótkich gier na pamięć, uwagę, szybkość i logikę; trudność dopasowuje się do ciebie.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Jaki czas reakcji jest dobry?",
        a: "W teście w przeglądarce, takim jak ten, średnia poniżej 250 ms uchodzi za szybką, a wiele osób mieści się między 250 a 350 ms. Urządzenie dodaje własne opóźnienie, więc liczba najbardziej przydaje się do porównywania swoich wyników na tym samym ekranie i tą samą myszą.",
      },
      {
        q: "Jaki jest średni czas reakcji człowieka?",
        a: "W badaniach laboratoryjnych ze specjalnym sprzętem prosta reakcja wzrokowa młodych dorosłych wynosi około 190–250 ms, a na dźwięk jest zwykle trochę szybsza niż na światło. W testach w przeglądarce wartość jest wyższa przez opóźnienie ekranu i wejścia.",
      },
      {
        q: "Dlaczego na telefonie reakcja jest wolniejsza?",
        a: "Ekran dotykowy i wyświetlacz smartfona dodają opóźnienie między zmianą koloru a zarejestrowaniem stuknięcia. Najniższe wartości wychodzą na komputerze, z myszą przewodową i monitorem o wysokim odświeżaniu.",
      },
      {
        q: "Czy refleks zwalnia z wiekiem?",
        a: "Średnio tak. Duże badania pokazują, że reakcja prosta stopniowo zwalnia w dorosłym życiu, wyraźniej w starszym wieku, a różnice między ludźmi są duże.",
      },
      {
        q: "Jak poprawić czas reakcji?",
        a: "Wynik w konkretnym teście zwykle poprawia się z praktyką, dobrym snem i krótką rozgrzewką. Czy ćwiczenie jednego zadania pomaga w zupełnie innych sprawach codziennych, jest dużo mniej jasne: traktuj to jako przyjemną umiejętność, a nie panaceum.",
      },
      {
        q: "Co jeśli kliknę za wcześnie?",
        a: "Próba się nie liczy i runda się powtarza. Czekanie na zielony jest losowe (od 1,5 do 4,5 sekundy), więc zgadywanie się nie opłaca.",
      },
      {
        q: "Dlaczego w lekkoatletyce reakcja poniżej 0,1 sekundy to falstart?",
        a: "Według przepisów lekkoatletycznych reakcja na strzał szybsza niż 0,100 s to falstart: uznaje się, że prawdziwa odpowiedź na dźwięk nie może być tak szybka, więc zawodnik ruszył przed strzałem.",
      },
    ],
    sources: [
      { text: "Kosinski, R. J. (2013). A Literature Review on Reaction Time. Clemson University." },
      {
        text: "Der, G., & Deary, I. J. (2006). Age and sex differences in reaction time in adulthood: results from the United Kingdom Health and Lifestyle Survey. Psychology and Aging, 21(1), 62–73.",
        url: "https://doi.org/10.1037/0882-7974.21.1.62",
      },
      {
        text: "Hick, W. E. (1952). On the rate of gain of information. Quarterly Journal of Experimental Psychology, 4(1), 11–26.",
        url: "https://doi.org/10.1080/17470215208416600",
      },
      {
        text: "Lim, J., & Dinges, D. F. (2008). Sleep deprivation and vigilant attention. Annals of the New York Academy of Sciences, 1129, 305–322.",
        url: "https://doi.org/10.1196/annals.1417.002",
      },
      SIMONS_2016,
    ],
    download: {
      title: "Ćwicz refleks codziennie",
      body: "W Brainura jest gra „Refleks” i 26 innych krótkich gier na pamięć, uwagę i logikę. Pięć minut dziennie, bez reklam.",
    },
    updated: U,
  },

  // ───────────────────────── Test Stroopa ─────────────────────────
  {
    key: "stroop-test",
    slug: "test-stroopa",
    name: "Test Stroopa",
    blurb: "Wskaż kolor tuszu, a nie słowo. Zmierz swój efekt Stroopa.",
    title: "Test Stroopa online: zmierz swój efekt Stroopa",
    description:
      "Zrób test Stroopa online: wskaż kolor tuszu, a nie słowo. Twój efekt Stroopa w milisekundach i wyjaśnienie, dlaczego czytanie wchodzi w drogę.",
    h1: "Test Stroopa online",
    lead:
      "Nazwa koloru jest napisana kolorowym tuszem. Kliknij **kolor tuszu**, a nie to, co czytasz. Wydaje się proste — dopóki słowo i kolor sobie nie przeczą.",
    sections: [
      {
        id: "jak-dziala",
        h2: "Jak działa test Stroopa: słowa i kolory",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "słowa, jedno po drugim" },
              { value: "4", label: "kolory: czerwony, zielony, niebieski, żółty" },
              { value: "½", label: "słów zgadza się z kolorem" },
            ],
          },
          {
            t: "p",
            text: "W połowie słów znaczenie i kolor się zgadzają (**zgodne**), w drugiej połowie — nie (**niezgodne**). Kliknij przycisk z kolorem tuszu albo naciśnij na klawiaturze 1, 2, 3, 4.",
          },
          {
            t: "table",
            caption: "Twój wynik",
            head: ["Wartość", "Znaczenie"],
            rows: [
              ["Zgodne", "Średni czas na słowach zgodnych"],
              ["Niezgodne", "Średni czas na słowach niezgodnych"],
              ["**Efekt Stroopa**", "Różnica: cena interferencji"],
              ["Trafność", "Odsetek dobrych odpowiedzi; do czasu liczą się tylko poprawne"],
            ],
          },
        ],
      },
      {
        id: "przyklad",
        h2: "Jak czytać wynik: przykład",
        blocks: [
          {
            t: "table",
            caption: "Przykład (liczby zmyślone)",
            head: ["Wartość", "Liczba", "Znaczenie"],
            rows: [
              ["Zgodne", "640 ms", "Szybko: słowo i kolor mówią to samo"],
              ["Niezgodne", "780 ms", "Wolniej: słowo przeszkadza"],
              ["**Efekt Stroopa**", "140 ms", "780 − 640: cena interferencji"],
              ["Trafność", "96%", "Prawie bez błędów: czasy da się porównać"],
            ],
            note: "Zmyślony przykład dla wyjaśnienia. Twoje wartości zależą od urządzenia, pory dnia i zmęczenia: porównuj tylko swoje próby.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Test nie mierzy inteligencji i niczego nie diagnozuje. Pokazuje tylko, jak bardzo automatyczne czytanie przeszkadza ci w tym zadaniu.",
          },
        ],
      },
      {
        id: "efekt-stroopa",
        h2: "Dlaczego to takie trudne: efekt Stroopa",
        blocks: [
          {
            t: "p",
            text: "Kto dobrze czyta, czyta automatycznie: nie da się spojrzeć na znane słowo i go nie przeczytać. Nazwanie koloru to natomiast świadomy krok. Kiedy obie drogi prowadzą do różnych odpowiedzi, przeczytane słowo kłóci się z kolorem do nazwania, a rozwiązanie konfliktu zajmuje czas.",
          },
          {
            t: "table",
            head: ["Wyjaśnienie", "Idea"],
            rows: [
              ["**Szybkość przetwarzania**", "Słowa są przetwarzane szybciej niż kolory i docierają pierwsze"],
              ["**Automatyzm**", "Czytanie wymaga mniej uwagi niż nazywanie koloru i dzieje się samo"],
              ["**Współczesne modele**", "Łączą obie idee: silniejsza, lepiej wyćwiczona droga przeszkadza, dopóki uwaga jej nie zahamuje"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Oryginalny eksperyment z 1935 roku",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "słów na planszy w eksperymencie Stroopa" },
              { value: "≈ 74%", label: "więcej czasu na nazwanie kolorów w konflikcie niż kolorowych kwadratów" },
              { value: "≈ 400", label: "badań nad efektem zebranych w przeglądzie z 1991 roku" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop porównał, jak szybko uczestnicy nazywali kolor tuszu sprzecznych słów i kolor zwykłych kwadratów. Głośne czytanie słów prawie nie zależało za to od koloru tuszu. Ta **asymetria** to sedno efektu: proces automatyczny zakłóca kontrolowany, a nie odwrotnie.",
          },
        ],
      },
      {
        id: "do-czego-sluzy",
        h2: "Do czego służy test Stroopa?",
        blocks: [
          {
            t: "p",
            text: "Test wyodrębnia zdolność hamowania silnego nawyku i stał się standardową miarą **hamowania**, jednej z głównych funkcji wykonawczych obok pamięci roboczej i elastyczności poznawczej. Jego warianty wykorzystuje się w badaniach nad:",
          },
          { t: "ul", items: ["uwagą", "starzeniem się", "zmęczeniem", "dwujęzycznością"] },
          {
            t: "callout",
            kind: "warning",
            text: "Specjaliści używają wystandaryzowanych wersji testu w ramach szerszej diagnozy. Test online niczego nie ocenia, ale to konkretny sposób, żeby poczuć, jak pracuje twoja uwaga.",
          },
        ],
      },
      {
        id: "warianty",
        h2: "Warianty zadania Stroopa",
        blocks: [
          {
            t: "table",
            head: ["Wariant", "Zadanie"],
            rows: [
              ["**Emocjonalny**", "Nazywać kolor słów nacechowanych emocjonalnie; spowolnienia pokazują, co przyciąga uwagę"],
              ["**Liczbowy**", "Wybrać fizycznie większą cyfrę, gdy większa liczba jest wydrukowana mniejszą czcionką"],
              ["**Przestrzenny**", "Reagować na kierunek strzałki albo słowo „LEWO” napisane po złej stronie"],
              ["**Odwrócony**", "Czytać słowo i ignorować kolor: dużo łatwiejsze, to ta sama asymetria co w oryginale"],
            ],
          },
        ],
      },
      {
        id: "lepszy-wynik",
        h2: "Jak poprawić wynik",
        blocks: [
          {
            t: "p",
            text: "Z praktyką różnica między słowami zgodnymi i niezgodnymi zwykle maleje. Wielu osobom pomagają dwa triki:",
          },
          {
            t: "ul",
            items: [
              "**Zmiękczyć spojrzenie**, żeby widzieć plamę koloru, a nie słowo.",
              "**Powiedzieć kolor w myślach**, zanim słowo „dotrze” do świadomości.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Szybkość i trafność wymieniają się ze sobą, więc patrz na obie. Mały efekt przy wielu błędach to nie najlepszy wynik.",
          },
          {
            t: "p",
            text: "Spróbuj też [tablicy Schultego](/testy-kognitywne/tablica-schultego) do wyszukiwania wzrokowego albo [testu reakcji](/testy-kognitywne/test-reakcji) do czystej szybkości. W aplikacji Brainura „Test Stroopa” to jedna z 27 krótkich gier, z poziomami, które dopasowują się do ciebie.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Co to jest efekt Stroopa?",
        a: "Spowolnienie, które pojawia się, gdy znaczenie słowa przeczy kolorowi, którym jest napisane. Nazwanie koloru słowa „CZERWONY” napisanego na niebiesko trwa dłużej i daje więcej błędów niż przy słowie zgodnym z kolorem.",
      },
      {
        q: "Co mierzy test Stroopa?",
        a: "Przede wszystkim zdolność powstrzymania odpowiedzi automatycznej (czytania) na rzecz wymaganej (nazwania koloru). Psycholodzy nazywają to hamowaniem albo kontrolą interferencji: to jedna z funkcji wykonawczych.",
      },
      {
        q: "Gdzie zrobić test Stroopa online?",
        a: "Tutaj, w okienku na górze tej strony: 24 słowa, cztery kolory, wynik w milisekundach od razu. Bez rejestracji, a najmniejszy efekt zapisuje się w przeglądarce.",
      },
      {
        q: "Jaki wynik jest dobry?",
        a: "Prawie każdy jest wolniejszy na słowach niezgodnych, więc dodatnia różnica to norma. Mała różnica przy wysokiej trafności oznacza, że dobrze radzisz sobie z interferencją. Wyniki mocno się wahają między próbami: porównuj kilka podejść na tym samym urządzeniu.",
      },
      {
        q: "Kto odkrył efekt Stroopa?",
        a: "Amerykański psycholog John Ridley Stroop opublikował klasyczne eksperymenty w 1935 roku, w swojej pracy doktorskiej. Wiedziano już wcześniej, że nazywanie kolorów trwa dłużej niż czytanie słów, ale Stroop pokazał, jak bardzo sprzeczne słowa spowalniają nazwanie koloru.",
      },
      {
        q: "Czy mogę zrobić test Stroopa, jeśli mam zaburzenia widzenia barw?",
        a: "Możesz spróbować, ale jeśli z trudem odróżniasz niektóre z czterech kolorów, wynik mierzy twoje widzenie barw, a nie efekt Stroopa. Dla ułatwienia nazwy kolorów są napisane na przyciskach.",
      },
      {
        q: "Czy to test medyczny albo diagnostyczny?",
        a: "Nie. Specjaliści używają wystandaryzowanych wersji zadania Stroopa w ramach szerszej diagnozy. Ta wersja online służy ciekawości i treningowi, a jej wynik nic nie mówi o zdrowiu.",
      },
    ],
    sources: [
      {
        text: "Stroop, J. R. (1935). Studies of interference in serial verbal reactions. Journal of Experimental Psychology, 18(6), 643–662.",
        url: "https://doi.org/10.1037/h0054651",
      },
      {
        text: "MacLeod, C. M. (1991). Half a century of research on the Stroop effect: An integrative review. Psychological Bulletin, 109(2), 163–203.",
        url: "https://doi.org/10.1037/0033-2909.109.2.163",
      },
      {
        text: "Diamond, A. (2013). Executive functions. Annual Review of Psychology, 64, 135–168.",
        url: "https://doi.org/10.1146/annurev-psych-113011-143750",
      },
    ],
    download: {
      title: "Graj w test Stroopa codziennie",
      body: "Gra „Test Stroopa” w Brainura robi się trudniejsza razem z tobą, a obok czeka 26 innych krótkich gier na pamięć, uwagę i logikę. Bez reklam.",
    },
    updated: U,
  },

  // ───────────────────────── Test pamięci ─────────────────────────
  {
    key: "memory-test",
    slug: "test-pamieci",
    name: "Test pamięci",
    blurb: "Powtarzaj cyfry w przód, od końca albo sekwencję na siatce. Poznaj swój zakres pamięci.",
    title: "Test pamięci online: pamięć krótkotrwała i robocza",
    description:
      "Darmowy test pamięci online: zapamiętaj cyfry w przód, od końca albo pola na siatce i poznaj zakres swojej pamięci krótkotrwałej. Wynik od razu.",
    h1: "Test pamięci online",
    lead:
      "Ile cyfr utrzymasz w głowie? Ten test pamięci pokazuje sekwencję, ty ją powtarzasz, a następna jest dłuższa. Wybierz cyfry w przód, cyfry od końca (test pamięci roboczej) albo sekwencję pól na siatce.",
    sections: [
      {
        id: "co-mierzy",
        h2: "Co mierzy ten test pamięci",
        blocks: [
          {
            t: "p",
            text: "Test mierzy **zakres pamięci**: najdłuższą sekwencję, którą poprawnie powtarzasz zaraz po jej zobaczeniu. Zadania na zakres należą do najstarszych w psychologii: powtarzanie cyfr jest częścią wielu wystandaryzowanych testów poznawczych, a wariant na siatce idzie za pomysłem testu klocków Corsiego.",
          },
          {
            t: "table",
            head: ["Tryb", "Co sprawdza", "Typowy zakres u dorosłych"],
            rows: [
              ["**Cyfry**", "Pamięć krótkotrwałą: utrzymać i powtórzyć cyfry", "około 6–8 cyfr"],
              ["**Cyfry od końca**", "Pamięć roboczą: utrzymać i przestawić", "około 4–6 cyfr"],
              ["**Sekwencja pól**", "Pamięć wzrokową miejsc i ich kolejności", "około 5–7 pól"],
            ],
          },
        ],
      },
      {
        id: "przebieg",
        h2: "Jak przebiega test",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Wybierz tryb", text: "Cyfry, cyfry od końca albo siatka, potem naciśnij „Start”." },
              { title: "Patrz", text: "Cyfry pojawiają się po jednej; na siatce pola zapalają się jedno po drugim." },
              { title: "Powtórz", text: "Wpisz cyfry (w trybie odwróconym od końca) albo stuknij pola w tej samej kolejności." },
              { title: "Dłużej", text: "Każda dobra odpowiedź dodaje element. Błąd? Jest druga próba na tej samej długości." },
              { title: "Twój zakres", text: "Dwa błędy z rzędu kończą test. Wynik to najdłuższa sekwencja powtórzona bezbłędnie." },
            ],
          },
        ],
      },
      {
        id: "wynik",
        h2: "Co oznacza twój wynik",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "klasyczne oszacowanie Millera dla cyfr w przód" },
              { value: "3–5", label: "jednostek naraz według nowszych badań" },
              { value: "5–6", label: "klocków w teście Corsiego u zdrowych dorosłych" },
            ],
          },
          {
            t: "p",
            text: "Przez dziesięciolecia punktem odniesienia było „siedem plus minus dwa” George'a Millera, i większość dorosłych rzeczywiście powtarza 6–8 cyfr w przód. Nowsze badania pokazały, że prawdziwa granica to raczej **3–5 jednostek**: do siedmiu dochodzimy, bo powtarzamy cyfry w myślach i je grupujemy, więc 4-7-1-9 staje się „czterdzieści siedem, dziewiętnaście”.",
          },
          {
            t: "p",
            text: "Zakres od końca jest zwykle krótszy o jeden do trzech elementów: przestawianie zużywa pojemność. Zakres wzrokowy na siatce jest trochę mniejszy niż dla cyfr.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online wyniki wahają się bardziej niż w laboratorium: liczą się rozproszenia, rozmiar ekranu i pisanie. Najcenniejsze są twoje trendy, na przykład czy idzie lepiej rano albo po dobrze przespanej nocy.",
          },
        ],
      },
      {
        id: "pamiec-krotkotrwala",
        h2: "Pamięć krótkotrwała: jak zapamiętać długie sekwencje",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Grupuj", text: "Łącz cyfry w pary albo trójki, gdy tylko się pojawiają. Sześć cyfr to trzy liczby dwucyfrowe, jak w numerze telefonu." },
              { title: "Powtarzaj w myślach", text: "Rytmiczne powtarzanie w głowie trzyma sekwencję świeżą aż do odpowiedzi." },
              { title: "Na siatce widź kształt", text: "Zamiast pojedynczych pól śledź drogę, jaką rysują: linię, zygzak, róg." },
              { title: "Od końca przestawiaj od razu", text: "Każdą nową cyfrę stawiaj przed już zapamiętanymi: na koniec odwrotna kolejność jest gotowa." },
            ],
          },
          {
            t: "p",
            text: "Różnicę między pamięcią krótkotrwałą a [pamięcią roboczą](/artykuly/pamiec-robocza) wyjaśnia osobny artykuł.",
          },
        ],
      },
      {
        id: "trening",
        h2: "Czy da się wytrenować zakres pamięci?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "cyfr: zakres studenta po ponad 200 godzinach treningu" },
              { value: "≈ 6", label: "liter: jego zakres dla liter się nie zmienił" },
            ],
          },
          {
            t: "p",
            text: "W słynnym badaniu student zamieniał grupy cyfr na dobrze znane mu czasy biegów. Jego zakres dla cyfr wystrzelił w górę, a dla liter został taki sam. Ten sam obraz powtarza się w badaniach nad treningiem mózgu: poprawa jest prawdziwa, **ale dotyczy głównie tego, co się ćwiczyło**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Istnieje test na pamięć fotograficzną.",
                fact: "Przekonujących danych o prawdziwej pamięci fotograficznej u dorosłych prawie nie ma. Osoby z wyjątkową pamięcią niemal zawsze korzystają z wyćwiczonych technik.",
              },
            ],
          },
          {
            t: "p",
            text: "Uwagę sprawdzisz [tablicą Schultego](/testy-kognitywne/tablica-schultego), a odporność na rozpraszacze pokaże [test Stroopa](/testy-kognitywne/test-stroopa). Co naprawdę pomaga pamięci, wyjaśnia artykuł [jak poprawić pamięć](/artykuly/jak-poprawic-pamiec).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Jaki wynik w teście pamięci jest dobry?",
        a: "Większość dorosłych powtarza 6–8 cyfr w przód i 4–6 od końca. Na siatce zwykle 5–7 pól. Wynik zależy od snu, stresu i uwagi: powtórz test kilka razy i patrz na swój zwykły poziom, a nie na jedną próbę.",
      },
      {
        q: "Czym różni się pamięć krótkotrwała od roboczej?",
        a: "Pamięć krótkotrwała trzyma informację przez kilka sekund, jak właśnie usłyszany numer telefonu. Pamięć robocza pozwala jeszcze na niej pracować: przestawiać, łączyć, liczyć. Powtarzanie cyfr w przód to pamięć krótkotrwała, od końca — robocza.",
      },
      {
        q: "Czy istnieje test na pamięć fotograficzną?",
        a: "W zasadzie nie: dowodów na prawdziwą pamięć fotograficzną u dorosłych prawie nie ma. Bardzo żywe wspomnienie w obrazach (pamięć ejdetyczna) opisano u niewielkiej liczby dzieci, u dorosłych praktycznie się jej nie obserwuje. Osoby z wyjątkową pamięcią opierają się na wyćwiczonych technikach, a nie na „aparacie w głowie”.",
      },
      {
        q: "Czy można zwiększyć zakres pamięci?",
        a: "Z praktyką i strategią tak, ale głównie dla ćwiczonego materiału. W słynnym badaniu student w ponad 200 godzin podniósł zakres dla cyfr z około 7 do 80, grupując je w znane czasy biegów, a jego pamięć liter została przy zwykłych 6.",
      },
      {
        q: "Czy test pokaże problemy z pamięcią?",
        a: "Nie. To krótkie ćwiczenie dla ciekawości i treningu, a nie test medyczny, a słabszy wynik jednego dnia prawie nic nie znaczy. Jeśli niepokoją cię zmiany pamięci u siebie albo u bliskiej osoby, porozmawiaj z lekarzem: są do tego zwalidowane narzędzia.",
      },
      {
        q: "Dlaczego z cyframi idzie lepiej niż z siatką?",
        a: "Cyfry łatwo powtarzać w myślach. Punkty na siatce trudno przełożyć na słowa i bardziej zależą od pamięci wzrokowo-przestrzennej. Wielu osobom jedno wychodzi wyraźnie lepiej niż drugie.",
      },
    ],
    sources: [
      {
        text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
        url: "https://doi.org/10.1037/h0043158",
      },
      {
        text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
        url: "https://doi.org/10.1017/S0140525X01003922",
      },
      {
        text: "Kessels, R. P. C., van Zandvoort, M. J. E., Postma, A., Kappelle, L. J., & de Haan, E. H. F. (2000). The Corsi Block-Tapping Task: Standardization and normative data. Applied Neuropsychology, 7(4), 252–258.",
        url: "https://doi.org/10.1207/S15324826AN0704_8",
      },
      {
        text: "Ericsson, K. A., Chase, W. G., & Faloon, S. (1980). Acquisition of a memory skill. Science, 208(4448), 1181–1182.",
        url: "https://doi.org/10.1126/science.7375930",
      },
      SIMONS_2016,
    ],
    download: {
      title: "Ćwicz pamięć kilka minut dziennie",
      body: "W Brainura są gry pamięciowe, takie jak „Pary kart” i „Matryca pamięci”, które rosną razem z tobą, i 25 innych krótkich gier na uwagę, szybkość i logikę. Bez reklam.",
    },
    updated: U,
  },

  // ───────────────────────── Test szybkości czytania ─────────────────────────
  {
    key: "reading-speed-test",
    slug: "test-szybkosci-czytania",
    name: "Test szybkości czytania",
    blurb: "Przeczytaj krótki tekst, odpowiedz na trzy pytania i poznaj swoją szybkość czytania.",
    title: "Test szybkości czytania: ile słów na minutę czytasz?",
    description:
      "Darmowy test szybkości czytania: przeczytaj krótki tekst, odpowiedz na trzy pytania i sprawdź, ile słów na minutę czytasz i ile z tego rozumiesz.",
    h1: "Test szybkości czytania",
    lead:
      "Zmierz swoją szybkość czytania w około dwie minuty: wybierz tekst, przeczytaj go w zwykłym tempie i odpowiedz na trzy krótkie pytania. Dowiesz się, ile słów na minutę czytasz i jak dobrze rozumiesz tekst.",
    sections: [
      {
        id: "jak-dziala",
        h2: "Test szybkości czytania: jak działa",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Wybierz tekst", text: "Trzy krótkie teksty popularnonaukowe napisane po polsku." },
              { title: "Zacznij czytać", text: "Pojawia się tekst i rusza niewidoczny stoper." },
              { title: "Czytaj jak zwykle", text: "W swoim tempie, tak jakby trzeba było potem opowiedzieć treść komuś innemu." },
              { title: "Gotowe", text: "Tekst znika i pojawiają się trzy pytania." },
              { title: "Odpowiedz", text: "Bez zaglądania do tekstu. Dostajesz szybkość w słowach na minutę i ocenę rozumienia." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Pytania nie są podchwytliwe: sprawdzają najważniejsze. Przy dwóch albo więcej błędach albo tempie ponad 700 słów na minutę wynik to zaznacza, a rekord się nie zapisuje.",
          },
        ],
      },
      {
        id: "tempo-czytania",
        h2: "Tempo czytania dorosłych: porównanie",
        blocks: [
          {
            t: "bars",
            title: "Czytanie na głos, dorośli 18–35 lat (badanie IReST)",
            unit: "słów/min",
            items: [
              { label: "Polski", value: 166, highlight: true },
              { label: "Niemiecki", value: 179 },
              { label: "Francuski", value: 195 },
              { label: "Hiszpański", value: 218 },
              { label: "Angielski", value: 228 },
            ],
            note: "Źródło: Trauzettel-Klosinski i Dietz (2012), wystandaryzowane teksty IReST, 25 rodzimych użytkowników na język.",
          },
          {
            t: "p",
            text: "Dla polskiego istnieje własna, dobrze udokumentowana norma: w badaniu IReST dorośli w wieku 18–35 lat czytali polskie teksty na głos średnio w tempie **166 słów na minutę**. Polskie słowa są średnio dłuższe od angielskich, dlatego wartość jest niższa niż 228 słów w angielskim — i nie znaczy, że Polacy myślą wolniej. Po cichu większość osób czyta szybciej.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "To nie szkolna technika czytania",
            text: "Szkolne sprawdziany tempa czytania dotyczą dzieci i czytania na głos w klasie, z własnymi normami dla każdej klasy. Ten test jest dla dorosłych.",
          },
        ],
      },
      {
        id: "rozumienie",
        h2: "Szybkość i rozumienie idą w parze",
        blocks: [
          {
            t: "p",
            text: "Czytanie to nie tylko ruch oczu. Rozpoznajesz każde słowo, włączasz je w zdanie i łączysz z tym, co było wcześniej. Gdy przekraczasz swoje wygodne tempo, oczy idą dalej, ale rozumienie zostaje w tyle. Duży przegląd badań doszedł do wniosku, że jest tu **kompromis**: czytanie dużo szybciej prawie zawsze oznacza mniej zrozumienia.",
          },
          {
            t: "table",
            head: ["Wynik", "Co pokazuje"],
            rows: [
              ["180 słów/min, 3 z 3", "Dobre normalne tempo"],
              ["600 słów/min, 1 z 3", "Przeglądanie, a nie czytanie"],
              ["120 słów/min, 3 z 3", "Uważne czytanie: całkowicie normalne, szybkość przychodzi z praktyką"],
            ],
          },
        ],
      },
      {
        id: "szybciej",
        h2: "Jak czytać szybciej, nie gubiąc treści",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Czytaj więcej", text: "Najważniejsza dźwignia na dłuższą metę. Szybcy czytelnicy rozpoznają większość słów od razu, bo widzieli je już wiele razy." },
              { title: "Poszerzaj wiedzę", text: "Im więcej wiesz o temacie, tym mniej nowego w tekście i tym szybciej czytasz." },
              { title: "Dopasuj tempo do celu", text: "Przeglądaj, żeby znaleźć informację; zwalniaj tam, gdzie trzeba zrozumieć. Jedno i drugie jest normalne." },
              { title: "Usuń rozpraszacze", text: "Ponowne czytanie linijki po rozproszeniu kosztuje więcej, niż oszczędza jakakolwiek technika dla oczu." },
            ],
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Kto wyłączy wewnętrzny głos, czyta kilka razy szybciej.",
                fact: "Badania ruchów oczu słabo wspierają ten trik, a wewnętrzny głos raczej pomaga w rozumieniu.",
              },
            ],
          },
          {
            t: "p",
            text: "O technikach przeczytasz w artykule o [szybkim czytaniu](/artykuly/szybkie-czytanie), o normach — w tekście o [średniej szybkości czytania](/artykuly/srednia-szybkosc-czytania). Dla wyzwania spróbuj [czytania w lustrze](/gry-logiczne/czytanie-w-lustrze): odwrócony tekst z pytaniami o treść.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Jaka szybkość czytania jest normalna?",
        a: "Według badania IReST dorośli w wieku 18–35 lat czytają polskie teksty na głos średnio w tempie 166 słów na minutę; po cichu zwykle szybciej. Dobra szybkość czytania to taka, przy której nadal rozumiesz i zapamiętujesz tekst.",
      },
      {
        q: "Jak policzyć słowa na minutę?",
        a: "Liczbę słów w tekście dzieli się przez czas czytania w minutach. Tekst ze 150 słów przeczytany w 50 sekund: 150 ÷ 0,83 ≈ 180 słów na minutę.",
      },
      {
        q: "Po co pytania w teście?",
        a: "Samą szybkość łatwo „napompować”, przeglądając tekst. Trzy pytania sprawdzają, czy tekst został naprawdę przeczytany. Rekord zapisuje się tylko przy co najmniej dwóch dobrych odpowiedziach i realistycznym tempie.",
      },
      {
        q: "Czy da się czytać 1000 słów na minutę?",
        a: "Nie z pełnym rozumieniem zwykłego tekstu. Badania pokazują, że powyżej pewnej szybkości rozumienie spada, a bardzo szybkie „czytanie” to w rzeczywistości przeglądanie. Przeglądanie jest przydatne, ale to inna umiejętność.",
      },
      {
        q: "Czy na ekranie czyta się wolniej niż na papierze?",
        a: "W szybkości różnica jest zwykle mała. Częściej widać lekką przewagę papieru w rozumieniu, zwłaszcza przy długich tekstach popularnonaukowych i pod presją czasu.",
      },
    ],
    sources: [
      IREST_2012,
      RAYNER_2016,
      {
        text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
        url: "https://doi.org/10.1016/j.edurev.2018.09.003",
      },
    ],
    download: {
      title: "Gry na czytanie, które trzymają w formie",
      body: "W Brainura są cztery gry na czytanie, od „Zamaskowanego tekstu” po „Czytanie w lustrze”, z pytaniami o rozumienie, i 23 inne krótkie gry na pamięć, uwagę i logikę. Bez reklam.",
    },
    updated: U,
  },
];
