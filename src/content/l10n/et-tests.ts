// Eestikeelsed testide lehed (et.brainura.app, 04.12.2026): 4 testi, ilma lugemiskiiruse testita (IReST-i normi eesti keelele pole).
// Tuumad — docs/growth/seo/pages/tests/<key>.et.md, staatus — STATUS_et.md (rakenduse repos).
// Otsingufraasid: Google Keyword Planner, Eesti, 01.12.2026 (semantics_et.md).
// Faktid ja allikad nagu EN-is. Pöördumine «sa» (nagu rakenduses), jutumärgid „…“.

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

export const ET_TESTS: TestPageContent[] = [
  // ───────────────────────── Mälutest ─────────────────────────
  {
    key: "memory-test",
    slug: "malutest",
    name: "Mälutest",
    blurb: "Korda numbreid järjest, tagurpidi või ruutude järjekorda. Saa teada oma mälumaht.",
    title: "Mälutest veebis: lühimälu ja töömälu",
    description:
      "Tasuta mälutest veebis: jäta meelde numbrid järjest, tagurpidi või ruudud tabelis ja saa teada, kui suur on sinu lühimälu maht.",
    h1: "Mälutest veebis",
    lead:
      "Mitu numbrit suudad peas hoida? See mälutest näitab rida, sina kordad seda ja järgmine rida on ühe märgi võrra pikem. Vali numbrid järjest, numbrid tagurpidi (töömälu proov) või ruutude järjekord tabelis ehk visuaalne mälu.",
    sections: [
      {
        id: "mida-moodab",
        h2: "Mida see mälutest mõõdab",
        blocks: [
          {
            t: "p",
            text: "Test mõõdab sinu **mälumahtu**: pikimat rida, mida kordad kohe pärast nägemist vigadeta. Mahuülesanded on psühholoogia vanimate seas: numbrite kordamine kuulub paljudesse standarditud kognitiivsetesse testidesse, tabeliga variant pärineb Corsi kuubikute ideest.",
          },
          {
            t: "table",
            head: ["Režiim", "Mida kontrollib", "Tavaline maht täiskasvanul"],
            rows: [
              ["**Numbrid**", "Lühimälu: hoida ja korrata numbreid", "umbes 6–8 numbrit"],
              ["**Numbrid tagurpidi**", "Töömälu: hoida ja ümber pöörata", "umbes 4–6 numbrit"],
              ["**Ruutude järjekord**", "Visuaalne mälu kohtade ja nende järjekorra jaoks", "umbes 5–7 ruutu"],
            ],
          },
        ],
      },
      {
        id: "kaik",
        h2: "Kuidas test käib",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Vali režiim", text: "Numbrid, numbrid tagurpidi või tabel, siis vajuta „Alusta“." },
              { title: "Vaata", text: "Numbrid ilmuvad ükshaaval; tabelis süttivad ruudud järjest." },
              { title: "Korda", text: "Sisesta numbrid (tagurpidi režiimis lõpust alates) või puuduta ruute samas järjekorras." },
              { title: "Pikem rida", text: "Iga õige vastus lisab ühe elemendi. Eksisid? Saad teise katse sama pikkusega." },
              { title: "Sinu maht", text: "Kaks viga järjest lõpetavad testi. Tulemus on pikim vigadeta korratud rida." },
            ],
          },
        ],
      },
      {
        id: "tulemus",
        h2: "Mida sinu tulemus tähendab",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Milleri klassikaline hinnang numbritele järjest" },
              { value: "3–5", label: "ühikut korraga hilisemate uuringute järgi" },
              { value: "5–6", label: "kuubikut Corsi testis tervetel täiskasvanutel" },
            ],
          },
          {
            t: "p",
            text: "Aastakümneid oli mõõdupuuks George Milleri „seitse pluss-miinus kaks“ ja enamik täiskasvanuid kordabki 6–8 numbrit järjest. Hilisemad uuringud näitasid, et tegelik piir on lähemal **3–5 ühikule**: seitsmeni jõuame, sest kordame numbreid mõttes ja liidame need rühmadeks. Telefoninumbri „5123 4567“ jätame meelde just rühmadena.",
          },
          {
            t: "p",
            text: "Maht tagurpidi on tavaliselt ühe kuni kolme elemendi võrra lühem: ümberpööramine võtab osa mahust. Visuaalne maht tabelis on numbritest veidi väiksem.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Veebis kõiguvad tulemused rohkem kui laboris: mõjuvad segajad, ekraani suurus ja trükkimine. Kõige kasulikumad on sinu enda suundumused, näiteks kas hommikul või pärast head und läheb paremini.",
          },
        ],
      },
      {
        id: "luhimalu",
        h2: "Lühimälu test: kuidas pikki ridu meelde jätta",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Rühmita", text: "Liida numbrid paarideks või kolmikuteks kohe, kui need ilmuvad. Kuus numbrit on kolm kahekohalist arvu, nagu telefoninumbris." },
              { title: "Korda mõttes", text: "Rütmiline kordamine peas hoiab rea värskena, kuni vastad." },
              { title: "Tabelis vaata kujundit", text: "Üksikute ruutude asemel jälgi teed, mille need moodustavad: joont, siksakki, nurka." },
              { title: "Tagurpidi pööra kohe", text: "Pane iga uus number juba olemasolevate ette: lõpuks on ümberpööratud järjekord valmis." },
            ],
          },
          {
            t: "p",
            text: "Lühimälu ja [töömälu](/artiklid/toomalu) erinevust selgitame eraldi artiklis. Siin piisab teadmisest, et režiim „numbrid järjest“ kontrollib lühimälu, „tagurpidi“ nõuab aga ka töötlemist.",
          },
        ],
      },
      {
        id: "treening",
        h2: "Kas tulemust saab treenida?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "numbrit: ühe üliõpilase maht pärast üle 200 tunni treeningut" },
              { value: "≈ 6", label: "tähte: tema maht tähtede puhul ei muutunud" },
            ],
          },
          {
            t: "p",
            text: "Tuntud uuringus muutis üliõpilane numbrirühmad hästi tuntud jooksuaegadeks. Tema maht numbrite puhul kasvas väga palju, tähtede puhul jäi aga samaks. Sama pilti näitavad ajutreeningu uuringud: edu on päris, **kuid peamiselt ainult ülesandes, mida treenid**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Fotomälu jaoks on olemas test.",
                fact: "Veenvaid andmeid tõelise fotomälu kohta täiskasvanutel peaaegu pole. Erakordse mäluga inimesed kasutavad peaaegu alati lihvitud võtteid.",
              },
            ],
          },
          {
            t: "p",
            text: "Tähelepanu jaoks proovi [Schulte tabelit](/kognitiivsed-testid/schulte-tabel); kuidas segajatega toime tuled, näitab [Stroopi test](/kognitiivsed-testid/stroopi-test). Mis mälu tegelikult aitab, loe artiklist [kuidas mälu parandada](/artiklid/kuidas-malu-parandada).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Milline mälutesti tulemus on hea?",
        a: "Enamik täiskasvanuid kordab 6–8 numbrit järjest ja 4–6 tagurpidi. Tabelis tavaliselt 5–7 ruutu. Tulemus sõltub unest, stressist ja tähelepanust: tee testi mitu korda ja jälgi oma tavapärast taset, mitte üht katset.",
      },
      {
        q: "Mille poolest erinevad lühimälu ja töömälu?",
        a: "Lühimälu hoiab infot mõne sekundi, näiteks just öeldud telefoninumbrit. Töömälu laseb sellega ka töötada: ümber pöörata, siduda, arvutada. Numbrite kordamine järjest on lühimälu, tagurpidi aga töömälu.",
      },
      {
        q: "Kas see on Alzheimeri tõve või dementsuse test?",
        a: "Ei. See on lühike harjutus uudishimust ja treeninguks, mitte meditsiiniline test, ning ühe päeva nõrgem tulemus ei ütle peaaegu midagi. Kui sind muretsevad sinu enda või lähedase mälu muutused, pea nõu arstiga: tal on selleks kontrollitud vahendid.",
      },
      {
        q: "Kas fotomälu test on olemas?",
        a: "Sisuliselt mitte: tõendeid tõelise fotomälu kohta täiskasvanutel peaaegu pole. Väga erksat piltidena meenutamist (eideetiline mälu) on kirjeldatud väikesel arvul lastel, täiskasvanutel aga praktiliselt ei esine. Erakordse mäluga inimesed toetuvad lihvitud võtetele, mitte „kaamerale peas“.",
      },
      {
        q: "Kas mälumahtu saab suurendada?",
        a: "Treeningu ja strateegiaga jah, aga peamiselt treenitud materjali puhul. Tuntud uuringus suurendas üliõpilane üle 200 tunniga oma numbrimahtu umbes 7-lt 80-le, sest liitis numbrid tuntud jooksuaegadeks, kuid tähtede puhul jäi mälu tavapärase 6 juurde.",
      },
      {
        q: "Miks on numbreid lihtsam meelde jätta kui tabelit?",
        a: "Numbreid on lihtne mõttes korrata. Tabeli punkte on raske sõnadeks muuta, seega toetuvad need rohkem visuaal-ruumilisele mälule. Paljud inimesed on ühes neist valdkondadest märgatavalt tugevamad.",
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
      title: "Mälutreening paari minutiga päevas",
      body: "Brainura pakub mälumänge, näiteks „Mälukaardid“ ja „Mälumaatriks“, mis kasvavad koos sinuga, ning veel 24 lühikest mängu tähelepanu, kiiruse ja loogika jaoks. Ilma reklaamideta.",
    },
    updated: U,
  },

  // ───────────────────────── Stroopi test ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroopi-test",
    name: "Stroopi test",
    blurb: "Vali tindi värv, mitte sõna. Mõõda oma Stroopi efekti.",
    title: "Stroopi test veebis: mõõda oma Stroopi efekti",
    description:
      "Stroopi test veebis: vali tindi värv, mitte sõna. Sinu Stroopi efekt millisekundites ja miks lugemine siin segab.",
    h1: "Stroopi test veebis",
    lead:
      "Värvi nimi on kirjutatud värvilise tindiga. Klõpsa **tindi värvil**, mitte sellel, mida loed. Kõlab lihtsalt, kuni sõna ja värv hakkavad teineteisele vastu rääkima. Terve voor kestab umbes minuti.",
    sections: [
      {
        id: "kuidas-toimib",
        h2: "Kuidas Stroopi test toimib: sõnad ja värvid",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "sõna, üksteise järel" },
              { value: "4", label: "värvi: punane, roheline, sinine, kollane" },
              { value: "½", label: "sõnadest ühtib värviga" },
            ],
          },
          {
            t: "p",
            text: "Poolel sõnadest tähendus ja värv ühtivad (**ühtivad**), teisel poolel mitte (**vastuolulised**). Klõpsa tindi värviga nupul või vajuta klaviatuuril 1, 2, 3 või 4.",
          },
          {
            t: "table",
            caption: "Sinu tulemus",
            head: ["Näitaja", "Tähendus"],
            rows: [
              ["Ühtivad", "Keskmine aeg ühtivate sõnade puhul"],
              ["Vastuolulised", "Keskmine aeg vastuoluliste sõnade puhul"],
              ["**Stroopi efekt**", "Vahe: interferentsi hind"],
              ["Täpsus", "Õigete vastuste osakaal; aegadesse arvestatakse ainult õiged"],
            ],
          },
        ],
      },
      {
        id: "naide",
        h2: "Kuidas tulemust lugeda: näide",
        blocks: [
          {
            t: "table",
            caption: "Näide (väljamõeldud arvud)",
            head: ["Näitaja", "Arv", "Tähendus"],
            rows: [
              ["Ühtivad", "640 ms", "Kiire: sõna ja värv ütlevad sama"],
              ["Vastuolulised", "780 ms", "Aeglasem: sõna segab"],
              ["**Stroopi efekt**", "140 ms", "780 − 640: interferentsi hind"],
              ["Täpsus", "96%", "Peaaegu vigadeta: aegu saab võrrelda"],
            ],
            note: "Väljamõeldud näide selgituseks. Sinu väärtused sõltuvad seadmest, kellaajast ja väsimusest: võrdle ainult oma katseid.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Test ei mõõda intelligentsust ega pane diagnoosi. See näitab ainult, kui palju sind selles ülesandes segab automaatne lugemine.",
          },
        ],
      },
      {
        id: "efekt",
        h2: "Miks see nii raske on: Stroopi efekt",
        blocks: [
          {
            t: "p",
            text: "Kes loeb hästi, loeb automaatselt: tuttavat sõna ei saa näha ja jätta lugemata. Värvi nimetamine on aga teadlik samm. Kui kaks teed viivad eri vastusteni, võistleb loetud sõna värviga, mida pead nimetama, ja selle tüli lahendamine võtab aega. Täpselt see juhtub, kui näed sõna „PUNANE“ sinises kirjas.",
          },
          {
            t: "table",
            head: ["Seletus", "Mõte"],
            rows: [
              ["**Töötlemise kiirus**", "Sõnu töödeldakse kiiremini kui värve ja need jõuavad kohale esimesena"],
              ["**Automaatsus**", "Lugemine vajab vähem tähelepanu kui värvi nimetamine, see toimub iseenesest"],
              ["**Tänapäeva mudelid**", "Ühendavad mõlemad ideed: tugevam, rohkem harjutatud tee segab, kuni tähelepanu selle peatab"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Algne 1935. aasta katse",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "sõna kaardil Stroopi katses" },
              { value: "≈ 74%", label: "rohkem aega konflikti korral kui värviliste ruutudega" },
              { value: "≈ 400", label: "uuringut efekti kohta 1991. aasta ülevaates" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop võrdles, kui kiiresti osalejad nimetavad tindi värvi vastuolulistes sõnades ja lihtsate ruutude värvi. Sõnade valjusti lugemine aga tindi värvist peaaegu ei sõltunud. See **asümmeetria** on efekti tuum: automaatne protsess segab kontrollitud protsessi, aga mitte vastupidi.",
          },
        ],
      },
      {
        id: "kasutus",
        h2: "Milleks Stroopi testi kasutatakse",
        blocks: [
          {
            t: "p",
            text: "Stroopi ülesanne toob esile võime peatada tugevat harjumust ja on saanud **inhibitsiooni** standardseks mõõduks – üheks peamiseks täidesaatvaks funktsiooniks töömälu ja kognitiivse paindlikkuse kõrval. Selle variante kasutatakse, kui uuritakse:",
          },
          { t: "ul", items: ["tähelepanu", "vananemist", "väsimust", "kakskeelsust"] },
          {
            t: "callout",
            kind: "warning",
            text: "Spetsialistid kasutavad standarditud variante laiema hindamise osana ja oma normidega. Veebitest ei hinda midagi, kuid see on konkreetne viis vaadata, kuidas su tähelepanu töötab.",
          },
        ],
      },
      {
        id: "variandid",
        h2: "Stroopi ülesande variandid",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Ülesanne"],
            rows: [
              ["**Emotsionaalne**", "Nimeta emotsionaalselt laetud sõnade värv; viivitused näitavad, mis tõmbab tähelepanu"],
              ["**Numbriline**", "Vali füüsiliselt suurim number, kui suurem arv on trükitud väiksemas kirjas"],
              ["**Ruumiline**", "Reageeri noole suunale või sõnale „VASAKULE“ vales servas"],
              ["**Pööratud**", "Loe sõna ja eira värvi: palju lihtsam, sama asümmeetria nagu originaalis"],
            ],
          },
        ],
      },
      {
        id: "parem-tulemus",
        h2: "Kuidas oma tulemust parandada",
        blocks: [
          {
            t: "p",
            text: "Treeninguga erinevus ühtivate ja vastuoluliste sõnade vahel tavaliselt väheneb. Paljusid aitavad kaks nippi:",
          },
          {
            t: "ul",
            items: [
              "**Hägusta pilk veidi**, et näha värvilaiku, mitte sõna.",
              "**Nimeta värv mõttes**, enne kui sõna jõuab teadvusse „trügida“.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Kiirus ja täpsus tõmbavad kumbki eri suunas, jälgi mõlemat. Väike Stroopi efekt paljude vigadega pole parim tulemus.",
          },
          {
            t: "p",
            text: "Visuaalseks otsinguks proovi [Schulte tabelit](/kognitiivsed-testid/schulte-tabel), puhta kiiruse jaoks [reaktsioonitesti](/kognitiivsed-testid/reaktsioonitest). Rakenduses Brainura on mäng „Stroopi test“ üks 26 lühikesest mängust, mille tasemed kohanduvad sinuga.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mis on Stroopi efekt?",
        a: "Viivitus, mis tekib, kui sõna tähendus ja värv, millega see on kirjutatud, on vastuolus. Sinise tindiga kirjutatud sõna „PUNANE“ värvi nimetamine võtab kauem aega ja eksid sagedamini kui sõnaga, mis värviga ühtib.",
      },
      {
        q: "Mis on Stroopi test?",
        a: "Ülesanne, kus nimetad või klõpsad võimalikult kiiresti värviliste sõnade tindi värvi ja eirad nende tähendust. See mõõdab peamiselt võimet suruda alla automaatne reaktsioon (lugemine) nõutud reaktsiooni (värvi nimetamise) kasuks ehk inhibitsiooni – üht täidesaatvat funktsiooni.",
      },
      {
        q: "Milline tulemus on hea?",
        a: "Peaaegu kõik vastavad vastuoluliste sõnade puhul aeglasemalt, seega positiivne vahe on normaalne. Väike vahe kõrge täpsusega tähendab, et tuled interferentsiga hästi toime. Tulemused kõiguvad katsete vahel üsna palju: võrdle mitut katset samas seadmes.",
      },
      {
        q: "Kes avastas Stroopi efekti?",
        a: "Ameerika psühholoog John Ridley Stroop avaldas klassikalised katsed 1935. aastal oma doktoritöös. Et värvi nimetamine on aeglasem kui sõna lugemine, teati ka varem, kuid Stroop näitas, kui tugevalt vastuolulised sõnad värvi nimetamist aeglustavad.",
      },
      {
        q: "Kas Stroopi testi saab teha, kui eristan värve halvasti?",
        a: "Proovida võid, aga kui mõnda neljast värvist on raske eristada, mõõdab tulemus sinu värvinägemist, mitte Stroopi efekti. Igaks juhuks on nuppudel kirjas värvide nimed.",
      },
      {
        q: "Kas see on meditsiiniline või diagnostiline test?",
        a: "Ei. Spetsialistid kasutavad Stroopi ülesande standarditud variante laiema hindamise osana. See veebiversioon on mõeldud uudishimuks ja treeninguks ning tulemus ei ütle sinu tervise kohta midagi.",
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
      title: "Mängi Stroopi testi iga päev",
      body: "Mäng „Stroopi test“ rakenduses Brainura muutub koos sinuga järk-järgult raskemaks ning ootamas on veel 25 lühikest mängu mälu, tähelepanu ja loogika jaoks. Ilma reklaamideta.",
    },
    updated: U,
  },

  // ───────────────────────── Reaktsioonitest ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reaktsioonitest",
    name: "Reaktsioonitest",
    blurb: "Puuduta, kui väli muutub roheliseks. Viis katset, keskmine millisekundites.",
    title: "Reaktsioonitest veebis: reaktsiooniaeg millisekundites",
    description:
      "Reaktsioonitest veebis: klõpsa, kui väli muutub roheliseks, ja mõõda end millisekundites. Milline on keskmine reaktsiooniaeg ja millest see sõltub.",
    h1: "Reaktsioonitest veebis",
    lead:
      "Oota, kuni väli muutub roheliseks, ja klõpsa võimalikult kiiresti (või puuduta ekraani või vajuta tühikut). Pärast viit katset näed tulemust – keskmist millisekundites. Tasuta ja ilma registreerimiseta.",
    sections: [
      {
        id: "kuidas-toimib",
        h2: "Reaktsioonitest: kuidas see toimib",
        blocks: [
          { t: "p", text: "See on **lihtreaktsiooni** test: üks signaal, üks vastus." },
          {
            t: "steps",
            items: [
              { title: "Alusta", text: "Klõpsa väljal: see muutub punaseks." },
              { title: "Oota", text: "1,5–4,5 sekundit: hetke ära arvata ei saa." },
              { title: "Klõpsa rohelisel", text: "Aeg hakkab jooksma, kui väli muutub roheliseks, ja peatub klõpsu, puudutuse või klahviga." },
              { title: "Viis korda", text: "Näed iga aega, kiireimat ja aeglaseimat katset ning keskmist." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Ausa tulemuse jaoks jälgi **keskmist**, mitte üksikuid klõpse: üks õnnestunud klõps ei tähenda midagi, viis katset järjest tasandavad juhuse. Parim keskmine salvestatakse selles brauseris.",
          },
        ],
      },
      {
        id: "norm",
        h2: "Inimese keskmine reaktsiooniaeg: mis on normaalne",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "valgusele, laboris" },
              { value: "≈ 160 ms", label: "helile, laboris" },
              { value: "250–350 ms", label: "tavaliselt brauseritestides" },
            ],
          },
          {
            t: "p",
            text: "Reaktsiooniaega on mõõdetud juba üle 150 aasta. Laboriuuringute ülevaated annavad üliõpilaste kohta umbes 190 ms valgusele ja 160 ms helile, mõõdetuna seadmetega, mis viivitust peaaegu ei lisa.",
          },
          {
            t: "p",
            text: "Veebis mõõtmine näitab alati rohkem. 60 Hz ekraan joonistab uue pildi ainult iga 16,7 ms järel, brauser vajab rohelise näitamiseks hetke ning hiir, klaviatuur ja eriti puuteekraan lisavad oma viivituse. Sama inimese tulemused kahes seadmes võivad erineda 30–60 ms.",
          },
          {
            t: "table",
            head: ["Keskmine selles testis", "Mida see tavaliselt tähendab"],
            rows: [
              ["Alla 200 ms", "Väga kiire või väga kiire tehnika (juhtmega hiir, kõrge värskendussagedusega monitor)"],
              ["200–250 ms", "Kiire reaktsioon"],
              ["250–350 ms", "Tavaline vahemik brauseritestides"],
              ["Üle 350 ms", "Tavalisest aeglasem: sageli telefon, väsimus või segajad"],
            ],
            note: "Suunis, mitte norm. Test ei asenda arsti läbivaatust: tulemus ei ütle sinu tervise kohta midagi.",
          },
        ],
      },
      {
        id: "valgus-heli",
        h2: "Valgus või heli: millele reageerime kiiremini",
        blocks: [
          {
            t: "p",
            text: "Helile reageerime kiiremini kui valgusele: laboris umbes 160 ms versus 190 ms. Seepärast annab helisignaaliga test alati paremaid arve kui visuaalne ning eri testide tulemusi otse võrrelda ei saa.",
          },
          {
            t: "p",
            text: "Siin on signaal visuaalne: väli muudab värvi. Seega loevad ka ekraan, kaugus, kust vaatad, ja toa valgus. Ere päike telefoniekraanil või aken monitori taga võib lisada kümneid millisekundeid, sest silm märkab värvimuutust hiljem. Kui tahad tulemusi nädalate lõikes võrrelda, istu alati samas kohas, sarnases valguses ja sama seadmega.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Otsides „reaktsioonitest“, leiad sageli ka tõukerattarakenduste joobetesti („Mida juua?“). See on teine asi: siin mõõdetakse ainult lihtreaktsiooni oodatud signaalile.",
          },
        ],
      },
      {
        id: "tegurid",
        h2: "Millest vastamise aeg sõltub",
        blocks: [
          {
            t: "table",
            head: ["Tegur", "Mõju"],
            rows: [
              ["**Uni**", "Unepuudus aeglustab vastust kindlalt, muudab selle ebaühtlaseks ja põhjustab tähelepanu katkestusi."],
              ["**Vanus**", "Tuhandete täiskasvanute analüüs Suurbritannias näitas, et lihtreaktsioon aeglustub aastatega järk-järgult, inimestevahelised erinevused aga kasvavad."],
              ["**Tähelepanu**", "Uitavad mõtted, vibreeriv telefon või pikk seeria maksavad millisekundeid."],
              ["**Soojendus**", "Seeria esimesed katsed on tavaliselt aeglaseimad."],
              ["**Seade**", "Ekraani värskendussagedus, sisendi viivitus ja brauseri koormus."],
            ],
          },
        ],
      },
      {
        id: "liht-valik",
        h2: "Lihtreaktsioon ja valikreaktsioon",
        blocks: [
          {
            t: "table",
            head: ["Ülesanne", "Mida aju peab tegema", "Näide"],
            rows: [
              ["**Lihtreaktsioon**", "Märgata signaali ja anda üks vastus", "See test"],
              ["**Valikreaktsioon**", "Valida mitme vastuse seast: otsustusaeg kasvab koos võimaluste arvuga (Hicki seadus, 1952)", "Igal värvil oma klahv"],
              ["**Interferentsiga**", "Lisaks suruda alla automaatne, vale vastus", "[Stroopi test](/kognitiivsed-testid/stroopi-test)"],
            ],
          },
        ],
      },
      {
        id: "juhi-reaktsioon",
        h2: "Juhi reaktsioon ja aus tulemus",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Valmistu", text: "Sõrm hiirenupul, puuteplaadil või tühikuklahvil." },
              { title: "Kergenda arvuti koormust", text: "Sulge rasked vahekaardid ja lülita sülearvuti energiasäästurežiim välja." },
              { title: "Soojenda", text: "Pea esimest seeriat prooviks ja arvesta ainult järgmist kahte-kolme." },
              { title: "Võrdle ausalt", text: "Ainult oma varasemate tulemustega samas seadmes." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Juhi reaktsioon?",
            text: "Pidurdusteekonna arvutamisel eeldatakse sageli umbes üht sekundit. See ei ole vastuolus selle testi 250 ms-ga: roolis tuleb ootamatu oht esmalt märgata, ära tunda, otsustada pidurdada ja viia jalg pedaalile. Siin ootad üht teadaolevat signaali valmis sõrmega.",
          },
        ],
      },
      {
        id: "treening",
        h2: "Kas reaktsiooni saab treenida?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Kes treenib mängus reflekse, teeb kõike kiiremini.",
                fact: "Kiiremaks saab ülesandes, mida treenid. Tõendeid, et see kandub üle hoopis teistele igapäevaoskustele, on palju vähem.",
              },
            ],
          },
          {
            t: "p",
            text: "Hea reaktsioonitest näitab, milline on sinu vorm täna, mitte seda, kui palju sa väärt oled. Kindel alus kiirele vastusele on uni, regulaarne liikumine ja vähem segajaid. Kui sellised väljakutsed meeldivad, pakub Brainura mängu „Refleks“ ja veel 25 lühikest mängu mälu, tähelepanu, kiiruse ja loogika jaoks; raskus kohandub sinuga.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Milline reaktsiooniaeg on hea?",
        a: "Sellises brauseritestis peetakse kiireks keskmist kuni 250 ms, paljude inimeste tulemused jäävad aga 250 ja 350 ms vahele. Seade lisab oma viivituse, seega on arv kõige kasulikum, kui võrdled oma tulemusi samal ekraanil ja sama hiirega.",
      },
      {
        q: "Milline on inimese keskmine reaktsiooniaeg?",
        a: "Laboriuuringutes eriseadmetega on noorte täiskasvanute lihtne visuaalne reaktsioon umbes 190–250 ms; helile tavaliselt veidi kiirem kui valgusele. Brauseritestides on väärtus suurem ekraani ja sisendi viivituse tõttu.",
      },
      {
        q: "Miks on mu reaktsioon telefonis aeglasem?",
        a: "Puuteekraan ja nutitelefoni ekraan lisavad viivituse värvimuutuse ja puudutuse registreerimise vahele. Väikseimad väärtused mõõdad arvutis juhtmega hiire ja kõrge värskendussagedusega monitoriga.",
      },
      {
        q: "Kas reaktsioon aeglustub vanusega?",
        a: "Keskmiselt jah. Suured uuringud näitavad, et lihtreaktsioon aeglustub täiskasvanueas järk-järgult, vanemas eas selgemalt, kuid inimestevahelised erinevused on suured.",
      },
      {
        q: "Milline on juhi reaktsiooniaeg?",
        a: "Pidurdusteekonna arvutamisel eeldatakse tavaliselt umbes üht sekundit, sest roolis tuleb oht märgata, ära tunda ja viia jalg pedaalile. See test mõõdab ainult lihtreaktsiooni oodatud signaalile, mitte sõiduoskust.",
      },
      {
        q: "Mis juhtub, kui klõpsan liiga vara?",
        a: "Katset ei arvestata ja voor kordub. Ootamine rohelise värvini on juhuslik (1,5–4,5 sekundit), seega arvata ei tasu.",
      },
      {
        q: "Miks on kergejõustikus reaktsioon alla 0,1 sekundi valestart?",
        a: "Kergejõustiku reeglite järgi loetakse stardipauguga kiiremat vastust kui 0,100 s valestardiks: eeldatakse, et tõeline vastus helile ei saa nii kiire olla, seega startis sportlane enne pauku.",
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
      title: "Treeni reflekse iga päev",
      body: "Rakenduses Brainura ootavad mäng „Refleks“ ja veel 25 lühikest mängu mälu, tähelepanu ja loogika jaoks. Viis minutit päevas, ilma reklaamideta.",
    },
    updated: U,
  },

  // ───────────────────────── Schulte tabel ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulte-tabel",
    name: "Schulte tabel",
    blurb: "Leia numbrid 1–25 järjest. Klassikaline tähelepanu ja visuaalse otsingu harjutus.",
    title: "Schulte tabel veebis: tasuta tähelepanuharjutus",
    description:
      "Schulte tabel veebis: leia numbrid järjest tabelites 3×3 kuni 7×7 ja mõõda oma aega. Nädalakava ja perifeerse nägemise harjutused.",
    h1: "Schulte tabel veebis",
    lead:
      "Leia numbrid 1–25 järjest ja võimalikult kiiresti: vali tabel, vajuta „Alusta“ ja puuduta numbreid üksteise järel. Vigu loetakse, aga kella need ei peata. Schulte tabel on tähelepanutreeningu klassika.",
    sections: [
      {
        id: "mis-on",
        h2: "Mis on Schulte tabel",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klassikaline tabel, numbrid 1–25" },
              { value: "3×3 – 7×7", label: "suurused sellel lehel" },
              { value: "≈ 5 min", label: "päevas täiesti piisab" },
            ],
          },
          {
            t: "p",
            text: "Ruut juhuslikult paigutatud numbritega: ülesanne on leida need kasvavas järjekorras. Tabel on nime saanud saksa psühhiaatri Walter Schulte järgi ja seda kasutati algselt tähelepanu jälgimiseks: kui kiiresti inimene ülesandesse süveneb, kas hoiab tempot ja millal saabub väsimus.",
          },
          {
            t: "p",
            text: "Tänapäeval kasutatakse seda peamiselt treeninguks: kiirlugemise kursustel õpetab see väidetavalt silmi ühe pilguga rohkem haarama ja paljud valivad selle lühikeseks tähelepanu soojenduseks enne tööd või õppimist.",
          },
        ],
      },
      {
        id: "samm-sammult",
        h2: "Samm-sammult",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Vali tabel", text: "Alguseks piisab 3×3 või 4×4; klassika on 5×5." },
              { title: "Vajuta „Alusta“", text: "Ilmuvad numbrid ja aeg jookseb." },
              { title: "Puuduta järjest", text: "Kõigepealt 1, siis 2, 3 ja nii edasi viimaseni. Leitud numbrid tuhmuvad." },
              { title: "Vaata tulemust", text: "Viimase numbri juures kell peatub ja näed aega ning vigu." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Pilk keskel",
            text: "Paarisarvulise küljega tabelites (4×4, 6×6) märgib keskpunkti väike punane täpp, paarituarvulistes on keskpunkt keskmine ruut. Hoia pilk seal ja otsi järgmist numbrit perifeerse nägemisega, mitte ruute ükshaaval läbi vaadates.",
          },
        ],
      },
      {
        id: "nadalakava",
        h2: "Kuidas treenida: lihtne nädalakava",
        blocks: [
          {
            t: "table",
            head: ["Päev", "Mida teed", "Miks"],
            rows: [
              ["1–2", "Kaks-kolm 4×4 tabelit rahulikult", "Leida rütm: keskpunkt, pilk, järjekord"],
              ["3–4", "Kolm 5×5 tabelit", "Klassikaline suurus, esimene rekord"],
              ["5", "Üks 5×5 ja üks 6×6", "Kontrollida, et edu pole juhuslik"],
              ["6–7", "Kolm kuni viis 5×5 tabelit mis tahes kellaajal", "Võrrelda hommikut ja õhtut"],
            ],
            note: "Näide, mitte reegel: regulaarsus on tähtsam kui tabelite arv.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Sagedased vead",
            text: "Aja tagaajamine täpsuse arvelt, iga numbri fikseerimine perifeerse nägemise asemel ja jätkamine, kuigi väsimus juba tulemust rikub.",
          },
        ],
      },
      {
        id: "perifeerne-nagemine",
        h2: "Perifeerne nägemine: harjutused kiirema aja jaoks",
        blocks: [
          {
            t: "ul",
            items: [
              "**Lõdvesta pilk.** Ruudult ruudule hüppamine on aeglane; pehme pilk keskele aitab püüda numbreid servades.",
              "**Vaata esmalt kogu tabelit.** Enne 1 otsimist lase silmad üle kõigi ruutude: osa asukohti jääb meelde iseenesest.",
              "**Hoia ühtlast tempot.** Kiirustamine viib vigade ja juba leitud numbrite otsimiseni. Kõigepealt täpsus, kiirus tuleb ise.",
              "**Kui läheb kergeks, võta suurem tabel.** Kui 5×5 sujub, proovi 6×6 ja 7×7.",
              "**Lõpeta, kui aeg veel paraneb.** Piisab kolmest kuni viiest tabelist; kui aeg hakkab jälle kasvama, on see märk lõpetada.",
            ],
          },
          {
            t: "p",
            text: "Kui treenid [kiirlugemise](/artiklid/kiirlugemine) pärast, loe ka, mida ütleb selle kohta teadus: perifeersel nägemisel on piirid, mida treening ei nihuta.",
          },
        ],
      },
      {
        id: "punane-must",
        h2: "Gorbovi punane-must tabel ja teised variandid",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Kuidas toimib", "Mida lisab"],
            rows: [
              ["**Tähed**", "Tähestik numbrite asemel", "Uus otsingujärjekord"],
              ["**Tagurpidi**", "25-st 1-ni", "Murrab harjumuse ettepoole loendada"],
              ["**Punane-must tabel** (Gorbov-Schulte)", "Kahevärvilised numbrid: mustad kasvavas, punased kahanevas järjekorras, vaheldumisi", "Tähelepanu lülitamine kahe ülesande vahel"],
            ],
          },
          {
            t: "p",
            text: "Gorbovi punast-musta tabelit peetakse tavalisest palju raskemaks: hoiad peas kaht loendust korraga ja see on juba iseenesest paindliku tähelepanu harjutus. Neil variantidel on mõtet alles siis, kui klassikaline variant on kergeks muutunud.",
          },
        ],
      },
      {
        id: "kasu",
        h2: "Mida Schulte tabelid annavad ja mida mitte",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Annavad",
              items: ["Üha kiirema numbrite otsingu tabelis", "Lühikese ja ausa tähelepanu soojenduse", "Võimaluse näha, kuidas uni ja väsimus keskendumist mõjutavad"],
            },
            bad: {
              title: "Ei anna (praeguste andmete järgi)",
              items: ["Märgatavalt kiiremat lugemist sama mõistmisega", "Paremat tähelepanu igapäevaelus, väljaspool tabelit"],
            },
          },
          {
            t: "p",
            text: "Lugemisuuringute ülevaade näitab, et need silmaharjutused ei õpeta lugema märgatavalt kiiremini ilma mõistmist kaotamata. Ajutreeningu uuringute ülevaade leidis omakorda, et edu jääb peamiselt treenitud ülesandesse. Seepärast pea tabelit tähelepanutreeninguks, mitte kõige lühemaks teeks kiirlugemiseni.",
          },
          {
            t: "cta",
            href: "/kognitiivsed-testid/stroopi-test",
            title: "Veel üks tähelepanuharjutus",
            text: "Stroopi test: vali tindi värv, mitte sõna, ja märka, kuidas automaatne lugemine segab.",
            button: "Testi juurde",
          },
          {
            t: "p",
            text: "Puhast kiirust mõõdad [reaktsioonitestiga](/kognitiivsed-testid/reaktsioonitest).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mis on Schulte tabel?",
        a: "Ruudukujuline tabel (klassikaline – 5×5) numbritega 1–25 juhuslikus järjekorras. Ülesanne on need võimalikult kiiresti leida ja näidata kasvavas järjekorras. Seda kasutatakse tähelepanu, visuaalse otsingu ja perifeerse nägemise arendamiseks.",
      },
      {
        q: "Mida tabel arendab?",
        a: "Peamiselt visuaalset otsingut ja püsivat tähelepanu: õpid kiiresti leidma vajalikku numbrit sarnaste seast. Sageli öeldakse, et tabel avardab vaatevälja, kuid veenvaid tõendeid selle kohta pole. Ausam on rääkida just selle ülesande treenimisest.",
      },
      {
        q: "Milline aeg on 5×5 tabeli puhul hea?",
        a: "Veebiversioonidel ühist normi pole: aeg sõltub seadmest, tabeli suurusest ja puudutamise viisist. Esimestel treeningutel paraneb tulemus tavaliselt kiiresti, seega jälgi oma rekordit, mitte kellegi teise oma.",
      },
      {
        q: "Kui palju päevas treenida?",
        a: "Piisab mõnest tabelist, umbes 5 minutist päevas. Lühikesed regulaarsed treeningud toimivad paremini kui üks pikk ja kui saabub väsimus, lakkab aeg paranemast.",
      },
      {
        q: "Kas tabel aitab kiirlugemisele kaasa?",
        a: "Kiirlugemise kursustel kasutatakse seda, et silmad haaraksid ühe pilguga rohkem. Lugemisteadlased on skeptilised: tabel ise ei kiirenda lugemist sama mõistmisega. See on tähelepanutreening, mitte kõige lühem tee kiirlugemiseni.",
      },
      {
        q: "Kas liigutada silmi või hoida pilk keskel?",
        a: "Klassikaline nõuanne on hoida pilk keskpunkti lähedal ja otsida numbreid perifeerse nägemisega. Alusta vaba otsinguga, aga kui kiirus kasvab, proovi pilk keskele fikseerida.",
      },
      {
        q: "Mis on punane-must tabel?",
        a: "Raskem variant (Gorbovi-Schulte tabel) kahevärviliste numbritega. Vaheldumisi näitad musti numbreid kasvavas ja punaseid kahanevas järjekorras, seega lülitud pidevalt kahe ülesande vahel.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulte tabelid iga päev taskus",
      body: "Mäng „Schulte tabelid“ rakenduses Brainura kasvab koos sinuga tase-tasemelt ja koos sellega veel 25 lühikest mängu mälu, tähelepanu ja loogika jaoks. Ilma reklaamideta.",
    },
    updated: U,
  },
];
