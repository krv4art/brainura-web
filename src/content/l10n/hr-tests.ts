// Hrvatske stranice testova (hr.brainura.app, 04.12.2026, odluka vlasnika: isti skup kao en/…/sk).
// Bez testa brzine čitanja: za hrvatski nema norme IReST (Trauzettel-Klosinski & Dietz 2012), a vlastitu ne izmišljamo.
// Jezgre — docs/growth/seo/pages/tests/<key>.hr.md, stanje — STATUS_hr.md (repozitorij aplikacije).
// Tražene fraze: Google Keyword Planner, Hrvatska, 01.12.2026 (semantics_hr.md).
// Činjenice i izvori kao EN. Persiranje „vi“ (kao u aplikaciji), navodnici „…“, bez rodnih oblika o korisniku.

import type { TestPageContent } from "./index";

const U = "2026-12-04";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const HR_TESTS: TestPageContent[] = [
  // ───────────────────────── Test pamćenja ─────────────────────────
  {
    key: "memory-test",
    slug: "test-pamcenja",
    name: "Test pamćenja",
    blurb: "Ponovite znamenke redom, unatrag ili redoslijed polja. Saznajte svoj raspon pamćenja.",
    title: "Test pamćenja online besplatno: kratkoročno i radno pamćenje",
    description:
      "Besplatan test pamćenja online: zapamtite znamenke redom, unatrag ili polja u tablici i saznajte raspon svog kratkoročnog pamćenja. Rezultat odmah.",
    h1: "Test pamćenja online",
    lead:
      "Koliko znamenki možete zadržati u glavi? Ovaj test pamćenja prikaže niz, vi ga ponovite, a sljedeći je dulji za jedan. Birate znamenke redom, znamenke unatrag (provjera radnog pamćenja) ili redoslijed polja u tablici, odnosno vizualno pamćenje.",
    sections: [
      {
        id: "sto-mjeri",
        h2: "Što ovaj test pamćenja mjeri",
        blocks: [
          {
            t: "p",
            text: "Test mjeri vaš **raspon pamćenja**: najdulji niz koji odmah nakon prikaza ponovite bez greške. Zadaci raspona spadaju među najstarije u psihologiji: ponavljanje znamenki dio je mnogih standardiziranih kognitivnih testova, a inačica s tablicom polazi od ideje Corsijevih kocaka.",
          },
          {
            t: "table",
            head: ["Način", "Što provjerava", "Tipičan raspon kod odraslih"],
            rows: [
              ["**Znamenke**", "Kratkoročno pamćenje: zadržati i ponoviti znamenke", "oko 6 do 8 znamenki"],
              ["**Znamenke unatrag**", "Radno pamćenje: zadržati i preokrenuti", "oko 4 do 6 znamenki"],
              ["**Redoslijed polja**", "Vizualno pamćenje mjesta i njihova redoslijeda", "oko 5 do 7 polja"],
            ],
          },
        ],
      },
      {
        id: "tijek",
        h2: "Kako test teče",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Odaberite način", text: "Znamenke, znamenke unatrag ili tablica, zatim pritisnite „Start“." },
              { title: "Pratite", text: "Znamenke se pojavljuju jedna za drugom; u tablici polja zasvijetle redom." },
              { title: "Ponovite", text: "Upišite znamenke (u obrnutom načinu od kraja) ili dodirnite polja istim redoslijedom." },
              { title: "Dulji niz", text: "Svaki točan odgovor dodaje jedan element. Greška? Dobivate drugi pokušaj iste duljine." },
              { title: "Vaš raspon", text: "Dvije greške zaredom završavaju test. Rezultat je najdulji niz ponovljen bez greške." },
            ],
          },
        ],
      },
      {
        id: "rezultat",
        h2: "Što znači vaš rezultat",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "klasična Millerova procjena za znamenke redom" },
              { value: "3–5", label: "jedinica odjednom prema kasnijim istraživanjima" },
              { value: "5–6", label: "kocaka u Corsijevu testu kod zdravih odraslih" },
            ],
          },
          {
            t: "p",
            text: "Desetljećima je mjerilo bilo „sedam plus-minus dva“ Georgea Millera i većina odraslih doista ponovi 6 do 8 znamenki redom. Kasnija su istraživanja pokazala da je prava granica bliže **3 do 5 jedinica**: do sedam stižemo jer znamenke u sebi ponavljamo i grupiramo. Broj mobitela „091 123 4567“ pamtimo upravo u skupinama.",
          },
          {
            t: "p",
            text: "Raspon unatrag obično je kraći za jedan do tri elementa: okretanje troši kapacitet. Vizualni raspon u tablici nešto je manji nego kod brojeva.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online rezultati variraju više nego u laboratoriju: ulogu igraju ometanje, veličina zaslona i tipkanje. Najkorisniji su vaši vlastiti trendovi, primjerice ide li bolje ujutro ili nakon dobrog sna.",
          },
        ],
      },
      {
        id: "kratkorocno-pamcenje",
        h2: "Kratkoročno pamćenje: kako zapamtiti duge nizove",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Grupirajte", text: "Spajajte znamenke u parove ili trojke čim se pojave. Šest znamenki su tri dvoznamenkasta broja, kao kod broja telefona." },
              { title: "Ponavljajte u sebi", text: "Ritmično ponavljanje u glavi drži niz svježim dok ne odgovorite." },
              { title: "U tablici gledajte oblik", text: "Umjesto pojedinih polja pratite put koji crtaju: crtu, cik-cak, kut." },
              { title: "Unatrag okrećite odmah", text: "Svaku novu znamenku stavite ispred onih koje već imate: na kraju je obrnuti redoslijed gotov." },
            ],
          },
          {
            t: "p",
            text: "Razliku između kratkoročnog i [radnog pamćenja](/clanci/radno-pamcenje) objašnjavamo u zasebnom članku. Ovdje je dovoljno znati da način „znamenke redom“ provjerava kratkoročno pamćenje, a „unatrag“ već traži i obradu.",
          },
        ],
      },
      {
        id: "trening",
        h2: "Može li se rezultat uvježbati?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "znamenki: raspon jednog studenta nakon više od 200 sati vježbe" },
              { value: "≈ 6", label: "slova: njegov raspon za slova nije se promijenio" },
            ],
          },
          {
            t: "p",
            text: "U poznatoj studiji student je skupine znamenki pretvarao u trkaća vremena koja je dobro poznavao. Raspon za znamenke skočio mu je uvis, a za slova ostao isti. Istu sliku daju istraživanja treninga mozga: napredak je stvaran, **ali vrijedi uglavnom za ono što vježbate**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Postoji test fotografskog pamćenja.",
                fact: "Uvjerljivih podataka o pravom fotografskom pamćenju kod odraslih gotovo nema. Ljudi iznimnog pamćenja gotovo uvijek koriste uvježbane tehnike.",
              },
            ],
          },
          {
            t: "p",
            text: "Za pažnju isprobajte [Schulteovu tablicu](/kognitivni-testovi/schulteova-tablica); koliko odolijevate ometanju, pokazat će [Stroopov test](/kognitivni-testovi/stroopov-test). Što pamćenju zaista pomaže, pročitajte u članku [kako poboljšati pamćenje](/clanci/kako-poboljsati-pamcenje).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Koji je dobar rezultat u testu pamćenja?",
        a: "Većina odraslih ponovi 6 do 8 znamenki redom i 4 do 6 unatrag. U tablici obično 5 do 7 polja. Rezultat ovisi o snu, stresu i pažnji: ponovite test nekoliko puta i pratite svoju uobičajenu razinu, a ne jedan pokušaj.",
      },
      {
        q: "Koja je razlika između kratkoročnog i radnog pamćenja?",
        a: "Kratkoročno pamćenje drži informaciju nekoliko sekundi, primjerice broj telefona koji je upravo izgovoren. Radno pamćenje omogućuje i rad s njom: preokrenuti je, povezati, računati. Ponavljanje znamenki redom je kratkoročno pamćenje, unatrag radno pamćenje.",
      },
      {
        q: "Je li ovo test za Alzheimerovu bolest ili demenciju?",
        a: "Nije. Ovo je kratka vježba iz znatiželje i za trening, a ne medicinski test, i slabiji rezultat jednog dana ne govori gotovo ništa. Ako vas brinu promjene pamćenja kod vas ili bliske osobe, posavjetujte se s liječnikom: za to postoje provjereni alati.",
      },
      {
        q: "Postoji li test fotografskog pamćenja?",
        a: "U biti ne: dokaza o pravom fotografskom pamćenju kod odraslih gotovo nema. Vrlo živo prisjećanje u slikama (eidetsko pamćenje) opisano je kod malog broja djece, a kod odraslih se praktički ne javlja. Ljudi iznimnog pamćenja oslanjaju se na uvježbane tehnike, a ne na „kameru u glavi“.",
      },
      {
        q: "Može li se raspon pamćenja povećati?",
        a: "Vježbom i strategijom da, ali uglavnom za uvježbani materijal. U poznatoj studiji student je u više od 200 sati povećao raspon za znamenke s oko 7 na 80 grupirajući ih u poznata trkaća vremena, dok je pamćenje slova ostalo na uobičajenih 6.",
      },
      {
        q: "Zašto se znamenke pamte lakše od tablice?",
        a: "Znamenke se lako ponavljaju u sebi. Točke u tablici teško se pretvaraju u riječi i više se oslanjaju na vizualno-prostorno pamćenje. Mnogi su ljudi u jednom od toga primjetno bolji.",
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
      title: "Trening pamćenja u nekoliko minuta dnevno",
      body: "U Brainuri vas čekaju igre pamćenja poput „Parova karata“ i „Matrice pamćenja“, koje rastu s vama, i još 25 kratkih igara za pažnju, brzinu i logiku. Bez reklama.",
    },
    updated: U,
  },

  // ───────────────────────── Stroopov test ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroopov-test",
    name: "Stroopov test",
    blurb: "Odaberite boju tinte, a ne riječ. Izmjerite svoj Stroopov efekt.",
    title: "Stroopov test online: izmjerite svoj Stroopov efekt",
    description:
      "Stroop test online: odaberite boju tinte, a ne riječ. Vaš Stroopov efekt u milisekundama i zašto vam čitanje stoji na putu.",
    h1: "Stroopov test online",
    lead:
      "Ime boje napisano je tintom u boji. Kliknite na **boju tinte**, a ne na ono što čitate. Zvuči jednostavno dok si riječ i boja ne proturječe. Cijela runda traje oko minutu.",
    sections: [
      {
        id: "kako-radi",
        h2: "Kako Stroopov test radi: riječi i boje",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "riječi, jedna za drugom" },
              { value: "4", label: "boje: crvena, zelena, plava, žuta" },
              { value: "½", label: "riječi podudara se s bojom" },
            ],
          },
          {
            t: "p",
            text: "Kod polovice riječi značenje i boja se podudaraju (**podudarne**), kod druge polovice ne (**nepodudarne**). Kliknite na gumb s bojom tinte ili pritisnite na tipkovnici 1, 2, 3 ili 4.",
          },
          {
            t: "table",
            caption: "Vaš rezultat",
            head: ["Vrijednost", "Značenje"],
            rows: [
              ["Podudarne", "Prosječno vrijeme kod podudarnih riječi"],
              ["Nepodudarne", "Prosječno vrijeme kod nepodudarnih riječi"],
              ["**Stroopov efekt**", "Razlika: cijena interferencije"],
              ["Točnost", "Udio točnih odgovora; u vremena ulaze samo točni"],
            ],
          },
        ],
      },
      {
        id: "primjer",
        h2: "Kako čitati rezultat: primjer",
        blocks: [
          {
            t: "table",
            caption: "Primjer (izmišljeni brojevi)",
            head: ["Vrijednost", "Broj", "Značenje"],
            rows: [
              ["Podudarne", "640 ms", "Brzo: riječ i boja govore isto"],
              ["Nepodudarne", "780 ms", "Sporije: riječ smeta"],
              ["**Stroopov efekt**", "140 ms", "780 − 640: cijena interferencije"],
              ["Točnost", "96 %", "Gotovo bez grešaka: vremena se mogu usporediti"],
            ],
            note: "Izmišljen primjer za objašnjenje. Vaše vrijednosti ovise o uređaju, dobu dana i umoru: uspoređujte samo vlastite pokušaje.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Test ne mjeri inteligenciju i ne postavlja dijagnozu. Pokazuje samo koliko vam u ovom zadatku smeta automatsko čitanje.",
          },
        ],
      },
      {
        id: "efekt",
        h2: "Zašto je to tako teško: Stroopov efekt",
        blocks: [
          {
            t: "p",
            text: "Tko dobro čita, čita automatski: na poznatu riječ ne možete pogledati a da je ne pročitate. Imenovati boju je, naprotiv, svjestan korak. Kad oba puta vode do različitih odgovora, pročitana se riječ natječe s bojom koju trebate reći, a razrješenje tog sukoba traje. Upravo se to događa kad vidite riječ „CRVENA“ napisanu plavom bojom.",
          },
          {
            t: "table",
            head: ["Objašnjenje", "Ideja"],
            rows: [
              ["**Brzina obrade**", "Riječi se obrađuju brže od boja i stižu prve"],
              ["**Automatičnost**", "Čitanje traži manje pažnje od imenovanja boje i odvija se samo"],
              ["**Suvremeni modeli**", "Spajaju obje ideje: jači, uvježbaniji put ometa dok ga pažnja ne zakoči"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Izvorni pokus iz 1935.",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "riječi na kartici u Stroopovu pokusu" },
              { value: "≈ 74 %", label: "više vremena kod sukoba nego kod obojenih kvadratića" },
              { value: "≈ 400", label: "studija o efektu u preglednom radu iz 1991." },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop uspoređivao je koliko brzo sudionici imenuju boju tinte kod proturječnih riječi i boju običnih kvadratića. Čitanje riječi naglas, naprotiv, gotovo nije ovisilo o boji tinte. Ta **asimetrija** srž je efekta: automatski proces ometa kontrolirani, a ne obrnuto.",
          },
        ],
      },
      {
        id: "primjena",
        h2: "Čemu služi Stroopov test",
        blocks: [
          {
            t: "p",
            text: "Stroopov zadatak izdvaja sposobnost kočenja jake navike i postao je standardno mjerilo **inhibicije**, jedne od glavnih izvršnih funkcija uz radno pamćenje i kognitivnu fleksibilnost. Njegove se inačice koriste u istraživanjima:",
          },
          { t: "ul", items: ["pažnje", "starenja", "umora", "dvojezičnosti"] },
          {
            t: "callout",
            kind: "warning",
            text: "Stručnjaci koriste standardizirane inačice unutar šire procjene i s vlastitim normama. Online test ništa ne ocjenjuje, ali je konkretan način da provjerite kako vaša pažnja radi.",
          },
        ],
      },
      {
        id: "inacice",
        h2: "Inačice Stroopova zadatka",
        blocks: [
          {
            t: "table",
            head: ["Inačica", "Zadatak"],
            rows: [
              ["**Emocionalna**", "Imenovati boju emocionalno obojenih riječi; kašnjenja pokazuju što privlači pažnju"],
              ["**Brojčana**", "Odabrati fizički veću znamenku kad je veći broj otisnut manjim"],
              ["**Prostorna**", "Reagirati na smjer strelice ili na riječ „LIJEVO“ na pogrešnoj strani"],
              ["**Obrnuta**", "Čitati riječ i zanemariti boju: puno lakše, ista asimetrija kao u izvorniku"],
            ],
          },
        ],
      },
      {
        id: "bolji-rezultat",
        h2: "Kako poboljšati svoj rezultat",
        blocks: [
          {
            t: "p",
            text: "Vježbom se razlika između podudarnih i nepodudarnih riječi obično smanjuje. Mnogima pomažu dva trika:",
          },
          {
            t: "ul",
            items: [
              "**Zamutite pogled** da vidite mrlju boje, a ne riječ.",
              "**Recite boju u sebi** prije nego što riječ „probije“ u svijest.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Brzina i točnost idu jedna protiv druge, pratite obje. Mali efekt uz mnogo grešaka nije najbolji rezultat.",
          },
          {
            t: "p",
            text: "Za vizualno pretraživanje isprobajte [Schulteovu tablicu](/kognitivni-testovi/schulteova-tablica), za čistu brzinu [test reakcije](/kognitivni-testovi/test-reakcije). U aplikaciji Brainura igra istog imena jedna je od 27 kratkih igara s razinama koje se prilagođavaju vama.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Što je Stroopov efekt?",
        a: "Kašnjenje koje nastaje kad si značenje riječi i boja kojom je napisana proturječe. Imenovati boju riječi „CRVENA“ napisane plavom tintom traje dulje i češće se griješi nego kod riječi koja se s bojom podudara.",
      },
      {
        q: "Što je Stroop test?",
        a: "Zadatak u kojem što brže imenujete ili kliknete boju tinte obojenih riječi i zanemarujete njihovo značenje. Mjeri ponajprije sposobnost potiskivanja automatske reakcije (čitanja) u korist tražene (imenovanja boje), dakle inhibiciju, jednu od izvršnih funkcija.",
      },
      {
        q: "Koji je dobar rezultat?",
        a: "Gotovo su svi sporiji kod nepodudarnih riječi, pa je pozitivna razlika normalna. Mala razlika uz visoku točnost znači da dobro izlazite na kraj s interferencijom. Rezultati između pokušaja dosta variraju: usporedite nekoliko njih na istom uređaju.",
      },
      {
        q: "Tko je otkrio Stroopov efekt?",
        a: "Američki psiholog John Ridley Stroop objavio je klasične pokuse 1935. u svojoj disertaciji. Da imenovanje boje ide sporije od čitanja riječi, znalo se i prije, ali Stroop je pokazao koliko snažno proturječne riječi usporavaju imenovanje boje.",
      },
      {
        q: "Mogu li raditi Stroopov test ako ne razlikujem dobro boje?",
        a: "Možete pokušati, ali ako neke od četiri boje teško razlikujete, rezultat mjeri vaš vid boja, a ne Stroopov efekt. Za svaki slučaj na gumbima su imena boja.",
      },
      {
        q: "Je li ovo medicinski ili dijagnostički test?",
        a: "Nije. Stručnjaci koriste standardizirane inačice Stroopova zadatka unutar šire procjene. Ova online inačica služi znatiželji i treningu, a rezultat ne govori ništa o vašem zdravlju.",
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
      title: "Igrajte Stroopov test svaki dan",
      body: "Igra „Stroopov test“ u Brainuri postupno postaje teža zajedno s vama, a čeka vas i još 26 kratkih igara za pamćenje, pažnju i logiku. Bez reklama.",
    },
    updated: U,
  },

  // ───────────────────────── Test reakcije ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "test-reakcije",
    name: "Test reakcije",
    blurb: "Dodirnite čim polje pozeleni. Pet pokušaja, prosjek u milisekundama.",
    title: "Test reakcije online: izmjerite brzinu reakcije",
    description:
      "Besplatan test reakcije online: kliknite čim polje pozeleni i izmjerite svoje vrijeme reakcije u ms. Koje je vrijeme reakcije normalno i što na njega utječe.",
    h1: "Test reakcije online",
    lead:
      "Pričekajte da polje pozeleni, a zatim kliknite što brže (ili dodirnite zaslon, odnosno pritisnite razmaknicu). Nakon pet pokušaja ovaj test reakcije pokazuje prosjek u milisekundama. Besplatno i bez registracije.",
    sections: [
      {
        id: "kako-radi",
        h2: "Kako test brzine reakcije radi",
        blocks: [
          { t: "p", text: "Riječ je o testu **jednostavne reakcije**: jedan signal, jedan odgovor." },
          {
            t: "steps",
            items: [
              { title: "Start", text: "Kliknite na polje: postaje crveno." },
              { title: "Čekajte", text: "1,5 do 4,5 sekundi: trenutak se ne može pogoditi." },
              { title: "Klik na zeleno", text: "Vrijeme počinje teći čim polje pozeleni i staje klikom, dodirom ili tipkom." },
              { title: "Pet puta", text: "Vidjet ćete svako vrijeme, najbrži i najsporiji pokušaj te prosjek." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Za pošten rezultat pratite **prosjek**, a ne pojedine klikove: jedan sretan klik ne znači ništa, pet pokušaja zaredom izravnava slučajnost. Najbolji prosjek sprema se u ovom pregledniku.",
          },
        ],
      },
      {
        id: "normalno",
        h2: "Vrijeme reakcije čovjeka: što je normalno",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "na svjetlo, u laboratoriju" },
              { value: "≈ 160 ms", label: "na zvuk, u laboratoriju" },
              { value: "250–350 ms", label: "tipično u testovima u pregledniku" },
            ],
          },
          {
            t: "p",
            text: "Vrijeme reakcije mjeri se više od 150 godina. Pregledi laboratorijskih studija navode kod studenata oko 190 ms na svjetlo i 160 ms na zvuk, izmjereno uređajima koji gotovo ne dodaju kašnjenje.",
          },
          {
            t: "p",
            text: "Online mjerenje uvijek pokaže više. Zaslon od 60 Hz iscrta novu sliku tek svakih 16,7 ms, pregledniku treba trenutak da prikaže zeleno, a miš, tipkovnica i osobito zaslon osjetljiv na dodir dodaju vlastito kašnjenje. Kod iste osobe razlika između dvaju uređaja može biti 30 do 60 ms.",
          },
          {
            t: "table",
            head: ["Prosjek u ovom testu", "Što obično znači"],
            rows: [
              ["Ispod 200 ms", "Vrlo brzo, ili vrlo brz hardver (žičani miš, monitor visoke frekvencije osvježavanja)"],
              ["200–250 ms", "Brza reakcija"],
              ["250–350 ms", "Uobičajen raspon u testovima u pregledniku"],
              ["Iznad 350 ms", "Sporije nego inače: često mobitel, umor ili ometanje"],
            ],
            note: "Orijentir, a ne norma. Test ne zamjenjuje liječnički pregled: rezultat ne govori ništa o vašem zdravlju.",
          },
        ],
      },
      {
        id: "svjetlo-zvuk",
        h2: "Svjetlo ili zvuk: na što reagiramo brže",
        blocks: [
          {
            t: "p",
            text: "Na zvuk reagiramo brže nego na svjetlo: u laboratoriju oko 160 ms prema 190 ms. Test sa zvučnim signalom zato uvijek daje bolje brojke od vizualnog, pa se rezultati različitih testova ne mogu izravno uspoređivati.",
          },
          {
            t: "p",
            text: "Ovdje je signal vizualan: polje mijenja boju. Računa se dakle i zaslon, udaljenost s koje gledate i svjetlo u prostoriji. Jarko sunce na zaslonu mobitela ili prozor iza monitora mogu dodati desetke milisekundi, jer oko promjenu boje primijeti kasnije. Ako želite usporediti rezultate kroz tjedne, sjednite uvijek na isto mjesto, pri sličnom svjetlu i s istim uređajem.",
          },
        ],
      },
      {
        id: "cimbenici",
        h2: "Što utječe na vrijeme reakcije",
        blocks: [
          {
            t: "table",
            head: ["Čimbenik", "Utjecaj"],
            rows: [
              ["**San**", "Nedostatak sna pouzdano usporava reakciju, čini je neujednačenom i uzrokuje padove pažnje."],
              ["**Dob**", "Analiza tisuća odraslih u Ujedinjenom Kraljevstvu pokazala je da se jednostavna reakcija s godinama postupno usporava i da razlike među ljudima rastu."],
              ["**Pažnja**", "Odlutale misli, mobitel koji vibrira ili duga serija koštaju milisekunde."],
              ["**Zagrijavanje**", "Prvi pokušaji serije obično su najsporiji."],
              ["**Uređaj**", "Frekvencija osvježavanja zaslona, kašnjenje unosa i opterećenje preglednika."],
            ],
          },
        ],
      },
      {
        id: "jednostavna-izborna",
        h2: "Jednostavna i izborna reakcija",
        blocks: [
          {
            t: "table",
            head: ["Zadatak", "Što mozak mora učiniti", "Primjer"],
            rows: [
              ["**Jednostavna**", "Primijetiti signal i dati jedan odgovor", "Ovaj test"],
              ["**Izborna**", "Odabrati jedan od nekoliko odgovora: vrijeme odluke raste s brojem mogućnosti (Hickov zakon, 1952.)", "Za svaku boju druga tipka"],
              ["**S interferencijom**", "Uz to zakočiti automatsku, pogrešnu reakciju", "[Stroopov test](/kognitivni-testovi/stroopov-test)"],
            ],
          },
        ],
      },
      {
        id: "posten-rezultat",
        h2: "Kako dobiti pošten rezultat",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pripremite se", text: "Prst na tipku miša, touchpad ili razmaknicu." },
              { title: "Rasteretite računalo", text: "Zatvorite zahtjevne kartice i isključite štedni način rada prijenosnika." },
              { title: "Zagrijte se", text: "Prvu seriju shvatite kao probnu i računajte tek sljedeće dvije-tri." },
              { title: "Uspoređujte pošteno", text: "Samo s vlastitim ranijim rezultatima na istom uređaju." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "A vrijeme reakcije vozača?",
            text: "Pri izračunu zaustavnog puta često se računa s vremenom reakcije od oko jedne sekunde. To nije u suprotnosti s 250 ms u ovom testu: za volanom neočekivanu opasnost najprije morate uočiti, prepoznati, odlučiti kočiti i premjestiti nogu na papučicu. Ovdje čekate jedan poznat signal s pripremljenim prstom.",
          },
        ],
      },
      {
        id: "trening",
        h2: "Može li se reakcija uvježbati? Test refleksa i stvarni život",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Tko u igri vježba reflekse, postaje brži u svemu.",
                fact: "Postajete brži u zadatku koji vježbate. Dokaza da se to prenosi na posve druge svakodnevne vještine puno je manje.",
              },
            ],
          },
          {
            t: "p",
            text: "Dobar test refleksa pokazuje kako ste danas, a ne koliko vrijedite. Pouzdana osnova brze reakcije su san, redovito kretanje i manje ometanja. Ako volite takve izazove, Brainura nudi igru „Refleks“ i još 26 kratkih igara za pamćenje, pažnju, brzinu i logiku; težina se prilagođava vama.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Koje je dobro vrijeme reakcije?",
        a: "U testu u pregledniku poput ovoga prosjek ispod 250 ms smatra se brzim, a mnogi su ljudi između 250 i 350 ms. Uređaj dodaje vlastito kašnjenje, pa broj služi ponajprije za usporedbu vlastitih rezultata na istom zaslonu i s istim mišem.",
      },
      {
        q: "Koje je prosječno vrijeme reakcije čovjeka?",
        a: "U laboratorijskim studijama s posebnim uređajima jednostavna vizualna reakcija mladih odraslih iznosi oko 190–250 ms; na zvuk je obično nešto brža nego na svjetlo. U testovima u pregledniku vrijednost je viša zbog kašnjenja zaslona i unosa.",
      },
      {
        q: "Zašto mi je reakcija na mobitelu sporija?",
        a: "Zaslon osjetljiv na dodir i zaslon pametnog telefona dodaju kašnjenje između promjene boje i bilježenja dodira. Najniže vrijednosti izmjerit ćete na računalu sa žičanim mišem i monitorom visoke frekvencije osvježavanja.",
      },
      {
        q: "Usporavamo li s godinama?",
        a: "U prosjeku da. Velike studije pokazuju da se jednostavna reakcija tijekom odrasle dobi postupno usporava, izraženije u starijoj dobi, i da su razlike među ljudima velike.",
      },
      {
        q: "Koliko je vrijeme reakcije vozača?",
        a: "Pri izračunu zaustavnog puta obično se računa s otprilike jednom sekundom, jer za volanom opasnost treba uočiti, prepoznati i premjestiti nogu na papučicu. Ovaj test mjeri samo jednostavnu reakciju na očekivani signal, a ne sposobnost upravljanja vozilom.",
      },
      {
        q: "Što ako kliknem prerano?",
        a: "Pokušaj se ne računa i krug se ponavlja. Čekanje na zeleno je slučajno (1,5 do 4,5 sekundi), pa se pogađanje ne isplati.",
      },
      {
        q: "Zašto je u atletici reakcija ispod 0,1 sekunde pogrešan start?",
        a: "Prema atletskim pravilima reakcija na pucanj brža od 0,100 s je pogrešan start: pretpostavlja se da prava reakcija na zvuk ne može biti tako brza, pa je natjecatelj krenuo prije pucnja.",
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
      title: "Vježbajte reflekse svaki dan",
      body: "U Brainuri vas čeka igra „Refleks“ i još 26 kratkih igara za pamćenje, pažnju i logiku. Pet minuta dnevno, bez reklama.",
    },
    updated: U,
  },

  // ───────────────────────── Schulteova tablica ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulteova-tablica",
    name: "Schulteova tablica",
    blurb: "Pronađite brojeve od 1 do 25 redom. Klasična vježba pažnje i vizualnog pretraživanja.",
    title: "Schulteova tablica online: besplatna vježba pažnje",
    description:
      "Schulteova tablica online: pronađite brojeve redom u tablicama od 3×3 do 7×7 i izmjerite svoje vrijeme. Objašnjenje, tjedni plan i vježbe perifernog vida.",
    h1: "Schulteova tablica online",
    lead:
      "Pronađite brojeve od 1 do 25 redom, što brže: odaberite tablicu, pritisnite „Start“ i dodirujte brojeve jedan za drugim. Greške se broje, ali sat ne zaustavljaju. Schulteova tablica klasik je treninga pažnje.",
    sections: [
      {
        id: "sto-je",
        h2: "Što je Schulteova tablica",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klasična tablica, brojevi od 1 do 25" },
              { value: "3×3 – 7×7", label: "veličine na ovoj stranici" },
              { value: "≈ 5 min", label: "dnevno je sasvim dovoljno" },
            ],
          },
          {
            t: "p",
            text: "Kvadrat s nasumično raspoređenim brojevima: zadatak je pronaći ih uzlaznim redom. Tablica nosi ime njemačkog psihijatra Waltera Schultea i izvorno je služila za promatranje pažnje: koliko brzo osoba uđe u zadatak, drži li tempo i kada dolazi umor.",
          },
          {
            t: "p",
            text: "Danas se koristi uglavnom za vježbu: na tečajevima brzog čitanja treba naučiti oči da jednim pogledom obuhvate više, a mnogi je uzimaju kao kratko zagrijavanje pažnje prije posla ili učenja.",
          },
        ],
      },
      {
        id: "korak-po-korak",
        h2: "Korak po korak",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Odaberite tablicu", text: "Za početak je dovoljna 3×3 ili 4×4; klasika je 5×5." },
              { title: "Pritisnite „Start“", text: "Pojave se brojevi i vrijeme teče." },
              { title: "Dodirujte redom", text: "Najprije 1, zatim 2, 3 i tako dalje do posljednjeg. Pronađeni brojevi izblijede." },
              { title: "Pogledajte rezultat", text: "Na posljednjem broju sat staje i vidite vrijeme i greške." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Pogled u središtu",
            text: "U tablicama s parnom stranicom (4×4, 6×6) središte označava mala crvena točka, u neparnima je središte srednje polje. Držite pogled ondje i sljedeći broj tražite perifernim vidom umjesto da prelazite polja jedno po jedno.",
          },
        ],
      },
      {
        id: "tjedni-plan",
        h2: "Kako vježbati: jednostavan tjedni plan",
        blocks: [
          {
            t: "table",
            head: ["Dan", "Što radite", "Zašto"],
            rows: [
              ["1–2", "Dvije-tri tablice 4×4 bez žurbe", "Pronaći ritam: središte, pogled, redoslijed"],
              ["3–4", "Tri tablice 5×5", "Klasična veličina, prvi rekord"],
              ["5", "Jedna 5×5 i jedna 6×6", "Provjeriti da napredak nije slučajan"],
              ["6–7", "Tri do pet tablica 5×5 bilo kada tijekom dana", "Usporediti jutro i večer"],
            ],
            note: "Primjer, a ne pravilo: redovitost je važnija od broja tablica.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Česte greške",
            text: "Juriti za vremenom na štetu točnosti, fiksirati svaki broj umjesto korištenja perifernog vida i nastaviti iako umor već kvari rezultat.",
          },
        ],
      },
      {
        id: "periferni-vid",
        h2: "Periferni vid: vježbe za brže vrijeme",
        blocks: [
          {
            t: "ul",
            items: [
              "**Opustite pogled.** Skakanje s polja na polje je sporo; mekan pogled u središte pomaže uhvatiti brojeve na rubovima.",
              "**Najprije pregledajte cijelu tablicu.** Prije nego što počnete tražiti 1, prijeđite očima sva polja: dio položaja zapamtit ćete sami od sebe.",
              "**Držite stalan tempo.** Žurba vodi do grešaka i traženja brojeva koje ste već prošli. Najprije točnost, brzina dolazi sama.",
              "**Kad postane lako, prijeđite na veću tablicu.** Ako 5×5 ide glatko, probajte 6×6 i 7×7.",
              "**Stanite dok napredujete.** Tri do pet tablica je dovoljno; kad se vrijeme opet počne produljivati, to je znak za kraj.",
            ],
          },
          {
            t: "p",
            text: "Ako vježbate zbog [brzog čitanja](/clanci/brzo-citanje), pročitajte i što o njemu kaže znanost: periferni vid ima granice koje vježba ne pomiče.",
          },
        ],
      },
      {
        id: "crveno-crna",
        h2: "Gorbovljeva crveno-crna tablica i druge inačice",
        blocks: [
          {
            t: "table",
            head: ["Inačica", "Kako radi", "Što dodaje"],
            rows: [
              ["**Slova**", "Abeceda umjesto brojeva", "Novi redoslijed za traženje"],
              ["**Unatrag**", "Od 25 do 1", "Razbija naviku brojanja unaprijed"],
              ["**Crveno-crna tablica** (Gorbov-Schulte)", "Brojevi u dvije boje: crni uzlazno, crveni silazno, naizmjence", "Prebacivanje pažnje između dva zadatka"],
            ],
          },
          {
            t: "p",
            text: "Gorbovljeva crveno-crna tablica smatra se puno težom od obične: u glavi držite dva brojanja odjednom, a to je već samo po sebi vježba fleksibilne pažnje. Te inačice imaju smisla tek kad je klasična inačica laka.",
          },
        ],
      },
      {
        id: "koristi",
        h2: "Što Schulteove tablice donose, a što ne",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Donose",
              items: ["Sve brže traženje brojeva u tablici", "Kratko i pošteno zagrijavanje pažnje", "Način da vidite kako san i umor utječu na koncentraciju"],
            },
            bad: {
              title: "Ne donose (prema današnjim podacima)",
              items: ["Znatno brže čitanje uz isto razumijevanje", "Bolju pažnju u svakodnevnom životu, izvan tablice"],
            },
          },
          {
            t: "p",
            text: "Pregled istraživanja čitanja pokazuje da vas vježbe za oči neće naučiti čitati znatno brže bez gubitka razumijevanja. A pregled istraživanja treninga mozga utvrdio je da napredak ostaje uglavnom u uvježbanom zadatku. Shvatite dakle tablicu kao trening pažnje, a ne kao prečac do brzog čitanja.",
          },
          {
            t: "cta",
            href: "/kognitivni-testovi/stroopov-test",
            title: "Još jedna vježba pažnje",
            text: "Stroopov test: odaberite boju tinte, a ne riječ, i primijetite kako automatsko čitanje smeta.",
            button: "Na test",
          },
          {
            t: "p",
            text: "Čistu brzinu izmjerit ćete [testom reakcije](/kognitivni-testovi/test-reakcije).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Što je Schulteova tablica?",
        a: "Kvadratna tablica (klasično 5×5) s brojevima od 1 do 25 nasumičnim redom. Zadatak je što brže ih pronaći i pokazati uzlaznim redom. Koristi se za vježbu pažnje, vizualnog pretraživanja i perifernog vida.",
      },
      {
        q: "Što tablica vježba?",
        a: "Ponajprije vizualno pretraživanje i stalnu pažnju: učite brzo pronaći pravi broj među sličnima. Često se kaže da tablica širi vidno polje, ali uvjerljivih dokaza za to nema. Poštenije je govoriti o vježbanju upravo ovog zadatka.",
      },
      {
        q: "Koje je dobro vrijeme za tablicu 5×5?",
        a: "Za online inačice zajednička norma ne postoji: vrijeme ovisi o uređaju, veličini tablice i načinu dodirivanja. U prvim vježbama rezultat se obično brzo poboljšava, pa pratite vlastiti rekord, a ne tuđi.",
      },
      {
        q: "Koliko vježbati dnevno?",
        a: "Nekoliko tablica, oko 5 minuta dnevno, sasvim je dovoljno. Kratke redovite vježbe djeluju bolje od jedne duge, a kad dođe umor, vrijeme se prestaje poboljšavati.",
      },
      {
        q: "Pomaže li tablica kod brzog čitanja?",
        a: "Na tečajevima brzog čitanja koristi se kako bi oči jednim pogledom obuhvatile više. Istraživači čitanja su skeptični: sama tablica ne ubrzava čitanje uz isto razumijevanje. To je trening pažnje, a ne prečac do brzog čitanja.",
      },
      {
        q: "Pomicati oči ili držati pogled u središtu?",
        a: "Klasičan savjet glasi držati pogled blizu središta i brojeve tražiti perifernim vidom. Počnite slobodnim traženjem, a kako brzina raste, pokušajte pogled fiksirati u središtu.",
      },
      {
        q: "Što je crveno-crna tablica?",
        a: "Teža inačica (Gorbov-Schulteova tablica) s brojevima u dvije boje. Naizmjence pokazujete crne brojeve uzlazno i crvene silazno, pa se stalno prebacujete između dva zadatka.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulteove tablice svaki dan u džepu",
      body: "Igra „Schulteove tablice“ u Brainuri raste s vama razinu po razinu, zajedno s još 26 kratkih igara za pamćenje, pažnju i logiku. Bez reklama.",
    },
    updated: U,
  },
];
