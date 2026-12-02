// Artykuły portalu po polsku, pakiet 1 (PORTAL_PLAN §11, 02.12.2026): Pamięć robocza, Efekt Dunninga-Krugera,
// Technika pomodoro. Rdzenie — docs/growth/seo/pages/learn/<key>.pl.md. Fakty i źródła jak EN/FR.
// Tekst napisany po polsku od zera na bazie treści, nie tłumaczony.
// 🔒 Granica tematyczna (§9.2): zaburzenia pamięci i ADHD — tylko jedno zdanie „porozmawiaj ze specjalistą”.

import type { Article } from "../articles";

const BADDELEY_HITCH_1974 = {
  text: "Baddeley, A. D., & Hitch, G. (1974). Working memory. In G. H. Bower (Ed.), Psychology of Learning and Motivation (Vol. 8, pp. 47–89). Academic Press.",
  url: "https://doi.org/10.1016/s0079-7421(08)60452-1",
};
const BADDELEY_2000 = {
  text: "Baddeley, A. (2000). The episodic buffer: a new component of working memory? Trends in Cognitive Sciences, 4(11), 417–423.",
  url: "https://doi.org/10.1016/s1364-6613(00)01538-2",
};
const MILLER_1956 = {
  text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
  url: "https://doi.org/10.1037/h0043158",
};
const COWAN_2001 = {
  text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
  url: "https://doi.org/10.1017/s0140525x01003922",
};
const MELBY_2013 = {
  text: "Melby-Lervåg, M., & Hulme, C. (2013). Is working memory training effective? A meta-analytic review. Developmental Psychology, 49(2), 270–291.",
  url: "https://doi.org/10.1037/a0028228",
};
const MELBY_2016 = {
  text: "Melby-Lervåg, M., Redick, T. S., & Hulme, C. (2016). Working memory training does not improve performance on measures of intelligence or other measures of “far transfer”: Evidence from a meta-analytic review. Perspectives on Psychological Science, 11(4), 512–534.",
  url: "https://doi.org/10.1177/1745691616635612",
};

const KRUGER_DUNNING_1999 = {
  text: "Kruger, J., & Dunning, D. (1999). Unskilled and unaware of it: How difficulties in recognizing one’s own incompetence lead to inflated self-assessments. Journal of Personality and Social Psychology, 77(6), 1121–1134.",
  url: "https://doi.org/10.1037/0022-3514.77.6.1121",
};
const NUHFER_2016 = {
  text: "Nuhfer, E., Cogan, C., Fleisher, S., Gaze, E., & Wirth, K. (2016). Random number simulations reveal how random noise affects the measurements and graphical portrayals of self-assessed competency. Numeracy, 9(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.9.1.4",
};
const NUHFER_2017 = {
  text: "Nuhfer, E., Fleisher, S., Cogan, C., Wirth, K., & Gaze, E. (2017). How random noise and a graphical convention subverted behavioral scientists’ explanations of self-assessment data: Numeracy underlies better alternatives. Numeracy, 10(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.10.1.4",
};
const GIGNAC_2020 = {
  text: "Gignac, G. E., & Zajenkowski, M. (2020). The Dunning-Kruger effect is (mostly) a statistical artefact: Valid approaches to testing the hypothesis with individual differences data. Intelligence, 80, 101449.",
  url: "https://doi.org/10.1016/j.intell.2020.101449",
};
const JANSEN_2021 = {
  text: "Jansen, R. A., Rafferty, A. N., & Griffiths, T. L. (2021). A rational model of the Dunning–Kruger effect supports insensitivity to evidence in low performers. Nature Human Behaviour, 5, 756–763.",
  url: "https://doi.org/10.1038/s41562-021-01057-0",
};

const CIRILLO = {
  text: "Cirillo, F. (2018). The Pomodoro Technique: The Acclaimed Time-Management System That Has Transformed How We Work. Currency.",
};
const ARIGA_2011 = {
  text: "Ariga, A., & Lleras, A. (2011). Brief and rare mental “breaks” keep you focused: Deactivation and reactivation of task goals preempt vigilance decrements. Cognition, 118(3), 439–443.",
  url: "https://doi.org/10.1016/j.cognition.2010.12.007",
};
const BIWER_2023 = {
  text: "Biwer, F., Wiradhany, W., oude Egbrink, M. G. A., & de Bruin, A. B. H. (2023). Understanding effort regulation: Comparing ‘Pomodoro’ breaks and self-regulated breaks. British Journal of Educational Psychology.",
  url: "https://doi.org/10.1111/bjep.12593",
};


