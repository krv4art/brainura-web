// Paginile de jocuri în română, partea a doua (02.12.2026). Nuclee — docs/growth/seo/pages/games/<key>.ro.md.
// Adresare „dumneavoastră”, fără forme de gen despre utilizator.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./ro-games";

const U = "2026-12-02";

export const RO_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Cartiere (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Cartiere",
    blurb: "Puzzle-ul japonez Shikaku: împărțiți tabla în dreptunghiuri după numere.",
    page: {
      title: "Shikaku: regulile jocului de logică japonez",
      description:
        "Shikaku este un puzzle japonez de logică: împărțiți tabla în dreptunghiuri cu aria egală cu numărul din interior. Reguli, sfaturi și niveluri în Brainura.",
      h1: "Shikaku: jocul de logică cu dreptunghiuri",
      cluster: "Shikaku · jocuri de logică · puzzle japonez",
      lead:
        "Shikaku este un puzzle japonez de logică: împărțiți tabla în dreptunghiuri astfel încât fiecare să conțină exact un număr, iar numărul să fie egal cu aria dreptunghiului. Numărați doar pătrățele, restul e logică. În Brainura jocul se numește „Cartiere”.",
      howToPlay: [
        { title: "Desenați", text: "Trageți cu degetul pe tablă ca să desenați un dreptunghi." },
        { title: "Un număr pe bucată", text: "În fiecare dreptunghi stă exact un număr." },
        { title: "Aria = numărul", text: "Numărul de pătrățele este egal cu acel număr." },
        { title: "Acoperiți tot", text: "Acoperiți toată tabla fără goluri sau suprapuneri. Atingeți un dreptunghi ca să-l ștergeți." },
      ],
      sections: [
        {
          id: "forme",
          h2: "Ce dreptunghiuri permite fiecare număr",
          blocks: [
            {
              t: "table",
              head: ["Număr", "Dreptunghiuri posibile", "Cum ajută"],
              rows: [
                ["1", "1×1", "Mereu un pătrățel: desenați imediat"],
                ["4", "1×4, 2×2, 4×1", "Trei forme, adesea încape doar una"],
                ["5, 7 (numere prime)", "1×5, 5×1 · 1×7, 7×1", "Doar benzi drepte: cel mult două direcții"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Patru forme: așteptați să se lămurească vecinii"],
              ],
            },
            shot("Cartiere", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "rezolvare",
          h2: "Cum se rezolvă un Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Începeți cu evidentul", text: "Unu-rile și numerele dintr-un colț sau prinse între alte numere au adesea o singură formă posibilă." },
                { title: "Priviți pătrățelele goale", text: "Dacă doar dreptunghiul unui singur număr poate ajunge la un pătrățel, acesta îi aparține. Asta deblochează adesea un puzzle greu." },
                { title: "Folosiți numerele prime", text: "5 sau 7 e mereu o bandă dreaptă: verificați cel mult două direcții." },
                { title: "Verificați după fiecare mutare", text: "Fiecare dreptunghi reduce posibilitățile vecinilor. Vedeți ce numere alăturate s-au lămurit acum." },
              ],
            },
          ],
        },
        {
          id: "jocuri-de-logica",
          h2: "Jocuri de logică din Japonia: niveluri și origine",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "primele table, multe indicii" },
                { value: "10×10", label: "cele mai mari table, mai puține indicii" },
                { value: "1", label: "soluție pe problemă, fără ghicit" },
              ],
            },
            {
              t: "p",
              text: "Tablele cresc prin 6×6, 7×7 și 8×8 până la 9×9 și 10×10. Puzzle-ul vine din Japonia, unde l-au făcut celebru revistele de jocuri de logică; în lume se numește **Shikaku** („a împărți în pătrate”), în Brainura „Cartiere”.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Care sunt regulile Shikaku?", a: "Împărțiți tabla în dreptunghiuri astfel încât fiecare să conțină exact un număr, iar aria să fie egală cu acel număr. Fiecare pătrățel aparține unui singur dreptunghi." },
        { q: "Trebuie să ghicesc?", a: "Nu. Fiecare problemă din Brainura are exact o soluție, care se găsește doar prin logică." },
        { q: "Ce jocuri de logică seamănă cu Shikaku?", a: "Sudoku și kakuro fac parte din aceeași familie de puzzle-uri numerice pe tablă. Sudoku există și în Brainura." },
        { q: "„Cartiere” este gratuit?", a: "Este un joc Premium, inclus în abonamentul Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Desen în oglindă (desen simetric) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "desen-simetric",
    name: "Desen în oglindă",
    blurb: "Desenați a doua jumătate a imaginii, simetric față de axă.",
    page: {
      title: "Desen simetric: completați jumătatea în oglindă",
      description:
        "Desen simetric ca joc de gândire spațială: completați jumătatea simetrică a unei imagini, pătrățel cu pătrățel. Regula simetriei, niveluri și sfaturi.",
      h1: "Desen simetric: completați desenul în oglindă",
      cluster: "desen simetric · desen în oglindă · gândire spațială",
      lead:
        "La desenul simetric, jumătate din imagine e pe o grilă. Desenați cealaltă jumătate: reflexia exactă într-o oglindă pusă pe axa punctată, cu degetul, pătrățel cu pătrățel.",
      howToPlay: [
        { title: "Porniți de la axă", text: "Atingeți punctul de start de pe linia punctată." },
        { title: "Desenați", text: "Mișcați degetul. Linia rămâne dreaptă, iar un colț se fixează când schimbați direcția." },
        { title: "Corectați cu grijă", text: "Revenirea pe propria linie o șterge, dar fiecare colț șters costă precizie." },
        { title: "Final", text: "Ajungeți la cercul de final și vedeți cât de exactă e jumătatea dumneavoastră." },
      ],
      sections: [
        {
          id: "de-ce-greu",
          h2: "De ce desenul simetric e mai greu decât pare",
          blocks: [
            {
              t: "p",
              text: "O oglindă schimbă stânga cu dreapta, dar lasă susul și josul pe loc. Mâna vrea să copieze forma ca atare, așa că fiecare cotitură e o mică decizie: spre axă sau dinspre axă? Cu cât linia se depărtează de axă, cu atât e mai ușor să pierdeți distanța: o greșeală de un pătrățel la primul colț o trageți după dumneavoastră până la final.",
            },
            {
              t: "table",
              head: ["Nivel", "Ce vedeți în timp ce desenați"],
              rows: [
                ["1–10", "Drumul corect, ca o urmă palidă"],
                ["11+", "Nimic: desenați pe nevăzute, soluția apare la final"],
                ["Mai sus", "Mai multe colțuri și mai multe părți separate ale imaginii"],
              ],
            },
            shot("Desen în oglindă", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simetria",
          h2: "Desen în oglindă pe grilă: regula în trei rânduri",
          blocks: [
            {
              t: "p",
              text: "Simetria în oglindă e peste tot: aripile fluturilor, fațadele multor clădiri, o frunză, propria noastră față, care totuși nu e niciodată perfect simetrică. Pentru că o vedem mereu, pare ușor de imitat. Creierul recunoaște imediat o formă simetrică, dar s-o construiești punct cu punct e altceva: trebuie să măsurați distanțe și să inversați direcțiile în minte.",
            },
            {
              t: "table",
              head: ["Pe model", "În jumătatea pe care o desenați"],
              rows: [
                ["Două pătrățele la stânga axei", "Două pătrățele la dreapta axei"],
                ["O linie în sus spre dreapta", "O linie în sus spre stânga"],
                ["Un colț sus", "Un colț la aceeași înălțime"],
              ],
              note: "Distanțele față de axă rămân aceleași, direcțiile orizontale se inversează, înălțimea nu se schimbă.",
            },
          ],
        },
        {
          id: "sfaturi",
          h2: "Cum desenați exact a doua jumătate",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Urmăriți întâi cu privirea", text: "O privire de-a lungul modelului înainte să începeți vă scutește de ștersături." },
                { title: "Numărați pătrățele, nu ghiciți", text: "Fiecare colț reflectat e la aceeași distanță de axă ca originalul." },
                { title: "Din colț în colț", text: "Găsiți următorul colț al modelului, reflectați-i poziția și abia apoi trageți linia." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Nu e testul de desen în oglindă din laborator",
              text: "În sarcina clasică de laborator urmăriți o figură văzându-vă mâna doar în oglindă. Aici mâna o vedeți normal, iar jumătatea reflectată o desenați chiar dumneavoastră.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ce antrenează desenul simetric?", a: "Gândirea spațială: a ține o formă în minte și a o întoarce. Un exercițiu plăcut chiar pentru această abilitate; promisiunile unor beneficii mari pentru creier nu sunt confirmate de cercetare." },
        { q: "E același lucru cu desenul cu ambele mâini deodată?", a: "Nu. Desenul cu ambele mâini deodată ține de coordonare: pentru asta Brainura are jocul „Desen sincron”. Aici o singură mână desenează jumătatea simetrică." },
        { q: "Este testul de desen în oglindă?", a: "Nu. În testul clasic urmăriți o figură privindu-vă mâna într-o oglindă. Aici vedeți mâna normal și desenați dumneavoastră jumătatea reflectată." },
        { q: "Jocul este gratuit?", a: "Este un joc Premium, inclus în abonamentul Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ghicește emoția (expresii faciale) ─────────────────────────
  {
    key: "read-the-face",
    slug: "expresii-faciale",
    name: "Ghicește emoția",
    blurb: "Numiți emoția de pe chip, de la un zâmbet larg la o clipă de dispreț.",
    page: {
      title: "Expresii faciale: joc de recunoaștere a emoțiilor",
      description:
        "Jocul „Ghicește emoția”: recunoașteți emoțiile după expresiile faciale, de la un zâmbet larg la dispreț, și învățați să deosebiți expresiile asemănătoare.",
      h1: "Expresii faciale: emoțiile de pe chip",
      cluster: "expresii faciale · recunoașterea emoțiilor · microexpresii",
      lead:
        "Principiul e simplu: apare un chip, iar dumneavoastră numiți emoția pe care o exprimă. La nivelurile înalte, expresiile faciale devin mai fine, apar doar o fracțiune de secundă sau se văd doar ochii. Așa exersați citirea emoțiilor de pe chip, în runde scurte.",
      howToPlay: [
        { title: "Priviți", text: "Apare un chip. Atingeți emoția pe care o arată." },
        { title: "Răspundeți repede", text: "Cu cât răspundeți mai repede, cu atât primiți mai multe puncte pe chip." },
        { title: "Învățați din greșeli", text: "Greșeală? Chipul apare cu expresia completă, iar numele corect se aprinde." },
        { title: "Avansați", text: "Emoțiile devin mai fine și răspunsurile mai asemănătoare. Mai încolo chipul doar clipește, uneori se văd doar ochii." },
      ],
      sections: [
        {
          id: "recunoastere",
          h2: "Recunoașterea emoțiilor: cum deosebiți expresiile faciale",
          blocks: [
            {
              t: "table",
              caption: "Expresii faciale: la ce să vă uitați",
              head: ["Emoție", "Semne"],
              rows: [
                ["**Bucurie** (sinceră)", "Obrajii se ridică și apar riduri de râs în jurul ochilor. Zâmbetul de politețe rămâne adesea doar pe buze."],
                ["**Surpriză**", "Sprâncenele se ridică în arc, ochii se deschid larg, maxilarul coboară."],
                ["**Frică**", "Tot ochi larg deschiși, dar sprâncenele se apropie, iar buzele se întind lateral."],
                ["**Furie**", "Sprâncene coborâte și strânse, buze presate."],
                ["**Dezgust**", "Nasul se încrețește, buza de sus se ridică."],
                ["**Dispreț**", "Pe o singură parte: un colț al gurii se încordează și se ridică."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Frică sau surpriză?",
              text: "La ambele, ochii se deschid larg. Priviți sprâncenele: ridicate în arc înseamnă surpriză, apropiate înseamnă frică.",
            },
            shot("Ghicește emoția", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "chipuri",
          h2: "Chipuri desenate de cod: cum apar",
          blocks: [
            {
              t: "p",
              text: "Chipurile sunt desenate chiar de aplicație, pornind de la mișcările mușchilor din care e alcătuită fiecare expresie, după **Sistemul de codificare a acțiunilor faciale (FACS)** folosit de cercetători. Astfel jocul poate regla exact cât de puternică e o expresie și poate arăta aceeași emoție pe chipuri de vârste și înfățișări diferite.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emoții: cele șase clasice plus disprețul" },
                { value: "1", label: "dintre ele se vede doar pe o parte a feței" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Și microexpresiile?",
              text: "Clipirea scurtă a chipului la nivelurile înalte amintește de așa-numitele microexpresii. Dar este un exercițiu de atenție la chipuri, nu un „detector de minciuni”: din mimică nu se poate deduce sigur dacă cineva minte.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Se poate învăța recunoașterea emoțiilor?", a: "Cu exercițiu, oamenii recunosc mai repede și mai precis expresiile faciale în sarcini ca aceasta. Într-o conversație reală contează și contextul, vocea și postura: priviți jocul ca antrenament al atenției, nu ca test de empatie." },
        { q: "Ce emoții apar în joc?", a: "Bucuria, tristețea, furia, frica, surpriza, dezgustul și disprețul, la intensități diferite." },
        { q: "Este un test de inteligență emoțională?", a: "Nu. Testele de inteligență emoțională sunt chestionare despre comportament și relații. „Ghicește emoția” este un joc de recunoaștere a expresiilor faciale." },
        { q: "Jocul este gratuit?", a: "Este un joc Premium, inclus în abonamentul Premium. Tot în Premium intră și „Empatie”, un joc mai rapid despre expresii plăcute și neplăcute." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Linii încurcate ─────────────────────────
  {
    key: "line-tracing",
    slug: "linii-incurcate",
    name: "Linii încurcate",
    blurb: "Urmăriți cu privirea o linie din încâlceală și găsiți unde se termină.",
    page: {
      title: "Linii încurcate: exercițiu de percepție vizuală",
      description:
        "„Linii încurcate”: urmăriți o linie printr-o încâlceală doar cu privirea și găsiți unde se termină. Exercițiu de percepție vizuală și atenție pentru adulți.",
      h1: "Linii încurcate: urmăriți linia cu privirea",
      cluster: "linii încurcate · percepție vizuală · labirint de linii",
      lead:
        "În stânga cifre, în dreapta litere, la mijloc un ghem de linii care se încrucișează. Urmăriți o linie doar cu privirea și atingeți litera la care se termină. Nu sunt fișe pentru preșcolari: zeci de intersecții și un cronometru.",
      howToPlay: [
        { title: "Găsiți începutul", text: "Sub ghem apare o cifră. Căutați-i linia în partea stângă." },
        { title: "Urmăriți cu privirea", text: "Urmați linia prin toate intersecțiile, fără deget." },
        { title: "Atingeți capătul", text: "Atingeți litera la care se termină linia." },
        { title: "Avansați", text: "La nivelurile înalte apar mai multe linii, intersecții și bucle." },
      ],
      sections: [
        {
          id: "origine",
          h2: "De unde vine ideea",
          blocks: [
            {
              t: "p",
              text: "Jocul se bazează pe **Groffman Visual Tracing Test**, o sarcină din cercetările despre vedere și atenție: urmăriți cu privirea o linie dintr-un ghem, fără să folosiți degetul. Ochii trebuie să rămână pe un singur traseu, în timp ce zeci de altele încearcă să-i abată.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Încercați pe hârtie",
              text: "Desenați cu pixul cinci linii lungi și sinuoase care se încrucișează cât mai des, scrieți cifre în stânga și litere în dreapta, apoi rugați pe cineva să spună doar din priviri unde se termină linia 3. Apoi schimbați rolurile. Veți vedea repede că intersecțiile ascuțite sunt cele mai grele: exact acolo apar și în joc cele mai multe greșeli.",
            },
            shot("Linii încurcate", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "sfaturi",
          h2: "Percepție vizuală: cum nu pierdeți linia",
          blocks: [
            {
              t: "ul",
              items: [
                "**Încetiniți la intersecții.** Cele mai multe greșeli apar acolo unde două linii se ating sub un unghi ascuțit. Verificați încotro merge linia înainte să continuați.",
                "**Fără mâini.** Cu degetul e mai ușor, și tocmai de aceea jocul acesta e despre ochi.",
                "**Ați pierdut linia? Începeți din nou.** Întoarceți-vă la început în loc să ghiciți în mijlocul ghemului.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Încă un exercițiu doar pentru ochi",
              text: "Tabelul Schulte: găsiți numerele de la 1 la 25 în ordine cu vederea periferică.",
              button: "Încercați online",
            },
          ],
        },
      ],
      faq: [
        { q: "Ce antrenează acest exercițiu?", a: "Urmărirea unei linii printre distractori cere mișcări oculare de urmărire și atenție selectivă. Ca la orice joc pentru minte, progresați mai ales în jocul însuși." },
        { q: "De ce nu urmăriți linia cu degetul?", a: "Cu degetul e mult mai ușor: el ține locul în timp ce privirea rătăcește. Scopul e ca doar privirea să țină traseul." },
        { q: "Sunt exerciții pentru copii?", a: "Fișele de percepție vizuală pentru preșcolari exersează altceva. Acest joc e pentru adulți: zeci de linii care se intersectează, bucle și cronometru." },
        { q: "Jocul este gratuit?", a: "Da, este unul dintre jocurile gratuite din Brainura, fără reclame." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (ghicitori matematice cu imagini) ─────────────────────────
  {
    key: "mathmoji",
    slug: "ghicitori-matematice-cu-imagini",
    name: "Mathmoji",
    blurb: "Calcule cu imagini: aflați cât valorează fiecare simbol și rezolvați ultimul rând.",
    page: {
      title: "Ghicitori matematice cu imagini și emoji",
      description:
        "Ghicitori matematice cu imagini pentru adulți: aflați numărul din spatele fiecărui simbol și rezolvați ultimul calcul. Un exemplu cu răspuns și capcane.",
      h1: "Ghicitori matematice cu imagini: jocul „Mathmoji”",
      cluster: "ghicitori matematice cu imagini · ecuații cu emoji · ghicitori cu fructe",
      lead:
        "Câteva calcule în care simbolurile țin locul numerelor. Aflați cât valorează fiecare imagine și rezolvați ultimul rând. Astfel de ghicitori circulă pe rețelele sociale; în Brainura jocul se numește „Mathmoji”.",
      howToPlay: [
        { title: "Priviți", text: "Fiecare simbol înseamnă un anumit număr." },
        { title: "Rezolvați pas cu pas", text: "Începeți cu calculul cu o singură necunoscută, apoi înlocuiți." },
        { title: "Răspundeți", text: "Rezolvați ultimul rând și alegeți răspunsul corect." },
      ],
      sections: [
        {
          id: "exemplu",
          h2: "Ghicitori matematice cu imagini: un exemplu cu răspuns",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "E un singur fel de simbol, deci un măr valorează **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + două banane = 18, deci o banană valorează **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metoda",
          h2: "Ecuații cu emoji: metoda în patru pași",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Găsiți rândul cel mai simplu", text: "Cel cu un singur fel de simbol sau cu două, dintre care unul îl știți deja." },
                { title: "Notați valoarea", text: "În minte sau pe hârtie: 🍎 = 10. Nu vă bazați pe impresie." },
                { title: "Înlocuiți", text: "Puneți valoarea găsită în celelalte rânduri: fiecare are acum o necunoscută mai puțin." },
                { title: "Recitiți ultimul rând", text: "Verificați semnele, numărul de simboluri și ce se cere înainte să alegeți răspunsul." },
              ],
            },
            {
              t: "p",
              text: "E aceeași metodă ca la sistemele de ecuații de la școală, doar că în loc de x și y sunt fructe și animale. Cine o urmează pas cu pas greșește mult mai rar decât cine ghicește din ochi.",
            },
          ],
        },
        {
          id: "capcane",
          h2: "Cum să nu cădeți în capcane",
          blocks: [
            {
              t: "p",
              text: "Răspunsurile greșite nu sunt la întâmplare: vin din greșeli tipice. Un răspuns prea ușor merită verificat:",
            },
            {
              t: "ul",
              items: [
                "**semn încurcat**: + citit ca −;",
                "**factor uitat**: un simbol numărat o dată în loc de două;",
                "un răspuns **cu unu mai mare sau mai mic**;",
                "**valori inversate** pentru două simboluri.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "La unele ghicitori întrebarea e inversă: atunci se cere valoarea unui simbol sau semnul care lipsește din calcul. Citiți întâi ce se cere, apoi calculați.",
            },
          ],
        },
        {
          id: "retele",
          h2: "De ce aceste ghicitori se distribuie atât de mult",
          blocks: [
            {
              t: "p",
              text: "Calculele cu imagini par o glumă, dar sunt algebră adevărată: fiecare simbol e o variabilă, iar rezolvarea e aceeași înlocuire ca la școală. Imagini simple și un ultim rând viclean: de aceea se distribuie și se discută răspunsul.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Trebuie să mă pricep la matematică?", a: "Nu. Calculele sunt simple, dificultatea stă în citirea atentă și în logica pas cu pas." },
        { q: "Sunt ghicitori pentru copii?", a: "Primele niveluri le trece oricine, dar apoi vin ghicitori mai vicleene, gândite pentru adulți: capcane printre răspunsuri și întrebări inverse." },
        { q: "„Mathmoji” este gratuit?", a: "Este un joc Premium, inclus în abonamentul Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Șarpele matematic ─────────────────────────
  {
    key: "math-snake",
    slug: "sarpele-matematic",
    name: "Șarpele matematic",
    blurb: "Conduceți șarpele spre rezultatul corect: un număr greșit încheie jocul.",
    page: {
      title: "Șarpele matematic: jocul cu șarpele și calcule",
      description:
        "Șarpele matematic este jocul cu șarpele, cu calcule: conduceți șarpele spre rezultatul corect, un număr greșit încheie jocul. Reguli și sfaturi.",
      h1: "Șarpele matematic: jocul cu șarpele care calculează",
      cluster: "Șarpele matematic · jocul cu șarpele · jocuri matematice online",
      lead:
        "Clasicul joc cu șarpele, cu o răsucire: deasupra terenului apare un calcul, iar șarpele trebuie să mănânce rezultatul corect. Dacă mușcă din numărul greșit, jocul s-a terminat.",
      howToPlay: [
        { title: "Calculați", text: "Rezolvați calculul din balon." },
        { title: "Conduceți", text: "Cu săgețile duceți șarpele spre rezultatul corect." },
        { title: "Fără greșeli", text: "Un număr greșit încheie imediat jocul." },
        { title: "Creșteți", text: "Fiecare răspuns corect aduce un calcul nou și un șarpe mai lung. Pe la margini ieșiți pe partea cealaltă, dar nu aveți voie să vă mușcați coada." },
      ],
      sections: [
        {
          id: "doua-sarcini",
          h2: "Jocul cu șarpele: două sarcini deodată",
          blocks: [
            {
              t: "p",
              text: "Jocul vă obligă să calculați și să planificați un traseu în același timp. Nu vă puteți opri să vă gândiți: șarpele se mișcă tot timpul, deci răspunsul trebuie să vină în timp ce îl conduceți. Mai încolo calculele devin mai grele, iar șarpele mai rapid și mai lung.",
            },
            {
              t: "p",
              text: "De aceea aici se strică mai des traseul decât calculul: în timp ce căutați rezultatul, trebuie să știți unde sunt capul și coada și ce drum spre numărul corect e încă liber. Calculul mental și planificarea se luptă pentru aceeași atenție.",
            },
            {
              t: "compare",
              good: { title: "Se poate repara", items: ["O cotitură greșită", "Un ocol lung", "Trecerea prin margine"] },
              bad: { title: "Jocul se termină", items: ["A mânca un număr greșit", "A-ți mușca propria coadă"] },
            },
            shot("Șarpele matematic", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "sfaturi",
          h2: "Sfaturi pentru jocul cu șarpele",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Întâi calculați, apoi conduceți", text: "O cotitură greșită se repară, un număr greșit nu." },
                { title: "Folosiți marginile", text: "Ieșirea pe o parte și intrarea pe cealaltă e adesea drumul cel mai scurt." },
                { title: "Atenție la coadă", text: "Când șarpele crește, faceți cotiturile astfel încât să rămână loc pentru următoarea." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Joc Premium",
              text: "Jocurile Premium sunt incluse în abonamentul Premium. Un început bun este „Calcul rapid”, antrenamentul gratuit de calcul mental, unul dintre jocurile matematice online din Brainura.",
            },
          ],
        },
      ],
      faq: [
        { q: "Ce fel de calcule conține?", a: "Calcul mental rapid, care devine mai greu pe măsură ce jocul avansează." },
        { q: "Prin ce diferă de jocul obișnuit cu șarpele?", a: "Comenzile sunt aceleași, dar există o singură „hrană” corectă: rezultatul corect al calculului. Orice alt număr încheie jocul, deci întâi calculați, apoi conduceți." },
        { q: "„Șarpele matematic” este gratuit?", a: "Este un joc Premium, inclus în abonamentul Premium. Alternativa gratuită este „Calcul rapid”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Citire în oglindă (scriere în oglindă) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "scriere-in-oglinda",
    name: "Citire în oglindă",
    blurb: "Citiți un text în oglindă și răspundeți la o întrebare.",
    page: {
      title: "Scriere în oglindă: cum o citiți mai repede",
      description:
        "Un text scurt în scriere în oglindă sau cu capul în jos, apoi o întrebare. De ce se citește greu, cum îl citiți mai repede și ce a făcut Leonardo da Vinci.",
      h1: "Scriere în oglindă: text reflectat și întors",
      cluster: "scriere în oglindă · citire în oglindă · citit invers",
      lead:
        "Un text scurt e scris în oglindă, ca și cum l-ați vedea într-o oglindă. Citiți-l înainte să expire timpul și răspundeți la o întrebare. Jocul are un frate, „Citire inversată”, în care textul stă cu capul în jos.",
      howToPlay: [
        { title: "Citiți", text: "Citiți atent textul reflectat. Aveți atâta timp cât permite nivelul." },
        { title: "Răspundeți", text: "Răspundeți la o întrebare despre ce ați citit." },
        { title: "Avansați", text: "La nivelurile înalte unele cuvinte se estompează, literele se apropie, iar textul se înclină." },
      ],
      sections: [
        {
          id: "de-ce-greu",
          h2: "De ce scrierea în oglindă se citește greu",
          blocks: [
            { t: "p", text: "Un cititor experimentat recunoaște un cuvânt întreg dintr-o privire. Dacă textul e reflectat, scurtătura dispare:" },
            {
              t: "ul",
              items: [
                "litere ca **b** și **d**, **p** și **q** se transformă una în alta;",
                "formele cunoscute ale cuvintelor dispar;",
                "ochii trebuie să meargă de la dreapta la stânga.",
              ],
            },
            {
              t: "p",
              text: "De aceea citirea în oglindă merge întâi încet, ca un citit invers: citiți aproape literă cu literă și accelerați pe măsură ce formele reflectate devin familiare. Pentru că după text urmează întrebări, nu e de ajuns să-l descifrați: trebuie să păstrați conținutul cât timp atenția e la litere.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Încercați fără aplicație",
              text: "Scrieți-vă numele pe o foaie, țineți-o cu scrisul spre fereastră sau în fața unei oglinzi și citiți reflexia cu voce tare. Apoi faceți la fel cu o propoziție mai lungă. De obicei primul cuvânt merge greu, iar după câteva secunde ochiul începe să prindă literele reflectate: exact ce antrenează jocul, doar că acasă.",
            },
            shot("Citire în oglindă", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Scriere în oglindă: de la Leonardo da Vinci la acest joc",
          blocks: [
            {
              t: "p",
              text: "Cel mai faimos maestru al acestui scris este Leonardo da Vinci: și-a umplut caietele cu un scris reflectat, de la dreapta la stânga.",
            },
            {
              t: "table",
              head: ["Joc", "Cum e întors textul", "Acces"],
              rows: [
                ["**Citire inversată**", "Cu capul în jos", "Gratuit"],
                ["**Acest joc**", "Reflectat de la stânga la dreapta", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "La copiii care învață să scrie, literele întoarse și scrisul în oglindă sunt frecvente și de obicei trec de la sine. Dacă vă îngrijorează, discutați cu un specialist (învățător, logoped sau medic): acest joc nu spune nimic despre asta.",
            },
          ],
        },
        {
          id: "sfaturi",
          h2: "Cum citiți mai repede un text reflectat",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Începeți din dreapta", text: "Găsiți începutul rândului și citiți în blocuri de două-trei cuvinte." },
                { title: "Sprijiniți-vă pe sens", text: "Dacă tema e clară, ghiciți multe cuvinte după primele litere." },
                { title: "Nu vă întoarceți", text: "Citiți mai departe: întrebările privesc ideea principală, nu fiecare cuvânt." },
              ],
            },
            {
              t: "cta",
              href: "/articole/citire-rapida",
              title: "Și cu cititul obișnuit cum stăm?",
              text: "Ce spune cercetarea despre citirea rapidă și cum citiți cu adevărat mai repede fără să pierdeți conținutul.",
              button: "Citiți articolul",
            },
          ],
        },
      ],
      faq: [
        { q: "Are rost să exersați citirea în oglindă?", a: "E un mod plăcut de a face din nou grea o abilitate devenită automată, iar cu exercițiu citiți mai repede. Dovezi că îmbunătățește citirea sau gândirea în general nu există: priviți-o ca pe o provocare." },
        { q: "Care e diferența față de scrierea în oglindă?", a: "Sunt două fețe ale aceluiași lucru: la scrierea în oglindă scrieți cu litere reflectate, ca Leonardo; aici citiți un asemenea text." },
        { q: "Cititul invers e același lucru?", a: "Aproape. Cititul invers înseamnă de obicei a citi cuvintele de la coadă; aici e reflectat tot textul, deci și literele sunt întoarse." },
        { q: "Jocurile de citire sunt gratuite?", a: "„Citire inversată” e gratuit, acest joc face parte din Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Testul Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "testul-bourdon",
    name: "Testul Bourdon",
    blurb: "Proba de baraj a lui Bourdon ca joc: găsiți și numărați toate țintele din tabel.",
    page: {
      title: "Testul Bourdon: un test de atenție sub formă de joc",
      description:
        "Testul Bourdon ca joc de atenție: numărați litere, cifre, puncte de zar sau constelații. Originea testului, proba de baraj și cum evitați greșelile.",
      h1: "Testul Bourdon: testul clasic de atenție ca joc",
      cluster: "testul Bourdon · test de atenție · test de baraj",
      lead:
        "Testul Bourdon sub formă de joc: în Brainura aveți un tabel plin de semne și o singură țintă. Parcurgeți atent tabelul, numărați fiecare apariție a țintei și alegeți numărul corect înainte să expire timpul.",
      howToPlay: [
        { title: "Priviți ținta", text: "Deasupra tabelului apare o literă, o cifră, o față de zar sau o constelație." },
        { title: "Căutați și numărați", text: "Numărați fiecare apariție a țintei în tabel." },
        { title: "Alegeți numărul", text: "Alegeți totalul corect dintre răspunsuri." },
        { title: "La timp", text: "Răspundeți înainte să expire timpul. La nivelurile înalte, tabelele sunt mai dense și semnele mai asemănătoare." },
      ],
      sections: [
        {
          id: "moduri",
          h2: "Patru moduri",
          blocks: [
            {
              t: "table",
              head: ["Mod", "Ce numărați", "Unde e dificultatea"],
              rows: [
                ["**Litere**", "Litera țintă", "Litere asemănătoare, ca b și d"],
                ["**Cifre**", "Cifra țintă", "Cifre asemănătoare, ca 6 și 9"],
                ["**Zar**", "O față de zar", "A deosebi cinci și șase puncte dintr-o privire"],
                ["**Constelații**", "Un model de stele", "Modele în loc de semne"],
              ],
            },
            shot("Testul Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "ce-este",
          h2: "Ce este testul Bourdon",
          blocks: [
            {
              t: "p",
              text: "Sarcina vine de la psihologul francez **Benjamin Bourdon**, care la sfârșitul secolului al XIX-lea a descris o probă în care se taie litere. Variantele ei, **probele de baraj**, se folosesc și azi în psihologie pentru a vedea cât de susținută și selectivă e atenția cuiva: cât de uniform parcurge persoana materialul fără să sară ținte sau să le numere de două ori. În România, multă lume o știe din testările psihologice, de exemplu pentru permisul auto.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Un joc, nu o evaluare",
              text: "La psiholog este un instrument de măsură cu procedură strictă și norme. Aici este un joc de exercițiu pentru adulți: ca test de atenție, rezultatul nu înseamnă nimic, iar o tulburare de atenție o poate evalua doar un specialist.",
            },
          ],
        },
        {
          id: "familia",
          h2: "Test de baraj: o familie de sarcini",
          blocks: [
            {
              t: "p",
              text: "După Bourdon au apărut multe sarcini asemănătoare. Toate au aceeași structură: mult material de parcurs, puține ținte printre semne asemănătoare și un timp care curge.",
            },
            {
              t: "table",
              head: ["Sarcina", "Ce căutați"],
              rows: [
                ["**Barajul de litere**", "Una sau două litere în rânduri de litere tipărite"],
                ["**Testul d2**", "Litera d cu două liniuțe, printre d și p cu alt număr de liniuțe"],
                ["**Acest joc**", "Litere, cifre, fețe de zar sau constelații, numărate în loc să fie tăiate"],
              ],
              note: "În psihologie, aceste sarcini se aplică după reguli stricte; în joc servesc doar exercițiului.",
            },
          ],
        },
        {
          id: "fara-greseli",
          h2: "Cum faceți un test de atenție fără greșeli",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Urmați un traseu fix", text: "Rând cu rând, ca la citit. Salturile prin tabel sunt prima cauză a omisiunilor și a numărării duble." },
                { title: "Numărați pe parcurs", text: "Țineți socoteala pe drum, în loc să vreți să vedeți totalul dintr-o privire." },
                { title: "Verificați semnele asemănătoare", text: "O a doua privire rapidă costă mai puțin decât un răspuns greșit." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Încă un exercițiu clasic de atenție",
              text: "Testul Stroop: alegeți culoarea, nu cuvântul, și măsurați efectul de interferență.",
              button: "Încercați online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ce măsoară o probă de baraj?", a: "Atenția susținută și selectivă: capacitatea de a căuta mult timp și precis o țintă printre semne care distrag. Versiunea de joc e pentru exercițiu, nu pentru măsurare." },
        { q: "Este același test Bourdon ca la psiholog?", a: "Nu. Psihologul aplică o versiune standardizată, cu procedură precisă și norme. Acest joc împrumută doar ideea și e gândit ca antrenament pentru adulți." },
        { q: "Jocul este gratuit?", a: "Este un joc Premium, inclus în abonamentul Premium." },
      ],
      updated: U,
    },
  },
];
