// Paginile de jocuri în română (02.12.2026, același set ca EN/NL). Nuclee — docs/growth/seo/pages/games/<key>.ro.md.
// Mecanica ca pe paginile în engleză (verificată în codul aplicației). Numele jocurilor ca în aplicație
// (lib/models/brain_training/exercise_names/ro.dart). Adresare „dumneavoastră”, fără forme de gen despre utilizator.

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
  // Numele jocului e adesea cuvântul-cheie principal: nu-l repetați în alt/legendă, pe paginile scurte devine spam.
  alt: "Captură de ecran a jocului din aplicația Brainura",
  caption: "Așa arată jocul în aplicația Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять румынский интерфейс (capture_web.py --lang ro).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Joc Premium",
  text: "Jocurile Premium sunt incluse în abonamentul Premium.",
};

/** Adresele testelor în română (testul de viteză a citirii nu există în română). */
export const T = {
  memory: "/teste-cognitive/test-de-memorie",
  reaction: "/teste-cognitive/test-de-reactie",
  schulte: "/teste-cognitive/tabelul-schulte",
  stroop: "/teste-cognitive/testul-stroop",
};

export const RO_GAMES: LocalizedGame[] = [
  // ───────────────────────── 2048 (Unirea numerelor) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-online",
    name: "Unirea numerelor",
    blurb: "Mutați plăcuțele, uniți numerele egale și urcați cât mai sus.",
    page: {
      title: "2048 online: reguli, strategie și sfaturi",
      description:
        "Jucați 2048 online: cum funcționează jocul, cum se unesc plăcuțele și strategia colțului care câștigă. „Unirea numerelor” fără cronometru și fără reclame.",
      h1: "2048 online: reguli, strategie, record",
      cluster: "2048 online · joc 2048 · strategie 2048",
      lead:
        "În 2048 online mutați toate plăcuțele deodată, numerele egale se unesc în suma lor, iar scopul este o plăcuță cât mai mare înainte să se umple tabla. Strategia principală e simplă: țineți plăcuța cea mai mare într-un colț.",
      howToPlay: [
        { title: "Mutați", text: "Cu săgețile mutați toate plăcuțele deodată într-o direcție." },
        { title: "Uniți", text: "Două plăcuțe egale care se ciocnesc devin una cu valoare dublă: 2 + 2 = 4, 4 + 4 = 8 și așa mai departe." },
        { title: "Plăcuță nouă", text: "După fiecare mutare apare o plăcuță mică nouă într-un loc liber." },
        { title: "Tot mai sus", text: "Jocul se termină când nicio mutare nu mai schimbă tabla. Rezultatul este plăcuța cea mai mare." },
      ],
      sections: [
        {
          id: "puncte",
          h2: "Jocul 2048 în Brainura: puncte și stele",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "plăcuța pentru ★" },
                { value: "512", label: "plăcuța pentru ★★" },
                { value: "1024", label: "plăcuța pentru ★★★" },
              ],
            },
            {
              t: "p",
              text: "În 2048 din Brainura nu există niveluri: fiecare joc e același puzzle, iar dificultatea stă în tablă. **Nu există cronometru și nici limită de mutări**, așa că „Unirea numerelor” este jocul liniștit din Brainura. Răsplătește gândirea cu câteva mutări înainte, nu reflexele rapide.",
            },
            shot("Unirea numerelor", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategie",
          h2: "Strategie 2048: cum câștigați",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Alegeți un colț", text: "Țineți acolo plăcuța cea mai mare. Aproape orice joc bun se construiește în jurul unui colț, cu numerele mari de-a lungul unei margini." },
                { title: "Jucați cu două-trei direcții", text: "Uneori trebuie să ieșiți din colț: atunci o plăcuță mică poate lua locul celei mari." },
                { title: "Țineți marginea plină", text: "Dacă rândul cu plăcuțe mari e mereu plin, mutările laterale nu strică ordinea." },
                { title: "Uniți plăcuțele mici devreme", text: "Doiurile și patrurile risipite umplu repede tabla și încheie jocul." },
              ],
            },
            {
              t: "compare",
              good: { title: "Faceți", items: ["Construiți un rând descrescător de-a lungul unei margini", "Gândiți cu o mutare înainte de fiecare glisare", "Curățați devreme plăcuțele mici"] },
              bad: { title: "Evitați", items: ["Să mutați în toate cele patru direcții", "Să scoateți plăcuța mare din colț", "Să lăsați plăcuțele mici să se adune"] },
            },
          ],
        },
        {
          id: "exemplu",
          h2: "Cum se unesc plăcuțele: un exemplu de mutare",
          blocks: [
            {
              t: "table",
              head: ["Mutare", "Rândul de pe tablă", "Ce se întâmplă"],
              rows: [
                ["Început", "2 · 2 · 4 · 8", "Patru plăcuțe pe un rând"],
                ["Stânga", "4 · 4 · 8 · —", "Cei doi de 2 devin un 4, restul alunecă"],
                ["Iar stânga", "8 · 8 · — · —", "Cei doi de 4 devin un 8"],
                ["Iar stânga", "16 · — · — · —", "Cei doi de 8 devin 16"],
              ],
              note: "O plăcuță se unește cel mult o dată pe mutare, de aceea lanțul acesta durează trei mutări.",
            },
          ],
        },
        {
          id: "istorie",
          h2: "2048 online: de unde vine jocul",
          blocks: [
            {
              t: "p",
              text: "Jocurile cu plăcuțe care se unesc au devenit extrem de populare în 2014, după un joc web open-source cu plăcuța 2048 drept țintă, inspirat de jocuri mai vechi pentru telefon. Regulile se învață în câteva secunde, planificarea se dovedește surprinzător de adâncă.",
            },
          ],
        },
      ],
      faq: [
        { q: "„Unirea numerelor” este același lucru cu 2048?", a: "Regulile sunt aceleași: mutați, uniți numerele egale și nu lăsați tabla să se umple. În Brainura primiți stele și pentru plăcuțele 256, 512 și 1024, nu doar pentru 2048." },
        { q: "Există cronometru?", a: "Nu. Nici cronometru, nici limită de mutări: puteți cântări fiecare mutare în liniște." },
        { q: "Cum se câștigă la 2048 și care e cea mai bună strategie?", a: "Țineți plăcuța cea mai mare într-un colț, construiți de-a lungul acelei margini un rând descrescător și evitați mutările care scot plăcuța mare din colț." },
        { q: "Ce antrenează 2048?", a: "Planificarea cu câteva mutări înainte și urmărirea tablei. Ca la orice puzzle, câștigul rămâne mai ales în joc: date despre beneficii pentru abilitățile de zi cu zi aproape că nu există." },
        { q: "Jocul este gratuit?", a: "Da, „Unirea numerelor” este gratuit în Brainura și fără reclame. Iar pe această pagină jucați 2048 online imediat." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagrame ─────────────────────────
  {
    key: "anagrams",
    slug: "anagrame",
    name: "Anagrame",
    blurb: "Formați un cuvânt din literele amestecate înainte să expire timpul.",
    page: {
      title: "Anagrame online: formați cuvinte din litere",
      description:
        "Anagrame pentru adulți: formați cuvinte din litere amestecate cât timp curge cronometrul. Ce este o anagramă, nivelurile și trucuri de rezolvare.",
      h1: "Anagrame: un cuvânt din litere amestecate",
      cluster: "anagrame · cuvinte din litere · joc de cuvinte",
      lead:
        "La anagrame primiți câteva litere amestecate și căutați cuvântul ascuns în ele, înainte să expire timpul. O partidă e scurtă, dar e greu să vă opriți.",
      howToPlay: [
        { title: "Priviți", text: "Uitați-vă la literele amestecate și găsiți cuvântul pe care îl formează." },
        { title: "Scrieți", text: "Scrieți răspunsul și confirmați." },
        { title: "Indiciu", text: "În primele 50 de niveluri puteți cere un indiciu." },
        { title: "Repede", text: "Fiecare cuvânt are propriul cronometru. Rezolvați cât mai multe." },
      ],
      sections: [
        {
          id: "niveluri",
          h2: "Cum se îngreunează anagramele",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Cuvinte", "Ce se schimbă"],
              rows: [
                ["1–10", "Simple, uzuale", "Aproximativ un minut pe cuvânt"],
                ["11–30", "Medii", "Mai puțin timp"],
                ["31–40", "Grele", "Și mai puțin timp"],
                ["41–50", "Grele", "**Litere în plus** care nu fac parte din cuvânt"],
                ["51+", "Grele", "Litere în plus, **fără indicii**, sus sub 20 de secunde"],
              ],
            },
            {
              t: "p",
              text: "De la nivelul 41 nu aveți nevoie de toate literele vizibile, de la 51 nu mai există ajutor. Împreună transformă un joc de cuvinte relaxat într-o adevărată probă de vocabular sub presiunea timpului.",
            },
            shot("Anagrame", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "mai-repede",
          h2: "Cuvinte din litere: cum le găsiți mai repede",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Căutați terminațiile", text: "Româna are multe terminații tipice: -are, -ție, -ește, -uri, -ură. Puneți-le deoparte și rămâne o rădăcină scurtă." },
                { title: "Căutați prefixe", text: "Re-, ne-, în-, des-, pre-: odată găsit prefixul, restul cuvântului se descifrează mult mai ușor." },
                { title: "Căutați grupuri de litere", text: "Grupuri ca ch, gh, str sau ea stau adesea împreună. Încercați-le la începutul sau la sfârșitul cuvântului." },
                { title: "Cu voce tare", text: "Literele rostite într-o ordine nouă dezvăluie cuvântul mai repede decât privitul concentrat." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Un exemplu rezolvat",
              text: "**TROCAF** → căutați un grup cunoscut: CAR → rămân T, O, F → încercați CAR-T-OF → **CARTOF**.",
            },
          ],
        },
        {
          id: "de-ce",
          h2: "De ce jocurile de cuvinte bucură creierul",
          blocks: [
            {
              t: "p",
              text: "A amesteca literele și a forma din ele un cuvânt vă obligă să căutați cuvântul în memorie pe un drum neobișnuit: nu de la sens la cuvânt, ci de la câteva litere la cuvântul ascuns în ele. Tocmai această căutare face ca momentul găsirii să fie atât de satisfăcător.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Jocul regulat face mai rapidă căutarea grupurilor de litere și a cuvintelor. Un obicei bun, nu o terapie: după cercetările despre jocurile pentru minte, progresul rămâne mai ales în sarcina exersată.",
            },
          ],
        },
      ],
      faq: [
        { q: "Ce este o anagramă?", a: "Un cuvânt sau o propoziție obținută prin schimbarea ordinii literelor altui cuvânt, folosind fiecare literă o singură dată. „Lampă” și „palmă” sunt anagrame una a celeilalte." },
        { q: "Există limită de timp?", a: "Da. Fiecare cuvânt are propriul cronometru: aproximativ un minut la nivelurile ușoare și sub 20 de secunde la cele mai înalte." },
        { q: "Este un generator de anagrame?", a: "Nu, este un joc: cuvântul îl formați dumneavoastră. Instrumentele care formează cuvinte din litere în locul dumneavoastră sunt altceva." },
        { q: "Pot juca imediat?", a: "Da, pe această pagină există o versiune de 60 de secunde în care formați cât mai multe cuvinte." },
        { q: "Anagramele sunt gratuite?", a: "Da, „Anagrame” este unul dintre jocurile gratuite din Brainura, fără reclame." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Perechi de cărți (joc de memorie) ─────────────────────────
  {
    key: "card-match",
    slug: "joc-de-memorie",
    name: "Perechi de cărți",
    blurb: "Întoarceți cărțile și găsiți toate perechile.",
    page: {
      title: "Joc de memorie online: găsiți perechile de cărți",
      description:
        "Joc de memorie online pentru adulți: țineți minte cărțile, întoarceți câte două și găsiți toate perechile. Tabele de la 4×4 la 8×8 și sfaturi de memorare.",
      h1: "Joc de memorie online: perechi de cărți pentru adulți",
      cluster: "joc de memorie · jocuri de memorie · perechi de cărți",
      lead:
        "„Perechi de cărți” este jocul de memorie clasic pentru adulți: câteva secunde vedeți cărțile descoperite, apoi întoarceți câte două și căutați toate perechile cu cât mai puține greșeli. Pe această pagină puteți juca imediat.",
      howToPlay: [
        { title: "Rețineți", text: "La începutul rundei toate cărțile stau puțin descoperite. Rețineți cât mai multe." },
        { title: "Întoarceți două", text: "Cărțile se acoperă. Atingeți două ca să le întoarceți." },
        { title: "Pereche sau indiciu", text: "Dacă sunt identice, rămân descoperite. Dacă nu, se întorc la loc, dar acum știți încă două locuri." },
        { title: "Goliți tabla", text: "Găsiți toate perechile cu cât mai puține greșeli: mai puține ratări, rezultat mai bun." },
      ],
      sections: [
        {
          id: "niveluri",
          h2: "Cum cresc nivelurile",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "de perechi: de la tabelul 4×4 la 8×8" },
                { value: "3 s → 1 s", label: "pentru memorare înainte să se acopere cărțile" },
                { value: "Gratuit", label: "în aplicație, fără reclame" },
              ],
            },
            {
              t: "table",
              head: ["Tabel", "Perechi", "De ce aveți nevoie"],
              rows: [
                ["**4×4**, nivelul 1", "8", "Cărțile se rețin ușor."],
                ["Tabele medii", "cresc treptat", "Să rețineți câteva cărți sigur, nu pe toate vag."],
                ["**8×8**, niveluri înalte", "32", "Metodă: priviți rând cu rând și păstrați fiecare carte văzută."],
              ],
            },
            {
              t: "p",
              text: "Nivelul urmează rezultatul: când jucați bine, urcă; într-o zi mai slabă, coboară puțin. Pe tabelele mari nu întoarceți o carte la întâmplare dacă știți deja o pereche sigură.",
            },
            shot("Perechi de cărți", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "sfaturi",
          h2: "Jocuri de memorie: cum rețineți mai multe cărți",
          blocks: [
            {
              t: "ul",
              items: [
                "**Puțin, dar sigur.** În timpul previzualizării rețineți un rând sau un colț. Cine vrea să cuprindă tot tabelul de obicei nu reține nimic sigur.",
                "**Numiți ce vedeți.** „Pisică, stânga sus” spus în gând se reține mai bine decât imaginea singură.",
                "**Întâi marginile.** Colțurile și marginile se rețin mai ușor decât pătratele din mijlocul unui tabel mare.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Trucul „perechii gratuite”",
              text: "Nu știți nicio pereche? Întoarceți mai întâi o **carte nouă**, încă nedescoperită. Dacă se potrivește cu o carte reținută, perechea e a dumneavoastră.",
            },
          ],
        },
        {
          id: "ce-antreneaza",
          h2: "Ce antrenează un joc de memorie cu perechi",
          blocks: [
            {
              t: "p",
              text: "Jocul se sprijină pe **memoria de lucru vizuală**, depozitul de scurtă durată pentru cum arăta ceva și unde era. Fiecare ratare adaugă o carte și un loc pe care trebuie să le păstrați până găsiți perechea.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Jocurile de memorie îmbunătățesc memoria de zi cu zi.",
                  fact: "Exercițiul crește sigur scorul în joc; dovezi că efectul trece în memoria de zi cu zi aproape că nu există.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Cât de mare e capacitatea memoriei dumneavoastră?",
              text: "Faceți testul de memorie online gratuit: cifre în ordine și invers sau un șir într-un tabel.",
              button: "La test",
            },
          ],
        },
      ],
      faq: [
        { q: "Cum se joacă jocul de memorie cu perechi?", a: "Toate cărțile stau cu fața în jos. La fiecare tură întoarceți două: dacă sunt identice, luați perechea; dacă nu, le întoarceți la loc și țineți minte unde erau. Jocul se termină când toate perechile au fost găsite." },
        { q: "Este potrivit și pentru adulți?", a: "Da: este un mod simplu și plăcut de a pune la încercare memoria vizuală de scurtă durată, iar tabelele mari pun la încercare și jucătorii experimentați. Așteptați-vă la progres în joc; promisiunile despre o memorie mai bună în viața de zi cu zi nu sunt confirmate de cercetare." },
        { q: "Câte cărți are jocul?", a: "În Brainura jocul începe cu 16 cărți (8 perechi), iar la nivelurile cele mai înalte are 64 (32 de perechi)." },
        { q: "Jocul este gratuit?", a: "Da. „Perechi de cărți” este unul dintre cele 13 jocuri gratuite din Brainura, fără reclame. Pe această pagină îl puteți juca și online imediat." },
        { q: "Care e cea mai bună strategie?", a: "Rețineți bine câteva locuri în timpul previzualizării, întoarceți cărți noi înainte să ghiciți și luați imediat o pereche cunoscută. Pe tabelele mari, metoda bate norocul." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "reguli-sudoku",
    name: "Sudoku",
    blurb: "Sudoku clasic 9×9, diagonal și par-impar, fără reclame.",
    page: {
      title: "Reguli sudoku: cum se rezolvă sudoku, 3 tehnici",
      description:
        "Reguli sudoku, cele trei tehnici cele mai utile pentru a rezolva sudoku și nivelurile. Sudoku fără reclame în Brainura: clasic, diagonal și par-impar.",
      h1: "Reguli sudoku și trei tehnici care contează",
      cluster: "reguli sudoku · cum se rezolvă sudoku · sudoku diagonal",
      lead:
        "Regulile sudoku sunt simple: completați fiecare rând, fiecare coloană și fiecare pătrat de 3×3 cu cifrele de la 1 la 9, fără repetare. Începeți cu căsuțele în care încape o singură cifră, apoi căutați cifrele care mai au un singur loc în pătratul lor: așa se rezolvă majoritatea problemelor.",
      howToPlay: [
        { title: "Completați grila", text: "În fiecare rând, coloană și pătrat de 3×3 se află cifrele de la 1 la 9." },
        { title: "Fără repetare", text: "O cifră nu poate apărea de două ori în același rând, coloană sau pătrat." },
        { title: "Cum preferați", text: "Întâi căsuța și apoi cifra, sau întâi cifra și apoi căsuțele. Panoul de cifre e chiar sub grilă." },
        { title: "Notițe și anulare", text: "Notați candidații și anulați orice mutare. O cifră greșită dispare din grilă." },
      ],
      sections: [
        {
          id: "tehnici",
          h2: "Cum se rezolvă sudoku: trei tehnici care merită știute",
          blocks: [
            {
              t: "table",
              head: ["Tehnică", "Cum funcționează"],
              rows: [
                ["**Singular ascuns**", "Priviți câte o cifră pe rând. Dacă 7 poate sta într-un pătrat într-o singură căsuță, acolo îi e locul, chiar dacă acea căsuță are și alți candidați."],
                ["**Singular evident**", "Dacă într-o căsuță a mai rămas o singură cifră posibilă, scrieți-o."],
                ["**Pereche**", "Două căsuțe dintr-un rând în care încap doar aceleași două cifre: tăiați acele cifre din celelalte căsuțe ale rândului."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Sfaturi pentru variante",
              text: "La sudoku diagonal, diagonalele sunt două „rânduri” în plus: verificați-le la fel. La sudoku par-impar, semnul „par” sau „impar” înjumătățește candidații unei căsuțe încă dinainte să începeți.",
            },
          ],
        },
        {
          id: "reguli",
          h2: "Reguli sudoku în variante: de la ușor la diagonal",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Puzzle", "Ce se schimbă"],
              rows: [
                ["1–10", "Clasic", "46 de cifre date, fără cronometru: e de ajuns să priviți atent"],
                ["11–30", "Clasic", "Mai puține cifre date, apare o limită de timp"],
                ["31–50", "**Sudoku diagonal**", "Și cele două diagonale principale conțin cifrele de la 1 la 9"],
                ["de la 51", "**Sudoku par-impar**", "Fiecare căsuță goală e marcată ca pară sau impară"],
                ["Cel mai înalt", "Mixt", "Moduri alternante, cu puțin peste douăzeci de cifre date"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reclame, deloc" },
                { value: "1", label: "soluție pe problemă, găsită prin logică" },
                { value: "Gratuit", label: "unul dintre cele 13 jocuri gratuite" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "de-ce",
          h2: "Ce aduce sudoku zilnic",
          blocks: [
            {
              t: "p",
              text: "Sudoku nu cere calcule, doar logică: fiecare cifră scrisă este o mică deducție. Un mod liniștit și captivant de a vă concentra câteva minute. Ca la orice puzzle, câștigul stă mai ales în sudoku însuși; transferul spre alte abilități nu e dovedit. Iar dacă vreți o aplicație de sudoku fără reclame și cu notițe, Brainura are una.",
            },
          ],
        },
      ],
      faq: [
        { q: "Care sunt regulile sudoku?", a: "Grila de 9×9 este împărțită în nouă pătrate de 3×3. În fiecare rând, coloană și pătrat, fiecare cifră de la 1 la 9 trebuie să apară exact o dată." },
        { q: "Cum se rezolvă sudoku repede?", a: "Completați mai întâi toate căsuțele cu un singur candidat, apoi căutați singularii ascunși, cifră cu cifră. Notițele vă scutesc de memorarea candidaților, iar butonul de anulare îndepărtează teama de greșeli." },
        { q: "Există o aplicație de sudoku fără reclame?", a: "Brainura nu are reclame. Sudoku este gratuit, ca și alte 12 jocuri; Premium deblochează restul celor 26 de jocuri." },
        { q: "Ce este sudoku diagonal?", a: "O variantă în care, pe lângă rânduri, coloane și pătrate, și cele două diagonale principale conțin fiecare cifră de la 1 la 9 exact o dată." },
        { q: "Fiecare sudoku are o singură soluție?", a: "Da, fiecare problemă are exact o soluție, iar aceasta se găsește prin logică." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Careu matematic (rebus matematic) ─────────────────────────
  {
    key: "math-cross",
    slug: "rebus-matematic",
    name: "Careu matematic",
    blurb: "Așezați numerele astfel încât toate calculele să fie corecte, pe rânduri și pe coloane.",
    page: {
      title: "Rebus matematic: reguli și sfaturi de rezolvare",
      description:
        "Rebus matematic pentru adulți: așezați numerele din rezervă astfel încât toate calculele să fie corecte. Reguli, ordinea operațiilor, sfaturi și niveluri.",
      h1: "Rebus matematic: reguli și sfaturi",
      cluster: "rebus matematic · ghicitori matematice · careu matematic",
      lead:
        "„Careu matematic” este un rebus matematic în formă de careu: fiecare rând și fiecare coloană este un calcul, iar numerele din rezervă trebuie puse în căsuțele goale astfel încât toate egalitățile să fie corecte. Fiecare număr din rezervă îl folosiți exact o dată.",
      howToPlay: [
        { title: "Priviți careul", text: "Fiecare rând și fiecare coloană este un calcul." },
        { title: "Așezați un număr", text: "Atingeți un număr din rezervă, apoi o căsuță goală." },
        { title: "Fiecare număr o dată", text: "Atingeți un număr așezat ca să-l scoateți. Un număr greșit se întoarce în rezervă." },
        { title: "De la stânga la dreapta", text: "Calculele se citesc de la stânga la dreapta și de sus în jos, fără prioritate pentru înmulțire." },
      ],
      sections: [
        {
          id: "exemplu",
          h2: "Rebus matematic: un exemplu rezolvat pas cu pas",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Rând: □ + 4 = 9", text: "Lipsește un singur număr și se vede imediat: 9 − 4 = **5**." },
                { title: "Coloană: 5 × □ = 15", text: "La intersecție e deja 5, deci în căsuța goală intră **3**." },
                { title: "Verificați rezerva", text: "Dacă în rezervă există un singur 3, căsuța e gata și treceți la celelalte numere." },
              ],
            },
            { t: "p", text: "Pe site nu puteți juca rebusul: jocul e în aplicația Brainura, aici găsiți regulile și sfaturile de rezolvare." },
          ],
        },
        {
          id: "ce-antreneaza",
          h2: "Ghicitori matematice pentru adulți: ce antrenează",
          blocks: [
            {
              t: "p",
              text: "Puțin calcul, multă potrivire: fiecare număr trebuie să fie corect în două calcule deodată, pe rând și pe coloană. Treceți mereu de la calcul la verificare și țineți minte ce numere din rezervă s-au terminat. Spre deosebire de ghicitorile matematice pentru școală, aici e logică pentru adulți.",
            },
            {
              t: "compare",
              good: { title: "Ce îl face captivant", items: ["Nu doar calculați, ci alegeți numărul potrivit", "Intersecțiile dintre calcule sunt indicii", "Greșelile se văd imediat: numărul se întoarce"] },
              bad: { title: "La ce să nu vă așteptați", items: ["Calcule în scris ca la școală", "Ghicitul nu ajută: rezerva e limitată", "Victorii ușoare la nivelurile înalte"] },
            },
          ],
        },
        {
          id: "ordinea",
          h2: "Regula care surprinde",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Fără ordinea operațiilor",
              text: "Fiecare calcul îl faceți strict în ordinea în care e scris: **3 + 4 × 2 = 14**, pentru că 3 + 4 = 7, apoi 7 × 2 = 14.",
            },
            shot("Careu matematic", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "niveluri",
          h2: "Cum cresc nivelurile",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Operații"],
              rows: [
                ["1–4", "Adunare"],
                ["5–12", "+ scădere"],
                ["13–24", "+ înmulțire"],
                ["de la 25", "+ împărțire"],
              ],
            },
            { t: "p", text: "Careurile cresc **de la 7 la 14 calcule**: mai multe căsuțe goale, numere mai mari și lanțuri de calcul mai lungi." },
          ],
        },
        {
          id: "rezolvare",
          h2: "Careu matematic: cum se rezolvă",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Începeți cu o singură căsuță goală", text: "Într-un calcul în care lipsește un singur număr, căsuța se calculează direct." },
                { title: "Folosiți rezerva", text: "Fiecare număr apare o dată. Dacă într-o căsuță se potrivește un singur număr din rezervă, așezați-l: așa iese din joc pentru celelalte." },
                { title: "Intersecțiile sunt cheia", text: "Un număr de la intersecția a două calcule trebuie să fie corect și pe rând, și pe coloană." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ce este un rebus matematic ca „Careu matematic”?", a: "O grilă în care, în loc de cuvinte, rândurile și coloanele formează calcule. Numerele care lipsesc le așezați astfel încât fiecare egalitate să fie corectă." },
        { q: "Cum se rezolvă ghicitorile matematice de acest tip?", a: "Începeți cu calculele în care lipsește un singur număr, apoi comparați cu rezerva: fiecare număr se folosește o dată. Intersecțiile a două calcule ajută la eliminarea candidaților greșiți." },
        { q: "De ce aici 3 + 4 × 2 face 14?", a: "Fiecare calcul din careu se face strict de la stânga la dreapta, fără prioritate: întâi 3 + 4 = 7, apoi 7 × 2 = 14." },
        { q: "„Careu matematic” este gratuit?", a: "Este un joc Premium, inclus în abonamentul Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Asocieri (asocieri de cuvinte) ─────────────────────────
  {
    key: "word-groups",
    slug: "asocieri-de-cuvinte",
    name: "Asocieri",
    blurb: "Împărțiți cuvintele de pe tablă în grupuri ascunse.",
    page: {
      title: "Asocieri de cuvinte: joc cu grupuri ascunse",
      description:
        "„Asocieri” în Brainura: împărțiți cuvintele în grupuri ascunse. Cuvintele-capcană se potrivesc în două grupuri. Reguli și sfaturi pentru a rezolva tabla.",
      h1: "Asocieri de cuvinte: găsiți grupurile ascunse",
      cluster: "asocieri de cuvinte · joc de cuvinte · grupare cuvinte",
      lead:
        "În acest joc de asocieri de cuvinte, fiecare cuvânt de pe tablă aparține exact unui grup ascuns, iar sarcina dumneavoastră este să le găsiți pe toate. Capcana: unele cuvinte par să se potrivească în două grupuri deodată.",
      howToPlay: [
        { title: "Priviți tabla", text: "Fiecare cuvânt aparține unui grup ascuns." },
        { title: "Alegeți un grup", text: "Atingeți cuvintele unui grup. Grupul se fixează când alegeți ultimul cuvânt." },
        { title: "Ratare?", text: "O alegere greșită clipește roșu și se șterge." },
        { title: "Niveluri înalte", text: "Mai încolo apar cuvinte în plus, fără grup, categorii apropiate și un cronometru." },
      ],
      sections: [
        {
          id: "dificultate",
          h2: "De unde vine dificultatea: capcane și categorii apropiate",
          blocks: [
            { t: "p", text: "În „Asocieri”, dificultatea nu crește cu numărul de cuvinte, ci cu **capcanele**:" },
            {
              t: "ul",
              items: [
                "**Cuvinte cu două sensuri**, care se potrivesc credibil în două categorii de pe aceeași tablă.",
                "**Categorii apropiate**, ale căror sensuri aproape se suprapun.",
                "**Cuvinte în plus**, care nu aparțin niciunui grup.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Grupul evident e adesea o capcană",
              text: "Căutați întâi un grup fără cuvinte îndoielnice și lăsați-le pe cele ispititoare la final.",
            },
            shot("Asocieri", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "exemple",
          h2: "Joc de cuvinte: capcane cu exemple",
          blocks: [
            {
              t: "table",
              head: ["Cuvânt", "În ce grupuri s-ar putea potrivi"],
              rows: [
                ["**BROASCĂ**", "Animale sau părți ale unei uși (broasca ușii)"],
                ["**CHEIE**", "Obiecte de la ușă sau semne muzicale (cheia sol)"],
                ["**LIMBĂ**", "Părți ale corpului sau limbi vorbite"],
                ["**COROANĂ**", "Monede sau părți ale unui copac"],
              ],
              note: "Cuvinte de exemplu, nu o bucată dintr-o tablă reală: arată cum un sens dublu devine capcană.",
            },
          ],
        },
        {
          id: "rezolvare",
          h2: "Asocieri de cuvinte: cum rezolvați o tablă",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Găsiți cuvintele clare", text: "Un cuvânt cu un singur sens își trădează categoria cu siguranță." },
                { title: "Căutați sensurile duble", text: "Cuvintele care pot fi și substantiv, și verb, sau care se potrivesc la două teme sunt capcanele." },
                { title: "Numărați", text: "Dacă un grup pare cu un cuvânt prea mare, unul dintre ele aparține altui grup." },
                { title: "Cel mai greu la final", text: "Când restul e la locul lui, adesea se rezolvă de la sine." },
              ],
            },
          ],
        },
        {
          id: "limbi",
          h2: "Un joc propriu pentru fiecare limbă",
          blocks: [
            {
              t: "p",
              text: "Băncile de cuvinte nu sunt traduceri. Fiecare limbă are cuvinte și categorii proprii, scrise special, pentru că o capcană bună funcționează doar în interiorul unei limbi: jocurile de cuvinte și sensurile duble supraviețuiesc rar traducerii. Banca în română e construită din cuvinte românești cu mai multe sensuri.",
            },
          ],
        },
      ],
      faq: [
        { q: "Ce este un joc de asocieri de cuvinte?", a: "Un joc în care cuvintele sunt legate prin sens: o categorie, o temă sau o trăsătură comună. În „Asocieri” împărțiți cuvintele de pe tablă în grupurile cărora le aparțin." },
        { q: "De ce un cuvânt se potrivește în două grupuri?", a: "Intenționat. Cuvintele care par să aparțină la două categorii sunt principala sursă de dificultate. Dar o singură împărțire pune fiecare cuvânt în grupul corect." },
        { q: "„Asocieri” este gratuit?", a: "Da, „Asocieri” este gratuit în Brainura și fără reclame." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Calcul rapid (calcul mental) ─────────────────────────
  {
    key: "quick-math",
    slug: "calcul-mental",
    name: "Calcul rapid",
    blurb: "Calcul mental contra cronometru: de la adunări simple la calcule în mai mulți pași.",
    page: {
      title: "Calcul mental: antrenament contra cronometru pentru adulți",
      description:
        "Calcul mental pentru adulți: calcule contra cronometru, de la adunare la împărțire. Niveluri și trucuri pentru a calcula mai repede în minte.",
      h1: "Calcul mental: antrenamentul „Calcul rapid”",
      cluster: "calcul mental · calcul rapid · jocuri mentale",
      lead:
        "Calculul mental în „Calcul rapid” arată așa: primiți un calcul, câteva răspunsuri din care să alegeți și un cronometru. Alegeți cât mai repede răspunsul corect: viteza aduce puncte bonus.",
      howToPlay: [
        { title: "Citiți", text: "Calculul apare în partea de sus a ecranului." },
        { title: "Alegeți răspunsul", text: "Atingeți răspunsul corect dintre cele propuse." },
        { title: "Nu zăboviți", text: "Viteza aduce puncte bonus pentru fiecare răspuns corect." },
        { title: "Bilanțul", text: "La sfârșitul rundei vedeți precizia și punctele." },
      ],
      sections: [
        {
          id: "niveluri",
          h2: "Calcul rapid: cum cresc nivelurile",
          blocks: [
            {
              t: "table",
              head: ["Nivel", "Operații", "Răspunsuri de ales"],
              rows: [
                ["1–10", "Adunare, numere mici", "3–4"],
                ["11–30", "+ scădere", "tot mai multe odată cu nivelul"],
                ["31–40", "+ înmulțire", "tot mai multe odată cu nivelul"],
                ["41+", "+ împărțire; sus, numere până la 200", "până la 6"],
              ],
            },
            {
              t: "p",
              text: "Cu șase răspunsuri, estimarea nu mai ajunge. Nivelul urmează rezultatele, așa că antrenamentul vă ține acolo unde trebuie să vă concentrați, dar încă puteți câștiga.",
            },
            shot("Calcul rapid", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "trucuri",
          h2: "Calcul mental: trucurile",
          blocks: [
            {
              t: "table",
              head: ["Truc", "Exemplu"],
              rows: [
                ["**Rotunjiți și corectați**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Descompuneți numărul**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Estimați întâi**", "La alegere multiplă, o estimare grosieră elimină adesea imediat majoritatea răspunsurilor"],
                ["**Învățați puncte de sprijin**", "Pătratele până la 15 și multiplii lui 25 și 12 fac multe calcule instantanee"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Întâi precizia, apoi viteza. Un răspuns rapid și greșit costă mai mult decât unul corect și puțin mai lent.",
            },
          ],
        },
        {
          id: "de-ce",
          h2: "De ce să exersați calculul mental ca adult",
          blocks: [
            {
              t: "p",
              text: "Calculul în minte este o abilitate ca oricare alta: exercițiul scurt și regulat o face mai rapidă și mai ușoară. E util când împărțiți nota la restaurant, comparați prețuri sau verificați o cifră la serviciu. Jocurile mentale doar fac mai ușor să rămâneți constant.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Priviți antrenamentul ca exersarea unei abilități utile, nu ca un „stimulent pentru creier”: cercetările despre antrenamentul creierului găsesc cel mai clar progres chiar în sarcina exersată. Exercițiile de calcul pentru școală sunt o categorie aparte; acest joc este pentru adulți.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Și cât de rapide sunt reflexele dumneavoastră?",
              text: "Faceți testul de reacție gratuit: faceți clic imediat ce zona devine verde.",
              button: "La test",
            },
          ],
        },
      ],
      faq: [
        { q: "Ce antrenament de calcul mental se potrivește adulților?", a: "Unul care se adaptează nivelului dumneavoastră și adaugă puțină presiune a timpului. „Calcul rapid” din Brainura le face pe amândouă, iar „Careu matematic” adaugă un puzzle în care fiecare număr trebuie să fie corect în două calcule." },
        { q: "Ce operații conține?", a: "Întâi adunarea, apoi scăderea (de la nivelul 11), înmulțirea (de la 31) și împărțirea (de la 41)." },
        { q: "Cum învăț să calculez repede în minte?", a: "Exercițiu zilnic scurt și câteva trucuri: rotunjiți și corectați, descompuneți numerele și cunoașteți puncte de sprijin precum pătratele până la 15. Țintiți întâi precizia, viteza vine apoi." },
        { q: "„Calcul rapid” este gratuit?", a: "Da, este unul dintre jocurile gratuite din Brainura, fără reclame." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
