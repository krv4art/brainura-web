// Lietuviški žaidimų puslapiai (04.12.2026, tas pats rinkinys kaip EN). Branduoliai — docs/growth/seo/pages/games/<key>.lt.md.
// Mechanika kaip angliškuose puslapiuose (patikrinta programėlės kode). Žaidimų pavadinimai kaip programėlėje
// (lib/models/brain_training/exercise_names/lt.dart). Kreipinys „jūs“, be dalyvių ir būdvardžių apie naudotoją.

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
  // Žaidimo pavadinimas dažnai yra pagrindinis raktažodis: nekartoti jo alt/aprašyme, trumpuose puslapiuose tai būtų šlamštas.
  alt: "Žaidimo ekrano kopija programėlėje Brainura",
  caption: "Taip žaidimas atrodo programėlėje Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять литовский интерфейс (capture_web.py --lang lt).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium žaidimas",
  text: "Premium žaidimai priklauso Premium prenumeratai.",
};

/** Lietuviški testų adresai. */
export const T = {
  memory: "/kognityviniai-testai/atminties-testas",
  reaction: "/kognityviniai-testai/reakcijos-laikas",
  schulte: "/kognityviniai-testai/sultes-lentele",
  stroop: "/kognityviniai-testai/stroop-testas",
};