export const PL_ARTICLES_2: Article[] = [
  // ───────────────────────────── Pamięć robocza ─────────────────────────────
  {
    key: "working-memory",
    slug: "pamiec-robocza",
    name: "Pamięć robocza",
    blurb: "Czym jest pamięć robocza, jak wyjaśnia ją model Baddeleya i ile może pomieścić.",
    title: "Pamięć robocza: co to jest, jak działa, ćwiczenia",
    description:
      "Pamięć robocza to notatnik myślenia: trzyma kilka rzeczy przez kilka sekund, gdy na nich pracujesz. Model Baddeleya, pojemność, ćwiczenia.",
    h1: "Pamięć robocza: co to jest i jak działa",
    cluster: "co to jest pamięć robocza · pamięć operacyjna · pamięć krótkotrwała · pojemność · ćwiczenia",
    lead:
      "Pamięć robocza (w psychologii to samo co pamięć operacyjna) to małe biurko w głowie, na którym trzymasz informacje przez kilka sekund, gdy coś z nimi robisz: liczysz w pamięci, idziesz za wskazówkami nawigacji, nie gubisz wątku rozmowy. Mieści się na nim niewiele, a jednak prawie wszystko, o czym myślisz, przez nie przechodzi.",
    takeaways: [
      "**Ten rodzaj pamięci** trzyma niewiele informacji przez kilka sekund i pozwala na nich pracować. Pamięć krótkotrwała tylko przechowuje; robocza przechowuje i przetwarza.",
      "Najbardziej znanym wyjaśnieniem jest **model Baddeleya i Hitcha**: „centralny system wykonawczy” kieruje uwagą, osobne magazyny trzymają dźwięki i słowa oraz obrazy i miejsca, a bufor epizodyczny łączy całość.",
      "Pojemność jest mała: klasyczna liczba to **7 ± 2** elementy, nowsze badania dochodzą do **około 4** jednostek znaczenia.",
      "Trening na takich zadaniach poprawia właśnie te zadania. Dowodów na wzrost inteligencji czy wyników w szkole prawie nie ma.",
      "Chcesz sprawdzić swoją? Tryb „cyfry od końca” w [teście pamięci](/testy-kognitywne/test-pamieci) to klasyczne zadanie do tego.",
    ],
    sections: [
      {
        id: "co-to-jest",
        h2: "Co to jest pamięć robocza? Najprościej",
        blocks: [
          {
            t: "p",
            text: "To ta część pamięci, którą się myśli. Czytasz to zdanie do końca i wciąż pamiętasz, jak się zaczynało: właśnie ona pracuje. Słyszysz numer telefonu i trzymasz go w głowie, aż go wybierzesz: znowu ona.",
          },
          {
            t: "p",
            text: "Termin w dzisiejszym znaczeniu wprowadzili w 1974 roku brytyjscy psycholodzy **Alan Baddeley i Graham Hitch**. Ich pomysł: mózg nie tylko krótko pamięta, ale trzyma informacje „włączone”, żeby rozumować, rozumieć i się uczyć. Dlatego często porównuje się ją do **notatnika** albo **blatu roboczego**.",
          },
          { t: "h3", text: "Przykłady z codzienności" },
          {
            t: "ul",
            items: [
              "**Liczenie w pamięci:** żeby pomnożyć 17 przez 4, trzeba trzymać 40, dodając 28.",
              "**Przepis:** pamiętać „dwa jajka, ubić, potem mąka”, mając zajęte ręce.",
              "**Droga:** „drugie w lewo, przy aptece w prawo” — i nie zapomnieć tego przed apteką.",
              "**Rozmowa:** trzymać w głowie pytanie rozmówcy, gdy kończy zdanie.",
              "**Czytanie:** śledzić długie zdanie pełne wtrąceń i połączyć koniec z początkiem.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Wszystkie przykłady łączy jedno: informacja jest potrzebna **przez sekundy albo minuty**, potem może zniknąć. To, czego będziesz potrzebować za tydzień, musi trafić do pamięci długotrwałej.",
          },
        ],
      },
      {
        id: "model-baddeleya",
        h2: "Jak jest zbudowana: model Baddeleya i Hitcha",
        blocks: [
          {
            t: "p",
            text: "Model z 1974 roku dzieli system na część sterującą i dwa magazyny. W 2000 roku Baddeley dodał czwarty element, bufor epizodyczny. To wciąż najbardziej znany model w podręcznikach psychologii i z niego pochodzi popularne wyjaśnienie, dlaczego pojemność jest tak mała.",
          },
          {
            t: "table",
            caption: "Cztery składniki modelu Baddeleya",
            head: ["Składnik", "Co robi", "Przykład"],
            rows: [
              ["Centralny system wykonawczy", "Kieruje uwagą, przełącza między zadaniami, decyduje, czym zapełnić magazyny. Sam prawie nic nie przechowuje.", "Postanowić, że nie słuchasz radia, licząc resztę"],
              ["Pętla fonologiczna", "Trzyma dźwięki i słowa przez kilka sekund i odświeża je powtarzaniem w myślach (wewnętrznym głosem).", "Powtarzać sobie po cichu numer telefonu"],
              ["Szkicownik wzrokowo-przestrzenny", "Trzyma obrazy, kształty i miejsca: pamięć wzrokową i przestrzenną.", "Wyobrazić sobie, gdzie stoi samochód, albo obrócić figurę w głowie"],
              ["Bufor epizodyczny (od 2000)", "Łączy dźwięk, obraz i znaczenie w epizod i jest mostem do pamięci długotrwałej.", "Przypomnieć sobie krótką scenę: kto, co i gdzie powiedział"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Schemat modelu Baddeleya: u góry centralny system wykonawczy, pod nim pętla fonologiczna, bufor epizodyczny i szkicownik wzrokowo-przestrzenny, na dole pamięć długotrwała",
            caption: "Wieloskładnikowy model Baddeleya (Baddeley i Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с польскими подписями: «Centralny system wykonawczy» сверху; «Pętla fonologiczna», «Bufor epizodyczny», «Szkicownik wzrokowo-przestrzenny» в ряд; полоса «Pamięć długotrwała» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Skąd taki podział? Bo części przeszkadzają sobie różnie. Kto powtarza na głos jedno słowo, dużo gorzej pamięta listę słów, ale wzór prawie tak samo dobrze. Śledzenie wzrokiem ruchomego punktu z kolei bardziej zaburza pamięć przestrzenną niż słowną. Wynika z tego, że materiał **słowny** i **wzrokowo-przestrzenny** mają własne magazyny, a nad nimi jest wspólny system wykonawczy.",
          },
        ],
      },
      {
        id: "pamiec-krotkotrwala",
        h2: "Pamięć robocza a pamięć krótkotrwała: różnice",
        blocks: [
          {
            t: "p",
            text: "Te rodzaje pamięci często się myli. Zachodzą na siebie, ale to nie to samo. Pamięć krótkotrwała służy do **trzymania**, robocza do **trzymania i przetwarzania**, długotrwała do **przechowywania**.",
          },
          {
            t: "table",
            head: ["", "Pamięć krótkotrwała", "Pamięć robocza", "Pamięć długotrwała"],
            rows: [
              ["Co robi", "Krótko trzyma", "Trzyma i przetwarza", "Przechowuje na później"],
              ["Jak długo", "Sekundy", "Sekundy, dopóki trzymasz informację w głowie", "Od minut do całego życia"],
              ["Ile mieści", "Niewiele elementów", "Niewiele elementów (około 4 jednostki)", "Praktycznego limitu nie znaleziono"],
              ["Typowe zadanie", "Powtórzyć 7 cyfr tak, jak padły", "Powtórzyć 7 cyfr od końca", "Przypomnieć sobie wczorajsze śniadanie"],
            ],
            note: "Wielu badaczy nie uważa pamięci krótkotrwałej za osobny system, tylko za część „magazynową” roboczej.",
          },
          {
            t: "cta",
            href: "/testy-kognitywne/test-pamieci",
            title: "W przód czy od końca: spróbuj obu trybów",
            text: "Test pamięci ma cyfry, cyfry od końca (właśnie „notatnik”) i siatkę (przestrzenną). Dwie minuty, bez rejestracji.",
            button: "Do testu pamięci",
          },
        ],
      },
      {
        id: "pojemnosc",
        h2: "Pojemność: ile mieści się na biurku?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elementy, klasyczne oszacowanie George'a Millera (1956)" },
              { value: "≈ 4", label: "jednostki, oszacowanie Nelsona Cowana (2001)" },
            ],
          },
          {
            t: "p",
            text: "W 1956 roku George Miller zauważył, że ludzie trzymają w głowie około **siedmiu** elementów, plus minus dwa: cyfr, liter albo słów. „Magiczna liczba siedem” stała się jedną z najczęściej cytowanych idei psychologii.",
          },
          {
            t: "p",
            text: "Później okazało się, że siedem to hojnie. Jeśli nie można powtarzać elementów w myślach ani grupować ich w większe kawałki, granica jest bliżej **trzech–pięciu jednostek**; Nelson Cowan podsumował: około czterech. Jednostką jest wszystko, co znajome: P-K-P-P-Z-U to sześć liter, ale tylko dwie jednostki, jeśli czytasz je jako PKP i PZU.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Dlaczego grupowanie pomaga",
            text: "Nie przypadkiem numery telefonów i kart drukuje się w grupach. Podział długiego ciągu na znajome kawałki to najprostszy sposób, żeby na tym samym małym biurku zmieściło się więcej.",
          },
          {
            t: "p",
            text: "Jak długo informacja się trzyma? Bez powtarzania **kilka sekund**: gdy uwaga się przesuwa, treść blednie albo wypiera ją nowa. Dopóki powtarzasz, zostaje.",
          },
        ],
      },
      {
        id: "trening",
        h2: "Czy da się ćwiczyć pamięć roboczą? I jak?",
        blocks: [
          {
            t: "p",
            text: "Tu drogi artykułów popularnych i badań się rozchodzą. Kto ćwiczy takie zadania, niezawodnie poprawia się **właśnie w nich**. Otwarte pozostaje, czy korzyść przechodzi na coś innego.",
          },
          {
            t: "compare",
            good: {
              title: "Co potwierdzają dane",
              items: [
                "Trening poprawia wynik w ćwiczonym zadaniu i w bardzo podobnych (bliski transfer).",
                "Techniki pomagają od razu: grupowanie, powtarzanie w myślach, zapisywanie.",
                "Odciążenie pomaga: im mniej zadań walczy o uwagę, tym więcej miejsca na to, co ważne.",
              ],
            },
            bad: {
              title: "Czego nie potwierdzają",
              items: [
                "Że taki trening podnosi inteligencję.",
                "Że niezawodnie poprawia czytanie, matematykę albo oceny (daleki transfer).",
                "Że efekt trwa długo po przerwaniu ćwiczeń.",
              ],
            },
          },
          {
            t: "p",
            text: "Dwie metaanalizy Moniki Melby-Lervåg i współpracowników zebrały dziesiątki badań nad treningiem. Znalazły krótkotrwałe postępy w podobnych zadaniach, ale żadnej przekonującej korzyści dla inteligencji i innych umiejętności „dalekiego transferu”. Zgadza się to z szerszą dyskusją o tym, [jak poprawić pamięć i czy gry logiczne pomagają](/artykuly/jak-poprawic-pamiec).",
          },
          { t: "h3", text: "Życie z małym „biurkiem”" },
          {
            t: "steps",
            items: [
              { title: "Zapisuj", text: "Listy, notatki i szkice wyjmują informacje z głowy i robią miejsce na myślenie." },
              { title: "Grupuj", text: "Łącz liczby, kroki i pomysły w kilka sensownych jednostek zamiast wielu małych." },
              { title: "Jedno naraz", text: "Przy każdej zmianie system wykonawczy musi „przeładować” zadanie. Pomagają bloki skupionej pracy, jak [technika pomodoro](/artykuly/technika-pomodoro)." },
              { title: "Powtarzaj w myślach", text: "Powtarzanie w głowie trzyma pętlę fonologiczną „świeżą” przez potrzebne sekundy." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Z wiekiem stopniowo się zmienia, a zmęczenie i stres chwilowo ją zmniejszają. Jeśli kłopoty z pamięcią przeszkadzają w codziennym życiu, porozmawiaj z lekarzem: gry i testy go nie zastąpią.",
          },
        ],
      },
      {
        id: "cwiczenia",
        h2: "Jak ćwiczyć pamięć roboczą: poczuj granice swojego „biurka”",
        blocks: [
          {
            t: "p",
            text: "Ćwiczenia nie przebudowują mózgu, ale pozwalają poczuć, jak małe jest to biurko, i trenują skupienie. Każde trwa kilka minut.",
          },
          {
            t: "ul",
            items: [
              "**Cyfry od końca:** spojrzeć na ciąg cyfr i wpisać go w odwrotnej kolejności. W [teście pamięci](/testy-kognitywne/test-pamieci) wybierz tryb „od końca”.",
              "**Miejsca na siatce:** zapamiętać, które pola się zapaliły i w jakiej kolejności. Tak działa tryb siatki w tym samym teście, a na tym samym pomyśle opiera się gra „Matryca pamięci” w aplikacji Brainura.",
              "**Niewidoczny obiekt:** w grze „Mucha” śledzisz ruchy w wyobraźni, nie widząc ich.",
              "**Trzymać regułę wbrew zakłóceniom:** w [teście Stroopa](/testy-kognitywne/test-stroopa) trzeba nazwać kolor, gdy słowo samo się czyta.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Co to jest pamięć robocza, prostymi słowami?",
        a: "Notatnik w głowie: tych kilka rzeczy, które trzymasz w tej chwili, żeby z nich skorzystać, jak liczba, którą właśnie dodajesz, albo droga, którą idziesz.",
      },
      {
        q: "Czy pamięć robocza to pamięć krótkotrwała?",
        a: "Nie do końca. Pamięć krótkotrwała tylko krótko trzyma informacje, a robocza trzyma je i pozwala na nich pracować. Wielu badaczy uważa pierwszą za część drugiej.",
      },
      {
        q: "Czy pamięć operacyjna to to samo co pamięć robocza?",
        a: "W psychologii tak — to dwie nazwy tego samego. Nie mylić z pamięcią operacyjną komputera (RAM), choć porównanie jest trafne: obie są szybkie, małe i ulotne.",
      },
      {
        q: "Ile elementów mieści pamięć robocza?",
        a: "U większości dorosłych około czterech jednostek znaczenia, jeśli nie można powtarzać w myślach ani grupować. Stare „siedem plus minus dwa” jest za wysokie.",
      },
      {
        q: "Jak ćwiczyć pamięć roboczą?",
        a: "W konkretnych zadaniach z praktyką wynik rośnie — na przykład cyfry od końca albo miejsca na siatce. Że to podnosi inteligencję czy wyniki w szkole, metaanalizy prawie nie znajdują. W codzienności bardziej pomagają zapisywanie, grupowanie i robienie jednej rzeczy naraz.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/testy-kognitywne/test-pamieci", title: "Test pamięci", body: "Cyfry, cyfry od końca i siatka: poznaj swój zakres pamięci." },
      { href: "/artykuly/jak-poprawic-pamiec", title: "Jak poprawić pamięć", body: "Co naprawdę pokazują badania nad treningiem mózgu." },
      { href: "/artykuly/technika-pomodoro", title: "Technika pomodoro", body: "Minutnik i bloki skupionej pracy: mniej zmian zadań." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────────── Efekt Dunninga-Krugera ─────────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "efekt-dunninga-krugera",
    name: "Efekt Dunninga-Krugera",
    blurb: "Dlaczego początkujący są często zbyt pewni siebie i dlaczego niektórzy badacze uważają efekt za złudzenie statystyczne.",
    title: "Efekt Dunninga-Krugera: co to jest, krzywa i krytyka",
    description:
      "Efekt Dunninga-Krugera prosto wyjaśniony: badanie z 1999 roku, prawdziwy wykres kontra „szczyt głupoty”, krytyka i mini-test na sobie.",
    h1: "Efekt Dunninga-Krugera: na czym polega i czy naprawdę istnieje",
    cluster: "efekt Dunninga-Krugera · krzywa Dunninga-Krugera · szczyt głupoty · przecenianie siebie",
    lead:
      "Efekt Dunninga-Krugera to obserwacja, że osoby z najsłabszymi wynikami w jakimś zadaniu mają skłonność do ich przeceniania, a najlepsze lekko je nie doceniają. David Dunning i Justin Kruger opisali go w badaniu z 1999 roku — i jest jednocześnie bardzo słynny, i bardzo dyskutowany.",
    takeaways: [
      "Prosto mówiąc: **im mniej się o czymś wie, tym trudniej zauważyć, jak mało się wie**, bo wykonanie ocenia się tą samą umiejętnością, którą się je wykonuje.",
      "W badaniu z 1999 roku najsłabsza ćwiartka plasowała się średnio około **12. centyla**, a oceniała się na około **62.**",
      "Słynna krzywa ze „**szczytem głupoty**” i „doliną rozpaczy” **nie pochodzi z badania**. Prawdziwy wykres jest prostszy.",
      "Część badaczy uważa efekt **w dużej mierze za artefakt statystyczny**, inni znajdują efekt prawdziwy, ale mniejszy. W jednym się zgadzają: zwykle się go przesadza.",
      "Zrób [mini-test poniżej](#autotest): najpierw oszacuj swój wynik, potem porównaj.",
    ],
    sections: [
      {
        id: "na-czym-polega",
        h2: "Na czym polega efekt Dunninga-Krugera?",
        blocks: [
          {
            t: "p",
            text: "Prosto mówiąc, to **błąd poznawczy samooceny**, szczególna forma przeceniania siebie. Komuś, komu brakuje umiejętności, często zdarza się oceniać swój wynik powyżej średniej. Autorzy tłumaczyli to „podwójnym ciężarem”: wiedza, która pozwala dobrze wykonać zadanie, jest tą samą, która pozwala zauważyć, że wykonuje się je źle.",
          },
          {
            t: "p",
            text: "Nie chodzi o inteligencję w ogóle ani o to, że „głupi uważają się za mądrych”. Każdy z nas jest początkujący w większości dziedzin. Efekt opisuje, jak każdy może mylić się co do siebie tam, gdzie ma mało doświadczenia. Niżej znajdziesz też, co można z tym zrobić.",
          },
          {
            t: "quote",
            text: "Niewiedza częściej rodzi pewność siebie niż wiedza.",
            cite: "Karol Darwin, „O pochodzeniu człowieka” (1871): tym zdaniem zaczyna się artykuł Krugera i Dunninga",
          },
          { t: "h3", text: "Przykłady z życia" },
          {
            t: "ul",
            items: [
              "**Świeżo upieczeni kierowcy** po kilku tygodniach czują się dość pewnie: nie trafili jeszcze na sytuacje, które pokazałyby co innego.",
              "**Ktoś, kto dopiero nauczył się szachów**, ogrywa znajomych i spodziewa się wygranych w klubie, gdzie odkrywa, ilu rzeczy nie widział.",
              "**W pierwszym miesiącu nowej pracy** własny raport wydaje się świetny; doświadczona koleżanka widzi luki, których nowa osoba nie mogła zauważyć.",
              "**Druga strona:** ekspertowi zadanie wydaje się łatwe dla wszystkich, więc stawia się tylko trochę powyżej średniej.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "„Syndrom” Dunninga-Krugera?",
            text: "Czasem pisze się „syndrom Dunninga-Krugera”, ale to nie choroba ani zaburzenie: to błąd samooceny obserwowany średnio w grupach. Słowo „efekt” jest najtrafniejsze.",
          },
        ],
      },
      {
        id: "badanie",
        h2: "Skąd się wziął: badanie z 1999 roku",
        blocks: [
          {
            t: "p",
            text: "W 1999 roku Justin Kruger i David Dunning z Uniwersytetu Cornella opublikowali artykuł „Unskilled and Unaware of It” („Niekompetentni i nieświadomi tego”). W czterech badaniach studenci rozwiązywali testy z **humoru, logiki i gramatyki angielskiej**, a potem oceniali, jak wypadli na tle innych.",
          },
          {
            t: "p",
            text: "Dunning opowiadał, że pomysł podsunęła mu wiadomość z 1995 roku: włamywacz bankowy wysmarował twarz sokiem z cytryny, przekonany, że stanie się niewidzialny dla kamer. Historia robi wrażenie, ale badanie dotyczy zwykłych studentów i zwykłych testów.",
          },
          {
            t: "bars",
            title: "Najsłabsza ćwiartka u Krugera i Dunninga (1999)",
            unit: "centyl",
            items: [
              { label: "Ich prawdziwy wynik", value: 12 },
              { label: "Gdzie się umieszczali", value: 62, highlight: true },
            ],
            note: "Średnia z badań, jak w streszczeniu artykułu. Najlepsi przeciwnie: lekko nie doceniali swojej pozycji.",
          },
          {
            t: "p",
            text: "W jednym z eksperymentów krótkie szkolenie z logiki poprawiło u najsłabszych uczestników zarówno wynik, jak i trafność samooceny. To główny argument autorów, że przecenianie wynikało z braku umiejętności, a nie z chęci dobrego wypadnięcia.",
          },
        ],
      },
      {
        id: "krzywa",
        h2: "Krzywa Dunninga-Krugera: prawdziwa i „szczyt głupoty”",
        blocks: [
          {
            t: "p",
            text: "Jeśli szukasz krzywej Dunninga-Krugera, trafisz na efektowny wykres: pewność siebie wystrzeliwuje na „szczyt głupoty”, spada w „dolinę rozpaczy” i powoli wspina się ku kompetencji. Ładny obraz uczenia się, ale **badanie znalazło co innego**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Badanie pokazało, że pewność siebie najpierw gwałtownie rośnie, a potem się załamuje.",
                fact: "Każdą osobę zmierzono raz. Wykres pokazuje dwie linie dla czterech grup kompetencji: prawdziwy wynik rośnie stromo, samoocena płasko. Linie się przecinają; nie ma ani szczytu, ani doliny.",
              },
              {
                myth: "Początkujący uważają się za lepszych od ekspertów.",
                fact: "Najsłabsi umieszczali się powyżej średniej, ale i tak niżej niż umieszczali się najlepsi.",
              },
              {
                myth: "Efekt dowodzi, że pewni siebie ludzie są niekompetentni.",
                fact: "Opisuje tendencję w grupach, a nie regułę dla pojedynczych osób. Wiele pewnych siebie osób jest kompetentnych, wielu początkujących skromnych.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dwie linie dla czterech kwartyli: prawdziwy centyl rośnie stromo od około 12 do 86, samoocena płasko od około 60 do 75",
            caption: "Kształt oryginalnego wykresu: prawdziwy wynik i samoocena według ćwiartek kompetencji.",
            brief: "Тот же график, что в EN, с польскими подписями: ось X — «Najsłabsza ćwiartka», «2.», «3.», «Najlepsza ćwiartka»; линии «Prawdziwy wynik» и «Samoocena». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "czy-istnieje",
        h2: "Czy efekt Dunninga-Krugera naprawdę istnieje?",
        blocks: [
          {
            t: "p",
            text: "To najważniejsze pytanie, a uczciwa odpowiedź brzmi: **częściowo — i jest mniejszy, niż się zwykle opowiada**.",
          },
          { t: "h3", text: "Argument „to głównie statystyka”" },
          {
            t: "p",
            text: "W 2016 i 2017 roku Edward Nuhfer i współpracownicy użyli **liczb losowych** zamiast prawdziwych samoocen. Narysowany jak w 1999 roku czysty szum dał bardzo podobny obraz: słaba grupa „przecenia”, mocna „nie docenia”. Wystarczą dwa zwyczajne zjawiska: regresja do średniej (skrajne wyniki to po części przypadek) i nawyk niemal wszystkich, żeby stawiać się trochę powyżej średniej.",
          },
          {
            t: "p",
            text: "W 2020 roku Gilles Gignac i Marcin Zajenkowski sprawdzili hipotezę metodami, które omijają tę pułapkę, na danych z testów inteligencji. Ich wniosek: efekt to **w dużej mierze** artefakt, a jego prawdziwa część jest w najlepszym razie mała.",
          },
          { t: "h3", text: "Argument „coś prawdziwego zostaje”" },
          {
            t: "p",
            text: "W 2021 roku Rachel Jansen, Anna Rafferty i Tom Griffiths zebrali nowe dane z testów gramatyki i logiki i zbudowali model, który uwzględnia szum i nawyk „jestem powyżej średniej”. Te dwa powody nie wystarczyły: najsłabsi dodatkowo **słabiej brali pod uwagę sygnały** o swoim wyniku.",
          },
          {
            t: "compare",
            good: {
              title: "Co się potwierdza",
              items: [
                "Ludzie w ogóle niedokładnie oceniają własny wynik.",
                "U najsłabszych samoocena jest średnio za wysoka.",
                "Informacja zwrotna i nauka czynią samoocenę trafniejszą.",
              ],
            },
            bad: {
              title: "Co się nie potwierdza",
              items: [
                "Efektowna krzywa ze „szczytem głupoty”.",
                "Że najmniej kompetentni są najbardziej pewni siebie.",
                "Przyklejanie etykiet pojedynczym osobom.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Ocena własnych umiejętności: mini-test",
        blocks: [
          {
            t: "p",
            text: "Efektu grupowego nie da się odtworzyć na jednej osobie, ale ideę można poczuć: wrażenie „poszło dobrze” nie pokrywa się z wynikiem. Oszacuj swój wynik, zanim zobaczysz pierwsze pytanie.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "w-pracy",
        h2: "Samoocena w pracy: jak nie wpaść w pułapkę",
        blocks: [
          {
            t: "p",
            text: "Jak nie mylić pewności siebie z kompetencją? Na rozmowach o pracę i w zespole chętnie szuka się efektu Dunninga-Krugera u innych, ale bardziej przydaje się szukanie go u siebie. Samoocenę kandydatów albo współpracowników lepiej porównywać z praktycznym zadaniem niż z pewnością, którą okazują: pewność i umiejętność są ze sobą związane słabiej, niż się wydaje.",
          },
          {
            t: "steps",
            items: [
              { title: "Porównuj z czymś zewnętrznym", text: "Oceny, terminy, druga opinia. Poczucie pewności to informacja, a nie dowód." },
              { title: "Proś o konkretną informację zwrotną", text: "„Co byś zmienił albo zmieniła?” daje więcej niż „No i jak, było dobrze?”." },
              { title: "Najpierw podstawy, potem ocena", text: "Już krótkie szkolenie z logiki uczyniło samoocenę uczestników z 1999 roku trafniejszą." },
              { title: "Pamiętaj o odwrotnej pułapce", text: "Kompetentne osoby często się nie doceniają. Poczucie bycia oszustem mimo dobrych wyników to syndrom oszusta — inne zjawisko." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "To tylko jeden ze ślepych punktów myślenia. Inny poczujesz w [teście Stroopa](/testy-kognitywne/test-stroopa): znajomość triku nie przeszkadza słowu cię spowolnić.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Na czym polega efekt Dunninga-Krugera, prostymi słowami?",
        a: "Kto jeszcze mało o czymś wie, skłonny jest się przeceniać, także dlatego, że błędy zauważa się tą samą umiejętnością, która pozwala ich unikać.",
      },
      {
        q: "Jakie są przykłady efektu Dunninga-Krugera?",
        a: "Świeżo upieczony kierowca, który po kilku tygodniach czuje się mistrzem kierownicy; amator szachów pewny wygranej w klubie; nowa osoba w pracy zachwycona raportem z lukami, których jeszcze nie widzi. To tendencja w grupach, a nie diagnoza ani powód do etykiet.",
      },
      {
        q: "Czy efekt Dunninga-Krugera naprawdę istnieje?",
        a: "Częściowo. Symulacje pokazują, że klasyczny obraz w dużej mierze wynika z szumu statystycznego i nawyku stawiania się powyżej średniej. Niektóre badania znajdują jednak u najsłabszych mniejszy, prawdziwy efekt.",
      },
      {
        q: "Czy „szczyt głupoty” istnieje?",
        a: "Nie. To popularna ilustracja, a nie wynik badania z 1999 roku: każdą osobę zmierzono raz, a wykres nie ma ani szczytu, ani doliny.",
      },
      {
        q: "Co to jest krzywa wiedzy?",
        a: "Tak czasem nazywa się popularny rysunek ze „szczytem głupoty” i „doliną rozpaczy”. To metafora uczenia się, a nie dane: prawdziwy wykres Krugera i Dunninga to dwie linie bez szczytów.",
      },
      {
        q: "Co można zrobić z tym efektem?",
        a: "Porównywać wrażenie „poszło dobrze” z obiektywnym wynikiem, prosić o konkretną informację zwrotną i uczyć się podstaw, zanim oceni się własną pracę.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/testy-kognitywne/test-stroopa", title: "Test Stroopa", body: "Jak automatyczne czytanie wygrywa z zamiarem." },
      { href: "/artykuly/jak-poprawic-pamiec", title: "Jak poprawić pamięć", body: "Kolejne popularne twierdzenie w zderzeniu z danymi." },
      { href: "/artykuly/pamiec-robocza", title: "Pamięć robocza", body: "Mały notatnik, przez który przechodzi każda myśl." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────────── Technika pomodoro ─────────────────────────────
  {
    key: "pomodoro-technique",
    slug: "technika-pomodoro",
    name: "Technika pomodoro",
    blurb: "Darmowy minutnik pomodoro online i jak działa technika: kroki, nauka, badania nad przerwami.",
    title: "Technika pomodoro: minutnik online i zasady",
    description:
      "Darmowy pomodoro timer bez rejestracji: 25 minut pracy, 5 przerwy, długa przerwa co 4 rundy. Na czym polega technika pomodoro i dla kogo się nie sprawdzi.",
    h1: "Technika pomodoro i pomodoro timer",
    cluster: "technika pomodoro · metoda pomodoro · pomodoro timer · minutnik pomodoro · nauka",
    lead:
      "Naciśnij „Start” i pracuj 25 minut nad jedną rzeczą. Gdy minutnik zadzwoni, 5 minut przerwy. Po czterech rundach przerwa jest dłuższa. To cała technika pomodoro; minutnik poniżej liczy za ciebie, za darmo i bez rejestracji.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Metoda pomodoro** dzieli pracę na **bloki po 25 minut** („pomodoro”) z **przerwami po 5 minut** i **przerwą 15–30 minut** co cztery bloki.",
      "Wymyślił ją **Francesco Cirillo** pod koniec lat 80.: jako student mierzył naukę kuchennym minutnikiem w kształcie pomidora.",
      "Działa głównie tak: łatwiej zacząć, uwaga lepiej broni się przed rozpraszaczami, a przerwy przychodzą przed wyczerpaniem.",
      "Bezpośrednich badań nad techniką jest mało, ale badania nad przerwami wspierają ideę: krótkie, zaplanowane przerwy pomagają utrzymać uwagę i mniej się męczyć.",
      "25 minut to punkt wyjścia, a nie reguła. Czas zmienisz w ustawieniach minutnika.",
    ],
    sections: [
      {
        id: "na-czym-polega",
        h2: "Na czym polega technika pomodoro?",
        blocks: [
          {
            t: "p",
            text: "Technika pomodoro to **metoda zarządzania czasem** oparta na krótkich blokach skupionej pracy z minutnikiem. Zamiast mglistego „cały dzień nad raportem” składasz jedną obietnicę: 25 minut i tylko to zadanie.",
          },
          {
            t: "steps",
            items: [
              { title: "Wybierz zadanie", text: "Zdecyduj, czemu służy to pomodoro. Jedna rzecz, na tyle mała, żeby dało się zacząć od razu." },
              { title: "Pracuj 25 minut", text: "Włącz minutnik i nie rozpraszaj się, dopóki nie zadzwoni. Jeśli przyjdzie ci coś do głowy, zapisz to i wróć do zadania." },
              { title: "5 minut przerwy", text: "Wstań, przeciągnij się, wyjrzyj przez okno, wypij szklankę wody. Jeśli się da, z dala od ekranu." },
              { title: "Co cztery pomodoro długa przerwa", text: "15–30 minut. Potem nowa runda." },
            ],
          },
          { t: "h3", text: "Dlaczego „pomodoro”?" },
          {
            t: "p",
            text: "Francesco Cirillo wymyślił metodę pod koniec lat 80. jako student we Włoszech. Żeby zmusić się do nauki, nakręcał kuchenny minutnik w kształcie **pomidora** (po włosku pomodoro) i obiecywał sobie, że nie rozproszy się przed dzwonkiem. Nazwa została przy metodzie i każdym 25-minutowym bloku — dlatego na całym świecie mówi się „pomodoro” po włosku.",
          },
        ],
      },
      {
        id: "minutnik",
        h2: "Jak używać minutnika pomodoro",
        blocks: [
          {
            t: "ul",
            items: [
              "**Start / Pauza** uruchamia bieżący blok. Czas widać też w karcie przeglądarki, więc możesz przejść do okna pracy.",
              "**Pomiń** przechodzi do następnego bloku, **Resetuj** zaczyna bieżący od nowa.",
              "W **ustawieniach** zmieniasz długość pracy, krótkiej i długiej przerwy oraz liczbę pomodoro przed długą przerwą (na przykład 50/10).",
              "Na koniec bloku rozlega się dyskretny sygnał. Kropki pod zegarem pokazują miejsce w rundzie, licznik — dzisiejsze pomodoro.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Karta może zostać w tle: minutnik liczy od godziny zakończenia, a nie skokami, więc się nie spóźnia, nawet gdy karta jest ukryta.",
          },
        ],
      },
      {
        id: "dlaczego-dziala",
        h2: "Czy metoda pomodoro jest dobra? Dlaczego działa",
        blocks: [
          {
            t: "p",
            text: "Badań nad samą techniką jest zaskakująco mało. Ale każda jej część trafia w znany problem uwagi: dlatego często uważa się ją za prosty sposób na prokrastynację.",
          },
          {
            t: "table",
            head: ["Problem", "Co robi metoda"],
            rows: [
              ["Trudno zacząć duże zadanie", "25 minut to mała, konkretna obietnica; zacząć jest łatwiej niż „skończyć raport”."],
              ["Ciągłe rozpraszanie", "To, co rozprasza, zapisuje się na później, zamiast robić od razu: uwaga zostaje przy jednym zadaniu."],
              ["Uwaga słabnie z czasem", "Przerwy przychodzą zgodnie z planem, przed wyczerpaniem, a nie po nim."],
              ["Przeskakiwanie między zadaniami", "Jedno zadanie na pomodoro: mniej kosztownych zmian. Każda zmusza [pamięć roboczą](/artykuly/pamiec-robocza) do przeładowania zadania."],
              ["Czas ucieka niepostrzeżenie", "Liczba pomodoro pokazuje, ile rzeczy naprawdę trwa, a planowanie robi się łatwiejsze."],
            ],
          },
          { t: "h3", text: "Co mówią badania nad przerwami" },
          {
            t: "p",
            text: "W badaniu z 2011 roku Atsunori Ariga i Alejandro Lleras dali grupie osób monotonne, 50-minutowe zadanie wymagające stałej uwagi. Zwykle przy takim czasie wynik spada. U tych, którzy dwa razy w trakcie sesji krótko przechodzili do innego zadania, **nie spadł**. Wyjaśnienie autorów: krótka przerwa „restartuje” cel w mózgu i uwaga się nie zużywa.",
          },
          {
            t: "p",
            text: "W badaniu z 2023 roku Felicitas Biwer i współpracownicy porównali **stałe przerwy**, jak w pomodoro, z przerwami, które studenci robili, kiedy chcieli. Przy stałych przerwach studenci zgłaszali **mniej zmęczenia, więcej skupienia i więcej motywacji**, wykonując mniej więcej tyle samo pracy.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Dane wspierają więc ogólną ideę — krótkie, regularne przerwy — a nie dokładne liczby. W 25. minucie nie dzieje się nic magicznego.",
          },
        ],
      },
      {
        id: "nauka",
        h2: "Metoda pomodoro w nauce",
        blocks: [
          {
            t: "p",
            text: "Jak uczyć się metodą pomodoro? Pierwszymi, którzy ją wypróbowali, byli studenci, i do nauki pasuje dobrze: siedzi się długo, wszystko rozprasza, a najtrudniej zacząć. Nie obiecujemy „nauki dwa razy szybciej”: technika nie przyspiesza rozumienia, pomaga częściej zaczynać i mniej się rozpraszać.",
          },
          {
            t: "ul",
            items: [
              "**Planuj w pomodoro:** „dwa pomodoro na rozdział trzeci, jedno na zadania” łatwiej dotrzymać niż „powtórzyć biologię”.",
              "**Co najmniej jedno pomodoro na samosprawdzanie.** Odpowiadanie z pamięci na pytania pomaga zapamiętać bardziej niż ponowne czytanie.",
              "**W przerwie naprawdę odpoczywaj.** Feed w telefonie to też praca dla mózgu; spacer albo szklanka wody „restartują” lepiej.",
              "**Rozkładaj pomodoro na kilka dni** dla jednego przedmiotu, zamiast upychać je w jeden wieczór.",
              "**Telefon w innym pokoju** na te 25 minut. Najprostsza działająca zasada przeciw rozpraszaczom.",
            ],
          },
          {
            t: "p",
            text: "Ile pomodoro dziennie? Nie ma jednej liczby: wiele osób robi 6–10 bloków dziennie przy pracy umysłowej, ale lepiej zacząć od kilku i patrzeć, ile da się zrobić bez spadku jakości.",
          },
        ],
      },
      {
        id: "w-pracy",
        h2: "Pomodoro w pracy",
        blocks: [
          {
            t: "p",
            text: "W pracy głównym wrogiem są przerwy z zewnątrz: wiadomości, telefony, „tylko jedno szybkie pytanie”. Trwające pomodoro to uprawniony powód, żeby odpowiedzieć trochę później.",
          },
          {
            t: "compare",
            good: {
              title: "Pasuje do",
              items: [
                "Tekstów, kodu, analiz, projektowania: głębokiej pracy nad jednym zadaniem.",
                "Rzeczy, które ciągle odkładasz.",
                "Drobnych zadań zebranych razem: jedno pomodoro na wszystkie e-maile.",
              ],
            },
            bad: {
              title: "Nie pasuje do",
              items: [
                "Pracy złożonej z przerw (obsługa klienta, dyżury).",
                "Głębokiej pracy, która płynie godzinę i dłużej: może przyda się dłuższy blok.",
                "Spotkań i pracy zespołowej.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro czy bloki czasu w kalendarzu? Jedno nie wyklucza drugiego. Bloki ustalają, **co** robisz w której części dnia, pomodoro — **jak** pracujesz wewnątrz bloku.",
          },
        ],
      },
      {
        id: "bledy",
        h2: "Częste błędy i jak dopasować technikę",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "To musi być dokładnie 25 minut.", fact: "25/5 to standard Cirillo. Wielu osobom bardziej pasuje 50/10 albo 15/3. Liczy się stały blok i prawdziwa przerwa." },
              { myth: "Pominięcie przerwy oszczędza czas.", fact: "Przerwy są częścią metody. Bez nich uwaga rozmywa się już w drugiej godzinie." },
              { myth: "Przerwane pomodoro i tak się liczy.", fact: "W oryginalnej metodzie przerwane pomodoro się nie liczy: zaczyna się od nowa. Licznik pokazuje prawdziwy czas skupienia." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Czasem pada pytanie, czy to podejście pomaga przy ADHD. Wielu osobom bloki z minutnikiem są wygodne, ale pytania o ADHD lepiej omówić ze specjalistą.",
          },
          {
            t: "cta",
            href: "/testy-kognitywne/tablica-schultego",
            title: "Rozgrzej uwagę",
            text: "Minuta z tablicą Schultego to dobry sposób, żeby wejść w tryb pracy przed pierwszym pomodoro.",
            button: "Do tablicy Schultego",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Dlaczego akurat 25 minut?",
        a: "Tak ustalił Francesco Cirillo: dość długo, żeby zrobić postęp, i dość krótko, żeby łatwo zacząć. Badań, które dowodziłyby, że 25 minut to ideał, nie ma: dopasuj czas do siebie.",
      },
      {
        q: "Ile trwa sesja pomodoro?",
        a: "Klasycznie 25 minut pracy i 5 minut przerwy, a po czterech takich blokach dłuższa przerwa 15–30 minut. Cała runda trwa więc około dwóch godzin.",
      },
      {
        q: "Co robić w 5-minutowej przerwie?",
        a: "To, co regeneruje uwagę: wstać, przeciągnąć się, przejść się, napić wody, popatrzeć w dal. Zaczynanie nowego zadania albo nurkowanie w wiadomościach to zły pomysł.",
      },
      {
        q: "Co jeśli ktoś przerwie w połowie pomodoro?",
        a: "Jeśli sprawa może poczekać, zapisz ją i wróć do zadania. Jeśli nie, zatrzymaj pomodoro, zajmij się nią i zacznij nowe.",
      },
      {
        q: "Czy są badania nad tą techniką?",
        a: "Bezpośrednich mało. Badania nad przerwami wspierają jej zasadę: krótkie, zaplanowane przerwy pomagają utrzymać uwagę i mniej się męczyć.",
      },
      {
        q: "Czy ten pomodoro timer działa bez internetu?",
        a: "Tak. Otwarta strona działa w karcie przeglądarki, bez konta. Ustawienia i dzisiejszy licznik zostają tylko w twojej przeglądarce.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/testy-kognitywne/tablica-schultego", title: "Tablica Schultego", body: "Znajdź liczby po kolei, nie odrywając wzroku od środka." },
      { href: "/gry-logiczne/test-bourdona", title: "Test Bourdona", body: "Znajdź i policz znaki-cele: klasyk uwagi długotrwałej." },
      { href: "/artykuly/pamiec-robocza", title: "Pamięć robocza", body: "Dlaczego zmiany zadań zjadają uwagę." },
    ],
    published: "2026-12-02",
  },
];
