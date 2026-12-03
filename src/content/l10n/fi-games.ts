// Suomenkieliset pelisivut (03.12.2026, sama joukko kuin EN/NB). Ytimet — docs/growth/seo/pages/games/<key>.fi.md.
// Mekaniikka kuten englanninkielisillä sivuilla (tarkistettu sovelluksen koodista). Pelien nimet kuten sovelluksessa
// (lib/models/brain_training/exercise_names/fi.dart). Puhuttelu «sinä»; jakomerkki «:», tuhannet välilyönnillä.
// 🔒 «Memory» on tavaramerkki: korttipeli on «Muistipeli», kuten sovelluksessa.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-03";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Pelin nimi on usein pääavainsana: ei toisteta sitä alt-tekstissä tai kuvatekstissä, lyhyellä sivulla se olisi täyttämistä.
  alt: "Kuvakaappaus pelistä Brainura-sovelluksessa",
  caption: "Tältä peli näyttää Brainura-sovelluksessa.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять финский интерфейс (capture_web.py --lang fi).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium-peli",
  text: "Premium-pelit kuuluvat Premium-tilaukseen.",
};

/** Testien suomenkieliset osoitteet. */
export const T = {
  memory: "/kognitiiviset-testit/muistitesti",
  reaction: "/kognitiiviset-testit/reaktiotesti",
  schulte: "/kognitiiviset-testit/schulten-taulukko",
  stroop: "/kognitiiviset-testit/stroop-testi",
  reading: "/kognitiiviset-testit/lukunopeustesti",
};

