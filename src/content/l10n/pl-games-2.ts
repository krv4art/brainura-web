// Strony gier po polsku, część 2 (02.12.2026). Rdzenie — docs/growth/seo/pages/games/<key>.pl.md.

import type { LocalizedGame } from "./index";
import { PREMIUM, T, shot } from "./pl-games";

const U = "2026-12-02";

export const PL_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Kwartały (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Kwartały",
    blurb: "Japońska łamigłówka Shikaku: podziel siatkę na prostokąty według liczb.",
    page: {
      title: "Shikaku: zasady japońskiej łamigłówki",
      description:
        "Shikaku to japońska łamigłówka logiczna: podziel siatkę na prostokąty o polu równym liczbie w środku. Zasady, triki i poziomy w aplikacji Brainura.",
      h1: "Shikaku: japońska łamigłówka z prostokątami",
      cluster: "Shikaku · japońskie łamigłówki · łamigłówki logiczne",
      lead:
        "Shikaku to japońska łamigłówka logiczna: podziel siatkę na prostokąty tak, żeby każdy zawierał dokładnie jedną liczbę i żeby ta liczba była równa polu prostokąta. Liczy się tylko kratki, reszta to logika. W Brainura gra nazywa się „Kwartały”.",
      howToPlay: [
        { title: "Rysuj", text: "Przeciągnij palcem po siatce, żeby narysować prostokąt." },
        { title: "Po jednej liczbie", text: "W każdym prostokącie jest dokładnie jedna liczba." },
        { title: "Pole = liczba", text: "Liczba kratek jest równa tej liczbie." },
        { title: "Wypełnij wszystko", text: "Pokryj całą siatkę bez dziur i nakładania się. Stuknij prostokąt, żeby go usunąć." },
      ],
      sections: [
        {
          id: "ksztalty",
          h2: "Jakie prostokąty pozwala zbudować każda liczba",
          blocks: [
            {
              t: "table",
              head: ["Liczba", "Możliwe prostokąty", "Jak to pomaga"],
              rows: [
                ["1", "1×1", "Zawsze jedna kratka: rysuj od razu"],
                ["4", "1×4, 2×2, 4×1", "Trzy kształty, często pasuje tylko jeden"],
                ["5, 7 (liczby pierwsze)", "1×5, 5×1 · 1×7, 7×1", "Tylko proste paski: najwyżej dwa kierunki"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Cztery kształty: poczekaj, aż sąsiedzi będą ustaleni"],
              ],
            },
            shot("Kwartały", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "jak-rozwiazac",
          h2: "Jak rozwiązać Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Zacznij od oczywistego", text: "Jedynki i liczby zamknięte w rogu albo między innymi liczbami często mają tylko jeden możliwy kształt." },
                { title: "Patrz na puste kratki", text: "Jeśli do kratki może dosięgnąć tylko prostokąt jednej liczby, należy do niej. To często odblokowuje trudny diagram." },
                { title: "Korzystaj z liczb pierwszych", text: "5 albo 7 to zawsze prosty pasek: sprawdzasz najwyżej dwa kierunki." },
                { title: "Sprawdzaj po każdym ruchu", text: "Każdy prostokąt zabiera możliwości sąsiadom. Zobacz, które liczby obok stały się jednoznaczne." },
              ],
            },
          ],
        },
        {
          id: "lamiglowki-logiczne",
          h2: "Japońskie łamigłówki logiczne: poziomy i pochodzenie",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "pierwsze siatki, dużo podpowiedzi" },
                { value: "10×10", label: "najwyższe siatki, mniej podpowiedzi" },
                { value: "1", label: "rozwiązanie na diagram, bez zgadywania" },
              ],
            },
            {
              t: "p",
              text: "Siatki rosną przez 6×6, 7×7 i 8×8 aż do 9×9 i 10×10. Łamigłówka pochodzi z Japonii, gdzie rozsławiły ją czasopisma z zagadkami; na świecie nazywa się **Shikaku** („dzielenie na kwadraty”), w Brainura — „Kwartały”.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Jakie są zasady Shikaku?", a: "Podziel siatkę na prostokąty tak, żeby każdy zawierał dokładnie jedną liczbę, a jego pole było jej równe. Każda kratka należy do jednego prostokąta." },
        { q: "Czy trzeba zgadywać?", a: "Nie. Każdy diagram w Brainura ma dokładnie jedno rozwiązanie, które znajduje się samą logiką." },
        { q: "Jakie japońskie łamigłówki są podobne do Shikaku?", a: "Do tej samej rodziny łamigłówek liczbowych na siatce należą sudoku i kakuro. Sudoku jest też w Brainura." },
        { q: "Czy „Kwartały” są darmowe?", a: "To gra Premium, w cenie subskrypcji Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Rysowanie w lustrze ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "rysowanie-w-lustrze",
    name: "Rysowanie w lustrze",
    blurb: "Dorysuj drugą połowę obrazka, symetryczną względem osi.",
    page: {
      title: "Rysowanie w lustrze: dorysuj połowę symetryczną",
      description:
        "Gra przestrzenna: dorysuj symetryczną połowę obrazka względem osi, kratka po kratce. Rysowanie symetryczne na siatce — poziomy i wskazówki.",
      h1: "Rysowanie w lustrze: dokończ symetryczny rysunek",
      cluster: "rysowanie symetryczne · symetria osiowa · myślenie przestrzenne",
      lead:
        "Połowa obrazka jest narysowana na siatce. Narysuj drugą połowę: jej dokładne odbicie w lustrze postawionym na przerywanej osi, palcem, kratka po kratce.",
      howToPlay: [
        { title: "Zacznij od osi", text: "Stuknij punkt startowy na przerywanej linii." },
        { title: "Rysuj", text: "Prowadź palec. Linia zostaje prosta, a narożnik utrwala się, gdy zmieniasz kierunek." },
        { title: "Poprawiaj ostrożnie", text: "Powrót po własnej linii ją ściera, ale każdy starty narożnik kosztuje dokładność." },
        { title: "Meta", text: "Dojdź do pierścienia mety i zobacz, jak dokładna jest twoja połowa." },
      ],
      sections: [
        {
          id: "dlaczego-trudne",
          h2: "Dlaczego rysowanie symetryczne jest trudniejsze, niż wygląda",
          blocks: [
            {
              t: "p",
              text: "Lustro zamienia prawo z lewem, ale zostawia górę i dół na miejscu. Ręka chce jednak po prostu skopiować kształt, więc każdy zakręt to mała decyzja: do osi czy od osi? Im dalej linia odchodzi od osi, tym łatwiej zgubić odległość: błąd o jedną kratkę na pierwszym narożniku ciągnie się aż do mety.",
            },
            {
              t: "table",
              head: ["Poziom", "Co widzisz podczas rysowania"],
              rows: [
                ["1–10", "Właściwą drogę jako blady ślad"],
                ["11+", "Nic: rysujesz na ślepo, rozwiązanie pojawia się na mecie"],
                ["Wyżej", "Więcej narożników i więcej oddzielnych części obrazka"],
              ],
            },
            shot("Rysowanie w lustrze", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "symetria",
          h2: "Rysowanie symetryczne na siatce: zasada w trzech wierszach",
          blocks: [
            {
              t: "p",
              text: "Symetria osiowa jest wszędzie: skrzydła motyla, fasady wielu budynków, liść, nasza własna twarz, która jednak nigdy nie jest idealnie symetryczna. Ponieważ widzimy ją ciągle, wydaje się łatwa do odtworzenia. Mózg od razu rozpoznaje symetryczną figurę, ale budowanie jej punkt po punkcie to co innego: trzeba mierzyć odległości i odwracać kierunki w głowie.",
            },
            {
              t: "table",
              head: ["Na wzorze", "W połowie do narysowania"],
              rows: [
                ["Dwie kratki na lewo od osi", "Dwie kratki na prawo od osi"],
                ["Linia w górę w prawo", "Linia w górę w lewo"],
                ["Narożnik u góry", "Narożnik na tej samej wysokości"],
              ],
              note: "Odległości od osi zostają te same, kierunki poziome się odwracają, wysokość się nie zmienia.",
            },
          ],
        },
        {
          id: "wskazowki",
          h2: "Jak dokładnie narysować drugą połowę",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Najpierw przejdź wzrokiem", text: "Rzut oka wzdłuż wzoru przed startem oszczędza późniejszego ścierania." },
                { title: "Licz kratki, nie szacuj", text: "Każdy odbity narożnik jest w tej samej odległości od osi co oryginał." },
                { title: "Narożnik po narożniku", text: "Znajdź kolejny narożnik wzoru, odbij jego położenie i dopiero potem prowadź linię." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "To nie laboratoryjny „test lustrzany”",
              text: "W klasycznym zadaniu laboratoryjnym obrysowuje się figurę, widząc własną rękę tylko w lustrze. Tutaj widzisz rękę normalnie, a odbitą połowę rysujesz samodzielnie.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Co ćwiczy rysowanie w lustrze?", a: "Myślenie przestrzenne: trzymanie kształtu w głowie i jego odwracanie. Przyjemne ćwiczenie właśnie tej umiejętności; obietnic wielkich korzyści dla mózgu badania nie potwierdzają." },
        { q: "Czy to to samo co rysowanie oburącz?", a: "Nie. Rysowanie oburącz to koordynacja dwóch rąk naraz — w Brainura jest do tego osobna gra „Rysowanie oburącz”. Tutaj jedna ręka rysuje symetryczną połowę." },
        { q: "Czy to test lustrzany?", a: "Nie. W klasycznym teście obrysowuje się figurę, patrząc na rękę w lustrze. Tutaj rękę widać normalnie, a odbitą połowę obrazka rysujesz samodzielnie." },
        { q: "Czy gra jest darmowa?", a: "To gra Premium, w cenie subskrypcji Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Odgadnij emocję ─────────────────────────
  {
    key: "read-the-face",
    slug: "mimika-twarzy",
    name: "Odgadnij emocję",
    blurb: "Nazwij emocję na twarzy — od szerokiego uśmiechu po błysk pogardy.",
    page: {
      title: "Mimika twarzy: gra w rozpoznawanie emocji",
      description:
        "Gra „Odgadnij emocję”: rozpoznawaj emocje po mimice twarzy, od szerokiego uśmiechu po pogardę, i ucz się odróżniać te podobne do siebie.",
      h1: "Mimika twarzy: rozpoznawanie emocji",
      cluster: "mimika twarzy · rozpoznawanie emocji · mikroekspresje",
      lead:
        "Zasada jest prosta: pojawia się twarz, a ty nazywasz emocję, którą wyraża. Na wysokich poziomach mimika twarzy staje się subtelniejsza, miga przez ułamek sekundy albo widać tylko oczy.",
      howToPlay: [
        { title: "Patrz", text: "Pojawia się twarz. Stuknij emocję, którą pokazuje." },
        { title: "Odpowiadaj szybko", text: "Im szybsza odpowiedź, tym więcej punktów za twarz." },
        { title: "Ucz się na błędach", text: "Pomyłka? Twarz pokazuje się z pełnym wyrazem, a dobra nazwa się podświetla." },
        { title: "Rośnij", text: "Emocje są coraz subtelniejsze, a odpowiedzi coraz bliższe. Dalej twarz tylko miga, czasem widać tylko oczy." },
      ],
      sections: [
        {
          id: "rozpoznawanie-emocji",
          h2: "Rozpoznawanie emocji: jak odróżnić te podobne",
          blocks: [
            {
              t: "table",
              caption: "Mimika twarzy: na co patrzeć",
              head: ["Emocja", "Oznaki"],
              rows: [
                ["**Radość** (szczera)", "Policzki się unoszą, a wokół oczu pojawiają się zmarszczki. Grzecznościowy uśmiech często zostaje tylko na ustach."],
                ["**Zaskoczenie**", "Brwi unoszą się łukiem, oczy się otwierają, żuchwa opada."],
                ["**Strach**", "Oczy też szeroko otwarte, ale brwi zbliżone, a usta rozciągnięte na boki."],
                ["**Złość**", "Brwi opuszczone i ściągnięte, usta zaciśnięte."],
                ["**Wstręt**", "Nos się marszczy, górna warga się unosi."],
                ["**Pogarda**", "Tylko z jednej strony: jeden kącik ust się napina i unosi."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Strach czy zaskoczenie?",
              text: "Oba szeroko otwierają oczy. Patrz na brwi: uniesione łukiem — zaskoczenie; zbliżone — strach.",
            },
            shot("Odgadnij emocję", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "twarze",
          h2: "Mimika twarzy rysowana przez kod: skąd się biorą twarze",
          blocks: [
            {
              t: "p",
              text: "Twarze rysuje sama aplikacja, na podstawie ruchów mięśni, które składają się na każdy wyraz, według **Facial Action Coding System (FACS)**, systemu używanego przez badaczy. Dzięki temu gra może dokładnie ustawić siłę wyrazu i pokazać tę samą emocję na twarzach w różnym wieku i o różnym wyglądzie.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emocji: sześć klasycznych plus pogarda" },
                { value: "1", label: "z nich widać tylko na połowie twarzy" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "A mikroekspresje?",
              text: "Krótki błysk twarzy na wysokich poziomach przypomina tak zwane mikroekspresje. Ale to ćwiczenie uwagi na twarze, a nie „wykrywacz kłamstw”: z mimiki nie da się wiarygodnie poznać, czy ktoś kłamie.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Czy można nauczyć się lepiej rozpoznawać emocje?", a: "Z praktyką ludzie rozpoznają mimikę w takich zadaniach szybciej i dokładniej. W prawdziwej rozmowie liczą się też kontekst, głos i postawa: traktuj grę jako trening uwagi, a nie test empatii." },
        { q: "Jakie emocje są w grze?", a: "Radość, smutek, złość, strach, zaskoczenie, wstręt i pogarda, w różnej sile." },
        { q: "Czy to test inteligencji emocjonalnej?", a: "Nie. Testy inteligencji emocjonalnej to kwestionariusze o zachowaniach i relacjach. „Odgadnij emocję” to gra w rozpoznawanie mimiki twarzy." },
        { q: "Czy gra jest darmowa?", a: "To gra Premium, w cenie subskrypcji Premium. „Empata”, szybsza gra o przyjemnych i nieprzyjemnych wyrazach twarzy, też należy do Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Śledzenie linii ─────────────────────────
  {
    key: "line-tracing",
    slug: "sledzenie-linii",
    name: "Śledzenie linii",
    blurb: "Prowadź wzrokiem jedną linię w plątaninie i znajdź jej koniec.",
    page: {
      title: "Śledzenie linii: ćwiczenia percepcji wzrokowej",
      description:
        "„Śledzenie linii”: prowadź jedną linię samym wzrokiem przez plątaninę i znajdź, gdzie się kończy. Ćwiczenie percepcji wzrokowej dla dorosłych.",
      h1: "Śledzenie linii wzrokiem",
      cluster: "ćwiczenia percepcji wzrokowej · labirynt linii · śledzenie wzrokowe",
      lead:
        "Po lewej cyfry, po prawej litery, a pośrodku plątanina krzyżujących się linii. Zadanie polega na tym, żeby poprowadzić jedną z nich samym wzrokiem i stuknąć literę, w której się kończy. To nie karta pracy dla przedszkolaka: dziesiątki skrzyżowań i stoper.",
      howToPlay: [
        { title: "Znajdź początek", text: "Pod plątaniną pojawia się cyfra. Znajdź jej linię po lewej." },
        { title: "Prowadź wzrokiem", text: "Śledź linię przez wszystkie skrzyżowania, bez palca." },
        { title: "Stuknij koniec", text: "Stuknij literę, w której kończy się linia." },
        { title: "Rośnij", text: "Na wysokich poziomach jest więcej linii, skrzyżowań i pętli." },
      ],
      sections: [
        {
          id: "skad",
          h2: "Skąd pomysł",
          blocks: [
            {
              t: "p",
              text: "Gra opiera się na **Groffman Visual Tracing Test**, zadaniu śledzenia wzrokowego z badań nad widzeniem i uwagą: prowadzi się wzrokiem linię w plątaninie, bez pomocy palca. Oczy mają zostać na jednej drodze, podczas gdy dziesiątki innych próbują je zwieść.",
            },
            shot("Śledzenie linii", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "wskazowki",
          h2: "Ćwiczenia percepcji wzrokowej: jak nie zgubić linii",
          blocks: [
            {
              t: "ul",
              items: [
                "**Zwolnij na skrzyżowaniach.** Większość błędów powstaje tam, gdzie dwie linie spotykają się pod ostrym kątem. Sprawdź, dokąd idzie twoja linia, zanim ruszysz dalej.",
                "**Bez rąk.** Z palcem jest łatwiej — i właśnie dlatego ta gra jest dla oczu.",
                "**Zgubiona linia? Zacznij od nowa.** Wróć na początek zamiast zgadywać w środku plątaniny.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Inne ćwiczenie tylko dla oczu",
              text: "Tablica Schultego: znajdź liczby od 1 do 25 po kolei widzeniem peryferyjnym.",
              button: "Spróbuj online",
            },
          ],
        },
      ],
      faq: [
        { q: "Co ćwiczy ta gra?", a: "Prowadzenie linii wśród rozpraszaczy angażuje śledzenie wzrokowe i uwagę selektywną. Jak w każdej grze logicznej, poprawiasz się głównie w samej grze." },
        { q: "Dlaczego nie można prowadzić linii palcem?", a: "Z palcem jest dużo łatwiej: trzyma miejsce, gdy oczy błądzą. Sens ćwiczenia polega na tym, żeby drogę trzymał sam wzrok." },
        { q: "Czy to ćwiczenia dla dzieci?", a: "Karty pracy z percepcji wzrokowej dla przedszkolaków ćwiczą coś innego. Ta gra jest dla dorosłych: dziesiątki krzyżujących się linii, pętle i stoper." },
        { q: "Czy „Śledzenie linii” jest darmowe?", a: "Tak, to jedna z darmowych gier Brainura, bez reklam." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji ─────────────────────────
  {
    key: "mathmoji",
    slug: "zagadki-matematyczne-z-obrazkami",
    name: "Mathmoji",
    blurb: "Równania z obrazków: odkryj wartość każdego symbolu i rozwiąż ostatni wiersz.",
    page: {
      title: "Zagadki matematyczne z obrazkami i emoji",
      description:
        "Zagadki matematyczne z obrazkami dla dorosłych: znajdź liczbę za każdym symbolem i rozwiąż ostatnie równanie. Przykład z odpowiedzią i typowe pułapki.",
      h1: "Zagadki matematyczne z obrazkami: gra „Mathmoji”",
      cluster: "zagadki matematyczne z obrazkami · zagadki obrazkowe · równania z emoji",
      lead:
        "Kilka równań, w których zamiast liczb są symbole. Odkryj, ile wart jest każdy obrazek, i rozwiąż ostatni wiersz. Takie zagadki krążą w mediach społecznościowych; w Brainura gra nazywa się „Mathmoji”.",
      howToPlay: [
        { title: "Patrz", text: "Każdy symbol ma określoną wartość liczbową." },
        { title: "Rozwiązuj krok po kroku", text: "Zacznij od równania z jedną niewiadomą, potem podstawiaj." },
        { title: "Odpowiedz", text: "Rozwiąż ostatni wiersz i wybierz dobrą odpowiedź." },
      ],
      sections: [
        {
          id: "przyklad",
          h2: "Zagadki matematyczne z obrazkami: przykład z odpowiedzią",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Jest tylko jeden rodzaj symbolu, więc jabłko jest warte **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + dwa banany = 18, więc banan jest wart **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metoda",
          h2: "Metoda w czterech krokach",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Znajdź najprostszy wiersz", text: "Taki z jednym rodzajem symbolu albo z dwoma, z których jeden już znasz." },
                { title: "Zapisz wartość", text: "W pamięci albo na kartce: 🍎 = 10. Nie ufaj wrażeniu." },
                { title: "Podstaw", text: "Wstaw znalezioną wartość do pozostałych wierszy: każdy ma teraz o jedną niewiadomą mniej." },
                { title: "Przeczytaj ostatni wiersz jeszcze raz", text: "Sprawdź znaki, liczbę symboli i o co pytają, zanim wybierzesz odpowiedź." },
              ],
            },
            {
              t: "p",
              text: "To ta sama metoda co przy układach równań w szkole, tylko z owocami i zwierzętami zamiast x i y. Kto trzyma się jej po kolei, myli się dużo rzadziej niż ktoś, kto zgaduje na oko.",
            },
          ],
        },
        {
          id: "pulapki",
          h2: "Jak nie wpaść w pułapki",
          blocks: [
            {
              t: "p",
              text: "Złe odpowiedzi nie są przypadkowe: biorą się z typowych błędów. Zbyt łatwą odpowiedź warto sprawdzić jeszcze raz:",
            },
            {
              t: "ul",
              items: [
                "**zamieniony znak**: + przeczytany jako −;",
                "**zapomniany czynnik**: symbol policzony raz zamiast dwa;",
                "odpowiedź **o jeden większa albo mniejsza**;",
                "**zamienione wartości** dwóch symboli.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "W niektórych diagramach pytanie jest odwrócone: chodzi o wartość symbolu albo o brakujący znak w równaniu. Najpierw przeczytaj, o co pytają, potem licz.",
            },
          ],
        },
        {
          id: "media",
          h2: "Dlaczego takie zagadki krążą w sieci",
          blocks: [
            {
              t: "p",
              text: "Takie zagadki obrazkowe wyglądają na żart, ale to prawdziwa algebra: każdy symbol to zmienna, a rozwiązanie to to samo podstawianie co w szkole. Proste obrazki i podchwytliwy ostatni wiersz — dlatego się je udostępnia i kłóci o odpowiedź.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Czy trzeba być dobrym z matematyki?", a: "Nie. Rachunki są proste, trudność tkwi w uważnym czytaniu i logice krok po kroku." },
        { q: "Czy to zagadki obrazkowe dla dzieci?", a: "Pierwsze poziomy przejdzie każdy, ale dalej podchwytliwe diagramy są dla dorosłych: pułapki w odpowiedziach i odwrócone pytania." },
        { q: "Czy „Mathmoji” jest darmowe?", a: "To gra Premium, w cenie subskrypcji Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matematyczny wąż ─────────────────────────
  {
    key: "math-snake",
    slug: "matematyczny-waz",
    name: "Matematyczny wąż",
    blurb: "Prowadź węża do dobrego wyniku: zła liczba kończy grę.",
    page: {
      title: "Matematyczny wąż: zjedz dobry wynik",
      description:
        "Matematyczny wąż to gra w węża z działaniami: prowadź go do dobrego wyniku, a zła liczba kończy partię. Zasady i wskazówki do gry matematycznej online.",
      h1: "Matematyczny wąż: gra w węża z działaniami",
      cluster: "matematyczny wąż · gra w węża · gry matematyczne online",
      lead:
        "To klasyczna gra w węża z jedną zmianą: nad planszą jest działanie, a wąż musi zjeść dobry wynik. Ugryzienie złej liczby kończy partię.",
      howToPlay: [
        { title: "Licz", text: "Rozwiąż działanie w dymku." },
        { title: "Prowadź", text: "Klawiszami kierunku prowadzisz węża do dobrego wyniku." },
        { title: "Zero błędów", text: "Zła liczba od razu kończy partię." },
        { title: "Rośnij", text: "Każda dobra odpowiedź to nowe działanie i dłuższy wąż. Krawędzie przenoszą na drugą stronę, ale gryźć własnego ogona nie wolno." },
      ],
      sections: [
        {
          id: "gra-w-weza",
          h2: "Matematyczny wąż, czyli gra w węża z liczeniem",
          blocks: [
            {
              t: "p",
              text: "Gra zmusza do liczenia i planowania trasy jednocześnie. Zatrzymać się i pomyśleć się nie da: wąż ciągle się porusza, więc odpowiedź musi przyjść, gdy już nim kierujesz. Dalej działania robią się trudniejsze, a wąż szybszy i dłuższy.",
            },
            {
              t: "p",
              text: "Dlatego częściej myli się tu trasę niż rachunek: szukając wyniku, trzeba wiedzieć, gdzie są głowa i ogon i która droga do dobrej liczby jest jeszcze wolna. Liczenie w pamięci i planowanie walczą o tę samą uwagę.",
            },
            {
              t: "compare",
              good: { title: "Do naprawienia", items: ["Zły zakręt", "Długi objazd", "Przejście przez krawędź"] },
              bad: { title: "Koniec gry", items: ["Zjedzenie złej liczby", "Ugryzienie własnego ogona"] },
            },
            shot("Matematyczny wąż", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "wskazowki",
          h2: "Gry matematyczne online: wskazówki do węża",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Najpierw licz, potem kieruj", text: "Zły zakręt da się poprawić, złej liczby nie." },
                { title: "Korzystaj z krawędzi", text: "Wyjście z jednej strony i wejście z drugiej to często najkrótsza droga." },
                { title: "Uważaj na ogon", text: "Gdy wąż rośnie, układaj zakręty tak, żeby zostało miejsce na następny." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Gra Premium",
              text: "Gry Premium są w cenie subskrypcji Premium. Dobrym punktem wyjścia jest „Szybka matematyka”, darmowy trening liczenia w pamięci.",
            },
          ],
        },
      ],
      faq: [
        { q: "Jaka matematyka jest w wężu?", a: "Szybkie liczenie w pamięci, które robi się trudniejsze w miarę gry." },
        { q: "Czym różni się od zwykłej gry w węża?", a: "Sterowanie jest to samo, ale jest tylko jedno dobre „jedzenie”: poprawny wynik działania. Każda inna liczba kończy partię, więc najpierw licz, potem kieruj." },
        { q: "Czy matematyczny wąż jest darmowy?", a: "To gra Premium, w cenie subskrypcji Premium. Darmowa alternatywa to „Szybka matematyka”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Czytanie w lustrze ─────────────────────────
  {
    key: "mirror-reading",
    slug: "czytanie-w-lustrze",
    name: "Czytanie w lustrze",
    blurb: "Przeczytaj tekst odbity w lustrze i odpowiedz na pytanie.",
    page: {
      title: "Czytanie w lustrze: jak czytać pismo lustrzane",
      description:
        "Krótki tekst odbity w lustrze albo do góry nogami, a potem pytanie. Dlaczego pismo lustrzane trudno się czyta i jak czytać je szybciej.",
      h1: "Czytanie w lustrze: tekst odbity i odwrócony",
      cluster: "czytanie w lustrze · pismo lustrzane · czytanie od tyłu",
      lead:
        "Krótki tekst jest zapisany odwrotnie, jak widziany w lustrze. Przeczytaj go, zanim skończy się czas, i odpowiedz na pytanie. Gra ma siostrę, „Czytanie do góry nogami”, w której tekst jest odwrócony.",
      howToPlay: [
        { title: "Czytaj", text: "Uważnie przeczytaj odbity tekst. Masz tyle czasu, ile pozwala twój poziom." },
        { title: "Odpowiedz", text: "Odpowiedz na pytanie o przeczytany tekst." },
        { title: "Rośnij", text: "Na wysokich poziomach część słów blednie, litery się zbliżają, a tekst się przechyla." },
      ],
      sections: [
        {
          id: "dlaczego-trudne",
          h2: "Dlaczego czytanie od tyłu jest trudne",
          blocks: [
            { t: "p", text: "Wprawny czytelnik rozpoznaje całe słowo jednym spojrzeniem. Gdy odbijesz tekst, ten skrót się sypie:" },
            {
              t: "ul",
              items: [
                "litery jak **b** i **d**, **p** i **q** zamieniają się w siebie;",
                "znajome kształty słów znikają;",
                "oczy muszą iść od prawej do lewej.",
              ],
            },
            {
              t: "p",
              text: "Zwalniasz i czytasz niemal litera po literze, a potem przyspieszasz, gdy odbite kształty stają się znajome. Ponieważ po tekście są pytania, samo odszyfrowanie nie wystarczy: treść trzeba zapamiętać, gdy uwaga jest na literach.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Spróbuj bez aplikacji",
              text: "Napisz na kartce swoje imię i nazwisko, przyłóż kartkę zapisaną stroną do szyby albo przytrzymaj ją przed lustrem i przeczytaj odbicie na głos. Potem zrób to samo z dłuższym zdaniem. Zwykle pierwsze słowo idzie opornie, a po kilkunastu sekundach oko zaczyna łapać odbite kształty liter — dokładnie to, co trenuje gra, tylko w wersji domowej.",
            },
            shot("Czytanie w lustrze", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "pismo-lustrzane",
          h2: "Pismo lustrzane: od Leonarda da Vinci do tej gry",
          blocks: [
            {
              t: "quote",
              text: "Najsłynniejszym mistrzem pisma lustrzanego był Leonardo da Vinci: wypełniał notatniki odbitym pismem, od prawej do lewej.",
            },
            {
              t: "table",
              head: ["Gra", "Jak obrócony jest tekst", "Dostęp"],
              rows: [
                ["**Czytanie do góry nogami**", "Do góry nogami", "Za darmo"],
                ["**Ta gra**", "Odbity od lewej do prawej", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "U dzieci, które uczą się pisać, odwracanie liter i pismo lustrzane zdarzają się często i zwykle mijają z czasem. Jeśli to niepokoi, warto porozmawiać ze specjalistą (logopedą, pedagogiem) — ta gra nic o tym nie mówi.",
            },
          ],
        },
        {
          id: "wskazowki",
          h2: "Jak szybciej czytać tekst odbity",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Zacznij od prawej", text: "Znajdź początek wiersza i czytaj blokami po dwa, trzy słowa." },
                { title: "Opieraj się na sensie", text: "Gdy temat jest jasny, wiele słów odgadniesz po pierwszych literach." },
                { title: "Nie wracaj", text: "Idź dalej: pytania dotyczą sedna, a nie każdego słowa." },
              ],
            },
            {
              t: "cta",
              href: T.reading,
              title: "A jak szybko czytasz zwykły tekst?",
              text: "Zrób darmowy test szybkości czytania: słowa na minutę i sprawdzenie rozumienia.",
              button: "Do testu",
            },
          ],
        },
      ],
      faq: [
        { q: "Czy warto ćwiczyć takie czytanie?", a: "To zabawny sposób, żeby znów utrudnić umiejętność, która stała się automatyczna, i z praktyką czytasz szybciej. Dowodów, że poprawia czytanie albo myślenie w ogóle, nie ma: traktuj to jako wyzwanie." },
        { q: "Czym różni się od pisma lustrzanego?", a: "To dwie strony tego samego: w piśmie lustrzanym pisze się odbitym pismem, jak Leonardo; tutaj czytasz taki tekst." },
        { q: "Czy czytanie od tyłu to to samo?", a: "Prawie. Czytanie od tyłu to zwykle czytanie słów od końca; tutaj cały tekst jest odbity jak w lustrze, więc odwrócone są też same litery." },
        { q: "Czy gry na czytanie są darmowe?", a: "„Czytanie do góry nogami” jest darmowe, a ta gra należy do Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Test Bourdona ─────────────────────────
  {
    key: "bourdon-test",
    slug: "test-bourdona",
    name: "Test Bourdona",
    blurb: "Test skreśleń Bourdona jako gra: znajdź i policz wszystkie cele na siatce.",
    page: {
      title: "Test Bourdona: test uwagi w formie gry",
      description:
        "Test Bourdona jako gra na uwagę: policz litery, cyfry, oczka kostki albo konstelacje na siatce. Skąd się wziął i jak uniknąć błędów.",
      h1: "Test Bourdona: klasyczny test uwagi jako gra",
      cluster: "test uwagi · test skreśleń · gra na koncentrację uwagi",
      lead:
        "To klasyczny test uwagi w formie gry: w Brainura masz siatkę pełną znaków i jeden cel. Przejrzyj siatkę uważnie, policz każde wystąpienie celu i wybierz dobrą liczbę, zanim skończy się czas.",
      howToPlay: [
        { title: "Spójrz na cel", text: "Nad siatką jest litera, cyfra, oczka kostki albo konstelacja." },
        { title: "Przeglądaj i licz", text: "Policz każde wystąpienie celu na siatce." },
        { title: "Wybierz liczbę", text: "Wybierz dobrą sumę spośród odpowiedzi." },
        { title: "Zdąż", text: "Odpowiedz, zanim skończy się czas. Na wysokich poziomach siatki są gęstsze, a znaki bardziej podobne." },
      ],
      sections: [
        {
          id: "tryby",
          h2: "Cztery tryby",
          blocks: [
            {
              t: "table",
              head: ["Tryb", "Co liczysz", "Gdzie jest trudność"],
              rows: [
                ["**Litery**", "Literę-cel", "Podobne litery, jak b i d"],
                ["**Cyfry**", "Cyfrę-cel", "Podobne cyfry, jak 6 i 9"],
                ["**Oczka kostki**", "Jedną ściankę kostki", "Odróżnić na oko pięć oczek od sześciu"],
                ["**Konstelacje**", "Układ gwiazd", "Wzory zamiast znaków"],
              ],
            },
            shot("Test Bourdona", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "co-to-jest",
          h2: "Co to jest test Bourdona?",
          blocks: [
            {
              t: "p",
              text: "Zadanie wywodzi się od francuskiego psychologa **Benjamina Bourdona**, który pod koniec XIX wieku opisał próbę opartą na skreślaniu liter. Jej warianty, **testy skreśleń**, wciąż służą w psychologii do obserwowania trwałości i wybiórczości uwagi: jak równo ktoś przegląda materiał, nie pomijając celów i nie zaznaczając złych.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Gra, a nie diagnoza",
              text: "W poradni to narzędzie oceny z rygorystyczną procedurą. Tutaj to gra treningowa dla dorosłych: jako test uwagi jej wynik nic nie znaczy.",
            },
          ],
        },
        {
          id: "test-skreslen",
          h2: "Test skreśleń i jego rodzina: od liter do d2",
          blocks: [
            {
              t: "p",
              text: "Po Bourdonie powstało wiele podobnych zadań. Wszystkie mają tę samą budowę: dużo materiału do przejrzenia, nieliczne cele ukryte wśród podobnych znaków i upływający czas. Zmienia się głównie materiał, na który się patrzy.",
            },
            {
              t: "table",
              head: ["Zadanie", "Czego się szuka"],
              rows: [
                ["**Skreślanie liter**", "Jednej albo dwóch liter w wierszach drukowanych liter"],
                ["**Pierścienie Landolta**", "Pierścieni z przerwą w określonym kierunku"],
                ["**Test d2**", "Litery d z dwiema kreskami wśród d i p z inną liczbą kresek"],
                ["**Ta gra**", "Liter, cyfr, oczek kostki albo konstelacji — liczonych zamiast skreślanych"],
              ],
              note: "W psychologii te zadania prowadzi się według ścisłych zasad; w grze służą tylko do ćwiczenia.",
            },
          ],
        },
        {
          id: "bez-bledow",
          h2: "Jak przejść test uwagi bez błędów",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Trzymaj się porządku", text: "Wiersz po wierszu, jak przy czytaniu. Skoki po siatce to pierwsza przyczyna pominięć i podwójnego liczenia." },
                { title: "Licz po drodze", text: "Prowadź licznik na bieżąco, zamiast chcieć zobaczyć sumę jednym spojrzeniem." },
                { title: "Sprawdzaj podobne", text: "Szybkie drugie spojrzenie kosztuje mniej niż zła odpowiedź." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Inne klasyczne ćwiczenie uwagi",
              text: "Test Stroopa: wskaż kolor, a nie słowo, i zmierz swój efekt interferencji.",
              button: "Spróbuj online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Co mierzy test skreśleń?", a: "Trwałość i wybiórczość uwagi: zdolność długiego i dokładnego szukania celu wśród rozpraszających znaków. Wersja w formie gry służy do ćwiczenia, a nie do oceny." },
        { q: "Czy test Bourdona i test skreśleń to to samo?", a: "Test Bourdona to najbardziej znany wariant testów skreśleń. Są też inne, na przykład z pierścieniami Landolta albo test d2." },
        { q: "Czy ta gra jest darmowa?", a: "To gra Premium, w cenie subskrypcji Premium." },
      ],
      updated: U,
    },
  },
];
