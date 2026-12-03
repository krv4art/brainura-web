// Suomenkieliset pelisivut, osa kaksi (03.12.2026). Ytimet — docs/growth/seo/pages/games/<key>.fi.md. Puhuttelu «sinä».

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./fi-games";

const U = "2026-12-03";

export const FI_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Korttelit (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Korttelit",
    blurb: "Japanilainen Shikaku-pulma: jaa ruudukko suorakulmioiksi lukujen mukaan.",
    page: {
      title: "Shikaku: logiikkapulman säännöt ja vinkit",
      description:
        "Shikaku on japanilainen logiikkapulma: jaa ruudukko suorakulmioiksi, joiden pinta-ala on sama kuin niiden sisällä oleva luku. Säännöt, vinkit ja tasot.",
      h1: "Shikaku: suorakulmioiden logiikkapulma",
      cluster: "Shikaku · logiikkapelit · japanilaiset pulmat",
      lead:
        "Shikaku on japanilainen logiikkapulma: jaa ruudukko suorakulmioiksi niin, että jokaisessa on tasan yksi luku ja luku on sama kuin suorakulmion pinta-ala. Lasket vain ruutuja, kaikki muu on logiikkaa. Brainurassa peli on nimeltään ”Korttelit”.",
      howToPlay: [
        { title: "Piirrä", text: "Vedä sormella ruudukon yli piirtääksesi suorakulmion." },
        { title: "Yksi luku osaa kohden", text: "Jokaisessa suorakulmiossa on tasan yksi luku." },
        { title: "Pinta-ala = luku", text: "Ruutujen määrä on sama kuin luku." },
        { title: "Täytä kaikki", text: "Peitä koko ruudukko ilman aukkoja tai päällekkäisyyksiä. Napauta suorakulmiota poistaaksesi sen." },
      ],
      sections: [
        {
          id: "muodot",
          h2: "Shikaku: mitä suorakulmioita kukin luku sallii",
          blocks: [
            {
              t: "table",
              head: ["Luku", "Mahdolliset suorakulmiot", "Miten se auttaa"],
              rows: [
                ["1", "1×1", "Aina yksi ruutu: piirrä heti"],
                ["4", "1×4, 2×2, 4×1", "Kolme muotoa, usein vain yksi sopii"],
                ["5, 7 (alkuluvut)", "1×5, 5×1 · 1×7, 7×1", "Vain suoria kaistaleita: korkeintaan kaksi suuntaa"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Neljä muotoa: odota, kunnes naapurit ovat valmiita"],
              ],
            },
            shot("Korttelit", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "ratkaise",
          h2: "Näin ratkaiset Shikaku-pulman",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Aloita ilmeisestä", text: "Ykkösillä ja kulmassa tai muiden lukujen väliin puristuneilla luvuilla on usein vain yksi mahdollinen muoto." },
                { title: "Katso tyhjiä ruutuja", text: "Jos vain yhden luvun suorakulmio yltää ruutuun, ruutu kuuluu sille luvulle. Tämä avaa usein vaikean tehtävän." },
                { title: "Käytä alkulukuja", text: "5 tai 7 on aina suora kaistale: tarkistat korkeintaan kaksi suuntaa." },
                { title: "Tarkista jokaisen siirron jälkeen", text: "Jokainen suorakulmio vie mahdollisuuksia naapureilta. Katso, mitkä viereiset luvut ovat nyt yksiselitteisiä." },
              ],
            },
          ],
        },
        {
          id: "logiikkapelit",
          h2: "Logiikkapelit aikuisille: tasot ja alkuperä",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "ensimmäiset ruudukot, paljon vihjeitä" },
                { value: "10×10", label: "suurimmat ruudukot, vähemmän vihjeitä" },
                { value: "1", label: "ratkaisu tehtävää kohden, ilman arvaamista" },
              ],
            },
            {
              t: "p",
              text: "Ruudukot kasvavat 6×6:n, 7×7:n ja 8×8:n kautta 9×9:ään ja 10×10:een. Pulma on peräisin Japanista, jossa pulmalehdet tekivät sen tunnetuksi; muualla maailmassa sen nimi on **Shikaku** (”jaa neliöiksi”), Brainurassa ”Korttelit”.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Ei sama kuin Naruton Shikaku",
              text: "Jos haet sanalla, löydät myös hahmon Naruto-animesarjasta. Sillä ei ole mitään tekemistä pulman kanssa: tässä on kyse suorakulmioista ja luvuista.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Mitkä ovat Shikakun säännöt?", a: "Jaa ruudukko suorakulmioiksi niin, että jokaisessa on tasan yksi luku ja pinta-ala on sama kuin se luku. Jokainen ruutu kuuluu johonkin suorakulmioon." },
        { q: "Pitääkö arvata?", a: "Ei. Jokaisella Brainuran tehtävällä on tasan yksi ratkaisu, jonka löydät logiikalla." },
        { q: "Mitkä logiikkapelit muistuttavat Shikakua?", a: "Sudoku ja kakuro kuuluvat samaan ruudukossa ratkaistavien numeropulmien perheeseen. Sudoku löytyy myös Brainurasta." },
        { q: "Onko ”Korttelit” ilmainen?", a: "Se on Premium-peli, joka kuuluu Premium-tilaukseen." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Peilipiirros ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "peilipiirros",
    name: "Peilipiirros",
    blurb: "Piirrä kuvan toinen puoli symmetrisesti akselin suhteen.",
    page: {
      title: "Peilipiirros: piirrä symmetrinen puolikas",
      description:
        "Peilipiirros on avaruudellisen hahmottamisen peli: piirrä kuvan symmetrinen puolikas ruutu ruudulta. Symmetrian sääntö, tasot ja vinkit.",
      h1: "Peilipiirros: viimeistele symmetrinen kuva",
      cluster: "peilipiirros · peilikuvan piirtäminen · symmetria",
      lead:
        "Puolet kuvasta on ruudukolla. Piirrä toinen puolisko: tarkka peilikuva katkoviivalla merkityn akselin suhteen, sormella, ruutu ruudulta.",
      howToPlay: [
        { title: "Aloita akselilta", text: "Napauta aloituspistettä katkoviivalla." },
        { title: "Piirrä", text: "Liikuta sormea. Viiva pysyy suorana, ja kulma lukittuu, kun vaihdat suuntaa." },
        { title: "Korjaa varovasti", text: "Jos palaat viivasi yli, se pyyhkiytyy, mutta jokainen pyyhitty kulma maksaa tarkkuutta." },
        { title: "Maali", text: "Saavuta maalirengas ja katso, kuinka tarkka puolikkaasi on." },
      ],
      sections: [
        {
          id: "miksi-vaikea",
          h2: "Miksi peilipiirros on vaikeampaa kuin miltä näyttää",
          blocks: [
            {
              t: "p",
              text: "Peili vaihtaa oikean ja vasemman, mutta jättää ylös ja alas ennalleen. Käsi haluaa vain kopioida muodon, joten jokainen mutka on pieni päätös: kohti akselia vai siitä poispäin? Mitä kauemmas viiva akselista kulkee, sitä helpommin etäisyys karkaa: yhden ruudun virheen ensimmäisessä kulmassa kannat mukanasi maaliin asti.",
            },
            {
              t: "table",
              head: ["Taso", "Mitä näet piirtäessäsi"],
              rows: [
                ["1–10", "Oikean reitin heikkona jälkenä"],
                ["11+", "Et mitään: piirrät sokkona, ratkaisu näkyy maalissa"],
                ["Korkeammat", "Enemmän kulmia ja useampia erillisiä osia kuvassa"],
              ],
            },
            shot("Peilipiirros", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "peilikuva",
          h2: "Peilikuvan piirtäminen ruudukolle: sääntö kolmella rivillä",
          blocks: [
            {
              t: "p",
              text: "Peilisymmetriaa on kaikkialla: perhosen siivet, monien talojen julkisivut, lehti, omat kasvomme, jotka eivät silti ole koskaan täysin symmetriset. Koska näemme sitä jatkuvasti, sen jäljittely tuntuu helpolta. Aivot tunnistavat symmetrisen muodon heti, mutta sen rakentaminen piste pisteeltä on eri asia: on mitattava etäisyyksiä ja käännettävä suuntia mielessä.",
            },
            {
              t: "table",
              head: ["Mallissa", "Piirtämässäsi puolikkaassa"],
              rows: [
                ["Kaksi ruutua akselista vasemmalle", "Kaksi ruutua akselista oikealle"],
                ["Viiva ylös oikealle", "Viiva ylös vasemmalle"],
                ["Kulma korkealla", "Kulma samalla korkeudella"],
              ],
              note: "Etäisyydet akseliin pysyvät samoina, vaakasuunnat kääntyvät, korkeus ei muutu.",
            },
          ],
        },
        {
          id: "vinkit",
          h2: "Näin piirrät toisen puolikkaan tarkasti",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Seuraa ensin katseella", text: "Katse mallia pitkin ennen aloittamista säästää pyyhkimistä myöhemmin." },
                { title: "Laske ruudut, älä arvaa", text: "Jokainen peilattu kulma on yhtä kaukana akselista kuin alkuperäinen." },
                { title: "Kulma kerrallaan", text: "Etsi mallista seuraava kulma, peilaa sen paikka ja vedä viiva vasta sitten." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Ei laboratorion peilipiirtämistesti",
              text: "Klassisessa laboratoriotehtävässä piirretään kuvion mukaan ja nähdään oma käsi vain peilin kautta. Tässä näet kätesi tavalliseen tapaan ja piirrät peilatun puolikkaan itse.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Mitä peilipiirros harjoittaa?", a: "Avaruudellista hahmottamista: muodon pitämistä mielessä ja sen kääntämistä. Hauska harjoitus juuri tässä taidossa; lupauksia suurista hyödyistä aivoille tutkimus ei vahvista." },
        { q: "Onko se sama kuin piirtäminen molemmilla käsillä yhtä aikaa?", a: "Ei. Molemmilla käsillä piirtäminen on koordinaatiota: siihen Brainurassa on peli ”Synkronipiirros”. Tässä yksi käsi piirtää symmetrisen puolikkaan." },
        { q: "Onko tämä psykologian peilitesti?", a: "Ei. Klassisessa testissä piirretään kuvion mukaan ja katsotaan kättä peilistä. Tässä näet kätesi tavalliseen tapaan ja piirrät peilatun puolikkaan itse." },
        { q: "Onko peli ilmainen?", a: "Se on Premium-peli, joka kuuluu Premium-tilaukseen." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Arvaa tunne (tunteiden tunnistaminen) ─────────────────────────
  {
    key: "read-the-face",
    slug: "tunteiden-tunnistaminen",
    name: "Arvaa tunne",
    blurb: "Nimeä kasvoilla näkyvä tunne, leveästä hymystä halveksunnan välähdykseen.",
    page: {
      title: "Tunteiden tunnistaminen kasvoilta: peli ja harjoitus",
      description:
        "Peli ”Arvaa tunne”: tunteiden tunnistaminen kasvonilmeistä, leveästä hymystä halveksuntaan, ja toisiaan muistuttavien ilmeiden erottaminen.",
      h1: "Tunteiden tunnistaminen kasvoilta",
      cluster: "tunteiden tunnistaminen · mikroilmeet · kasvonilmeet",
      lead:
        "Periaate on yksinkertainen: näytölle tulevat kasvot, ja sinä nimeät niiden ilmaiseman tunteen. Korkeilla tasoilla ilmeet hienovaraistuvat, välähtävät sekunnin murto-osassa tai näkyvät vain silmät. Lyhyet kierrokset tekevät siitä helpon päivittäisen harjoituksen.",
      howToPlay: [
        { title: "Katso", text: "Näytölle tulevat kasvot. Napauta tunnetta, jota ne näyttävät." },
        { title: "Vastaa nopeasti", text: "Mitä nopeammin vastaat, sitä enemmän pisteitä kasvoista." },
        { title: "Opi virheistä", text: "Väärin? Kasvot näytetään täydellä ilmeellä, ja oikea nimi syttyy." },
        { title: "Kehity", text: "Tunteet hienovaraistuvat ja vastaukset muistuttavat toisiaan. Myöhemmin kasvot vain välähtävät, joskus näet pelkät silmät." },
      ],
      sections: [
        {
          id: "tunnistaminen",
          h2: "Tunteiden tunnistaminen: näin erotat kasvonilmeet",
          blocks: [
            {
              t: "table",
              caption: "Mihin kannattaa katsoa",
              head: ["Tunne", "Tuntomerkit"],
              rows: [
                ["**Ilo** (aito)", "Posket nousevat, ja silmien ympärille tulee naururyppyjä. Kohtelias hymy jää usein huulille."],
                ["**Hämmästys**", "Kulmakarvat nousevat kaarelle, silmät avautuvat suuriksi, leuka loksahtaa."],
                ["**Pelko**", "Myös suuret silmät, mutta kulmakarvat vetäytyvät yhteen ja huulet venyvät sivuille."],
                ["**Viha**", "Kulmakarvat laskevat ja vetäytyvät yhteen, huulet puristuvat yhteen."],
                ["**Inho**", "Nenä rypistyy, ylähuuli nousee."],
                ["**Halveksunta**", "Toispuolinen: toinen suupieli kiristyy ja nousee."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Pelko vai hämmästys?",
              text: "Molemmissa silmät avautuvat suuriksi. Katso kulmakarvoja: kaarelle nousseet ovat hämmästystä, yhteen vetäytyneet pelkoa.",
            },
            shot("Arvaa tunne", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "kasvot",
          h2: "Koodin piirtämät kasvot: näin ne syntyvät",
          blocks: [
            {
              t: "p",
              text: "Sovellus piirtää kasvot itse niiden lihasliikkeiden perusteella, joista kukin ilme koostuu, tutkijoiden käyttämän **Facial Action Coding Systemin (FACS)** mukaan. Näin peli voi säätää tarkasti, kuinka voimakas ilme on, ja näyttää saman tunteen eri-ikäisillä ja erinäköisillä kasvoilla.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "tunnetta: kuusi klassista ja halveksunta" },
                { value: "1", label: "niistä näkyy vain kasvojen toisella puolella" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Entä mikroilmeet?",
              text: "Korkeiden tasojen lyhyet välähdykset muistuttavat niin sanottuja mikroilmeitä. Tämä on kuitenkin harjoitus kasvoihin kohdistuvassa tarkkaavaisuudessa, ei ”valheenpaljastin”: ilmeistä ei voi luotettavasti päätellä, valehteleeko joku.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Voiko tunteiden tunnistamista harjoitella?", a: "Harjoittelun myötä ihmiset tunnistavat ilmeitä nopeammin ja varmemmin tällaisissa tehtävissä. Oikeassa keskustelussa vaikuttavat myös tilanne, ääni ja asento: pidä peliä tarkkaavaisuuden harjoituksena, ei empatiatestinä." },
        { q: "Mitä mikroilmeet ovat?", a: "Hyvin lyhyitä, tahattomia kasvonilmeitä, jotka voivat paljastaa tunteen ennen kuin ihminen ehtii peittää sen. Ajatus on suosittu, mutta tutkimus ei tue sitä, että niillä voisi paljastaa valheita." },
        { q: "Mitä tunteita pelissä on?", a: "Ilo, suru, viha, pelko, hämmästys, inho ja halveksunta, eri voimakkuuksilla." },
        { q: "Onko tämä tunneälytesti?", a: "Ei. Tunneälytestit ovat kyselyitä käyttäytymisestä ja ihmissuhteista. ”Arvaa tunne” on peli, jossa luetaan ilmeitä." },
        { q: "Onko peli ilmainen?", a: "Se on Premium-peli, joka kuuluu Premium-tilaukseen. Myös ”Empaatti”, nopeampi peli miellyttävistä ja epämiellyttävistä ilmeistä, kuuluu Premiumiin." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sotkuiset viivat ─────────────────────────
  {
    key: "line-tracing",
    slug: "sotkuiset-viivat",
    name: "Sotkuiset viivat",
    blurb: "Seuraa viivaa sotkussa katseellasi ja selvitä, mihin se päättyy.",
    page: {
      title: "Sotkuiset viivat: visuaalisen hahmottamisen harjoitus",
      description:
        "Seuraa viivaa sotkun läpi pelkällä katseella ja selvitä, mihin se päättyy. Visuaalisen hahmottamisen ja tarkkaavaisuuden harjoitus aikuisille.",
      h1: "Sotkuiset viivat: seuraa viivaa katseella",
      cluster: "viivan seuraaminen · visuaalinen hahmottaminen",
      lead:
        "Peli toimii näin: vasemmalla numerot, oikealla kirjaimet ja keskellä vyyhti risteäviä viivoja. Seuraat yhtä niistä pelkällä katseella ja napautat kirjainta, johon se päättyy. Ei päiväkotitehtäviä: kymmeniä risteyksiä ja ajastin.",
      howToPlay: [
        { title: "Etsi alku", text: "Vyyhdin alla näkyy numero. Etsi sitä vastaava viiva vasemmalta." },
        { title: "Vain katseella", text: "Pidä silmät viivassa kaikkien risteysten läpi, ilman sormea." },
        { title: "Napauta loppua", text: "Napauta kirjainta, johon viiva päättyy." },
        { title: "Kehity", text: "Korkeilla tasoilla viivoja, risteyksiä ja silmukoita tulee lisää." },
      ],
      sections: [
        {
          id: "alkupera",
          h2: "Mistä ajatus tulee",
          blocks: [
            {
              t: "p",
              text: "Peli perustuu **Groffman Visual Tracing Testiin**, näön ja tarkkaavaisuuden tutkimuksen tehtävään: seuraat vyyhdissä viivaa katseella käyttämättä sormea. Silmien on pysyttävä yhdellä reitillä, vaikka kymmenet muut yrittävät vetää niitä pois.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Kokeile paperilla",
              text: "Piirrä lyijykynällä viisi pitkää, mutkittelevaa viivaa, jotka risteävät mahdollisimman usein, laita vasemmalle numerot ja oikealle kirjaimet, ja pyydä jotakuta kertomaan pelkällä katseella, mihin viiva 3 päättyy. Vaihtakaa sitten rooleja. Huomaat nopeasti, että terävät risteykset ovat vaikeimpia: juuri niissä tulee pelissäkin eniten virheitä.",
            },
            shot("Viivavyyhti Brainurassa", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "vinkit",
          h2: "Viivan seuraaminen: näin et kadota viivaa",
          blocks: [
            {
              t: "ul",
              items: [
                "**Hidasta risteyksissä.** Useimmat virheet syntyvät, kun kaksi viivaa kohtaa terävässä kulmassa. Tarkista, mihin viivasi jatkuu, ennen kuin etenet.",
                "**Ei käsiä.** Sormella on helpompaa, ja juuri siksi tämä peli on silmien peli.",
                "**Kadotitko viivan? Aloita alusta.** Palaa alkuun sen sijaan, että arvaisit keskellä vyyhteä.",
              ],
            },
            {
              t: "p",
              text: "Visuaalinen hahmottaminen on yleisnimitys sille, miten aivot tulkitsevat silmien näkemää: muotoja, etäisyyksiä, suuntia. Tässä harjoittelet erityisesti yhtä sen osaa, katseen pitämistä tietyllä radalla, kun kaikki muu yrittää häiritä.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Toinen harjoitus pelkille silmille",
              text: "Schulten taulukko: etsi luvut 1–25 järjestyksessä ääreisnäöllä.",
              button: "Kokeile netissä",
            },
          ],
        },
      ],
      faq: [
        { q: "Mitä tämä harjoitus harjoittaa?", a: "Viivan seuraaminen häiriötekijöiden keskellä vaatii silmien seurantaliikkeitä ja valikoivaa tarkkaavaisuutta. Kuten kaikissa aivopeleissä, kehityt erityisesti itse pelissä." },
        { q: "Miksi viivaa ei saa seurata sormella?", a: "Sormella on paljon helpompaa: se pitää paikan, kun katse harhailee. Ajatuksena on, että vain katse pitää reitin." },
        { q: "Onko tämä tehtävä lapsille?", a: "Päiväkodin visuaalisen hahmottamisen tehtävät harjoittavat muuta. Tämä peli on aikuisille: kymmeniä risteäviä viivoja, silmukoita ja ajastin." },
        { q: "Onko peli ilmainen?", a: "On, se on yksi Brainuran ilmaisista peleistä, ilman mainoksia." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (kuvamatikka) ─────────────────────────
  {
    key: "mathmoji",
    slug: "kuvamatikka",
    name: "Mathmoji",
    blurb: "Kuvilla tehtyjä laskuja: selvitä, mitä kukin symboli on, ja ratkaise viimeinen rivi.",
    page: {
      title: "Kuvamatikka: emoji-pulmat ja ratkaisut",
      description:
        "Kuvamatikka aikuisille: selvitä jokaisen symbolin takana oleva luku ja ratkaise viimeinen lasku. Esimerkki ratkaisuineen ja tyypilliset ansat.",
      h1: "Kuvamatikka: peli ”Mathmoji”",
      cluster: "kuvamatikka · kuvamatikka pulmat · emoji-pulmat",
      lead:
        "Kuvamatikka on muutama lasku, joissa luvut on korvattu symboleilla. Selvitä, mitä kukin kuva on arvoltaan, ja ratkaise viimeinen rivi. Tällaisia pulmia jaetaan ahkerasti somessa; Brainurassa peli on nimeltään ”Mathmoji”.",
      howToPlay: [
        { title: "Katso", text: "Jokainen symboli vastaa tiettyä lukua." },
        { title: "Ratkaise vaihe vaiheelta", text: "Aloita laskusta, jossa on yksi tuntematon, ja sijoita sitten." },
        { title: "Vastaa", text: "Ratkaise viimeinen rivi ja valitse oikea vastaus." },
      ],
      sections: [
        {
          id: "esimerkki",
          h2: "Kuvamatikka: esimerkki ratkaisuineen",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Symboleja on vain yhtä lajia, joten omena on **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + kaksi banaania = 18, joten banaani on **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "menetelma",
          h2: "Kuvapulmat: menetelmä neljässä vaiheessa",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Etsi yksinkertaisin rivi", text: "Se, jossa on yhtä lajia symboleja tai kaksi lajia, joista tunnet jo toisen." },
                { title: "Kirjaa arvo", text: "Mielessä tai paperilla: 🍎 = 10. Älä luota tuntumaan." },
                { title: "Sijoita", text: "Sijoita löytämäsi arvo muihin riveihin: jokaisessa rivissä on nyt yksi tuntematon vähemmän." },
                { title: "Lue viimeinen rivi uudelleen", text: "Tarkista merkit, symbolien määrä ja se, mitä kysytään, ennen kuin valitset vastauksen." },
              ],
            },
            {
              t: "p",
              text: "Menetelmä on sama kuin koulun yhtälöryhmissä, vain hedelmät ja eläimet x:n ja y:n tilalla. Joka etenee vaihe vaiheelta, tekee paljon vähemmän virheitä kuin silmämääräisesti arvaava.",
            },
          ],
        },
        {
          id: "ansat",
          h2: "Näin vältät ansat",
          blocks: [
            {
              t: "p",
              text: "Väärät vastaukset eivät ole sattumanvaraisia: ne syntyvät tyypillisistä virheistä. Liian helppo vastaus kannattaa tarkistaa:",
            },
            {
              t: "ul",
              items: [
                "**sekoitettu merkki**: + luettu −:ksi;",
                "**unohtunut kerroin**: symboli laskettu kerran kahden sijaan;",
                "vastaus, joka on **yhden liian suuri tai pieni**;",
                "kahden symbolin **sekoitetut arvot**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Joissakin pulmissa kysymys on käännetty: silloin kysytään symbolin arvoa tai laskusta puuttuvaa merkkiä. Lue ensin, mitä kysytään, ja laske vasta sitten.",
            },
          ],
        },
        {
          id: "some",
          h2: "Miksi näitä pulmia jaetaan niin paljon",
          blocks: [
            {
              t: "p",
              text: "Kuvilla tehdyt laskut näyttävät vitsiltä, mutta ne ovat oikeaa algebraa: jokainen symboli on muuttuja, ja ratkaisu on sama sijoitus kuin koulussa. Yksinkertaiset kuvat ja kavala viimeinen rivi: siksi niitä jaetaan, ja vastauksesta väitellään.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Pitääkö olla hyvä matematiikassa?", a: "Ei. Laskut ovat yksinkertaisia, vaikeus on tarkassa lukemisessa ja vaiheittaisessa logiikassa." },
        { q: "Ovatko nämä lasten pulmia?", a: "Ensimmäiset tasot sujuvat kaikilta, mutta sitten tulee kavalampia pulmia aikuisille: ansoja vastausten joukossa ja käännettyjä kysymyksiä." },
        { q: "Onko ”Mathmoji” ilmainen?", a: "Se on Premium-peli, joka kuuluu Premium-tilaukseen." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Laskukäärme ─────────────────────────
  {
    key: "math-snake",
    slug: "laskukaarme",
    name: "Laskukäärme",
    blurb: "Ohjaa käärme oikeaan vastaukseen: väärä luku päättää pelin.",
    page: {
      title: "Laskukäärme: matopeli laskuilla",
      description:
        "Laskukäärme on matopeli laskuilla: ohjaa käärme oikeaan vastaukseen, väärä luku päättää pelin. Tämän matikkapelin säännöt ja vinkit.",
      h1: "Laskukäärme: matopeli, jossa lasketaan",
      cluster: "Laskukäärme · matopeli · matikkapelit",
      lead:
        "Laskukäärme on klassinen matopeli pienellä kierteellä: laudan yllä on lasku, ja käärmeen on syötävä oikea vastaus. Jos haukkaat väärän luvun, peli on ohi.",
      howToPlay: [
        { title: "Laske", text: "Ratkaise puhekuplan lasku." },
        { title: "Ohjaa", text: "Nuolinäppäimillä ohjaat käärmettä kohti oikeaa vastausta." },
        { title: "Ei virheitä", text: "Väärä luku päättää pelin heti." },
        { title: "Kasva", text: "Jokainen oikea vastaus tuo uuden laskun ja pidemmän käärmeen. Reunojen läpi tulet ulos toiselta puolelta, mutta omaan häntään ei saa purra." },
      ],
      sections: [
        {
          id: "kaksi-tehtavaa",
          h2: "Laskukäärme: kaksi tehtävää yhtä aikaa",
          blocks: [
            {
              t: "p",
              text: "Peli pakottaa laskemaan ja suunnittelemaan reittiä samaan aikaan. Pysähtyminen miettimään ei onnistu: käärme liikkuu koko ajan, joten vastauksen on tultava, kun jo ohjaat. Myöhemmin laskut vaikeutuvat ja käärme nopeutuu ja pitenee.",
            },
            {
              t: "p",
              text: "Siksi reitti menee useammin pieleen kuin lasku: kun etsit tulosta, sinun on tiedettävä, missä pää ja häntä ovat ja mikä tie oikealle luvulle on vielä vapaana. Päässälasku ja suunnittelu kilpailevat samasta tarkkaavaisuudesta.",
            },
            {
              t: "compare",
              good: { title: "Voi korjata", items: ["Väärä käännös", "Pitkä kiertotie", "Reunan läpi meneminen"] },
              bad: { title: "Peli päättyy", items: ["Väärän luvun syöminen", "Omaan häntään pureminen"] },
            },
            shot("Laskukäärme", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "vinkit",
          h2: "Matopeli laskuilla: vinkit",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Laske ensin, ohjaa sitten", text: "Väärän käännöksen voi korjata, väärää lukua ei." },
                { title: "Käytä reunoja", text: "Ulos yhdeltä puolelta ja sisään toiselta on usein lyhin reitti." },
                { title: "Varo häntää", text: "Kun käärme kasvaa, tee käännökset niin, että seuraavalle jää tilaa." },
              ],
            },
            {
              t: "p",
              text: "Jos muistat vanhan Nokia-puhelinten matopelin, ohjaus on sama. Ero on siinä, että ruoka ei ole tässä sattumanvaraista: vain yksi laudan luku on oikea.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium-peli",
              text: "Premium-pelit kuuluvat Premium-tilaukseen. Hyvä aloitus on ”Pikalaskut”, ilmainen päässälaskun harjoitus.",
            },
          ],
        },
      ],
      faq: [
        { q: "Millaista laskemista pelissä on?", a: "Nopeaa päässälaskua, joka vaikeutuu pelin jatkuessa." },
        { q: "Mikä erottaa sen tavallisesta matopelistä?", a: "Ohjaus on sama, mutta oikeaa ”ruokaa” on vain yksi: laskun oikea vastaus. Kaikki muut luvut päättävät pelin, joten laske ensin ja ohjaa sitten." },
        { q: "Onko ”Laskukäärme” ilmainen?", a: "Se on Premium-peli, joka kuuluu Premium-tilaukseen. Ilmainen vaihtoehto on ”Pikalaskut”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Peililukeminen (peilikirjoitus) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "peilikirjoitus",
    name: "Peililukeminen",
    blurb: "Lue peilikuvana näkyvä teksti ja vastaa kysymykseen.",
    page: {
      title: "Peilikirjoitus: näin luet sitä nopeammin",
      description:
        "Lyhyt teksti peilikirjoituksena tai ylösalaisin ja sitten kysymys. Miksi peilikirjoitusta on vaikea lukea, miten luet sitä nopeammin, ja Leonardo da Vinci.",
      h1: "Peilikirjoitus: peilikuvateksti ja ylösalainen teksti",
      cluster: "peilikirjoitus · takaperin lukeminen · peililukeminen",
      lead:
        "Lyhyt teksti on peilikirjoitusta, ikään kuin näkisit sen peilistä. Lue se ennen kuin aika loppuu ja vastaa kysymykseen. Pelillä on sisar, ”Ylösalaisin lukeminen”, jossa teksti on ylösalaisin.",
      howToPlay: [
        { title: "Lue", text: "Lue peilikuvana oleva teksti huolellisesti. Aikaa on niin paljon kuin tasosi sallii." },
        { title: "Vastaa", text: "Vastaa kysymykseen lukemastasi." },
        { title: "Kehity", text: "Korkeilla tasoilla osa sanoista sumenee, kirjaimet tiivistyvät ja teksti kallistuu." },
      ],
      sections: [
        {
          id: "miksi-vaikea",
          h2: "Miksi peilikirjoitusta on vaikea lukea",
          blocks: [
            { t: "p", text: "Harjaantunut lukija tunnistaa kokonaisen sanan yhdellä silmäyksellä. Kun teksti peilataan, tämä oikotie katoaa:" },
            {
              t: "ul",
              items: [
                "kirjaimet kuten **b** ja **d**, **p** ja **q** vaihtavat paikkaa keskenään;",
                "sanojen tutut muodot katoavat;",
                "silmien on kuljettava oikealta vasemmalle.",
              ],
            },
            {
              t: "p",
              text: "Peilikuvan lukeminen on siksi aluksi hidasta: luet melkein kirjain kirjaimelta ja nopeudut sitä mukaa, kun peilatut muodot tulevat tutuiksi. Koska tekstin jälkeen tulee kysymyksiä, pelkkä tavaaminen ei riitä: sisältö on pidettävä mielessä, vaikka tarkkaavaisuus on kirjaimissa.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Kokeile ilman sovellusta",
              text: "Kirjoita nimesi lapulle, pidä sitä teksti ikkunaa vasten tai peilin edessä ja lue peilikuva ääneen. Tee sitten sama pidemmällä lauseella. Yleensä ensimmäinen sana menee hitaasti, ja muutaman sekunnin kuluttua silmä alkaa poimia peilattuja kirjaimia: juuri sitä peli harjoittaa, vain kotona.",
            },
            shot("Peililukeminen", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Peilikirjoitus: Leonardo da Vincistä tähän peliin",
          blocks: [
            {
              t: "p",
              text: "Peilikirjoituksen kuuluisin mestari on Leonardo da Vinci: hän täytti muistikirjansa peilikuvana kulkevalla käsialalla, oikealta vasemmalle.",
            },
            {
              t: "table",
              head: ["Peli", "Miten teksti on käännetty", "Saatavuus"],
              rows: [
                ["**Ylösalaisin lukeminen**", "Ylösalaisin", "Ilmainen"],
                ["**Tämä peli**", "Peilattu vasemmalta oikealle", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Kirjoittamaan opettelevilla lapsilla käännetyt kirjaimet ja peilikirjoitus ovat yleisiä ja menevät yleensä ohi itsestään. Jos olet huolissasi, keskustele ammattilaisen (opettajan, puheterapeutin tai lääkärin) kanssa: tämä peli ei kerro siitä mitään.",
            },
          ],
        },
        {
          id: "vinkit",
          h2: "Takaperin lukeminen nopeammin: vinkit",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Aloita oikealta", text: "Etsi rivin alku ja lue kahden tai kolmen sanan paloina." },
                { title: "Nojaa merkitykseen", text: "Kun aihe on selvä, arvaat monet sanat alkukirjaimista." },
                { title: "Älä palaa taaksepäin", text: "Lue eteenpäin: kysymykset koskevat ydintä, eivät jokaista sanaa." },
              ],
            },
            {
              t: "cta",
              href: "/artikkelit/pikaluku",
              title: "Entä nopeampi lukeminen ylipäätään?",
              text: "Mitä tutkimus sanoo pikaluvusta, silmänliikkeistä ja ymmärtämisestä.",
              button: "Lue artikkeli",
            },
          ],
        },
      ],
      faq: [
        { q: "Onko peilikuvan lukemisen harjoittelussa järkeä?", a: "Se on hauska tapa tehdä automaattisesta taidosta taas vaikea, ja harjoittelun myötä luet nopeammin. Näyttöä siitä, että se parantaisi lukemista tai ajattelua yleensä, ei ole: pidä sitä haasteena." },
        { q: "Mikä ero on peilikirjoituksen kirjoittamisella?", a: "Ne ovat saman asian kaksi puolta: peilikirjoitusta kirjoittaessasi kirjoitat peilikuvana kulkevaa käsialaa, kuten Leonardo; tässä luet sellaista tekstiä." },
        { q: "Onko se sama kuin takaperin lukeminen?", a: "Melkein. Takaperin lukeminen tarkoittaa yleensä sanojen lukemista lopusta alkuun; tässä koko teksti on peilattu, joten myös itse kirjaimet ovat käännettyjä." },
        { q: "Ovatko lukupelit ilmaisia?", a: "”Ylösalaisin lukeminen” on ilmainen, ”Peililukeminen” kuuluu Premiumiin." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdonin testi ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdonin-testi",
    name: "Bourdonin testi",
    blurb: "Bourdonin yliviivaustesti pelinä: etsi ja laske kaikki kohteet ruudukosta.",
    page: {
      title: "Bourdonin testi: tarkkaavaisuustesti pelinä",
      description:
        "Bourdonin testi pelinä tarkkaavaisuudelle: laske kirjaimia, numeroita, nopan silmäluvut tai tähtikuvioita. Testin alkuperä ja miten vältät virheet.",
      h1: "Bourdonin testi: klassinen tarkkaavaisuustesti pelinä",
      cluster: "tarkkaavaisuustesti · yliviivaustesti",
      lead:
        "Tässä klassikko on pelin muodossa: Brainurassa sinulla on ruudukko täynnä merkkejä ja yksi kohde. Käy ruudukko huolellisesti läpi, laske jokainen kohteen esiintymä ja valitse oikea määrä ennen kuin aika loppuu.",
      howToPlay: [
        { title: "Katso kohdetta", text: "Ruudukon yläpuolella on kirjain, numero, nopan silmäluku tai tähtikuvio." },
        { title: "Etsi ja laske", text: "Laske jokainen kerta, kun kohde esiintyy ruudukossa." },
        { title: "Valitse määrä", text: "Valitse oikea summa vastausten joukosta." },
        { title: "Ajoissa", text: "Vastaa ennen kuin aika loppuu. Korkeilla tasoilla ruudukot ovat tiheämpiä ja merkit samankaltaisempia." },
      ],
      sections: [
        {
          id: "versiot",
          h2: "Neljä versiota",
          blocks: [
            {
              t: "table",
              head: ["Versio", "Mitä lasket", "Missä vaikeus on"],
              rows: [
                ["**Kirjaimet**", "Kohdekirjaimen", "Toisiaan muistuttavat kirjaimet, kuten b ja d"],
                ["**Numerot**", "Kohdenumeron", "Toisiaan muistuttavat numerot, kuten 6 ja 9"],
                ["**Noppa**", "Nopan silmäluvun", "Viiden ja kuuden pisteen erottaminen yhdellä silmäyksellä"],
                ["**Tähtikuviot**", "Tähtien muodostaman kuvion", "Kuviot merkkien sijaan"],
              ],
            },
            shot("Merkkiruudukko Brainurassa", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "mika-on",
          h2: "Mikä on Bourdonin testi?",
          blocks: [
            {
              t: "p",
              text: "Tehtävä juontaa ranskalaiseen psykologiin **Benjamin Bourdoniin**, joka kuvasi 1800-luvun lopulla kokeen, jossa kirjaimia viivataan yli. Sen muunnelmia, **yliviivaustestejä**, käytetään psykologiassa yhä nähtäessä, kuinka kestävää ja valikoivaa ihmisen tarkkaavaisuus on: kuinka tasaisesti hän käy aineiston läpi ohittamatta kohteita tai laskematta niitä kahdesti.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Peli, ei arviointi",
              text: "Psykologin vastaanotolla se on mittausväline, jolla on vakiintunut menettely. Tässä se on aikuisten harjoituspeli: tulos ei ole diagnoosi, ja diagnoosin voi tehdä vain ammattilainen.",
            },
          ],
        },
        {
          id: "perhe",
          h2: "Yliviivaustesti: tehtävien perhe",
          blocks: [
            {
              t: "p",
              text: "Bourdonin jälkeen on kehitetty monia samankaltaisia tehtäviä. Niillä kaikilla on sama rakenne: paljon läpikäytävää aineistoa, vähän kohteita toisiaan muistuttavien merkkien joukossa ja kuluva aika.",
            },
            {
              t: "table",
              head: ["Tehtävä", "Mitä etsitään"],
              rows: [
                ["**Kirjainten yliviivaus**", "Yksi tai kaksi kirjainta painettujen kirjainrivien joukosta"],
                ["**d2-testi**", "Kirjain d kahdella viivalla d- ja p-kirjainten joukossa, joissa on eri määrä viivoja"],
                ["**Tämä peli**", "Kirjaimet, numerot, nopan silmäluvut tai tähtikuviot, laskettuina yliviivaamisen sijaan"],
              ],
              note: "Psykologiassa tehtävät tehdään tiukkojen sääntöjen mukaan; pelissä niitä käytetään vain harjoitteluun.",
            },
          ],
        },
        {
          id: "virheetta",
          h2: "Tarkkaavaisuustesti ilman virheitä: näin toimit",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Seuraa kiinteää reittiä", text: "Rivi kerrallaan, kuten lukiessa. Hyppiminen ruudukossa on tärkein syy ohitettuihin kohteisiin ja kahdesti laskemiseen." },
                { title: "Laske matkan varrella", text: "Pidä laskenta käynnissä sen sijaan, että yrittäisit nähdä summan yhdellä silmäyksellä." },
                { title: "Tarkista samankaltaiset merkit", text: "Nopea lisäsilmäys maksaa vähemmän kuin väärä vastaus." },
              ],
            },
            {
              t: "p",
              text: "Testi tunnetaan myös veturinkuljettajien ja muiden pitkää keskittymistä vaativien ammattien valinnoista. Siellä se on osa vakiintunutta menettelyä; täällä voit vain harjoitella omaan tahtiisi.",
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Toinen klassinen tarkkaavaisuusharjoitus",
              text: "Stroop-testi: valitse väri, älä sanaa, ja mittaa interferenssi-ilmiösi.",
              button: "Kokeile netissä",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Mitä yliviivaustesti mittaa?", a: "Kestävää ja valikoivaa tarkkaavaisuutta: kykyä etsiä kohdetta pitkään ja huolellisesti häiritsevien merkkien joukosta. Peliversio on harjoittelua varten, ei mittaamista." },
        { q: "Onko tämä sama testi, jota psykologit käyttävät?", a: "Ei. Psykologi käyttää standardoitua versiota, jolla on vakiintunut menettely. Tämä peli lainaa vain ajatuksen ja on tarkoitettu aikuisten harjoitteluun." },
        { q: "Onko peli ilmainen?", a: "Se on Premium-peli, joka kuuluu Premium-tilaukseen." },
      ],
      updated: U,
    },
  },
];