export const LT_GAMES: LocalizedGame[] = [
  // ───────────────────────── Atminties žaidimas (Rask porą) ─────────────────────────
  {
    key: "card-match",
    slug: "atminties-zaidimas",
    name: "Rask porą",
    blurb: "Verskite korteles ir raskite visas vienodas poras.",
    page: {
      title: "Atminties žaidimas internetu: porų žaidimas suaugusiems",
      description:
        "Atminties žaidimas suaugusiems: įsiminkite korteles, verskite po dvi ir raskite visas poras. Lentos nuo 4×4 iki 8×8 ir patarimai, kaip įsiminti daugiau.",
      h1: "Atminties žaidimas internetu: porų paieška suaugusiems",
      cluster: "atminties žaidimas · atminties žaidimai · porų žaidimas",
      lead:
        "Gerai žinomas porų žaidimas, tik suaugusiems: kelias sekundes matote atverstas korteles, tada verčiate po dvi ir ieškote visų porų su kuo mažiau klaidų. Šiame puslapyje atminties žaidimas prasideda iškart.",
      howToPlay: [
        { title: "Įsiminkite", text: "Raundo pradžioje visos kortelės trumpai atverstos. Įsiminkite kuo daugiau." },
        { title: "Apverskite dvi", text: "Kortelės užsiverčia. Bakstelėję apverčiate dvi." },
        { title: "Pora ar užuomina", text: "Jei jos vienodos, lieka atverstos. Jei ne, vėl apsiverčia, bet žinote dviem vietomis daugiau." },
        { title: "Išvalykite stalą", text: "Raskite visas poras su kuo mažiau klaidų: mažiau nepataikytų ėjimų – geresnis rezultatas." },
      ],
      sections: [
        {
          id: "lygiai",
          h2: "Atminties žaidimas: kaip auga lygiai",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "poros: nuo 4×4 iki 8×8 lentos" },
                { value: "3 s → 1 s", label: "įsiminti, kol kortelės užsiverčia" },
                { value: "Nemokamai", label: "programėlėje, be reklamų" },
              ],
            },
            {
              t: "table",
              head: ["Lenta", "Poros", "Ko reikia"],
              rows: [
                ["**4×4**, 1 lygis", "8", "Korteles įsiminti lengva."],
                ["Vidutinės lentos", "palaipsniui daugėja", "Kelias korteles įsiminti tvirtai, o ne visas miglotai."],
                ["**8×8**, aukšti lygiai", "32", "Metodas: žiūrėti eilę po eilės ir išlaikyti kiekvieną matytą kortelę."],
              ],
            },
            {
              t: "p",
              text: "Lygis seka jūsų rezultatą: kai sekasi, kyla; prastesnę dieną šiek tiek nusileidžia. Didelėse lentose neverskite atsitiktinės kortelės, jei jau žinote tikrą porą.",
            },
            shot("Rask porą", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "patarimai",
          h2: "Atminties žaidimai suaugusiems: kaip įsiminti daugiau kortelių",
          blocks: [
            {
              t: "ul",
              items: [
                "**Mažiau, bet tvirtai.** Peržiūros metu įsiminkite vieną eilę arba vieną kampą. Kas nori aprėpti visą lentą, paprastai nieko tvirtai neįsimena.",
                "**Įvardykite, ką matote.** „Katė, kairėje viršuje“, ištarta mintyse, išlieka atmintyje geriau nei vien vaizdas.",
                "**Pirmiausia kraštai.** Kampus ir kraštus įsiminti lengviau nei langelius didelės lentos viduryje.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Triukas „nemokama pora“",
              text: "Nežinote nė vienos poros? Pirmiausia apverskite **naują kortelę**, kuri dar nebuvo atversta. Jei ji sutampa su įsiminta kortele, pora jūsų.",
            },
          ],
        },
        {
          id: "ka-lavina",
          h2: "Porų žaidimas: ką jis lavina",
          blocks: [
            {
              t: "p",
              text: "Šis žaidimas remiasi **regimąja darbine atmintimi** – trumpalaikiu saugojimu, kaip kas atrodė ir kur gulėjo. Kiekvienas nepataikytas ėjimas prideda kortelę ir vietą, kurias turite išlaikyti, kol rasite porą.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Šis žaidimas pagerina atmintį kasdieniame gyvenime.",
                  fact: "Pratybos patikimai pagerina rezultatą žaidime; įrodymų, kad tai persikelia į kasdienę atmintį, beveik nėra.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Kokia jūsų atminties apimtis?",
              text: "Išbandykite nemokamą atminties testą internetu: skaitmenys iš eilės ir atbulai arba seka lentelėje.",
              button: "Į testą",
            },
          ],
        },
      ],
      faq: [
        { q: "Kaip žaidžiamas porų žaidimas su kortelėmis?", a: "Visos kortelės guli paveikslėliu žemyn. Kiekvienu ėjimu apverčiate dvi: jei jos vienodos, porą pasiimate; jei ne, apverčiate atgal ir įsimenate, kur jos guli. Žaidimas baigiasi, kai rastos visos poros." },
        { q: "Ar yra atminties žaidimų suaugusiems ir senjorams?", a: "Taip: tai paprastas ir smagus būdas išbandyti regimąją trumpalaikę atmintį, o didelės lentos išbando ir patyrusius žaidėjus. Tikėkitės pažangos žaidime; pažadų dėl geresnės kasdienės atminties tyrimai nepatvirtina." },
        { q: "Kiek kortelių yra žaidime?", a: "Programėlėje Brainura žaidimas prasideda nuo 16 kortelių (8 porų), aukščiausiuose lygiuose jų yra 64 (32 poros)." },
        { q: "Ar žaidimas nemokamas?", a: "Taip. „Rask porą“ – vienas iš 13 nemokamų žaidimų programėlėje Brainura, be reklamų. Šiame puslapyje jį galite iškart žaisti ir internetu." },
        { q: "Kokia strategija geriausia?", a: "Peržiūros metu gerai įsiminkite kelias vietas, prieš spėliojant verskite naujas korteles, o žinomą porą imkite iškart. Didelėse lentose metodas nugali atsitiktinumą." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Žaidimas 2048 (Skaičių sujungimas) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "zaidimas-2048",
    name: "Skaičių sujungimas",
    blurb: "Stumkite plyteles, junkite vienodus skaičius ir pasiekite kuo daugiau.",
    page: {
      title: "Žaidimas 2048 internetu: taisyklės, strategija ir patarimai",
      description:
        "Žaidimas 2048 internetu: kaip jis veikia, kaip susilieja plytelės ir kampo strategija, su kuria laimima. „Skaičių sujungimas“ be laikmačio ir be reklamų.",
      h1: "Žaidimas 2048: taisyklės, strategija, rekordas",
      cluster: "žaidimas 2048 · 2048 online · 2048 strategija",
      lead:
        "Stumiate visas plyteles vienu metu, vienodi skaičiai susilieja į savo sumą, o tikslas – kuo didesnė plytelė, kol lenta neprisipildė. Pagrindinė strategija paprasta: didžiausią plytelę laikykite kampe.",
      howToPlay: [
        { title: "Stumkite", text: "Rodyklėmis pastumiate visas plyteles vienu metu į vieną pusę." },
        { title: "Junkite", text: "Dvi vienodos plytelės, susidūrusios, tampa viena su dviguba verte: 2 + 2 = 4, 4 + 4 = 8 ir t. t." },
        { title: "Nauja plytelė", text: "Po kiekvieno ėjimo laisvame langelyje atsiranda nauja maža plytelė." },
        { title: "Vis aukščiau", text: "Žaidimas baigiasi, kai joks ėjimas nebepakeičia lentos. Rezultatas – jūsų didžiausia plytelė." },
      ],
      sections: [
        {
          id: "taskai",
          h2: "Žaidimas 2048 programėlėje Brainura: taškai ir žvaigždutės",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "plytelė už ★" },
                { value: "512", label: "plytelė už ★★" },
                { value: "1024", label: "plytelė už ★★★" },
              ],
            },
            {
              t: "p",
              text: "Programėlėje Brainura šis žaidimas neturi lygių: kiekviena partija – tas pats galvosūkis, o sunkumas slypi pačioje lentoje. **Nėra nei laikmačio, nei ėjimų ribos**, todėl „Skaičių sujungimas“ – ramus Brainura žaidimas. Jis apdovanoja tuos, kurie galvoja keliais ėjimais į priekį, o ne greitus refleksus.",
            },
            shot("Skaičių sujungimas", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategija",
          h2: "2048 strategija: kaip laimėti",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Pasirinkite kampą", text: "Jame laikykite didžiausią plytelę. Beveik kiekviena gera partija kuriama aplink kampą, su dideliais skaičiais prie vieno krašto." },
                { title: "Žaiskite dviem ar trimis kryptimis", text: "Kartais tenka išeiti iš kampo: tada didelės plytelės vietą gali užimti maža." },
                { title: "Kraštas tebūna pilnas", text: "Kai didelių plytelių eilė visada pilna, šoniniai ėjimai nesugadina tvarkos." },
                { title: "Mažas plyteles junkite anksti", text: "Išbarstyti dvejetai ir ketvertai greitai užpildo lentą ir baigia žaidimą." },
              ],
            },
            {
              t: "compare",
              good: { title: "Darykite", items: ["Kurti mažėjančią seką prie krašto", "Prieš kiekvieną ėjimą galvoti žingsniu į priekį", "Mažas plyteles sutvarkyti anksti"] },
              bad: { title: "Venkite", items: ["Stumdyti į visas keturias puses", "Traukti didelę plytelę iš kampo", "Kaupti mažas plyteles"] },
            },
          ],
        },
        {
          id: "pavyzdys",
          h2: "Kaip susilieja plytelės: ėjimų pavyzdys",
          blocks: [
            {
              t: "table",
              head: ["Ėjimas", "Eilė lentoje", "Kas nutinka"],
              rows: [
                ["Pradžia", "2 · 2 · 4 · 8", "Keturios plytelės eilėje"],
                ["Kairėn", "4 · 4 · 8 · —", "Du dvejetai tampa ketvertu, kitos pasislenka"],
                ["Vėl kairėn", "8 · 8 · — · —", "Du ketvertai tampa aštuonetu"],
                ["Vėl kairėn", "16 · — · — · —", "Du aštuonetai tampa šešiolika"],
              ],
              note: "Per vieną ėjimą plytelė susilieja daugiausia vieną kartą, todėl ši grandinė trunka tris ėjimus.",
            },
          ],
        },
        {
          id: "istorija",
          h2: "Iš kur kilo 2048",
          blocks: [
            {
              t: "p",
              text: "Plytelių sujungimo žaidimai 2014 m. tapo nepaprastai populiarūs po atvirojo kodo internetinio žaidimo su 2048 plytele kaip tikslu, įkvėpto senesnių mobiliųjų žaidimų. Taisykles išmoksite per kelias sekundes, o planavimas stebėtinai gilus.",
            },
          ],
        },
      ],
      faq: [
        { q: "Ar „Skaičių sujungimas“ – tas pats kaip 2048?", a: "Taisyklės tos pačios: stumti, jungti vienodus skaičius ir neleisti lentai prisipildyti. Programėlėje Brainura žvaigždutes gaunate ir už 256, 512 bei 1024 plyteles, ne tik už 2048." },
        { q: "Ar yra laikmatis?", a: "Ne. Nėra nei laikmačio, nei ėjimų ribos: kiekvieną ėjimą galite ramiai apgalvoti." },
        { q: "Kaip laimėti 2048 ir kokia strategija geriausia?", a: "Didžiausią plytelę laikykite kampe, prie to krašto kurkite mažėjančią seką ir venkite ėjimų, kurie ištraukia didelę plytelę iš kampo." },
        { q: "Ką lavina 2048?", a: "Planavimą keliais ėjimais į priekį ir lentos apžvalgą. Kaip ir kiekvieno galvosūkio atveju, nauda daugiausia lieka pačiame žaidime: duomenų apie naudą kasdieniams įgūdžiams beveik nėra." },
        { q: "Ar žaidimas nemokamas?", a: "Taip, „Skaičių sujungimas“ programėlėje Brainura nemokamas ir be reklamų. O šiame puslapyje 2048 online žaidžiate iškart." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagramos ─────────────────────────
  {
    key: "anagrams",
    slug: "anagramos",
    name: "Anagramos",
    blurb: "Sudėkite žodį iš sumaišytų raidžių, kol nesibaigė laikas.",
    page: {
      title: "Anagramos internetu: žodžių iš raidžių žaidimas",
      description:
        "Anagramos suaugusiems: dėliokite žodžius iš sumaišytų raidžių, kol eina laikas. Kas yra anagrama, pavyzdžiai, lygiai ir triukai, kaip spręsti greičiau.",
      h1: "Anagramos: žodis iš sumaišytų raidžių",
      cluster: "anagramos · žodžiai iš raidžių · anagramų pavyzdžiai",
      lead:
        "Žaidimas veikia paprastai: gaunate saują sumaišytų raidžių ir ieškote jose pasislėpusio žodžio, kol nesibaigė laikas. Viena partija trumpa, bet sustoti sunku.",
      howToPlay: [
        { title: "Žiūrėkite", text: "Peržvelkite sumaišytas raides ir raskite žodį, kurį jos sudaro." },
        { title: "Rašykite", text: "Įveskite atsakymą ir patvirtinkite." },
        { title: "Pagalba", text: "Pirmuosiuose 50 lygių galite paprašyti užuominos." },
        { title: "Greitai", text: "Kiekvienas žodis turi savo laikmatį. Išspręskite kuo daugiau." },
      ],
      sections: [
        {
          id: "lygiai",
          h2: "Anagramos: kaip palaipsniui sunkėja",
          blocks: [
            {
              t: "table",
              head: ["Lygis", "Žodžiai", "Kas keičiasi"],
              rows: [
                ["1–10", "Paprasti, dažni", "Maždaug minutė žodžiui"],
                ["11–30", "Vidutinio sunkumo", "Mažiau laiko"],
                ["31–40", "Sunkūs", "Dar mažiau laiko"],
                ["41–50", "Sunkūs", "**Perteklinės raidės**, kurios nepriklauso žodžiui"],
                ["51+", "Sunkūs", "Perteklinės raidės, **be užuominų**, viršūnėje mažiau nei 20 sekundžių"],
              ],
            },
            {
              t: "p",
              text: "Nuo 41 lygio nereikia visų matomų raidžių, nuo 51 pagalbos nebelieka. Kartu jie atsipalaidavimo žodžių žaidimą paverčia tikru žodyno patikrinimu laiko spaudimu.",
            },
            shot("Anagramos", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "greiciau",
          h2: "Žodžiai iš raidžių: kaip greičiau",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Ieškokite galūnių", text: "Lietuvių kalbos žodžiai baigiasi galūnėmis: -as, -is, -ys, -us, -a, -ė. Atskirkite galūnę, ir lieka trumpas kamienas." },
                { title: "Ieškokite priešdėlių ir priesagų", text: "Pa-, nu-, iš-, per-, su-, -inis, -ystė, -imas: radus vieną, likusią žodžio dalį išspręsti daug lengviau." },
                { title: "Ieškokite raidžių junginių", text: "Junginiai kaip st, kr, pr, ie ar uo dažnai eina kartu. Išbandykite juos žodžio pradžioje ar pabaigoje." },
                { title: "Garsiai", text: "Raidės, ištartos nauja tvarka, atskleidžia žodį greičiau nei įtemptas spoksojimas." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Išspręstas pavyzdys",
              text: "**RIŠSDI** → atskirkite galūnę -IS → lieka R, Š, D, I → išbandykite ŠIRD- → **ŠIRDIS**.",
            },
          ],
        },
        {
          id: "pavyzdziai",
          h2: "Anagramos: pavyzdžiai lietuvių kalba",
          blocks: [
            {
              t: "table",
              head: ["Žodis", "Anagrama"],
              rows: [
                ["**KALNAS**", "KLANAS"],
                ["**SAPNAS**", "SNAPAS"],
                ["**ALUS**", "SULA"],
              ],
              note: "Kiekviena raidė panaudojama lygiai vieną kartą, keičiasi tik tvarka.",
            },
          ],
        },
        {
          id: "kodel",
          h2: "Kodėl žodžių žaidimai linksmina smegenis",
          blocks: [
            {
              t: "p",
              text: "Išspręsti anagramą, t. y. sumaišyti raides ir sudėti iš jų žodį, verčia ieškoti žodžio atmintyje neįprastu keliu: ne nuo reikšmės prie žodžio, o nuo saujos raidžių prie žodžio, kuris jose slypi. Būtent dėl šios paieškos atradimo akimirka tokia maloni.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Reguliarus žaidimas pagreitina raidžių junginių ir žodžių paiešką. Geras įprotis, ne terapija: pagal loginių žaidimų tyrimus pažanga daugiausia lieka treniruojamoje užduotyje.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kas yra anagrama?", a: "Žodis ar sakinys, gautas sukeitus kito žodžio raides, kai kiekviena raidė panaudojama vieną kartą. „Kalnas“ ir „klanas“ arba „alus“ ir „sula“ – anagramos." },
        { q: "Ar yra laiko riba?", a: "Taip. Kiekvienas žodis turi savo laikmatį: lengvuose lygiuose maždaug minutė, aukščiausiuose – mažiau nei 20 sekundžių." },
        { q: "Ar tai anagramų sprendiklis?", a: "Ne, tai žaidimas: žodį sudedate jūs. Sprendikliai, kurie iš raidžių daro žodžius, – kitas įrankis." },
        { q: "Kaip iškart žaisti anagramas?", a: "Tiesiog šiame puslapyje: 60 sekundžių versija, kurioje sudedate kuo daugiau žodžių." },
        { q: "Ar anagramos nemokamos?", a: "Taip, „Anagramos“ – vienas iš nemokamų žaidimų programėlėje Brainura, be reklamų." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "kaip-spresti-sudoku",
    name: "Sudoku",
    blurb: "Klasikinis 9×9, įstrižainių ir lyginių-nelyginių sudoku, be reklamų.",
    page: {
      title: "Kaip spręsti sudoku: taisyklės ir 3 metodai",
      description:
        "Kaip spręsti sudoku: taisyklės, trys naudingiausi metodai ir lygiai pradedantiesiems bei pažengusiems. Sudoku be reklamų programėlėje Brainura.",
      h1: "Kaip spręsti sudoku: taisyklės ir trys metodai",
      cluster: "kaip spręsti sudoku · sudoku · sudoku online",
      lead:
        "Taisyklės paprastos: kiekvieną eilutę, kiekvieną stulpelį ir kiekvieną 3×3 kvadratą užpildykite skaitmenimis nuo 1 iki 9 be pasikartojimų. Kaip spręsti sudoku greičiau? Pradėkite nuo langelių, į kuriuos tinka tik vienas skaitmuo, tada ieškokite skaitmenų, kurie savo kvadrate turi tik vieną vietą: taip išspręsite daugumą užduočių.",
      howToPlay: [
        { title: "Užpildykite tinklelį", text: "Kiekvienoje eilutėje, stulpelyje ir 3×3 kvadrate – skaitmenys nuo 1 iki 9." },
        { title: "Be pasikartojimų", text: "Skaitmuo negali pasikartoti eilutėje, stulpelyje ar kvadrate." },
        { title: "Kaip jums patogu", text: "Pirmiausia langelis, tada skaitmuo, arba pirmiausia skaitmuo, tada langeliai. Skaitmenų skydelis – iškart po tinkleliu." },
        { title: "Pastabos ir atšaukimas", text: "Užrašykite kandidatus ir atšaukite bet kurį ėjimą. Neteisingas skaitmuo dingsta iš tinklelio." },
      ],
      sections: [
        {
          id: "metodai",
          h2: "Kaip spręsti sudoku: trys metodai, kurie atsiperka",
          blocks: [
            {
              t: "table",
              head: ["Metodas", "Kaip veikia"],
              rows: [
                ["**Paslėptas vienetas**", "Visada stebėkite vieną skaitmenį. Jei 7 kvadrate tinka tik į vieną langelį, ten ji ir priklauso, net jei langelis turi kitų kandidatų."],
                ["**Nuogas vienetas**", "Jei langelyje liko tik vienas galimas skaitmuo, įrašykite jį."],
                ["**Pora**", "Du eilutės langeliai, į kuriuos tinka tik tie patys du skaitmenys: tuos skaitmenis išbraukiate iš kitų eilutės langelių."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Patarimai variantams",
              text: "Įstrižainių sudoku abi įstrižainės – dvi papildomos „grupės“: tikrinkite jas taip pat. Lyginių-nelyginių sudoku žyma „lyginis“ ar „nelyginis“ dar prieš pradžią perpus sumažina langelio kandidatų.",
            },
          ],
        },
        {
          id: "pradedantiesiems",
          h2: "Sudoku pradedantiesiems ir pažengusiems: lygiai",
          blocks: [
            {
              t: "table",
              head: ["Lygis", "Galvosūkis", "Kas keičiasi"],
              rows: [
                ["1–10", "Klasikinis", "46 duoti skaitmenys, be laikmačio: pakanka atidžiai žiūrėti"],
                ["11–30", "Klasikinis", "Mažiau duotų skaitmenų, atsiranda laiko riba"],
                ["31–50", "**Įstrižainių sudoku**", "Abi pagrindinės įstrižainės taip pat turi skaitmenis nuo 1 iki 9"],
                ["nuo 51", "**Lyginių-nelyginių sudoku**", "Kiekvienas tuščias langelis pažymėtas kaip lyginis ar nelyginis"],
                ["Aukščiausi", "Mišrūs", "Režimų kaita, vos daugiau nei dvidešimt duotų skaitmenų"],
              ],
            },
            {
              t: "p",
              text: "Pradedantiesiems galioja viena taisyklė: nespėliokite. Kiekvienas įrašytas skaitmuo turi išplaukti iš taisyklių, o kai užstringate, kandidatų pastabos parodo, kur kitas patikimas žingsnis. Pirmieji lygiai sąmoningai be laikmačio, kad metodus treniruotumėte ramiai. Kai paslėpti ir nuogi vienetai taps rutina, pereikite prie porų: su jomis atsiveria ir sunkesnės užduotys, o tinklelis pildosi be vieno spėjimo.",
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklamų, nė vienos" },
                { value: "1", label: "sprendimas užduočiai, randamas logika" },
                { value: "Nemokamai", label: "vienas iš 13 nemokamų žaidimų" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "kodel",
          h2: "Ką sudoku duoda kasdien",
          blocks: [
            {
              t: "p",
              text: "Sudoku nereikalauja skaičiavimo, tik logikos: kiekvienas įrašytas skaitmuo – maža dedukcija. Ramus ir įtraukiantis būdas kelioms minutėms susikaupti. Kaip ir su kiekvienu galvosūkiu, nauda daugiausia lieka pačiame sudoku; kad ji persikelia į kitus įgūdžius, neįrodyta. O jei ieškote sudoku online programėlės be reklamų ir su pastabomis, Brainura ją siūlo.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kokios sudoku taisyklės?", a: "9×9 tinklelis padalytas į devynis 3×3 kvadratus. Kiekvienoje eilutėje, stulpelyje ir kvadrate kiekvienas skaitmuo nuo 1 iki 9 turi būti lygiai vieną kartą." },
        { q: "Kaip greitai išspręsti sudoku?", a: "Pirmiausia užpildykite visus langelius su vienu kandidatu, tada skaitmuo po skaitmens ieškokite paslėptų vienetų. Pastabos atpalaiduoja nuo kandidatų įsiminimo, o atšaukimo mygtukas – nuo klaidų baimės." },
        { q: "Kaip pradėti spręsti sudoku pradedančiajam?", a: "Rinkitės lengvą užduotį su daug duotų skaitmenų, eikite skaitmuo po skaitmens ir nespėliokite. Pirmieji Brainura lygiai neturi laikmačio, todėl metodų mokotės be skubos." },
        { q: "Ar yra sudoku programėlė be reklamų?", a: "Brainura neturi reklamų. Sudoku nemokamas, kaip ir dar 12 žaidimų; Premium atrakina likusius iš 26 žaidimų." },
        { q: "Kas yra įstrižainių sudoku?", a: "Variantas, kuriame be eilučių, stulpelių ir kvadratų kiekvieną skaitmenį nuo 1 iki 9 lygiai vieną kartą turi ir abi pagrindinės įstrižainės." },
        { q: "Ar kiekvienas sudoku turi vieną sprendimą?", a: "Taip, kiekviena užduotis turi lygiai vieną sprendimą, ir jį rasite logika." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matematinis kryžiažodis (Skaičių kryžiažodis) ─────────────────────────
  {
    key: "math-cross",
    slug: "matematinis-kryziazodis",
    name: "Skaičių kryžiažodis",
    blurb: "Išdėliokite skaičius taip, kad tiktų visi veiksmai eilutėse ir stulpeliuose.",
    page: {
      title: "Matematinis kryžiažodis: taisyklės ir sprendimo patarimai",
      description:
        "Matematinis kryžiažodis suaugusiems: skaičius iš atsargos išdėliokite taip, kad tiktų visi veiksmai. Taisyklės, veiksmų tvarka, patarimai ir lygiai.",
      h1: "Matematinis kryžiažodis: taisyklės ir patarimai",
      cluster: "matematinis kryžiažodis · matematiniai galvosūkiai · skaičių galvosūkiai",
      lead:
        "Tai kryžiažodžio formos galvosūkis: kiekviena eilutė ir kiekvienas stulpelis yra veiksmas, o skaičius iš atsargos dėliojate į tuščius langelius taip, kad tiktų visos lygybės. Kiekvieną atsargos skaičių panaudojate lygiai vieną kartą.",
      howToPlay: [
        { title: "Peržvelkite tinklelį", text: "Kiekviena eilutė ir kiekvienas stulpelis yra veiksmas." },
        { title: "Padėkite skaičių", text: "Bakstelėkite skaičių atsargoje, tada tuščią langelį." },
        { title: "Kiekvienas skaičius kartą", text: "Bakstelėję padėtą skaičių, jį grąžinate. Neteisingas skaičius grįžta į atsargą." },
        { title: "Iš kairės į dešinę", text: "Veiksmai skaitomi iš kairės į dešinę ir iš viršaus į apačią, be daugybos pirmenybės." },
      ],
      sections: [
        {
          id: "pavyzdys",
          h2: "Pavyzdys, išspręstas žingsnis po žingsnio",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Eilutė: □ + 4 = 9", text: "Trūksta tik vieno skaičiaus, ir jis matyti iškart: 9 − 4 = **5**." },
                { title: "Stulpelis: 5 × □ = 15", text: "Sankirtoje jau yra penketas, į tuščią langelį tinka **3**." },
                { title: "Patikrinkite atsargą", text: "Jei atsargoje tik vienas trejetas, langelis baigtas, ir galite tęsti su kitais skaičiais." },
              ],
            },
            { t: "p", text: "Panašius galvosūkius pažįstate iš žurnalų. Internete šio kryžiažodžio žaisti negalima: žaidimas yra programėlėje Brainura, o čia – taisyklės ir sprendimo patarimai." },
          ],
        },
        {
          id: "ka-lavina",
          h2: "Matematiniai galvosūkiai suaugusiems: ką jie lavina",
          blocks: [
            {
              t: "p",
              text: "Mažai skaičiavimo, daug dėliojimo: kiekvienas skaičius turi tikti dviejuose veiksmuose vienu metu, eilutėje ir stulpelyje. Nuolat kaitaliojate skaičiavimą ir tikrinimą bei įsimenate, kurie atsargos skaičiai jau panaudoti. Kitaip nei matematiniai žaidimai vaikams, čia – logika suaugusiems.",
            },
            {
              t: "compare",
              good: { title: "Kas įtraukia", items: ["Ne tik skaičiuoti, bet ir pasirinkti tinkamą skaičių", "Veiksmų sankirtos – užuominos", "Klaidos matomos iškart: skaičius grįžta"] },
              bad: { title: "Ko nesitikėti", items: ["Rašytinio skaičiavimo kaip mokykloje", "Spėliojimas nepadeda: atsarga ribota", "Lengvų pergalių aukštuose lygiuose"] },
            },
          ],
        },
        {
          id: "veiksmu-tvarka",
          h2: "Taisyklė, kuri nustebina",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Be veiksmų pirmenybės",
              text: "Kiekvieną veiksmą skaičiuojate tiksliai ta tvarka, kaip užrašyta: **3 + 4 × 2 = 14**, nes 3 + 4 = 7, o paskui 7 × 2 = 14.",
            },
            shot("Skaičių kryžiažodis", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "lygiai",
          h2: "Kaip auga lygiai",
          blocks: [
            {
              t: "table",
              head: ["Lygis", "Veiksmai"],
              rows: [
                ["1–4", "Sudėtis"],
                ["5–12", "+ atimtis"],
                ["13–24", "+ daugyba"],
                ["nuo 25", "+ dalyba"],
              ],
            },
            { t: "p", text: "Tinkleliai auga **nuo 7 iki 14 veiksmų**: daugiau tuščių langelių, didesni skaičiai ir ilgesnės veiksmų grandinės." },
          ],
        },
        {
          id: "sprendimas",
          h2: "Kaip išspręsti matematinį kryžiažodį",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Pradėkite nuo vieno tuščio langelio", text: "Veiksme, kuriame trūksta vieno skaičiaus, langelį apskaičiuosite iškart." },
                { title: "Naudokitės atsarga", text: "Kiekvienas skaičius ten yra vieną kartą. Jei į langelį tinka tik vienas atsargos skaičius, padėkite jį: kitiems langeliams jis atkrinta." },
                { title: "Sankirtos – raktas", text: "Skaičius dviejų veiksmų sankirtoje turi tikti ir eilutėje, ir stulpelyje." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kas yra matematinis kryžiažodis?", a: "Tinklelis, kuriame vietoje žodžių eilutes ir stulpelius sudaro veiksmai. Trūkstamus skaičius išdėliojate taip, kad tiktų kiekviena lygybė." },
        { q: "Kaip spręsti tokius matematinius galvosūkius?", a: "Pradėkite nuo veiksmų, kuriuose trūksta vieno skaičiaus, ir lyginkite su atsarga: kiekvieną skaičių panaudojate vieną kartą. Dviejų veiksmų sankirtos padeda išbraukti netinkamus kandidatus." },
        { q: "Kodėl čia 3 + 4 × 2 lygu 14?", a: "Kiekvienas veiksmas tinklelyje skaičiuojamas griežtai iš kairės į dešinę, be pirmenybės: pirmiausia 3 + 4 = 7, paskui 7 × 2 = 14." },
        { q: "Ar „Skaičių kryžiažodis“ nemokamas?", a: "Tai Premium žaidimas, priklausantis Premium prenumeratai." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Žodžių grupės ─────────────────────────
  {
    key: "word-groups",
    slug: "zodziu-grupes",
    name: "Žodžių grupės",
    blurb: "Suskirstykite lentos žodžius į paslėptas grupes.",
    page: {
      title: "Žodžių grupės: asociacijų žaidimas su paslėptomis grupėmis",
      description:
        "Žaidimas programėlėje Brainura: suskirstykite žodžius į paslėptas grupes. Spąstų žodžiai tinka dviem grupėms. Taisyklės ir patarimai, kaip išspręsti lentą.",
      h1: "Žodžių grupės: raskite paslėptas kategorijas",
      cluster: "žodžių grupės · asociacijų žaidimas · žodžių žaidimai",
      lead:
        "Kiekvienas lentos žodis priklauso lygiai vienai paslėptai grupei, o jūsų užduotis – rasti visas. Spąstai: kai kurie žodžiai atrodo taip, lyg priklausytų dviem grupėms vienu metu.",
      howToPlay: [
        { title: "Peržvelkite lentą", text: "Kiekvienas žodis priklauso vienai paslėptai grupei." },
        { title: "Pasirinkite grupę", text: "Bakstelėkite vienos grupės žodžius. Ji užfiksuojama, kai pasirenkate paskutinį žodį." },
        { title: "Nepataikėte?", text: "Neteisingas pasirinkimas sumirksi raudonai ir atšaukiamas." },
        { title: "Aukštesni lygiai", text: "Vėliau atsiranda žodžių be grupės, artimesnės kategorijos ir laikmatis." },
      ],
      sections: [
        {
          id: "sunkumas",
          h2: "Žodžių grupės: iš kur sunkumas",
          blocks: [
            { t: "p", text: "Sunkumas čia auga ne nuo žodžių skaičiaus, o nuo **spąstų**:" },
            {
              t: "ul",
              items: [
                "**Dviprasmiai žodžiai**, kurie įtikinamai tinka dviem tos pačios lentos kategorijoms.",
                "**Artimos kategorijos**, kurių reikšmės beveik sutampa.",
                "**Pertekliniai žodžiai**, kurie nepriklauso jokiai grupei.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Akivaizdi grupė dažnai yra spąstai",
              text: "Pirmiausia ieškokite grupės be ginčytinų žodžių, o viliojančius palikite vėlesniam laikui.",
            },
            shot("Žodžių grupės", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "pavyzdziai",
          h2: "Asociacijų žaidimas: spąstai pavyzdžiuose",
          blocks: [
            {
              t: "table",
              head: ["Žodis", "Kurioms grupėms galėtų priklausyti"],
              rows: [
                ["**PELĖ**", "Gyvūnai arba kompiuterio įranga"],
                ["**PLUNKSNA**", "Paukščio dalys arba rašymo priemonės"],
                ["**RAKTAS**", "Durų dalys arba muzikos ženklai"],
                ["**KASA**", "Šukuosenos arba parduotuvės vietos"],
              ],
              note: "Žodžių pavyzdžiai, ne tikros lentos dalis: jie rodo, kaip dviguba reikšmė virsta spąstais.",
            },
          ],
        },
        {
          id: "sprendimas",
          h2: "Kaip išspręsti lentą",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Raskite vienareikšmius žodžius", text: "Žodis su viena reikšme patikimai atskleidžia savo kategoriją." },
                { title: "Ieškokite dvigubos reikšmės", text: "Žodžiai, tinkantys dviem temoms, yra spąstai." },
                { title: "Skaičiuokite", text: "Jei grupė atrodo vienu žodžiu didesnė, vienas iš tų žodžių priklauso kitur." },
                { title: "Sunkiausia – pabaigai", text: "Kai visa kita savo vietose, dažnai išsisprendžia savaime." },
              ],
            },
          ],
        },
        {
          id: "kalbos",
          h2: "Savas žaidimas kiekvienai kalbai",
          blocks: [
            {
              t: "p",
              text: "Žaidimas neturi vienos teisingos strategijos, bet padeda tvarka: pirmiausia visa lenta akimis, tada patikimos grupės, pabaigoje ginčytini žodžiai. Kas pradeda nuo pirmo į akis kritusio žodžio, dažnai patenka į spąstus jau pirmu ėjimu. Taip pat padeda garsiai įvardyti, kas žodžius sieja: „visi – gyvūnai“ ar „viską galima užrakinti“. Įvardytą kategoriją lengviau patikrinti likusiais žodžiais, be to, ji atskleidžia žodį, kuris jai priklauso tik tariamai. Kai užstringate, ieškokite mažiausiai akivaizdžios grupės: dažnai tai trumpiausias kelias į tikslą.",
            },
            {
              t: "p",
              text: "Žodžių rinkiniai nėra vertimai. Kiekviena kalba turi savo, atskirai sudarytus žodžius ir kategorijas, nes geri spąstai veikia tik vienos kalbos viduje: žodžių žaismas ir dvigubos reikšmės retai išgyvena vertimą. Lietuviškas rinkinys sudarytas iš daugiareikšmių lietuviškų žodžių.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kas yra asociacijų žaidimas?", a: "Žaidimas, kuriame žodžiai susiję reikšme: kategorija, tema ar bendra savybe. Čia lentos žodžius skirstote į grupes, kurioms jie priklauso." },
        { q: "Kodėl žodis tinka dviem grupėms?", a: "Tyčia. Žodžiai, tarsi priklausantys dviem kategorijoms, – pagrindinis sunkumo šaltinis. Bet tik vienas išdėstymas kiekvieną žodį padeda į teisingą grupę." },
        { q: "Ar šis žaidimas nemokamas?", a: "Taip, programėlėje Brainura jos nemokamos ir be reklamų." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Greitas skaičiavimas (Greita matematika) ─────────────────────────
  {
    key: "quick-math",
    slug: "greitas-skaiciavimas",
    name: "Greita matematika",
    blurb: "Skaičiavimas mintyse laikui bėgant: nuo paprastos sudėties iki kelių žingsnių veiksmų.",
    page: {
      title: "Greitas skaičiavimas: pratimas mintyse suaugusiems",
      description:
        "Greitas skaičiavimas suaugusiems: veiksmai laikui bėgant, nuo sudėties iki dalybos. Lygiai ir triukai, kaip skaičiuoti mintyse greičiau.",
      h1: "Greitas skaičiavimas: skaičiavimo mintyse pratimas",
      cluster: "greitas skaičiavimas · skaičiavimas mintyse · matematiniai žaidimai",
      lead:
        "Gaunate veiksmą, kelis atsakymų variantus ir laikmatį. Pasirinkite teisingą kuo greičiau: greitis duoda papildomų taškų. Taip greitas skaičiavimas treniruojamas trumpais raundais.",
      howToPlay: [
        { title: "Perskaitykite", text: "Veiksmas pasirodo ekrano viršuje." },
        { title: "Pasirinkite atsakymą", text: "Bakstelėkite teisingą iš pateiktų variantų." },
        { title: "Nedvejokite", text: "Greitis duoda papildomų taškų už kiekvieną teisingą atsakymą." },
        { title: "Rezultatas", text: "Raundo pabaigoje matote tikslumą ir taškus." },
      ],
      sections: [
        {
          id: "lygiai",
          h2: "Greitas skaičiavimas: kaip auga lygiai",
          blocks: [
            {
              t: "table",
              head: ["Lygis", "Veiksmai", "Atsakymų variantai"],
              rows: [
                ["1–10", "Sudėtis, maži skaičiai", "3–4"],
                ["11–30", "+ atimtis", "su lygiu daugėja"],
                ["31–40", "+ daugyba", "su lygiu daugėja"],
                ["41+", "+ dalyba; viršūnėje skaičiai iki 200", "iki 6"],
              ],
            },
            {
              t: "p",
              text: "Esant šešiems variantams, įvertinimo nebeužtenka. Lygis seka jūsų rezultatus, todėl pratimas laiko jus ten, kur reikia susikaupti, bet vis dar galima laimėti.",
            },
            shot("Greita matematika", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "triukai",
          h2: "Skaičiavimas mintyse: triukai",
          blocks: [
            {
              t: "table",
              head: ["Triukas", "Pavyzdys"],
              rows: [
                ["**Suapvalinkite ir pataisykite**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Išskaidykite skaičių**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Pirmiausia įvertinkite**", "Renkantis atsakymą grubus įvertinimas dažnai iškart atmeta daugumą variantų"],
                ["**Išmokite atramos taškus**", "Kvadratai iki 15 ir 25 bei 12 kartotiniai daugelį veiksmų paverčia akimirksniu"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Pirmiausia tikslumas, paskui greitis. Greitas neteisingas atsakymas kainuoja daugiau nei teisingas ir šiek tiek lėtesnis.",
            },
          ],
        },
        {
          id: "kodel",
          h2: "Kodėl verta treniruoti skaičiavimą galvoje suaugus",
          blocks: [
            {
              t: "p",
              text: "Skaičiuoti galvoje – įgūdis kaip ir bet kuris kitas: trumpos reguliarios pratybos padaro jį greitesnį ir lengvesnį. Praverčia dalijantis sąskaitą restorane, lyginant kainas ar tikrinant skaičių darbe. Matematiniai žaidimai internetu – tik patogus būdas neapleisti pratybų.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Pratimą laikykite naudingo įgūdžio lavinimu, o ne „smegenų stiprintuvu“: smegenų treniravimo tyrimai aiškiausią pažangą randa būtent treniruojamoje užduotyje. Mokykliniai uždaviniai – atskira kategorija; šis žaidimas skirtas suaugusiems.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Kokie greiti jūsų refleksai?",
              text: "Išbandykite nemokamą reakcijos laiko testą: spustelėkite, kai laukas tampa žalias.",
              button: "Į testą",
            },
          ],
        },
      ],
      faq: [
        { q: "Koks skaičiavimo mintyse pratimas tinka suaugusiems?", a: "Toks, kuris prisitaiko prie jūsų lygio ir prideda šiek tiek laiko spaudimo. „Greita matematika“ programėlėje Brainura daro abu, o „Skaičių kryžiažodis“ prideda galvosūkį, kuriame kiekvienas skaičius turi tikti dviejuose veiksmuose." },
        { q: "Kokie veiksmai įtraukti?", a: "Pirmiausia sudėtis, paskui atimtis (nuo 11 lygio), daugyba (nuo 31) ir dalyba (nuo 41)." },
        { q: "Kaip išmokti greitai skaičiuoti galvoje?", a: "Trumpos kasdienės pratybos ir keli triukai: suapvalinkite ir pataisykite, skaidykite skaičius ir žinokite atramos taškus, kaip kvadratai iki 15. Pirmiausia siekite tikslumo, greitis ateis vėliau." },
        { q: "Ar „Greita matematika“ nemokama?", a: "Taip, tai vienas iš nemokamų žaidimų programėlėje Brainura, be reklamų." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
