// Paginile de teste în română (ro.brainura.app, 02.12.2026, decizia proprietarului: același set ca en/…/nl).
// Fără test de viteză a citirii: pentru română nu există normă IReST (Trauzettel-Klosinski & Dietz 2012), iar norme proprii nu inventăm.
// Nuclee — docs/growth/seo/pages/tests/<key>.ro.md, stare — STATUS_ro.md (repo-ul aplicației).
// Volume de căutare: Google Keyword Planner, România, 01.12.2026 (semantics_ro.md).
// Fapte și surse ca în EN. Adresare „dumneavoastră” (ca în aplicație), ghilimele „…”, fără forme de gen despre utilizator.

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

export const RO_TESTS: TestPageContent[] = [
  // ───────────────────────── Test de memorie ─────────────────────────
  {
    key: "memory-test",
    slug: "test-de-memorie",
    name: "Test de memorie",
    blurb: "Repetați cifre în ordine, invers sau un șir de pătrate. Aflați capacitatea memoriei.",
    title: "Test de memorie online gratuit: memoria de scurtă durată",
    description:
      "Test de memorie online gratuit: rețineți cifre în ordine, invers sau pătrate într-un tabel și aflați capacitatea memoriei de scurtă durată. Rezultat imediat.",
    h1: "Test de memorie online",
    lead:
      "Câte cifre puteți ține minte? Acest test de memorie arată un șir, dumneavoastră îl repetați, iar următorul e mai lung. Alegeți cifre în ordine, cifre invers (un test al memoriei de lucru) sau un șir de pătrate într-un tabel.",
    sections: [
      {
        id: "ce-masoara",
        h2: "Ce măsoară acest test de memorie",
        blocks: [
          {
            t: "p",
            text: "Testul măsoară **capacitatea memoriei** (span-ul): cel mai lung șir pe care îl repetați fără greșeală imediat după ce l-ați văzut. Sarcinile de span sunt printre cele mai vechi din psihologie: repetarea cifrelor face parte din multe teste cognitive standardizate, iar varianta cu tabel urmează ideea testului cubulețelor Corsi.",
          },
          {
            t: "table",
            head: ["Mod", "Ce testează", "Span tipic la adulți"],
            rows: [
              ["**Cifre**", "Memoria de scurtă durată: a păstra și a repeta cifre", "aproximativ 6–8 cifre"],
              ["**Cifre invers**", "Memoria de lucru: a păstra și a inversa", "aproximativ 4–6 cifre"],
              ["**Șir de pătrate**", "Memoria vizuală pentru locuri și ordinea lor", "aproximativ 5–7 pătrate"],
            ],
          },
        ],
      },
      {
        id: "desfasurare",
        h2: "Cum se desfășoară testul",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Alegeți modul", text: "Cifre, cifre invers sau tabel, apoi apăsați „Start”." },
              { title: "Urmăriți", text: "Cifrele apar una câte una; în tabel, pătratele se aprind pe rând." },
              { title: "Repetați", text: "Scrieți cifrele (în modul invers, de la coadă) sau atingeți pătratele în aceeași ordine." },
              { title: "Mai lung", text: "Fiecare răspuns corect adaugă un element. Greșeală? Primiți o a doua încercare cu aceeași lungime." },
              { title: "Span-ul dumneavoastră", text: "Două greșeli la rând încheie testul. Rezultatul este cel mai lung șir repetat fără greșeală." },
            ],
          },
        ],
      },
      {
        id: "rezultat",
        h2: "Ce înseamnă rezultatul la testul de memorie",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "estimarea clasică a lui Miller pentru cifre în ordine" },
              { value: "3–5", label: "unități deodată, după cercetări mai noi" },
              { value: "5–6", label: "cubulețe în testul Corsi la adulții sănătoși" },
            ],
          },
          {
            t: "p",
            text: "Zeci de ani, reperul a fost „șapte plus sau minus doi” al lui George Miller, iar majoritatea adulților chiar repetă 6–8 cifre în ordine. Cercetări ulterioare au arătat că limita reală e mai aproape de **3–5 unități**: ajungem la șapte pentru că repetăm cifrele în gând și le grupăm. Un număr de telefon ca „0722 123 456” îl ținem minte exact pe grupe.",
          },
          {
            t: "p",
            text: "Span-ul invers e de obicei cu unul până la trei elemente mai scurt: inversarea consumă capacitate. Span-ul vizual din tabel e ceva mai mic decât cel pentru cifre.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online, rezultatele variază mai mult decât în laborator: contează distragerile, mărimea ecranului și felul în care scrieți. Cele mai utile sunt propriile tendințe, de exemplu dacă dimineața sau după un somn bun merge mai bine.",
          },
        ],
      },
      {
        id: "scurta-durata",
        h2: "Memoria de scurtă durată: cum rețineți șiruri lungi",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Grupați", text: "Uniți cifrele câte două sau trei pe măsură ce apar. Șase cifre devin trei numere de câte două cifre, ca la un număr de telefon." },
              { title: "Repetați în gând", text: "Repetarea ritmică în minte păstrează șirul proaspăt până răspundeți." },
              { title: "În tabel vedeți o formă", text: "În locul pătratelor separate, urmăriți drumul pe care îl desenează: o linie, un zigzag, un colț." },
              { title: "Invers: inversați imediat", text: "Puneți fiecare cifră nouă înaintea celor pe care le aveți deja: la final, ordinea inversă e gata." },
            ],
          },
          {
            t: "p",
            text: "Diferența dintre memoria de scurtă durată și [memoria de lucru](/articole/memoria-de-lucru) o explicăm într-un articol separat.",
          },
        ],
      },
      {
        id: "antrenare",
        h2: "Se poate antrena capacitatea memoriei?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "cifre: span-ul unui student după peste 200 de ore de antrenament" },
              { value: "≈ 6", label: "litere: span-ul lui pentru litere a rămas același" },
            ],
          },
          {
            t: "p",
            text: "Într-un studiu celebru, un student transforma grupe de cifre în timpi de alergare pe care îi cunoștea bine. Span-ul pentru cifre a crescut spectaculos, cel pentru litere a rămas la fel. Aceeași imagine apare în cercetările despre antrenamentul creierului: progresul e real, **dar privește mai ales ce exersați**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Există un test pentru memoria fotografică.",
                fact: "Date convingătoare despre o memorie fotografică reală la adulți aproape că nu există. Oamenii cu memorie excepțională folosesc aproape mereu tehnici exersate.",
              },
            ],
          },
          {
            t: "p",
            text: "Pentru atenție puteți încerca [tabelul Schulte](/teste-cognitive/tabelul-schulte); cât de bine rezistați distragerilor arată [testul Stroop](/teste-cognitive/testul-stroop). Ce ajută cu adevărat memoria găsiți în articolul despre [îmbunătățirea memoriei](/articole/imbunatatirea-memoriei).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Care este un rezultat bun la un test de memorie?",
        a: "Majoritatea adulților repetă 6–8 cifre în ordine și 4–6 invers. În tabel, de obicei 5–7 pătrate. Rezultatul depinde de somn, stres și atenție: faceți testul de câteva ori și urmăriți nivelul obișnuit, nu o singură încercare.",
      },
      {
        q: "Care este diferența dintre memoria de scurtă durată și memoria de lucru?",
        a: "Memoria de scurtă durată păstrează o informație câteva secunde, ca un număr de telefon tocmai auzit. Memoria de lucru vă permite și să lucrați cu ea: s-o inversați, s-o legați, să calculați. Cifrele în ordine țin de memoria de scurtă durată, cele invers de memoria de lucru.",
      },
      {
        q: "Este un test pentru demență sau Alzheimer?",
        a: "Nu. Este un exercițiu scurt pentru curiozitate și antrenament, nu un test medical, iar un rezultat mai slab într-o zi nu spune aproape nimic. Dacă vă îngrijorează schimbările de memorie la dumneavoastră sau la cineva apropiat, discutați cu medicul de familie: pentru asta există instrumente validate.",
      },
      {
        q: "Există un test pentru memoria fotografică?",
        a: "Practic nu: dovezi pentru o memorie fotografică reală la adulți aproape că lipsesc. O amintire foarte vie în imagini (memoria eidetică) a fost descrisă la un număr mic de copii, la adulți practic nu apare. Oamenii cu memorie excepțională se bazează pe tehnici exersate, nu pe o „cameră în cap”.",
      },
      {
        q: "Se poate mări capacitatea memoriei?",
        a: "Cu exercițiu și strategie, da, dar mai ales pentru materialul exersat. Într-un studiu celebru, un student și-a dus span-ul pentru cifre de la aproximativ 7 la 80 în peste 200 de ore, grupând cifrele în timpi de alergare cunoscuți, în timp ce memoria pentru litere a rămas la obișnuitele 6.",
      },
      {
        q: "De ce cifrele se rețin mai ușor decât tabelul?",
        a: "Cifrele se repetă ușor în gând. Punctele dintr-un tabel se pun greu în cuvinte și se sprijină mai mult pe memoria vizual-spațială. Mulți oameni sunt clar mai buni la una dintre ele.",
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
      title: "Antrenați memoria câteva minute pe zi",
      body: "În Brainura găsiți jocuri de memorie ca „Perechi de cărți” și „Matricea minții”, care cresc odată cu dumneavoastră, plus alte 24 de jocuri scurte pentru atenție, viteză și logică. Fără reclame.",
    },
    updated: U,
  },

  // ───────────────────────── Testul Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "testul-stroop",
    name: "Testul Stroop",
    blurb: "Alegeți culoarea cernelii, nu cuvântul. Măsurați efectul Stroop.",
    title: "Testul Stroop online: măsurați efectul Stroop",
    description:
      "Faceți testul Stroop online: alegeți culoarea cernelii, nu cuvântul. Efectul Stroop în milisecunde și de ce cititul vă stă în cale.",
    h1: "Testul Stroop online",
    lead:
      "Un nume de culoare e scris cu cerneală colorată. Faceți clic pe **culoarea cernelii**, nu pe ce citiți. Testul Stroop pare simplu, până când cuvântul și culoarea se contrazic.",
    sections: [
      {
        id: "cum-functioneaza",
        h2: "Cum funcționează testul Stroop: cuvinte și culori",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "de cuvinte, unul câte unul" },
              { value: "4", label: "culori: roșu, verde, albastru, galben" },
              { value: "½", label: "din cuvinte se potrivesc cu culoarea" },
            ],
          },
          {
            t: "p",
            text: "La jumătate din cuvinte, sensul și culoarea coincid (**potrivite**), la cealaltă jumătate nu (**nepotrivite**). Faceți clic pe butonul cu culoarea cernelii sau apăsați R, V, A sau G pe tastatură.",
          },
          {
            t: "table",
            caption: "Rezultatul dumneavoastră",
            head: ["Valoare", "Ce înseamnă"],
            rows: [
              ["Potrivite", "Timpul mediu la cuvintele potrivite"],
              ["Nepotrivite", "Timpul mediu la cuvintele nepotrivite"],
              ["**Efectul Stroop**", "Diferența: prețul interferenței"],
              ["Precizie", "Proporția răspunsurilor corecte; în timpi intră doar cele corecte"],
            ],
          },
        ],
      },
      {
        id: "exemplu",
        h2: "Cum citiți rezultatul: un exemplu",
        blocks: [
          {
            t: "table",
            caption: "Exemplu (cifre inventate)",
            head: ["Valoare", "Număr", "Ce înseamnă"],
            rows: [
              ["Potrivite", "640 ms", "Rapid: cuvântul și culoarea spun același lucru"],
              ["Nepotrivite", "780 ms", "Mai lent: cuvântul încurcă"],
              ["**Efectul Stroop**", "140 ms", "780 − 640: prețul interferenței"],
              ["Precizie", "96%", "Aproape fără greșeli: timpii se pot compara"],
            ],
            note: "Un exemplu inventat pentru explicație. Valorile dumneavoastră depind de dispozitiv, ora din zi și oboseală: comparați doar propriile încercări.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Testul nu măsoară inteligența și nu pune un diagnostic. Arată doar cât vă încurcă cititul automat în această sarcină.",
          },
        ],
      },
      {
        id: "efectul",
        h2: "De ce e atât de greu: efectul Stroop",
        blocks: [
          {
            t: "p",
            text: "Cine citește bine citește automat: nu puteți privi un cuvânt cunoscut fără să-l citiți. A numi o culoare, în schimb, e un pas conștient. Când cele două căi duc la răspunsuri diferite, cuvântul citit se bate cu culoarea pe care trebuie s-o spuneți, iar rezolvarea conflictului ia timp. Exact asta se întâmplă când vedeți cuvântul „ROȘU” scris cu albastru.",
          },
          {
            t: "table",
            head: ["Explicație", "Idee"],
            rows: [
              ["**Viteza de procesare**", "Cuvintele se procesează mai repede decât culorile și ajung primele"],
              ["**Automatism**", "Cititul cere mai puțină atenție decât numirea culorii și se produce singur"],
              ["**Modele moderne**", "Combină ambele idei: calea mai puternică, mai exersată, interferează până când atenția o frânează"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Experimentul original din 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "de cuvinte pe cartonaș în experimentul lui Stroop" },
              { value: "≈ 74%", label: "timp în plus la conflict față de pătratele colorate" },
              { value: "≈ 400", label: "de studii despre efect într-o sinteză din 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop a comparat cât de repede numeau participanții culoarea cernelii la cuvinte contradictorii și culoarea unor pătrate simple. Citirea cu voce tare a cuvintelor, în schimb, aproape că nu depindea de culoarea cernelii. Această **asimetrie** este miezul efectului: procesul automat îl perturbă pe cel controlat, nu invers.",
          },
        ],
      },
      {
        id: "la-ce",
        h2: "La ce se folosește sarcina Stroop",
        blocks: [
          {
            t: "p",
            text: "Sarcina Stroop izolează capacitatea de a frâna un obicei puternic și a devenit măsura standard a **inhibiției**, una dintre principalele funcții executive, alături de memoria de lucru și flexibilitatea cognitivă. Variantele ei se folosesc în cercetări despre:",
          },
          { t: "ul", items: ["atenție", "îmbătrânire", "oboseală", "bilingvism"] },
          {
            t: "callout",
            kind: "warning",
            text: "Specialiștii folosesc versiuni standardizate ale testului, în cadrul unei evaluări mai ample. Un test online nu evaluează nimic, dar e un mod concret de a simți cum funcționează atenția dumneavoastră.",
          },
        ],
      },
      {
        id: "variante",
        h2: "Variante ale sarcinii Stroop",
        blocks: [
          {
            t: "table",
            head: ["Variantă", "Sarcina"],
            rows: [
              ["**Emoțională**", "Numirea culorii unor cuvinte încărcate emoțional; întârzierile arată ce atrage atenția"],
              ["**Numerică**", "Alegerea cifrei fizic mai mari când numărul mai mare e tipărit mai mic"],
              ["**Spațială**", "Reacția la direcția unei săgeți sau la un cuvânt ca „STÂNGA” plasat pe partea greșită"],
              ["**Inversă**", "Citirea cuvântului ignorând culoarea: mult mai ușor, aceeași asimetrie ca în original"],
            ],
          },
        ],
      },
      {
        id: "imbunatatire",
        h2: "Cum vă îmbunătățiți rezultatul",
        blocks: [
          {
            t: "p",
            text: "Cu exercițiu, diferența dintre cuvintele potrivite și cele nepotrivite scade de obicei. Două trucuri ajută mulți oameni:",
          },
          {
            t: "ul",
            items: [
              "**Înmuiați privirea**, ca să vedeți pata de culoare, nu cuvântul.",
              "**Spuneți culoarea în gând** înainte ca acel cuvânt să „pătrundă” în conștiință.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Viteza și precizia se schimbă una pe alta, deci urmăriți-le pe amândouă. Un efect mic cu multe greșeli nu e cel mai bun rezultat.",
          },
          {
            t: "p",
            text: "Încercați și [tabelul Schulte](/teste-cognitive/tabelul-schulte) pentru căutarea vizuală sau [testul de reacție](/teste-cognitive/test-de-reactie) pentru viteză pură. În aplicația Brainura, „Testul Stroop” este unul dintre cele 26 de jocuri scurte, cu niveluri care se adaptează la dumneavoastră.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ce este efectul Stroop?",
        a: "Întârzierea care apare când sensul unui cuvânt contrazice culoarea în care e scris. A numi culoarea cuvântului „ROȘU” scris cu cerneală albastră durează mai mult și produce mai multe greșeli decât la un cuvânt potrivit cu culoarea lui.",
      },
      {
        q: "Ce este testul Stroop?",
        a: "O sarcină în care numiți sau alegeți cât mai repede culoarea cernelii unor cuvinte-culori, ignorând sensul lor. Măsoară mai ales capacitatea de a opri o reacție automată (cititul) în favoarea celei cerute (numirea culorii): inhibiția, una dintre funcțiile executive.",
      },
      {
        q: "Care este un rezultat bun?",
        a: "Aproape oricine e mai lent la cuvintele nepotrivite, deci o diferență pozitivă e normală. O diferență mică, cu precizie mare, înseamnă că gestionați bine interferența. Rezultatele variază destul de la o încercare la alta: comparați câteva pe același dispozitiv.",
      },
      {
        q: "Cine a descoperit efectul Stroop?",
        a: "Psihologul american John Ridley Stroop a publicat experimentele clasice în 1935, în teza de doctorat. Că numirea culorilor e mai lentă decât citirea cuvintelor se știa dinainte, dar Stroop a arătat cât de mult încetinesc cuvintele contradictorii numirea culorii.",
      },
      {
        q: "Pot face testul Stroop dacă am probleme cu vederea culorilor?",
        a: "Puteți încerca, dar dacă deosebiți greu unele dintre cele patru culori, rezultatul măsoară vederea culorilor, nu efectul Stroop. Ca ajutor, pe butoane sunt scrise numele culorilor.",
      },
      {
        q: "Este un test medical sau de diagnostic?",
        a: "Nu. Specialiștii folosesc versiuni standardizate ale sarcinii Stroop în cadrul unei evaluări mai ample. Această versiune online este pentru curiozitate și antrenament, iar rezultatul nu spune nimic despre sănătatea dumneavoastră.",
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
      title: "Jucați Testul Stroop în fiecare zi",
      body: "Jocul „Testul Stroop” din Brainura devine mai greu în ritmul dumneavoastră, iar alte 25 de jocuri scurte pentru memorie, atenție și logică vă așteaptă. Fără reclame.",
    },
    updated: U,
  },

  // ───────────────────────── Test de reacție ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "test-de-reactie",
    name: "Test de reacție",
    blurb: "Atingeți imediat ce zona devine verde. Cinci încercări, media în milisecunde.",
    title: "Test de reacție online: măsurați timpul de reacție",
    description:
      "Test de reacție online gratuit: faceți clic imediat ce zona devine verde și măsurați-vă timpul de reacție în ms. Ce e un timp normal și ce îl influențează.",
    h1: "Test de reacție online",
    lead:
      "Așteptați ca zona să devină verde, apoi faceți clic cât mai repede (sau atingeți ecranul ori apăsați bara de spațiu). După cinci încercări, testul vă arată timpul mediu de reacție în milisecunde. Gratuit, fără înregistrare.",
    sections: [
      {
        id: "cum-functioneaza",
        h2: "Cum funcționează testul de reacție",
        blocks: [
          { t: "p", text: "Măsoară **reacția simplă**: un semnal, un răspuns." },
          {
            t: "steps",
            items: [
              { title: "Start", text: "Faceți clic pe zonă: devine roșie." },
              { title: "Așteptați", text: "Între 1,5 și 4,5 secunde: momentul nu se poate ghici." },
              { title: "Clic pe verde", text: "Timpul pornește când zona devine verde și se oprește la clic, atingere sau tastă." },
              { title: "De cinci ori", text: "Vedeți fiecare timp, cea mai rapidă și cea mai lentă încercare și media." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Pentru un test de reflexe corect, urmăriți **media**, nu clicurile separate: un clic norocos nu spune nimic, cinci încercări la rând echilibrează hazardul. Cea mai bună medie se salvează în acest browser.",
          },
        ],
      },
      {
        id: "normal",
        h2: "Timpul de reacție la om: ce e normal",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "la lumină, în laborator" },
              { value: "≈ 160 ms", label: "la sunet, în laborator" },
              { value: "250–350 ms", label: "tipic în testele din browser" },
            ],
          },
          {
            t: "p",
            text: "Timpul de reacție uman se măsoară de peste 150 de ani. Sintezele studiilor de laborator dau pentru studenți aproximativ 190 ms la lumină și 160 ms la sunet, măsurate cu aparatură care aproape nu adaugă întârziere.",
          },
          {
            t: "p",
            text: "Un test online arată întotdeauna mai mult. Un ecran de 60 Hz desenează o imagine nouă doar la fiecare 16,7 ms, browserul are nevoie de timp ca să afișeze verdele, iar mouse-ul, tastatura și mai ales ecranul tactil adaugă propria întârziere. La aceeași persoană, diferența dintre două dispozitive poate fi de 30–60 ms.",
          },
          {
            t: "table",
            head: ["Media în acest test", "Ce înseamnă de obicei"],
            rows: [
              ["Sub 200 ms", "Foarte rapid sau hardware foarte rapid (mouse cu fir, monitor cu frecvență mare)"],
              ["200–250 ms", "Reacție rapidă"],
              ["250–350 ms", "Intervalul obișnuit pentru testele din browser"],
              ["Peste 350 ms", "Mai lent decât de obicei: adesea telefonul, oboseala sau distragerea"],
            ],
            note: "Un reper, nu o normă. Testul nu înlocuiește un examen medical: rezultatul nu spune nimic despre sănătatea dumneavoastră.",
          },
        ],
      },
      {
        id: "lumina-sunet",
        h2: "Lumină sau sunet: la ce reacționăm mai repede?",
        blocks: [
          {
            t: "p",
            text: "La sunet reacționăm mai repede decât la lumină: în laborator, aproximativ 160 ms față de 190 ms. De aceea un test cu semnal sonor dă mereu cifre mai bune decât unul vizual, iar rezultatele testelor diferite nu se pot compara direct.",
          },
          {
            t: "p",
            text: "Aici semnalul este vizual: zona își schimbă culoarea. Contează deci și ecranul, distanța de la care priviți și lumina din cameră.",
          },
        ],
      },
      {
        id: "factori",
        h2: "Ce influențează timpul de reacție",
        blocks: [
          {
            t: "table",
            head: ["Factor", "Efect"],
            rows: [
              ["**Somnul**", "Lipsa somnului încetinește sigur reacția, o face neregulată și produce goluri de atenție."],
              ["**Vârsta**", "O analiză pe mii de adulți din Regatul Unit a arătat că reacția simplă încetinește treptat cu vârsta și că diferențele dintre oameni cresc."],
              ["**Atenția**", "Gândurile care fug, un telefon care vibrează sau o serie lungă costă milisecunde."],
              ["**Încălzirea**", "Primele încercări dintr-o serie sunt de obicei cele mai lente."],
              ["**Dispozitivul**", "Frecvența ecranului, întârzierea la intrare și încărcarea browserului."],
            ],
          },
        ],
      },
      {
        id: "simpla-alegere",
        h2: "Reacție simplă și reacție de alegere",
        blocks: [
          {
            t: "table",
            head: ["Sarcină", "Ce trebuie să facă creierul", "Exemplu"],
            rows: [
              ["**Simplă**", "Să observe un semnal și să dea un răspuns", "Acest test"],
              ["**De alegere**", "Să aleagă un răspuns din mai multe: timpul de decizie crește cu numărul de opțiuni (legea lui Hick, 1952)", "Câte o tastă pentru fiecare culoare"],
              ["**Cu interferență**", "În plus, să frâneze o reacție automată, greșită", "[Testul Stroop](/teste-cognitive/testul-stroop)"],
            ],
          },
        ],
      },
      {
        id: "rezultat-corect",
        h2: "Test de reflexe: cum obțineți un rezultat corect",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pregătiți degetul", text: "Pe butonul mouse-ului, pe touchpad sau pe bara de spațiu." },
              { title: "Ușurați calculatorul", text: "Închideți filele grele și opriți economisirea energiei pe laptop." },
              { title: "Încălziți-vă", text: "Faceți o serie de probă și numărați doar următoarele două sau trei." },
              { title: "Comparați corect", text: "Doar cu propriile rezultate anterioare, pe același dispozitiv." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Și timpul de reacție la volan?",
            text: "La calculul distanței de frânare se pornește adesea de la un timp de reacție de aproximativ o secundă. Asta nu contrazice cele 250 ms din acest test: la volan trebuie mai întâi să vedeți un pericol neașteptat, să-l recunoașteți, să decideți să frânați și să mutați piciorul pe pedală. Aici așteptați un singur semnal cunoscut, cu degetul pregătit.",
          },
        ],
      },
      {
        id: "antrenare",
        h2: "Se pot antrena reflexele?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Cine își antrenează reflexele într-un joc devine mai rapid la orice.",
                fact: "Progresați la sarcina pe care o exersați. Dovezile că progresul se transferă la abilități zilnice cu totul diferite sunt mult mai puține.",
              },
            ],
          },
          {
            t: "p",
            text: "Baza sigură a unei reacții rapide este somnul, mișcarea regulată și mai puține distrageri. Dacă vă plac astfel de provocări, Brainura are jocul „Timp de reacție” și alte 25 de jocuri scurte pentru memorie, atenție, viteză și logică; dificultatea se adaptează la dumneavoastră.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Care este un timp de reacție bun?",
        a: "Într-un test din browser ca acesta, o medie sub 250 ms e considerată rapidă, iar mulți oameni se încadrează între 250 și 350 ms. Dispozitivul adaugă propria întârziere, deci cifra e utilă mai ales pentru a vă compara rezultatele pe același ecran și cu același mouse.",
      },
      {
        q: "Care este timpul mediu de reacție la om?",
        a: "În studiile de laborator cu aparatură specială, reacția vizuală simplă a adulților tineri este în jur de 190–250 ms, iar la sunet e de obicei puțin mai rapidă decât la lumină. În testele din browser valoarea e mai mare din cauza întârzierii ecranului și a intrării.",
      },
      {
        q: "De ce am reacții mai lente pe telefon?",
        a: "Ecranul tactil și afișajul telefonului adaugă întârziere între schimbarea culorii și înregistrarea atingerii. Cele mai mici valori se obțin pe un calculator cu mouse cu fir și un monitor cu frecvență mare.",
      },
      {
        q: "Încetinim odată cu vârsta?",
        a: "În medie, da. Studiile mari arată că reacția simplă încetinește treptat de-a lungul vieții adulte, mai vizibil la vârste înaintate, și că diferențele dintre oameni sunt mari.",
      },
      {
        q: "Ce se întâmplă dacă fac clic prea devreme?",
        a: "Încercarea nu se numără și runda se repetă. Așteptarea dinaintea verdelui e aleatorie (1,5–4,5 secunde), deci nu merită să ghiciți.",
      },
      {
        q: "De ce o reacție sub 0,1 secunde e start fals la atletism?",
        a: "Conform regulilor atletismului, o reacție la focul de start mai rapidă de 0,100 s este start fals: se consideră că o reacție reală la sunet nu poate fi atât de rapidă, deci sportivul a plecat înainte de foc.",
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
      title: "Antrenați-vă reflexele în fiecare zi",
      body: "În Brainura găsiți jocul „Timp de reacție” și alte 25 de jocuri scurte pentru memorie, atenție și logică. Cinci minute pe zi, fără reclame.",
    },
    updated: U,
  },

  // ───────────────────────── Tabelul Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "tabelul-schulte",
    name: "Tabelul Schulte",
    blurb: "Găsiți numerele de la 1 la 25 în ordine. Exercițiul clasic pentru atenție și căutare vizuală.",
    title: "Tabelul Schulte online: exercițiu gratuit de atenție",
    description:
      "Tabelul Schulte online: găsiți numerele în ordine în tabele de la 3×3 la 7×7 și măsurați-vă timpul. Explicații, plan săptămânal, exerciții de vedere periferică.",
    h1: "Tabelul Schulte online",
    lead:
      "Găsiți numerele de la 1 la 25 în ordine, cât mai repede: alegeți un tabel, apăsați „Start” și atingeți numerele unul câte unul. Greșelile se numără, dar nu opresc ceasul.",
    sections: [
      {
        id: "ce-este",
        h2: "Ce este tabelul Schulte",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "tabelul clasic, numerele 1–25" },
              { value: "3×3 – 7×7", label: "mărimile de pe această pagină" },
              { value: "≈ 5 min", label: "pe zi sunt de ajuns" },
            ],
          },
          {
            t: "p",
            text: "Un pătrat cu numere împrăștiate la întâmplare: sarcina e să le găsiți în ordine crescătoare. Tabelul poartă numele psihiatrului german Walter Schulte și a fost gândit inițial pentru observarea atenției: cât de repede intră cineva în sarcină, dacă ritmul se menține și când apare oboseala.",
          },
          {
            t: "p",
            text: "Astăzi tabelul se folosește mai ales pentru antrenament: în cursurile de citire rapidă ar trebui să învețe ochii să cuprindă mai mult dintr-o privire, iar mulți îl folosesc pur și simplu ca încălzire scurtă a atenției înainte de lucru sau învățat.",
          },
        ],
      },
      {
        id: "pas-cu-pas",
        h2: "Tabelul Schulte pas cu pas",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Alegeți tabelul", text: "Pentru început, 3×3 sau 4×4 sunt de ajuns; clasicul este 5×5." },
              { title: "Apăsați „Start”", text: "Apar numerele și pornește timpul." },
              { title: "Atingeți în ordine", text: "Întâi 1, apoi 2, 3 și tot așa până la ultimul. Numerele găsite pălesc." },
              { title: "Vedeți rezultatul", text: "La ultimul număr ceasul se oprește și vedeți timpul și greșelile." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Privirea în centru",
            text: "În tabelele cu latură pară (4×4, 6×6), un mic punct roșu marchează centrul, iar în cele impare centrul e pătratul din mijloc. Țineți privirea acolo și căutați următorul număr cu vederea periferică, în loc să parcurgeți pătratele unul câte unul.",
          },
        ],
      },
      {
        id: "plan",
        h2: "Cum vă antrenați: un plan săptămânal simplu",
        blocks: [
          {
            t: "table",
            head: ["Ziua", "Ce faceți", "De ce"],
            rows: [
              ["1–2", "Două-trei tabele 4×4, fără grabă", "Găsiți ritmul: centru, privire, ordine"],
              ["3–4", "Trei tabele 5×5", "Formatul clasic, primul record"],
              ["5", "Un 5×5 și un 6×6", "Verificați că progresul nu e întâmplător"],
              ["6–7", "Trei-cinci tabele 5×5 la orice oră", "Comparați dimineața cu seara"],
            ],
            note: "Un exemplu, nu o regulă: regularitatea contează mai mult decât numărul de tabele.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Greșeli frecvente",
            text: "Să goniți după timp în dauna preciziei, să fixați fiecare număr în loc să folosiți vederea periferică și să continuați când oboseala vă strică deja rezultatul.",
          },
        ],
      },
      {
        id: "vedere-periferica",
        h2: "Vedere periferică: exerciții pentru un timp mai bun",
        blocks: [
          {
            t: "ul",
            items: [
              "**Relaxați privirea.** Săritul din pătrat în pătrat e lent; o privire moale spre centru ajută la observarea numerelor de la margini.",
              "**Cuprindeți mai întâi tot tabelul.** Înainte de a căuta 1, plimbați privirea peste toate pătratele: o parte din poziții rămân în minte de la sine.",
              "**Păstrați un ritm constant.** Graba aduce greșeli și căutarea numerelor deja atinse. Întâi precizia, viteza vine singură.",
              "**Treceți la un tabel mai mare când devine ușor.** Dacă 5×5 merge fluent, încercați 6×6 și 7×7.",
              "**Opriți-vă cât încă progresați.** Trei-cinci tabele ajung; când timpul începe să crească din nou, e semnalul să vă opriți.",
            ],
          },
          {
            t: "p",
            text: "Dacă vă antrenați pentru [citire rapidă](/articole/citire-rapida), citiți și ce spune cercetarea: vederea periferică are limite pe care exercițiul nu le mută.",
          },
        ],
      },
      {
        id: "rosu-negru",
        h2: "Tabelul roșu-negru al lui Gorbov și alte variante",
        blocks: [
          {
            t: "table",
            head: ["Variantă", "Cum funcționează", "Ce adaugă"],
            rows: [
              ["**Litere**", "Alfabetul în loc de numere", "O nouă ordine de căutat"],
              ["**Invers**", "De la 25 la 1", "Rupe obiceiul de a număra înainte"],
              ["**Tabelul roșu-negru** (Gorbov-Schulte)", "Numere în două culori: negre crescător, roșii descrescător, alternativ", "Comutarea atenției între două sarcini"],
            ],
          },
          {
            t: "p",
            text: "Tabelul roșu-negru al lui Gorbov e considerat mult mai greu decât tabelul Schulte obișnuit: țineți două numărători în același timp, iar asta e deja un exercițiu de atenție flexibilă. Variantele au sens când versiunea clasică a devenit ușoară.",
          },
        ],
      },
      {
        id: "beneficii",
        h2: "Ce aduce exercițiul și ce nu",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Aduce",
              items: ["Găsirea tot mai rapidă a numerelor în tabel", "O încălzire scurtă și cinstită a atenției", "Un mod de a vedea cum somnul și oboseala vă influențează concentrarea"],
            },
            bad: {
              title: "Nu aduce (după datele actuale)",
              items: ["Citire mult mai rapidă cu aceeași înțelegere", "Atenție mai bună în viața de zi cu zi, în afara tabelului"],
            },
          },
          {
            t: "p",
            text: "O sinteză a cercetărilor despre citire arată că exercițiile pentru ochi nu vă fac să citiți mult mai repede fără să pierdeți din înțelegere. Iar o sinteză a cercetărilor despre antrenamentul creierului a găsit că progresul rămâne mai ales în sarcina exersată. Vedeți deci tabelul Schulte ca antrenament al atenției, nu ca scurtătură spre citirea rapidă.",
          },
          {
            t: "cta",
            href: "/teste-cognitive/testul-stroop",
            title: "Încă un exercițiu de atenție",
            text: "Testul Stroop: alegeți culoarea cernelii, nu cuvântul, și observați cum vă încurcă cititul automat.",
            button: "La test",
          },
          {
            t: "p",
            text: "Viteza pură o măsurați cu [testul de reacție](/teste-cognitive/test-de-reactie).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ce este tabelul Schulte?",
        a: "Un tabel pătrat (clasic 5×5) cu numerele de la 1 la 25 în ordine aleatorie. Trebuie să le găsiți și să le arătați în ordine crescătoare cât mai repede. Tabelul se folosește pentru antrenarea atenției, a căutării vizuale și a vederii periferice.",
      },
      {
        q: "Ce antrenează tabelul Schulte?",
        a: "Mai ales căutarea vizuală și atenția stabilă: învățați să găsiți repede numărul corect printre altele asemănătoare. Se spune adesea că tabelul lărgește câmpul vizual, dar dovezi convingătoare nu există. E mai cinstit să vorbim de antrenament pentru exact această sarcină.",
      },
      {
        q: "Care e un timp bun pentru un tabel 5×5?",
        a: "Pentru versiunile online nu există o normă comună: timpul depinde de dispozitiv, de mărimea tabelului și de felul în care atingeți. În primele antrenamente rezultatul se îmbunătățește de obicei repede, deci urmăriți propriul record, nu pe al altora.",
      },
      {
        q: "Cât să mă antrenez pe zi?",
        a: "Câteva tabele, aproximativ 5 minute pe zi, sunt de ajuns. Sesiunile scurte și regulate funcționează mai bine decât una lungă, iar când apare oboseala timpul încetează să se îmbunătățească.",
      },
      {
        q: "Ajută tabelul Schulte la citirea rapidă?",
        a: "În cursurile de citire rapidă se folosește ca ochii să cuprindă mai mult dintr-o privire. Cercetătorii citirii sunt sceptici: tabelul singur nu accelerează citirea cu aceeași înțelegere. Este un antrenament al atenției, nu o scurtătură spre citirea rapidă.",
      },
      {
        q: "Mișc ochii sau țin privirea în centru?",
        a: "Sfatul clasic e să țineți privirea aproape de centru și să căutați numerele cu vederea periferică. Începeți cu căutare liberă și încercați privirea fixă în centru pe măsură ce timpii scad.",
      },
      {
        q: "Ce este tabelul roșu-negru?",
        a: "O variantă mai grea (tabelul Gorbov-Schulte) cu numere în două culori. Arătați alternativ numerele negre în ordine crescătoare și pe cele roșii în ordine descrescătoare, deci comutați mereu între două sarcini.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Tabelele Schulte în fiecare zi, în buzunar",
      body: "Jocul „Tabelele Schulte” din Brainura crește odată cu dumneavoastră, nivel cu nivel, împreună cu alte 25 de jocuri scurte pentru memorie, atenție și logică. Fără reclame.",
    },
    updated: U,
  },
];
