// Ретороманский (rm, Rumantsch Grischun): статьи, часть 2 — рабочая память, Даннинг — Крюгер, Помодоро. 27.12.2026.
// Факты и источники — как в EN. Кнопки таймера — как в pomodoro-timer.tsx (RM).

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

export const RM_ARTICLES_2: Article[] = [
  // ───────────────────────── Memoria da lavur ─────────────────────────
  {
    key: "working-memory",
    slug: "memoria-da-lavur",
    name: "Memoria da lavur",
    blurb: "Tge che la memoria da lavur è, co ch'il model da Baddeley la declera e quant che ha plaz lien.",
    title: "Memoria da lavur: tge è quai e po ins la trenar?",
    description:
      "La memoria da lavur è il bloc da notizias dal patratg: intgins elements, tegnids intginas secundas, entant che ti als dovras. Model, capacitad e trenament.",
    h1: "Memoria da lavur: tge ch'ella è e co ch'ella funcziuna",
    cluster: "memoria da lavur · memoria curta · trenar la memoria da lavur",
    lead:
      "Ella è ina pitschna maisa da lavur en il chau, sin la quala ti tegnas infurmaziuns per intginas secundas, entant che ti fas insatge cun ellas: quintar a chau, suandar in'instrucziun, tegnair il fil d'in discurs. Ella n'è betg gronda, e tuttina passa quasi tut quai che ti pensas tras ella.",
    takeaways: [
      "**Questa part da la memoria** tegna in pau infurmaziun per intginas secundas e ta lascha lavurar cun ella. La memoria curta tegna mo; questa tegna ed elavura.",
      "L'explicaziun la pli enconuschenta è il **model da Baddeley e Hitch**: in «executiv central» maina l'attenziun, agens magasins tegnan suns e pleds, maletgs e lieus, ed in buffer episodic collia tut.",
      "La capacitad è pitschna: la cifra classica è **7 ± 2** elements, perscrutaziuns pli novas arrivan a **var 4** unitads cun senn.",
      "Exercizi en talas incumbensas ta fa meglier gist en quellas. Cumprovas ch'el augmentia l'intelligenza u las prestaziuns en scola datti strusch.",
      "Vuls empruvar la tia? La varianta «cifras enavos» en il [test da memoria](/tests-cognitivs/test-da-memoria) è l'incumbensa classica persuenter.",
    ],
    sections: [
      {
        id: "tge-e-quai",
        h2: "Tge è la memoria da lavur? Declerà simpel",
        blocks: [
          {
            t: "p",
            text: "Ella è la part da la memoria cun la quala ti pensas. Ti legias questa frasa fin a la fin e sas anc co ch'ella ha cumenzà: quai è ella en acziun. Ti audas in numer da telefon ed al tegnas en il chau, fin che ti al has endatà: era quai è ella.",
          },
          {
            t: "p",
            text: "Ils psicologs britannics **Alan Baddeley e Graham Hitch** han introducì il term en ses senn dad oz l'onn 1974. Lur idea: il tscharvè na tegna betg mo endament insatge per in curt mument, el tegna las infurmaziuns «activas» per ponderar, chapir ed emprender. Perquai vegn ella savens cumparegliada cun in **bloc da notizias** u ina **maisa da lavur**.",
          },
          { t: "h3", text: "Exempels da la vita da mintgadi" },
          {
            t: "ul",
            items: [
              "**Quintar a chau:** per multiplitgar 17 cun 4 tegnas ti 40, entant che ti agiunteschas 28.",
              "**In recept:** sa regurdar «dus ovs, sbatter, lura la farina», entant ch'ils mauns han da far.",
              "**Ina via:** «la segunda a sanestra, tar l'apoteca a dretga», e betg emblidar quai avant l'apoteca.",
              "**In discurs:** tegnair la dumonda da l'autra persuna, fin che la frasa è a fin.",
              "**Leger:** suandar ina lunga frasa cun bleras parts e colliar la fin cun l'entschatta.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Tut ils exempels han ina chaussa cuminaivla: ti dovras l'infurmaziun per **secundas u minutas**, lura dastga ella svanir. Quai che ti dovras en in'emna, sto ir en la memoria lunga.",
          },
        ],
      },
      {
        id: "model",
        h2: "Il model da Baddeley e Hitch",
        blocks: [
          {
            t: "p",
            text: "Il model dal 1974 parta il sistem en ina part che maina e dus magasins. L'onn 2000 ha Baddeley agiuntà ina quarta part, il buffer episodic. El è anc adina il model il pli enconuschent en ils cudeschs da psicologia, e da là deriva l'explicaziun usitada, pertge che la capacitad è uschè limitada.",
          },
          {
            t: "table",
            caption: "Las quatter parts dal model",
            head: ["Part", "Tge ch'ella fa", "Exempel"],
            rows: [
              ["Executiv central", "Maina l'attenziun, mida tranter incumbensas, decida tge che vegn en ils magasins. Sez memorisescha el quasi nagut.", "Decider da betg tadlar il radio, entant che ti quintas la munaida"],
              ["Schlingia fonologica", "Tegna suns e pleds per intginas secundas e vegn renovada cun repeter en il chau (la vusch interna).", "Repeter da bass in numer da telefon"],
              ["Bloc da skizzas visual-spazial", "Tegna maletgs, furmas e lieus: la memoria visuala e spaziala.", "Imaginar nua che l'auto stat u volver ina furma en il chau"],
              ["Buffer episodic (dapi il 2000)", "Collia sun, maletg e significaziun ad in eveniment ed è la punt tar la memoria lunga.", "Sa regurdar d'ina curta scena: tgi ha ditg tge e nua"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Schema dal model da Baddeley: sura l'executiv central, sut la schlingia fonologica, il buffer episodic ed il bloc da skizzas visual-spazial, giudim la memoria lunga",
            caption: "Il model da Baddeley cun pliras parts (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с подписями на ретороманском: «Executiv central» сверху; «Schlingia fonologica», «Buffer episodic», «Bloc da skizzas visual-spazial» в ряд; полоса «Memoria lunga» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Pertge questa partiziun? Perquai che las parts sa disturban a moda differenta. Tgi che repeta pleds dad aut, tegna endament ina glista da pleds bler pli mal, in muster dentant quasi uschè bain sco uschiglio. Suandar in punct che sa mova disturba percunter la memoria spaziala dapli che quella per pleds. Ins concluda che material **linguistic** e material **visual-spazial** han mintgamai in agen magasin, cun ina controlla cuminaivla sura.",
          },
        ],
      },
      {
        id: "memoria-curta",
        h2: "Memoria da lavur e memoria curta: la differenza",
        blocks: [
          {
            t: "p",
            text: "Questas sorts da memoria vegnan savens confundidas. Ellas sa surcuvran, ma n'èn betg il medem. La memoria curta serva a **tegnair**, quella da lavur a **tegnair ed elavurar**, la memoria lunga a **conservar**.",
          },
          {
            t: "table",
            head: ["", "Memoria curta", "Memoria da lavur", "Memoria lunga"],
            rows: [
              ["Tge ch'ella fa", "Tegna per in curt mument", "Tegna ed elavura", "Conserva per pli tard"],
              ["Quant ditg", "Secundas", "Secundas, uschè ditg che ti tegnas l'infurmaziun", "Da minutas fin ad in'entira vita"],
              ["Quant che ha plaz", "Intgins elements", "Intgins elements (var 4 unitads)", "Chattà nagin limit pratic"],
              ["Incumbensa tipica", "Repeter 7 cifras sco udidas", "Repeter 7 cifras enavos", "Savair tge che ti has mangià ier per ensolver"],
            ],
            note: "Bleras perscrutadras e blers perscrutaders na vesan la memoria curta betg sco agen sistem, mabain sco part da quella da lavur.",
          },
          {
            t: "cta",
            href: "/tests-cognitivs/test-da-memoria",
            title: "Enavant u enavos: emprova omaduas variantas",
            text: "Il test ha cifras, cifras enavos (gist il «bloc da notizias») ed in giatter (spazial). Duas minutas, senza registraziun.",
            button: "Tar il test da memoria",
          },
        ],
      },
      {
        id: "capacitad",
        h2: "Quant ha plaz lien?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elements, la stimaziun classica da George Miller (1956)" },
              { value: "≈ 4", label: "unitads, la stimaziun da Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "L'onn 1956 ha George Miller mussà che persunas tegnan endament var **set** elements, plus u minus dus: cifras, bustabs u pleds. Il «numer magic set» è daventà ina da las ideas las pli citadas en la psicologia.",
          },
          {
            t: "p",
            text: "Pli tard ha ins vis che set era generus. Sche ti na dastgas betg repeter ils elements en il chau u als metter ensemen a gruppas, è il limit pli datiers da **trais fin tschintg unitads**; Nelson Cowan ha resumà: var quatter. In'unitad è tut quai ch'è enconuschent: R-T-R-A-V-S èn sis segns, ma mo duas unitads, sche ti als legias sco RTR ed AVS.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Pertge che gruppas gidan",
            text: "Igl è nagin cas che numers da telefon e da cartas vegnan stampads en gruppas. Parter ina successiun lunga en tocs enconuschents è la moda la pli simpla da metter dapli sin la medema pitschna maisa.",
          },
          {
            t: "p",
            text: "Quant ditg resta l'infurmaziun? Senza repeter **intginas secundas**: uschespert che l'attenziun mida, svanescha il cuntegn u fa plaz ad insatge nov. Uschè ditg che ti repetas, resta el.",
          },
        ],
      },
      {
        id: "trenar",
        h2: "Po ins trenar la memoria da lavur?",
        blocks: [
          {
            t: "p",
            text: "Qua sa separan artitgels populars e perscrutaziun. Tgi ch'exercitescha talas incumbensas daventa segiramain meglier **gist en quellas**. Sche l'avantatg passa sin autras chaussas, è la dumonda averta.",
          },
          {
            t: "compare",
            good: {
              title: "Tge che las datas conferman",
              items: [
                "Exercizi meglierescha ils resultats en l'incumbensa exercitada ed en incumbensas fitg sumegliantas (transfer proxim).",
                "Tecnicas gidan dalunga: furmar gruppas, repeter en il chau, scriver si.",
                "Distgargiar gida: pli paucas incumbensas a medem temp e dapli plaz per l'impurtant.",
              ],
            },
            bad: {
              title: "Tge ch'ellas na conferman betg",
              items: [
                "Che tals exercizis augmentian l'intelligenza.",
                "Ch'els megliereschian segiramain lectura, matematica u notas (transfer lontan).",
                "Che l'effect duria ditg, sch'ins chala d'exercitar.",
              ],
            },
          },
          {
            t: "p",
            text: "Duas metaanalisas da Monica Melby-Lervåg e ses team han resumà dunsainas studis davart il trenament. Ellas han chattà progress da curta durada en incumbensas sumegliantas, ma nagin avantatg persvadent per l'intelligenza ed autras abilitads cun «transfer lontan». Quai correspunda a la discussiun generala, [co meglierar la memoria e sch'il trenament dal tscharvè gida](/artitgels/meglierar-la-memoria).",
          },
          { t: "h3", text: "Viver cun ina pitschna «maisa da lavur»" },
          {
            t: "steps",
            items: [
              { title: "Scriva si", text: "Glistas, notizias e skizzas prendan l'infurmaziun or dal chau e dattan plaz per pensar." },
              { title: "Furma gruppas", text: "Metta ensemen dumbers, pass ed ideas a paucas unitads cun senn empè da bleras pitschnas." },
              { title: "Ina chaussa suenter l'autra", text: "Tar mintga midada sto l'executiv central «chargiar» l'incumbensa da nov. Blocs da lavur concentrada gidan, sco en la [metoda Pomodoro](/artitgels/metoda-pomodoro)." },
              { title: "Repeta en il chau", text: "Repeter tegna frestga la schlingia fonologica per las secundas necessarias." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Questa capacitad mida plaunsieu cun la vegliadetgna, e stancladad e stress la sminueschan per in temp. Sche problems da memoria disturban tia vita da mintgadi, discurra cun tia media u tes medi: gieus e tests na remplazzan quai betg.",
          },
        ],
      },
      {
        id: "exercizis",
        h2: "Exercizis: senta ils limits da la «maisa»",
        blocks: [
          {
            t: "p",
            text: "Exercizis na reconstrueschan betg il tscharvè, ma els mussan quant pitschna che la maisa è ed exerciteschan tia concentraziun. Mintga exercizi dovra intginas minutas.",
          },
          {
            t: "ul",
            items: [
              "**Cifras enavos:** guarda ina successiun da cifras e scriva ella en urden invers. Tscherna la varianta «enavos» en il [test da memoria](/tests-cognitivs/test-da-memoria).",
              "**Lieus en in giatter:** memorisescha tge chaschettas ch'èn s'illuminadas ed en tge urden. Quai fa la varianta cun il giatter en il medem test.",
              "**In object nunvesaivel:** en in dals gieus da Brainura suondas ti ils moviments d'ina mustga mo en il chau, senza als vesair.",
              "**Tegnair ina regla cunter in disturbi:** en il [test da Stroop](/tests-cognitivs/test-da-stroop) stos ti numnar la colur, entant ch'il pled vul vegnir legì.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Tge è la memoria da lavur, ditg simplamain?",
        a: "In bloc da notizias en il chau: ils paucs elements che ti tegnas gist ussa per als duvrar, sco in dumber che ti quintas vitiers u la via che ti suondas.",
      },
      {
        q: "È quai il medem sco la memoria curta?",
        a: "Betg dal tut. La memoria curta tegna infurmaziuns per in curt mument, la memoria da lavur las tegna e ta lascha lavurar cun ellas. Bleras perscrutadras e blers perscrutaders vesan l'emprima sco part da la segunda.",
      },
      {
        q: "Tge capacitad è normala?",
        a: "Tar las bleras persunas creschidas han var quatter unitads cun senn plaz, sch'ins na dastga betg repeter u furmar gruppas. La veglia furmla «set plus u minus dus» è memia auta. Cun cifras enavos cuntanschan las bleras 4 fin 6.",
      },
      {
        q: "Tge di ella davart l'intelligenza?",
        a: "Omaduas stattan en connex: persunas cun ina capacitad pli gronda han en media era megliers resultats en tests d'intelligenza. Ma il trenament n'augmenta betg l'intelligenza, tenor las metaanalisas.",
      },
      {
        q: "Po ins la rinforzar?",
        a: "En tschertas incumbensas gea: cun exercizi creschan ils resultats. Ch'intelligenza u prestaziuns en scola creschian uschia, na chattan las metaanalisas strusch. En il mintgadi gida scriver si, furmar gruppas e far ina chaussa suenter l'autra.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/tests-cognitivs/test-da-memoria", title: "Test da memoria", body: "Cifras, cifras enavos ed in giatter: quant tegnas ti endament?" },
      { href: "/artitgels/meglierar-la-memoria", title: "Meglierar la memoria", body: "Tge che la perscrutaziun davart il trenament dal tscharvè mussa propi." },
      { href: "/artitgels/metoda-pomodoro", title: "La metoda Pomodoro", body: "In timer e blocs da lavur concentrada: damain midadas tranter incumbensas." },
    ],
    published: "2026-12-27",
  },

  // ───────────────────────── Effect Dunning-Kruger ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "effect-dunning-kruger",
    name: "Effect Dunning-Kruger",
    blurb: "Pertge che principiants èn savens memia segirs e pertge ch'intgins perscrutaders vesan l'effect sco illusiun statistica.",
    title: "Effect Dunning-Kruger: explicaziun, curva e critica",
    description:
      "L'effect Dunning-Kruger declerà simpel: il studi dal 1999, la vaira grafica e la curva enconuschenta, la critica ed in pitschen test.",
    h1: "L'effect Dunning-Kruger: tge è quai ed exista el?",
    cluster: "effect Dunning-Kruger · curva Dunning-Kruger · exempels",
    lead:
      "L'effect Dunning-Kruger descriva l'observaziun che persunas cun ils pli flaivels resultats en in'incumbensa sa survaliteschan savens, entant che las meglras sa sutvaliteschan in pau. David Dunning e Justin Kruger al han descrit en in studi dal 1999; el è fitg enconuschent e fitg contestà.",
    takeaways: [
      "Ditg simplamain: **main che ti sas davart insatge, pli grev èsi da vesair quant pauc che ti sas**, perquai che ti giuditgeschas la prestaziun cun la medema abilitad che ti dovras per ella.",
      "En il studi dal 1999 era il quart il pli flaivel en media enturn il **12avel percentil**, ma sa stimava enturn il **62avel**.",
      "La curva enconuschenta cun la «muntogna da la narradad» e la «val da la desperaziun» **na deriva betg da la perscrutaziun**. La vaira grafica è pli simpla.",
      "Intgins perscrutaders vesan l'effect **per gronda part sco artefact statistic**, auters chattan in effect real, ma pli pitschen. Perina èn els ch'el vegn savens exagerà.",
      "Fa il [pitschen test sutvart](#autotest): stima l'emprim tes resultat e cumpareglia lura.",
    ],
    sections: [
      {
        id: "tge-e-quai",
        h2: "Tge è l'effect Dunning-Kruger? Declerà simpel",
        blocks: [
          {
            t: "p",
            text: "Igl è **in sbagl da patratg tar l'atgna valitaziun**, ina tscherta sort da sa survalitar. A tgi ch'ina abilitad manca, stima l'agen resultat savens sur la media. Ils auturs han declerà quai cun ina «dubla chargia»: il savair necessari per far bain in'incumbensa è il medem savair necessari per remartgar ch'ins la fa mal.",
          },
          {
            t: "p",
            text: "I na va betg per intelligenza en general ed era betg per «glieud tuppa che sa crai scorta». Mintgin da nus è principiant en las bleras chaussas. L'effect descriva co che mintgin po sa sbagliar davart sasez, nua che l'experientscha è pitschna. Pli giudim legias ti era tge ch'ins po far cunter quai.",
          },
          {
            t: "quote",
            text: "Ignoranza sveglia pli savens fidanza en sasez che savida.",
            cite: "Charles Darwin, «The Descent of Man» (1871): cun questa frasa cumenza l'artitgel da Kruger e Dunning",
          },
          { t: "h3", text: "Exempels" },
          {
            t: "ul",
            items: [
              "**Novs manischunzs** sa sentan suenter intginas emnas fitg segirs: els n'han anc betg vivì las situaziuns che mussassan insatge auter.",
              "**Tgi che ha gist emprendì schah** gudogna cunter amis e spetga da gudagnar era en il club, nua ch'i sa mussa quant che manca.",
              "**L'emprim mais en ina nova plazza** para l'agen rapport excellent; la collega versada vesa largias ch'ina persuna nova na po anc betg vesair.",
              "**L'autra vart:** per ina persuna versada para in'incumbensa simpla per tuts. Ella sa stima pia mo in pau sur la media.",
            ],
          },
        ],
      },
      {
        id: "studi",
        h2: "Danunder ch'el vegn: il studi dal 1999",
        blocks: [
          {
            t: "p",
            text: "L'onn 1999 han Justin Kruger e David Dunning da l'Universitad da Cornell publitgà l'artitgel «Unskilled and Unaware of It» («Senza abilitad e senza savair da quai»). En quatter studis han studentas e students fatg tests davart **umor, logica e grammatica englaisa** e lura stimà quant bain ch'els eran en cumparegliaziun cun auters.",
          },
          {
            t: "p",
            text: "Tenor Dunning deriva l'idea dad ina novitad dal 1995: in sblundregiader da bancas aveva mess suc da citrona sin la fatscha, persvas ch'el saja uschia nunvesaivel per las cameras. L'istorgia resta endament, ma il studi va per students normals e tests normals.",
          },
          {
            t: "bars",
            title: "Il quart il pli flaivel tar Kruger e Dunning (1999)",
            unit: "percentil",
            items: [
              { label: "Lur vair resultat", value: 12 },
              { label: "Nua ch'els sa stimavan", value: 62, highlight: true },
            ],
            note: "Media dals studis, sco en la resumaziun da l'artitgel. Ils megliers han percunter sutvalità in pau lur posiziun.",
          },
          {
            t: "p",
            text: "En in dals experiments ha ina curta scolaziun en logica meglierà tar ils pli flaivels il resultat e la precisiun da l'atgna valitaziun. Quai è l'argument principal dals auturs ch'il sa survalitar derivia da la mancanza d'abilitad e betg dal giavisch da far buna parita.",
          },
        ],
      },
      {
        id: "curva",
        h2: "La curva Dunning-Kruger: la vaira e l'enconuschenta",
        blocks: [
          {
            t: "p",
            text: "Sche ti tschertgas ina grafica, chattas ti ina curva dramatica: la fidanza en sasez sigla sin la «muntogna da la narradad», croda en la «val da la desperaziun» e raiva plaunsieu vers l'expertisa. In bel maletg da l'emprender, ma **la perscrutaziun ha chattà insatge auter**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Il studi ha mussà che la fidanza crescha l'emprim fermamain e croda lura.",
                fact: "Tut las persunas èn vegnidas mesiradas mo ina giada. La grafica mussa duas lingias sur quatter gruppas: il vair resultat crescha spert, l'atgna valitaziun plaunsieu. Las lingias sa cruschan; muntogna u val na datti betg.",
              },
              {
                myth: "Principiants sa crain megliers che spezialists.",
                fact: "Ils pli flaivels sa stimavan sur la media, ma anc adina pli bass ch'ils megliers sa stimavan.",
              },
              {
                myth: "L'effect cumprova che persunas segiras da sasezzas èn incumpetentas.",
                fact: "El descriva ina tendenza en gruppas, betg ina regla per la singula persuna. Bleras persunas segiras èn cumpetentas, blers principiants modests.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Duas lingias sur quatter quartils: il vair percentil crescha spert da var 12 sin 86, l'atgna valitaziun plaunsieu da var 60 sin 75",
            caption: "La furma da la grafica originala: vair resultat ed atgna valitaziun tenor quartils.",
            brief: "Тот же график, что в EN, с подписями на ретороманском: ось X — «Quart il pli flaivel», «2.», «3.», «Quart il pli ferm»; линии «Vair resultat» и «Atgna valitaziun». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "exista-el",
        h2: "Exista l'effect Dunning-Kruger propi?",
        blocks: [
          {
            t: "p",
            text: "Quai è la dumonda la pli impurtanta, e la resposta onesta è: **per part, ed el è pli pitschen che quai che vegn savens ditg**.",
          },
          { t: "h3", text: "L'argument «surtut statistica»" },
          {
            t: "p",
            text: "Ils onns 2016 e 2017 han Edward Nuhfer e collegas duvrà **dumbers casuals** empè da vairas valitaziuns. Dissegnads a la medema moda sco il 1999, han dumbers casuals dà in maletg fitg sumegliant: la gruppa flaivla «sa survalitescha», la gruppa ferma «sa sutvalitescha». Dus fenomens generals bastan: la regressiun vers la media (resultats extrems èn per part casualitad) e la disa da quasi tuts da sa stimar in pau sur la media.",
          },
          {
            t: "p",
            text: "L'onn 2020 han Gilles Gignac e Marcin Zajenkowski controllà l'ipotesa cun metodas ch'eviteschan questa trapla, cun datas da tests d'intelligenza. Lur conclusiun: l'effect è **per gronda part** in artefact, la part reala è en il meglier cas pitschna.",
          },
          { t: "h3", text: "L'argument «insatge real resta»" },
          {
            t: "p",
            text: "L'onn 2021 han Rachel Jansen, Anna Rafferty e Tom Griffiths rimnà novas datas da tests da grammatica e logica e construì in model che resguarda la casualitad e la disa «jau sun sur la media». Las duas raschuns na bastavan betg: ils pli flaivels **reagivan plinavant damain sin indicaziuns**, co ch'i era ì.",
          },
          {
            t: "compare",
            good: {
              title: "Tge ch'è confermà",
              items: [
                "Persunas stiman lur agens resultats en general nunprecisamain.",
                "Tar ils pli flaivels è l'atgna valitaziun en media memia auta.",
                "Resuns ed emprender fan l'atgna valitaziun pli precisa.",
              ],
            },
            bad: {
              title: "Tge che n'è betg confermà",
              items: [
                "La curva dramatica cun la «muntogna da la narradad».",
                "Ch'ils pli incumpetents sajan ils pli segirs da sasezs.",
                "Metter etichettas sin singulas persunas.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Stima tes agen savair: in pitschen test",
        blocks: [
          {
            t: "p",
            text: "In effect da gruppa na po ins betg repeter cun ina singula persuna, ma l'idea pos ti sentir: il sentiment «quai è ì bain» na correspunda betg adina al resultat. Stima avant che ti vesas l'emprima dumonda.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "a-la-lavur",
        h2: "L'atgna valitaziun a la lavur: uschia eviteschas ti la trapla",
        blocks: [
          {
            t: "p",
            text: "A la lavur ed en discurs da candidatura tschertga ins l'effect gugent tar auters, ma pli util èsi d'al tschertgar tar sasez. La valitaziun da candidatas e candidats cumpareglia ins meglier cun in'incumbensa pratica che cun la segirezza ch'els mussan: segirezza e cumpetenza èn colliadas pli flaivlamain ch'ins pensass.",
          },
          {
            t: "steps",
            items: [
              { title: "Cumpareglia cun insatge dad ora", text: "Cifras, termins, l'opiniun d'auters. Il sentiment da segirezza è in'infurmaziun, betg ina cumprova." },
              { title: "Dumonda resuns concrets", text: "«Tge midassas ti?» gida dapli che «È quai bun?»." },
              { title: "L'emprim las basas, lura il giudicament", text: "Schizunt ina curta scolaziun en logica ha fatg il 1999 pli precisa l'atgna valitaziun dals participants." },
              { title: "Pensa era a la trapla inversa", text: "Persunas cumpetentas sa sutvaliteschan savens. Sa sentir sco in engianader malgrà buns resultats è il sindrom da l'impostur (imposter syndrome): in auter fenomen." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Quai è mo in dals puncts tschorvs dal patratg. In auter chattas ti en il [test da Stroop](/tests-cognitivs/test-da-stroop): enconuscher il tric n'impedescha betg ch'il pled ta retardescha.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Tge signifitga l'effect, ditg simplamain?",
        a: "Tgi che sa anc pauc davart insatge, sa survalitescha savens, era perquai ch'ins vesa sbagls mo cun la medema abilitad, cun la quala ins als evitescha.",
      },
      {
        q: "Tge è in exempel?",
        a: "In nov manischunz che sa tegna suenter intginas emnas per in maister al volant; ina principianta en il schah, segira da gudagnar en il club; in nov collega, loschs d'in rapport plain largias ch'el na vesa anc betg. Quai è ina tendenza en gruppas, nagina diagnosa e nagin motiv per in'etichetta.",
      },
      {
        q: "Exista l'effect Dunning-Kruger en realitad?",
        a: "Per part. Simulaziuns mussan ch'il maletg classic resulta per gronda part da la casualitad statistica e da la disa da sa stimar sur la media. Intgins studis chattan tuttina in effect pli pitschen e real tar ils pli flaivels.",
      },
      {
        q: "Exista la curva cun la «muntogna da la narradad»?",
        a: "Na. Ella è in'illustraziun populara, betg in resultat dal studi dal 1999: tut las persunas èn vegnidas mesiradas mo ina giada, e la grafica n'ha ni muntogna ni val.",
      },
      {
        q: "Èsi vair che tgi che crai da savair tut sa il pli pauc?",
        a: "Betg sco regla. L'effect descriva ina tendenza en gruppas, e sia grondezza è contestada. Bleras persunas segiras san propi bler; util èsi da cumparegliar il sentiment da segirezza cun in resultat objectiv.",
      },
      {
        q: "Tge po ins far cunter quai?",
        a: "Cumpareglia il sentiment «quai è ì bain» cun in resultat objectiv, dumonda resuns concrets ed emprenda las basas avant che giuditgar tia atgna lavur.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/tests-cognitivs/test-da-stroop", title: "Test da Stroop", body: "Co che la lectura automatica gudogna cunter tia voluntad." },
      { href: "/artitgels/meglierar-la-memoria", title: "Meglierar la memoria", body: "In'autra pretensiun populara, cumparegliada cun las datas." },
      { href: "/artitgels/memoria-da-lavur", title: "Memoria da lavur", body: "Il pitschen bloc da notizias, tras il qual mintga patratg passa." },
    ],
    published: "2026-12-27",
  },

  // ───────────────────────── Metoda Pomodoro ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "metoda-pomodoro",
    name: "Metoda Pomodoro",
    blurb: "In timer Pomodoro gratuit online e co che la metoda funcziuna: pass, emprender, perscrutaziun davart pausas.",
    title: "Metoda Pomodoro: timer online ed instrucziun",
    description:
      "Metoda Pomodoro cun timer gratuit, senza registraziun: 25 minutas lavur, 5 minutas pausa, ina lunga pausa suenter 4 rundas. Uschia funcziuna ella.",
    h1: "Metoda Pomodoro cun timer online",
    cluster: "metoda Pomodoro · timer Pomodoro · tecnica Pomodoro",
    lead:
      "Clicca sin «Cumenzar» e lavura 25 minutas vi d'ina incumbensa. Cura ch'il timer suna: 5 minutas pausa. Suenter quatter rundas è la pausa pli lunga. Quai è l'entira metoda Pomodoro; il timer sutvart dumbra per tai, gratuitamain e senza registraziun.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Il princip:** lavur en **rundas da 25 minutas** («pomodoros») cun **pausas da 5 minutas**, e suenter mintga quarta runda **ina pausa da 15 fin 30 minutas**.",
      "**Francesco Cirillo** ha inventà la metoda a la fin dals onns 1980: sco student mesirava el ses emprender cun in'ura da cuschina en furma d'ina tomata.",
      "Ella gida surtut uschia: cumenzar è pli simpel, l'attenziun è meglier protegida cunter distracziuns e las pausas vegnan avant che l'energia svanescha.",
      "Perscrutaziuns directas davart la metoda datti paucas, ma studis davart pausas sustegnan l'idea: curtas pausas planisadas gidan a mantegnair l'attenziun ed a daventar main stanchel.",
      "25 minutas èn in punct da partenza, betg ina regla. Ils temps midas ti en las preferenzas dal timer.",
    ],
    sections: [
      {
        id: "tge-e-quai",
        h2: "Tge è la metoda Pomodoro?",
        blocks: [
          {
            t: "p",
            text: "Ella è **ina metoda per organisar il temp** che sa basa sin curts blocs da lavur concentrada cun in timer. Empè d'in vag «tut il di vi dal rapport» fas ti ina simpla empermischun: 25 minutas, e mo questa incumbensa.",
          },
          {
            t: "steps",
            items: [
              { title: "Tscherna in'incumbensa", text: "Decida per tge che questa runda è. Ina chaussa, pitschna avunda per cumenzar dalunga." },
              { title: "Lavura 25 minutas", text: "Metta en moviment il timer e na ta lascha betg disturbar fin ch'el suna. Sche insatge auter ta vegn endament, al noda e turna tar l'incumbensa." },
              { title: "Pausa da 5 minutas", text: "Stat si, ta stenda, guarda or da fanestra, baiva in magiel aua. Il meglier davent dal visur." },
              { title: "Mintga quarta giada: ina lunga pausa", text: "15 fin 30 minutas. Lura ina nova runda." },
            ],
          },
          { t: "h3", text: "Pertge ha ella quest num?" },
          {
            t: "p",
            text: "Pomodoro è talian e signifitga **tomata**; savens auda ins era «tecnica Pomodoro». Francesco Cirillo ha inventà la metoda a la fin dals onns 1980 sco student en Italia. Per sa motivar d'emprender a chasa ha el tratg si in'ura da cuschina en furma d'ina tomata ed empermess a sasez da betg sa laschar disturbar avant ch'ella suna. Il num è restà per la metoda e per mintga runda da 25 minutas.",
          },
        ],
      },
      {
        id: "timer",
        h2: "Uschia dovras ti il timer Pomodoro",
        blocks: [
          {
            t: "ul",
            items: [
              "**Cumenzar / Pausa** metta en moviment la runda actuala. Il temp vesas ti era en il tab dal navigatur, uschia che ti pos midar en tia fanestra da lavur.",
              "**Sursiglir** va tar la proxima runda, **Reinizialisar** cumenza la runda actuala da nov.",
              "En las **preferenzas** midas ti la lunghezza da lavur, curta e lunga pausa ed il dumber da pomodoros avant la lunga pausa (per exempel 50/10).",
              "A la fin d'ina runda audas ti in signal ruassaivel. Ils puncts sut il timer mussan nua che ti es en il ciclus, il dumbrader mussa ils pomodoros dad oz.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Il tab dastga star davos: il timer quinta a partir da l'ura finala, betg en sigls. Uschia na resta el betg enavos, era betg sch'il tab è zuppà.",
          },
        ],
      },
      {
        id: "pertge",
        h2: "Pertge che la metoda Pomodoro gida",
        blocks: [
          {
            t: "p",
            text: "Studis davart la metoda sezza datti surprendentamain paucs. Ma mintga part tutga in problem enconuschent da l'attenziun: perquai vala ella savens sco simpel med cunter spustar chaussas sin damaun.",
          },
          {
            t: "table",
            head: ["Problem", "Tge che la metoda fa"],
            rows: [
              ["Igl è grev da cumenzar ina gronda incumbensa", "25 minutas èn ina pitschna empermischun concreta; cumenzar è pli simpel che «finir il rapport»."],
              ["Distracziuns permanentas", "Quai che disturba nodas ti per pli tard, empè d'al far dalunga: l'attenziun resta tar in'incumbensa."],
              ["L'attenziun sa sminuescha cun il temp", "Las pausas vegnan tenor plan, avant che l'energia è a fin."],
              ["Midar tranter incumbensas", "Ina incumbensa per runda: damain midadas charas. Mintga midada sforza la [memoria da lavur](/artitgels/memoria-da-lavur) da chargiar l'incumbensa da nov."],
              ["Il temp passa senza ch'ins al remartga", "Il dumber da pomodoros mussa quant ditg ch'ina chaussa dura propi, e planisar daventa pli simpel."],
            ],
          },
          { t: "h3", text: "Tge che la perscrutaziun di davart pausas" },
          {
            t: "p",
            text: "En in studi dal 2011 han Atsunori Ariga ed Alejandro Lleras dà ad ina gruppa in'incumbensa monotona da 50 minutas che pretendeva attenziun permanenta. Per ordinari sa sminuescha la prestaziun en in tal temp. Tar quels che midavan duas giadas per in curt mument ad in'autra incumbensa, **n'è ella betg sa sminuida**. L'explicaziun dals auturs: ina curta pausa lascha il tscharvè «cumenzar da nov» cun la finamira, e l'attenziun na sa consuma betg.",
          },
          {
            t: "p",
            text: "En in studi dal 2023 han Felicitas Biwer e collegas cumpareglià **pausas fixas** sco en questa metoda cun pausas che students fan, cura ch'els vulan. Cun pausas fixas han ils students annunzià **main stancladad, dapli concentraziun e dapli motivaziun** e fatg var la medema quantitad da lavur.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Las datas sustegnan pia l'idea generala, curtas pausas regularas, ma betg las cifras exactas. A la minuta 25 na capita nagut magic.",
          },
        ],
      },
      {
        id: "emprender",
        h2: "Pomodoro per emprender",
        blocks: [
          {
            t: "p",
            text: "Ils emprims che han empruvà quai eran students, ed ella va bain a prà cun l'emprender: ti sesas ditg, tut sviescha ed il pli grev è da cumenzar. Nus n'empermettain betg che ti «emprendas duas giadas pli svelt»: la metoda n'accelerescha betg la chapientscha, ma ta gida a cumenzar pli savens ed a svanir main cun ils patratgs.",
          },
          {
            t: "ul",
            items: [
              "**Planisescha en rundas:** «duas rundas per il chapitel trais, ina per ils exercizis» è pli simpel da tegnair che «emprender biologia».",
              "**Almain ina runda per sa regurdar.** Respunder dumondas or da la memoria gida dapli che leger anc ina giada.",
              "**Fa propi pausa en la pausa.** Novitads sin il telefonin èn era lavur per il tscharvè; intgins pass u in magiel aua fan meglier bain.",
              "**Reparta las rundas per in rom sin plirs dis** empè da las far tuttas en ina saira.",
              "**Il telefonin en in'autra stanza** per questas 25 minutas. La regla la pli simpla cunter distracziuns che funcziuna.",
            ],
          },
          {
            t: "p",
            text: "Quantas rundas per di? In dumber fix na datti betg: blers fan 6 fin 10 per di cun lavur da chau, ma cumenza cun intginas e guarda quantas che ti pos far, senza che la qualitad sa sminuescha.",
          },
        ],
      },
      {
        id: "a-la-lavur",
        h2: "Pomodoro a la lavur",
        blocks: [
          {
            t: "p",
            text: "A la lavur èn interrupziuns il pli grond inimi: messadis, telefons, «mo ina curta dumonda». Ina runda che curra è in motiv valaivel per respunder pir in zic pli tard.",
          },
          {
            t: "compare",
            good: {
              title: "Adattà per",
              items: [
                "Texts, code, analisas, design: lavur profunda vi d'ina incumbensa.",
                "Chaussas che ti spostas adina.",
                "Pitschnas incumbensas ensemen: ina runda per tut ils e-mails.",
              ],
            },
            bad: {
              title: "Betg adattà per",
              items: [
                "Lavur che consista or d'interrupziuns (servetsch a clients, agid).",
                "Lavur profunda dad in'ura u dapli: ina runda pli lunga po ir meglier a prà.",
                "Sesidas e lavur en gruppas.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro u blocs en il chalender? L'in n'excluda betg l'auter. Ils blocs din **tge** che ti fas a tge ura, il timer di **co** che ti lavuras en in bloc.",
          },
        ],
      },
      {
        id: "sbagls",
        h2: "Sbagls frequents e co adattar la metoda",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "I ston esser exactamain 25 minutas.", fact: "25/5 è il standard da Cirillo. A blers va meglier 50/10 u 15/3. Impurtantas èn ina runda fixa ed ina vaira pausa." },
              { myth: "Sursiglir la pausa spargna temp.", fact: "Las pausas fan part da la metoda. Senza ellas daventa l'attenziun gia en la segunda ura flaivla." },
              { myth: "Ina runda interrutta quinta era.", fact: "En la metoda originala na quinta ella betg: ti cumenzas da nov. Uschia mussa il dumbrader tes vair temp da concentraziun." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Intginas persunas dumondan, sche la metoda gidia cun ADHD. Blers chattan rundas cun in timer cumadaivlas, ma dumondas davart ADHD discutas ti il meglier cun ina media, in medi, ina psicologa u in psicolog.",
          },
          {
            t: "cta",
            href: "/tests-cognitivs/tabella-da-schulte",
            title: "Stgauda tia attenziun",
            text: "Ina minuta cun la tabella da Schulte è ina buna moda dad entrar en il modus da lavur avant l'emprima runda.",
            button: "Tar la tabella da Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Tge è la tecnica Pomodoro?",
        a: "Il medem sco la metoda Pomodoro: lavurar 25 minutas vi d'ina incumbensa, far ina pausa da 5 minutas ed ina lunga pausa suenter quatter rundas. Omadus nums vegnan duvrads.",
      },
      {
        q: "Pertge gist 25 minutas?",
        a: "Uschia ha Francesco Cirillo decidì: lung avunda per far progress, curt avunda per ch'i saja simpel da cumenzar. Nagin studi mussa che 25 minutas sajan optimalas: adatta la lunghezza a tai.",
      },
      {
        q: "Quants pomodoros per di?",
        a: "In dumber fix na datti betg. Bleras persunas cuntanschan 6 fin 10 per di cun lavur da chau; cumenza cun intgins e guarda quants che ti pos far, senza che la qualitad sa sminuescha.",
      },
      {
        q: "Tge fa ins en la pausa da 5 minutas?",
        a: "Quai che renovescha l'attenziun: star si, sa stender, far intgins pass, baiver aua, guardar enturn. Cumenzar ina nova incumbensa u svanir en messadis n'è betg ina buna idea.",
      },
      {
        q: "Tge fa ins, sch'ins vegn interrut?",
        a: "Sche quai po spetgar, al noda e turna tar l'incumbensa. Uschiglio ferma la runda, fa quai ch'è necessari e cumenza ina nova.",
      },
      {
        q: "Tge timer è il meglier?",
        a: "In che na disturba betg: in clic per cumenzar, in signal ruassaivel e temps che ti pos adattar. Il timer sin questa pagina fa gist quai, gratuitamain e senza conto.",
      },
      {
        q: "Funcziuna quest timer senza internet?",
        a: "Gea. Cura che la pagina è averta, lavura el en il tab dal navigatur, senza conto. Las preferenzas ed il dumber dad oz restan en tes navigatur.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/tests-cognitivs/tabella-da-schulte", title: "Tabella da Schulte", body: "Chatta ils dumbers en urden, senza prender ils egls dal center." },
      { href: "/gieus-dal-tscharve/test-da-bourdon", title: "Test da Bourdon", body: "Chatta e dumbra ils segns tschertgads: il classicher per l'attenziun persistenta." },
      { href: "/artitgels/memoria-da-lavur", title: "Memoria da lavur", body: "Pertge che midar tranter incumbensas custa attenziun." },
    ],
    published: "2026-12-27",
  },
];
