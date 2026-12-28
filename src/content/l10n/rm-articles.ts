// Ретороманский (rm, Rumantsch Grischun): статьи, часть 1 — «leger pli svelt» и «meglierar la memoria». 27.12.2026.
// Факты и источники — как в EN. Статьи о средней скорости чтения нет: нормы IReST для rm нет (STATUS_rm.md).

import type { Article } from "../articles";

const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const RAYNER_1998 = {
  text: "Rayner, K. (1998). Eye movements in reading and information processing: 20 years of research. Psychological Bulletin, 124(3), 372–422.",
  url: "https://doi.org/10.1037/0033-2909.124.3.372",
};
const BRYSBAERT_2019 = {
  text: "Brysbaert, M. (2019). How many words do we read per minute? A review and meta-analysis of reading rate. Journal of Memory and Language, 109, 104047.",
  url: "https://doi.org/10.1016/j.jml.2019.104047",
};

export const RM_ARTICLES: Article[] = [
  // ───────────────────────── Leger pli svelt ─────────────────────────
  {
    key: "speed-reading",
    slug: "leger-pli-svelt",
    name: "Leger pli svelt",
    blurb: "Funcziuna la lectura svelta? Tge che la perscrutaziun di e co ch'ins legia propi pli svelt.",
    title: "Leger pli svelt: tecnicas, exercizis e tge che gida",
    description:
      "Leger pli svelt senza chapir damain: tge che la perscrutaziun di davart las tecnicas da la lectura svelta (speed reading) e tge che gida propi.",
    h1: "Leger pli svelt: tge che gida propi",
    cluster: "leger pli svelt · lectura svelta · speed reading",
    lead:
      "Leger pli svelt è pussaivel, ma damain che la lectura svelta empermetta: cun exercizi legias ti in zic pli svelt, pliras giadas pli svelt dentant mo a donn da la chapientscha. Qua legias ti pertge, tge tecnicas che la perscrutaziun ha examinà e tge che gida propi.",
    takeaways: [
      "Ils egls na glischnan betg per lung da la lingia, els **siglian e sa ferman**; ti legias en las fermadas, mintgamai var in quart d'ina secunda lungas.",
      "Cler vesas ti mo ina pitschna fanestra: var **14–15 bustabs** a dretga dal punct che ti guardas (mesirà per englais). Nagin exercizi la schlargia remartgablamain.",
      "Lunsch sur la sveltezza normala **sa sminuescha la chapientscha**: quai è il resultat principal d'ina gronda survista dal 2016.",
      "Tge che gida propi n'è betg spectacular: leger dapli, augmentar il stgazi da pleds e las enconuschientschas, sfegliar aposta, evitar distracziuns.",
    ],
    sections: [
      {
        id: "co-legiain-nus",
        h2: "Co che leger funcziuna propi",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "dura ina fermada normala dals egls: lura legias ti" },
              { value: "7–9", label: "bustabs è in sigl tipic dals egls per englais" },
              { value: "14–15", label: "bustabs a dretga vesa l'egl cler (englais)" },
            ],
          },
          {
            t: "p",
            text: "Ils egls sa movan per lung da la lingia en sigls svelts, las **saccadas**, e sa ferman en las **fixaziuns**. Durant in sigl na vesain nus quasi nagut; nus legiain en las fermadas. Tgi che ha exercizi fa pliras fixaziuns per secunda.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Schema dals moviments dals egls sin ina lingia: fixaziuns sco puncts, saccadas sco frizzas, ina regressiun",
            caption: "Fixaziuns (puncts) e saccadas (frizzas) sin ina lingia da text. Mintgatant sigla l'egl enavos: quai è ina regressiun.",
            brief: "Схема 16:9: строка текста на ретороманском, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи: fixaziun, saccada, regressiun.",
          },
          {
            t: "p",
            text: "Tar mintga fixaziun è mo in pitschen champ cler: en mesiraziuns per englais var 14–15 bustabs a dretga dal punct ed intgins a sanestra. Ordaifer èn ils pleds memia nunclers per als enconuscher. Ils limits da l'egl èn la raschun principala, pertge che las grondas empermischuns dals curs na sa realiseschan betg.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Var 10–15% dals moviments dals egls durant leger van **enavos**. Regressiuns capitan savens, sche insatge n'è betg vegnì chapì. Ellas fan part da la chapientscha e n'èn betg ina nauscha disa ch'ins stuess sa disar giu.",
          },
        ],
      },
      {
        id: "tecnicas",
        h2: "Lectura svelta (speed reading): tge che la perscrutaziun di",
        blocks: [
          {
            t: "p",
            text: "L'onn 2016 ha ina gruppa da perscrutadras e perscrutaders da la lectura renumads examinà las empermischuns da la lectura svelta e da ses curs e cumpareglià ellas cun ils studis. Quai è il resultat per las tecnicas las pli popularas.",
          },
          {
            t: "table",
            head: ["Tecnica", "Tge ch'ella empermetta", "Tge ch'ils studis mussan"],
            rows: [
              ["**Leger cun il det u cun in rispli**", "Ils egls sa movan regularmain enavant", "Gida a mantegnair il tempo e l'attenziun. Naginas datas ch'ins legia pliras giadas pli svelt cun entira chapientscha."],
              ["**Leger ina lingia entira en ina giada**", "Duvrar la vesida periferica e tschiffar dapli", "La fanestra clera è pitschna. Pleds ordaifer na vegnan betg enconuschids: «vesair» n'è betg leger."],
              ["**Metter a ruaus la vusch interna**", "Pronunziar en il chau retarda", "La vusch interna para plitost da gidar la chapientscha, surtut tar texts grevs."],
              ["**Apps cun in pled suenter l'auter** (RSVP)", "Nagins moviments dals egls nunnecessaris", "Quai prenda la pussaivladad da turnar enavos, e la chapientscha da texts grevs sa sminuescha."],
              ["**Sfegliar**", "Leger mo l'impurtant", "Ina tecnica valaivla, sche ti sas che ti das detagls en barat per sveltezza."],
            ],
          },
          {
            t: "compare",
            good: { title: "Sa cumprova", items: ["Sfegliar, sch'i va mo per l'essenzial", "In rispli che tegna l'attenziun sin la pagina", "Guardar ils titels avant che leger"] },
            bad: { title: "Na sa cumprova betg", items: ["Trais giadas pli svelt cun la medema chapientscha", "S'exercitar da «vesair» l'entira pagina en ina giada", "Metter a ruaus la vusch interna"] },
          },
        ],
      },
      {
        id: "tge-gida",
        h2: "Leger pli svelt: tge che gida en il mintgadi",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Legia dapli e chaussas pli variadas", text: "Lecturas e lecturs versads èn svelts surtut, perquai ch'els enconuschan ils pleds immediat. E quai, perquai ch'els als han gia vis nundumbraivlas giadas." },
              { title: "Augmenta tes stgazi da pleds", text: "Mintga pled nunenconuschent è ina pitschna fermada. Damain fermadas, lectura pli svelta." },
              { title: "Emprenda dapli davart il tema", text: "Temas enconuschents legias ti pli svelt e chapeschas ti meglier: i dat damain chaussas novas." },
              { title: "Contempla l'emprim il text", text: "Guarda ils titels, l'emprim paragraf e la fin. Sche ti sas nua ch'il text va, legias ti pli tgunsch." },
              { title: "Sfeglia aposta", text: "Per blers texts da mintgadi è sfegliar gist il dretg. Impurtant è che ti sajas conscient che ti sfeglias." },
              { title: "Evitescha distracziuns", text: "Leger anc ina giada, perquai che l'attenziun è svanida, custa dapli che quai ch'ina tecnica per ils egls porta." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Cumpareglia «avant» e «suenter» tenor sveltezza **e** chapientscha: prenda in text da difficultad sumeglianta, mesira il temp, calculescha ils pleds per minuta e scriva ina curta resumaziun. Repeta quai suenter in mais da lectura regulara.",
          },
        ],
      },
      {
        id: "exercizis",
        h2: "Exercizis per la lectura svelta: tabellas da Schulte",
        blocks: [
          {
            t: "p",
            text: "Tabellas da Schulte ed exercizis sumegliants fan part da blers curs. Els èn ina preparaziun divertenta e mesirabla per l'attenziun, ed en la tabella daventas ti effectivamain pli svelt. Ma las datas na mussan betg che la lectura cun entira chapientscha sa meglierescha uschia. Exercitescha pia per l'exercizi sez.",
          },
          {
            t: "cta",
            href: "/tests-cognitivs/tabella-da-schulte",
            title: "Tabella da Schulte online",
            text: "Chatta ils dumbers dad 1 fin 25 en urden, uschè svelt sco pussaivel. Tabellas da 3×3 fin 7×7.",
            button: "Giugar",
          },
        ],
      },
      {
        id: "mitus",
        h2: "Mitus e fatgs davart la lectura svelta",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Cun las dretgas tecnicas legias ti 1’000 pleds per minuta e chapeschas tut.", fact: "La chapientscha sa sminuescha, sche la sveltezza surpassa cleramain il normal. Cun fitg gronda sveltezza è quai sfegliar." },
              { myth: "Turnar enavos en ina lingia è ina nauscha disa.", fact: "Regressiuns tutgan tar la lectura normala: ellas gidan a curreger malchapientschas." },
              { myth: "Apps che mussan mo in pled a la giada èn la scursanida tar ina meglra lectura.", fact: "Ellas prendan la pussaivladad da turnar enavos, e texts grevs vegnan chapids main bain." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Tge è la lectura svelta?", a: "Ina collecziun da tecnicas ch'empermettan dad augmentar fermamain la sveltezza: in rispli sco guid, leger lingias entiras, supprimer la vusch interna, mussar in pled suenter l'auter. Curs empermettan pliras giadas la sveltezza normala. Per englais ha quai num speed reading." },
      { q: "Funcziuna quai propi?", a: "Leger in zic pli svelt cun exercizi: gea. Pliras giadas pli svelt cun la medema chapientscha: na. La perscrutaziun mussa ch'ins sfeglia il text, sch'ins legia extremamain svelt." },
      { q: "Co poss jau leger pli svelt?", a: "Legia bler e chaussas variadas, augmenta stgazi da pleds ed enconuschientschas, contempla l'emprim il text e sfeglia, sch'i va mo per l'essenzial. Da las tecnicas dals curs sa cumprovan mo la controlla conscienta da l'attenziun ed il sfegliar." },
      { q: "Duess jau chalar da pronunziar ils pleds en il chau?", a: "La perscrutaziun mussa che la vusch interna gida la chapientscha, surtut tar texts grevs. Tgi che la supprima, paja per ordinari cun chapientscha." },
      { q: "Tge resultat è realistic?", a: "Leger cumadaivlamain en la part sura dal champ normal, cun entira chapientscha. Lectura regulara ed in ritg stgazi da pleds mainan cun il temp las bleras persunas fin là." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/tests-cognitivs/tabella-da-schulte", title: "Tabella da Schulte online", body: "L'exercizi d'attenziun ch'ils curs da lectura svelta dovran gugent." },
      { href: "/artitgels/meglierar-la-memoria", title: "Meglierar la memoria", body: "Tge che gida e tge betg, tenor la perscrutaziun." },
      { href: "/tests-cognitivs/test-da-stroop", title: "Test da Stroop online", body: "Senta co che la lectura automatica disturba tar las colurs." },
    ],
    published: "2026-12-27",
  },

  // ───────────────────────── Meglierar la memoria ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "meglierar-la-memoria",
    name: "Meglierar la memoria",
    blurb: "Tge che la perscrutaziun conferma, sch'il trenament dal tscharvè gida e tge disas che nizzegian il pli bler.",
    title: "Meglierar la memoria: tge che gida e tge betg",
    description:
      "Meglierar la memoria uschia ch'i funcziuna: tge che la perscrutaziun conferma (sien, repetiziuns, moviment) e sch'il trenament dal tscharvè gida.",
    h1: "Co meglierar la memoria: tge che gida e tge betg",
    cluster: "meglierar la memoria · exercizis per la memoria · trenar la memoria · trenament dal tscharvè",
    lead:
      "Meglierar la memoria va il meglier cun sien, cun sa regurdar activamain empè da leger anc ina giada, cun repetiziuns repartidas e cun moviment regular. Il trenament dal tscharvè ta fa meglier en il gieu sez, ma gida pauc la memoria en la vita da mintgadi.",
    takeaways: [
      "La **sien** consolidescha regurdientschas; mancanza da sien donnegia cumprovadamain attenziun ed emprender.",
      "**Sa regurdar activamain** gida la memoria dapli che leger anc ina giada.",
      "**Repetiziuns repartidas** sin plirs dis èn meglras ch'emprender tut en ina giada.",
      "**Moviment** che accelerescha il puls stat tar persunas pli veglias en connex cun ina meglra memoria.",
      "Il **trenament dal tscharvè** meglierescha segiramain tes resultat en il gieu, ma fa pauc per la memoria en la vita da mintgadi: trais grondas funtaunas èn perina.",
    ],
    sections: [
      {
        id: "tge-gida",
        h2: "Trenar la memoria: quai è cumprovà",
        blocks: [
          {
            t: "table",
            head: ["Disa", "Pertge ch'ella gida", "Uschia cumenzas ti"],
            rows: [
              ["**Sien**", "Regurdientschas vegnan consolidadas per gronda part en la sien; memia pauca donnegia attenziun ed emprender", "Uras fixas per ir a letg, surtut avant dis, durant ils quals ti stos emprender insatge"],
              ["**Sa regurdar activamain**", "Clamar enavos infurmaziuns gida la memoria dapli che las leger anc ina giada", "Serra il cudesch suenter la lectura e scriva quai che ti sas anc"],
              ["**Repetiziuns repartidas**", "Repeter sin plirs dis funcziuna meglier ch'emprender tut en ina giada", "Repeta suenter in di, suenter intgins dis e suenter in'emna"],
              ["**Moviment**", "Tar persunas pli veglias stat moviment che accelerescha il puls en connex cun ina meglra memoria ed in hippocampus pli grond", "Spassegiar a pass svelt ils blers dis da l'emna"],
            ],
          },
          {
            t: "p",
            text: "Era contacts socials ed emprender abilitads propi novas, per exempel ina lingua u in instrument da musica, stattan a la lunga en connex cun ina meglra sanadad cognitiva.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Po ins recuperar la memoria?",
            text: "Las raschuns per emblidar èn savens da mintgadi: mancanza da sien, stress, far pliras chaussas a medem temp, infurmaziuns che ti has mo sfeglià. Quai che n'è mai vegnì memorisà propi, na pos ti era betg clamar enavos. Sche ti remartgas che tia memoria daventa cleramain pli flaivla, discurra cun tia media u tes medi.",
          },
        ],
      },
      {
        id: "trenament",
        h2: "Exercizis per la memoria cun gieus: gida quai propi?",
        blocks: [
          { t: "p", text: "La perscrutaziun differenziescha duas sorts da progress. La differenza tranter ellas è l'entira istorgia dal trenament dal tscharvè." },
          {
            t: "compare",
            good: { title: "Transfer proxim: segir", items: ["Megliers resultats en il gieu exercità", "Meglra prestaziun en incumbensas fitg sumegliantas", "Visibel suenter dis u emnas"] },
            bad: { title: "Transfer lontan: paucas datas", items: ["Tegnair endament nums ed inscunters", "Suandar in lung discurs", "Intelligenza e vita da mintgadi en general"] },
          },
          {
            t: "stats",
            items: [
              { value: "11’430", label: "persunas creschidas han trenà online durant 6 emnas (2010)" },
              { value: "2’832", label: "persunas pli veglias, observadas durant 10 onns (ACTIVE)" },
              { value: "2016", label: "gronda survista da las datas davart il trenament dal tscharvè" },
            ],
          },
          {
            t: "table",
            head: ["Studi", "Tge ch'è vegnì fatg", "Resultat"],
            rows: [
              ["**Owen et al., 2010** (Nature)", "11’430 persunas creschidas han trenà online memoria, logica ed attenziun durant sis emnas", "Progress en las incumbensas exercitadas; en auters tests quasi nagin meglierament, era betg en sumegliants"],
              ["**ACTIVE**, controlla suenter 10 onns (2014)", "2’832 persunas sur 65 onns han survegnì in trenament per memoria, logica u sveltezza d'elavuraziun", "L'avantatg per logica e sveltezza è restà; en la gruppa da memoria è el svanì. Tut las gruppas trenadas han annunzià damain difficultads en la vita da mintgadi (atgna valitaziun)"],
              ["**Simons et al., 2016** (survista)", "Psicologas e psicologs han controllà ils studis, sin ils quals interpresas da trenament sa basan", "Bleras datas per progress en incumbensas exercitadas, damain per sumegliantas, quasi naginas per la vita da mintgadi"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "L'onn 2016 ha l'autoritad americana FTC plinavant fatg ina cunvegna cun in'interpresa da trenament dal tscharvè pervia d'empermischuns en la reclama che valevan sco betg cumprovadas. Grondas empermischuns davart memoria, notas da scola u vegliadetgna èn in motiv per dubitar.",
          },
        ],
      },
      {
        id: "tschintg-minutas",
        h2: "Meglierar la memoria cun tschintg minutas per di",
        blocks: [
          { t: "p", text: "Cumbinescha in gieu cun quai che las datas sustegnan. In simpel plan per mintga di." },
          {
            t: "steps",
            items: [
              { title: "Ta stgauda cun in gieu (2 min.)", text: "Tscherna in che ta plascha: in'engiavinera, in Memory u la tabella da Schulte." },
              { title: "Ta regorda dad insatge real (2 min.)", text: "Scriva senza notizias trais chaussas che ti has emprendì ier. Quai è sa regurdar activamain." },
              { title: "Planisescha la repetiziun (1 min.)", text: "Noda tge che ti vuls repeter en intgins dis: uschia funcziunan repetiziuns repartidas." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Sche tia memoria ta fa quitads",
            text: "Gieus na remplazzan betg ina visita tar la media u il medi. Sche midadas en tia memoria u en quella d'ina persuna datiers ta fan quitads, discurra cun ina persuna spezialisada: i dat instruments renconuschids per examinar quai. Sajas era precaut cun vitamins e supplements «per la memoria»: las empermischuns èn lunsch ordavant a las cumprovas.",
          },
        ],
      },
      {
        id: "pertge-giugar",
        h2: "Pertge pia giugar?",
        blocks: [
          { t: "p", text: "In curt gieu mintga di po esser per sasez ina buna disa. Ins sto be al tscherner per las dretgas raschuns." },
          {
            t: "ul",
            items: [
              "**Tschintg minutas vaira attenziun.** Naginas communicaziuns, ina incumbensa.",
              "**Progress visibel.** Daventar meglier en quai che ti exerciteschas fa plaschair ed è in vair progress en quella abilitad.",
              "**In barometer da mintga di.** Tes resultats midan cun mancanza da sien, stress e l'ura dal di, e quai di insatge davart tai.",
              "**Plaschair.** In'engiavinera che ta plascha è meglra ch'ina lingia da novitads senza fin.",
            ],
          },
          {
            t: "p",
            text: "Brainura è in'app per exercitar e sa divertir: nus schain ch'ils gieus exerciteschan las incumbensas, sin las qualas els sa basan, e n'empermettain betg ch'els diagnostitgeschian, tractian u impedeschian ina malsogna.",
          },
        ],
      },
    ],
    faq: [
      { q: "Gida il trenament dal tscharvè la memoria?", a: "El meglierescha segiramain tes resultats en ils gieus sezs ed en incumbensas fitg sumegliantas. Datas ch'el meglierescha la memoria en la vita da mintgadi mancan quasi dal tut." },
      { q: "Po ins trenar la memoria?", a: "Gea, surtut la moda da memorisar e clamar enavos: buna sien, sa regurdar activamain, repetiziuns repartidas, moviment e contacts socials èn meglier cumprovads che mo gieus." },
      { q: "Co trenesch jau mia memoria en il mintgadi?", a: "Cumbinescha pliras disas: sien regulara, sa regurdar mintga di senza agid da quai che ti has emprendì, repeter suenter intgins dis e spassegiar u far sport. L'effect crescha sur emnas." },
      { q: "Po ins trenar la memoria curta?", a: "Exercitar ina tscherta incumbensa, sco in Memory u la posiziun d'objects, meglierescha gist quella. Per la vita da mintgadi dovras ti tecnicas conscientas: di cun pleds quai che ti vesas ed imaginescha ina scena." },
      { q: "Èn ils exercizis era per persunas pli veglias?", a: "Las medemas disas valan en mintga vegliadetgna: sien, moviment, contacts socials, novas abilitads e sa regurdar activamain. Sche midadas en tia memoria ta fan quitads, discurra cun tia media u tes medi." },
    ],
    sources: [
      { text: "Owen, A. M., et al. (2010). Putting brain training to the test. Nature, 465(7299), 775–778.", url: "https://doi.org/10.1038/nature09042" },
      {
        text: "Rebok, G. W., et al. (2014). Ten-year effects of the Advanced Cognitive Training for Independent and Vital Elderly cognitive training trial on cognition and everyday functioning in older adults. Journal of the American Geriatrics Society, 62(1), 16–24.",
        url: "https://doi.org/10.1111/jgs.12607",
      },
      { text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.", url: "https://doi.org/10.1177/1529100616661983" },
      { text: "Roediger, H. L., & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255.", url: "https://doi.org/10.1111/j.1467-9280.2006.01693.x" },
      {
        text: "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks: A review and quantitative synthesis. Psychological Bulletin, 132(3), 354–380.",
        url: "https://doi.org/10.1037/0033-2909.132.3.354",
      },
      { text: "Diekelmann, S., & Born, J. (2010). The memory function of sleep. Nature Reviews Neuroscience, 11(2), 114–126.", url: "https://doi.org/10.1038/nrn2762" },
      {
        text: "Erickson, K. I., et al. (2011). Exercise training increases size of hippocampus and improves memory. Proceedings of the National Academy of Sciences, 108(7), 3017–3022.",
        url: "https://doi.org/10.1073/pnas.1015950108",
      },
    ],
    related: [
      { href: "/tests-cognitivs/test-da-memoria", title: "Test da memoria online", body: "Emprova tia memoria curta e tia memoria da lavur en duas minutas." },
      { href: "/artitgels/memoria-da-lavur", title: "Memoria da lavur", body: "Tge ch'ella è e tge che la gida propi." },
      { href: "/gieus-dal-tscharve/gieu-da-memoria", title: "Gieu da memoria online", body: "Il classic Memory, pront per giugar dalunga." },
    ],
    published: "2026-12-27",
  },
];