export const FI_GAMES: LocalizedGame[] = [
  // ───────────────────────── Anagrammi (Anagrammit) ─────────────────────────
  {
    key: "anagrams",
    slug: "anagrammi",
    name: "Anagrammit",
    blurb: "Muodosta sana sekoitetuista kirjaimista ennen kuin aika loppuu.",
    page: {
      title: "Anagrammi: sanapeli kirjaimista kelloa vastaan",
      description:
        "Anagrammi-peli aikuisille: muodosta sanoja kirjaimista ajan kuluessa. Mikä anagrammi on, miten tasot toimivat ja niksit nopeampaan ratkaisemiseen.",
      h1: "Anagrammi: peli, jossa teet sanoja kirjaimista",
      cluster: "anagrammi · sanoja kirjaimista · kirjainpeli",
      lead:
        "Tässä pelissä saat kourallisen sekoitettuja kirjaimia ja etsit niihin kätkeytyvää sanaa ennen kuin aika loppuu. Yksi anagrammi vie vain hetken, mutta lopettaminen on vaikeaa.",
      howToPlay: [
        { title: "Katso", text: "Katso sekoitettuja kirjaimia ja etsi sana, jonka ne muodostavat." },
        { title: "Kirjoita", text: "Kirjoita vastauksesi ja vahvista." },
        { title: "Vihje", text: "Ensimmäisillä 50 tasolla voit pyytää vihjeen." },
        { title: "Nopeasti", text: "Jokaisella sanalla on oma ajastimensa. Ratkaise niin monta kuin ehdit." },
      ],
      sections: [
        {
          id: "tasot",
          h2: "Näin tehtävät vaikeutuvat",
          blocks: [
            {
              t: "table",
              head: ["Taso", "Sanat", "Mikä muuttuu"],
              rows: [
                ["1–10", "Helppoja arkisanoja", "Noin minuutti sanaa kohden"],
                ["11–30", "Keskivaikeita", "Vähemmän aikaa"],
                ["31–40", "Vaikeita", "Vielä vähemmän aikaa"],
                ["41–50", "Vaikeita", "**Ylimääräisiä kirjaimia**, jotka eivät kuulu sanaan"],
                ["51+", "Vaikeita", "Ylimääräisiä kirjaimia, **ei vihjeitä**, ylimmillään alle 20 sekuntia"],
              ],
            },
            {
              t: "p",
              text: "Tasosta 41 alkaen kaikkia näkyviä kirjaimia ei pidä käyttää, tasosta 51 apua ei enää saa. Yhdessä ne tekevät rennosta sanapelistä kunnon sanavaraston koetuksen aikapaineessa.",
            },
            shot("Anagrammit", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "nopeammin",
          h2: "Sanoja kirjaimista nopeammin: neljä niksiä",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Etsi yhdyssanoja", text: "Suomi on täynnä yhdyssanoja. Jos näet kirjaimissa lyhyen, tutun sanan, siirrä se sivuun: loput ovat usein toinen osa." },
                { title: "Siirrä päätteet sivuun", text: "Etsi -nen, -us, -ys, -ja, -tar. Jäljelle jää lyhyt, yksinkertainen vartalo." },
                { title: "Etsi tuttuja yhdistelmiä", text: "Kaksoiskirjaimet (kk, tt, ll, aa) ja pariskunnat kuten ui, ie ja uo kuuluvat usein yhteen. Kokeile niitä sanan keskellä." },
                { title: "Ääneen", text: "Kun lausut kirjaimet uudessa järjestyksessä, sana paljastuu nopeammin kuin keskittyneesti tuijottamalla." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Ratkaistu esimerkki",
              text: "**LOMATALVI** → siirrä LOMA sivuun → jäljelle jää TALVI → **TALVI** + LOMA = **TALVILOMA**.",
            },
          ],
        },
        {
          id: "miksi",
          h2: "Anagrammi suomeksi: miksi kirjainpeli ilahduttaa aivoja",
          blocks: [
            {
              t: "p",
              text: "Kirjainten sekoittaminen ja sanan muodostaminen niistä pakottaa etsimään sanaa muistista epätavallisella tavalla: ei merkityksestä sanaan, vaan kourallisesta kirjaimia niihin kätkeytyvään sanaan. Juuri etsiminen tekee löytämisen hetkestä niin palkitsevan. Pelin sanat ovat suomen arkisanoja, ä:n ja ö:n kera.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Säännöllinen pelaaminen nopeuttaa kirjainyhdistelmien ja sanojen etsimistä. Hyvä tapa, ei terapiaa: aivojumpan tutkimuksen mukaan edistys jää enimmäkseen harjoiteltuun tehtävään.",
            },
          ],
        },
      ],
      faq: [
        { q: "Mikä on anagrammi?", a: "Sana tai lause, joka syntyy, kun toisen sanan kirjaimet järjestetään uudelleen ja jokainen kirjain käytetään kerran. ”Talo” ja ”lato” ovat toistensa anagrammeja, samoin ”laiva” ja ”vaali”." },
        { q: "Onko aikaraja?", a: "On. Jokaisella sanalla on oma ajastimensa: noin minuutti helpoilla tasoilla ja alle 20 sekuntia korkeimmilla." },
        { q: "Onko tämä anagrammikone?", a: "Ei, tämä on peli: sanan löydät itse. Työkalut, jotka tekevät sanoja kirjaimista puolestasi, ovat eri asia." },
        { q: "Voinko pelata heti?", a: "Voit, tällä sivulla on 60 sekunnin versio, jossa muodostat niin monta sanaa kuin ehdit." },
        { q: "Onko Anagrammit ilmainen?", a: "On, ”Anagrammit” on yksi Brainuran ilmaisista peleistä, ilman mainoksia." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Muistipeli ─────────────────────────
  {
    key: "card-match",
    slug: "muistipeli",
    name: "Muistipeli",
    blurb: "Käännä kortit ja löydä kaikki yhteen kuuluvat parit.",
    page: {
      title: "Muistipeli netissä aikuisille: löydä parit",
      description:
        "Ilmainen muistipeli netissä aikuisille: muista kortit, käännä kaksi kerrallaan ja löydä kaikki parit. Ruudukot 4×4–8×8 ja vinkit muistaa enemmän kortteja.",
      h1: "Muistipeli netissä aikuisille",
      cluster: "muistipeli · muistipeli netissä · muistipelit aikuisille",
      lead:
        "Klassinen muistipeli aikuisille: näet kortit muutaman sekunnin kuvapuoli ylöspäin, sitten käännät kaksi kerrallaan ja etsit kaikki parit mahdollisimman vähin virhein. Tällä sivulla voit pelata heti.",
      howToPlay: [
        { title: "Muista", text: "Kierroksen alussa kaikki kortit ovat hetken kuvapuoli ylöspäin. Muista niin monta kuin pystyt." },
        { title: "Käännä kaksi", text: "Kortit kääntyvät. Napauta kahta kääntääksesi ne." },
        { title: "Pari tai vihje", text: "Jos ne ovat samat, ne jäävät näkyviin. Muuten ne kääntyvät takaisin, mutta nyt tiedät kaksi paikkaa lisää." },
        { title: "Tyhjennä pöytä", text: "Löydä kaikki parit mahdollisimman vähin virhein: vähemmän ohilyöntejä, parempi tulos." },
      ],
      sections: [
        {
          id: "tasot",
          h2: "Näin tasot kasvavat",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "paria: ruudukosta 4×4 ruudukkoon 8×8" },
                { value: "3 s → 1 s", label: "muistamiseen ennen kuin kortit kääntyvät" },
                { value: "Ilmainen", label: "sovelluksessa, ilman mainoksia" },
              ],
            },
            {
              t: "table",
              head: ["Ruudukko", "Parit", "Mitä tarvitset"],
              rows: [
                ["**4×4**, taso 1", "8", "Kortit on helppo muistaa."],
                ["Keskikokoiset ruudukot", "enemmän vaihe vaiheelta", "Muista muutama kortti varmasti mieluummin kuin kaikki epämääräisesti."],
                ["**8×8**, korkeat tasot", "32", "Menetelmä: katso rivi kerrallaan ja pidä kiinni jokaisesta näkemästäsi kortista."],
              ],
            },
            {
              t: "p",
              text: "Taso seuraa tulostasi: kun pelaat hyvin, se nousee, huonompana päivänä laskee hieman. Suurissa ruudukoissa älä käännä satunnaista korttia, jos tiedät jo varman parin.",
            },
            shot("Muistipeli", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "vinkit",
          h2: "Muistipeli netissä nopeammin: näin muistat enemmän kortteja",
          blocks: [
            {
              t: "ul",
              items: [
                "**Vähän mutta varmasti.** Muista esikatselun aikana yksi rivi tai yksi kulma. Joka yrittää napata koko ruudukon, ei yleensä muista mitään varmasti.",
                "**Pue näkemäsi sanoiksi.** Mielessä sanottu ”kissa, vasen yläkulma” pysyy paremmin kuin pelkkä kuva.",
                "**Reunat ensin.** Kulmat ja reunat on helpompi muistaa kuin ruudut suuren ruudukon keskellä.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Niksi: ”ilmainen pari”",
              text: "Etkö tiedä yhtään paria? Käännä ensin **uusi kortti**, jota et ole nähnyt. Jos se sopii muistamaasi korttiin, pari on sinun.",
            },
          ],
        },
        {
          id: "mita-harjoittaa",
          h2: "Mitä muistipelit aikuisille harjoittavat",
          blocks: [
            {
              t: "p",
              text: "Peli kuormittaa **visuaalista työmuistia**, lyhytaikaista varastoa sille, miltä jokin näytti ja missä se oli. Jokainen ohilyönti lisää kortin ja paikan, joista sinun on pidettävä kiinni, kunnes löydät parin.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Tällaiset korttipelit parantavat arjen muistia.",
                  fact: "Harjoittelu parantaa luotettavasti pisteitäsi pelissä; näyttö siitä, että hyöty siirtyy arjen muistiin, puuttuu lähes kokonaan.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Kuinka suuri on muistijänteesi?",
              text: "Tee ilmainen muistitesti netissä: numerot oikein päin ja takaperin tai ruutujen järjestys.",
              button: "Testiin",
            },
          ],
        },
      ],
      faq: [
        { q: "Miten muistipeliä pelataan?", a: "Kaikki kortit ovat kuvapuoli alaspäin. Joka vuorolla käännät kaksi: jos ne ovat samat, saat parin; muuten käännät ne takaisin ja muistat, missä ne olivat. Peli päättyy, kun kaikki parit on löydetty." },
        { q: "Sopiiko muistipeli aikuisille?", a: "Sopii: se on yksinkertainen ja hauska tapa koetella visuaalista lähimuistia, ja suuret ruudukot haastavat kokeneetkin pelaajat. Odota edistystä pelissä; lupauksia paremmasta arjen muistista tutkimus ei vahvista." },
        { q: "Montako korttia pelissä on?", a: "Brainurassa peli alkaa 16 kortilla (8 paria), ja korkeimmilla tasoilla niitä on 64 (32 paria)." },
        { q: "Onko muistipeli ilmainen?", a: "On. Se on yksi Brainuran 13 ilmaisesta pelistä, ilman mainoksia. Tällä sivulla voit pelata myös suoraan netissä." },
        { q: "Mikä on paras strategia?", a: "Muista esikatselun aikana muutama paikka kunnolla, käännä uusia kortteja ennen arvaamista ja ota tunnettu pari heti. Suurissa ruudukoissa menetelmä voittaa sattuman." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Yhdistä luvut) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-peli",
    name: "Yhdistä luvut",
    blurb: "Liu'uta laattoja, yhdistä samat luvut ja pääse niin korkealle kuin voit.",
    page: {
      title: "2048-peli: säännöt, strategia ja vinkit",
      description:
        "Pelaa 2048-peliä netissä: miten peli toimii, miten laatat yhdistyvät ja voittava nurkkastrategia. ”Yhdistä luvut” ilman ajastinta ja ilman mainoksia.",
      h1: "2048-peli: säännöt, strategia, ennätys",
      cluster: "2048-peli · 2048 online · 2048 strategia",
      lead:
        "2048-pelissä liu'utat kaikkia laattoja kerralla, samat luvut sulautuvat summakseen, ja tavoitteena on mahdollisimman suuri laatta ennen kuin lauta täyttyy. Tärkein strategia on yksinkertainen: pidä suurin laatta nurkassa.",
      howToPlay: [
        { title: "Liu'uta", text: "Nuolinäppäimillä liu'utat kaikkia laattoja kerralla yhteen suuntaan." },
        { title: "Yhdistä", text: "Kaksi samaa laattaa, jotka törmäävät, muuttuvat yhdeksi kaksinkertaisen arvon laataksi: 2 + 2 = 4, 4 + 4 = 8 ja niin edelleen." },
        { title: "Uusi laatta", text: "Jokaisen siirron jälkeen tyhjään ruutuun ilmestyy pieni uusi laatta." },
        { title: "Yhä korkeammalle", text: "Peli päättyy, kun mikään siirto ei muuta lautaa. Tuloksesi on suurin laattasi." },
      ],
      sections: [
        {
          id: "pisteet",
          h2: "2048-peli Brainurassa: pisteet ja tähdet",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "laatta: ★" },
                { value: "512", label: "laatta: ★★" },
                { value: "1024", label: "laatta: ★★★" },
              ],
            },
            {
              t: "p",
              text: "Brainuran versiossa ei ole tasoja: jokainen peli on sama pulma, ja vaikeus on itse laudassa. **Ajastinta ei ole, eikä siirtojen määrää rajoiteta**, joten ”Yhdistä luvut” on Brainuran rauhallinen peli. Se palkitsee sen, joka ajattelee pari siirtoa eteenpäin, ei nopeita refleksejä.",
            },
            shot("Yhdistä luvut", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategia",
          h2: "2048 strategia: näin voitat",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Valitse nurkka", text: "Pidä suurin laattasi siellä. Lähes jokainen hyvä peli rakentuu nurkan ympärille, suuret luvut yhtä reunaa pitkin." },
                { title: "Pelaa kahdella tai kolmella suunnalla", text: "Joskus nurkasta on pakko lähteä: silloin pieni laatta voi viedä suuren paikan." },
                { title: "Pidä reuna täynnä", text: "Kun suurten laattojen rivi on aina täynnä, sivuttaiset siirrot eivät sotke järjestystä." },
                { title: "Yhdistä pienet laatat ajoissa", text: "Irralliset kakkoset ja neloset täyttävät laudan nopeasti ja päättävät pelin." },
              ],
            },
            {
              t: "compare",
              good: { title: "Tee näin", items: ["Rakenna laskeva rivi yhtä reunaa pitkin", "Mieti yksi siirto eteenpäin ennen jokaista liu'utusta", "Raivaa pienet laatat pois tieltä ajoissa"] },
              bad: { title: "Vältä", items: ["Liu'uttamista kaikkiin neljään suuntaan", "Suuren laatan siirtämistä pois nurkasta", "Pienten laattojen kasautumista"] },
            },
          ],
        },
        {
          id: "esimerkki",
          h2: "Näin laatat yhdistyvät: esimerkki",
          blocks: [
            {
              t: "table",
              head: ["Siirto", "Rivi laudalla", "Mitä tapahtuu"],
              rows: [
                ["Alku", "2 · 2 · 4 · 8", "Neljä laattaa samalla rivillä"],
                ["Vasemmalle", "4 · 4 · 8 · —", "Kakkosista tulee nelonen, muut liukuvat"],
                ["Taas vasemmalle", "8 · 8 · — · —", "Neloset muuttuvat kasiksi"],
                ["Taas vasemmalle", "16 · — · — · —", "Kasit muuttuvat kuudeksitoista"],
              ],
              note: "Laatta yhdistyy korkeintaan kerran siirtoa kohden, siksi tämä ketju vie kolme siirtoa.",
            },
          ],
        },
        {
          id: "historia",
          h2: "2048 online: mistä peli tulee",
          blocks: [
            {
              t: "p",
              text: "Pelit, joissa laatat sulautuvat yhteen, nousivat valtavaan suosioon vuonna 2014 avoimen lähdekoodin selainpelin myötä. Sen tavoitteena oli laatta 2048, ja innoituksena olivat aiemmat mobiilipelit. Säännöt oppii sekunneissa, mutta suunnittelu osoittautuu yllättävän syväksi.",
            },
          ],
        },
      ],
      faq: [
        { q: "Onko ”Yhdistä luvut” sama kuin 2048?", a: "Säännöt ovat samat: liu'uta, yhdistä samat luvut äläkä anna laudan täyttyä. Brainurassa saat tähtiä laatoista 256, 512 ja 1024, ei vain 2048:sta." },
        { q: "Onko pelissä ajastin?", a: "Ei. Ei ajastinta eikä siirtorajaa: voit miettiä jokaisen siirron rauhassa." },
        { q: "Mikä on 2048:n ennätys?", a: "Laatta 2048 on vain klassinen tavoite: hyvällä nurkkastrategialla lauta voi yltää paljon suurempiin lukuihin, ja kokeneet pelaajat saavuttavat laattoja kuten 4096 ja 8192. Brainurassa merkitsee oma ennätyksesi." },
        { q: "Miten 2048-pelin voittaa, ja mikä strategia on paras?", a: "Pidä suurin laatta nurkassa, rakenna laskeva rivi sitä reunaa pitkin ja vältä siirtoja, jotka vievät suuren laatan pois nurkasta." },
        { q: "Onko peli ilmainen?", a: "On, ”Yhdistä luvut” on Brainurassa ilmainen ja ilman mainoksia. Ja tällä sivulla pelaat 2048:aa netissä heti." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku-saannot",
    name: "Sudoku",
    blurb: "Klassinen 9×9, diagonaalisudoku ja parillinen–pariton-sudoku, ilman mainoksia.",
    page: {
      title: "Sudoku säännöt: näin ratkaiset sudokun 3 tekniikalla",
      description:
        "Sudoku säännöt, sudokun ratkaiseminen kolmella hyödyllisimmällä tekniikalla ja tasot. Ilman mainoksia Brainurassa: klassinen, diagonaali ja parillinen–pariton.",
      h1: "Sudoku säännöt ja kolme tekniikkaa, jotka ratkaisevat",
      cluster: "sudoku säännöt · sudokun ratkaiseminen · diagonaalisudoku",
      lead:
        "Sudoku säännöt ovat yksinkertaiset: täytä jokainen rivi, sarake ja 3×3-ruutu numeroilla 1–9 ilman toistoja. Aloita ruuduista, joihin sopii vain yksi numero, ja etsi sitten numeroita, joille on enää yksi paikka omassa ruudussaan: näin ratkaiset useimmat tehtävät.",
      howToPlay: [
        { title: "Täytä ruudukko", text: "Jokaisessa rivissä, sarakkeessa ja 3×3-ruudussa ovat numerot 1–9." },
        { title: "Ei toistoja", text: "Numero ei voi esiintyä kahdesti samassa rivissä, sarakkeessa tai ruudussa." },
        { title: "Kuten haluat", text: "Ensin ruutu ja sitten numero, tai ensin numero ja sitten ruudut. Numeropaneeli on heti ruudukon alla." },
        { title: "Muistiinpanot ja kumoaminen", text: "Merkitse ehdokkaat ja kumoa mikä tahansa siirto. Väärä numero poistuu ruudukosta." },
      ],
      sections: [
        {
          id: "ratkaiseminen",
          h2: "Sudoku säännöt ja sudokun ratkaiseminen: kolme tekniikkaa",
          blocks: [
            {
              t: "table",
              head: ["Tekniikka", "Näin se toimii"],
              rows: [
                ["**Piilotettu yksinäinen**", "Katso yhtä numeroa kerrallaan. Jos 7 voi olla ruudussa vain yhdessä paikassa, se kuuluu sinne, vaikka paikalla olisi muitakin ehdokkaita."],
                ["**Paljas yksinäinen**", "Jos ruutuun sopii enää yksi numero, kirjoita se."],
                ["**Pari**", "Kaksi rivin ruutua, joihin sopivat vain samat kaksi numeroa: ne numerot poistat rivin muista ruuduista."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Vinkkejä muunnelmiin",
              text: "Diagonaalisudokussa lävistäjät ovat kaksi ylimääräistä ”riviä”: tarkista ne samalla tavalla. Parillinen–pariton-sudokussa merkintä ”parillinen” tai ”pariton” puolittaa ruudun ehdokkaat jo ennen kuin aloitat.",
            },
          ],
        },
        {
          id: "muunnelmat",
          h2: "Muunnelmien säännöt: helposta diagonaaliseen",
          blocks: [
            {
              t: "table",
              head: ["Taso", "Tehtävä", "Mikä muuttuu"],
              rows: [
                ["1–10", "Klassinen", "46 annettua numeroa, ei ajastinta: tarkka katsominen riittää"],
                ["11–30", "Klassinen", "Vähemmän annettuja numeroita, aikaraja tulee mukaan"],
                ["31–50", "**Diagonaalisudoku**", "Myös kahdella päälävistäjällä ovat numerot 1–9"],
                ["51:stä", "**Parillinen–pariton-sudoku**", "Jokainen tyhjä ruutu on merkitty parilliseksi tai parittomaksi"],
                ["Korkeimmat", "Sekalaiset", "Vaihtuvat versiot, tuskin enempää kuin kaksikymmentä annettua numeroa"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "mainosta, ei yhtään" },
                { value: "1", label: "ratkaisu tehtävää kohden, logiikalla löydettävissä" },
                { value: "Ilmainen", label: "yksi 13 ilmaisesta pelistä" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "miksi",
          h2: "Mitä hyötyä sudokusta on?",
          blocks: [
            {
              t: "p",
              text: "Sudoku ei vaadi laskutoimituksia, vain logiikkaa: jokainen kirjoittamasi numero on pieni päätelmä. Rauhallinen ja mukaansatempaava tapa keskittyä muutamaksi minuutiksi. Kuten kaikissa pulmissa, hyöty on lähinnä itse pelissä; sen siirtymistä muihin taitoihin ei ole osoitettu. Ja jos etsit mainoksetonta sudokusovellusta muistiinpanoineen, Brainurassa on sellainen.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Killer-sudoku, palapelisudoku ja tekniikat kuten X-wing kuuluvat lajin vaikeampiin haaroihin. Arkeen yllä olevat kolme tekniikkaa riittävät pitkälle.",
            },
          ],
        },
      ],
      faq: [
        { q: "Mitkä ovat sudokun säännöt?", a: "9×9-ruudukko on jaettu yhdeksään 3×3-ruutuun. Jokaisessa rivissä, sarakkeessa ja ruudussa jokaisen numeron 1–9 on oltava tasan kerran." },
        { q: "Miten sudokun ratkaisee nopeasti?", a: "Täytä ensin kaikki ruudut, joissa on vain yksi ehdokas, ja etsi sitten piilotettuja yksinäisiä numero kerrallaan. Muistiinpanot säästävät ehdokkaiden muistamiselta, ja kumoamispainike vie pelon virheistä." },
        { q: "Onko sudokusovellusta ilman mainoksia?", a: "Brainurassa ei ole mainoksia. Sudoku on ilmainen, kuten 12 muuta peliä; Premium avaa loput 26 pelistä." },
        { q: "Mikä on diagonaalisudoku?", a: "Muunnelma, jossa rivien, sarakkeiden ja ruutujen lisäksi myös kahdella päälävistäjällä jokainen numero 1–9 on tasan kerran." },
        { q: "Onko jokaisella sudokulla ratkaisu?", a: "On, jokaisella tehtävällä on tasan yksi ratkaisu, ja sen löytää logiikalla." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sanaryhmät ─────────────────────────
  {
    key: "word-groups",
    slug: "sanaryhmat",
    name: "Sanaryhmät",
    blurb: "Jaa laudan sanat piilotettuihin ryhmiin.",
    page: {
      title: "Sanaryhmät: yhdistä sanat -peli piilotetuilla ryhmillä",
      description:
        "Brainuran sanapeli ”Sanaryhmät”: jaa 16 sanaa piilotettuihin ryhmiin. Ansasanat sopivat kahteen ryhmään. Säännöt ja vinkit laudan ratkaisemiseen.",
      h1: "Sanaryhmät: löydä piilotetut ryhmät",
      cluster: "sanaryhmät · yhdistä sanat peli · sana-assosiaatio",
      lead:
        "Sanaryhmät on yhdistä sanat -peli: jokainen laudan sana kuuluu tasan yhteen piilotettuun ryhmään, ja tehtäväsi on löytää ne kaikki. Juju: jotkin sanat näyttävät sopivan kahteen ryhmään yhtä aikaa.",
      howToPlay: [
        { title: "Katso lautaa", text: "Jokainen sana kuuluu piilotettuun ryhmään." },
        { title: "Valitse ryhmä", text: "Napauta ryhmän sanoja. Ryhmä lukittuu, kun valitset viimeisen sanan." },
        { title: "Ohi?", text: "Väärä valinta välähtää punaisena ja poistuu." },
        { title: "Korkeammat tasot", text: "Myöhemmin tulee ylimääräisiä sanoja ilman ryhmää, läheisiä luokkia ja ajastin." },
      ],
      sections: [
        {
          id: "vaikeus",
          h2: "Mistä vaikeus tulee: ansat ja läheiset luokat",
          blocks: [
            { t: "p", text: "Sanaryhmissä vaikeus ei kasva sanojen määrän vaan **ansojen** myötä:" },
            {
              t: "ul",
              items: [
                "**Kaksimerkityksiset sanat**, jotka sopivat uskottavasti kahteen luokkaan samalla laudalla.",
                "**Läheiset luokat**, joiden merkitykset melkein menevät päällekkäin.",
                "**Ylimääräiset sanat**, jotka eivät kuulu mihinkään ryhmään.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Ilmeinen ryhmä on usein ansa",
              text: "Etsi ensin ryhmä, jossa ei ole epäilyttäviä sanoja, ja jätä houkuttelevat viimeiseksi.",
            },
            shot("Sanaryhmät", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "esimerkit",
          h2: "Yhdistä sanat -peli kaksoispohjalla: esimerkkejä ansoista",
          blocks: [
            {
              t: "table",
              head: ["Sana", "Mihin ryhmiin se voi sopia"],
              rows: [
                ["**KUUSI**", "Puut tai numerot"],
                ["**KURKKU**", "Vihannekset tai ruumiinosat"],
                ["**HIIRI**", "Eläimet tai tietokoneen laitteet"],
                ["**KIELI**", "Ruumiinosat, soittimen osat tai kielet kuten suomi ja ruotsi"],
              ],
              note: "Esimerkkisanoja, ei pala oikeaa lautaa: ne näyttävät, miten kaksoismerkitys muuttuu ansaksi.",
            },
          ],
        },
        {
          id: "ratkaise",
          h2: "Näin ratkaiset laudan",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Etsi yksiselitteiset sanat", text: "Yksimerkityksinen sana paljastaa luokkansa varmasti." },
                { title: "Etsi kaksoismerkityksiä", text: "Sanat, jotka voivat olla sekä substantiiveja että verbejä tai sopia kahteen aiheeseen, ovat ansoja." },
                { title: "Laske", text: "Jos ryhmä näyttää yhden sanan liian suurelta, yksi sanoista kuuluu toiseen ryhmään." },
                { title: "Vaikein viimeiseksi", text: "Kun muut ovat paikoillaan, se ratkeaa usein itsestään." },
              ],
            },
          ],
        },
        {
          id: "kieli",
          h2: "Oma sanapeli jokaiselle kielelle",
          blocks: [
            {
              t: "p",
              text: "Sanapankit eivät ole käännöksiä. Jokaisella kielellä on omat, erikseen kirjoitetut sanansa ja luokkansa, koska hyvät ansat toimivat vain yhden kielen sisällä: sanaleikit ja kaksoismerkitykset harvoin selviävät käännöksestä. Suomenkielinen pankki rakentuu monimerkityksisille suomen sanoille.",
            },
          ],
        },
      ],
      faq: [
        { q: "Mikä on sana-assosiaatiopeli?", a: "Peli, jossa sanat liittyvät toisiinsa merkityksen kautta: luokka, aihe tai yhteinen ominaisuus. Sanaryhmissä jaat laudan sanat niihin ryhmiin, joihin ne kuuluvat." },
        { q: "Miksi sana sopii kahteen ryhmään?", a: "Tarkoituksella. Sanat, jotka näyttävät kuuluvan kahteen luokkaan, ovat tärkein vaikeuden lähde. Mutta vain yksi jako sijoittaa jokaisen sanan oikeaan ryhmään." },
        { q: "Onko Sanaryhmät ilmainen?", a: "On, ”Sanaryhmät” on Brainurassa ilmainen ja ilman mainoksia." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Numeroristikko (Lukuristikko) ─────────────────────────
  {
    key: "math-cross",
    slug: "numeroristikko",
    name: "Lukuristikko",
    blurb: "Sijoita luvut niin, että kaikki laskut täsmäävät riveillä ja sarakkeissa.",
    page: {
      title: "Numeroristikko: säännöt ja ratkaisuvinkit",
      description:
        "Numeroristikko aikuisille: sijoita luvut varastosta niin, että kaikki laskut täsmäävät. Säännöt, laskujärjestys, vinkit ja tasot.",
      h1: "Numeroristikko: säännöt ja vinkit",
      cluster: "numeroristikko · matematiikka ristikko · matikkapulmat",
      lead:
        "”Lukuristikko” on numeroristikko: jokainen rivi ja sarake on lasku, ja varaston luvut sijoitetaan tyhjiin ruutuihin niin, että kaikki yhtälöt täsmäävät. Jokaisen varaston luvun käytät tasan kerran.",
      howToPlay: [
        { title: "Katso ruudukkoa", text: "Jokainen rivi ja sarake on lasku." },
        { title: "Sijoita luku", text: "Napauta lukua varastossa ja sitten tyhjää ruutua." },
        { title: "Jokainen luku kerran", text: "Napauta sijoitettua lukua poistaaksesi sen. Väärä luku palaa varastoon." },
        { title: "Vasemmalta oikealle", text: "Laskut luetaan vasemmalta oikealle ja ylhäältä alas, eikä kertolasku mene edelle." },
      ],
      sections: [
        {
          id: "esimerkki",
          h2: "Esimerkki ratkaistuna vaihe vaiheelta",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Rivi: □ + 4 = 9", text: "Vain yksi luku puuttuu, ja sen näet heti: 9 − 4 = **5**." },
                { title: "Sarake: 5 × □ = 15", text: "Viitonen on jo risteyksessä, joten tyhjään ruutuun tulee **3**." },
                { title: "Tarkista varasto", text: "Jos varastossa on vain yksi kolmonen, ruutu on valmis, ja jatkat muilla luvuilla." },
              ],
            },
            { t: "p", text: "Itse pulmaa ei voi pelata verkkosivulla: peli on Brainura-sovelluksessa, täältä löydät säännöt ja vinkit." },
          ],
        },
        {
          id: "mita-harjoittaa",
          h2: "Matematiikka ristikko aikuisille: mitä se harjoittaa",
          blocks: [
            {
              t: "p",
              text: "Vähän laskemista, paljon palapeliä: jokaisen luvun on sovittava kahteen laskuun yhtä aikaa, riviin ja sarakkeeseen. Vaihtelet jatkuvasti laskemisen ja tarkistamisen välillä ja muistat, mitkä varaston luvut on jo käytetty. Numeroristikkona se on enemmän logiikkaa kuin laskemista.",
            },
            {
              t: "compare",
              good: { title: "Mikä koukuttaa", items: ["Ei vain laskemista vaan oikean luvun valintaa", "Laskujen risteykset ovat vihjeitä", "Virheen näkee heti: luku palaa takaisin"] },
              bad: { title: "Mitä ei kannata odottaa", items: ["Koulun allekkainlaskuja", "Arvaaminen ei auta: varasto on rajallinen", "Helppoja voittoja korkeilla tasoilla"] },
            },
          ],
        },
        {
          id: "jarjestys",
          h2: "Sääntö, joka yllättää",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Laskutoimituksilla ei ole etusijaa",
              text: "Jokainen lasku lasketaan tiukasti siinä järjestyksessä kuin se on kirjoitettu: **3 + 4 × 2 = 14**, koska 3 + 4 = 7 ja sitten 7 × 2 = 14.",
            },
            shot("Lukuristikko", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "tasot",
          h2: "Näin tasot kasvavat",
          blocks: [
            {
              t: "table",
              head: ["Taso", "Laskutoimitukset"],
              rows: [
                ["1–4", "Yhteenlasku"],
                ["5–12", "+ vähennyslasku"],
                ["13–24", "+ kertolasku"],
                ["25:stä", "+ jakolasku (merkki ”:”)"],
              ],
            },
            { t: "p", text: "Ruudukot kasvavat **7 laskusta 14 laskuun**: enemmän tyhjiä ruutuja, suurempia lukuja ja pidempiä laskuketjuja." },
          ],
        },
        {
          id: "ratkaise",
          h2: "Näin ratkaiset numeroristikon",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Aloita yhdestä tyhjästä ruudusta", text: "Laskussa, josta puuttuu vain yksi luku, lasket ruudun heti." },
                { title: "Käytä varastoa", text: "Jokainen luku on varastossa kerran. Jos vain yksi varaston luku sopii ruutuun, sijoita se: silloin se putoaa pois muilta." },
                { title: "Risteykset ovat avain", text: "Kahden laskun risteyksessä olevan luvun on sovittava sekä riviin että sarakkeeseen." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Mikä on ”Lukuristikon” kaltainen numeroristikko?", a: "Ruudukko, jossa rivit ja sarakkeet muodostavat sanojen sijaan laskuja. Puuttuvat luvut sijoitetaan niin, että jokainen yhtälö täsmää." },
        { q: "Miten tällaisia matikkapulmia ratkaistaan?", a: "Aloita laskuista, joista puuttuu vain yksi luku, ja vertaa sitten varastoon: jokainen luku käytetään kerran. Kahden laskun risteykset auttavat karsimaan vääriä ehdokkaita." },
        { q: "Miksi 3 + 4 × 2 on tässä 14?", a: "Jokainen ruudukon lasku lasketaan tiukasti vasemmalta oikealle, ilman etusijaa: ensin 3 + 4 = 7, sitten 7 × 2 = 14." },
        { q: "Onko tämä sama kuin japanilainen numeroristikko?", a: "Ei. Japanilaisessa ristikossa (nonogrammissa) väritetään ruutuja reunojen numerovihjeiden mukaan, ja tuloksena on kuva. Lukuristikossa ratkaistaan laskuja." },
        { q: "Onko ”Lukuristikko” ilmainen?", a: "Se on Premium-peli, joka kuuluu Premium-tilaukseen." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Päässälasku (Pikalaskut) ─────────────────────────
  {
    key: "quick-math",
    slug: "paassalasku",
    name: "Pikalaskut",
    blurb: "Laske päässä kelloa vastaan: yksinkertaisista yhteenlaskuista monivaiheisiin laskuihin.",
    page: {
      title: "Päässälasku aikuisille: strategiat ja harjoitukset",
      description:
        "Päässälasku aikuisille: laskuja kelloa vastaan yhteenlaskusta jakolaskuun. Tasot ja päässälaskustrategiat, joilla lasket nopeasti päässä.",
      h1: "Päässälasku aikuisille",
      cluster: "päässälasku · päässälaskuja · päässälaskuharjoitukset",
      lead:
        "Päässälasku etenee näin: saat laskun, muutaman vastausvaihtoehdon ja ajastimen. Valitse oikea vastaus niin nopeasti kuin pystyt: nopeus tuo lisäpisteitä.",
      howToPlay: [
        { title: "Lue", text: "Lasku näkyy näytön yläosassa." },
        { title: "Valitse vastaus", text: "Napauta oikeaa annetuista vastauksista." },
        { title: "Älä epäröi", text: "Nopeus tuo lisäpisteitä jokaisesta oikeasta vastauksesta." },
        { title: "Tulos", text: "Kierroksen lopussa näet tarkkuuden ja pisteet." },
      ],
      sections: [
        {
          id: "tasot",
          h2: "Näin tasot kasvavat",
          blocks: [
            {
              t: "table",
              head: ["Taso", "Laskutoimitukset", "Vastausvaihtoehtoja"],
              rows: [
                ["1–10", "Yhteenlasku, pienet luvut", "3–4"],
                ["11–30", "+ vähennyslasku", "enemmän tason noustessa"],
                ["31–40", "+ kertolasku", "enemmän tason noustessa"],
                ["41+", "+ jakolasku; ylimmillään luvut 200:aan asti", "jopa 6"],
              ],
            },
            {
              t: "p",
              text: "Kuudella vaihtoehdolla arvioiminen ei enää riitä. Taso seuraa tuloksiasi, joten harjoitus pitää sinut kohdassa, jossa sinun on keskityttävä mutta voit silti onnistua.",
            },
            shot("Pikalaskut", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "strategiat",
          h2: "Päässälaskuja nopeammin: strategiat",
          blocks: [
            {
              t: "table",
              head: ["Strategia", "Esimerkki"],
              rows: [
                ["**Pyöristä ja korjaa**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Pilko luku**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Arvioi ensin**", "Kun vaihtoehtoja on useita, karkea arvio karsii usein suurimman osan vastauksista heti"],
                ["**Opettele kiintopisteet**", "Neliöt 15:een asti sekä 25:n ja 12:n monikerrat tekevät monista laskuista välittömiä"],
                ["**Puolita mieluummin**", "36 : 4 = 36 : 2 : 2 = 9"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Ensin tarkkuus, sitten nopeus. Nopea väärä vastaus maksaa enemmän kuin oikea ja hieman hitaampi.",
            },
          ],
        },
        {
          id: "harjoitukset",
          h2: "Päässälaskuharjoitukset aikuisena: miksi kannattaa",
          blocks: [
            {
              t: "p",
              text: "Päässä laskeminen on taito siinä missä muutkin: lyhyt, säännöllinen harjoittelu tekee siitä nopeampaa ja helpompaa. Hyödyllistä, kun ravintolalasku jaetaan, kun vertailet hintoja kaupassa tai tarkistat luvun töissä. Laskupeli vain tekee harjoituksissa pysymisestä hauskempaa.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Pidä harjoittelua hyödyllisen taidon harjoitteluna, ei ”aivoboostina”: aivojumpan tutkimus löytää selvimmän edistyksen juuri harjoitellusta tehtävästä. Koulun päässälaskutehtävät ovat oma lukunsa; tämä peli on aikuisille.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Entä kuinka nopeat refleksisi ovat?",
              text: "Tee ilmainen reaktiotesti: klikkaa, kun ruutu muuttuu vihreäksi.",
              button: "Testiin",
            },
          ],
        },
      ],
      faq: [
        { q: "Millainen päässälaskun harjoittelu sopii aikuisille?", a: "Sellainen, joka mukautuu tasoosi ja lisää hieman aikapainetta. Brainuran ”Pikalaskut” tekee molemmat, ja ”Lukuristikko” lisää pulman, jossa jokaisen luvun on sovittava kahteen laskuun." },
        { q: "Mitä laskutoimituksia on mukana?", a: "Ensin yhteenlasku, sitten vähennyslasku (tasosta 11), kertolasku (31:stä) ja jakolasku (41:stä)." },
        { q: "Miten oppii laskemaan nopeasti päässä?", a: "Lyhyellä päivittäisellä harjoittelulla ja muutamalla niksillä: pyöristä ja korjaa, pilko lukuja ja opettele kiintopisteet, kuten neliöt 15:een asti. Tavoittele ensin tarkkuutta, nopeus tulee perässä." },
        { q: "Onko peli ilmainen?", a: "On, se on yksi Brainuran ilmaisista peleistä, ilman mainoksia." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
