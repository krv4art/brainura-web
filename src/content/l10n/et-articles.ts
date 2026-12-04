// Eestikeelsed artiklid (04.12.2026): kiirlugemine, kuidas mälu parandada.
// Tuumad — docs/growth/seo/pages/learn/<key>.et.md. Faktid ja allikad nagu EN-is; IReST-i normi eesti keelele pole,
// seega lugemiskiiruse testi ja keskmise kiiruse artiklit pole. Pöördumine «sa».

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

export const ET_ARTICLES: Article[] = [
  // ───────────────────────── Kiirlugemine ─────────────────────────
  {
    key: "speed-reading",
    slug: "kiirlugemine",
    name: "Kiirlugemine",
    blurb: "Kas kiirlugemine toimib? Mida ütleb teadus ja kuidas päriselt kiiremini lugeda.",
    title: "Kiirlugemine: tehnikad, harjutused ja mis toimib",
    description:
      "Mida suudab uuringute järgi kiirlugemise tehnika ja kuidas lugeda kiiremini, mõistmist kaotamata. Meetodite ja harjutuste ülevaatega.",
    h1: "Kiirlugemine: mis päriselt toimib",
    cluster: "kiirlugemine · kiirlugemise tehnika · kuidas kiiremini lugeda",
    lead:
      "Kiirlugemine annab vähem, kui lubab: treenides kiireneb lugemine veidi, mitu korda kiiremini aga ainult mõistmise arvelt. Siin lühidalt, miks see nii on, milliseid meetodeid on teadlased kontrollinud ja mis aitab päriselt kiiremini lugeda.",
    takeaways: [
      "Silmad ei libise mööda rida, vaid **hüppavad ja peatuvad**; loed peatuste ajal, mis kestavad umbes veerand sekundit.",
      "Teravalt näed ainult väikest akent: umbes **14–15 tähte** paremale punktist, kuhu vaatad (mõõdetud inglise keeles). Ükski harjutus seda märgatavalt ei laienda.",
      "Kui kiirus ületab tunduvalt tavalise, **langeb mõistmine**: see on 2016. aasta suure ülevaate peamine järeldus.",
      "Päriselt aitavad tagasihoidlikud asjad: rohkem lugeda, laiendada sõnavara ja teadmisi, teksti teadlikult silmitseda, segajad kõrvaldada.",
    ],
    sections: [
      {
        id: "kuidas-loeme",
        h2: "Kuidas lugemine tegelikult käib",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "kestab tavaline pilgu peatus: siis sa loed" },
              { value: "7–9", label: "tähte – tüüpiline silmahüpe inglise keeles" },
              { value: "14–15", label: "tähte paremale näeb silm teravalt (ingl. k.)" },
            ],
          },
          {
            t: "p",
            text: "Silmad liiguvad mööda rida kiirete hüpetega, **sakaadidega**, ja peatuvad **fiksatsioonidel**. Hüppe ajal ei näe me peaaegu midagi; loeme peatuste ajal. Kogenud lugeja teeb sekundis mitu fiksatsiooni.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Silmaliigutuste skeem mööda rida: fiksatsioonid punktidena, sakaadid nooltena, üks tagasipöördumine",
            caption: "Fiksatsioonid (punktid) ja sakaadid (nooled) tekstireas. Mõnikord pöördub pilk tagasi: see on regressioon.",
            brief: "Схема 16:9: строка эстонского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-эстонски: fiksatsioon, sakaad, regressioon.",
          },
          {
            t: "p",
            text: "Iga fiksatsiooni ajal on terav ainult väike ala: inglise keeles mõõtes umbes 14–15 tähte punktist paremale ja mõned vasakule. Sellest kaugemal on sõnad äratundmiseks liiga udused. See silma piir on peamine põhjus, miks kursuste suured lubadused vastu seina põrkuvad.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Umbes 10–15% silmaliigutustest lugemisel läheb **tagasi**. Need regressioonid juhtuvad tavaliselt siis, kui midagi jääb arusaamatuks. Need on osa mõistmise tööst, mitte halb harjumus, mida tuleks välja juurida.",
          },
        ],
      },
      {
        id: "meetodid",
        h2: "Kiirlugemise tehnika: mida ütleb teadus",
        blocks: [
          {
            t: "p",
            text: "2016. aastal võrdles juhtivate lugemisteadlaste rühm hoolikalt kursuste lubadusi uuringutega. Nii nägid välja populaarseimad meetodid.",
          },
          {
            t: "table",
            head: ["Meetod", "Mida lubab", "Mida näitavad uuringud"],
            rows: [
              ["**Lugemine sõrme või osutiga**", "Silmad liiguvad ühtlaselt", "Aitab hoida tempot ja tähelepanu. Tõendeid, et loed nii mitu korda kiiremini täieliku mõistmisega, pole."],
              ["**Terve rida ühe pilguga**", "Kasutada perifeerset nägemist ja haarata rohkem", "Terav aken on väike. Sellest kaugemal olevaid sõnu sa ära ei tunne: „nägemine“ ei tähenda lugemist."],
              ["**Sisehääle väljalülitamine**", "Subvokalisatsioon pidurdab", "Sisehääl pigem aitab mõistmist, eriti raskete tekstide lugemisel."],
              ["**Rakendused sõna-sõnalt** (RSVP)", "Pole üleliigseid silmaliigutusi", "Võtavad võimaluse tagasi pöörduda ja raskete tekstide mõistmine langeb."],
              ["**Teksti silmitsemine**", "Lugeda ainult olulist", "Õigustatud strateegia, kui tead, et vahetad kiiruse detailide vastu."],
            ],
          },
          {
            t: "compare",
            good: { title: "Tõsi", items: ["Teksti silmitsemine, kui oluline on ainult sisu", "Osuti, mis hoiab tähelepanu lehel", "Pealkirjade vaatamine enne lugemist"] },
            bad: { title: "Vale", items: ["Kolm korda kiiremini sama mõistmisega", "Harjutused, et „näha“ kogu lehte korraga", "Sisehääle väljalülitamine"] },
          },
        ],
      },
      {
        id: "mis-aitab",
        h2: "Kuidas kiiremini lugeda: mis päriselt aitab",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Loe rohkem ja mitmekesisemalt", text: "Kogenud lugejad on kiired peamiselt seetõttu, et tunnevad sõnad hetkega ära. Ja seda seepärast, et on neid juba mitu korda näinud." },
              { title: "Laienda sõnavara", text: "Iga tundmatu sõna on väike peatus. Mida vähem peatusi, seda sujuvamalt loed." },
              { title: "Kogu teadmisi teema kohta", text: "Tuttavaid teemasid loed kiiremini ja mõistad paremini: neis on vähem uut, mida töödelda." },
              { title: "Vaata kõigepealt ringi", text: "Vaata üle pealkirjad, esimene lõik ja lõpp. Kui tead, kuhu tekst viib, on seda lihtsam lugeda." },
              { title: "Silmitse teadlikult", text: "Paljude igapäevaste tekstide puhul on silmitsemine just see, mida vaja. Oluline on ausalt teada, et silmitsed." },
              { title: "Kõrvalda segajad", text: "Uuesti lugemine, sest tähelepanu hajus, maksab rohkem, kui annab ükski silmameetod." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Võrdle „enne“ ja „pärast“ kiiruse **ja** mõistmise järgi: võta sarnase raskusega tekst, mõõda aeg, arvuta sõnad minutis ja jutusta loetu lühidalt ümber. Kuu aja regulaarse lugemise järel korda.",
          },
        ],
      },
      {
        id: "harjutused",
        h2: "Lugemisharjutused: Schulte tabelid ja muud treeningud",
        blocks: [
          {
            t: "p",
            text: "Schulte tabelid ja sarnased veebiharjutused on paljudes kursustes. See on lõbus ja mõõdetav tähelepanu soojendus ning aeg tabelis tõesti paraneb. Andmed aga ei näita, et see parandaks lugemist täieliku mõistmisega. Seepärast treeni harjutuse enda rõõmuks.",
          },
          {
            t: "cta",
            href: "/kognitiivsed-testid/schulte-tabel",
            title: "Schulte tabel veebis",
            text: "Leia numbrid 1–25 järjest võimalikult kiiresti. Tabelid 3×3 kuni 7×7.",
            button: "Mängi",
          },
        ],
      },
      {
        id: "muudid",
        h2: "Kas kiirlugemine toimib? Müüdid ja faktid",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Õigete meetoditega loed 1000 sõna minutis ja saad kõigest aru.", fact: "Kui kiirus ületab tunduvalt tavalise, langeb mõistmine. Väga suurel kiirusel on see juba silmitsemine." },
              { myth: "Mööda rida tagasi minemine on halb harjumus.", fact: "Regressioonid on tavalise lugemise osa: need aitavad arusaamatusi parandada." },
              { myth: "Rakendused, mis näitavad sõnu ükshaaval, on lühim tee parema lugemiseni.", fact: "Need võtavad võimaluse tagasi pöörduda ja raskeid tekste mõistad halvemini." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Mis on kiirlugemine?", a: "Meetodite kogum, mis lubab lugemist tunduvalt kiirendada: osuti, tervete ridade lugemine, subvokalisatsiooni väljalülitamine, sõnade näitamine ükshaaval. Kursused lubavad tavalisest mitu korda suuremat kiirust." },
      { q: "Kas kiirlugemise tehnika toimib?", a: "Treenides veidi kiiremini lugeda – jah. Mitu korda kiiremini sama mõistmisega – ei. Uuringud näitavad, et väga suurel kiirusel inimesed teksti silmitsevad." },
      { q: "Kuidas kiiremini lugeda?", a: "Loe rohkem, laienda sõnavara ja teadmisi, vaata eelnevalt teksti ülesehitust, silmitse teadlikult seal, kus oluline on ainult sisu, ja kõrvalda segajad. Silmameetodid lisavad vähe." },
      { q: "Kas kiirlugemise harjutustel on mõtet?", a: "Silmaharjutused ja Schulte tabelid kiirendavad just nende harjutuste sooritamist. Andmeid, et need lugemist täieliku mõistmisega märgatavalt kiirendaksid, pole." },
      { q: "Kas sisehääl tuleb välja lülitada?", a: "Uuringud näitavad, et sisehääl aitab mõistmist, eriti raskete tekstide lugemisel. Kes seda alla surub, maksab tavaliselt mõistmisega." },
      { q: "Milline on keskmine lugemiskiirus?", a: "Suur metaanalüüs annab inglise keeles vaikselt lugevate täiskasvanute kohta umbes 238 sõna minutis. Eesti keele jaoks sellist standarditud normi pole, sõnade pikkus aga erineb keeliti, seega võrdle ainult oma tulemusi sama tüüpi tekstiga." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/kognitiivsed-testid/schulte-tabel", title: "Schulte tabel", body: "Tähelepanu ja visuaalse otsingu harjutus veebis." },
      { href: "/loogikamangud/peegelkiri", title: "Peegelkiri", body: "Loe peegeldatud tekst ja vasta küsimusele." },
      { href: "/artiklid/toomalu", title: "Töömälu", body: "Miks pikka lauset tuleb kaks korda lugeda." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Kuidas mälu parandada ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "kuidas-malu-parandada",
    name: "Kuidas mälu parandada",
    blurb: "Mida kinnitavad uuringud, kas ajumängud aitavad ja millised harjumused toimivad kõige paremini.",
    title: "Kuidas mälu parandada: mis toimib ja mis mitte",
    description:
      "Kuidas mälu parandada uuringute järgi: uni, enesekontroll, hajutatud kordamine, liikumine. Ja kas mälutreening ajumängudega aitab.",
    h1: "Kuidas mälu parandada: mis toimib ja mis mitte",
    cluster: "kuidas mälu parandada · mälutreening · mälu ja keskendumine",
    lead:
      "Mälu aitavad kõige rohkem uni, enesekontroll korduva lugemise asemel, hajutatud kordamine ja regulaarne liikumine. Ajumängud parandavad sinu tulemust mängus endas, igapäevasele mälule annavad aga vähe.",
    takeaways: [
      "**Uni** kinnistab mälestusi; unepuudus nõrgestab kindlalt tähelepanu ja õppimist.",
      "**Enesekontroll** (meenutada, mitte uuesti lugeda) aitab mälu rohkem kui korduv lugemine.",
      "**Hajutatud kordamine** mitme päeva jooksul võidab kõige korraga päheõppimise.",
      "**Aeroobne liikumine** on vanematel inimestel seotud parema mäluga.",
      "**Ajumängud** parandavad kindlalt tulemust mängus, igapäevasele mälule annavad aga vähe: kolm suurt allikat on siin üksmeelel.",
    ],
    sections: [
      {
        id: "mis-toimib",
        h2: "Kuidas mälu parandada: mis on tõestatud",
        blocks: [
          {
            t: "table",
            head: ["Harjumus", "Miks aitab", "Kuidas alustada"],
            rows: [
              ["**Uni**", "Mälestuste kinnistumine toimub peamiselt une ajal; vähene uni nõrgestab tähelepanu ja õppimist", "Mine magama regulaarsel ajal, eriti enne päevi, mil õpid"],
              ["**Enesekontroll**", "Info mälust meenutamine aitab rohkem kui selle uuesti lugemine", "Pärast lugemist sulge raamat ja kirjuta üles, mida mäletad"],
              ["**Hajutatud kordamine**", "Kordamine mitme päeva jooksul toimib paremini kui kõik korraga", "Korda päeva pärast, mõne päeva pärast ja nädala pärast"],
              ["**Liikumine**", "Aeroobne tegevus on vanematel inimestel seotud parema mälu ja suurema hipokampusega", "Reipad jalutuskäigud peaaegu igal nädalapäeval"],
            ],
          },
          {
            t: "p",
            text: "Aju pikaajalise tervisega seostatakse ka sotsiaalseid sidemeid ja päriselt uute oskuste, näiteks keele või pilli, omandamist.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Kas mälu saab parandada või taastada?",
            text: "Unustamise põhjused on tavaliselt igapäevased: unepuudus, stress, mitu tööd korraga, info, mida ainult silmitsesid, mitte ei õppinud. Mida sa kunagi korralikult meelde ei jätnud, seda ka ei mäleta. Kui märkad, et mälu halveneb tunduvalt, pea nõu arstiga.",
          },
        ],
      },
      {
        id: "mangud",
        h2: "Mälutreening mängudega: kas see tõesti aitab?",
        blocks: [
          { t: "p", text: "Teadlased eristavad kaht liiki edu. Nende erinevus ongi kogu ajutreeningu lugu." },
          {
            t: "compare",
            good: { title: "Lähiülekanne: kindel", items: ["Kõrgem tulemus treenitud mängus", "Paremad tulemused väga sarnastes ülesannetes", "Nähtav mõne päeva või nädalaga"] },
            bad: { title: "Kaugülekanne: vähe andmeid", items: ["Sõnade ja kohtumiste meelespidamine", "Pika vestluse lõnga jälgimine", "Intelligentsus ja igapäevaelu tervikuna"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "täiskasvanut treenis 6 nädalat veebis (2010)" },
              { value: "2 832", label: "vanemat inimest, jälgiti 10 aastat (ACTIVE)" },
              { value: "2016", label: "suur ajutreeningu andmete ülevaade" },
            ],
          },
          {
            t: "table",
            head: ["Uuring", "Mida tehti", "Mis selgus"],
            rows: [
              ["**Owen jt, 2010** (Nature)", "11 430 täiskasvanut treenisid kuus nädalat veebis mälu, mõtlemist ja tähelepanu", "Edu treenitud ülesannetes; treenimata testides, isegi sarnastes, peaaegu mitte mingit"],
              ["**ACTIVE**, 10-aastane jälgimine (2014)", "2 832 üle 65-aastast inimest tegid mälu, mõtlemise või töötlemiskiiruse treeningut", "Mõtlemise ja kiiruse kasu püsis; mälurühmas kadus. Kõik rühmad teatasid väiksematest raskustest igapäevaelus (enesehinnang)"],
              ["**Simons jt, 2016** (ülevaade)", "Psühholoogid kontrollisid uuringuid, millele ajutreeningu firmad toetuvad", "Palju andmeid edu kohta treenitud ülesannetes, vähem sugulasülesannetes, peaaegu mitte midagi igapäevaoskuste kohta"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "2016. aastal sõlmis USA Föderaalne Kaubanduskomisjon (FTC) ühe ajutreeningut pakkuva firmaga kokkuleppe reklaamilubaduste pärast, mida peeti tõendamatuks. Suured lubadused mälu, hinnete või vananemise aeglustamise kohta on põhjus skeptitsismiks.",
          },
        ],
      },
      {
        id: "viis-minutit",
        h2: "Mäluharjutused: viis minutit päevas",
        blocks: [
          { t: "p", text: "Ühenda ajumängud sellega, mida toetavad andmed. Lihtne päevakava:" },
          {
            t: "steps",
            items: [
              { title: "Soojendus mänguga (2 min)", text: "Vali see, mis lõbustab: mõistatus, mälukaardid või Schulte tabel." },
              { title: "Meenuta midagi päris (2 min)", text: "Kirjuta ilma märkmeteta üles kolm eilset mõtet. See on enesekontroll." },
              { title: "Planeeri kordamine (1 min)", text: "Märgi üles, mida kordad mõne päeva pärast: nii toimib hajutamine." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Kui mälu tekitab muret",
            text: "Mängud ei asenda arstivisiiti. Kui sind muretsevad sinu enda või lähedase mälu muutused, pea nõu arstiga: tal on selleks kontrollitud vahendid. Ettevaatust ka ravimite, vitamiinide ja toidulisanditega „mälule“: nende lubadused on tõenditest kaugel ees.",
          },
        ],
      },
      {
        id: "miks-mangida",
        h2: "Miks siis mängida?",
        blocks: [
          { t: "p", text: "Lühike igapäevane mäng võib iseenesest olla hea harjumus. Ainult valida tuleb see õigetel põhjustel." },
          {
            t: "ul",
            items: [
              "**Viis minutit päris tähelepanu.** Ilma teavitusteta, üks ülesanne.",
              "**Nähtav edu.** Tulemuse parandamine selles, mida treenid, on meeldiv ja see on päris edu selles oskuses.",
              "**Päeva baromeeter.** Tulemused muutuvad unepuudusest, stressist ja kellaajast ning see ütleb midagi.",
              "**Rõõm.** Lõbustav mõistatus on parem kui lõputu kerimine sotsiaalmeedias.",
            ],
          },
          {
            t: "p",
            text: "Brainura on rakendus treeninguks ja meelelahutuseks: me ütleme, et mängud treenivad ülesandeid, millele need toetuvad, ega luba, et need midagi määravad, ravivad või millegi eest kaitsevad.",
          },
        ],
      },
    ],
    faq: [
      { q: "Kas ajumängud aitavad mälu parandada?", a: "Need parandavad kindlalt tulemust mängudes endis ja väga sarnastes ülesannetes. Andmeid, et need parandaksid igapäevast mälu, peaaegu pole." },
      { q: "Kuidas parandada mälu ja keskendumist?", a: "Peamiselt sellega, kuidas õpid ja meenutad: maga hästi, kontrolli end korduva lugemise asemel, korda hajutatult, liigu ja hoia sotsiaalseid sidemeid. Keskendumist aitab lisaks segajate kõrvaldamine. See on palju paremini põhjendatud kui mängud üksi." },
      { q: "Kuidas mälu igapäevaelus treenida?", a: "Ühenda mõned harjumused: regulaarne uni, päeva jooksul õpitu meenutamine ilma abivahenditeta, kordamine mõne päeva pärast ja jalutuskäik või muu aeroobne liikumine. Mõju liitub nädalate jooksul." },
      { q: "Kas lühimälu saab treenida?", a: "Konkreetse ülesande, näiteks kaardipaaride või esemete asukohtade meeldejätmise treening parandab just seda ülesannet. Et kasu oleks ka igapäevaelus, on vaja teadlikke võtteid: nimetada nähtut ja kujutleda pilti." },
      { q: "Kui palju aega päevas ajumängudele pühendada?", a: "Piisab mõnest minutist. Lühikesi regulaarseid treeninguid on lihtsam hoida; pikad toovad rohkem väsimust kui kasu." },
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
      { href: "/kognitiivsed-testid/malutest", title: "Mälutest veebis", body: "Lühimälu ja töömälu maht kahe minutiga." },
      { href: "/artiklid/toomalu", title: "Töömälu", body: "Mis on töömälu ja mis seda päriselt aitab." },
      { href: "/loogikamangud/paaride-leidmise-mang", title: "Paaride leidmise mäng", body: "Mälukaardid, mängida saab kohe." },
    ],
    published: "2026-12-04",
  },
];
