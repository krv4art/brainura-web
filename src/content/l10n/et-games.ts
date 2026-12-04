// Eestikeelsed mängude lehed (04.12.2026, sama komplekt mis EN). Tuumad — docs/growth/seo/pages/games/<key>.et.md.
// Mehaanika nagu ingliskeelsetel lehtedel (kontrollitud rakenduse koodis). Mängude nimed nagu rakenduses
// (lib/models/brain_training/exercise_names/et.dart). Pöördumine «sa», jutumärgid „…“.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-04";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Mängu nimi on sageli põhiline märksõna: alt-tekstis ja allkirjas seda ei korda, lühikestel lehtedel oleks see üleliigne.
  alt: "Mängu ekraanipilt rakenduses Brainura",
  caption: "Nii näeb mäng välja rakenduses Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять эстонский интерфейс (capture_web.py --lang et).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium-mäng",
  text: "Premium-mängud kuuluvad Premium-tellimusse.",
};

/** Eestikeelsete testide aadressid. */
export const T = {
  memory: "/kognitiivsed-testid/malutest",
  reaction: "/kognitiivsed-testid/reaktsioonitest",
  schulte: "/kognitiivsed-testid/schulte-tabel",
  stroop: "/kognitiivsed-testid/stroopi-test",
};

export const ET_GAMES: LocalizedGame[] = [
  // ───────────────────────── Paaride leidmise mäng (Mälukaardid) ─────────────────────────
  {
    key: "card-match",
    slug: "paaride-leidmise-mang",
    name: "Mälukaardid",
    blurb: "Pööra kaarte ja leia kõik ühesugused paarid.",
    page: {
      title: "Paaride leidmise mäng veebis: mälukaardid täiskasvanutele",
      description:
        "Paaride leidmise mäng täiskasvanutele: jäta kaardid meelde, pööra kaks korraga ja leia kõik paarid. Väljad 4×4 kuni 8×8 ja nipid, kuidas rohkem meelde jätta.",
      h1: "Paaride leidmise mäng veebis täiskasvanutele",
      cluster: "paaride leidmise mäng · mälukaardid · kaardimäng mälule",
      lead:
        "Tuntud paaride leidmise mäng, ainult täiskasvanutele: mõne sekundi näed kaarte avatuna, siis pöörad neid kaks korraga ja otsid kõik paarid võimalikult väheste vigadega. Sellel lehel algab mäng kohe.",
      howToPlay: [
        { title: "Jäta meelde", text: "Vooru alguses on kõik kaardid hetkeks avatud. Jäta meelde nii palju kui suudad." },
        { title: "Pööra kaks", text: "Kaardid pöörduvad tagurpidi. Puudutusega pöörad kaks." },
        { title: "Paar või vihje", text: "Kui need on ühesugused, jäävad avatuks. Kui mitte, pöörduvad tagasi, aga sa tead kaht kohta rohkem." },
        { title: "Puhasta laud", text: "Leia kõik paarid võimalikult väheste vigadega: mida vähem mööda pandud käike, seda parem tulemus." },
      ],
      sections: [
        {
          id: "tasemed",
          h2: "Paaride leidmise mäng: kuidas tasemed kasvavad",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "paari: väljast 4×4 kuni 8×8" },
                { value: "3 s → 1 s", label: "meeldejätmiseks, enne kui kaardid pöörduvad" },
                { value: "Tasuta", label: "rakenduses, ilma reklaamideta" },
              ],
            },
            {
              t: "table",
              head: ["Väli", "Paare", "Mida on vaja"],
              rows: [
                ["**4×4**, 1. tase", "8", "Kaarte on lihtne meelde jätta."],
                ["Keskmised väljad", "järk-järgult rohkem", "Jäta mõned kaardid kindlalt meelde, mitte kõik uduselt."],
                ["**8×8**, kõrged tasemed", "32", "Meetod: vaata rida realt ja hoia iga nähtud kaart meeles."],
              ],
            },
            {
              t: "p",
              text: "Tase järgib sinu tulemust: kui läheb hästi, tõuseb; halvemal päeval langeb veidi. Suurtel väljadel ära pööra juhuslikku kaarti, kui tead juba kindlat paari.",
            },
            shot("Mälukaardid", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "nipid",
          h2: "Mälukaardid: kuidas rohkem kaarte meelde jätta",
          blocks: [
            {
              t: "ul",
              items: [
                "**Vähem, aga kindlalt.** Ülevaatuse ajal jäta meelde üks rida või üks nurk. Kes tahab haarata kogu välja, ei jäta tavaliselt midagi kindlalt meelde.",
                "**Nimeta nähtut.** Mõttes öeldud „kass, üleval vasakul“ püsib mälus paremini kui ainult pilt.",
                "**Kõigepealt servad.** Nurki ja servi on lihtsam meelde jätta kui ruute suure välja keskel.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Nipp „tasuta paar“",
              text: "Ei tea ühtki paari? Pööra kõigepealt **uus kaart**, mida pole veel avatud. Kui see ühtib meeldejäetud kaardiga, on paar sinu.",
            },
          ],
        },
        {
          id: "mida-arendab",
          h2: "Mida paaride mäng arendab",
          blocks: [
            {
              t: "p",
              text: "See mäng toetub **visuaalsele töömälule** – lühiajalisele meeles hoidmisele, kuidas miski välja nägi ja kus see asus. Iga mööda pandud käik lisab kaardi ja koha, mida tuleb meeles hoida, kuni leiad paari.",
            },
            {
              t: "p",
              text: "Pane tähele: eesti keeles tähendab „mälumäng“ tavaliselt viktoriini ehk teadmiste mängu. Siin on jutt kaartidega mängust, kus loeb nähtu meelespidamine, mitte faktid.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "See mäng parandab mälu igapäevaelus.",
                  fact: "Treening parandab kindlalt tulemust mängus; tõendeid, et see kandub üle igapäevasele mälule, peaaegu pole.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Kui suur on sinu mälumaht?",
              text: "Proovi tasuta mälutesti veebis: numbrid järjest ja tagurpidi või järjekord tabelis.",
              button: "Testi juurde",
            },
          ],
        },
      ],
      faq: [
        { q: "Kuidas paaride leidmise mängu mängitakse?", a: "Kõik kaardid on pildiga allapoole. Igal käigul pöörad kaks: kui need on ühesugused, jätad paari endale; kui mitte, pöörad tagasi ja jätad meelde, kus need asuvad. Mäng lõpeb, kui kõik paarid on leitud." },
        { q: "Kas mälukaardid sobivad täiskasvanutele ja eakatele?", a: "Jah: see on lihtne ja lõbus viis proovida visuaalset lühimälu, suured väljad panevad proovile aga ka kogenud mängijad. Oota edu mängus; lubadusi parema igapäevamälu kohta uuringud ei kinnita." },
        { q: "Mitu kaarti mängus on?", a: "Rakenduses Brainura algab mäng 16 kaardiga (8 paari), kõrgeimatel tasemetel on neid 64 (32 paari)." },
        { q: "Kas mäng on tasuta?", a: "Jah. „Mälukaardid“ on üks 13 tasuta mängust rakenduses Brainura, ilma reklaamideta. Sellel lehel saad seda kohe ka veebis mängida." },
        { q: "Milline strateegia on parim?", a: "Jäta ülevaatuse ajal hästi meelde mõned kohad, pööra enne arvamist uusi kaarte, aga teadaolev paar võta kohe. Suurtel väljadel võidab meetod juhuse." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 mäng (Ühenda arvud) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-mang",
    name: "Ühenda arvud",
    blurb: "Libista plaate, ühenda võrdsed arvud ja jõua võimalikult kaugele.",
    page: {
      title: "2048 mäng veebis: reeglid, strateegia ja nipid",
      description:
        "2048 mäng veebis: kuidas see toimib, kuidas plaadid ühinevad ja nurgastrateegia, millega võidad. „Ühenda arvud“ ilma taimeri ja reklaamideta.",
      h1: "2048 mäng: reeglid, strateegia, rekord",
      cluster: "2048 mäng · 2048 online · 2048 strateegia",
      lead:
        "Libistad kõiki plaate korraga, võrdsed arvud ühinevad oma summaks ja eesmärk on võimalikult suur plaat, enne kui väli täitub. Peamine strateegia on lihtne: hoia suurimat plaati nurgas.",
      howToPlay: [
        { title: "Libista", text: "Noolte abil libistad kõik plaadid korraga ühele poole." },
        { title: "Ühenda", text: "Kaks võrdset plaati muutuvad kokku puutudes üheks kahekordse väärtusega: 2 + 2 = 4, 4 + 4 = 8 jne." },
        { title: "Uus plaat", text: "Pärast iga käiku ilmub vabale ruudule uus väike plaat." },
        { title: "Üha kõrgemale", text: "Mäng lõpeb, kui ükski käik enam välja ei muuda. Tulemus on sinu suurim plaat." },
      ],
      sections: [
        {
          id: "punktid",
          h2: "2048 mäng rakenduses Brainura: punktid ja tähed",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "plaat ★ eest" },
                { value: "512", label: "plaat ★★ eest" },
                { value: "1024", label: "plaat ★★★ eest" },
              ],
            },
            {
              t: "p",
              text: "Rakenduses Brainura pole sellel mängul tasemeid: iga partii on sama mõistatus ja raskus peitub väljas endas. **Pole taimerit ega käikude piirangut**, seega on „Ühenda arvud“ Brainura rahulik mäng. See premeerib neid, kes mõtlevad mõne käigu ette, mitte kiireid reflekse.",
            },
            shot("Ühenda arvud", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strateegia",
          h2: "2048 strateegia: kuidas võita",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Vali nurk", text: "Hoia seal suurimat plaati. Peaaegu iga hea partii ehitatakse nurga ümber, suured arvud ühe serva ääres." },
                { title: "Mängi kahes või kolmes suunas", text: "Mõnikord tuleb nurgast lahkuda: siis võib suure plaadi koha võtta väike." },
                { title: "Hoia serv täis", text: "Kui suurte plaatide rida on alati täis, ei riku külgsuunalised käigud korda." },
                { title: "Ühenda väikesed plaadid vara", text: "Laiali pillutatud kahed ja neljad täidavad välja kiiresti ja lõpetavad mängu." },
              ],
            },
            {
              t: "compare",
              good: { title: "Tee", items: ["Ehita serva äärde kahanev rida", "Mõtle enne iga käiku samm ette", "Korrasta väikesed plaadid vara"] },
              bad: { title: "Väldi", items: ["Libistamist kõigis neljas suunas", "Suure plaadi nurgast välja tõmbamist", "Väikeste plaatide kuhjumist"] },
            },
          ],
        },
        {
          id: "naide",
          h2: "Kuidas plaadid ühinevad: käikude näide",
          blocks: [
            {
              t: "table",
              head: ["Käik", "Rida väljal", "Mis juhtub"],
              rows: [
                ["Algus", "2 · 2 · 4 · 8", "Neli plaati reas"],
                ["Vasakule", "4 · 4 · 8 · —", "Kaks kahte muutuvad neljaks, ülejäänud nihkuvad"],
                ["Jälle vasakule", "8 · 8 · — · —", "Kaks nelja muutuvad kaheksaks"],
                ["Jälle vasakule", "16 · — · — · —", "Kaks kaheksat muutuvad kuueteistkümneks"],
              ],
              note: "Ühe käigu jooksul ühineb plaat kõige rohkem korra, seega kestab see ahel kolm käiku.",
            },
          ],
        },
        {
          id: "ajalugu",
          h2: "Kust 2048 pärineb",
          blocks: [
            {
              t: "p",
              text: "Plaatide ühendamise mängud muutusid 2014. aastal tohutult populaarseks pärast avatud lähtekoodiga veebimängu, mille eesmärk oli 2048 plaat ja mis sai inspiratsiooni varasematest mobiilimängudest. Reeglid õpid mõne sekundiga, planeerimine on aga üllatavalt sügav.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kas „Ühenda arvud“ on sama mis 2048?", a: "Reeglid on samad: libista, ühenda võrdsed arvud ja ära lase väljal täituda. Rakenduses Brainura saad tähti ka 256, 512 ja 1024 plaadi eest, mitte ainult 2048 eest." },
        { q: "Kas taimer on?", a: "Ei. Pole taimerit ega käikude piirangut: iga käiku saad rahulikult kaaluda." },
        { q: "Kuidas 2048 võita ja milline strateegia on parim?", a: "Hoia suurimat plaati nurgas, ehita selle serva äärde kahanev rida ja väldi käike, mis tõmbavad suure plaadi nurgast välja." },
        { q: "Mida 2048 arendab?", a: "Mõne käigu ette planeerimist ja välja ülevaadet. Nagu iga mõistatuse puhul jääb kasu peamiselt mängu endasse: andmeid kasu kohta igapäevaoskustele peaaegu pole." },
        { q: "Kas mäng on tasuta?", a: "Jah, „Ühenda arvud“ on rakenduses Brainura tasuta ja ilma reklaamideta. Sellel lehel mängid 2048 online kohe." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagrammid ─────────────────────────
  {
    key: "anagrams",
    slug: "anagrammid",
    name: "Anagrammid",
    blurb: "Pane segatud tähtedest sõna kokku, enne kui aeg saab otsa.",
    page: {
      title: "Anagrammid veebis: sõnad tähtedest",
      description:
        "Anagrammid täiskasvanutele: pane segatud tähtedest sõnu kokku, kuni aeg jookseb. Mis on anagramm, näited eesti keeles, tasemed ja nipid kiiremaks lahendamiseks.",
      h1: "Anagrammid: sõna segatud tähtedest",
      cluster: "anagrammid · sõnad tähtedest · anagrammid eesti keeles",
      lead:
        "Mäng toimib lihtsalt: saad peotäie segatud tähti ja otsid neist peidetud sõna, enne kui aeg saab otsa. Üks partii on lühike, aga peatuda on raske.",
      howToPlay: [
        { title: "Vaata", text: "Silmitse segatud tähti ja leia sõna, mille need moodustavad." },
        { title: "Kirjuta", text: "Sisesta vastus ja kinnita." },
        { title: "Abi", text: "Esimesel 50 tasemel võid küsida vihjet." },
        { title: "Kiiresti", text: "Igal sõnal on oma taimer. Lahenda nii palju kui suudad." },
      ],
      sections: [
        {
          id: "tasemed",
          h2: "Anagrammid: kuidas järk-järgult raskemaks läheb",
          blocks: [
            {
              t: "table",
              head: ["Tase", "Sõnad", "Mis muutub"],
              rows: [
                ["1–10", "Lihtsad, sagedased", "Umbes minut sõna kohta"],
                ["11–30", "Keskmiselt rasked", "Vähem aega"],
                ["31–40", "Rasked", "Veel vähem aega"],
                ["41–50", "Rasked", "**Liigsed tähed**, mis sõna juurde ei kuulu"],
                ["51+", "Rasked", "Liigsed tähed, **ilma vihjeteta**, tipus alla 20 sekundi"],
              ],
            },
            {
              t: "p",
              text: "Alates 41. tasemest pole kõiki nähtavaid tähti vaja, alates 51. tasemest abi enam pole. Koos muudavad need lõõgastava sõnamängu tõeliseks sõnavara prooviks ajasurve all.",
            },
            shot("Anagrammid", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "kiiremini",
          h2: "Sõnad tähtedest: kuidas kiiremini",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Otsi lõppe", text: "Paljud eesti sõnad lõpevad -ne, -us, -mine, -ja, -lik. Eralda lõpp ja alles jääb lühike tüvi." },
                { title: "Otsi topelttähti", text: "Pikad häälikud kirjutatakse kahe tähega: aa, ee, oo, kk, tt. Kaks samasugust tähte käivad sageli koos." },
                { title: "Otsi diftonge", text: "Ühendid nagu ai, ei, ui, au või õu esinevad sageli. Proovi neid sõna alguses või keskel." },
                { title: "Valjusti", text: "Uues järjekorras hääldatud tähed paljastavad sõna kiiremini kui pingsalt vahtimine." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Lahendatud näide",
              text: "**SUOTKA** → eralda lõpp -US → alles jäävad K, A, O, T → proovi KAOT- → **KAOTUS**.",
            },
          ],
        },
        {
          id: "naited",
          h2: "Anagrammid eesti keeles: näited",
          blocks: [
            {
              t: "table",
              head: ["Sõna", "Anagramm"],
              rows: [
                ["**MAJA**", "JAMA"],
                ["**LAPS**", "SALP"],
                ["**SUVI**", "VISU"],
              ],
              note: "Iga tähte kasutatakse täpselt üks kord, muutub ainult järjekord.",
            },
          ],
        },
        {
          id: "miks",
          h2: "Miks sõnamängud aju lõbustavad",
          blocks: [
            {
              t: "p",
              text: "Anagrammi lahendamine ehk tähtede segamine ja neist sõna kokkupanek sunnib otsima sõna mälust ebatavalisel teel: mitte tähendusest sõnani, vaid peotäiest tähtedest sõnani, mis neis peitub. Just selle otsingu tõttu on taipamise hetk nii meeldiv.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Regulaarne mängimine kiirendab tähekombinatsioonide ja sõnade otsimist. Hea harjumus, mitte teraapia: ajumängude uuringute järgi jääb edu peamiselt treenitud ülesandesse.",
            },
          ],
        },
      ],
      faq: [
        { q: "Mis on anagramm?", a: "Sõna või lause, mis saadakse teise sõna tähtede ümberpaigutamisel, kasutades iga tähte üks kord. „Maja“ ja „jama“ või „laps“ ja „salp“ on anagrammid." },
        { q: "Kas on ajapiirang?", a: "Jah. Igal sõnal on oma taimer: lihtsatel tasemetel umbes minut, kõrgeimatel alla 20 sekundi." },
        { q: "Kas see on anagrammide lahendaja?", a: "Ei, see on mäng: sõna paned kokku sina. Lahendajad, mis tähtedest sõnu moodustavad, on teine tööriist." },
        { q: "Kuidas anagramme kohe mängida?", a: "Siinsamas lehel: 60-sekundiline versioon, kus paned kokku nii palju sõnu kui suudad." },
        { q: "Kas anagrammid on tasuta?", a: "Jah, „Anagrammid“ on üks tasuta mängudest rakenduses Brainura, ilma reklaamideta." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "kuidas-lahendada-sudokut",
    name: "Sudoku",
    blurb: "Klassikaline 9×9, diagonaal- ja paaris-paaritu sudoku, ilma reklaamideta.",
    page: {
      title: "Kuidas lahendada sudokut: reeglid ja 3 võtet",
      description:
        "Kuidas lahendada sudokut: reeglid, kolm kasulikumat võtet ja tasemed algajatele ning kogenutele. Sudoku ilma reklaamideta rakenduses Brainura.",
      h1: "Kuidas lahendada sudokut: reeglid ja kolm võtet",
      cluster: "kuidas lahendada sudokut · sudoku · sudoku online",
      lead:
        "Reeglid on lihtsad: täida iga rida, iga veerg ja iga 3×3 ruut numbritega 1–9 ilma kordusteta. Kuidas lahendada sudokut kiiremini? Alusta ruutudest, kuhu sobib ainult üks number, siis otsi numbreid, millel on oma ruudus ainult üks koht: nii lahendad suurema osa ülesannetest.",
      howToPlay: [
        { title: "Täida ruudustik", text: "Igas reas, veerus ja 3×3 ruudus – numbrid 1–9." },
        { title: "Ilma kordusteta", text: "Number ei tohi korduda reas, veerus ega ruudus." },
        { title: "Kuidas sulle mugavam", text: "Kõigepealt lahter, siis number, või kõigepealt number, siis lahtrid. Numbripaneel on otse ruudustiku all." },
        { title: "Märkmed ja tagasivõtmine", text: "Kirjuta kandidaadid üles ja võta iga käik tagasi. Vale number kaob ruudustikust." },
      ],
      sections: [
        {
          id: "votted",
          h2: "Kuidas lahendada sudokut: kolm võtet, mis tasuvad ära",
          blocks: [
            {
              t: "table",
              head: ["Võte", "Kuidas toimib"],
              rows: [
                ["**Peidetud üksik**", "Jälgi alati üht numbrit. Kui 7 sobib ruudus ainult ühte lahtrisse, kuulub see sinna, isegi kui lahtril on teisi kandidaate."],
                ["**Paljas üksik**", "Kui lahtrisse on jäänud ainult üks võimalik number, kirjuta see sisse."],
                ["**Paar**", "Kaks rea lahtrit, kuhu sobivad ainult samad kaks numbrit: need numbrid kriipsutad rea ülejäänud lahtritest maha."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Nipid variantide jaoks",
              text: "Diagonaalsudokus on mõlemad diagonaalid kaks lisa-„rühma“: kontrolli ka neid. Paaris-paaritu sudokus vähendab märge „paaris“ või „paaritu“ lahtri kandidaate juba enne algust poole võrra.",
            },
          ],
        },
        {
          id: "algajatele",
          h2: "Sudoku lahendamise õpetus algajatele ja tasemed",
          blocks: [
            {
              t: "table",
              head: ["Tase", "Mõistatus", "Mis muutub"],
              rows: [
                ["1–10", "Klassikaline", "46 antud numbrit, ilma taimerita: piisab tähelepanelikust vaatamisest"],
                ["11–30", "Klassikaline", "Vähem antud numbreid, ilmub ajapiirang"],
                ["31–50", "**Diagonaalsudoku**", "Ka mõlemal peadiagonaalil on numbrid 1–9"],
                ["alates 51", "**Paaris-paaritu sudoku**", "Iga tühi lahter on märgitud paaris- või paarituks"],
                ["Kõrgeimad", "Segamini", "Režiimide vahetus, vaevu üle kahekümne antud numbri"],
              ],
            },
            {
              t: "p",
              text: "Algajatele on üks reegel: ära arva. Iga sisse kirjutatud number peab tulenema reeglitest ja kui jääd toppama, näitavad kandidaatide märkmed, kus on järgmine kindel samm. Esimesed tasemed on meelega ilma taimerita, et võtteid rahulikult harjutada. Kui peidetud ja paljad üksikud muutuvad rutiiniks, liigu paaride juurde: nendega avanevad ka raskemad ülesanded ja ruudustik täitub ilma ühegi oletuseta.",
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklaami, mitte ühtegi" },
                { value: "1", label: "lahendus ülesandel, leitav loogikaga" },
                { value: "Tasuta", label: "üks 13 tasuta mängust" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "miks",
          h2: "Mida sudoku igapäevaellu annab",
          blocks: [
            {
              t: "p",
              text: "Sudoku ei nõua arvutamist, ainult loogikat: iga sisse kirjutatud number on väike järeldus. Rahulik ja kaasahaarav viis mõneks minutiks keskenduda. Nagu iga mõistatuse puhul jääb kasu peamiselt sudokusse endasse; et see kandub üle teistele oskustele, pole tõestatud. Aga kui otsid sudoku online rakendust ilma reklaamide ja märkmetega, pakub Brainura just seda.",
            },
          ],
        },
      ],
      faq: [
        { q: "Millised on sudoku reeglid?", a: "9×9 ruudustik on jagatud üheksaks 3×3 ruuduks. Igas reas, veerus ja ruudus peab iga number 1–9 olema täpselt üks kord." },
        { q: "Kuidas sudokut kiiresti lahendada?", a: "Täida kõigepealt kõik ühe kandidaadiga lahtrid, siis otsi numberhaaval peidetud üksikuid. Märkmed vabastavad kandidaatide meeles pidamisest, tagasivõtmise nupp aga hirmust eksida." },
        { q: "Kuidas algajal sudokut lahendama hakata?", a: "Vali lihtne ülesanne paljude antud numbritega, liigu numberhaaval ja ära arva. Brainura esimestel tasemetel pole taimerit, seega õpid võtted selgeks kiirustamata." },
        { q: "Kas on olemas sudoku rakendus ilma reklaamideta?", a: "Brainuras reklaame pole. Sudoku on tasuta, nagu veel 12 mängu; Premium avab ülejäänud 26 mängust." },
        { q: "Mis on diagonaalsudoku?", a: "Variant, kus lisaks ridadele, veergudele ja ruutudele peab iga number 1–9 olema täpselt üks kord ka mõlemal peadiagonaalil." },
        { q: "Kas igal sudokul on üks lahendus?", a: "Jah, igal ülesandel on täpselt üks lahendus ja selle leiad loogikaga." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matemaatika ristsõna (Arvuristsõna) ─────────────────────────
  {
    key: "math-cross",
    slug: "matemaatika-ristsona",
    name: "Arvuristsõna",
    blurb: "Paiguta arvud nii, et kõik tehted ridades ja veergudes klapiksid.",
    page: {
      title: "Matemaatika ristsõna: reeglid ja lahendusnipid",
      description:
        "Matemaatika ristsõna täiskasvanutele: paiguta varust arvud nii, et kõik tehted klapiksid. Reeglid, tehete järjekord, nipid ja tasemed.",
      h1: "Matemaatika ristsõna: reeglid ja nipid",
      cluster: "matemaatika ristsõna · matemaatika mõistatused · arvuristsõna",
      lead:
        "See on ristsõna kujuga mõistatus: iga rida ja iga veerg on tehe ning varust võetud arvud paned tühjadesse lahtritesse nii, et kõik võrdused klapiksid. Iga varu arvu kasutad täpselt üks kord.",
      howToPlay: [
        { title: "Vaata ruudustikku", text: "Iga rida ja iga veerg on tehe." },
        { title: "Paiguta arv", text: "Puuduta arvu varus, siis tühja lahtrit." },
        { title: "Iga arv üks kord", text: "Paigutatud arvu puudutades võtad selle tagasi. Vale arv läheb varusse tagasi." },
        { title: "Vasakult paremale", text: "Tehteid loetakse vasakult paremale ja ülevalt alla, korrutamise eelisjärjekorrata." },
      ],
      sections: [
        {
          id: "naide",
          h2: "Näide, lahendatud samm-sammult",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Rida: □ + 4 = 9", text: "Puudu on ainult üks arv ja see on kohe näha: 9 − 4 = **5**." },
                { title: "Veerg: 5 × □ = 15", text: "Ristumiskohas on juba viis, tühja lahtrisse sobib **3**." },
                { title: "Kontrolli varu", text: "Kui varus on ainult üks kolm, on lahter valmis ja saad jätkata teiste arvudega." },
              ],
            },
            { t: "p", text: "Sarnaseid mõistatusi tunned ajakirjadest. Veebis seda ristsõna mängida ei saa: mäng on rakenduses Brainura, siin on aga reeglid ja lahendusnipid." },
          ],
        },
        {
          id: "mida-arendab",
          h2: "Matemaatika mõistatused täiskasvanutele: mida need arendavad",
          blocks: [
            {
              t: "p",
              text: "Vähe arvutamist, palju paigutamist: iga arv peab sobima kahte tehtesse korraga, ritta ja veergu. Vahetad pidevalt arvutamist ja kontrollimist ning pead meeles, millised varu arvud on juba kasutatud. Erinevalt laste matemaatikamängudest on siin loogika täiskasvanutele.",
            },
            {
              t: "compare",
              good: { title: "Mis köidab", items: ["Mitte ainult arvutada, vaid ka valida õige arv", "Tehete ristumiskohad on vihjed", "Vead on kohe näha: arv läheb tagasi"] },
              bad: { title: "Mida mitte oodata", items: ["Kirjalikku arvutamist nagu koolis", "Arvamine ei aita: varu on piiratud", "Lihtsaid võite kõrgetel tasemetel"] },
            },
          ],
        },
        {
          id: "tehete-jarjekord",
          h2: "Reegel, mis üllatab",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Ilma tehete eelisjärjekorrata",
              text: "Iga tehe arvutatakse täpselt kirjutatud järjekorras: **3 + 4 × 2 = 14**, sest 3 + 4 = 7 ja seejärel 7 × 2 = 14.",
            },
            shot("Arvuristsõna", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "tasemed",
          h2: "Tasemed: liitmisest jagamiseni",
          blocks: [
            {
              t: "table",
              head: ["Tase", "Tehted"],
              rows: [
                ["1–4", "Liitmine"],
                ["5–12", "+ lahutamine"],
                ["13–24", "+ korrutamine"],
                ["alates 25", "+ jagamine"],
              ],
            },
            { t: "p", text: "Ruudustikud kasvavad **7-st 14 tehteni**: rohkem tühje lahtreid, suuremad arvud ja pikemad tehete ahelad." },
          ],
        },
        {
          id: "lahendamine",
          h2: "Kuidas matemaatika ristsõna lahendada",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Alusta ühe tühja lahtriga", text: "Tehtes, kust puudub üks arv, arvutad lahtri kohe välja." },
                { title: "Kasuta varu", text: "Iga arv on seal üks kord. Kui lahtrisse sobib ainult üks varu arv, paiguta see: teistele lahtritele see enam ei sobi." },
                { title: "Ristumiskohad on võti", text: "Kahe tehte ristumiskohas olev arv peab sobima nii ritta kui veergu." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Mis on matemaatika ristsõna?", a: "Ruudustik, kus sõnade asemel moodustavad read ja veerud tehteid. Puuduvad arvud paigutad nii, et iga võrdus klapiks." },
        { q: "Kuidas selliseid matemaatika mõistatusi lahendada?", a: "Alusta tehetest, kust puudub üks arv, ja võrdle varuga: iga arvu kasutad üks kord. Kahe tehte ristumiskohad aitavad sobimatud kandidaadid välja jätta." },
        { q: "Miks on siin 3 + 4 × 2 võrdne 14-ga?", a: "Iga tehe ruudustikus arvutatakse rangelt vasakult paremale, ilma eelisjärjekorrata: kõigepealt 3 + 4 = 7, seejärel 7 × 2 = 14." },
        { q: "Kas „Arvuristsõna“ on tasuta?", a: "See on Premium-mäng, mis kuulub Premium-tellimusse." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Assotsiatsioonimäng (Sõnarühmad) ─────────────────────────
  {
    key: "word-groups",
    slug: "assotsiatsioonimang",
    name: "Sõnarühmad",
    blurb: "Sorteeri välja sõnad peidetud rühmadesse.",
    page: {
      title: "Assotsiatsioonimäng: leia peidetud sõnarühmad",
      description:
        "Mäng rakenduses Brainura: sorteeri sõnad peidetud rühmadesse. Lõkssõnad sobivad kahte rühma. Reeglid ja nipid, kuidas välja lahendada.",
      h1: "Assotsiatsioonimäng: leia peidetud kategooriad",
      cluster: "assotsiatsioonimäng · sõnade assotsiatsioonid · sõnamängud",
      lead:
        "Iga välja sõna kuulub täpselt ühte peidetud rühma ja sinu ülesanne on need kõik leida. Lõks: mõni sõna näeb välja nii, nagu kuuluks see kahte rühma korraga.",
      howToPlay: [
        { title: "Vaata välja", text: "Iga sõna kuulub ühte peidetud rühma." },
        { title: "Vali rühm", text: "Puuduta ühe rühma sõnu. Rühm lukustub, kui valid viimase sõna." },
        { title: "Mööda?", text: "Vale valik vilgub punaselt ja tühistatakse." },
        { title: "Kõrgemad tasemed", text: "Hiljem ilmuvad rühmata sõnad, lähedasemad kategooriad ja taimer." },
      ],
      sections: [
        {
          id: "raskus",
          h2: "Assotsiatsioonimäng: kust raskus tuleb",
          blocks: [
            { t: "p", text: "Raskus ei kasva siin sõnade arvust, vaid **lõksudest**:" },
            {
              t: "ul",
              items: [
                "**Kahetähenduslikud sõnad**, mis sobivad veenvalt sama välja kahte kategooriasse.",
                "**Lähedased kategooriad**, mille tähendused peaaegu kattuvad.",
                "**Liigsed sõnad**, mis ei kuulu ühtegi rühma.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Ilmselge rühm on sageli lõks",
              text: "Otsi kõigepealt rühma ilma vaieldavate sõnadeta, ahvatlevad jäta hilisemaks.",
            },
            shot("Sõnarühmad", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "naited",
          h2: "Sõnade assotsiatsioonid: lõksud näidetes",
          blocks: [
            {
              t: "table",
              head: ["Sõna", "Millistesse rühmadesse võiks kuuluda"],
              rows: [
                ["**HIIR**", "Loomad või arvuti seadmed"],
                ["**SULG**", "Linnu osad või kirjavahemärgid"],
                ["**VÕTI**", "Ukse osad või noodimärgid"],
                ["**KEEL**", "Kehaosad, keeled või pilli osad"],
              ],
              note: "Sõnanäited, mitte päris välja osa: need näitavad, kuidas kahetähenduslikkus muutub lõksuks.",
            },
          ],
        },
        {
          id: "lahendamine",
          h2: "Kuidas välja lahendada",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Leia ühetähenduslikud sõnad", text: "Ühe tähendusega sõna paljastab kindlalt oma kategooria." },
                { title: "Otsi kahetähenduslikkust", text: "Sõnad, mis sobivad kahe teemaga, on lõksud." },
                { title: "Loe kokku", text: "Kui rühm tundub ühe sõna võrra suurem, kuulub üks neist sõnadest mujale." },
                { title: "Raskeim lõpus", text: "Kui kõik muu on paigas, laheneb see sageli iseenesest." },
              ],
            },
          ],
        },
        {
          id: "keeled",
          h2: "Oma mäng igale keelele",
          blocks: [
            {
              t: "p",
              text: "Mängul pole üht õiget strateegiat, aga kord aitab: kõigepealt kogu väli silmadega, siis kindlad rühmad, lõpus vaieldavad sõnad. Kes alustab esimesest silma jäänud sõnast, langeb sageli lõksu juba esimese käiguga. Aitab ka valjusti nimetada, mis sõnu ühendab: „kõik on loomad“ või „kõike saab lukustada“. Nimetatud kategooriat on lihtsam teiste sõnadega kontrollida ja see paljastab sõna, mis kuulub sinna ainult näiliselt. Kui jääd toppama, otsi kõige vähem ilmset rühma: sageli on see lühim tee sihini.",
            },
            {
              t: "p",
              text: "Sõnakomplektid pole tõlked. Igal keelel on oma, eraldi koostatud sõnad ja kategooriad, sest head lõksud toimivad ainult ühe keele sees: sõnamängud ja kahetähenduslikkus elavad tõlke harva üle. Eesti komplekt on koostatud mitmetähenduslikest eesti sõnadest.",
            },
          ],
        },
      ],
      faq: [
        { q: "Mis on assotsiatsioonimäng?", a: "Mäng, kus sõnad on seotud tähenduse järgi: kategooriad, teemad või ühised omadused. Siin sorteerid välja sõnad rühmadesse, kuhu need kuuluvad." },
        { q: "Miks sobib sõna kahte rühma?", a: "Meelega. Sõnad, mis justkui kuuluvad kahte kategooriasse, on peamine raskuse allikas. Kuid ainult üks paigutus paneb iga sõna õigesse rühma." },
        { q: "Kas see mäng on tasuta?", a: "Jah, rakenduses Brainura on see tasuta ja ilma reklaamideta." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Peastarvutamine (Kiirarvutus) ─────────────────────────
  {
    key: "quick-math",
    slug: "peastarvutamine",
    name: "Kiirarvutus",
    blurb: "Peastarvutamine aja peale: lihtsast liitmisest mitmesammuliste teheteni.",
    page: {
      title: "Peastarvutamine: kiire arvutamine täiskasvanutele",
      description:
        "Peastarvutamine täiskasvanutele: tehted aja peale, liitmisest jagamiseni. Tasemed ja nipid, kuidas peast kiiremini arvutada.",
      h1: "Peastarvutamine: kiire arvutamise harjutus",
      cluster: "peastarvutamine · kiire arvutamine · matemaatika mängud",
      lead:
        "Saad tehte, mõned vastusevariandid ja taimeri. Vali õige võimalikult kiiresti: kiirus annab lisapunkte. Nii harjutad peastarvutamist lühikeste voorudena.",
      howToPlay: [
        { title: "Loe", text: "Tehe ilmub ekraani ülaossa." },
        { title: "Vali vastus", text: "Puuduta pakutud variantidest õiget." },
        { title: "Ära kõhkle", text: "Kiirus annab iga õige vastuse eest lisapunkte." },
        { title: "Tulemus", text: "Vooru lõpus näed täpsust ja punkte." },
      ],
      sections: [
        {
          id: "tasemed",
          h2: "Tasemed: liitmisest jagamiseni",
          blocks: [
            {
              t: "table",
              head: ["Tase", "Tehted", "Vastusevariandid"],
              rows: [
                ["1–10", "Liitmine, väikesed arvud", "3–4"],
                ["11–30", "+ lahutamine", "kasvab koos tasemega"],
                ["31–40", "+ korrutamine", "kasvab koos tasemega"],
                ["41+", "+ jagamine; tipus arvud kuni 200", "kuni 6"],
              ],
            },
            {
              t: "p",
              text: "Kuue variandi puhul hinnangust enam ei piisa. Tase järgib sinu tulemusi, nii et harjutus hoiab sind seal, kus tuleb keskenduda, aga võita veel saab.",
            },
            shot("Kiirarvutus", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "nipid",
          h2: "Kiire arvutamine: nipid",
          blocks: [
            {
              t: "table",
              head: ["Nipp", "Näide"],
              rows: [
                ["**Ümarda ja paranda**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Jaota arv osadeks**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Kõigepealt hinda**", "Vastust valides välistab umbkaudne hinnang sageli kohe suurema osa variantidest"],
                ["**Õpi toetuspunktid**", "Ruudud kuni 15-ni ning 25 ja 12 kordsed muudavad paljud tehted hetkeliseks"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Kõigepealt täpsus, siis kiirus. Kiire vale vastus maksab rohkem kui õige ja veidi aeglasem.",
            },
          ],
        },
        {
          id: "miks",
          h2: "Peastarvutamine täiskasvanuna: miks harjutada",
          blocks: [
            {
              t: "p",
              text: "Peastarvutamine on oskus nagu iga teine: lühikesed regulaarsed treeningud teevad selle kiiremaks ja kergemaks. Kulub ära restoraniarve jagamisel, hindade võrdlemisel või töös arvu kontrollimisel. Matemaatika mängud veebis on lihtsalt mugav viis treeningut mitte pooleli jätta.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Pea harjutust kasuliku oskuse arendamiseks, mitte „aju võimendiks“: ajutreeningu uuringud leiavad selgeima edu just treenitud ülesandes. Kooliülesanded on eraldi kategooria; see mäng on mõeldud täiskasvanutele.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Kui kiired on sinu refleksid?",
              text: "Proovi tasuta reaktsioonitesti: klõpsa, kui väli muutub roheliseks.",
              button: "Testi juurde",
            },
          ],
        },
      ],
      faq: [
        { q: "Milline arvutamisharjutus sobib täiskasvanule?", a: "Selline, mis kohandub sinu tasemega ja lisab veidi ajasurvet. „Kiirarvutus“ rakenduses Brainura teeb mõlemat, „Arvuristsõna“ lisab aga mõistatuse, kus iga arv peab sobima kahte tehtesse." },
        { q: "Millised tehted on sees?", a: "Kõigepealt liitmine, siis lahutamine (alates 11. tasemest), korrutamine (alates 31.) ja jagamine (alates 41.)." },
        { q: "Kuidas õppida peast kiiresti arvutama?", a: "Lühikesed igapäevased treeningud ja mõned nipid: ümarda ja paranda, jaota arvud osadeks ja tea toetuspunkte, näiteks ruute kuni 15-ni. Püüdle kõigepealt täpsuse poole, kiirus tuleb hiljem." },
        { q: "Kas „Kiirarvutus“ on tasuta?", a: "Jah, see on üks tasuta mängudest rakenduses Brainura, ilma reklaamideta." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
