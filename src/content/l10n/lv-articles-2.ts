// Latviešu raksti, otrā daļa (04.12.2026): darba atmiņa, Daninga-Krīgera efekts, pomodoro tehnika.
// Kodoli — docs/growth/seo/pages/learn/<key>.lv.md. Fakti un avoti kā EN. Uzruna «jūs», bez divdabjiem par lietotāju.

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


export const LV_ARTICLES_2: Article[] = [
  // ───────────────────────── Darba atmiņa ─────────────────────────
  {
    key: "working-memory",
    slug: "darba-atmina",
    name: "Darba atmiņa",
    blurb: "Kas ir darba atmiņa, kā to skaidro Badlija modelis un cik tajā ietilpst.",
    title: "Darba atmiņa: kas tā ir, kā darbojas, vai to var trenēt",
    description:
      "Darba atmiņa ir domāšanas piezīmju bloks: dažas lietas noturat dažas sekundes un ar tām strādājat. Badlija modelis, apjoms un atšķirība no īstermiņa atmiņas.",
    h1: "Darba atmiņa: kas tā ir un kā tā darbojas",
    cluster: "darba atmiņa · īstermiņa atmiņa · Badlija modelis",
    lead:
      "Darba atmiņa ir mazs galds galvā, uz kura dažas sekundes noturat informāciju, kamēr ar to kaut ko darāt: rēķināt galvā, sekojat navigācijas norādēm, nepazaudējat sarunas pavedienu. Uz tā ietilpst maz, taču caur to iet gandrīz viss, par ko domājat.",
    takeaways: [
      "**Šī sistēma** dažas sekundes notur nelielu informācijas daudzumu un ļauj ar to strādāt. Īstermiņa atmiņa tikai glabā; darba atmiņa glabā un apstrādā.",
      "Pazīstamākais skaidrojums ir **Badlija un Hiča modelis**: «centrālais izpildītājs» vada uzmanību, divas atsevišķas krātuves glabā skaņas un vārdus, kā arī attēlus un vietas, bet epizodiskais buferis to visu savieno.",
      "Apjoms ir mazs: klasiskais skaitlis ir **7 ± 2** elementi, jaunāki pētījumi runā par **apmēram 4** jēgpilnām vienībām.",
      "Šādu uzdevumu treniņš uzlabo tieši šos uzdevumus. Pierādījumu, ka tas paaugstina intelektu vai mācību rezultātus, gandrīz nav.",
      "Gribat izmēģināt savējo? Režīms «cipari atpakaļgaitā» [atmiņas testā](/kognitivie-testi/atminas-tests) ir klasisks tam paredzēts uzdevums.",
    ],
    sections: [
      {
        id: "kas-ta-ir",
        h2: "Kas ir darba atmiņa? Vienkārši",
        blocks: [
          {
            t: "p",
            text: "Tā ir atmiņas daļa, ar kuru domājat. Izlasāt šo teikumu līdz galam un joprojām zināt, kā tas sākās: tā ir strādājošā atmiņa. Izdzirdat tālruņa numuru un noturat to galvā, kamēr to sastādāt: arī tā ir viņa.",
          },
          {
            t: "p",
            text: "Jēdzienu mūsdienu nozīmē 1974. gadā ieviesa britu psihologi **Alans Badlijs un Greiems Hičs** (Alan Baddeley, Graham Hitch). Viņu doma: smadzenes ne tikai īslaicīgi glabā lietas, bet arī notur informāciju «ieslēgtu», lai mēs varētu izdarīt secinājumus, saprast un mācīties. Tāpēc to bieži salīdzina ar **piezīmju bloku** vai **darba virsmu**.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Nav par datoru",
            text: "Meklējot šo terminu, bieži uzlec datora RAM jeb operatīvā atmiņa. Salīdzinājums der tikai kā tēls: cilvēka atmiņa nav noteikta gigabaitu skaita vieta, un to nevar «piepirkt».",
          },
          { t: "h3", text: "Piemēri no ikdienas" },
          {
            t: "ul",
            items: [
              "**Rēķināšana galvā:** lai 17 reizinātu ar četri, noturat 40 un pieskaitāt 28.",
              "**Recepte:** noturēt «divas olas, saputot, pēc tam milti», kamēr rokas ir aizņemtas.",
              "**Ceļš:** «otrajā pa kreisi, pie aptiekas pa labi» – un neaizmirst līdz aptiekai.",
              "**Saruna:** noturēt sarunbiedra jautājumu, kamēr viņš pabeidz teikumu.",
              "**Lasīšana:** sekot garam, sarežģītam teikumam un sasaistīt beigas ar sākumu.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Visiem piemēriem ir kopīgs tas, ka informācija vajadzīga **sekundes vai minūtes**, pēc tam to var palaist vaļā. Kas būs vajadzīgs pēc nedēļas, tam jānonāk ilgtermiņa atmiņā.",
          },
        ],
      },
      {
        id: "badlija-modelis",
        h2: "Kā tā uzbūvēta: Badlija modelis",
        blocks: [
          {
            t: "p",
            text: "1974. gada modelis sistēmu dala vadības daļā un divās krātuvēs. 2000. gadā Badlijs pievienoja ceturto komponentu – epizodisko buferi. Līdz šim tas ir pazīstamākais modelis psiholoģijas mācību grāmatās, un no tā izriet ierastais skaidrojums, kāpēc apjoms ir tik ierobežots.",
          },
          {
            t: "table",
            caption: "Četri Badlija modeļa komponenti",
            head: ["Komponents", "Ko dara", "Piemērs"],
            rows: [
              ["Centrālais izpildītājs", "Vada uzmanību, pārslēdz uzdevumus, izlemj, kas nonāk krātuvēs. Pats gandrīz neko neglabā.", "Izlemt neklausīties radio, kamēr rēķināt atlikumu"],
              ["Fonoloģiskā cilpa", "Dažas sekundes glabā skaņas un vārdus un atjauno tos, atkārtojot domās (iekšējā balss).", "Čukstēt sev tālruņa numuru"],
              ["Vizuāli telpiskais bloknots", "Glabā attēlus, formas un vietas: vizuālo un telpisko atmiņu.", "Iztēloties, kur stāv automašīna, vai pagriezt figūru galvā"],
              ["Epizodiskais buferis (kopš 2000)", "Savieno skaņu, attēlu un nozīmi vienā epizodē un ir tilts uz ilgtermiņa atmiņu.", "Atcerēties īsu ainu: kas, kur un ko teica"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Badlija modeļa shēma: augšā centrālais izpildītājs, zem tā fonoloģiskā cilpa, epizodiskais buferis un vizuāli telpiskais bloknots, apakšā ilgtermiņa atmiņa",
            caption: "Badlija daudzkomponentu modelis (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с латышскими подписями: «Centrālais izpildītājs» сверху; «Fonoloģiskā cilpa», «Epizodiskais buferis», «Vizuāli telpiskais bloknots» в ряд; полоса «Ilgtermiņa atmiņa» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Kāpēc šāds dalījums? Jo daļas viena otrai traucē dažādi. Kas skaļi atkārto vienu vārdu, vārdu sarakstu iegaumē daudz sliktāk, bet rakstu – gandrīz tikpat labi. Sekot ar acīm kustīgam punktam, gluži otrādi, vairāk traucē telpiskajai nekā vārdiskajai atmiņai. Secinājums: **vārdiskajam** un **vizuāli telpiskajam** materiālam ir katram sava krātuve un kopīgs «vadītājs» virs tām.",
          },
        ],
      },
      {
        id: "istermina-atmina",
        h2: "Īstermiņa atmiņa un darba atmiņa: atšķirība",
        blocks: [
          {
            t: "p",
            text: "Šos atmiņas veidus bieži jauc. Tie pārklājas, bet nav viens un tas pats. Īstermiņa atmiņa ir **noturēšanai**, darba atmiņa – **noturēšanai un apstrādei**, ilgtermiņa – **glabāšanai**.",
          },
          {
            t: "table",
            head: ["", "Īstermiņa", "Darba", "Ilgtermiņa"],
            rows: [
              ["Ko dara", "Īsi notur", "Notur un apstrādā", "Glabā vēlākam laikam"],
              ["Cik ilgi", "Sekundes", "Sekundes, kamēr informāciju noturat", "No minūtēm līdz visai dzīvei"],
              ["Cik ietilpst", "Maz elementu", "Maz elementu (ap 4 vienībām)", "Praktiska robeža nav atrasta"],
              ["Tipisks uzdevums", "Atkārtot 7 ciparus, kā tie tika pateikti", "Atkārtot 7 ciparus atpakaļgaitā", "Atcerēties, ko vakar ēdāt brokastīs"],
            ],
            note: "Daudzi pētnieki īstermiņa atmiņu uzskata nevis par atsevišķu sistēmu, bet par darba atmiņas «glabāšanas daļu».",
          },
          {
            t: "cta",
            href: "/kognitivie-testi/atminas-tests",
            title: "Pēc kārtas vai atpakaļgaitā: izmēģiniet abus režīmus",
            text: "Atmiņas testā ir cipari, cipari atpakaļgaitā (tieši tas «piezīmju bloks») un tabula (telpa). Divas minūtes, bez reģistrācijas.",
            button: "Uz atmiņas testu",
          },
        ],
      },
      {
        id: "apjoms",
        h2: "Atmiņas apjoms: cik ietilpst uz galda",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elementi – Džordža Millera klasiskais novērtējums (1956)" },
              { value: "≈ 4", label: "vienības – Nelsona Kovana novērtējums (2001)" },
            ],
          },
          {
            t: "p",
            text: "1956. gadā Džordžs Millers (George Miller) pamanīja, ka cilvēki notur apmēram **septiņus** elementus, plus mīnus divus: ciparus, burtus vai vārdus. «Maģiskais skaitlis septiņi» kļuva par vienu no visbiežāk citētajām psiholoģijas idejām.",
          },
          {
            t: "p",
            text: "Vēlāk atklājās, ka septiņi ir dāsni. Kad elementus nevar atkārtot domās vai apvienot lielākos veselumos, robeža ir tuvāk **trim–piecām vienībām**; Nelsons Kovans (Nelson Cowan) to apkopoja: apmēram četras. Vienība ir jebkas pazīstams: L-T-V-L-M-T ir seši burti, bet tikai divas vienības, kad tos lasāt kā LTV un LMT.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Kāpēc grupēšana palīdz",
            text: "Tālruņu un karšu numurus ne velti drukā grupās. Sadalīt garu virkni pazīstamos gabalos ir vienkāršākais veids, kā uz tā paša mazā galda ietilpināt vairāk.",
          },
          {
            t: "p",
            text: "Cik ilgi informācija saglabājas? Bez atkārtošanas – **dažas sekundes**: tiklīdz uzmanība novirzās, saturs izgaist vai to izspiež jauns. Kamēr atkārtojat, tas turas.",
          },
        ],
      },
      {
        id: "trenesana",
        h2: "Vai darba atmiņu var trenēt? Un kā?",
        blocks: [
          {
            t: "p",
            text: "Šeit populārie raksti un pētījumi šķiras. Kas trenē šādus uzdevumus, droši uzlabo rezultātu **tieši tajos**. Vai ieguvums pārnesas uz kaut ko citu, ir atklāts jautājums.",
          },
          {
            t: "compare",
            good: {
              title: "Ko dati apstiprina",
              items: [
                "Treniņš uzlabo rezultātu trenētajā un ļoti līdzīgos uzdevumos (tuvā pārnese).",
                "Metodes palīdz uzreiz: grupēt, atkārtot domās, pierakstīt.",
                "Palīdz atslogošana: mazāk uzdevumu cīnās par uzmanību, vairāk vietas svarīgajam.",
              ],
            },
            bad: {
              title: "Ko neapstiprina",
              items: [
                "Ka šāds treniņš paaugstina intelektu.",
                "Ka tas droši uzlabo lasīšanu, matemātiku vai atzīmes (tālā pārnese).",
                "Ka efekts ilgi saglabājas pēc treniņa beigām.",
              ],
            },
          },
          {
            t: "p",
            text: "Divas Monikas Melbijas-Lervogas (Monica Melby-Lervåg) un kolēģu metaanalīzes apkopoja desmitiem treniņa pētījumu. Tās atrada īslaicīgu progresu līdzīgos uzdevumos, taču nekādu pārliecinošu labumu intelektam un citām «tālās pārneses» prasmēm. Tas saskan ar plašāku diskusiju par to, [kā uzlabot atmiņu un vai palīdz prāta spēles](/raksti/ka-uzlabot-atminu).",
          },
          { t: "h3", text: "Kā dzīvot ar mazu «galdu»" },
          {
            t: "steps",
            items: [
              { title: "Pierakstiet", text: "Saraksti, piezīmes un skices izceļ informāciju no galvas un atbrīvo vietu domāšanai." },
              { title: "Grupējiet", text: "Apvienojiet skaitļus, soļus un idejas dažās jēgpilnās vienībās, nevis daudzās sīkās." },
              { title: "Viena lieta vienlaikus", text: "Pēc katras pārslēgšanās centrālajam izpildītājam uzdevums jā«ielādē» no jauna. Palīdz koncentrēta darba bloki, piemēram, [pomodoro tehnika](/raksti/pomodoro-tehnika)." },
              { title: "Atkārtojiet domās", text: "Atkārtošana galvā uztur fonoloģisko cilpu «svaigu» tās dažas vajadzīgās sekundes." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Gadiem ejot, tā pamazām mainās, bet nogurums un stress to īslaicīgi vājina. Ja atmiņas grūtības traucē ikdienai, konsultējieties ar ārstu: spēles un testi to neaizstāj.",
          },
        ],
      },
      {
        id: "vingrinajumi",
        h2: "Vingrinājumi: izmēģiniet sava «galda» robežas",
        blocks: [
          {
            t: "p",
            text: "Vingrinājumi smadzenes nepārbūvē, bet ļauj sajust, cik mazs ir šis galds, un trenē koncentrēšanos. Katrs ilgst dažas minūtes.",
          },
          {
            t: "ul",
            items: [
              "**Cipari atpakaļgaitā:** apskatīt ciparu virkni un pierakstīt to apgrieztā secībā. [Atmiņas testā](/kognitivie-testi/atminas-tests) izvēlieties režīmu «atpakaļgaitā».",
              "**Vietas tabulā:** iegaumēt, kuras rūtiņas iedegās un kādā secībā. To dara tā paša testa tabulas režīms, un uz tās pašas idejas balstās spēle «Atmiņas matrica» lietotnē Brainura.",
              "**Neredzams objekts:** spēlē «Neredzamā muša» kustībām sekojat iztēlē, lai gan tās neredzat.",
              "**Noturēt noteikumu pret traucēkļiem:** [Stroop testā](/kognitivie-testi/stroop-tests) jānosauc krāsa, kamēr vārds uzmācas, lai to izlasa.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kas ir darba atmiņa, vienkāršiem vārdiem?",
        a: "Piezīmju bloks galvā: dažas lietas, ko tieši tagad noturat, lai izmantotu, piemēram, skaitlis, ko saskaitāt, vai ceļš, pa kuru ejat.",
      },
      {
        q: "Vai tā ir tas pats, kas īstermiņa atmiņa?",
        a: "Ne gluži. Īstermiņa atmiņa informāciju īsi notur, darba atmiņa to notur un ļauj ar to strādāt. Daudzi pētnieki pirmo uzskata par otrās daļu.",
      },
      {
        q: "Kāds ir normāls atmiņas apjoms?",
        a: "Lielākajai daļai pieaugušo ietilpst apmēram četras jēgpilnas vienības, ja nevar atkārtot domās vai grupēt. Vecais «septiņi plus mīnus divi» ir par daudz. Atpakaļgaitā lielākā daļa pieaugušo atkārto 4–6 ciparus.",
      },
      {
        q: "Ko tā pasaka par intelektu?",
        a: "Tie ir saistīti: cilvēki ar lielāku darba atmiņu vidēji iegūst arī augstākus intelekta testu rezultātus. Taču pēc metaanalīzēm šādu uzdevumu treniņš intelektu nepaaugstina.",
      },
      {
        q: "Vai to var trenēt?",
        a: "Konkrētos uzdevumos – jā: trenējoties rezultāts aug. Ka tas paaugstinātu intelektu vai mācību rezultātus, metaanalīzes gandrīz neatrod. Ikdienā vairāk palīdz pierakstīt, grupēt un darīt vienu lietu vienlaikus.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/kognitivie-testi/atminas-tests", title: "Atmiņas tests", body: "Cipari, cipari atpakaļgaitā un tabula: uzziniet savu atmiņas apjomu." },
      { href: "/raksti/ka-uzlabot-atminu", title: "Kā uzlabot atmiņu", body: "Ko patiesībā rāda smadzeņu treniņa pētījumi." },
      { href: "/raksti/pomodoro-tehnika", title: "Pomodoro tehnika", body: "Taimeris un koncentrēta darba bloki: mazāk pārslēgšanos." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Daninga-Krīgera efekts ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "daninga-krigera-efekts",
    name: "Daninga-Krīgera efekts",
    blurb: "Kāpēc iesācēji bieži ir pārāk pašpārliecināti un kāpēc daži pētnieki efektu uzskata par statistikas triku.",
    title: "Daninga-Krīgera efekts: skaidrojums, grafiks, kritika",
    description:
      "Daninga-Krīgera efekts vienkārši: 1999. gada pētījums, īstais grafiks pret «muļķības virsotni», kritika un mini tests, ko varat izpildīt.",
    h1: "Daninga-Krīgera efekts: kas tas ir un vai tas tiešām pastāv",
    cluster: "Daninga-Krīgera efekts · Dunning Kruger · pašvērtējums",
    lead:
      "Daninga-Krīgera efekts (Vikipēdijā – Danninga—Krīgera efekts, angliski Dunning-Kruger effect) apraksta novērojumu, ka cilvēki ar vājākajiem rezultātiem kādā uzdevumā šos rezultātus bieži pārvērtē, bet labākie tos nedaudz novērtē par zemu. Deivids Danings un Džastins Krīgers (David Dunning, Justin Kruger) to aprakstīja 1999. gada pētījumā; tas ir reizē ļoti slavens un ļoti apstrīdēts.",
    takeaways: [
      "Vienkārši: **jo mazāk par kaut ko zināt, jo sliktāk redzat, cik maz zināt**, jo sniegumu vērtējat ar to pašu prasmi, ar kuru to veicat.",
      "1999. gada pētījumā vājākā ceturtdaļa vidēji bija ap **12. procentili**, bet sevi novērtēja ap **62.**",
      "Slavenā līkne ar «**muļķības virsotni**» un «izmisuma ieleju» **nav no pētījuma**. Īstais grafiks ir vienkāršāks.",
      "Daži pētnieki parādību uzskata par **galvenokārt statistisku artefaktu**, citi atrod īstu, bet mazāku efektu. Par vienu ir vienisprātis: parasti to pārspīlē.",
      "Izmēģiniet [mini testu zemāk](#pasvertejums): vispirms novērtējiet rezultātu, tad salīdziniet.",
    ],
    sections: [
      {
        id: "kas-tas-ir",
        h2: "Kas ir Daninga-Krīgera efekts? Vienkārši",
        blocks: [
          {
            t: "p",
            text: "Vienkārši sakot, tas ir **pašvērtējuma kropļojums**, īpaša sevis pārvērtēšanas forma. Kam trūkst prasmes, tas savu rezultātu bieži novērtē virs vidējā. Autori to izskaidroja ar «dubultu neveiklību»: zināšanas, kas vajadzīgas, lai uzdevumu veiktu labi, ir tās pašas, kas vajadzīgas, lai pamanītu, ka to veicat slikti.",
          },
          {
            t: "p",
            text: "Tas nav par intelektu kopumā un nav par «muļķiem, kas sevi uzskata par gudriem». Ikviens no mums daudzās jomās ir iesācējs. Parādība apraksta, kā jebkurš var kļūdīties par sevi tur, kur pieredzes ir maz. Tālāk – arī par to, ko ar to darīt.",
          },
          {
            t: "quote",
            text: "Nezināšana biežāk rada pašpārliecinātību nekā zināšanas.",
            cite: "Čārlzs Darvins, «Cilvēka izcelšanās» (1871): ar šo teikumu sākas Krīgera un Daninga raksts",
          },
          { t: "h3", text: "Piemēri no dzīves" },
          {
            t: "ul",
            items: [
              "**Jauns autovadītājs** pēc dažām nedēļām jūtas diezgan droši: vēl nav nonācis situācijās, kas parādītu pretējo.",
              "**Tikko šahu apguvis cilvēks** uzvar draugus un gaida uzvaras klubā, kur atklājas, cik daudz vēl nav redzēts.",
              "**Pirmajā mēnesī jaunā darbā** paša atskaite šķiet lieliska; pieredzējusi kolēģe redz robus, ko jaunpienācējs vēl nevarēja redzēt.",
              "**Otra puse:** ekspertam uzdevums šķiet viegls visiem, tāpēc viņš sevi ierindo tikai nedaudz virs vidējā.",
            ],
          },
        ],
      },
      {
        id: "petijums",
        h2: "No kurienes tas nāk: 1999. gada pētījums",
        blocks: [
          {
            t: "p",
            text: "1999. gadā Džastins Krīgers un Deivids Danings no Kornela universitātes publicēja rakstu «Unskilled and Unaware of It» («Neprasmīgi un to neapzinās»). Četros pētījumos studenti risināja **humora, loģikas un angļu valodas gramatikas** testus un tad vērtēja, kā viņiem veicies salīdzinājumā ar citiem.",
          },
          {
            t: "p",
            text: "Pēc Daninga teiktā, ideja radās no 1995. gada ziņas: bankas laupītājs ieziedās seju ar citronu sulu, pārliecināts, ka kameras viņu neredzēs. Stāsts ir spilgts, bet pētījums attiecas uz parastiem studentiem un parastiem testiem.",
          },
          {
            t: "bars",
            title: "Vājākā ceturtdaļa Krīgera un Daninga pētījumā (1999)",
            unit: "procentile",
            items: [
              { label: "Viņu īstais rezultāts", value: 12 },
              { label: "Kur viņi sevi ierindoja", value: 62, highlight: true },
            ],
            note: "Pētījumu vidējais, kā norādīts raksta kopsavilkumā. Labākie savu vietu, gluži otrādi, nedaudz novērtēja par zemu.",
          },
          {
            t: "p",
            text: "Vienā eksperimentā īsa loģikas apmācība vājākajiem dalībniekiem uzlaboja gan rezultātu, gan pašvērtējuma precizitāti. Tas ir autoru galvenais arguments, ka pārvērtēšana rodas no prasmes trūkuma, nevis no vēlmes izskatīties labāk.",
          },
        ],
      },
      {
        id: "grafiks",
        h2: "Daninga-Krīgera efekta grafiks: īstais un «muļķības virsotne»",
        blocks: [
          {
            t: "p",
            text: "Meklējot grafiku «Dunning Kruger», atrodas iespaidīga līkne: pašpārliecinātība uzšaujas līdz «muļķības virsotnei», sabrūk «izmisuma ielejā» un lēni kāpj uz meistarību. Skaista mācīšanās ilustrācija, bet **pētījums atklāja ko citu**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Pētījums parādīja, ka pašpārliecinātība sākumā strauji pieaug, bet pēc tam sabrūk.",
                fact: "Katrs tika izmērīts vienu reizi. Grafikā ir divas līnijas pāri četrām prasmes grupām: īstais rezultāts kāpj strauji, pašvērtējums – lēzeni. Līnijas krustojas; nav ne virsotnes, ne ielejas.",
              },
              {
                myth: "Iesācēji uzskata sevi par labākiem nekā eksperti.",
                fact: "Vājākie sevi ierindoja virs vidējā, bet tomēr zemāk nekā spēcīgākie.",
              },
              {
                myth: "Parādība pierāda, ka pašpārliecināti cilvēki ir nekompetenti.",
                fact: "Tā apraksta tendenci grupās, nevis noteikumu atsevišķiem cilvēkiem. Daudzi pašpārliecināti cilvēki ir kompetenti, un daudzi iesācēji ir pieticīgi.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Divas līnijas pāri četrām kvartilēm: īstā procentile strauji kāpj no apmēram 12 līdz 86, pašvērtējums lēzeni no apmēram 60 līdz 75",
            caption: "Oriģinālā grafika forma: īstais rezultāts un pašvērtējums pēc prasmes ceturtdaļām.",
            brief: "Тот же график, что в EN, с латышскими подписями: ось X — «Vājākā ceturtdaļa», «2.», «3.», «Spēcīgākā ceturtdaļa»; линии «Īstais rezultāts» и «Pašvērtējums». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "pastav",
        h2: "Vai šī parādība tiešām pastāv?",
        blocks: [
          {
            t: "p",
            text: "Tas ir svarīgākais jautājums, un godīga atbilde būtu: **daļēji, un tā ir mazāka, nekā parasti apgalvo**.",
          },
          { t: "h3", text: "Arguments «galvenokārt statistika»" },
          {
            t: "p",
            text: "2016. un 2017. gadā Edvards Nūfers (Edward Nuhfer) ar kolēģiem īstu pašvērtējumu vietā izmantoja **nejaušus skaitļus**. Attēlots kā 1999. gadā, tīrs troksnis deva ļoti līdzīgu ainu: vājā grupa «pārvērtē», spēcīgā «novērtē par zemu». Pietiek ar divām parastām parādībām: regresiju uz vidējo (galējie rezultāti daļēji ir nejauši) un gandrīz visu ieradumu ierindot sevi nedaudz virs vidējā.",
          },
          {
            t: "p",
            text: "2020. gadā Žils Žiņaks un Marcins Zajenkovskis (Gilles Gignac, Marcin Zajenkowski) hipotēzi pārbaudīja ar metodēm, kas šīs lamatas apiet, izmantojot intelekta testu datus. Viņu secinājums: efekts **lielā mērā** ir artefakts, īstā daļa labākajā gadījumā ir maza.",
          },
          { t: "h3", text: "Arguments «kaut kas īsts paliek»" },
          {
            t: "p",
            text: "2021. gadā Reičela Jansena, Anna Rafertija un Toms Grifits (Rachel Jansen, Anna Rafferty, Tom Griffiths) savāca jaunus gramatikas un loģikas testu datus un izveidoja modeli, kas ņem vērā gan troksni, gan ieradumu «esmu virs vidējā». Ar šiem diviem iemesliem nepietika: vājākie **turklāt mazāk ņēma vērā signālus** par to, kā viņiem veicies. Tātad Dunning Kruger nav tikai troksnis, bet nav arī tā milzīgā parādība no populārajiem tekstiem.",
          },
          {
            t: "compare",
            good: {
              title: "Kas apstiprinās",
              items: [
                "Cilvēki kopumā neprecīzi vērtē savus rezultātus.",
                "Vājāko pašvērtējums vidēji ir par augstu.",
                "Atgriezeniskā saite un mācīšanās padara pašvērtējumu precīzāku.",
              ],
            },
            bad: {
              title: "Kas ne",
              items: [
                "Iespaidīgā līkne ar «muļķības virsotni».",
                "Ka vismazāk kompetentie ir vispašpārliecinātākie.",
                "Līmēt etiķetes atsevišķiem cilvēkiem.",
              ],
            },
          },
        ],
      },
      {
        id: "pasvertejums",
        h2: "Novērtējiet savas spējas: mini tests",
        blocks: [
          {
            t: "p",
            text: "Grupas parādību vienam cilvēkam atveidot nav iespējams, bet ideju sajust var: iespaids «gāja labi» ne vienmēr sakrīt ar rezultātu. Novērtējiet vēl pirms pirmā jautājuma.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "darba",
        h2: "Pašvērtējums darbā: kā izvairīties no lamatām",
        blocks: [
          {
            t: "p",
            text: "Kā nesajaukt pašpārliecinātību ar kompetenci? Darba intervijās un darbā šo parādību labprāt meklējam citos, bet noderīgāk – sevī. Kandidātu vai kolēģu pašvērtējumu labāk salīdzināt ar praktisku uzdevumu nekā ar viņu izstaroto pārliecību: pārliecība un kompetence ir saistītas vājāk, nekā varētu šķist.",
          },
          {
            t: "steps",
            items: [
              { title: "Salīdziniet ar kaut ko ārēju", text: "Skaitļi, termiņi, cits viedoklis. Pārliecības sajūta ir informācija, nevis pierādījums." },
              { title: "Lūdziet konkrētu atgriezenisko saiti", text: "«Ko jūs mainītu?» dod vairāk nekā «Nu, bija labi?»." },
              { title: "Vispirms pamati, tad vērtējums", text: "Jau īsa loģikas apmācība 1999. gadā padarīja dalībnieku pašvērtējumu precīzāku." },
              { title: "Atcerieties arī pretējās lamatas", text: "Kompetenti cilvēki bieži sevi novērtē par zemu. Sajūta, ka panākumi nav pelnīti, neskatoties uz labiem rezultātiem, ir viltvārža sindroms: cita parādība." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Tā ir tikai viena no domāšanas aklajām zonām. Citu izmēģināsiet [Stroop testā](/kognitivie-testi/stroop-tests): zināšanas par triku netraucē vārdam jūs palēnināt.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ko vienkārši nozīmē Daninga-Krīgera efekts?",
        a: "Kas par kaut ko vēl zina maz, tas bieži sevi pārvērtē, daļēji tāpēc, ka kļūdas pamanāt tikai ar to pašu prasmi, ar kuru no tām izvairāties.",
      },
      {
        q: "Kāds ir piemērs no ikdienas?",
        a: "Jauns autovadītājs, kas pēc dažām nedēļām jūtas kā braukšanas meistars; šaha iesācējs, kas pārliecināts par uzvaru klubā; jauns kolēģis, kas lepojas ar atskaiti, pilnu robu, kurus vēl neredz. Tā ir tendence grupās, nevis diagnoze un nevis iemesls etiķetēm.",
      },
      {
        q: "Vai Dunning Kruger tiešām pastāv?",
        a: "Daļēji. Simulācijas rāda, ka klasiskā aina lielā mērā rodas no statistiska trokšņa un ieraduma ierindot sevi virs vidējā. Taču daži pētījumi vājāko grupā tomēr atrod mazāku īstu efektu.",
      },
      {
        q: "Vai «muļķības virsotne» pastāv?",
        a: "Nē. Tā ir populāra ilustrācija, nevis 1999. gada pētījuma rezultāts: katrs tika izmērīts vienu reizi, un grafikā nav ne virsotnes, ne ielejas.",
      },
      {
        q: "Vai Daninga-Krīgera sindroms ir slimība?",
        a: "Nē. Vārdu «sindroms» lieto populāros tekstos, bet tā nav ne diagnoze, ne traucējums: tā ir pašvērtējuma tendence, novērota grupās.",
      },
      {
        q: "Ko ar to darīt?",
        a: "Salīdzināt sajūtu «gāja labi» ar objektīvu rezultātu, lūgt konkrētu atgriezenisko saiti un vispirms apgūt pamatus, bet tikai tad vērtēt savu darbu.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/kognitivie-testi/stroop-tests", title: "Stroop tests", body: "Kā automātiska lasīšana uzvar nodomu." },
      { href: "/raksti/ka-uzlabot-atminu", title: "Kā uzlabot atmiņu", body: "Vēl viens populārs apgalvojums, salīdzināts ar datiem." },
      { href: "/raksti/darba-atmina", title: "Darba atmiņa", body: "Mazais piezīmju bloks, caur kuru iet katra doma." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Pomodoro tehnika ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-tehnika",
    name: "Pomodoro tehnika",
    blurb: "Bezmaksas pomodoro taimeris tiešsaistē un kā darbojas tehnika: soļi, mācīšanās, pārtraukumu pētījumi.",
    title: "Pomodoro tehnika: pomodoro taimeris tiešsaistē",
    description:
      "Bezmaksas pomodoro taimeris bez reģistrācijas: 25 minūtes darba, 5 minūtes pārtraukuma, pēc 4 apļiem garš pārtraukums. Kā darbojas pomodoro tehnika.",
    h1: "Pomodoro tehnika un pomodoro taimeris",
    cluster: "pomodoro tehnika · pomodoro taimeris · laika plānošana",
    lead:
      "Nospiediet «Sākt» un 25 minūtes veltiet vienai lietai. Kad taimeris nozvana – 5 minūtes pārtraukuma. Pēc četriem apļiem pārtraukums ir garāks. Tā ir visa pomodoro tehnika; taimeris zemāk skaita jūsu vietā, bez maksas un bez reģistrācijas.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Metode** dala darbu **25 minūšu blokos** («tomātos») ar **piecu minūšu pārtraukumiem**, bet ik pēc četriem blokiem seko **15–30 minūšu pārtraukums**.",
      "To izdomāja **Frančesko Čirillo** (Francesco Cirillo) 80. gadu beigās: studējot, viņš mācīšanās laiku mērīja ar virtuves taimeri, kas līdzinājās tomātam.",
      "Tā darbojas galvenokārt tā: vieglāk sākt, uzmanība labāk pasargāta no traucēkļiem, bet pārtraukumi pienāk pirms izsīkuma.",
      "Tiešu pašas tehnikas pētījumu ir maz, bet pārtraukumu pētījumi ideju atbalsta: īsi ieplānoti pārtraukumi palīdz noturēt uzmanību un mazāk nogurt.",
      "25 minūtes ir sākumpunkts, nevis noteikums. Ilgumu mainīsiet taimera iestatījumos.",
    ],
    sections: [
      {
        id: "kas-ta-ir",
        h2: "Kas ir pomodoro tehnika",
        blocks: [
          {
            t: "p",
            text: "Tā ir **laika plānošanas metode**, kas balstās uz īsiem koncentrēta darba blokiem ar taimeri. Nenoteikta «visa diena atskaitei» vietā dodat vienu solījumu: 25 minūtes un tikai šis uzdevums.",
          },
          {
            t: "steps",
            items: [
              { title: "Izvēlieties uzdevumu", text: "Izlemiet, kam veltīts šis tomāts. Viena lieta, pietiekami maza, lai varētu sākt uzreiz." },
              { title: "Strādājiet 25 minūtes", text: "Palaidiet taimeri un neļaujiet sev novērst uzmanību, līdz tas nozvana. Ja ienāk prātā kas cits, pierakstiet un atgriezieties pie uzdevuma." },
              { title: "5 minūtes pārtraukuma", text: "Piecelieties, izstaipieties, paskatieties pa logu, iedzeriet ūdeni. Vislabāk – prom no ekrāna." },
              { title: "Ik pēc četriem tomātiem – garš pārtraukums", text: "15–30 minūtes. Tad jauns aplis." },
            ],
          },
          { t: "h3", text: "Ko nozīmē «pomodoro»?" },
          {
            t: "p",
            text: "Itāliski pomodoro nozīmē **tomāts**. Frančesko Čirillo metodi izdomāja 80. gadu beigās, studējot Itālijā. Lai piespiestu sevi mācīties, viņš uzgrieza tomāta formas virtuves taimeri un apsolīja sev nepadoties, līdz tas nozvanīs. Nosaukums iegājās gan metodei, gan katram 25 minūšu blokam, tāpēc visa pasaule saka itāliski «pomodoro».",
          },
        ],
      },
      {
        id: "taimeris",
        h2: "Kā lietot pomodoro taimeri",
        blocks: [
          {
            t: "ul",
            items: [
              "**Sākt / Pauze** palaiž pašreizējo bloku. Laiks redzams arī pārlūka cilnē, tāpēc varat pāriet uz darba logu.",
              "**Izlaist** pāriet uz nākamo bloku, **No sākuma** sāk pašreizējo no jauna.",
              "**Iestatījumos** mainīsiet darba, īsā un garā pārtraukuma ilgumu un tomātu skaitu līdz garajam pārtraukumam (piemēram, 50/10).",
              "Bloka beigās atskan mierīgs signāls. Punkti zem pulksteņa rāda, kurā apļa vietā esat, bet skaitītājs – šodienas tomātus.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Cilne var palikt fonā: taimeris skaita no beigu brīža, nevis lēcieniem, tāpēc neatpaliek pat tad, kad cilne ir paslēpta.",
          },
        ],
      },
      {
        id: "kapec-darbojas",
        h2: "Vai šī metode ir laba? Kāpēc tā darbojas",
        blocks: [
          {
            t: "p",
            text: "Pašas tehnikas pētījumu ir pārsteidzoši maz. Taču katra tās daļa risina zināmu uzmanības problēmu: tāpēc to bieži izvēlas kā vienkāršas zāles pret atlikšanu.",
          },
          {
            t: "table",
            head: ["Problēma", "Ko dara metode"],
            rows: [
              ["Grūti sākt lielu uzdevumu", "25 minūtes ir mazs, konkrēts solījums; sākt ir vieglāk nekā «pabeigt atskaiti»."],
              ["Pastāvīgi traucēkļi", "Kas novērš uzmanību, to pierakstāt vēlākam laikam, nevis darāt uzreiz: uzmanība paliek pie viena uzdevuma."],
              ["Uzmanība laika gaitā vājinās", "Pārtraukumi pienāk pēc plāna, pirms izsīkuma, nevis pēc tā."],
              ["Pārslēgšanās starp uzdevumiem", "Viens uzdevums vienam tomātam: mazāk dārgu pārslēgšanos. Katra pārslēgšanās liek [darba atmiņai](/raksti/darba-atmina) ielādēt uzdevumu no jauna."],
              ["Laiks nemanāmi aizskrien", "Tomātu skaits parāda, cik ilgi lietas patiesībā aizņem, tāpēc plānot ir vieglāk."],
            ],
          },
          { t: "h3", text: "Ko saka pārtraukumu pētījumi" },
          {
            t: "p",
            text: "2011. gada pētījumā Acunori Ariga un Alehandro Ljeross (Atsunori Ariga, Alejandro Lleras) deva cilvēku grupai vienmuļu 50 minūšu uzdevumu, kas prasīja nepārtrauktu uzmanību. Parasti šādā laikā rezultāti pasliktinās. Tiem, kas sesijas laikā divreiz uz īsu brīdi pārslēdzās uz citu uzdevumu, **tie nepasliktinājās**. Autoru skaidrojums: īss pārtraukums ļauj smadzenēm mērķi «palaist no jauna», tāpēc uzmanība neizsīkst.",
          },
          {
            t: "p",
            text: "2023. gada pētījumā Felicitasa Bīvere (Felicitas Biwer) ar kolēģiem salīdzināja **fiksētus pārtraukumus** kā pomodoro metodē ar pārtraukumiem, ko studenti ņēma, kad gribēja. Ar fiksētiem pārtraukumiem studenti norādīja **mazāk noguruma, vairāk koncentrēšanās un vairāk motivācijas**, bet darba paveica apmēram tikpat.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Tātad dati atbalsta kopējo ideju – īsus un regulārus pārtraukumus –, nevis precīzus skaitļus. 25. minūtē nekas brīnumains nenotiek.",
          },
        ],
      },
      {
        id: "macisanas",
        h2: "Pomodoro tehnika mācībās: kā mācīties blokos",
        blocks: [
          {
            t: "p",
            text: "Kā mācīties ar pomodoro metodi? Pirmie to izmēģināja studenti, un mācībām tā der: ilgi jāsēž, viss novērš uzmanību, bet grūtākais ir sākt. Mēs nesolām «divreiz ātrāku mācīšanos»: tehnika nepaātrina izpratni, bet palīdz biežāk sākt un mazāk klīst domās.",
          },
          {
            t: "ul",
            items: [
              "**Plānojiet tomātos:** «divi tomāti trešajai nodaļai, viens uzdevumiem» noturēt ir vieglāk nekā «atkārtot bioloģiju».",
              "**Vismaz viens tomāts paškontrolei.** Atbildēt uz jautājumiem no galvas atmiņai palīdz vairāk nekā lasīt vēlreiz.",
              "**Pārtraukumā tiešām atpūtieties.** Ritināšana telefonā smadzenēm arī ir darbs; īsa pastaiga vai glāze ūdens «pārlādē» labāk.",
              "**Viena priekšmeta tomātus izkārtojiet vairākās dienās**, nevis sablīvējiet vienā vakarā.",
              "**Uz šīm 25 minūtēm telefonu – citā istabā.** Vienkāršākais strādājošais noteikums pret traucēkļiem.",
            ],
          },
          {
            t: "p",
            text: "Cik tomātu dienā? Pastāvīga skaitļa nav: daudzi, strādājot garīgu darbu, dienā paveic 6–10, bet sāciet ar dažiem un vērojiet, cik izturat bez kvalitātes krituma.",
          },
        ],
      },
      {
        id: "darba",
        h2: "Pomodoro darbā",
        blocks: [
          {
            t: "p",
            text: "Darbā lielākais ienaidnieks ir pārtraukumi no malas: ziņas, zvani, «tikai īss jautājums». Notiekošs tomāts ir likumīgs iemesls atbildēt nedaudz vēlāk.",
          },
          {
            t: "compare",
            good: {
              title: "Der",
              items: [
                "Tekstiem, kodam, analīzēm, piedāvājumiem: dziļam darbam ar vienu uzdevumu.",
                "Lietām, ko pastāvīgi atliekat.",
                "Sagrupētiem sīkumiem: viens tomāts visiem e-pastiem.",
              ],
            },
            bad: {
              title: "Neder",
              items: [
                "Darbam, kas sastāv no pārtraukumiem (klientu apkalpošana, dežūras).",
                "Dziļam darbam, kas ilgst stundu un ilgāk: varbūt derēs garāks bloks.",
                "Sanāksmēm un komandas darbam.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro vai laika bloki kalendārā? Viens otru neizslēdz. Bloki nosaka, **ko** darāt kurā dienas daļā, bet tomāti – **kā** strādājat bloka iekšienē.",
          },
        ],
      },
      {
        id: "kludas",
        h2: "Biežas kļūdas un kā pielāgot tehniku",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Jābūt tieši 25 minūtēm.", fact: "25/5 ir Čirillo standarts. Daudziem labāk der 50/10 vai 15/3. Svarīgs ir stingrs bloks un īsts pārtraukums." },
              { myth: "Izlaižot pārtraukumu, ietaupa laiku.", fact: "Pārtraukumi ir metodes daļa. Bez tiem uzmanība izklīst jau otrajā stundā." },
              { myth: "Pārtraukts tomāts arī skaitās.", fact: "Oriģinālajā metodē pārtraukts tomāts neskaitās: sākat no jauna. Skaitītājs rāda jūsu īsto koncentrēšanās laiku." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Dažreiz rodas jautājums, vai šāds veids palīdz ar ADHD. Daudziem bloki ar taimeri der, taču jautājumus par ADHD vislabāk pārrunāt ar speciālistu.",
          },
          {
            t: "cta",
            href: "/kognitivie-testi/sultes-tabula",
            title: "Iesildiet uzmanību",
            text: "Minūte ar Šultes tabulu ir labs veids, kā pirms pirmā tomāta pārslēgties darba režīmā.",
            button: "Uz Šultes tabulu",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kāpēc tieši 25 minūtes?",
        a: "Tā noteica Frančesko Čirillo: pietiekami ilgi, lai pavirzītos uz priekšu, pietiekami īsi, lai būtu viegli sākt. Neviens pētījums nepierāda, ka 25 minūtes ir ideālas: pielāgojiet ilgumu.",
      },
      {
        q: "Cik tomātu dienā?",
        a: "Pastāvīga skaitļa nav. Daudzi, strādājot garīgu darbu, sasniedz 6–10 tomātus dienā; sāciet ar dažiem un vērojiet, cik paveicat bez kvalitātes krituma.",
      },
      {
        q: "Ko darīt 5 minūšu pārtraukumā?",
        a: "To, kas atjauno uzmanību: piecelties, izstaipīties, pastaigāt, iedzert ūdeni, paskatīties tālumā. Sākt jaunu uzdevumu vai ienirt ziņās nav labākā doma.",
      },
      {
        q: "Un ja kāds pārtrauc tomāta vidū?",
        a: "Ja var pagaidīt, pierakstiet un atgriezieties pie uzdevuma. Ja nē, apturiet tomātu, nokārtojiet lietu un sāciet jaunu.",
      },
      {
        q: "Kurš pomodoro taimeris ir labākais?",
        a: "Tas, kas netraucē: viens klikšķis sākumam, mierīgs signāls un maināmi laiki. Šīs lapas taimeris dara tieši to, bez maksas un bez konta.",
      },
      {
        q: "Vai šis taimeris darbojas bez interneta?",
        a: "Jā. Kad lapa ir atvērta, tas darbojas pārlūka cilnē bez konta. Iestatījumi un šodienas skaitītājs paliek tikai jūsu pārlūkā.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/kognitivie-testi/sultes-tabula", title: "Šultes tabula", body: "Atrodiet skaitļus pēc kārtas ar skatienu, kas paliek centrā." },
      { href: "/prata-speles/burdona-tests", title: "Burdona tests", body: "Atrodiet un saskaitiet mērķa zīmes: noturīgas uzmanības klasika." },
      { href: "/raksti/darba-atmina", title: "Darba atmiņa", body: "Kāpēc pārslēgšanās starp uzdevumiem tērē uzmanību." },
    ],
    published: "2026-12-04",
  },
];
