// Eestikeelsed mängude lehed, teine osa (04.12.2026). Tuumad — docs/growth/seo/pages/games/<key>.et.md. Pöördumine «sa».

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./et-games";

const U = "2026-12-04";

export const ET_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Shikaku (Ristkülikud) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Ristkülikud",
    blurb: "Jaapani mõistatus Shikaku: jaga ruudustik arvude järgi ristkülikuteks.",
    page: {
      title: "Shikaku: loogikamõistatuse reeglid ja nipid",
      description:
        "Shikaku on Jaapani loogikamõistatus: jaga ruudustik ristkülikuteks, mille pindala võrdub neis oleva arvuga. Reeglid, nipid ja tasemed.",
      h1: "Shikaku: loogikamõistatus ristkülikutega",
      cluster: "Shikaku · loogikamõistatused · Jaapani mõistatused",
      lead:
        "Shikaku on Jaapani loogikamõistatus: jagad ruudustiku ristkülikuteks nii, et igas oleks täpselt üks arv ja see arv võrduks ristküliku pindalaga. Loed ainult ruute, kõik muu on loogika. Rakenduses Brainura on mängu nimi „Ristkülikud“.",
      howToPlay: [
        { title: "Joonista", text: "Libista sõrmega üle ruudustiku ja joonistad ristküliku." },
        { title: "Üks arv osas", text: "Igas ristkülikus on täpselt üks arv." },
        { title: "Pindala = arv", text: "Ruutude arv võrdub selle arvuga." },
        { title: "Täida kõik", text: "Kata kogu ruudustik ilma tühimike ja kattumisteta. Ristkülikut puudutades kustutad selle." },
      ],
      sections: [
        {
          id: "kujud",
          h2: "Milliseid ristkülikuid iga arv lubab",
          blocks: [
            {
              t: "table",
              head: ["Arv", "Võimalikud ristkülikud", "Kuidas see aitab"],
              rows: [
                ["1", "1×1", "Alati üks ruut: joonista kohe"],
                ["4", "1×4, 2×2, 4×1", "Kolm kuju, sageli sobib ainult üks"],
                ["5, 7 (algarvud)", "1×5, 5×1 · 1×7, 7×1", "Ainult sirged ribad: kõige rohkem kaks suunda"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Neli kuju: oota, kuni naabrid selguvad"],
              ],
            },
            shot("Ristkülikud", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "lahendamine",
          h2: "Kuidas Shikakut lahendada",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Alusta ilmsest", text: "Ühtedel ning nurkades või teiste arvude vahele surutud arvudel on sageli ainult üks võimalik kuju." },
                { title: "Vaata tühje ruute", text: "Kui ruuduni ulatub ainult ühe arvu ristkülik, kuulub ruut sellele. See avab sageli raske mõistatuse." },
                { title: "Kasuta algarve", text: "5 või 7 on alati sirge riba: kontrollid kõige rohkem kaht suunda." },
                { title: "Kontrolli pärast iga käiku", text: "Iga ristkülik võtab naabritelt võimalusi. Vaata, millised kõrvalolevad arvud on nüüd üheselt määratud." },
              ],
            },
          ],
        },
        {
          id: "loogikamoistatused",
          h2: "Loogikamõistatused Jaapanist: tasemed ja päritolu",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "esimesed ruudustikud, palju vihjeid" },
                { value: "10×10", label: "suurimad ruudustikud, vähem vihjeid" },
                { value: "1", label: "lahendus ülesandel, ilma arvamata" },
              ],
            },
            {
              t: "p",
              text: "Ruudustikud kasvavad 6×6, 7×7 ja 8×8 kaudu kuni 9×9 ja 10×10-ni. Mõistatus pärineb Jaapanist, kus seda populariseerisid loogikamõistatuste ajakirjad; maailmas tuntakse seda nime all **Shikaku** („jaga ruutudeks“), rakenduses Brainura – „Ristkülikud“.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Millised on Shikaku reeglid?", a: "Jaga ruudustik ristkülikuteks nii, et igas oleks täpselt üks arv ja selle pindala võrduks selle arvuga. Iga ruut kuulub ühte ristkülikusse." },
        { q: "Kas pean arvama?", a: "Ei. Igal ülesandel on rakenduses Brainura täpselt üks lahendus ja selle leiad ainult loogikaga." },
        { q: "Millised loogikamängud on sarnased?", a: "Sudoku ja kakuro kuuluvad samasse arvuruudustiku mõistatuste perre. Sudoku on ka rakenduses Brainura." },
        { q: "Kas „Ristkülikud“ on tasuta?", a: "See on Premium-mäng, mis kuulub Premium-tellimusse." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Peeglis joonistamine (Peegeljoonistus) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "peeglis-joonistamine",
    name: "Peegeljoonistus",
    blurb: "Joonista pildi teine pool telje suhtes sümmeetriliselt.",
    page: {
      title: "Peeglis joonistamine: joonista sümmeetriline pool",
      description:
        "Peeglis joonistamine kui ruumilise kujutlusvõime mäng: joonista pildi sümmeetriline pool ruut-ruudult. Peegelsümmeetria, tasemed ja nipid.",
      h1: "Peeglis joonistamine: lõpeta sümmeetriline pilt",
      cluster: "peeglis joonistamine · peegeljoonistus · peegelsümmeetria",
      lead:
        "Mäng algab poole pildiga ruudustikul. Joonista teine pool: täpne peegeldus peeglis, mis asetseb punktiirteljel, sõrmega, ruut-ruudult.",
      howToPlay: [
        { title: "Alusta telje juurest", text: "Puuduta alguspunkti punktiirjoonel." },
        { title: "Joonista", text: "Libista sõrme. Joon jääb sirgeks, suunda muutes aga lukustub nurk." },
        { title: "Paranda ettevaatlikult", text: "Mööda oma joont tagasi minnes see kustub, kuid iga kustutatud nurk maksab täpsust." },
        { title: "Siht", text: "Jõua sihtringini ja näed, kui täpne on sinu pool." },
      ],
      sections: [
        {
          id: "miks-raske",
          h2: "Miks peeglis joonistamine on raskem, kui tundub",
          blocks: [
            {
              t: "p",
              text: "Peegel vahetab vasaku ja parema poole, üles ja alla jätab aga paika. Käsi tahab kuju lihtsalt üle joonistada, seega on iga pööre väike otsus: telje poole või sellest eemale? Mida kaugemal on joon teljest, seda kergem on kaugust kaotada: ühe ruudu vea esimese nurga juures vead kaasa kuni sihini.",
            },
            {
              t: "table",
              head: ["Tase", "Mida joonistamise ajal näed"],
              rows: [
                ["1–10", "Õiget teed kahvatu jäljena"],
                ["11+", "Mitte midagi: joonistad pimesi, lahendus näidatakse sihis"],
                ["Kõrgemad", "Rohkem nurki ja rohkem eraldi pildiosi"],
              ],
            },
            shot("Peegeljoonistus", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "summeetria",
          h2: "Peegelsümmeetria ruudustikul: reegel kolmes reas",
          blocks: [
            {
              t: "p",
              text: "Peegelsümmeetria on kõikjal: liblika tiivad, paljude hoonete fassaadid, leht, meie enda nägu, mis siiski pole kunagi täiesti sümmeetriline. Kuna näeme seda pidevalt, tundub, et selle järele tegemine on lihtne. Aju tunneb sümmeetrilise kuju ära hetkega, aga selle punkt-punktilt kokkupanek on teine lugu: tuleb mõõta kaugusi ja peas suundi ümber pöörata. Seepärast eksivad ka kogenud joonistajad esimestel tasemetel kaldjoontega, kus muutuvad korraga suund ja kaugus teljest.",
            },
            {
              t: "table",
              head: ["Näidises", "Sinu joonistatud pooles"],
              rows: [
                ["Kaks ruutu teljest vasakul", "Kaks ruutu teljest paremal"],
                ["Joon üles ja paremale", "Joon üles ja vasakule"],
                ["Nurk üleval", "Nurk samal kõrgusel"],
              ],
              note: "Kaugused teljest jäävad samaks, horisontaalsed suunad pöörduvad ümber, kõrgus ei muutu.",
            },
          ],
        },
        {
          id: "nipid",
          h2: "Peegeljoonistus: kuidas teine pool täpselt joonistada",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Kõigepealt silmadega", text: "Pilk üle näidise enne algust säästab hilisemast kustutamisest." },
                { title: "Loe ruute, ära hinda silma järgi", text: "Iga peegeldatud nurk on teljest sama kaugel kui originaal." },
                { title: "Nurgast nurgani", text: "Leia näidise järgmine nurk, peegelda selle asukoht ja alles siis tõmba joon." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "See pole labori „peegeltest“",
              text: "Klassikalises laboriülesandes joonistad kuju üle, aga oma kätt näed ainult peeglis. Siin näed kätt tavaliselt, peegeldatud poole joonistad aga sina.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Mida peegeljoonistus arendab?", a: "Ruumilist kujutlusvõimet: hoida kuju peas ja seda ümber pöörata. Lõbus just selle oskuse harjutus; lubadusi suure kasu kohta ajule uuringud ei kinnita." },
        { q: "Kas see on sama mis mõlema käega korraga joonistamine?", a: "Ei. Mõlema käega korraga joonistamine on koordinatsioon: selleks on Brainuras mäng „Sünkroonjoonistus“. Siin joonistab üks käsi sümmeetrilise poole." },
        { q: "Kas see on peegeltest?", a: "Ei. Klassikalises testis joonistad kuju üle ja jälgid kätt peeglis. Siin näed kätt tavaliselt, peegeldatud poole joonistad aga sina." },
        { q: "Kas mäng on tasuta?", a: "See on Premium-mäng, mis kuulub Premium-tellimusse." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Näoilmed (Arva emotsioon) ─────────────────────────
  {
    key: "read-the-face",
    slug: "naoilmed",
    name: "Arva emotsioon",
    blurb: "Nimeta emotsioon näol – laiast naeratusest põlguse välgatuseni.",
    page: {
      title: "Näoilmed: emotsioonide äratundmise mäng",
      description:
        "Mäng „Arva emotsioon“: emotsioonide äratundmine näoilmete järgi – laiast naeratusest põlguseni – ja kuidas sarnaseid eristada.",
      h1: "Näoilmed: nimeta emotsioon näol",
      cluster: "näoilmed · emotsioonide äratundmine · mikroilmed",
      lead:
        "Põhimõte on lihtne: ilmub nägu ja sina nimetad emotsiooni, mida see väljendab. Kõrgetel tasemetel on näoilmed peenemad, välgatavad sekundi murdosa või on näha ainult silmad. Nii treenid lühikeste voorudena emotsioonide äratundmist.",
      howToPlay: [
        { title: "Vaata", text: "Ilmub nägu. Puuduta emotsiooni, mida see näitab." },
        { title: "Vasta kiiresti", text: "Mida kiirem vastus, seda rohkem punkte näo eest." },
        { title: "Õpi vigadest", text: "Viga? Nägu näidatakse kogu ilmega ja õige nimi süttib." },
        { title: "Tõuse kõrgemale", text: "Emotsioonid on peenemad, vastused sarnasemad. Hiljem nägu ainult välgatab, mõnikord on näha ainult silmad." },
      ],
      sections: [
        {
          id: "tunnused",
          h2: "Näoilmed ja emotsioonide äratundmine: mida vaadata",
          blocks: [
            {
              t: "table",
              caption: "Mida vaadata",
              head: ["Emotsioon", "Tunnused"],
              rows: [
                ["**Rõõm** (siiras)", "Põsed tõusevad, silmade ümber tekivad naerukortsud. Viisakas naeratus jääb sageli ainult huultele."],
                ["**Üllatus**", "Kulmud tõusevad kaarena, silmad avanevad laiaks, lõug vajub."],
                ["**Hirm**", "Silmad samuti laiad, aga kulmud tõmmatud kokku, huuled venitatud külgedele."],
                ["**Viha**", "Kulmud alla ja kokku, huuled tugevalt kokku surutud."],
                ["**Vastikus**", "Nina kortsub, ülahuul tõuseb."],
                ["**Põlgus**", "Ühepoolne: üks suunurk pingutub ja tõuseb."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Hirm või üllatus?",
              text: "Mõlemal juhul avanevad silmad laiaks. Vaata kulme: kaarena tõstetud tähendab üllatust, kokku tõmmatud – hirmu.",
            },
            shot("Arva emotsioon", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "naod",
          h2: "Koodiga joonistatud näod: kuidas need sünnivad",
          blocks: [
            {
              t: "p",
              text: "Näod joonistab rakendus ise lihasliigutuste järgi, millest iga näoilme koosneb, teadlaste kasutatava **näoliigutuste kodeerimissüsteemi (FACS)** põhjal. Nii saab mäng täpselt määrata, kui tugev on ilme, ja näidata sama emotsiooni eri vanuse ja välimusega nägudel.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emotsiooni: kuus klassikalist ja põlgus" },
                { value: "1", label: "neist on näha ainult ühel näopoolel" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Aga mikroilmed?",
              text: "Lühike näo välgatus kõrgetel tasemetel meenutab nn mikroilmeid. Kuid see on tähelepanuharjutus nägudele, mitte „valedetektor“: miimika põhjal ei saa kindlalt öelda, kas keegi valetab.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kas emotsioonide äratundmist saab õppida?", a: "Treenides tunnevad inimesed sellistes ülesannetes näoilmeid kiiremini ja täpsemalt ära. Päris vestluses on olulised ka kontekst, hääl ja kehakeel: pea mängu tähelepanutreeninguks, mitte empaatiatestiks." },
        { q: "Millised emotsioonid mängus on?", a: "Rõõm, kurbus, viha, hirm, üllatus, vastikus ja põlgus, eri tugevusega." },
        { q: "Kas see on emotsionaalse intelligentsuse test?", a: "Ei. Emotsionaalse intelligentsuse testid on küsimustikud käitumise ja suhete kohta. „Arva emotsioon“ on näoilmete äratundmise mäng." },
        { q: "Kas mäng on tasuta?", a: "See on Premium-mäng, mis kuulub Premium-tellimusse. Premiumi kuulub ka „Empaat“ – kiirem mäng meeldivate ja ebameeldivate ilmete kohta." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Joonte jälgimine (Sassis jooned) ─────────────────────────
  {
    key: "line-tracing",
    slug: "joonte-jalgimine",
    name: "Sassis jooned",
    blurb: "Jälgi silmadega üht joont läbi puntra ja leia, kus see lõpeb.",
    page: {
      title: "Joonte jälgimine: tähelepanuharjutus silmadele",
      description:
        "Jälgi ainult silmadega üht joont läbi puntra ja leia, kus see lõpeb. Nägemistaju ja tähelepanu harjutus täiskasvanutele.",
      h1: "Joonte jälgimine ainult silmadega",
      cluster: "joonte jälgimine · tähelepanuharjutus · nägemistaju",
      lead:
        "Vasakul numbrid, paremal tähed ja keskel ristuvate joonte puntras. Kõik toimub ainult silmadega: järgid üht joont ja puudutad tähte, mille juures see lõpeb. See pole töövihik eelkooliealistele, vaid tähelepanuharjutus täiskasvanutele: kümned ristumised ja taimer.",
      howToPlay: [
        { title: "Leia algus", text: "Puntra all ilmub number. Leia selle joon vasakult poolt." },
        { title: "Järgi silmadega", text: "Mine mööda joont läbi kõigi ristumiste, ilma sõrmeta." },
        { title: "Puuduta lõppu", text: "Puuduta tähte, mille juures joon lõpeb." },
        { title: "Tõuse kõrgemale", text: "Kõrgetel tasemetel rohkem jooni, ristumisi ja silmuseid." },
      ],
      sections: [
        {
          id: "paritolu",
          h2: "Kust idee pärineb",
          blocks: [
            {
              t: "p",
              text: "Mäng põhineb **Groffmani visuaalse jälgimise testil** (Groffman Visual Tracing Test) – nägemise ja tähelepanu uuringute ülesandel: järgid pilguga joont puntras ilma sõrme abita. Silmad peavad püsima ühel teel, kui kümned teised tõmbavad neid eemale.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Proovi paberil",
              text: "Tõmba pliiatsiga viis pikka looklevat joont, mis ristuvad võimalikult sageli, kirjuta vasakule numbrid, paremale tähed ja palu kellelgi ainult silmadega öelda, kus lõpeb 3. joon. Siis vahetage rollid. Kiiresti selgub, et kõige raskemad on teravad ristumised: just seal on ka mängus kõige rohkem vigu.",
            },
            {
              t: "p",
              text: "Kõrgetel tasemetel ilmuvad silmused, kus joon pöördub tagasi peaaegu sinna, kust alustas, ja pikad lõigud, mis kulgevad tihedalt kõrvuti. Siis aitab hoida meeles suunda, kuhu joon viimati liikus, ja jätkata igas ristumises samas suunas. Mängus ei murdu joon kunagi järsult ilma põhjuseta.",
            },
            shot("Sassis jooned", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "nipid",
          h2: "Joonte jälgimine: kuidas joont mitte kaotada",
          blocks: [
            {
              t: "ul",
              items: [
                "**Ristumisel aeglusta.** Enamik vigu tekib seal, kus kaks joont puutuvad kokku terava nurga all. Enne jätkamist kontrolli, kuhu sinu oma viib.",
                "**Ilma käteta.** Sõrmega on lihtsam ja just seepärast on see mäng silmade jaoks.",
                "**Tee kadus? Alusta uuesti.** Mine tagasi algusesse, selle asemel et puntra keskel arvata.",
              ],
            },
            {
              t: "p",
              text: "Kiirus tuleb ise. Esimesed voorud lähevad aeglaselt, sest silmad õpivad igas ristumises õiget suunda ära tundma, aga mõne päeva pärast libiseb pilk kindlamalt. Ausaks võrdluseks mängi samal kellaajal ja samas seadmes: väike telefoniekraan on raskem kui tahvelarvuti, sest ristumised on tihedamad. Vooru lõpus vaata vigade arvu, mitte ainult aega: täpsus on siin tähtsam kui kiirus.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Veel üks harjutus ainult silmadele",
              text: "Schulte tabel: leia perifeerse nägemisega numbrid 1–25 järjest.",
              button: "Proovi veebis",
            },
          ],
        },
      ],
      faq: [
        { q: "Mida see tähelepanuharjutus arendab?", a: "Tee jälgimine segavate elementide vahel nõuab järgivaid silmaliigutusi ja valikulist tähelepanu. Nagu igas loogikamängus jääb edu peamiselt mängu endasse." },
        { q: "Miks mitte sõrmega järgida?", a: "Sõrmega on palju lihtsam: see hoiab kohta, kui silmad ekslevad. Mõte on selles, et teed hoiaks ainult pilk." },
        { q: "Kas need on nägemistaju harjutused lastele?", a: "Eelkooliealiste töövihikud arendavad muud. See mäng on mõeldud täiskasvanutele: kümned ristuvad jooned, silmused ja taimer." },
        { q: "Kas mäng on tasuta?", a: "Jah, see on üks tasuta mängudest rakenduses Brainura, ilma reklaamideta." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (piltidega matemaatika mõistatused) ─────────────────────────
  {
    key: "mathmoji",
    slug: "piltidega-matemaatika-moistatused",
    name: "Mathmoji",
    blurb: "Tehted piltidega: selgita välja iga sümboli väärtus ja lahenda viimane rida.",
    page: {
      title: "Piltidega matemaatika mõistatused ja emoji võrrandid",
      description:
        "Piltidega matemaatika mõistatused täiskasvanutele: leia arv iga sümboli taga ja lahenda viimane tehe. Näide koos lahendusega.",
      h1: "Piltidega matemaatika mõistatused: mäng „Mathmoji“",
      cluster: "piltidega matemaatika mõistatused · emoji võrrandid · matemaatika mõistatused",
      lead:
        "See näeb välja nii: mõned tehted, kus arvude asemel on sümbolid. Selgita välja, kui palju iga pilt väärt on, ja lahenda viimane rida. Sellised mõistatused ringlevad sotsiaalmeedias; rakenduses Brainura on mängu nimi „Mathmoji“.",
      howToPlay: [
        { title: "Vaata", text: "Iga sümbol tähendab kindlat arvu." },
        { title: "Lahenda samm-sammult", text: "Alusta tehtest, kus on üks tundmatu, siis asenda." },
        { title: "Vasta", text: "Lahenda viimane rida ja vali õige vastus." },
      ],
      sections: [
        {
          id: "naide",
          h2: "Piltidega matemaatika mõistatused: näide koos lahendusega",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Siin on ainult ühte liiki sümbol, seega on õun väärt **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + kaks banaani = 18, seega on banaan väärt **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            {
              t: "p",
              text: "Kõrgematel tasemetel on tehted kavalamad, aga põhimõte on sama: leiad ühe tundmatuga rea, paned väärtuse kirja ja liigud edasi. Aitab ka viimase rea juures aeglustada, sest just seal eksib enamik: pilk libiseb märgist või piltide arvust mööda, käsi valib aga juba oodatud vastuse. Kahe sekundi pikkune kontroll päästab terve vooru.",
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "meetod",
          h2: "Emoji võrrandid: meetod neljas sammus",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Leia lihtsaim rida", text: "See, kus on ühte liiki sümbol, või kaks, millest üht juba tead." },
                { title: "Pane väärtus kirja", text: "Mõttes või paberil: 🍎 = 10. Ära looda aimdusele." },
                { title: "Asenda", text: "Pane leitud väärtus teistesse ridadesse: igas on nüüd ühe tundmatu võrra vähem." },
                { title: "Loe viimane rida uuesti", text: "Enne vastuse valimist kontrolli märke, sümbolite arvu ja seda, mida tegelikult küsitakse." },
              ],
            },
            {
              t: "p",
              text: "See on sama protseduur nagu võrrandisüsteemid koolis, ainult x-i ja y asemel on puuviljad ja loomad. Kes liigub samm-sammult, eksib palju harvemini kui see, kes arvab silma järgi.",
            },
          ],
        },
        {
          id: "loksud",
          h2: "Kuidas lõksudest hoiduda",
          blocks: [
            {
              t: "p",
              text: "Valed vastused pole juhuslikud: need tulenevad tüüpilistest vigadest. Liiga lihtsat vastust tasub kontrollida:",
            },
            {
              t: "ul",
              items: [
                "**vahetatud märk**: + loetud kui −;",
                "**unustatud kordus**: sümbol arvestatud üks kord, mitte kaks;",
                "vastus, mis on **ühe võrra suurem või väiksem**;",
                "**kahe sümboli vahetatud väärtused**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Mõnes ülesandes on küsimus ümber pööratud: otsid sümboli väärtust või tehtest puuduvat märki. Loe kõigepealt, mida küsitakse, siis arvuta.",
            },
          ],
        },
        {
          id: "jagamine",
          h2: "Matemaatika mõistatused täiskasvanutele: miks neid nii palju jagatakse",
          blocks: [
            {
              t: "p",
              text: "Emojidega tehted näevad välja nagu nali, aga see on päris algebra: iga sümbol on muutuja ja lahendus on sama asendamine nagu koolis. Lihtsad pildid ja kaval viimane rida: seepärast neid jagatakse edasi ja vaieldakse tulemuse üle.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kas pean hästi arvutama oskama?", a: "Ei. Tehted on lihtsad, raskus on tähelepanelikus lugemises ja samm-sammulises loogikas." },
        { q: "Kas need on mõistatused lastele?", a: "Esimesed tasemed saab jagu igaüks, hiljem tulevad aga kavalamad ülesanded täiskasvanutele: lõksud vastustes ja ümberpööratud küsimused." },
        { q: "Kas „Mathmoji“ on tasuta?", a: "See on Premium-mäng, mis kuulub Premium-tellimusse." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ussimäng (Arvutususs) ─────────────────────────
  {
    key: "math-snake",
    slug: "ussimang",
    name: "Arvutususs",
    blurb: "Juhi uss õige vastuse juurde: vale arv lõpetab mängu.",
    page: {
      title: "Ussimäng arvutamisega: „Arvutususs“",
      description:
        "Ussimäng arvutamisega: juhi uss õige vastuse juurde, vale arv lõpetab mängu. Mängu reeglid ja nipid.",
      h1: "Ussimäng arvutamisega: „Arvutususs“",
      cluster: "ussimäng · matemaatika mängud online · arvutususs",
      lead:
        "Klassikaline ussimäng ühe muudatusega: välja kohal on tehe ja uss peab sööma õige vastuse. Hammustas vale arvu – lõpp.",
      howToPlay: [
        { title: "Arvuta", text: "Lahenda tehe mullis." },
        { title: "Juhi", text: "Noolte abil juhi uss õige vastuse juurde." },
        { title: "Ilma vigadeta", text: "Vale arv lõpetab mängu kohe." },
        { title: "Kasv", text: "Iga õige vastus toob uue tehte ja pikema ussi. Läbi serva jõuad teisele poole, aga endale sabasse hammustada ei tohi." },
      ],
      sections: [
        {
          id: "kaks-ulesannet",
          h2: "Arvutususs: kaks ülesannet korraga",
          blocks: [
            {
              t: "p",
              text: "Mäng sunnib korraga arvutama ja teed planeerima. Peatuda ja mõelda ei saa: uss liigub pidevalt, seega peab vastus tulema juhtimise ajal. Hiljem on tehted raskemad, uss aga kiirem ja pikem.",
            },
            {
              t: "p",
              text: "Seepärast läheb siin sagedamini nässu tee, mitte tehe: kui otsid vastust, pead teadma, kus on pea ja saba ning milline tee õige arvuni on veel vaba. Peastarvutamine ja planeerimine võistlevad sama tähelepanu pärast. Matemaatika mängud online lasevad tavaliselt lihtsalt vastuse valida, siin aga vastuse teadmisest ei piisa: sinna tuleb ka jõuda.",
            },
            {
              t: "p",
              text: "Mängu kiirus kasvab järk-järgult. Esimestel tasemetel on aega vastus välja arvutada ja alles siis pöörata ning väli on peaaegu tühi. Hiljem ilmub väljale rohkem usutavana näivaid arve, näiteks ühe võrra suurem vastus või vale tehte tulemus, nii et umbkaudne hinnang enam ei aita. Pikk uss võtab üha rohkem ruumi ja iga pööre tuleb planeerida mõne ruudu jagu ette.",
            },
            {
              t: "compare",
              good: { title: "Saab parandada", items: ["Halba pööret", "Pikka ringi ümber", "Üleminekut läbi serva"] },
              bad: { title: "Mängu lõpp", items: ["Vale arvu söömine", "Endale sabasse hammustamine"] },
            },
            shot("Arvutususs", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "nipid",
          h2: "Ussimäng: nipid",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Kõigepealt arvuta, siis juhi", text: "Halva pöörde parandad, vale arvu mitte." },
                { title: "Kasuta servi", text: "Ühelt poolt välja ja teiselt sisse minek on sageli lühim tee." },
                { title: "Hoia saba", text: "Kui uss kasvab, pööra nii, et järgmisele tehtele jääks ruumi." },
              ],
            },
            {
              t: "p",
              text: "Hea harjumus on kohe pärast uut tehet kogu väli üle vaadata: kus on õige arv, kus lõksud ja milline on lühim tee valedest arvudest mööda minemata. Kes planeerib esimese pöörde enne, kui uss selle poole liikuma hakkab, satub harva ummikusse.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium-mäng",
              text: "Premium-mängud kuuluvad Premium-tellimusse. Hea algus on „Kiirarvutus“, tasuta peastarvutamise harjutus.",
            },
          ],
        },
      ],
      faq: [
        { q: "Milline arvutamine mängus on?", a: "Kiire peastarvutamine, mis läheb mängu käigus raskemaks." },
        { q: "Mille poolest erineb see tavalisest ussist?", a: "Juhtimine on sama, aga päris „toitu“ on ainult üks: tehte õige vastus. Iga teine arv lõpetab mängu, seega kõigepealt arvuta, siis juhi." },
        { q: "Kas „Arvutususs“ on tasuta?", a: "See on Premium-mäng, mis kuulub Premium-tellimusse. Tasuta alternatiiv on „Kiirarvutus“." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Peegelkiri (Peeglist lugemine) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "peegelkiri",
    name: "Peeglist lugemine",
    blurb: "Loe peegelpildis tekst ja vasta küsimusele.",
    page: {
      title: "Peegelkiri: kuidas lugeda peegelpildis kirjutatud teksti",
      description:
        "Lühike ümberpööratud tekst, seejärel küsimus. Miks see on raske, kuidas kiiremini lugeda ja Leonardo da Vinci.",
      h1: "Peegelkiri: tekst, mida loed nagu peeglist",
      cluster: "peegelkiri · tagurpidi lugemine · peeglist lugemine",
      lead:
        "Lühike tekst on pööratud nii, nagu näeksid seda peeglis. Loe see läbi, enne kui aeg saab otsa, ja vasta küsimusele. Sellel mängul on õde – „Tagurpidi lugemine“, kus tekst on pea peale pööratud.",
      howToPlay: [
        { title: "Loe", text: "Loe ümberpööratud tekst hoolikalt läbi. Aega on nii palju, kui tase lubab." },
        { title: "Vasta", text: "Vasta küsimusele loetu kohta." },
        { title: "Tõuse kõrgemale", text: "Kõrgetel tasemetel mõned sõnad hägustuvad, tähed lähenevad ja tekst kaldub." },
      ],
      sections: [
        {
          id: "miks-raske",
          h2: "Miks peegelkirja on raske lugeda",
          blocks: [
            { t: "p", text: "Kogenud lugeja tunneb terve sõna ära ühe pilguga. Kui tekst peeglis ümber pöördub, see otsetee kaob:" },
            {
              t: "ul",
              items: [
                "tähed nagu **b** ja **d**, **p** ja **q** muutuvad üksteiseks;",
                "tuttavad sõnakujud kaovad;",
                "silmad peavad liikuma paremalt vasakule.",
              ],
            },
            {
              t: "p",
              text: "Seepärast käib peegelkirja lugemine alguses aeglaselt, sarnaselt tagurpidi lugemisega: loed peaaegu tähthaaval ja kiirendad, kui ümberpööratud kujud muutuvad harjumuspäraseks. Kuna teksti järel tulevad küsimused, ei piisa dešifreerimisest: sisu tuleb meeles hoida, kuni tähelepanu on tähtede juures.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Proovi ilma rakenduseta",
              text: "Kirjuta oma nimi paberile, suru see kirjaga poolega vastu akent või peeglit ja loe peeglis nähtu valjusti ette. Siis sama pikema lausega. Tavaliselt läheb esimene sõna raskelt, aga mõne sekundi pärast hakkab silm ümberpööratud tähti püüdma: just seda mäng treenibki, ainult kodus.",
            },
            shot("Peeglist lugemine", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Leonardo da Vincist selle mänguni",
          blocks: [
            {
              t: "p",
              text: "Sellise kirja kuulsaim meister on Leonardo da Vinci: oma märkmikud täitis ta tagurpidi kirjaga paremalt vasakule.",
            },
            {
              t: "table",
              head: ["Mäng", "Kuidas tekst on pööratud", "Ligipääs"],
              rows: [
                ["**Tagurpidi lugemine**", "Pea peale", "Tasuta"],
                ["**See mäng**", "Peegelpildis vasakult paremale", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Kirjutama õppivatel lastel on tähtede ümberpööramine ja peegelpildis kirjutamine tavaline nähtus ning möödub enamasti iseenesest. Kui see tekitab muret, pea nõu spetsialistiga (õpetaja, logopeedi või lastearstiga): see mäng ei ütle selle kohta midagi.",
            },
          ],
        },
        {
          id: "nipid",
          h2: "Tagurpidi lugemine ja peeglist lugemine: kuidas kiiremini",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Alusta paremalt", text: "Leia rea algus ja loe plokkidena, kaks-kolm sõna korraga." },
                { title: "Toetu tähendusele", text: "Kui teema on selge, arvad paljud sõnad ära esimeste tähtede järgi." },
                { title: "Ära mine tagasi", text: "Loe edasi: küsimused on sisu, mitte iga sõna kohta." },
              ],
            },
            {
              t: "cta",
              href: "/artiklid/kiirlugemine",
              title: "Aga tavaline lugemine?",
              text: "Mida ütleb teadus kiirlugemise kohta ja kuidas päriselt kiiremini lugeda, sisu kaotamata.",
              button: "Loe artiklit",
            },
          ],
        },
      ],
      faq: [
        { q: "Mis on peegelkiri?", a: "Kiri, kus tähed ja read on ümber pööratud, nii et teksti saab normaalselt lugeda ainult peeglis. Nii kirjutas oma märkmeid Leonardo da Vinci." },
        { q: "Kas peeglist lugemist tasub treenida?", a: "See on lõbus viis automaatset oskust taas keeruliseks teha ja treeninguga loed kiiremini. Tõendeid, et see üldse lugemist või mõtlemist parandab, pole: pea seda väljakutseks." },
        { q: "Kas tagurpidi lugemine on sama?", a: "Peaaegu. Tagurpidi lugemine tähendab tavaliselt sõnade lugemist lõpust või ümberpööratud teksti; siin on peegli kombel pööratud kogu tekst, seega on ümber pööratud ka tähed ise." },
        { q: "Kas lugemismängud on tasuta?", a: "„Tagurpidi lugemine“ on tasuta, see mäng kuulub aga Premiumi." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdoni test ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdoni-test",
    name: "Bourdoni test",
    blurb: "Bourdoni läbikriipsutustest mänguna: leia ja loe kokku kõik sihtmärgid ruudustikus.",
    page: {
      title: "Bourdoni test veebis: tähelepanu test mänguna",
      description:
        "Bourdoni test tähelepanumänguna: loe tähti, numbreid, täringu silmi või tähtkujusid. Kust test pärineb ja kuidas vigu vältida.",
      h1: "Bourdoni test: klassikaline tähelepanu test mänguna",
      cluster: "Bourdoni test · tähelepanu test · keskendumine",
      lead:
        "Klassikaline tähelepanuülesanne mänguna: rakenduses Brainura on see märke täis ruudustik ja üks sihtmärk. Vaata ruudustik hoolikalt läbi, loe kokku sihtmärgi iga esinemine ja vali õige arv, enne kui aeg saab otsa.",
      howToPlay: [
        { title: "Vaata sihtmärki", text: "Ruudustiku kohal on täht, number, täringu tahk või tähtkuju." },
        { title: "Otsi ja loe", text: "Loe kokku sihtmärgi iga esinemine ruudustikus." },
        { title: "Vali arv", text: "Vali vastuste seast õige summa." },
        { title: "Aeg jookseb", text: "Vasta, enne kui aeg saab otsa. Kõrgetel tasemetel on ruudustikud täidetumad ja märgid sarnasemad." },
      ],
      sections: [
        {
          id: "reziimid",
          h2: "Neli režiimi",
          blocks: [
            {
              t: "table",
              head: ["Režiim", "Mida loed", "Kus on raskus"],
              rows: [
                ["**Tähed**", "Sihttähte", "Sarnased tähed, näiteks b ja d"],
                ["**Numbrid**", "Sihtnumbrit", "Sarnased numbrid, näiteks 6 ja 9"],
                ["**Täring**", "Üht täringu tahku", "Eristada ühe pilguga viit ja kuut silma"],
                ["**Tähtkujud**", "Tähtede mustrit", "Mustrid märkide asemel"],
              ],
            },
            shot("Bourdoni test", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "mis-see-on",
          h2: "Mis on Bourdoni test",
          blocks: [
            {
              t: "p",
              text: "Ülesanne ulatub tagasi prantsuse psühholoogi **Benjamin Bourdoni** juurde, kes kirjeldas 19. sajandi lõpus tähtede läbikriipsutamise katset. Selle variante, **läbikriipsutusteste**, kasutatakse psühholoogias tänini, et teha kindlaks, kui püsiv ja valikuline on tähelepanu: kui ühtlaselt inimene materjali läbi vaatab, sihtmärke vahele jätmata ja kaks korda lugemata.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Mäng, mitte uuring",
              text: "Psühholoogi juures on see mõõtevahend range protseduuri ja normidega. Siin on see treeningmäng täiskasvanutele: tulemus ei diagnoosi midagi, tähelepanuhäireid saab hinnata ainult spetsialist.",
            },
          ],
        },
        {
          id: "pere",
          h2: "Tähelepanu test ja tema sugulased: tähtedest d2-ni",
          blocks: [
            {
              t: "p",
              text: "Pärast Bourdoni tekkis palju sarnaseid ülesandeid. Kõigil on sama ülesehitus: palju läbivaatamist vajavat materjali, vähe sihtmärke sarnaste märkide seas ja jooksev aeg.",
            },
            {
              t: "table",
              head: ["Ülesanne", "Mida otsid"],
              rows: [
                ["**Tähtede läbikriipsutamine**", "Üht või kaht tähte trükitud tähtede ridades"],
                ["**d2 test**", "Kahe kriipsuga d-tähte d- ja p-tähtede seas, millel on teine arv kriipse"],
                ["**See mäng**", "Tähti, numbreid, täringu tahke või tähtkujusid, mida loed, mitte ei kriipsuta"],
              ],
              note: "Psühholoogias esitatakse neid ülesandeid rangete reeglite järgi; mängus on need mõeldud ainult treeninguks.",
            },
          ],
        },
        {
          id: "vigadeta",
          h2: "Keskendumine: kuidas vigadeta",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hoia kindlat marsruuti", text: "Rida realt, nagu lugedes. Ruudustikus hüplemine on peamine vahelejätmiste ja topeltlugemise põhjus." },
                { title: "Loe kohe", text: "Hoia summat läbivaatamise ajal meeles, mitte ära püüa seda ühe pilguga näha." },
                { title: "Kontrolli sarnaseid märke", text: "Kiire teine pilk maksab vähem kui vale vastus." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Veel üks klassikaline tähelepanuharjutus",
              text: "Stroopi test: vali värv, mitte sõna, ja mõõda oma Stroopi efekti.",
              button: "Proovi veebis",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Mida läbikriipsutustest mõõdab?", a: "Püsivat ja valikulist tähelepanu: võimet kaua ja täpselt otsida sihtmärki segavate märkide seast. Mäng on mõeldud treeninguks, mitte mõõtmiseks." },
        { q: "Kas see on Bourdoni test, mida teevad psühholoogid?", a: "Ei. Psühholoog kasutab standarditud versiooni täpse protseduuri ja normidega. See mäng võtab üle ainult idee ja on mõeldud täiskasvanute treeninguks." },
        { q: "Kas mäng on tasuta?", a: "See on Premium-mäng, mis kuulub Premium-tellimusse." },
      ],
      updated: U,
    },
  },
];
