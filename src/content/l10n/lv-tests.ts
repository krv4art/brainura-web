// Latviešu testu lapas (lv.brainura.app, 04.12.2026): 4 testi, bez lasīšanas ātruma testa (IReST normas latviešu valodai nav).
// Kodoli — docs/growth/seo/pages/tests/<key>.lv.md, statuss — STATUS_lv.md (lietotnes repozitorijā).
// Meklēšanas frāzes: Google Keyword Planner, Latvija, 01.12.2026 (semantics_lv.md).
// Fakti un avoti kā EN. Uzruna «jūs» (kā lietotnē), pēdiņas «…», bez divdabjiem un īpašības vārdiem par lietotāju.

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

export const LV_TESTS: TestPageContent[] = [
  // ───────────────────────── Atmiņas tests ─────────────────────────
  {
    key: "memory-test",
    slug: "atminas-tests",
    name: "Atmiņas tests",
    blurb: "Atkārtojiet ciparus pēc kārtas, atpakaļgaitā vai rūtiņu secību. Uzziniet savu atmiņas apjomu.",
    title: "Atmiņas tests tiešsaistē: īstermiņa un darba atmiņa",
    description:
      "Bezmaksas atmiņas tests tiešsaistē: iegaumējiet ciparus pēc kārtas, atpakaļgaitā vai rūtiņas tabulā un uzziniet savas īstermiņa atmiņas apjomu.",
    h1: "Atmiņas tests tiešsaistē",
    lead:
      "Cik ciparus spējat noturēt galvā? Šis atmiņas tests parāda virkni, jūs to atkārtojat, un nākamā virkne ir par vienu zīmi garāka. Var izvēlēties ciparus pēc kārtas, ciparus atpakaļgaitā (darba atmiņas pārbaude) vai rūtiņu secību tabulā, proti, vizuālo atmiņu.",
    sections: [
      {
        id: "ko-mera",
        h2: "Ko mēra šis atmiņas tests",
        blocks: [
          {
            t: "p",
            text: "Tests mēra jūsu **atmiņas apjomu**: garāko virkni, ko uzreiz pēc parādīšanas atkārtojat bez kļūdām. Apjoma uzdevumi ir vieni no vecākajiem psiholoģijā: ciparu atkārtošana ietilpst daudzos standartizētos kognitīvajos testos, bet variants ar tabulu radies no Korsi kluču idejas.",
          },
          {
            t: "table",
            head: ["Režīms", "Ko pārbauda", "Parastais pieaugušo apjoms"],
            rows: [
              ["**Cipari**", "Īstermiņa atmiņu: noturēt un atkārtot ciparus", "apmēram 6–8 cipari"],
              ["**Cipari atpakaļgaitā**", "Darba atmiņu: noturēt un apgriezt", "apmēram 4–6 cipari"],
              ["**Rūtiņu secība**", "Vizuālo atmiņu vietām un to secībai", "apmēram 5–7 rūtiņas"],
            ],
          },
        ],
      },
      {
        id: "norise",
        h2: "Kā notiek tests",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Izvēlieties režīmu", text: "Cipari, cipari atpakaļgaitā vai tabula, tad spiediet «Sākt»." },
              { title: "Vērojiet", text: "Cipari parādās viens pēc otra; tabulā rūtiņas iedegas pēc kārtas." },
              { title: "Atkārtojiet", text: "Ievadiet ciparus (atpakaļgaitas režīmā – no beigām) vai pieskarieties rūtiņām tādā pašā secībā." },
              { title: "Garāka virkne", text: "Katra pareiza atbilde pievieno vienu elementu. Kļūda? Ir otrs mēģinājums ar to pašu garumu." },
              { title: "Jūsu apjoms", text: "Divas kļūdas pēc kārtas beidz testu. Rezultāts ir garākā bez kļūdām atkārtotā virkne." },
            ],
          },
        ],
      },
      {
        id: "rezultats",
        h2: "Ko nozīmē jūsu rezultāts",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Millera klasiskais novērtējums cipariem pēc kārtas" },
              { value: "3–5", label: "vienības vienlaikus pēc vēlākiem pētījumiem" },
              { value: "5–6", label: "kluči Korsi testā veseliem pieaugušajiem" },
            ],
          },
          {
            t: "p",
            text: "Gadu desmitiem mērs bija Džordža Millera «septiņi plus mīnus divi», un lielākā daļa pieaugušo tiešām atkārto 6–8 ciparus pēc kārtas. Vēlākie pētījumi parādīja, ka īstā robeža ir tuvāk **3–5 vienībām**: līdz septiņiem tiekam tāpēc, ka ciparus atkārtojam domās un apvienojam grupās. Tālruņa numuru «26 12 34 56» iegaumējam tieši pa grupām.",
          },
          {
            t: "p",
            text: "Apjoms atpakaļgaitā parasti ir par vienu līdz trim elementiem īsāks: apgriešana patērē daļu ietilpības. Vizuālais apjoms tabulā ir nedaudz mazāks nekā skaitļiem.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Tiešsaistē rezultāti svārstās vairāk nekā laboratorijā: ietekmē traucēkļi, ekrāna izmērs un rakstīšana. Visnoderīgākās ir jūsu pašu tendences, piemēram, vai labāk veicas no rīta vai pēc laba miega.",
          },
        ],
      },
      {
        id: "istermina-atmina",
        h2: "Īstermiņa atmiņa: kā iegaumēt garas virknes",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Grupējiet", text: "Apvienojiet ciparus pāros vai trijniekos, tiklīdz tie parādās. Seši cipari ir trīs divciparu skaitļi, kā tālruņa numurā." },
              { title: "Atkārtojiet domās", text: "Ritmiska atkārtošana galvā uztur virkni svaigu, kamēr atbildat." },
              { title: "Tabulā skatieties uz formu", text: "Tā vietā, lai sekotu atsevišķām rūtiņām, sekojiet to veidotajam ceļam: līnijai, zigzagam, stūrim." },
              { title: "Atpakaļgaitā apgrieziet uzreiz", text: "Katru jauno ciparu lieciet pirms jau esošajiem: beigās apgrieztā secība jau ir gatava." },
            ],
          },
          {
            t: "p",
            text: "Atšķirību starp īstermiņa un [darba atmiņu](/raksti/darba-atmina) skaidrojam atsevišķā rakstā. Šeit pietiek zināt, ka režīms «cipari pēc kārtas» pārbauda īstermiņa atmiņu, bet «atpakaļgaitā» prasa arī apstrādi.",
          },
        ],
      },
      {
        id: "trenins",
        h2: "Vai rezultātu var uztrenēt?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "ciparu: viena studenta apjoms pēc vairāk nekā 200 stundu treniņa" },
              { value: "≈ 6", label: "burti: viņa apjoms burtiem nemainījās" },
            ],
          },
          {
            t: "p",
            text: "Pazīstamā pētījumā students ciparu grupas pārvērta labi zināmos skriešanas laikos. Viņa apjoms cipariem ļoti pieauga, bet burtiem palika tāds pats. To pašu ainu rāda smadzeņu treniņa pētījumi: progress ir īsts, **bet galvenokārt tikai tajā uzdevumā, ko trenējat**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Pastāv fotogrāfiskās atmiņas tests.",
                fact: "Pārliecinošu datu par īstu fotogrāfisko atmiņu pieaugušajiem gandrīz nav. Cilvēki ar izcilu atmiņu gandrīz vienmēr izmanto izkoptas metodes.",
              },
            ],
          },
          {
            t: "p",
            text: "Uzmanībai izmēģiniet [Šultes tabulu](/kognitivie-testi/sultes-tabula); kā turaties pret traucēkļiem, parādīs [Stroop tests](/kognitivie-testi/stroop-tests). Kas atmiņai patiešām palīdz, lasiet rakstā [kā uzlabot atmiņu](/raksti/ka-uzlabot-atminu).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kāds atmiņas testa rezultāts ir labs?",
        a: "Lielākā daļa pieaugušo atkārto 6–8 ciparus pēc kārtas un 4–6 atpakaļgaitā. Tabulā parasti 5–7 rūtiņas. Rezultāts atkarīgs no miega, stresa un uzmanības: atkārtojiet testu vairākas reizes un sekojiet savam ierastajam līmenim, nevis vienam mēģinājumam.",
      },
      {
        q: "Ar ko atšķiras īstermiņa un darba atmiņa?",
        a: "Īstermiņa atmiņa dažas sekundes notur informāciju, piemēram, tikko nosauktu tālruņa numuru. Darba atmiņa ļauj ar to arī strādāt: apgriezt, sasaistīt, rēķināt. Ciparu atkārtošana pēc kārtas ir īstermiņa atmiņa, atpakaļgaitā – darba atmiņa.",
      },
      {
        q: "Vai tas ir Alcheimera slimības vai demences tests?",
        a: "Nē. Tas ir īss vingrinājums ziņkārei un treniņam, nevis medicīnisks tests, un vienas dienas vājāks rezultāts gandrīz neko nepasaka. Ja jūs uztrauc savas vai tuvinieka atmiņas pārmaiņas, konsultējieties ar ārstu: tam ir pārbaudīti instrumenti.",
      },
      {
        q: "Vai pastāv fotogrāfiskās atmiņas tests?",
        a: "Būtībā nē: pierādījumu par īstu fotogrāfisko atmiņu pieaugušajiem gandrīz nav. Ļoti spilgta atcerēšanās attēlos (eidētiskā atmiņa) aprakstīta nelielam skaitam bērnu, bet pieaugušajiem praktiski nesastopama. Cilvēki ar izcilu atmiņu balstās uz izkoptām metodēm, nevis «kameru galvā».",
      },
      {
        q: "Vai atmiņas apjomu var palielināt?",
        a: "Ar treniņu un stratēģiju – jā, bet galvenokārt trenētajam materiālam. Pazīstamā pētījumā students vairāk nekā 200 stundās palielināja ciparu apjomu no apmēram 7 līdz 80, jo apvienoja tos zināmos skriešanas laikos, bet atmiņa burtiem palika pie ierastajiem 6.",
      },
      {
        q: "Kāpēc ciparus iegaumēt ir vieglāk nekā tabulu?",
        a: "Ciparus ir viegli atkārtot domās. Punktus tabulā grūti pārvērst vārdos, tāpēc tie vairāk balstās uz vizuāli telpisko atmiņu. Daudzi cilvēki vienā no šīm jomām ir manāmi stiprāki.",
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
      title: "Atmiņas treniņš dažās minūtēs dienā",
      body: "Brainura piedāvā atmiņas spēles, piemēram, «Kāršu pāri» un «Atmiņas matrica», kas aug līdz ar jums, un vēl 24 īsas spēles uzmanībai, ātrumam un loģikai. Bez reklāmām.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop tests ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-tests",
    name: "Stroop tests",
    blurb: "Izvēlieties tintes krāsu, nevis vārdu. Izmēriet savu Strūpa efektu.",
    title: "Stroop tests tiešsaistē: izmēriet Strūpa efektu",
    description:
      "Stroop tests tiešsaistē: izvēlieties tintes krāsu, nevis vārdu. Jūsu Strūpa efekts milisekundēs un kāpēc lasīšana šeit traucē.",
    h1: "Stroop tests tiešsaistē",
    lead:
      "Krāsas nosaukums uzrakstīts krāsainā tintē. Noklikšķiniet uz **tintes krāsas**, nevis uz tā, ko izlasāt. Izklausās vienkārši, līdz vārds un krāsa sāk viens otram runāt pretī. Viss raunds ilgst apmēram minūti.",
    sections: [
      {
        id: "ka-darbojas",
        h2: "Kā darbojas Stroop tests: vārdi un krāsas",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "vārdi, viens pēc otra" },
              { value: "4", label: "krāsas: sarkana, zaļa, zila, dzeltena" },
              { value: "½", label: "vārdu sakrīt ar krāsu" },
            ],
          },
          {
            t: "p",
            text: "Pusei vārdu nozīme un krāsa sakrīt (**sakrītošie**), otrai pusei – ne (**nesakrītošie**). Noklikšķiniet uz pogas ar tintes krāsu vai uz tastatūras nospiediet 1, 2, 3 vai 4.",
          },
          {
            t: "table",
            caption: "Jūsu rezultāts",
            head: ["Rādītājs", "Nozīme"],
            rows: [
              ["Sakrītošie", "Vidējais laiks sakrītošajiem vārdiem"],
              ["Nesakrītošie", "Vidējais laiks nesakrītošajiem vārdiem"],
              ["**Strūpa efekts**", "Starpība: interferences cena"],
              ["Precizitāte", "Pareizo atbilžu daļa; laikos tiek ieskaitītas tikai pareizās"],
            ],
          },
        ],
      },
      {
        id: "piemers",
        h2: "Kā lasīt rezultātu: piemērs",
        blocks: [
          {
            t: "table",
            caption: "Piemērs (izdomāti skaitļi)",
            head: ["Rādītājs", "Skaitlis", "Nozīme"],
            rows: [
              ["Sakrītošie", "640 ms", "Ātri: vārds un krāsa saka vienu un to pašu"],
              ["Nesakrītošie", "780 ms", "Lēnāk: vārds traucē"],
              ["**Strūpa efekts**", "140 ms", "780 − 640: interferences cena"],
              ["Precizitāte", "96 %", "Gandrīz bez kļūdām: laikus var salīdzināt"],
            ],
            note: "Izdomāts piemērs skaidrojumam. Jūsu vērtības atkarīgas no ierīces, diennakts laika un noguruma: salīdziniet tikai savus mēģinājumus.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Tests nemēra intelektu un nenosaka diagnozi. Tas tikai parāda, cik daudz šajā uzdevumā jums traucē automātiskā lasīšana.",
          },
        ],
      },
      {
        id: "efekts",
        h2: "Kāpēc tik grūti: Strūpa efekts",
        blocks: [
          {
            t: "p",
            text: "Kas labi lasa, lasa automātiski: pazīstamu vārdu nav iespējams redzēt un to neizlasīt. Bet nosaukt krāsu ir apzināts solis. Kad abi ceļi ved pie dažādām atbildēm, izlasītais vārds konkurē ar krāsu, kas jums jānosauc, un šī strīda atrisināšanai vajag laiku. Tieši tas notiek, kad redzat vārdu «SARKANS», uzrakstītu zilā krāsā.",
          },
          {
            t: "table",
            head: ["Skaidrojums", "Ideja"],
            rows: [
              ["**Apstrādes ātrums**", "Vārdi tiek apstrādāti ātrāk nekā krāsas un ierodas pirmie"],
              ["**Automātisms**", "Lasīšanai vajag mazāk uzmanības nekā krāsas nosaukšanai, tā notiek pati"],
              ["**Mūsdienu modeļi**", "Apvieno abas idejas: stiprāks, vairāk izkopts ceļš traucē, līdz to aptur uzmanība"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Oriģinālais 1935. gada eksperiments",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "vārdu uz kartītes Strūpa eksperimentā" },
              { value: "≈ 74 %", label: "vairāk laika konflikta gadījumā nekā ar krāsainiem kvadrātiem" },
              { value: "≈ 400", label: "pētījumu par efektu 1991. gada pārskatā" },
            ],
          },
          {
            t: "p",
            text: "Džons Ridlijs Strūps salīdzināja, cik ātri dalībnieki nosauc tintes krāsu pretrunīgos vārdos un vienkāršu kvadrātu krāsu. Savukārt vārdu lasīšana skaļi no tintes krāsas gandrīz nebija atkarīga. Šī **asimetrija** ir efekta kodols: automātisks process traucē kontrolētam, bet ne otrādi.",
          },
        ],
      },
      {
        id: "lietojums",
        h2: "Kam izmanto Stroop testu",
        blocks: [
          {
            t: "p",
            text: "Strūpa uzdevums izceļ spēju apturēt spēcīgu ieradumu un kļuvis par standarta **inhibīcijas** mēru – vienu no galvenajām izpildfunkcijām līdzās darba atmiņai un kognitīvajai elastībai. Tā variantus izmanto, pētot:",
          },
          { t: "ul", items: ["uzmanību", "novecošanu", "nogurumu", "divvalodību"] },
          {
            t: "callout",
            kind: "warning",
            text: "Speciālisti standartizētus variantus izmanto kā daļu no plašāka novērtējuma un ar savām normām. Tiešsaistes tests neko nenovērtē, taču tas ir konkrēts veids, kā paskatīties, kā darbojas jūsu uzmanība.",
          },
        ],
      },
      {
        id: "varianti",
        h2: "Strūpa uzdevuma varianti",
        blocks: [
          {
            t: "table",
            head: ["Variants", "Uzdevums"],
            rows: [
              ["**Emocionālais**", "Nosaukt emocionāli piesātinātu vārdu krāsu; aizkaves parāda, kas piesaista uzmanību"],
              ["**Skaitļu**", "Izvēlēties fiziski lielāko ciparu, kad lielākais skaitlis iespiests mazākā burtu izmērā"],
              ["**Telpiskais**", "Reaģēt uz bultas virzienu vai vārdu «PA KREISI» nepareizajā pusē"],
              ["**Apgrieztais**", "Lasīt vārdu un ignorēt krāsu: daudz vieglāk, tā pati asimetrija kā oriģinālā"],
            ],
          },
        ],
      },
      {
        id: "labaks-rezultats",
        h2: "Kā uzlabot savu rezultātu",
        blocks: [
          {
            t: "p",
            text: "Ar treniņu atšķirība starp sakrītošajiem un nesakrītošajiem vārdiem parasti samazinās. Daudziem palīdz divi triki:",
          },
          {
            t: "ul",
            items: [
              "**Nedaudz izpludiniet skatienu**, lai redzētu krāsas laukumu, nevis vārdu.",
              "**Nosauciet krāsu domās**, pirms vārds vēl «izlauzies» apziņā.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Ātrums un precizitāte velk katrs uz savu pusi, sekojiet abiem. Mazs Strūpa efekts ar daudzām kļūdām nav labākais rezultāts.",
          },
          {
            t: "p",
            text: "Vizuālajai meklēšanai izmēģiniet [Šultes tabulu](/kognitivie-testi/sultes-tabula), tīram ātrumam – [reakcijas testu](/kognitivie-testi/reakcijas-tests). Lietotnē Brainura spēle «Strūpa tests» ir viena no 26 īsām spēlēm ar līmeņiem, kas pielāgojas jums.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kas ir Strūpa efekts?",
        a: "Aizkave, kas rodas, kad vārda nozīme un krāsa, kurā tas uzrakstīts, ir pretrunā. Nosaukt vārda «SARKANS», uzrakstīta zilā tintē, krāsu aizņem ilgāku laiku un biežāk tiek kļūdīts nekā ar vārdu, kas sakrīt ar krāsu.",
      },
      {
        q: "Kas ir Stroop tests?",
        a: "Uzdevums, kurā pēc iespējas ātri nosaucat vai noklikšķināt krāsainu vārdu tintes krāsu un ignorējat to nozīmi. Tas galvenokārt mēra spēju apspiest automātisku reakciju (lasīšanu) par labu prasītajai (krāsas nosaukšanai), proti, inhibīciju – vienu no izpildfunkcijām.",
      },
      {
        q: "Kāds rezultāts ir labs?",
        a: "Gandrīz visi ar nesakrītošiem vārdiem atbild lēnāk, tāpēc pozitīva starpība ir normāla. Maza starpība ar augstu precizitāti nozīmē, ka ar interferenci tiekat galā labi. Rezultāti starp mēģinājumiem diezgan svārstās: salīdziniet vairākus mēģinājumus vienā ierīcē.",
      },
      {
        q: "Kas atklāja Strūpa efektu?",
        a: "Amerikāņu psihologs Džons Ridlijs Strūps klasiskos eksperimentus publicēja 1935. gadā savā disertācijā. Ka krāsas nosaukšana notiek lēnāk nekā vārda lasīšana, bija zināms arī agrāk, taču Strūps parādīja, cik stipri pretrunīgi vārdi palēnina krāsas nosaukšanu.",
      },
      {
        q: "Vai Stroop testu var pildīt, ja slikti atšķiru krāsas?",
        a: "Izmēģināt var, taču, ja kādu no četrām krāsām grūti atšķirt, rezultāts mēra jūsu krāsu redzi, nevis Strūpa efektu. Katram gadījumam uz pogām uzrakstīti krāsu nosaukumi.",
      },
      {
        q: "Vai tas ir medicīnisks vai diagnostisks tests?",
        a: "Nē. Speciālisti standartizētus Strūpa uzdevuma variantus izmanto kā daļu no plašāka novērtējuma. Šī tiešsaistes versija paredzēta ziņkārei un treniņam, un rezultāts par jūsu veselību neko nepasaka.",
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
      title: "Spēlējiet Strūpa testu katru dienu",
      body: "Spēle «Strūpa tests» lietotnē Brainura pakāpeniski kļūst grūtāka līdz ar jums, un vēl gaida 25 īsas spēles atmiņai, uzmanībai un loģikai. Bez reklāmām.",
    },
    updated: U,
  },

  // ───────────────────────── Reakcijas tests ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reakcijas-tests",
    name: "Reakcijas tests",
    blurb: "Pieskarieties, kad lauks kļūst zaļš. Pieci mēģinājumi, vidējais milisekundēs.",
    title: "Reakcijas tests tiešsaistē: reakcijas laiks milisekundēs",
    description:
      "Reakcijas tests tiešsaistē: noklikšķiniet, kad lauks kļūst zaļš, un izmēriet sevi milisekundēs. Kāds ir vidējais reakcijas laiks un no kā tas atkarīgs.",
    h1: "Reakcijas tests tiešsaistē",
    lead:
      "Gaidiet, kamēr lauks kļūs zaļš, un noklikšķiniet pēc iespējas ātrāk (vai pieskarieties ekrānam, vai nospiediet atstarpes taustiņu). Pēc pieciem mēģinājumiem redzēsiet rezultātu – vidējo milisekundēs. Bez maksas un bez reģistrācijas.",
    sections: [
      {
        id: "ka-darbojas",
        h2: "Reakcijas tests: kā tas darbojas",
        blocks: [
          { t: "p", text: "Tas ir **vienkāršās reakcijas** tests: viens signāls, viena atbilde." },
          {
            t: "steps",
            items: [
              { title: "Sāciet", text: "Noklikšķiniet uz lauka: tas kļūst sarkans." },
              { title: "Gaidiet", text: "No 1,5 līdz 4,5 sekundēm: brīdi uzminēt nav iespējams." },
              { title: "Noklikšķiniet uz zaļā", text: "Laiku sāk skaitīt, kad lauks kļūst zaļš, un aptur klikšķis, pieskāriens vai taustiņš." },
              { title: "Piecas reizes", text: "Redzēsiet katru laiku, ātrāko un lēnāko mēģinājumu, kā arī vidējo." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Godīgam rezultātam sekojiet **vidējam**, nevis atsevišķiem klikšķiem: viens veiksmīgs klikšķis neko nenozīmē, pieci mēģinājumi pēc kārtas izlīdzina nejaušību. Labākais vidējais tiek saglabāts šajā pārlūkā.",
          },
        ],
      },
      {
        id: "norma",
        h2: "Cilvēka vidējais reakcijas laiks: kas ir normāli",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "uz gaismu, laboratorijā" },
              { value: "≈ 160 ms", label: "uz skaņu, laboratorijā" },
              { value: "250–350 ms", label: "parasti pārlūka testos" },
            ],
          },
          {
            t: "p",
            text: "Reakcijas laiku mēra jau vairāk nekā 150 gadus. Laboratorijas pētījumu pārskati studentiem norāda apmēram 190 ms uz gaismu un 160 ms uz skaņu, kas izmērīti ar ierīcēm, kuras gandrīz nepievieno aizkavi.",
          },
          {
            t: "p",
            text: "Mērījums tiešsaistē vienmēr rāda vairāk. 60 Hz ekrāns jaunu attēlu uzzīmē tikai ik pēc 16,7 ms, pārlūkam vajag mirkli, lai parādītu zaļo krāsu, bet pele, tastatūra un īpaši skārienekrāns pievieno savu aizkavi. Viena un tā paša cilvēka rezultāti divās ierīcēs var atšķirties par 30–60 ms.",
          },
          {
            t: "table",
            head: ["Vidējais šajā testā", "Ko parasti nozīmē"],
            rows: [
              ["Mazāk par 200 ms", "Ļoti ātri vai ļoti ātra tehnika (vadu pele, monitors ar augstu atsvaidzes frekvenci)"],
              ["200–250 ms", "Ātra reakcija"],
              ["250–350 ms", "Parastais diapazons pārlūka testos"],
              ["Vairāk par 350 ms", "Lēnāk nekā parasti: bieži telefons, nogurums vai traucēkļi"],
            ],
            note: "Orientieris, nevis norma. Tests neaizstāj ārsta apskati: rezultāts par jūsu veselību neko nepasaka.",
          },
        ],
      },
      {
        id: "gaisma-skana",
        h2: "Gaisma vai skaņa: uz ko reaģējam ātrāk",
        blocks: [
          {
            t: "p",
            text: "Uz skaņu reaģējam ātrāk nekā uz gaismu: laboratorijā apmēram 160 ms pret 190 ms. Tāpēc tests ar skaņas signālu vienmēr dod labākus skaitļus nekā vizuālais, un dažādu testu rezultātus tieši salīdzināt nevar.",
          },
          {
            t: "p",
            text: "Šeit signāls ir vizuāls: lauks maina krāsu. Tātad nozīme ir arī ekrānam, attālumam, no kura skatāties, un apgaismojumam istabā. Spoža saule uz telefona ekrāna vai logs aiz monitora var pievienot desmitiem milisekunžu, jo acs krāsas maiņu pamana vēlāk. Ja vēlaties salīdzināt rezultātus nedēļu garumā, sēdiet vienmēr tajā pašā vietā, līdzīgā gaismā un ar to pašu ierīci.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Meklējot «reakcijas tests», bieži atrodas arī alkohola pārbaude elektroskrejriteņu lietotnēs. Tā ir cita lieta: šeit mēra tikai vienkāršo reakciju uz gaidītu signālu.",
          },
        ],
      },
      {
        id: "faktori",
        h2: "No kā atkarīgs atbildes laiks",
        blocks: [
          {
            t: "table",
            head: ["Faktors", "Ietekme"],
            rows: [
              ["**Miegs**", "Miega trūkums droši palēnina atbildi, padara to nevienmērīgu un izraisa uzmanības pārrāvumus."],
              ["**Vecums**", "Tūkstošiem pieaugušo analīze Lielbritānijā parādīja, ka vienkāršā reakcija ar gadiem pakāpeniski palēninās, bet atšķirības starp cilvēkiem pieaug."],
              ["**Uzmanība**", "Klīstošas domas, vibrējošs telefons vai gara sērija maksā milisekundes."],
              ["**Iesildīšanās**", "Pirmie sērijas mēģinājumi parasti ir lēnākie."],
              ["**Ierīce**", "Ekrāna atsvaidzes frekvence, ievades aizkave un pārlūka noslodze."],
            ],
          },
        ],
      },
      {
        id: "vienkarsa-izveles",
        h2: "Vienkāršā un izvēles reakcija",
        blocks: [
          {
            t: "table",
            head: ["Uzdevums", "Kas jādara smadzenēm", "Piemērs"],
            rows: [
              ["**Vienkāršā**", "Pamanīt signālu un sniegt vienu atbildi", "Šis tests"],
              ["**Izvēles**", "Izvēlēties vienu no vairākām atbildēm: lēmuma laiks aug līdz ar iespēju skaitu (Hika likums, 1952)", "Katrai krāsai cits taustiņš"],
              ["**Ar interferenci**", "Turklāt apspiest automātisku, nepareizu atbildi", "[Stroop tests](/kognitivie-testi/stroop-tests)"],
            ],
          },
        ],
      },
      {
        id: "vaditaja-reakcija",
        h2: "Vadītāja reakcija un godīgs rezultāts",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Sagatavojieties", text: "Pirksts uz peles pogas, skārienpaliktņa vai atstarpes taustiņa." },
              { title: "Atslogojiet datoru", text: "Aizveriet smagās cilnes un izslēdziet klēpjdatora enerģijas taupīšanas režīmu." },
              { title: "Iesildieties", text: "Pirmo sēriju uzskatiet par izmēģinājumu un skaitiet tikai nākamās divas vai trīs." },
              { title: "Salīdziniet godīgi", text: "Tikai ar saviem iepriekšējiem rezultātiem tajā pašā ierīcē." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Vadītāja reakcija?",
            text: "Aprēķinot bremzēšanas ceļu, bieži pieņem apmēram vienu sekundi. Tas nav pretrunā ar 250 ms šajā testā: pie stūres negaidītas briesmas vispirms jāpamana, jāatpazīst, jāizlemj bremzēt un jāpārliek kāja uz pedāļa. Šeit gaidāt vienu zināmu signālu ar sagatavotu pirkstu.",
          },
        ],
      },
      {
        id: "trenins",
        h2: "Vai reakciju var uztrenēt?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Kas spēlē trenē refleksus, visu dara ātrāk.",
                fact: "Paātrināties izdodas tajā uzdevumā, ko trenējat. Pierādījumu, ka tas pāriet uz pavisam citām ikdienas prasmēm, ir daudz mazāk.",
              },
            ],
          },
          {
            t: "p",
            text: "Labs reakcijas tests parāda, kāda ir jūsu forma šodien, nevis to, cik jūs esat vērts. Drošs ātras atbildes pamats ir miegs, regulāras kustības un mazāk traucēkļu. Ja šādi izaicinājumi patīk, Brainura piedāvā spēli «Reflekss» un vēl 25 īsas spēles atmiņai, uzmanībai, ātrumam un loģikai; grūtība pielāgojas jums.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kāds reakcijas laiks ir labs?",
        a: "Pārlūka testā, kā šis, vidējais līdz 250 ms tiek uzskatīts par ātru, bet daudzu cilvēku rezultāti ir starp 250 un 350 ms. Ierīce pievieno savu aizkavi, tāpēc skaitlis visnoderīgākais ir, salīdzinot savus rezultātus uz tā paša ekrāna un ar to pašu peli.",
      },
      {
        q: "Kāds ir cilvēka vidējais reakcijas laiks?",
        a: "Laboratorijas pētījumos ar speciālām ierīcēm jaunu pieaugušo vienkāršā vizuālā reakcija ir apmēram 190–250 ms; uz skaņu parasti nedaudz ātrāka nekā uz gaismu. Pārlūka testos vērtība ir lielāka ekrāna un ievades aizkaves dēļ.",
      },
      {
        q: "Kāpēc telefonā mana reakcija ir lēnāka?",
        a: "Skārienekrāns un viedtālruņa ekrāns pievieno aizkavi starp krāsas maiņu un pieskāriena reģistrēšanu. Mazākās vērtības izmērīsiet datorā ar vadu peli un monitoru ar augstu atsvaidzes frekvenci.",
      },
      {
        q: "Vai ar gadiem reakcija palēninās?",
        a: "Vidēji jā. Lieli pētījumi rāda, ka vienkāršā reakcija pieaugušā vecumā pakāpeniski palēninās, izteiktāk vecumdienās, bet atšķirības starp cilvēkiem ir lielas.",
      },
      {
        q: "Kāda ir vadītāja reakcija?",
        a: "Aprēķinot bremzēšanas ceļu, parasti pieņem apmēram vienu sekundi, jo pie stūres briesmas jāpamana, jāatpazīst un jāpārliek kāja uz pedāļa. Šis tests mēra tikai vienkāršo reakciju uz gaidītu signālu, nevis braukšanas prasmes.",
      },
      {
        q: "Ko darīt, ja noklikšķinu par agru?",
        a: "Mēģinājums netiek ieskaitīts, un raunds atkārtojas. Gaidīšana līdz zaļajai krāsai ir nejauša (no 1,5 līdz 4,5 sekundēm), tāpēc minēt neatmaksājas.",
      },
      {
        q: "Kāpēc vieglatlētikā reakcija zem 0,1 sekundes ir nepareizs starts?",
        a: "Pēc vieglatlētikas noteikumiem atbilde uz šāvienu, kas ātrāka par 0,100 s, tiek uzskatīta par nepareizu startu: pieņem, ka īsta atbilde uz skaņu nevar būt tik ātra, tātad sportists startējis pirms šāviena.",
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
      title: "Trenējiet refleksus katru dienu",
      body: "Lietotnē Brainura gaida spēle «Reflekss» un vēl 25 īsas spēles atmiņai, uzmanībai un loģikai. Piecas minūtes dienā, bez reklāmām.",
    },
    updated: U,
  },

  // ───────────────────────── Šultes tabula ─────────────────────────
  {
    key: "schulte-table",
    slug: "sultes-tabula",
    name: "Šultes tabula",
    blurb: "Atrodiet skaitļus no 1 līdz 25 pēc kārtas. Klasisks uzmanības un vizuālās meklēšanas vingrinājums.",
    title: "Šultes tabula tiešsaistē: bezmaksas uzmanības vingrinājums",
    description:
      "Šultes tabula tiešsaistē: atrodiet skaitļus pēc kārtas tabulās no 3×3 līdz 7×7 un izmēriet savu laiku. Nedēļas plāns un perifērās redzes vingrinājumi.",
    h1: "Šultes tabula tiešsaistē",
    lead:
      "Atrodiet skaitļus no 1 līdz 25 pēc kārtas, pēc iespējas ātrāk: izvēlieties tabulu, spiediet «Sākt» un pieskarieties skaitļiem vienam pēc otra. Kļūdas tiek skaitītas, bet pulksteni neaptur. Šultes tabula ir uzmanības treniņa klasika.",
    sections: [
      {
        id: "kas-ir",
        h2: "Kas ir Šultes tabula",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klasiskā tabula, skaitļi no 1 līdz 25" },
              { value: "3×3 – 7×7", label: "izmēri šajā lapā" },
              { value: "≈ 5 min", label: "dienā pilnīgi pietiek" },
            ],
          },
          {
            t: "p",
            text: "Kvadrāts ar nejauši izkārtotiem skaitļiem: uzdevums ir atrast tos augošā secībā. Tabula nosaukta vācu psihiatra Valtera Šultes vārdā un sākotnēji tika izmantota uzmanības novērošanai: cik ātri cilvēks iesaistās uzdevumā, vai notur tempu un kad iestājas nogurums.",
          },
          {
            t: "p",
            text: "Mūsdienās to izmanto galvenokārt treniņiem: ātrlasīšanas kursos tā it kā māca acīm ar vienu skatienu aptvert vairāk, un daudzi to izvēlas kā īsu uzmanības iesildīšanos pirms darba vai mācībām.",
          },
        ],
      },
      {
        id: "soli-pa-solim",
        h2: "Soli pa solim",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Izvēlieties tabulu", text: "Sākumam pietiek ar 3×3 vai 4×4; klasika ir 5×5." },
              { title: "Spiediet «Sākt»", text: "Parādās skaitļi, un laiks iet." },
              { title: "Pieskarieties pēc kārtas", text: "Vispirms 1, tad 2, 3 un tā tālāk līdz pēdējam. Atrastie skaitļi nobāl." },
              { title: "Apskatiet rezultātu", text: "Pie pēdējā skaitļa pulkstenis apstājas, un redzat laiku un kļūdas." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Skatiens centrā",
            text: "Tabulās ar pāra malas garumu (4×4, 6×6) centru iezīmē neliels sarkans punkts, nepāra tabulās centrs ir vidējā rūtiņa. Turiet skatienu tur un nākamo skaitli meklējiet ar perifēro redzi, nevis pārskatot rūtiņas vienu pēc otras.",
          },
        ],
      },
      {
        id: "nedelas-plans",
        h2: "Kā trenēties: vienkāršs nedēļas plāns",
        blocks: [
          {
            t: "table",
            head: ["Diena", "Ko darāt", "Kāpēc"],
            rows: [
              ["1–2", "Divas vai trīs 4×4 tabulas bez steigas", "Atrast ritmu: centrs, skatiens, secība"],
              ["3–4", "Trīs 5×5 tabulas", "Klasiskais izmērs, pirmais rekords"],
              ["5", "Viena 5×5 un viena 6×6", "Pārbaudīt, vai progress nav nejaušs"],
              ["6–7", "Trīs līdz piecas 5×5 tabulas jebkurā dienas laikā", "Salīdzināt rītu un vakaru"],
            ],
            note: "Piemērs, nevis noteikums: regularitāte ir svarīgāka par tabulu skaitu.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Biežas kļūdas",
            text: "Dzīties pēc laika uz precizitātes rēķina, fiksēt katru skaitli, nevis izmantot perifēro redzi, un turpināt, lai gan nogurums jau bojā rezultātu.",
          },
        ],
      },
      {
        id: "perifera-redze",
        h2: "Perifērā redze: vingrinājumi ātrākam laikam",
        blocks: [
          {
            t: "ul",
            items: [
              "**Atslābiniet skatienu.** Lēkāšana no rūtiņas uz rūtiņu ir lēna; mīksts skatiens uz centru palīdz notvert skaitļus malās.",
              "**Vispirms aplūkojiet visu tabulu.** Pirms meklēt 1, pārlaidiet acis visām rūtiņām: daļu pozīciju iegaumēsiet pašas no sevis.",
              "**Turiet vienmērīgu tempu.** Steiga noved pie kļūdām un jau atrastu skaitļu meklēšanas. Vispirms precizitāte, ātrums nāks pats.",
              "**Kad kļūst viegli, pārejiet uz lielāku tabulu.** Ja 5×5 iet raiti, izmēģiniet 6×6 un 7×7.",
              "**Beidziet, kamēr vēl uzlabojas.** Pietiek ar trim līdz piecām tabulām; kad laiks atkal sāk augt, tā ir zīme beigt.",
            ],
          },
          {
            t: "p",
            text: "Ja trenējaties [ātrlasīšanas](/raksti/atrlasisana) dēļ, izlasiet arī, ko par to saka zinātne: perifērajai redzei ir robežas, ko treniņš nepabīda.",
          },
        ],
      },
      {
        id: "sarkana-melna",
        h2: "Gorbova sarkani melnā tabula un citi varianti",
        blocks: [
          {
            t: "table",
            head: ["Variants", "Kā darbojas", "Ko pievieno"],
            rows: [
              ["**Burti**", "Alfabēts skaitļu vietā", "Jauna meklēšanas secība"],
              ["**Atpakaļgaitā**", "No 25 līdz 1", "Lauž ieradumu skaitīt uz priekšu"],
              ["**Sarkani melnā tabula** (Gorbova-Šultes)", "Divu krāsu skaitļi: melnie augošā, sarkanie dilstošā secībā, pamīšus", "Uzmanības pārslēgšana starp diviem uzdevumiem"],
            ],
          },
          {
            t: "p",
            text: "Gorbova sarkani melnā tabula tiek uzskatīta par daudz grūtāku nekā parastā: galvā turat divas skaitīšanas vienlaikus, un tas jau pats par sevi ir elastīgas uzmanības vingrinājums. Šiem variantiem ir jēga tikai tad, kad klasiskais variants kļuvis viegls.",
          },
        ],
      },
      {
        id: "labums",
        h2: "Ko Šultes tabulas dod un ko nedod",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Dod",
              items: ["Arvien ātrāku skaitļu meklēšanu tabulā", "Īsu un godīgu uzmanības iesildīšanos", "Veidu redzēt, kā miegs un nogurums ietekmē koncentrēšanos"],
            },
            bad: {
              title: "Nedod (pēc pašreizējiem datiem)",
              items: ["Ievērojami ātrāku lasīšanu ar tādu pašu izpratni", "Labāku uzmanību ikdienas dzīvē, ārpus tabulas"],
            },
          },
          {
            t: "p",
            text: "Lasīšanas pētījumu pārskats rāda, ka šie acu vingrinājumi neiemācīs lasīt ievērojami ātrāk, nezaudējot izpratni. Savukārt smadzeņu treniņa pētījumu pārskats konstatēja, ka progress galvenokārt paliek trenētajā uzdevumā. Tāpēc tabulu uzskatiet par uzmanības treniņu, nevis īsāko ceļu uz ātrlasīšanu.",
          },
          {
            t: "cta",
            href: "/kognitivie-testi/stroop-tests",
            title: "Vēl viens uzmanības vingrinājums",
            text: "Stroop tests: izvēlieties tintes krāsu, nevis vārdu, un pamaniet, kā traucē automātiskā lasīšana.",
            button: "Uz testu",
          },
          {
            t: "p",
            text: "Tīru ātrumu izmērīsiet ar [reakcijas testu](/kognitivie-testi/reakcijas-tests).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kas ir Šultes tabula?",
        a: "Kvadrātveida tabula (klasiskā – 5×5) ar skaitļiem no 1 līdz 25 nejaušā secībā. Uzdevums ir pēc iespējas ātrāk tos atrast un parādīt augošā secībā. To izmanto uzmanības, vizuālās meklēšanas un perifērās redzes attīstīšanai.",
      },
      {
        q: "Ko attīsta tabula?",
        a: "Galvenokārt vizuālo meklēšanu un noturīgu uzmanību: mācāties ātri atrast vajadzīgo skaitli starp līdzīgiem. Bieži saka, ka tabula paplašina redzes lauku, taču pārliecinošu pierādījumu tam nav. Godīgāk runāt par tieši šī uzdevuma trenēšanu.",
      },
      {
        q: "Kāds laiks ir labs 5×5 tabulai?",
        a: "Tiešsaistes versijām kopīgas normas nav: laiks atkarīgs no ierīces, tabulas izmēra un pieskāriena veida. Pirmajos treniņos rezultāts parasti ātri uzlabojas, tāpēc sekojiet savam rekordam, nevis svešam.",
      },
      {
        q: "Cik daudz trenēties dienā?",
        a: "Pietiek ar dažām tabulām, apmēram 5 minūtēm dienā. Īsi regulāri treniņi darbojas labāk nekā viens garš, un, kad iestājas nogurums, laiks pārstāj uzlaboties.",
      },
      {
        q: "Vai tabula palīdz ātrlasīšanai?",
        a: "Ātrlasīšanas kursos to izmanto, lai acis ar vienu skatienu aptvertu vairāk. Lasīšanas pētnieki ir skeptiski: pati tabula nepaātrina lasīšanu ar tādu pašu izpratni. Tas ir uzmanības treniņš, nevis īsākais ceļš uz ātrlasīšanu.",
      },
      {
        q: "Kustināt acis vai turēt skatienu centrā?",
        a: "Klasiskais padoms ir turēt skatienu tuvu centram un skaitļus meklēt ar perifēro redzi. Sāciet ar brīvu meklēšanu, bet, kad ātrums aug, mēģiniet fiksēt skatienu centrā.",
      },
      {
        q: "Kas ir sarkani melnā tabula?",
        a: "Grūtāks variants (Gorbova-Šultes tabula) ar divu krāsu skaitļiem. Pamīšus rādāt melnos skaitļus augošā secībā un sarkanos dilstošā, tāpēc pastāvīgi pārslēdzaties starp diviem uzdevumiem.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Šultes tabulas katru dienu kabatā",
      body: "Spēle «Šultes tabulas» lietotnē Brainura aug līdz ar jums līmeni pa līmenim, un kopā ar to – vēl 25 īsas spēles atmiņai, uzmanībai un loģikai. Bez reklāmām.",
    },
    updated: U,
  },
];
