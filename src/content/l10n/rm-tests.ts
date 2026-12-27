// Ретороманский (rm, Rumantsch Grischun): страницы тестов. 27.12.2026, набор как у af.
// Теста скорости чтения нет: нормы IReST для ретороманского нет (Trauzettel-Klosinski & Dietz 2012).
// Факты и источники — как в EN. Обращение «ti», кавычки «…», 50% слитно, тысячи через ’ (11’430), десятичная запятая.
// Ядра — docs/growth/seo/pages/tests/*.rm.md, решения — STATUS_rm.md (репо приложения).

import type { TestPageContent } from "./index";

const U = "2026-12-27";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const RM_TESTS: TestPageContent[] = [
  // ───────────────────────── Test da memoria ─────────────────────────
  {
    key: "memory-test",
    slug: "test-da-memoria",
    name: "Test da memoria",
    blurb: "Repeta cifras enavant u enavos ubain ina successiun da chaschettas. Quant tegna tia memoria?",
    title: "Test da memoria online: emprova tia memoria curta",
    description:
      "Test da memoria gratuit online: memorisescha cifras enavant, cifras enavos u chaschettas en in giatter e ve a savair quant che tia memoria curta tegna.",
    h1: "Test da memoria online",
    lead:
      "Quantas cifras pos ti tegnair en il chau? Quest test da memoria mussa ina successiun, ti la repetas e la proxima è pli lunga. Tscherna cifras enavant, cifras enavos (in test da la memoria da lavur) u ina successiun da chaschettas en in giatter.",
    sections: [
      {
        id: "tge-mesira",
        h2: "Tge che in test da memoria mesira",
        blocks: [
          {
            t: "p",
            text: "In test da memoria sco quest mesira la **capacitad da tia memoria curta**: la successiun la pli lunga che ti pos repeter senza sbagl, gist suenter l'avair vis. Talas incumbensas tutgan tar las pli veglias da la psicologia: repeter cifras fa part da blers tests cognitivs standardisads, ed il giatter suonda l'idea dal test da blocs da Corsi.",
          },
          {
            t: "table",
            head: ["Varianta", "Tge ch'ella emprova", "Resultat usità da persunas creschidas"],
            rows: [
              ["**Cifras**", "Memoria curta: tegnair e repeter cifras", "var 6 fin 8 cifras"],
              ["**Cifras enavos**", "Memoria da lavur: tegnair e volver", "var 4 fin 6 cifras"],
              ["**Chaschettas en successiun**", "Memoria visuala per lieus e lur urden", "var 5 fin 7 chaschettas"],
            ],
          },
        ],
      },
      {
        id: "co-funcziuna",
        h2: "Uschia funcziuna il test",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Tscherna ina varianta", text: "Cifras, cifras enavos u il giatter. Clicca lura sin «Cumenzar»." },
              { title: "Guarda", text: "Las cifras cumparan ina suenter l'autra; en il giatter s'illumineschan las chaschettas ina suenter l'autra." },
              { title: "Repeta", text: "Scriva las cifras (en urden invers en la varianta enavos) u clicca sin las chaschettas en la medema successiun." },
              { title: "Pli lung", text: "Mintga resposta correcta agiuntescha in element. In sbagl? Ti survegns in'ulteriura emprova cun la medema lunghezza." },
              { title: "Tes resultat", text: "Dus sbagls in suenter l'auter fineschan il test. I quinta la successiun la pli lunga che ti has repetì senza sbagl." },
            ],
          },
        ],
      },
      {
        id: "resultat",
        h2: "Tge che tes resultat signifitga",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "la stimaziun classica da Miller per cifras enavant" },
              { value: "3–5", label: "unitads a medem temp tenor perscrutaziuns pli novas" },
              { value: "5–6", label: "chaschettas en il test da Corsi tar persunas creschidas saunas" },
            ],
          },
          {
            t: "p",
            text: "Durant decennis è la furmla da George Miller, «set plus u minus dus», stada la mesira, ed effectivamain repetan las bleras persunas creschidas 6 fin 8 cifras enavant. Perscrutaziuns pli novas han mussà ch'il vair limit è pli bass, tar **3 fin 5 unitads**: nus cuntanschain set, perquai che nus repetain las cifras en il chau e las furmain a gruppas. In numer da telefon sco «081 555 12 34» tegnain nus endament gist en questas gruppas.",
          },
          {
            t: "p",
            text: "Enavos è la successiun per ordinari in fin trais elements pli curta: volver l'urden dovra plaz. En il giatter è il resultat in zic pli bass che cun cifras.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online varieschan ils resultats dapli ch'en in labor: distracziuns, la grondezza dal visur e la moda da cliccar giogan ina rolla. Fa il test pliras giadas. Il pli util è tes agen svilup, per exempel sch'i va meglier la damaun u suenter ina buna notg.",
          },
        ],
      },
      {
        id: "memoria-curta",
        h2: "Memoria curta: uschia tegnas ti endament successiuns lungas",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Furma gruppas", text: "Metta ensemen duas u trais cifras, uschespert ch'ellas cumparan. Sis cifras daventan trais dumbers da duas cifras, sco en in numer da telefon." },
              { title: "Repeta en il chau", text: "Ina repetiziun ritmica en il chau mantegna la successiun frestga fin che ti respundas." },
              { title: "Vesa furmas en il giatter", text: "Suonda la via che las chaschettas dissegnan, betg mintga chaschetta per sasez: ina lingia, in ziczac, in chantun." },
              { title: "Enavos: volva dalunga", text: "Metta mintga nova cifra davant la successiun che ti has gia: a la fin è la successiun inversa pronta." },
            ],
          },
          {
            t: "p",
            text: "La differenza tranter la memoria curta e la [memoria da lavur](/artitgels/memoria-da-lavur) declerain nus en in agen artitgel.",
          },
        ],
      },
      {
        id: "trenar",
        h2: "Po ins trenar la capacitad da la memoria?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "cifras: il resultat d'in student suenter passa 200 uras exercizi" },
              { value: "≈ 6", label: "bustabs: qua n'è ses resultat betg sa midà" },
            ],
          },
          {
            t: "p",
            text: "En in studi enconuschent ha in student transfurmà gruppas da cifras en temps da cursa ch'el enconuscheva bain. Ses resultat per cifras è creschì enormamain, quel per bustabs è restà il medem. La perscrutaziun davart il trenament dal tscharvè mussa il medem maletg: il progress è real, **ma el vala surtut per quai che ti has exercità**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "I dat in test per la memoria fotografica.",
                fact: "Cumprovas persvadentas per ina vaira memoria fotografica tar persunas creschidas mancan quasi dal tut. Persunas cun ina memoria extraordinaria dovran bunamain adina tecnicas exercitadas.",
              },
            ],
          },
          {
            t: "p",
            text: "Per l'attenziun pos ti empruvar la [tabella da Schulte](/tests-cognitivs/tabella-da-schulte); quant bain che ti resistas a distracziuns mussa il [test da Stroop](/tests-cognitivs/test-da-stroop). Tge che gida propi, legias ti en l'artitgel [co meglierar la memoria](/artitgels/meglierar-la-memoria).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Tge è in bun resultat en in test da memoria?",
        a: "Las bleras persunas creschidas repetan 6 fin 8 cifras enavant e 4 fin 6 enavos. En il giatter èn quai per ordinari 5 fin 7 chaschettas. Sien, stress ed attenziun influenzeschan il resultat: fa il test pliras giadas e guarda sin tes nivel usità, betg sin ina suletta emprova.",
      },
      {
        q: "Tge è la differenza tranter memoria curta e memoria da lavur?",
        a: "La memoria curta tegna infurmaziuns per intginas secundas, per exempel in numer da telefon che ti has gist udì. La memoria da lavur lascha era lavurar cun ellas: volver, colliar, quintar. Cifras enavant èn memoria curta, cifras enavos memoria da lavur.",
      },
      {
        q: "È quai in test per la demenza?",
        a: "Na. Quai è in curt exercizi per plaschair, betg in test medicinal, ed in resultat pli flaivel in di na di quasi nagut. Sche midadas en tia memoria u en quella d'ina persuna datiers ta fan quitads, discurra cun ina media u in medi: i dat instruments renconuschids per l'examinar.",
      },
      {
        q: "Datti in test per la memoria fotografica?",
        a: "Betg propi: cumprovas per ina vaira memoria fotografica tar persunas creschidas mancan quasi dal tut. Ina memoria da maletgs fitg viva (memoria eidetica) è vegnida descritta tar singuls uffants, ma darar tar creschids. Tgi che ha ina memoria extraordinaria sa basa sin tecnicas exercitadas, betg sin ina «camera en il chau».",
      },
      {
        q: "Poss jau augmentar la capacitad da mia memoria?",
        a: "Cun exercizi ed ina tecnica gea, ma surtut per il material che ti exerciteschas. En in studi enconuschent ha in student augmentà en passa 200 uras ses resultat per cifras da var 7 sin 80, cun las gruppar en temps da cursa. Per bustabs è el restà tar var 6.",
      },
      {
        q: "Pertge èn cifras pli simplas ch'il giatter?",
        a: "Cifras po ins repeter tgunschamain en il chau. Chaschettas en in giatter èn grevas da descriver cun pleds e pretendan dapli da la memoria visuala e spaziala. Bleras persunas èn cleramain meglras en ina da las duas variantas.",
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
      title: "Trenescha tia memoria intginas minutas per di",
      body: "Brainura ha gieus da memoria cun chartas e chaschettas che creschan cun tai, plus 26 auters gieus curts per concentraziun, sveltezza e logica. Senza reclama.",
    },
    updated: U,
  },

  // ───────────────────────── Test da reacziun ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "test-da-reacziun",
    name: "Test da reacziun",
    blurb: "Clicca cura ch'il champ daventa verd. Tschintg emprovas, tia media en millisecundas.",
    title: "Test da reacziun online: mesira tes temp da reacziun",
    description:
      "Test da reacziun gratuit online: clicca cura ch'il champ daventa verd e mesira tes temp da reacziun en ms. Tge ch'è normal e tge che influenzescha il resultat.",
    h1: "Test da reacziun online",
    lead:
      "Spetga fin ch'il champ daventa verd e clicca lura uschè svelt sco pussaivel (u tutga il visur u smatga la tasta da spazi). Suenter tschintg emprovas ta mussa quest test da reacziun tes temp da reacziun mesaun en millisecundas. Gratuit e senza registraziun.",
    sections: [
      {
        id: "co-funcziuna",
        h2: "Test da reacziun: uschia funcziuna el",
        blocks: [
          { t: "p", text: "Quai è in test da la **reacziun simpla**: in signal, ina resposta." },
          {
            t: "steps",
            items: [
              { title: "Cumenza", text: "Clicca sin il champ: el daventa cotschen." },
              { title: "Spetga", text: "Tranter 1,5 e 4,5 secundas: il mument na pos ti betg prevesair." },
              { title: "Clicca sin verd", text: "Il temp cumenza cura ch'il champ daventa verd e sa ferma cun tes clic." },
              { title: "Tschintg giadas", text: "Ti vesas mintga temp, l'emprova la pli svelta e la pli plauna e la media." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Guarda sin la **media**, betg sin singuls clics: in clic cun fortuna na di nagut, tschintg emprovas guliveschan la casualitad. Tia meglra media vegn memorisada en quest navigatur.",
          },
        ],
      },
      {
        id: "normal",
        h2: "Temp da reacziun dals umans: tge è normal?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "sin glisch, en il labor" },
              { value: "≈ 160 ms", label: "sin in tun, en il labor" },
              { value: "250–350 ms", label: "usità en tests en il navigatur" },
            ],
          },
          {
            t: "p",
            text: "Il temp da reacziun dals umans vegn mesirà dapi passa 150 onns. Survistas da studis da labor inditgeschan per studentas e students var 190 ms sin glisch e 160 ms sin in tun, mesirà cun apparats che n'agiunteschan quasi nagin retard.",
          },
          {
            t: "p",
            text: "In test online mussa adina dapli. In visur da 60 Hz dissegna mo mintga 16,7 ms in nov maletg, il navigatur dovra in mument per mussar il verd, e la mieur, la tastatura e surtut in visur tactil agiunteschan lur agen retard. Tar la medema persuna po la differenza tranter dus apparats esser 30 fin 60 ms.",
          },
          {
            t: "table",
            head: ["Media en quest test", "Tge che quai signifitga per ordinari"],
            rows: [
              ["Sut 200 ms", "Fitg svelt, u apparats fitg svelts (mieur cun cabel, visur cun auta frequenza)"],
              ["200–250 ms", "Reacziun svelta"],
              ["250–350 ms", "Il champ usità en tests en il navigatur"],
              ["Sur 350 ms", "Pli plaun ch'usità: savens il telefonin, stancladad u distracziun"],
            ],
            note: "In'orientaziun, betg ina norma. Il test na remplazza betg in examen medicinal: il resultat na di nagut davart tia sanadad.",
          },
        ],
      },
      {
        id: "glisch-tun",
        h2: "Glisch u tun: tge è pli svelt?",
        blocks: [
          {
            t: "p",
            text: "Nus reagin pli svelt sin in tun che sin glisch: en il labor var 160 ms empè da 190 ms. In test cun in signal acustic dat pia adina meglras cifras ch'in test visual, e resultats da different tests na po ins betg cumparegliar directamain.",
          },
          {
            t: "p",
            text: "Qua è il signal visual: il champ mida la colur. Perquai giogan era il visur, la distanza e la glisch en la stanza ina rolla.",
          },
        ],
      },
      {
        id: "facturs",
        h2: "Tge influenzescha il temp da reacziun?",
        blocks: [
          {
            t: "table",
            head: ["Factur", "Effect"],
            rows: [
              ["**Sien**", "Mancanza da sien fa las reacziuns pli plaunas e pli irregularas e chaschuna largias en l'attenziun."],
              ["**Vegliadetgna**", "In'analisa da millis persunas creschidas en Gronda Britannia ha mussà che la reacziun simpla daventa plaunsieu pli plauna cun la vegliadetgna e che las differenzas tranter las persunas creschan."],
              ["**Attenziun**", "Patratgs che svieschan, in telefonin che vibrescha u ina seria lunga custan millisecundas."],
              ["**Sa stgaudar**", "Las emprimas emprovas d'ina seria èn per ordinari las pli plaunas."],
              ["**Apparat**", "La frequenza dal visur, il retard da la mieur e la chargia dal navigatur."],
            ],
          },
        ],
      },
      {
        id: "simpel-tscherna",
        h2: "Reacziun simpla e reacziun cun tscherna",
        blocks: [
          {
            t: "table",
            head: ["Incumbensa", "Tge ch'il tscharvè sto far", "Exempel"],
            rows: [
              ["**Simpla**", "Percepir in signal e dar ina resposta", "Quest test"],
              ["**Cun tscherna**", "Tscherner ina da pliras respostas: il temp da decider crescha cun il dumber da pussaivladads (lescha da Hick, 1952)", "Ina tasta per mintga colur"],
              ["**Cun interferenza**", "En pli supprimer ina reacziun automatica e faussa", "[Test da Stroop](/tests-cognitivs/test-da-stroop)"],
            ],
          },
        ],
      },
      {
        id: "resultat-fidabel",
        h2: "Uschia survegns ti in resultat fidabel",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Ta prepara", text: "Tegna il det sin il buttun da la mieur, sin il visur u sin la tasta da spazi." },
              { title: "Distgargia il computer", text: "Serra tabs grevs e deactivescha il modus da spargnar energia." },
              { title: "Ta stgauda", text: "Fa ina seria d'emprova e quinta pir las duas u trais proximas." },
              { title: "Cumpareglia gist", text: "Mo cun tes agens resultats, sin il medem apparat." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "E la reacziun en l'auto?",
            text: "Per calcular la distanza da fermada vegn savens supponì in temp da reacziun dad ina secunda. Quai na cuntradi betg a las 250 ms en quest test: al volant stos ti l'emprim vesair in privel nunspetgà, al enconuscher, decider da franar e mover il pe. Qua spetgas ti in signal enconuschent cun il det pront.",
          },
        ],
      },
      {
        id: "trenar",
        h2: "Po ins trenar la reacziun?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Tgi che trenescha la reacziun en in gieu daventa pli svelt dapertut.",
                fact: "Ti daventas pli svelt en l'incumbensa che ti exerciteschas. Cumprovas per in effect sin tut autras abilitads en la vita da mintgadi èn bler pli raras.",
              },
            ],
          },
          {
            t: "p",
            text: "Ina basa fidada per ina reacziun svelta èn sien, moviment regular e damain distracziuns. Sche talas sfidas ta plaschan: Brainura ha in gieu da reflex e 27 auters gieus curts per memoria, concentraziun, sveltezza e logica; la difficultad s'adatta a tai.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Tge è in bun temp da reacziun?",
        a: "En in test en il navigatur sco quest vala ina media sut 250 ms sco svelta, e bleras persunas èn tranter 250 e 350 ms. Tes apparat agiuntescha ses agen retard. La cifra è pia il pli utila per cumparegliar tes agens resultats sin il medem visur.",
      },
      {
        q: "Tge è il temp da reacziun mesaun dals umans?",
        a: "En studis da labor cun apparats spezials cuntanschan giuvens creschids var 190–250 ms tar ina reacziun visuala simpla; sin in tun èn els per ordinari in zic pli svelts. En tests en il navigatur èn las valurs pli autas pervia dal retard dal visur e da la mieur.",
      },
      {
        q: "Quant svelts èn pilots da la furmla 1?",
        a: "Per la partenza vegnan savens numnads temps enturn u sut 200 ms, ma els vegnan mesirads cun apparats spezials e tar persunas trenadas. Cumparegliar quai cun in test en il navigatur, cun il retard d'in telefonin u d'ina mieur, na fiss betg gist.",
      },
      {
        q: "Pertge sun jau pli plaun sin il telefonin?",
        a: "In visur tactil agiuntescha retard tranter la midada da colur ed il mument che tes tutg vegn registrà. Las valurs las pli bassas cuntanschas ti vi d'in computer cun ina mieur cun cabel ed in visur cun auta frequenza.",
      },
      {
        q: "Daventa ins pli plaun cun la vegliadetgna?",
        a: "En media gea. Gronds studis mussan che la reacziun simpla daventa plaunsieu pli plauna en la vita creschida, pli cleramain en auta vegliadetgna, e che las differenzas tranter las persunas èn grondas.",
      },
      {
        q: "Tge capita sch'ins clicca memia baud?",
        a: "L'emprova na quinta betg e la runda vegn repetida. Il temp da spetga è casual (1,5 fin 4,5 secundas): perquai na gida sminar nagut.",
      },
      {
        q: "Pertge è ina reacziun sut 0,1 secundas ina partenza faussa en l'atletica?",
        a: "Tenor las reglas da l'atletica vala ina reacziun pli svelta che 0,100 s sin il tir da partenza sco partenza faussa: ins suppona ch'ina vaira reacziun sin in tun na possia betg esser uschè svelta e che la persuna saja partida avant il tir.",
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
      title: "Trenescha tias reacziuns mintga di",
      body: "Brainura ha in gieu da reflex e 27 auters gieus curts per memoria, concentraziun e logica. Tschintg minutas per di, senza reclama.",
    },
    updated: U,
  },

  // ───────────────────────── Test da Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "test-da-stroop",
    name: "Test da Stroop",
    blurb: "Tscherna la colur dals bustabs, betg il pled. Mesira tes effect da Stroop.",
    title: "Test da Stroop online: mesira tes effect da Stroop",
    description:
      "Fa il test da Stroop online: tscherna la colur dals bustabs, betg il pled. Tes effect da Stroop en millisecundas e pertge che la lectura disturba.",
    h1: "Test da Stroop online",
    lead:
      "In num d'ina colur è scrit en bustabs colurads. Clicca sin **la colur dals bustabs**, betg sin quai che ti legias. Il test da Stroop para simpel, fin ch'il pled e la colur sa cuntradin.",
    sections: [
      {
        id: "co-funcziuna",
        h2: "Test da Stroop: uschia funcziuna el cun pleds e colurs",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "pleds, in suenter l'auter" },
              { value: "4", label: "colurs: cotschen, verd, blau, mellen" },
              { value: "½", label: "dals pleds correspunda a la colur" },
            ],
          },
          {
            t: "p",
            text: "Tar la mesadad dals pleds van significaziun e colur a prà (**adattà**), tar l'autra mesadad betg (**betg adattà**). Clicca sin il buttun cun la colur dals bustabs u smatga C, V, B u M sin la tastatura.",
          },
          {
            t: "table",
            caption: "Tes resultat",
            head: ["Valur", "Significaziun"],
            rows: [
              ["Adattà", "Temp mesaun per pleds che correspundan a la colur"],
              ["Betg adattà", "Temp mesaun per pleds che na correspundan betg"],
              ["**Effect da Stroop**", "La differenza: il pretsch da l'interferenza"],
              ["Precisiun", "Procent da respostas correctas; mo quellas quintan per ils temps"],
            ],
          },
        ],
      },
      {
        id: "exempel",
        h2: "Uschia legias ti il resultat: in exempel",
        blocks: [
          {
            t: "table",
            caption: "Exempel (cifras inventadas)",
            head: ["Valur", "Cifra", "Significaziun"],
            rows: [
              ["Adattà", "640 ms", "Svelt: pled e colur din il medem"],
              ["Betg adattà", "780 ms", "Pli plaun: il pled disturba"],
              ["**Effect da Stroop**", "140 ms", "780 − 640: il pretsch da l'interferenza"],
              ["Precisiun", "96%", "Quasi senza sbagls: ils temps èn cumparegliabels"],
            ],
            note: "In exempel inventà per declerar. Tias valurs dependan da l'apparat, da l'ura dal di e da la stancladad: cumpareglia mo tias atgnas emprovas.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Il test na mesira betg l'intelligenza e na diagnostitgescha nagut. El mussa mo quant fitg che la lectura automatica ta disturba en gist questa incumbensa.",
          },
        ],
      },
      {
        id: "effect-da-stroop",
        h2: "Pertge ch'igl è uschè grev: l'effect da Stroop",
        blocks: [
          {
            t: "p",
            text: "Tgi che legia bain, legia automaticamain: ti na pos betg guardar in pled enconuschent senza al leger. Numnar ina colur è percunter in pass conscient. Sche las duas vias mainan a differentas respostas, sa cuntradin il pled legì e la colur che ti duessas numnar, e schliar quest conflict dovra temp. Gist uschia ta sentas ti, sch'il pled «COTSCHEN» è scrit en blau.",
          },
          {
            t: "table",
            head: ["Explicaziun", "Idea"],
            rows: [
              ["**Sveltezza d'elavuraziun**", "Pleds vegnan elavurads pli svelt che colurs ed arrivan pli baud"],
              ["**Automatissem**", "Leger dovra damain attenziun che numnar ina colur e capita da sasez"],
              ["**Models moderns**", "Collian omaduas ideas: la via pli ferma e pli exercitada disturba, fin che l'attenziun la ferma"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "L'experiment original dal 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "pleds sin mintga charta en l'experiment da Stroop" },
              { value: "≈ 74%", label: "dapli temp cun conflict che cun quadrats colurads" },
              { value: "≈ 400", label: "studis davart l'effect en ina survista dal 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop ha cumpareglià quant svelt ch'ils participants numnan la colur da pleds che cuntradin ad ella e la colur da simpels quadrats. Leger ils pleds dad aut n'è percunter strusch vegnì influenzà da la colur dals bustabs. Questa **asimmetria** è il cor da l'effect: il process automatic disturba quel controllà, betg enavos.",
          },
        ],
      },
      {
        id: "diever",
        h2: "Per tge vegn duvrada questa incumbensa?",
        blocks: [
          {
            t: "p",
            text: "Ella isolescha l'abilitad da supprimer ina ferma disa ed è daventada ina mesira da standard per l'**inhibiziun**, ina da las funcziuns executivas las pli impurtantas, ensemen cun la memoria da lavur e la flexibilitad cognitiva. Variantas vegnan duvradas en la perscrutaziun davart:",
          },
          { t: "ul", items: ["attenziun", "vegliadetgna", "stancladad", "bilinguitad"] },
          {
            t: "callout",
            kind: "warning",
            text: "Spezialistas e spezialists dovran versiuns standardisadas sco part d'in examen pli vast. In test online n'examinescha nagut, ma el è ina moda palpabla da sentir co che l'attenziun lavura.",
          },
        ],
      },
      {
        id: "variantas",
        h2: "Variantas da l'incumbensa",
        blocks: [
          {
            t: "table",
            head: ["Varianta", "Incumbensa"],
            rows: [
              ["**Emoziunala**", "Numnar la colur da pleds cun chargia emoziunala; ils retards mussan tge che attira l'attenziun"],
              ["**Numerica**", "Tscherner la cifra ch'è stampada pli gronda, era sche sia valur è pli pitschna"],
              ["**Spaziala**", "Reagir sin la direcziun d'ina frizza u sin in pled sco «SANESTRA» en il lieu fauss"],
              ["**Inversa**", "Leger il pled ed ignorar la colur: bler pli simpel, la medema asimmetria sco en il test original"],
            ],
          },
        ],
      },
      {
        id: "meglierar",
        h2: "Uschia megliereschas ti tes resultat",
        blocks: [
          {
            t: "p",
            text: "Cun exercizi sa sminuescha per ordinari la differenza tranter pleds adattads e betg adattads. Dus trics gidan bleras persunas:",
          },
          {
            t: "ul",
            items: [
              "**Lascha loma l'egliada**, uschia che ti vesas la macla da colur e betg il pled.",
              "**Numna la colur en il chau** avant ch'il pled possia «sa zuppar» tranteren.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Sveltezza e precisiun van a cuntrapais: observa omaduas. In pitschen effect cun blers sbagls n'è betg il meglier resultat.",
          },
          {
            t: "p",
            text: "Emprova era la [tabella da Schulte](/tests-cognitivs/tabella-da-schulte) per la tschertga visuala u il [test da reacziun](/tests-cognitivs/test-da-reacziun) per la pura sveltezza. En l'app Brainura è l'incumbensa da Stroop in da 28 gieus curts, cun nivels che s'adattan a tai.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Tge è l'effect da Stroop?",
        a: "Il retard che resulta, sche la significaziun d'in pled cuntradi a la colur en la quala el è scrit. Numnar la colur dal pled «COTSCHEN» en bustabs blaus dovra dapli temp e chaschuna dapli sbagls ch'in pled che correspunda a sia colur.",
      },
      {
        q: "Tge è in test da Stroop?",
        a: "In'incumbensa, en la quala ti numnas u cliccas uschè svelt sco pussaivel la colur dals bustabs ed ignoreschas la significaziun dals pleds. Ella mesira surtut l'abilitad da supprimer ina reacziun automatica (leger) en favur da quai che vegn dumandà (numnar la colur): l'inhibiziun, ina da las funcziuns executivas.",
      },
      {
        q: "Tge è in bun resultat?",
        a: "Bunamain tuttas persunas èn pli plaunas tar pleds betg adattads: ina differenza positiva è pia normala. Ina pitschna differenza cun auta precisiun signifitga che ti controlleschas bain l'interferenza. Ils resultats varieschan: cumpareglia pliras emprovas sin il medem apparat.",
      },
      {
        q: "Tgi ha scuvert l'effect da Stroop?",
        a: "Il psicolog american John Ridley Stroop ha publitgà ils experiments classics l'onn 1935 en sia dissertaziun. Ch'i dovra dapli temp per numnar colurs che per leger pleds era gia enconuschent, ma Stroop ha mussà quant fitg che pleds cuntradictorics retardeschan.",
      },
      {
        q: "Datti il test da Stroop per rumantsch?",
        a: "Gea, quest qua: pleds, buttuns ed explicaziuns èn en rumantsch grischun e las colurs èn cotschen, verd, blau e mellen. Sin la tastatura dovras ti ils emprims bustabs: C, V, B e M.",
      },
      {
        q: "Poss jau far il test, sche jau na ves betg bain las colurs?",
        a: "Ti pos empruvar. Sch'igl è grev per tai da differenziar intginas da las quatter colurs, mesira il resultat dentant tia percepziun da las colurs e betg l'effect da Stroop. Per segirezza stattan ils nums da las colurs sin ils buttuns.",
      },
      {
        q: "È quai in test medicinal u diagnostic?",
        a: "Na. Spezialistas e spezialists dovran versiuns standardisadas da l'incumbensa sco part d'in examen pli vast. Questa versiun online è per plaschair ed exercizi, ed il resultat na di nagut davart tia sanadad.",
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
      title: "Pleds e colurs mintga di",
      body: "Il gieu da Stroop en Brainura daventa pli grev en tes agen tempo, e 27 auters gieus curts per memoria, concentraziun e logica ta spetgan. Senza reclama.",
    },
    updated: U,
  },

  // ───────────────────────── Tabella da Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "tabella-da-schulte",
    name: "Tabella da Schulte",
    blurb: "Chatta ils dumbers dad 1 fin 25 en urden. In exercizi classic per attenziun e tschertga visuala.",
    title: "Tabella da Schulte online: exercizi per l'attenziun",
    description:
      "Tabella da Schulte (Schulte-Tabelle) online: chatta ils dumbers en urden en tabellas da 3×3 fin 7×7 e mesira tes temp. Cun explicaziun e plan per l'emna.",
    h1: "Tabella da Schulte online",
    lead:
      "Chatta ils dumbers dad 1 fin 25 en urden, uschè svelt sco pussaivel: tscherna ina tabella da Schulte, clicca sin «Cumenzar» e lura sin in dumber suenter l'auter. Sbagls vegnan dumbrads, ma na ferman betg il temp.",
    sections: [
      {
        id: "tge-e-quai",
        h2: "Tge è ina tabella da Schulte?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "la tabella classica, dumbers dad 1 fin 25" },
              { value: "3×3 – 7×7", label: "las grondezzas sin questa pagina" },
              { value: "≈ 5 min.", label: "per di bastan dal tut" },
            ],
          },
          {
            t: "p",
            text: "In quadrat cun dumbers en urden casual: l'incumbensa è da chattar els en urden creschent. La tabella ha il num dal psichiater tudestg Walter Schulte (per tudestg: Schulte-Tabelle) e serviva oriundamain ad observar l'attenziun: quant svelt ch'ina persuna entra en l'incumbensa, sch'ella mantegna il tempo e cura che la stancladad cumenza.",
          },
          {
            t: "p",
            text: "Oz vegn la tabella duvrada surtut per s'exercitar: en curs da lectura svelta duai ella gidar ils egls a vesair dapli a medem temp, e bleras persunas la dovran simplamain per stgaudar l'attenziun avant la lavur u l'emprender.",
          },
        ],
      },
      {
        id: "pass-per-pass",
        h2: "La tabella da Schulte pass per pass",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Tscherna ina tabella", text: "A l'entschatta bastan 3×3 u 4×4; la classica è 5×5." },
              { title: "Clicca sin «Cumenzar»", text: "Ils dumbers cumparan ed il temp cumenza a currer." },
              { title: "Clicca en urden", text: "L'emprim 1, lura 2, 3 ed uschia vinavant fin a l'ultim. Dumbers chattads vegnan pli pallids." },
              { title: "Guarda il resultat", text: "Tar l'ultim dumber sa ferma il temp e ti vesas tes temp e tes sbagls." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Ils egls en il center",
            text: "En tabellas cun in dumber pèr da chaschettas per vart (4×4, 6×6) mussa in pitschen punct cotschen il center, en las autras è quai la chaschetta da mez. Lascha là ils egls e tschertga il proxim dumber cun la vesida periferica, empè dad ir da chaschetta tar chaschetta.",
          },
        ],
      },
      {
        id: "plan",
        h2: "Uschia t'exerciteschas ti: in simpel plan per l'emna",
        blocks: [
          {
            t: "table",
            head: ["Di", "Tge far", "Pertge"],
            rows: [
              ["1–2", "Duas fin trais tabellas 4×4 senza prescha", "Chattar il ritmus: center, egliada, urden"],
              ["3–4", "Trais tabellas 5×5", "Il format classic, tes emprim record"],
              ["5", "Ina 5×5 ed ina 6×6", "Controllar sch'il progress è casual"],
              ["6–7", "Trais fin tschintg tabellas 5×5, cura ch'i va bain per tai", "Cumparegliar damaun e saira"],
            ],
            note: "In exempel, betg ina regla: la regularitad è pli impurtanta ch'il dumber da tabellas.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Sbagls frequents",
            text: "Currer suenter il temp a donn da la precisiun, fixar mintga singul dumber empè da duvrar la vesida periferica, e cuntinuar era sche la stancladad sbassa gia il resultat.",
          },
        ],
      },
      {
        id: "vesida-periferica",
        h2: "Vesida periferica: exercizis per daventar pli svelt",
        blocks: [
          {
            t: "ul",
            items: [
              "**Lascha loma l'egliada.** Siglir da chaschetta tar chaschetta è plaun; in'egliada ruassaivla sin il center ta gida a vesair dumbers a l'ur.",
              "**Guarda l'emprim l'entira tabella.** Lascha ir ils egls sur tut las chaschettas avant che tschertgar l'1: intginas posiziuns restan da sasez endament.",
              "**Mantegna in tempo regular.** Prescha maina a sbagls ed a tschertgar dumbers che ti has gia cliccà. L'emprim la precisiun, la sveltezza vegn da sasez.",
              "**Prenda ina tabella pli gronda, sch'i daventa simpel.** Sche 5×5 va bain, emprova 6×6 e 7×7.",
              "**Chala uschè ditg che ti ta megliereschas.** Trais fin tschintg tabellas bastan; sch'il temp daventa puspè pli lung, è quai in segn da far ina pausa.",
            ],
          },
          {
            t: "p",
            text: "Sche ti t'exerciteschas per [leger pli svelt](/artitgels/leger-pli-svelt), legia era tge che la perscrutaziun di: la vesida periferica ha limits che l'exercizi na sposta betg.",
          },
        ],
      },
      {
        id: "cotschen-nair",
        h2: "La tabella cotschna e naira da Gorbov ed autras variantas",
        blocks: [
          {
            t: "table",
            head: ["Varianta", "Uschia funcziuna ella", "Tge ch'ella agiuntescha"],
            rows: [
              ["**Bustabs**", "L'alfabet empè da dumbers", "In nov urden per la tschertga"],
              ["**Enavos**", "Da 25 fin ad 1", "Rumpa la disa da dumbrar enavant"],
              ["**Tabella cotschna e naira** (Gorbov-Schulte)", "Dumbers en duas colurs: nair creschent, cotschen descendent, adina alternond", "Midar l'attenziun tranter duas incumbensas"],
            ],
          },
          {
            t: "p",
            text: "La tabella da Gorbov vala sco bler pli greva che quella normala: ti suondas duas successiuns a medem temp, e quai è per sasez in exercizi d'attenziun flexibla. Las variantas valan la paina cura che la classica è daventada simpla.",
          },
        ],
      },
      {
        id: "avantatgs",
        h2: "Tge che l'exercizi porta e tge betg",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Porta",
              items: ["Ina tschertga adina pli svelta en la tabella", "Ina curta preparaziun onesta per l'attenziun", "Ina moda da vesair co che sien e stancladad influenzeschan tia concentraziun"],
            },
            bad: {
              title: "Na porta betg (tenor las datas actualas)",
              items: ["Ina lectura bler pli svelta cun la medema chapientscha", "Dapli attenziun en la vita da mintgadi, ordaifer la tabella"],
            },
          },
          {
            t: "p",
            text: "Ina survista da la perscrutaziun da la lectura mussa ch'exercizis per ils egls na fan betg leger bler pli svelt senza perder chapientscha. Ed ina survista davart il trenament dal tscharvè ha constatà ch'il progress resta surtut en l'incumbensa exercitada. Prenda pia la tabella da Schulte sco exercizi d'attenziun, betg sco scursanida per leger pli svelt.",
          },
          {
            t: "cta",
            href: "/tests-cognitivs/test-da-stroop",
            title: "In ulteriur exercizi per l'attenziun",
            text: "Il test da Stroop: tscherna la colur dals bustabs, betg il pled, e senta co che la lectura automatica disturba.",
            button: "Tar il test",
          },
          {
            t: "p",
            text: "La pura sveltezza mesiras ti cun il [test da reacziun](/tests-cognitivs/test-da-reacziun).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Tge è ina tabella da Schulte?",
        a: "Ina tabella quadratica (classica: 5×5) cun ils dumbers dad 1 fin 25 en urden casual. Ti als stos chattar en urden creschent, uschè svelt sco pussaivel. La tabella vegn duvrada per exercitar l'attenziun, la tschertga visuala e la vesida periferica.",
      },
      {
        q: "Tge trenescha ella?",
        a: "Surtut la tschertga visuala e l'attenziun persistenta: ti emprendas a chattar svelt il dretg dumber tranter blers sumegliants. Savens vegn ditg che la tabella schlargia il champ visual, ma datas persvadentas mancan. Pli onest èsi da discurrer d'in exercizi en gist questa incumbensa.",
      },
      {
        q: "Tge è in bun temp per ina tabella 5×5?",
        a: "Per versiuns online na datti betg ina norma cuminaivla: il temp dependa da l'apparat, da la grondezza da la tabella e da la moda da cliccar. En las emprimas rundas sa meglierescha il resultat per ordinari svelt; guarda pia sin tes agen record.",
      },
      {
        q: "Quant duess ins s'exercitar per di?",
        a: "Intginas tabellas, var 5 minutas per di, bastan. Curtas sessiuns regularas gidan dapli ch'ina lunga, e cura che la stancladad cumenza, na sa meglierescha il temp betg pli.",
      },
      {
        q: "Gida la tabella da leger pli svelt?",
        a: "En curs da lectura svelta vegn ella duvrada, per ch'ils egls vesian dapli a medem temp. Perscrutadras e perscrutaders da la lectura èn sceptics: la tabella suletta na fa betg leger pli svelt cun la medema chapientscha. Ella è in exercizi d'attenziun.",
      },
      {
        q: "Duess jau mover ils egls u guardar sin il center?",
        a: "Il cussegl classic è da tegnair ils egls datiers dal center e da chattar ils dumbers cun la vesida periferica. Cumenza cun tschertgar libramain ed emprova da fixar il center, cura che ti daventas pli svelt.",
      },
      {
        q: "Tge è la tabella cotschna e naira?",
        a: "Ina varianta pli greva (Gorbov-Schulte) cun dumbers en duas colurs. Ti mussas alternond ils dumbers nairs en urden creschent ed ils dumbers cotschens en urden descendent e midas pia adina tranter duas incumbensas.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Dumbers en urden, mintga di",
      body: "Las tabellas da Schulte en Brainura creschan cun tai da nivel tar nivel, ensemen cun 27 auters gieus curts per memoria, concentraziun e logica. Senza reclama.",
    },
    updated: U,
  },
];
