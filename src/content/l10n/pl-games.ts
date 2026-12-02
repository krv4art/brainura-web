// Strony gier po polsku (02.12.2026, ten sam zestaw co EN/FR). Rdzenie — docs/growth/seo/pages/games/<key>.pl.md.
// Mechanika ze stron angielskich (sprawdzona w kodzie aplikacji). Nazwy gier jak w aplikacji
// (lib/models/brain_training/exercise_names/pl.dart). Forma „ty”.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-02";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Nazwa gry to często główna fraza: nie powtarzamy jej w alt/podpisie, na krótkich stronach robi się z tego spam.
  alt: "Zrzut ekranu gry w aplikacji Brainura",
  caption: "Tak wygląda gra w aplikacji Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять польский интерфейс (capture_web.py --lang pl).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Gra Premium",
  text: "Gry Premium są w cenie subskrypcji Premium.",
};

/** Polskie adresy testów. */
export const T = {
  memory: "/testy-kognitywne/test-pamieci",
  reaction: "/testy-kognitywne/test-reakcji",
  schulte: "/testy-kognitywne/tablica-schultego",
  stroop: "/testy-kognitywne/test-stroopa",
  reading: "/testy-kognitywne/test-szybkosci-czytania",
};

export const PL_GAMES: LocalizedGame[] = [
  // ───────────────────────── Krzyżówka matematyczna ─────────────────────────
  {
    key: "math-cross",
    slug: "krzyzowka-matematyczna",
    name: "Krzyżówka matematyczna",
    blurb: "Wstaw liczby tak, żeby zgadzały się wszystkie działania w wierszach i kolumnach.",
    page: {
      title: "Krzyżówka matematyczna: zasady i triki",
      description:
        "Krzyżówka matematyczna dla dorosłych: wstaw liczby z puli tak, żeby wszystkie działania się zgadzały. Zasady, kolejność liczenia, triki i poziomy.",
      h1: "Krzyżówka matematyczna: zasady i triki",
      cluster: "krzyżówka matematyczna · łamigłówki matematyczne · zagadki matematyczne dla dorosłych",
      lead:
        "Krzyżówka matematyczna to krzyżówka z działań: każdy wiersz i każda kolumna to rachunek, a liczby z puli trzeba wstawić w puste pola tak, żeby wszystkie równania się zgadzały. Każdej liczby z puli używasz dokładnie raz.",
      howToPlay: [
        { title: "Spójrz na siatkę", text: "Każdy wiersz i każda kolumna to działanie." },
        { title: "Wstaw liczbę", text: "Stuknij liczbę w puli, a potem puste pole." },
        { title: "Każda liczba raz", text: "Stuknij wstawioną liczbę, żeby ją usunąć. Błędna liczba wraca do puli." },
        { title: "Od lewej do prawej", text: "Działania czyta się od lewej do prawej i z góry na dół, bez pierwszeństwa mnożenia." },
      ],
      sections: [
        {
          id: "przyklad",
          h2: "Przykład rozwiązany krok po kroku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Wiersz: □ + 4 = 9", text: "Brakuje tylko jednej liczby i od razu ją widać: 9 − 4 = **5**." },
                { title: "Kolumna: 5 × □ = 15", text: "Piątka już stoi na skrzyżowaniu, więc w puste pole idzie **3**." },
                { title: "Sprawdź pulę", text: "Jeśli w puli jest tylko jedna trójka, pole jest gotowe i przechodzisz do pozostałych liczb." },
              ],
            },
            { t: "p", text: "Na stronie w krzyżówkę się nie gra: gra jest w aplikacji Brainura, a tutaj znajdziesz zasady i triki." },
          ],
        },
        {
          id: "co-cwiczy",
          h2: "Łamigłówki matematyczne dla dorosłych: co ćwiczy ta gra",
          blocks: [
            {
              t: "p",
              text: "Mało liczenia, dużo dopasowywania: każda liczba musi pasować do dwóch działań naraz, w wierszu i w kolumnie. Ciągle przechodzisz od liczenia do sprawdzania, pamiętając, które liczby z puli są już zużyte.",
            },
            {
              t: "compare",
              good: { title: "Co wciąga", items: ["Nie tylko liczyć, ale wybrać właściwą liczbę", "Skrzyżowania działań to podpowiedzi", "Błędy widać od razu: liczba wraca"] },
              bad: { title: "Czego się nie spodziewać", items: ["Słupków jak w szkole", "Zgadywanie nie pomaga: pula jest ograniczona", "Łatwych zwycięstw na wysokich poziomach"] },
            },
          ],
        },
        {
          id: "kolejnosc",
          h2: "Zasada, która zaskakuje",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Bez kolejności działań",
              text: "Każde działanie liczy się ściśle w kolejności zapisu: **3 + 4 × 2 = 14**, bo 3 + 4 = 7, a potem 7 × 2 = 14.",
            },
            shot("Krzyżówka matematyczna", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "poziomy",
          h2: "Jak rosną poziomy",
          blocks: [
            {
              t: "table",
              head: ["Poziom", "Działania"],
              rows: [
                ["1–4", "Dodawanie"],
                ["5–12", "+ odejmowanie"],
                ["13–24", "+ mnożenie"],
                ["od 25", "+ dzielenie"],
              ],
            },
            { t: "p", text: "Siatki rosną **od 7 do 14 działań**: więcej pustych pól, większe liczby i dłuższe łańcuchy rachunków." },
          ],
        },
        {
          id: "jak-rozwiazac",
          h2: "Jak rozwiązać krzyżówkę liczbową",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Zacznij od pojedynczego pola", text: "W działaniu, w którym brakuje tylko jednej liczby, pole oblicza się wprost." },
                { title: "Korzystaj z puli", text: "Każda liczba występuje raz. Jeśli do pola pasuje tylko jedna liczba z puli, wstaw ją: znika z pozostałych." },
                { title: "Skrzyżowania to klucz", text: "Liczba na przecięciu dwóch działań musi pasować i w wierszu, i w kolumnie." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Co to jest krzyżówka matematyczna?", a: "Siatka, w której wiersze i kolumny tworzą działania zamiast słów. Brakujące liczby trzeba wstawić tak, żeby każde równanie było prawdziwe." },
        { q: "Jak rozwiązać krzyżówkę matematyczną?", a: "Zacznij od działań, w których brakuje tylko jednej liczby, a potem porównuj z pulą: każdej liczby używa się raz. Skrzyżowania dwóch działań pomagają odrzucić złych kandydatów." },
        { q: "Dlaczego tutaj 3 + 4 × 2 to 14?", a: "Każde działanie w siatce liczy się ściśle od lewej do prawej, bez pierwszeństwa: najpierw 3 + 4 = 7, potem 7 × 2 = 14." },
        { q: "Czy krzyżówka matematyczna jest darmowa?", a: "To gra Premium, w cenie subskrypcji Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Łączenie liczb) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "gra-2048",
    name: "Łączenie liczb",
    blurb: "Przesuwaj kafelki, łącz takie same liczby i dojdź jak najwyżej.",
    page: {
      title: "Gra 2048 online: zasady, strategia i triki",
      description:
        "Gra 2048 online: jak grać, jak łączyć kafelki i strategia rogu na wygraną. „Łączenie liczb” w Brainura — bez limitu czasu i bez reklam.",
      h1: "Gra 2048 online: zasady, strategia, rekord",
      cluster: "gra 2048 · 2048 online · 2048 strategia",
      lead:
        "W grze 2048 przesuwasz wszystkie kafelki naraz, takie same liczby łączą się w swoją sumę, a celem jest jak największy kafelek, zanim plansza się zapełni. Najważniejsza strategia jest prosta: trzymaj największy kafelek w rogu.",
      howToPlay: [
        { title: "Przesuwaj", text: "Strzałkami przesuwasz wszystkie kafelki naraz w jednym kierunku." },
        { title: "Łącz", text: "Dwa takie same kafelki, które się zderzą, stają się jednym o podwójnej wartości: 2 + 2 = 4, 4 + 4 = 8 i tak dalej." },
        { title: "Nowy kafelek", text: "Po każdym ruchu w pustym polu pojawia się mały nowy kafelek." },
        { title: "Coraz wyżej", text: "Gra kończy się, gdy żaden ruch nie zmienia już planszy. Wynik to twój największy kafelek." },
      ],
      sections: [
        {
          id: "punkty",
          h2: "2048 online w Brainura: punkty i gwiazdki",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "kafelek za ★" },
                { value: "512", label: "kafelek za ★★" },
                { value: "1024", label: "kafelek za ★★★" },
              ],
            },
            {
              t: "p",
              text: "W 2048 w Brainura nie ma poziomów: każda partia to ta sama łamigłówka, a trudność bierze się z planszy. **Nie ma limitu czasu ani ruchów**, więc „Łączenie liczb” to spokojna gra wśród gier Brainura. Nagradza planowanie kilku ruchów do przodu, a nie szybki refleks.",
            },
            shot("Łączenie liczb", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategia",
          h2: "2048 strategia: jak wygrać",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Wybierz róg", text: "Trzymaj w nim największy kafelek. Prawie każda dobra partia buduje się wokół rogu, z dużymi liczbami wzdłuż jednej krawędzi." },
                { title: "Graj na dwa, trzy kierunki", text: "Czasem trzeba ruszyć się z rogu: wtedy mały kafelek może zająć miejsce dużego." },
                { title: "Trzymaj krawędź pełną", text: "Jeśli rząd dużych kafelków jest zawsze pełny, ruchy w bok nie psują porządku." },
                { title: "Łącz małe wcześnie", text: "Rozrzucone dwójki i czwórki szybko zapełniają planszę i kończą grę." },
              ],
            },
            {
              t: "compare",
              good: { title: "Rób", items: ["Buduj malejący rząd wzdłuż krawędzi", "Myśl ruch do przodu przed każdym przesunięciem", "Porządkuj małe kafelki wcześnie"] },
              bad: { title: "Unikaj", items: ["Przesuwania we wszystkie cztery strony", "Wyciągania dużego kafelka z rogu", "Gromadzenia małych kafelków"] },
            },
          ],
        },
        {
          id: "przyklad",
          h2: "Jak łączą się kafelki: przykładowy ruch",
          blocks: [
            {
              t: "table",
              head: ["Ruch", "Rząd na planszy", "Co się dzieje"],
              rows: [
                ["Start", "2 · 2 · 4 · 8", "Cztery kafelki w rzędzie"],
                ["W lewo", "4 · 4 · 8 · —", "Dwie dwójki stają się czwórką, reszta się przesuwa"],
                ["Znów w lewo", "8 · 8 · — · —", "Dwie czwórki stają się ósemką"],
                ["Znów w lewo", "16 · — · — · —", "Dwie ósemki stają się szesnastką"],
              ],
              note: "W jednym ruchu kafelek łączy się najwyżej raz, dlatego łańcuch wymaga trzech ruchów.",
            },
          ],
        },
        {
          id: "historia",
          h2: "Skąd się wzięła gra 2048",
          blocks: [
            {
              t: "p",
              text: "Gry z łączącymi się kafelkami stały się bardzo popularne w 2014 roku, po otwartoźródłowej grze przeglądarkowej z celem w postaci kafelka 2048, inspirowanej wcześniejszymi grami na telefon. Zasad uczysz się w kilka sekund, a planowanie okazuje się zaskakująco głębokie.",
            },
          ],
        },
      ],
      faq: [
        { q: "Czy „Łączenie liczb” to to samo co 2048?", a: "Zasady są te same: przesuwać, łączyć takie same liczby i nie dać się zapełnić planszy. W Brainura gwiazdki dostajesz za kafelki 256, 512 i 1024, a nie tylko za 2048." },
        { q: "Czy jest limit czasu?", a: "Nie. Ani limitu czasu, ani ruchów: nad każdym ruchem możesz pomyśleć spokojnie." },
        { q: "Jak wygrać w 2048 i jaka strategia jest najlepsza?", a: "Trzymaj największy kafelek w rogu, buduj wzdłuż tej krawędzi malejący rząd i unikaj ruchów, które wyciągają duży kafelek z rogu." },
        { q: "Co ćwiczy gra 2048?", a: "Planowanie kilku ruchów naprzód i uwagę na planszy. Jak w każdej łamigłówce, efekt zostaje głównie w samej grze: danych o korzyściach dla codziennych umiejętności prawie nie ma." },
        { q: "Czy gra jest darmowa?", a: "Tak, „Łączenie liczb” w Brainura jest darmowe i bez reklam. A na tej stronie możesz zagrać w 2048 online od razu." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "zasady-sudoku",
    name: "Sudoku",
    blurb: "Klasyczne 9×9, sudoku diagonalne i parzyste-nieparzyste, bez reklam.",
    page: {
      title: "Zasady sudoku i jak rozwiązać sudoku: 3 triki",
      description:
        "Zasady sudoku, trzy najprzydatniejsze techniki rozwiązywania i poziomy. Sudoku w Brainura bez reklam: klasyczne, diagonalne i parzyste-nieparzyste, z notatkami.",
      h1: "Zasady sudoku i trzy triki, które się liczą",
      cluster: "zasady sudoku · jak rozwiązać sudoku · sudoku diagonalne",
      lead:
        "Zasady sudoku są proste: wypełnij każdy wiersz, każdą kolumnę i każdy kwadrat 3×3 cyframi od 1 do 9, bez powtórzeń. Zacznij od pól, w których pasuje tylko jedna cyfra, a potem szukaj cyfr, które mają w kwadracie jedno wolne miejsce — tak rozwiążesz większość diagramów.",
      howToPlay: [
        { title: "Wypełnij diagram", text: "W każdym wierszu, kolumnie i kwadracie 3×3 są cyfry od 1 do 9." },
        { title: "Bez powtórzeń", text: "Cyfra nie może się powtórzyć ani w wierszu, ani w kolumnie, ani w kwadracie." },
        { title: "Jak wolisz", text: "Najpierw pole, potem cyfra, albo najpierw cyfra, potem pola. Klawiatura cyfr jest tuż pod diagramem." },
        { title: "Notatki i cofanie", text: "Zapisuj kandydatów i cofaj dowolny ruch. Błędna cyfra znika z diagramu." },
      ],
      sections: [
        {
          id: "techniki",
          h2: "Jak rozwiązać sudoku: trzy techniki, które warto znać",
          blocks: [
            {
              t: "table",
              head: ["Technika", "Na czym polega"],
              rows: [
                ["**Ukryta pojedynka**", "Patrz na jedną cyfrę naraz. Jeśli 7 może w kwadracie stać tylko w jednym polu, idzie tam, nawet jeśli to pole ma innych kandydatów."],
                ["**Naga pojedynka**", "Jeśli w polu została tylko jedna możliwa cyfra, wpisz ją."],
                ["**Para**", "Dwa pola w wierszu, do których pasują tylko te same dwie cyfry: te cyfry wykreślasz z pozostałych pól wiersza."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Triki do wariantów",
              text: "W sudoku diagonalnym przekątne to dwa dodatkowe „wiersze”: sprawdzaj je tak samo. W sudoku parzystym-nieparzystym znak „parzysta” albo „nieparzysta” zmniejsza o połowę liczbę kandydatów w polu, zanim w ogóle zaczniesz.",
            },
          ],
        },
        {
          id: "poziomy",
          h2: "Zasady sudoku w wariantach: od łatwego do diagonalnego",
          blocks: [
            {
              t: "table",
              head: ["Poziom", "Diagram", "Co się zmienia"],
              rows: [
                ["1–10", "Klasyczne", "46 podanych cyfr, bez limitu czasu: wystarczy uważne czytanie"],
                ["11–30", "Klasyczne", "Mniej podanych cyfr, pojawia się limit czasu"],
                ["31–50", "**Sudoku diagonalne**", "Także dwie główne przekątne zawierają cyfry od 1 do 9"],
                ["od 51", "**Sudoku parzyste-nieparzyste**", "Każde puste pole jest oznaczone jako parzyste albo nieparzyste"],
                ["Najwyższe", "Mieszane", "Tryby na zmianę, niewiele ponad dwadzieścia podanych cyfr"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklam, żadnych" },
                { value: "1", label: "rozwiązanie na diagram, do znalezienia logiką" },
                { value: "Za darmo", label: "jedna z 13 darmowych gier" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "po-co",
          h2: "Co daje codzienne sudoku",
          blocks: [
            {
              t: "p",
              text: "Sudoku nie wymaga liczenia, tylko logiki: każda wpisana cyfra to mała dedukcja. Spokojny i wciągający sposób na kilka minut skupienia. Jak w każdej łamigłówce, efekt zostaje głównie w samym sudoku; przeniesienie na inne umiejętności nie jest udowodnione. A jeśli szukasz aplikacji z sudoku bez reklam i z notatkami, Brainura ją ma.",
            },
          ],
        },
      ],
      faq: [
        { q: "Jakie są zasady sudoku?", a: "Diagram 9×9 dzieli się na dziewięć kwadratów 3×3. W każdym wierszu, każdej kolumnie i każdym kwadracie każda cyfra od 1 do 9 ma wystąpić dokładnie raz." },
        { q: "Jak szybko rozwiązać sudoku?", a: "Najpierw wpisz wszystkie pola z jednym kandydatem, potem szukaj ukrytych pojedynek, cyfra po cyfrze. Notatki zwalniają z pamiętania kandydatów, a przycisk cofania zabiera strach przed błędem." },
        { q: "Czy jest aplikacja z sudoku bez reklam?", a: "Brainura nie ma reklam. Sudoku jest darmowe, podobnie jak 12 innych gier; Premium odblokowuje resztę z 26 gier." },
        { q: "Co to jest sudoku diagonalne?", a: "Wariant, w którym oprócz wierszy, kolumn i kwadratów także dwie główne przekątne zawierają każdą cyfrę od 1 do 9 tylko raz." },
        { q: "Czy każde sudoku ma jedno rozwiązanie?", a: "Tak, każdy diagram ma dokładnie jedno rozwiązanie i znajduje się je logiką." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Grupy słów (gra w skojarzenia) ─────────────────────────
  {
    key: "word-groups",
    slug: "gra-w-skojarzenia",
    name: "Grupy słów",
    blurb: "Podziel słowa na planszy na ukryte grupy znaczeniowe.",
    page: {
      title: "Gra w skojarzenia: znajdź ukryte grupy słów",
      description:
        "„Grupy słów” w Brainura: podziel słowa na ukryte grupy. Słowa-pułapki pasują do dwóch grup. Zasady i wskazówki, jak rozwiązać planszę.",
      h1: "Gra w skojarzenia: znajdź ukryte grupy",
      cluster: "gra w skojarzenia · skojarzenia słowne · grupowanie słów",
      lead:
        "W tej grze w skojarzenia każde słowo na planszy należy do jednej ukrytej grupy, a twoim zadaniem jest znaleźć je wszystkie. Haczyk: niektóre słowa wyglądają, jakby pasowały do dwóch grup naraz.",
      howToPlay: [
        { title: "Spójrz na planszę", text: "Każde słowo należy do jednej ukrytej grupy." },
        { title: "Wybierz grupę", text: "Stukaj słowa jednej grupy. Grupa się zamyka, gdy wybierzesz ostatnie słowo." },
        { title: "Pomyłka?", text: "Zły wybór mignie na czerwono i się wyczyści." },
        { title: "Wyższe poziomy", text: "Dalej pojawiają się dodatkowe słowa bez grupy, bliższe kategorie i limit czasu." },
      ],
      sections: [
        {
          id: "trudnosc",
          h2: "Skąd trudność: pułapki i bliskie kategorie",
          blocks: [
            { t: "p", text: "W „Grupach słów” trudność nie rośnie z liczbą słów, tylko z **pułapkami**:" },
            {
              t: "ul",
              items: [
                "**Słowa o dwóch znaczeniach**, które wiarygodnie pasują do dwóch kategorii na tej samej planszy.",
                "**Bliskie kategorie**, których znaczenia prawie się pokrywają.",
                "**Dodatkowe słowa**, które nie należą do żadnej grupy.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Oczywista grupa bywa pułapką",
              text: "Najpierw szukaj grupy bez wątpliwych słów, a tę kuszącą zostaw na później.",
            },
            shot("Grupy słów", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "przyklady",
          h2: "Skojarzenia słowne: pułapki na przykładach",
          blocks: [
            {
              t: "table",
              head: ["Słowo", "Do jakich grup mogłoby pasować"],
              rows: [
                ["**ZAMEK**", "Budowle, albo części ubrania"],
                ["**PIÓRO**", "Przybory do pisania, albo części ptaka"],
                ["**MYSZ**", "Zwierzęta, albo sprzęt komputerowy"],
                ["**KLUCZ**", "Narzędzia, albo znaki muzyczne"],
              ],
              note: "Przykładowe słowa, nie fragment prawdziwej planszy: pokazują, jak podwójne znaczenie staje się pułapką.",
            },
          ],
        },
        {
          id: "jak-rozwiazac",
          h2: "Gra w skojarzenia: jak rozwiązać planszę",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Znajdź słowa jednoznaczne", text: "Słowo z jednym znaczeniem pewnie zdradza kategorię." },
                { title: "Szukaj podwójnych znaczeń", text: "Słowa, które mogą być różnymi częściami mowy albo pasują do dwóch tematów, to pułapki." },
                { title: "Licz", text: "Jeśli grupa wychodzi o jedno słowo za duża, któreś z nich należy do innej grupy." },
                { title: "Najtrudniejsze na koniec", text: "Kiedy reszta jest ułożona, często rozwiązuje się samo." },
              ],
            },
          ],
        },
        {
          id: "jezyki",
          h2: "Osobna gra dla każdego języka",
          blocks: [
            {
              t: "p",
              text: "Banki słów nie są tłumaczeniami. Każdy język ma słowa i kategorie napisane specjalnie dla niego, bo dobre pułapki działają tylko w obrębie jednego języka: gry słów i podwójne znaczenia rzadko przeżywają przekład. Polski bank zbudowano z polskich wieloznacznych słów.",
            },
          ],
        },
      ],
      faq: [
        { q: "Co to jest gra w skojarzenia?", a: "Gra, w której słowa łączą się znaczeniem: kategorią, tematem albo wspólną cechą. W „Grupach słów” przypisujesz słowa z planszy do grup, do których należą." },
        { q: "Dlaczego słowo pasuje do dwóch grup?", a: "To celowe. Słowa, które wyglądają na pasujące do dwóch kategorii, są głównym źródłem trudności. Tylko jeden podział umieszcza każde słowo we właściwej grupie." },
        { q: "Czy „Grupy słów” są darmowe?", a: "Tak, „Grupy słów” w Brainura są darmowe i bez reklam." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Pary kart (gra w pary) ─────────────────────────
  {
    key: "card-match",
    slug: "gra-w-pary",
    name: "Pary kart",
    blurb: "Odkrywaj karty i znajdź wszystkie takie same pary.",
    page: {
      title: "Gra w pary online: gra na pamięć z kartami",
      description:
        "Gra w pary online dla dorosłych: zapamiętaj karty, odkrywaj po dwie i znajdź wszystkie pary. Siatki od 4×4 do 8×8 i wskazówki, jak zapamiętać więcej.",
      h1: "Gra w pary online: gra na pamięć dla dorosłych",
      cluster: "gra w pary · znajdź pary · gra na pamięć",
      lead:
        "„Pary kart” to klasyczna gra w pary dla dorosłych: przez kilka sekund widzisz odkryte karty, a potem odwracasz po dwie: znajdź pary z jak najmniejszą liczbą błędów.",
      howToPlay: [
        { title: "Zapamiętaj", text: "Na początku rundy wszystkie karty są przez chwilę odkryte. Zapamiętaj jak najwięcej." },
        { title: "Odkryj dwie", text: "Karty się zakrywają. Stuknij dwie, żeby je odkryć." },
        { title: "Para albo wskazówka", text: "Jeśli są takie same, zostają odkryte. Jeśli nie, znów się zakrywają, ale znasz o dwa miejsca więcej." },
        { title: "Wyczyść planszę", text: "Znajdź wszystkie pary z jak najmniejszą liczbą błędów: mniej pudeł, lepszy wynik." },
      ],
      sections: [
        {
          id: "poziomy",
          h2: "Jak rosną poziomy",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "pary: od siatki 4×4 do 8×8" },
                { value: "3 s → 1 s", label: "na zapamiętanie, zanim karty się zakryją" },
                { value: "Za darmo", label: "w aplikacji, bez reklam" },
              ],
            },
            {
              t: "table",
              head: ["Siatka", "Pary", "Co jest potrzebne"],
              rows: [
                ["**4×4**, poziom 1", "8", "Karty łatwo zapamiętać."],
                ["Średnie siatki", "rosną krok po kroku", "Dobrze zapamiętać kilka kart zamiast wszystkich byle jak."],
                ["**8×8**, wysokie poziomy", "32", "Metoda: patrzeć rząd po rzędzie i trzymać każdą zobaczoną kartę."],
              ],
            },
            {
              t: "p",
              text: "Poziom idzie za twoim wynikiem: przy dobrej grze rośnie, w gorszy dzień trochę spada. Na dużych siatkach nie odkrywaj karty na chybił trafił, jeśli znasz już pewną parę.",
            },
            shot("Pary kart", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "wskazowki",
          h2: "Jak zapamiętać więcej kart",
          blocks: [
            {
              t: "ul",
              items: [
                "**Mniej, ale pewnie.** W podglądzie zapamiętaj jeden rząd albo róg. Kto chce objąć całą siatkę, zwykle nie pamięta niczego pewnie.",
                "**Nazywaj to, co widzisz.** „Kot, lewy górny róg” powiedziane w myślach trzyma się lepiej niż sam obrazek.",
                "**Najpierw krawędzie.** Rogi i brzegi łatwiej zapamiętać niż pola w środku dużej siatki.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Trik „darmowej pary”",
              text: "Nie znasz żadnej pary? Najpierw odkryj **nową kartę**, której wcześniej nie było widać. Jeśli pasuje do zapamiętanej, para jest twoja.",
            },
          ],
        },
        {
          id: "co-cwiczy",
          h2: "Gra w pary: co ćwiczy ta gra na pamięć",
          blocks: [
            {
              t: "p",
              text: "Ta gra opiera się na **wzrokowej pamięci roboczej**, krótkotrwałym magazynie na to, jak coś wyglądało i gdzie leżało. Każde pudło dokłada kartę i miejsce, które trzeba trzymać w głowie, aż znajdzie się para.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Szukanie par poprawia pamięć w codziennym życiu.",
                  fact: "Trening niezawodnie poprawia wynik w grze; dowodów na przeniesienie na codzienną pamięć prawie nie ma.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Jak duży jest twój zakres pamięci?",
              text: "Zrób darmowy test pamięci online: cyfry w przód i od końca albo sekwencja na siatce.",
              button: "Do testu",
            },
          ],
        },
      ],
      faq: [
        { q: "Jak grać w pary?", a: "Wszystkie karty leżą zakryte. W każdym ruchu odkrywasz dwie: jeśli są takie same, zabierasz parę; jeśli nie, zakrywasz je i zapamiętujesz, gdzie leżały. Gra kończy się, gdy znajdziesz wszystkie pary." },
        { q: "Czy ta gra jest też dla dorosłych?", a: "Tak: to prosty i przyjemny sposób na sprawdzenie krótkotrwałej pamięci wzrokowej, a duże siatki są trudne nawet dla wprawionych graczy. Spodziewaj się postępów w grze; obietnic lepszej pamięci na co dzień badania nie potwierdzają." },
        { q: "Ile kart ma gra?", a: "W Brainura gra zaczyna się od 16 kart (8 par), a na najwyższych poziomach dochodzi do 64 kart (32 par)." },
        { q: "Czy gra jest darmowa?", a: "Tak. „Pary kart” to jedna z 13 darmowych gier Brainura, bez reklam. Na tej stronie możesz też zagrać od razu online." },
        { q: "Jaka strategia jest najlepsza?", a: "W podglądzie dobrze zapamiętaj kilka miejsc, odkrywaj nowe karty, zanim zaczniesz zgadywać, i od razu bierz znaną parę. Na dużych siatkach metoda wygrywa z przypadkiem." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Anagramy ─────────────────────────
  {
    key: "anagrams",
    slug: "anagramy",
    name: "Anagramy",
    blurb: "Ułóż słowo z pomieszanych liter, zanim skończy się czas.",
    page: {
      title: "Anagramy online: gra w układanie słów z liter",
      description:
        "Gra w anagramy dla dorosłych: układaj słowa z pomieszanych liter, zanim skończy się czas. Poziomy i triki, jak szybciej rozwiązywać anagramy.",
      h1: "Anagramy: słowo z pomieszanych liter",
      cluster: "anagramy · układanie słów z liter · rozsypanka literowa",
      lead:
        "W anagramach dostajesz garść pomieszanych liter i szukasz ukrytego w nich słowa, zanim skończy się czas. Jedna partia jest krótka, ale trudno przestać.",
      howToPlay: [
        { title: "Patrz", text: "Spójrz na pomieszane litery i znajdź słowo, które tworzą." },
        { title: "Wpisz", text: "Wpisz odpowiedź i zatwierdź." },
        { title: "Podpowiedź", text: "Przez pierwsze 50 poziomów możesz poprosić o podpowiedź." },
        { title: "Szybko", text: "Każde słowo ma własny stoper. Rozwiąż ich jak najwięcej." },
      ],
      sections: [
        {
          id: "poziomy",
          h2: "Jak rośnie trudność",
          blocks: [
            {
              t: "table",
              head: ["Poziom", "Słowa", "Co się zmienia"],
              rows: [
                ["1–10", "Proste, codzienne", "Około minuty na słowo"],
                ["11–30", "Średnie", "Mniej czasu"],
                ["31–40", "Trudne", "Jeszcze mniej czasu"],
                ["41–50", "Trudne", "**Dodatkowe litery**, które nie należą do słowa"],
                ["51+", "Trudne", "Dodatkowe litery, **bez podpowiedzi**, na samej górze poniżej 20 sekund"],
              ],
            },
            {
              t: "p",
              text: "Od poziomu 41 nie wszystkie widoczne litery są potrzebne, od 51 nie ma już pomocy. Razem zamieniają spokojną grę słowną w prawdziwą próbę słownictwa pod presją czasu.",
            },
            shot("Anagramy", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "ukladanie-slow",
          h2: "Układanie słów z liter: jak rozwiązywać szybciej",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Oddziel końcówki", text: "Szukaj -anie, -ość, -nik, -arka, -ownia. Po ich odłożeniu zostaje krótki, prosty kawałek." },
                { title: "Znajdź zbitki liter", text: "Zbitki jak sz, cz, rz, ch, prz często idą razem. Próbuj ich na początku albo na końcu słowa." },
                { title: "Przeplataj", text: "Rozdziel w myślach samogłoski i spółgłoski i spróbuj schematu „spółgłoska – samogłoska”." },
                { title: "Na głos", text: "Litery wypowiedziane w nowej kolejności szybciej zdradzają słowo niż skupione patrzenie." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Rozwiązany przykład",
              text: "**RODGONIK** → odłóż N, I, K → zostaje O, G, R, O, D → **OGROD** + NIK = **OGRODNIK**.",
            },
          ],
        },
        {
          id: "dlaczego",
          h2: "Dlaczego gry słowne cieszą mózg",
          blocks: [
            {
              t: "p",
              text: "Układanie słów z podanych liter, czyli rozsypanka literowa, zmusza do szukania słowa w pamięci nietypową drogą: nie od znaczenia do słowa, tylko od garści liter do słowa, które się w nich kryje. Właśnie to szukanie sprawia, że moment znalezienia daje tyle satysfakcji.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Regularna gra przyspiesza wyszukiwanie zbitek liter i słów. To dobry nawyk, a nie terapia: według badań nad grami logicznymi poprawa zostaje głównie w ćwiczonym zadaniu.",
            },
          ],
        },
      ],
      faq: [
        { q: "Co to jest anagram?", a: "Słowo albo zdanie powstałe przez przestawienie liter innego, przy czym każdej litery używa się raz. „Lampa” i „palma”, „kosz” i „szok” to anagramy." },
        { q: "Czy jest limit czasu?", a: "Tak. Każde słowo ma własny stoper: około minuty na łatwych poziomach i poniżej 20 sekund na najwyższych." },
        { q: "Czy to generator anagramów?", a: "Nie, to gra: słowo układasz własnymi siłami. Generatory i wyszukiwarki słów z liter to zupełnie inne narzędzie." },
        { q: "Co to jest rozsypanka literowa?", a: "Inna nazwa tego samego zadania: litery słowa są „rozsypane” i trzeba je ułożyć z powrotem. Na tej stronie możesz zagrać w rozsypankę przez 60 sekund." },
        { q: "Czy anagramy są darmowe?", a: "Tak, „Anagramy” to jedna z darmowych gier Brainura, bez reklam." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Szybka matematyka (liczenie w pamięci) ─────────────────────────
  {
    key: "quick-math",
    slug: "liczenie-w-pamieci",
    name: "Szybka matematyka",
    blurb: "Liczenie w pamięci na czas: od prostego dodawania po działania wieloetapowe.",
    page: {
      title: "Liczenie w pamięci: trening na czas dla dorosłych",
      description:
        "Ćwiczenia liczenia w pamięci dla dorosłych: działania na czas, od dodawania po dzielenie. Poziomy i triki szybkiego liczenia w głowie.",
      h1: "Liczenie w pamięci: trening „Szybka matematyka”",
      cluster: "liczenie w pamięci · szybkie liczenie · gry matematyczne",
      lead:
        "„Szybka matematyka” wygląda tak: dostajesz działanie, kilka odpowiedzi do wyboru i stoper. Wybierz dobrą odpowiedź jak najszybciej: szybkość daje dodatkowe punkty.",
      howToPlay: [
        { title: "Czytaj", text: "Działanie pojawia się u góry ekranu." },
        { title: "Wybierz odpowiedź", text: "Stuknij dobrą spośród podanych." },
        { title: "Nie zwlekaj", text: "Szybkość daje punkty bonusowe za każdą dobrą odpowiedź." },
        { title: "Podsumowanie", text: "Na koniec rundy widzisz trafność i punkty." },
      ],
      sections: [
        {
          id: "poziomy",
          h2: "Jak rosną poziomy",
          blocks: [
            {
              t: "table",
              head: ["Poziom", "Działania", "Odpowiedzi do wyboru"],
              rows: [
                ["1–10", "Dodawanie, małe liczby", "3–4"],
                ["11–30", "+ odejmowanie", "coraz więcej z każdym poziomem"],
                ["31–40", "+ mnożenie", "coraz więcej z każdym poziomem"],
                ["41+", "+ dzielenie; na górze liczby do 200", "do 6"],
              ],
            },
            {
              t: "p",
              text: "Przy sześciu odpowiedziach samo szacowanie już nie wystarcza. Poziom idzie za twoimi wynikami, więc trening trzyma cię tam, gdzie trzeba się skupić, ale da się wygrać.",
            },
            shot("Szybka matematyka", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "szybkie-liczenie",
          h2: "Szybkie liczenie: triki",
          blocks: [
            {
              t: "table",
              head: ["Trik", "Przykład"],
              rows: [
                ["**Zaokrąglij i popraw**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Rozbij liczbę**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Najpierw oszacuj**", "Przy odpowiedziach do wyboru zgrubne oszacowanie często od razu odrzuca większość"],
                ["**Naucz się punktów odniesienia**", "Kwadraty do 15 oraz wielokrotności 25 i 12 sprawiają, że wiele działań idzie od ręki"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Najpierw dokładność, potem szybkość. Zła i szybka odpowiedź kosztuje więcej niż dobra i trochę wolniejsza.",
            },
          ],
        },
        {
          id: "po-co",
          h2: "Gry matematyczne dla dorosłych: po co ćwiczyć liczenie w pamięci",
          blocks: [
            {
              t: "p",
              text: "Liczenie w głowie to umiejętność jak każda inna: krótki, regularny trening sprawia, że idzie szybciej i łatwiej. Przydaje się, gdy dzielisz rachunek w kawiarni, porównujesz ceny albo sprawdzasz liczbę w pracy.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Traktuj trening jako ćwiczenie przydatnej umiejętności, a nie „dopalanie mózgu”: badania nad treningiem mózgu znajdują najwyraźniejszą poprawę właśnie w ćwiczonym zadaniu. Gry matematyczne dla dzieci to osobna kategoria; ta gra jest dla dorosłych.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "A jak szybki jest twój refleks?",
              text: "Zrób darmowy test reakcji: kliknij, gdy pole zrobi się zielone.",
              button: "Do testu",
            },
          ],
        },
      ],
      faq: [
        { q: "Jaki trening liczenia w pamięci jest dobry dla dorosłych?", a: "Taki, który dopasowuje się do poziomu i daje trochę presji czasu. „Szybka matematyka” w Brainura robi jedno i drugie, a „Krzyżówka matematyczna” dodaje łamigłówkę, w której każda liczba musi pasować do dwóch działań." },
        { q: "Jakie są działania?", a: "Najpierw dodawanie, potem odejmowanie (od poziomu 11), mnożenie (od 31) i dzielenie (od 41)." },
        { q: "Jak nauczyć się szybko liczyć w pamięci?", a: "Krótki codzienny trening i kilka trików: zaokrąglaj i poprawiaj, rozbijaj liczby i znaj punkty odniesienia, jak kwadraty do 15. Najpierw celuj w dokładność, szybkość przyjdzie później." },
        { q: "Czy „Szybka matematyka” jest darmowa?", a: "Tak, to jedna z darmowych gier Brainura, bez reklam." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
