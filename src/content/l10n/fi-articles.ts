// Suomenkieliset artikkelit (03.12.2026): pikaluku, muistin parantaminen, keskimääräinen lukunopeus.
// Ytimet — docs/growth/seo/pages/learn/<key>.fi.md. Faktat ja lähteet kuten EN; suomen lukunormi IReST fi 161 sanaa/min ääneen.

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
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};
const DELGADO_2018 = {
  text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
  url: "https://doi.org/10.1016/j.edurev.2018.09.003",
};

export const FI_ARTICLES: Article[] = [
  // ───────────────────────── Pikaluku ─────────────────────────
  {
    key: "speed-reading",
    slug: "pikaluku",
    name: "Pikaluku",
    blurb: "Toimiiko pikaluku? Mitä tutkimus sanoo ja miten oikeasti luet nopeammin.",
    title: "Pikaluku: tekniikat, harjoitukset ja mikä toimii",
    description:
      "Pikaluku ja pikalukutekniikat: mitä tutkimus sanoo niistä ja miten luet nopeammin ymmärtämättä vähemmän. Mukana katsaus tekniikoihin.",
    h1: "Pikaluku: mikä oikeasti toimii",
    cluster: "pikaluku · pikalukutekniikka · nopea lukeminen",
    lead:
      "Pikaluku antaa vähemmän kuin lupaa: harjoittelemalla luet hieman nopeammin, mutta moninkertaisesti nopeammin vain ymmärryksen kustannuksella. Tässä lyhyesti miksi, mitä tekniikoita tutkijat ovat testanneet ja mikä todella auttaa lukemaan nopeammin.",
    takeaways: [
      "Silmät eivät liu'u pitkin riviä, vaan ne **hyppivät ja pysähtyvät**; luet pysähdysten aikana, ja kukin kestää noin neljänneksen sekuntia.",
      "Näet tarkasti vain pienen ikkunan: noin **14–15 kirjainta** katsomasi kohdan oikealle puolelle (mitattu englannille). Mikään harjoitus ei levennä sitä merkittävästi.",
      "Kun nopeus on paljon tavallista suurempi, **ymmärrys heikkenee**: tämä on vuoden 2016 laajan katsauksen pääjohtopäätös.",
      "Oikeasti auttavat epäjohdonmukaisen arkiset asiat: enemmän lukemista, laajempi sanavarasto ja tieto, tietoinen silmäily ja häiriöiden poistaminen.",
    ],
    sections: [
      {
        id: "nain-luemme",
        h2: "Miten lukeminen oikeasti toimii",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "kestää tavallinen katseen pysähdys: silloin luet" },
              { value: "7–9", label: "kirjainta on tyypillinen silmänhyppy englannissa" },
              { value: "14–15", label: "kirjainta oikealle silmä näkee tarkasti (englanti)" },
            ],
          },
          {
            t: "p",
            text: "Silmät etenevät rivillä nopein hypyin, **sakkadein**, ja pysähtyvät **fiksaatioihin**. Hypyn aikana emme näe juuri mitään; luemme pysähdysten aikana. Harjaantunut lukija tekee muutaman fiksaation sekunnissa.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Kaavio silmänliikkeistä pitkin riviä: fiksaatiot pisteinä, sakkadit nuolina, yksi regressio taaksepäin",
            caption: "Fiksaatiot (pisteet) ja sakkadit (nuolet) tekstirivillä. Joskus katse palaa taaksepäin: se on regressio.",
            brief: "Схема 16:9: строка финского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-фински: fiksaatio, sakkadi, regressio.",
          },
          {
            t: "p",
            text: "Kussakin fiksaatiossa vain pieni alue on tarkka: englannin mittauksissa noin 14–15 kirjainta katsotun kohdan oikealle puolelle ja muutama vasemmalle. Sen ulkopuolella sanat ovat liian epätarkkoja tunnistettaviksi. Silmän raja on tärkein syy siihen, että kurssien suuret lupaukset törmäävät seinään. Suomessa asiaa mutkistaa vielä sanojen pituus: pitkä yhdyssana ei mahdu yhteen silmäykseen.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Noin 10–15 % lukemisen aikaisista silmänliikkeistä suuntautuu **taaksepäin**. Regressiot syntyvät yleensä, kun jotain ei ole ymmärretty. Ne ovat osa ymmärtämistä eivätkä huono tapa, joka pitäisi harjoitella pois.",
          },
        ],
      },
      {
        id: "tekniikat",
        h2: "Pikalukutekniikka: mitä tutkimus sanoo tekniikoista",
        blocks: [
          {
            t: "p",
            text: "Vuonna 2016 joukko johtavia lukemisen tutkijoita kävi perusteellisesti läpi pikaluvun ja sen kurssien lupaukset ja vertasi niitä tutkimukseen. Näin kävi suosituimmille tekniikoille.",
          },
          {
            t: "table",
            head: ["Tekniikka", "Mitä se lupaa", "Mitä tutkimus osoittaa"],
            rows: [
              ["**Lukeminen sormen tai osoittimen kanssa**", "Silmät etenevät tasaisesti", "Auttaa pitämään tahdin ja tarkkaavaisuuden. Ei näyttöä moninkertaisesta nopeudesta täydellä ymmärryksellä."],
              ["**Koko rivin lukeminen kerralla**", "Ääreisnäön hyödyntäminen ja enemmän tietoa", "Tarkka ikkuna on pieni. Sen ulkopuolisia sanoja et tunnista: ”näkeminen” ei ole lukemista."],
              ["**Sisäisen äänen sammuttaminen**", "Äänetön ääntäminen hidastaa", "Sisäinen ääni näyttää päinvastoin auttavan ymmärtämistä, erityisesti vaikeissa teksteissä."],
              ["**Sana kerrallaan -sovellukset** (RSVP)", "Ei turhia silmänliikkeitä", "Ne vievät mahdollisuuden palata taaksepäin, ja vaikeiden tekstien ymmärrys heikkenee."],
              ["**Silmäily**", "Vain olennaisen lukeminen", "Oikeutettu strategia, kunhan tiedät vaihtavasi yksityiskohdat vauhtiin."],
            ],
          },
          {
            t: "compare",
            good: { title: "Pitää paikkansa", items: ["Silmäile, kun vain ydin merkitsee", "Osoitin, joka pitää tarkkaavaisuuden sivulla", "Katso otsikot ennen lukemista"] },
            bad: { title: "Ei pidä paikkaansa", items: ["Kolme kertaa nopeammin samalla ymmärryksellä", "Koko sivun ”näkemisen” harjoittelu kerralla", "Sisäisen äänen sammuttaminen"] },
          },
        ],
      },
      {
        id: "nopeammin",
        h2: "Nopea lukeminen: mikä todella auttaa",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lue enemmän ja monipuolisesti", text: "Harjaantuneet lukijat ovat nopeita ennen kaikkea siksi, että he tunnistavat sanat heti. Se johtuu siitä, että he ovat nähneet ne jo hyvin monta kertaa." },
              { title: "Kasvata sanavarastoa", text: "Jokainen tuntematon sana on pieni pysähdys. Vähemmän pysähdyksiä, nopeampaa lukemista." },
              { title: "Kartuta tietoa aiheesta", text: "Tuttuja aiheita luet nopeammin ja ymmärrät paremmin: käsiteltävää uutta on vähemmän." },
              { title: "Silmäile teksti ensin", text: "Katso otsikot, ensimmäinen kappale ja loppupäätelmä. Kun tiedät, mihin teksti on menossa, luet helpommin." },
              { title: "Silmäile tietoisesti", text: "Moneen arkitekstiin silmäily on juuri sitä, mitä tarvitset. Tärkeää on tietää rehellisesti, että silmäilet." },
              { title: "Poista häiriöt", text: "Uudelleen lukeminen, koska tarkkaavaisuus karkasi, maksaa enemmän kuin mikään silmätekniikka tuo." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Vertaa ”ennen” ja ”jälkeen” nopeudessa **ja** ymmärryksessä: ota vaikeudeltaan samankaltainen teksti, ota aika, laske sanat minuutissa ja kirjoita lyhyt tiivistelmä lukemastasi. Toista kuukauden säännöllisen lukemisen jälkeen. Oman lähtötasosi saat [lukunopeustestillä](/kognitiiviset-testit/lukunopeustesti).",
          },
        ],
      },
      {
        id: "harjoitukset",
        h2: "Pikaluvun harjoitukset: Schulten taulukot ja muu harjoittelu",
        blocks: [
          {
            t: "p",
            text: "Schulten taulukot ja vastaavat nettiharjoitukset kuuluvat moniin pikalukukursseihin. Ne ovat hauska ja mitattava tarkkaavaisuuden lämmittely, ja taulukossa nopeudut todella. Aineisto ei kuitenkaan osoita, että täyden ymmärryksen lukeminen paranisi niiden ansiosta. Harjoittele siis harjoituksen itsensä vuoksi.",
          },
          {
            t: "cta",
            href: "/kognitiiviset-testit/schulten-taulukko",
            title: "Schulten taulukko netissä",
            text: "Etsi luvut 1–25 järjestyksessä niin nopeasti kuin pystyt. Taulukot 3×3:sta 7×7:ään.",
            button: "Pelaa",
          },
        ],
      },
      {
        id: "myytit",
        h2: "Toimiiko pikaluku? Myytit ja faktat",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Oikeilla tekniikoilla luet 1 000 sanaa minuutissa ja ymmärrät kaiken.", fact: "Ymmärrys heikkenee, kun nopeus nousee paljon tavallista suuremmaksi. Hyvin suurilla nopeuksilla on kyse silmäilystä." },
              { myth: "Rivillä taaksepäin palaaminen on huono tapa.", fact: "Regressiot kuuluvat normaaliin lukemiseen: ne auttavat korjaamaan väärinkäsityksiä." },
              { myth: "Sana kerrallaan näyttävät sovellukset ovat oikotie parempaan lukemiseen.", fact: "Ne vievät mahdollisuuden palata taaksepäin, ja vaikeat tekstit ymmärtää huonommin." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Mitä pikaluku on?", a: "Kokoelma tekniikoita, jotka lupaavat nostaa lukunopeutta jyrkästi: osoitin, kokonaisten rivien lukeminen, äänettömän ääntämisen sammuttaminen, sanojen näyttäminen yksi kerrallaan. Kurssit lupaavat moninkertaistaa tavallisen tahtisi. Englanniksi puhutaan speed readingistä." },
      { q: "Toimiiko pikaluku?", a: "Hieman nopeampi lukeminen harjoittelemalla: kyllä. Moninkertainen nopeus samalla ymmärryksellä: ei. Tutkimus osoittaa, että hyvin suurilla nopeuksilla ihmiset silmäilevät tekstiä." },
      { q: "Miten voi lukea nopeammin?", a: "Lukemalla paljon ja monipuolisesti, kasvattamalla sanavarastoa ja tietoa, silmäilemällä tekstin ensin ja silmäilemällä, kun vain ydin merkitsee. Kurssien tekniikoista pitävät paikkansa vain tarkkaavaisuuden tietoinen ohjaaminen ja silmäily." },
      { q: "Pitäisikö lopettaa äänetön ääntäminen?", a: "Tutkimus osoittaa, että sisäinen ääni auttaa ymmärtämistä, erityisesti vaikeissa teksteissä. Joka tukahduttaa sen, maksaa yleensä ymmärryksellä." },
      { q: "Mikä tulos on realistinen?", a: "Lukeminen mukavasti tavallisen vaihteluvälin yläpäässä täydellä ymmärryksellä. Säännöllinen lukeminen ja rikas sanavarasto vievät useimmat sinne ajan myötä." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/kognitiiviset-testit/lukunopeustesti", title: "Lukunopeustesti", body: "Sanaa minuutissa ja ymmärryksen tarkistus kahdessa minuutissa." },
      { href: "/artikkelit/keskimaarainen-lukunopeus", title: "Keskimääräinen lukunopeus", body: "Paljonko aikuinen lukee minuutissa ja mistä se riippuu." },
      { href: "/aivojumppa/peilikirjoitus", title: "Peilikirjoitus", body: "Lue peilikuvana oleva teksti ja vastaa kysymykseen." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Muistin parantaminen ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "muistin-parantaminen",
    name: "Muistin parantaminen",
    blurb: "Mitä tutkimus vahvistaa aivojumpasta ja mitkä tavat toimivat muistille parhaiten.",
    title: "Muistin parantaminen: mikä toimii ja mikä ei",
    description:
      "Muistin parantaminen tutkimuksen valossa: mikä on osoitettu (uni, itsensä testaaminen, hajautettu kertaus, liikunta) ja parantaako aivojumppa muistia.",
    h1: "Muistin parantaminen: mikä toimii ja mikä ei",
    cluster: "muistin parantaminen · muistin harjoittaminen · muistiharjoitukset · aivojumppa",
    lead:
      "Muistin parantaminen onnistuu parhaiten unella, itsensä testaamisella uudelleen lukemisen sijaan, hajautetulla kertauksella ja säännöllisellä liikunnalla. Aivojumppa tekee sinusta paremman itse pelissä, mutta arjen muistille se tekee vähän.",
    takeaways: [
      "**Uni** vakiinnuttaa muistoja; univaje heikentää luotettavasti tarkkaavaisuutta ja oppimista.",
      "**Itsensä testaaminen** (mieleen palauttaminen uudelleen lukemisen sijaan) auttaa muistia enemmän kuin uudelleen lukeminen.",
      "**Hajautettu kertaus** muutaman päivän aikana voittaa kaiken pänttäämisen kerralla.",
      "**Kestävyysliikunta** on ikääntyneillä yhteydessä parempaan muistiin.",
      "**Aivojumppa** tuo luotettavasti lisää pisteitä pelissä, mutta arjen muistille vähän: kolme laajaa lähdettä on tästä yksimielisiä.",
    ],
    sections: [
      {
        id: "toimii",
        h2: "Muistin parantaminen: tämä on osoitettu",
        blocks: [
          {
            t: "table",
            head: ["Tapa", "Miksi se auttaa", "Näin aloitat"],
            rows: [
              ["**Uni**", "Muistot vakiintuvat suurelta osin unen aikana; liian vähäinen uni heikentää tarkkaavaisuutta ja oppimista", "Säännölliset nukkumaanmenoajat, varsinkin ennen päiviä, joina opit jotain"],
              ["**Itsensä testaaminen**", "Tiedon palauttaminen mieleen auttaa muistia enemmän kuin sen lukeminen uudelleen", "Sulje kirja lukemisen jälkeen ja kirjoita muistamasi"],
              ["**Hajautettu kertaus**", "Kertaus muutaman päivän aikana toimii paremmin kuin kaiken oppiminen kerralla", "Kertaa päivän, muutaman päivän ja viikon kuluttua"],
              ["**Liikunta**", "Ikääntyneillä sykettä nostava liikunta on yhteydessä parempaan muistiin ja suurempaan hippokampukseen", "Reipas kävely useimpina viikonpäivinä"],
            ],
          },
          {
            t: "p",
            text: "Myös sosiaalinen kanssakäyminen ja aidosti uusien taitojen, kuten kielen tai soittimen, oppiminen ovat pitkällä aikavälillä yhteydessä parempaan kognitiiviseen terveyteen.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Voiko muistia parantaa tai saada takaisin?",
            text: "Muistin pätkimisen syyt ovat usein arkisia: univaje, stressi, moniajo, tieto, jota vain silmäilit oppimatta. Mitä ei koskaan tallennettu kunnolla, sitä ei voi myöskään palauttaa mieleen. Jos huomaat muistisi selvästi heikentyvän, keskustele lääkärin kanssa.",
          },
        ],
      },
      {
        id: "aivojumppa",
        h2: "Muistin harjoittaminen peleillä: auttaako se todella?",
        blocks: [
          { t: "p", text: "Tutkijat erottavat kaksi edistyksen lajia. Niiden ero on koko aivojumpan tarina." },
          {
            t: "compare",
            good: { title: "Lähisiirtovaikutus: luotettava", items: ["Lisää pisteitä harjoitellussa pelissä", "Paremmat tulokset hyvin samankaltaisissa tehtävissä", "Näkyy päivien tai viikkojen jälkeen"] },
            bad: { title: "Kaukosiirtovaikutus: vähän aineistoa", items: ["Nimien ja tapaamisten muistaminen", "Pitkän keskustelun seuraaminen", "Älykkyys ja arki yleensä"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "aikuista harjoitteli netissä 6 viikkoa (2010)" },
              { value: "2 832", label: "ikääntynyttä seurattiin 10 vuotta (ACTIVE)" },
              { value: "2016", label: "laaja katsaus aivojumpan aineistoon" },
            ],
          },
          {
            t: "table",
            head: ["Tutkimus", "Mitä tehtiin", "Mitä saatiin"],
            rows: [
              ["**Owen ym., 2010** (Nature)", "11 430 aikuista harjoitti muistia, päättelyä ja tarkkaavaisuutta netissä kuusi viikkoa", "Edistystä harjoitelluissa tehtävissä; harjoittelemattomissa testeissä lähes ei parannusta, ei edes samankaltaisissa"],
              ["**ACTIVE**, 10 vuoden seuranta (2014)", "2 832 yli 65-vuotiasta sai harjoitusta muistissa, päättelyssä tai käsittelynopeudessa", "Hyöty päättelyssä ja nopeudessa säilyi; muistiryhmässä se katosi. Kaikki ryhmät raportoivat vähemmän arjen ongelmia (itsearvio)"],
              ["**Simons ym., 2016** (katsaus)", "Psykologit kävivät läpi tutkimukset, joihin aivojumppayritykset vetoavat", "Paljon aineistoa edistyksestä harjoitelluissa tehtävissä, vähemmän lähisukuisissa, lähes ei mitään arjen taidoista"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Vuonna 2016 Yhdysvaltain kuluttajaviranomainen FTC teki lisäksi sovinnon erään aivojumppayrityksen kanssa mainoslupauksista, joita pidettiin perusteettomina. Suuret lupaukset muistista, arvosanoista tai hitaammasta ikääntymisestä ovat syy epäillä.",
          },
        ],
      },
      {
        id: "viisi-minuuttia",
        h2: "Muistiharjoitukset: viisi minuuttia päivässä",
        blocks: [
          { t: "p", text: "Viisi minuuttia päivässä: yhdistä peli siihen, mitä aineisto tukee. Yksinkertainen päiväsuunnitelma." },
          {
            t: "steps",
            items: [
              { title: "Lämmittele pelillä (2 min)", text: "Valitse sellainen, josta pidät: pulma, muistipeli tai Schulten taulukko." },
              { title: "Palauta mieleen jotain todellista (2 min)", text: "Kirjoita ilman muistiinpanoja kolme asiaa, jotka opit eilen. Se on itsensä testaamista." },
              { title: "Suunnittele kertaus (1 min)", text: "Kirjaa, mitä kertaat muutaman päivän päästä: näin hajauttaminen toimii." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Jos muisti huolestuttaa",
            text: "Pelit eivät korvaa lääkärikäyntiä. Jos olet huolissasi omista tai läheisesi muistimuutoksista, keskustele lääkärin kanssa: muistin arviointiin on validoidut menetelmät. Suhtaudu varauksella myös ”muistin tueksi” myytäviin vitamiineihin ja lisäravinteisiin: lupaukset ovat kaukana näytön edellä.",
          },
        ],
      },
      {
        id: "miksi-pelata",
        h2: "Miksi sitten pelata?",
        blocks: [
          { t: "p", text: "Lyhyt päivittäinen peli voi itsessään olla hyvä tapa. Se pitää vain valita oikeista syistä." },
          {
            t: "ul",
            items: [
              "**Viisi minuuttia todellista tarkkaavaisuutta.** Ei ilmoituksia, yksi tehtävä.",
              "**Näkyvä edistys.** Harjoittelemassasi kehittyminen tuo tyydytystä ja on todellista edistystä siinä taidossa.",
              "**Päivittäinen ilmapuntari.** Tuloksesi muuttuvat univajeen, stressin ja vuorokaudenajan mukaan, ja se kertoo jotain sinusta.",
              "**Ilo.** Pulma, josta pidät, on parempi kuin loputon syöte.",
            ],
          },
          {
            t: "p",
            text: "Brainura on harjoittelu- ja ajanvietesovellus: sanomme, että pelit harjoittavat niitä tehtäviä, joihin ne perustuvat, emmekä lupaa niiden tunnistavan, hoitavan tai ehkäisevän mitään.",
          },
        ],
      },
    ],
    faq: [
      { q: "Parantaako aivojumppa muistia?", a: "Se tuo luotettavasti lisää pisteitä itse peleissä ja hyvin samankaltaisissa tehtävissä. Aineisto siitä, että se parantaisi arjen muistia, puuttuu lähes kokonaan." },
      { q: "Voiko muistia harjoittaa?", a: "Voi, erityisesti tapaa, jolla opit ja palautat mieleen: hyvä uni, itsensä testaaminen uudelleen lukemisen sijaan, hajautettu kertaus sekä liikunta ja sosiaalinen kanssakäyminen ovat paremmin osoitettuja kuin pelit yksinään." },
      { q: "Millä voi parantaa muistia arjessa?", a: "Yhdistä muutama tapa: säännöllinen uni, palauta joka päivä oppimasi mieleen ilman apuvälineitä, kertaa muutaman päivän kuluttua ja kävele tai harrasta kestävyysliikuntaa. Vaikutus rakentuu viikkojen aikana." },
      { q: "Voiko lyhytkestoista muistia harjoittaa?", a: "Tietyn tehtävän, kuten muistipelin tai esineiden paikkojen muistamisen, harjoittelu parantaa juuri sitä tehtävää. Arjen hyötyyn tarvitset tietoisia tekniikoita: näkemäsi pukemista sanoiksi ja näkymän kuvittelemista." },
      { q: "Mikä vitamiini parantaa muistia?", a: "Jos sinulla on todettu puutos, sen hoitaminen voi auttaa, mutta se on lääkärin arvioitava asia. Terveillä ihmisillä ”muistivitamiinien” ja lisäravinteiden lupaukset ovat kaukana näytön edellä." },
      { q: "Sopiiko muistin harjoittaminen ikäihmisille?", a: "Samat tavat pätevät kaikenikäisillä: uni, liikunta, sosiaalinen kanssakäyminen, uudet taidot ja itsensä testaaminen. Jos olet huolissasi muistimuutoksista, keskustele lääkärin kanssa." },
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
      { href: "/kognitiiviset-testit/muistitesti", title: "Muistitesti netissä", body: "Lähi- ja työmuistisi jänne kahdessa minuutissa." },
      { href: "/artikkelit/tyomuisti", title: "Työmuisti", body: "Mitä työmuisti on ja mikä sitä oikeasti tukee." },
      { href: "/aivojumppa/muistipeli", title: "Muistipeli netissä", body: "Korttiparit, valmiina pelattaviksi heti." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Keskimääräinen lukunopeus ─────────────────────────
  {
    key: "average-reading-speed",
    slug: "keskimaarainen-lukunopeus",
    name: "Keskimääräinen lukunopeus",
    blurb: "Montako sanaa minuutissa aikuinen lukee ja mistä se riippuu.",
    title: "Keskimääräinen lukunopeus: montako sanaa minuutissa?",
    description:
      "Mikä on aikuisen keskimääräinen lukunopeus suomeksi? Mitä tutkimus sanoo, kauanko 100 sivua vie ja mitä ”1000 sanaa minuutissa” on arvoinen.",
    h1: "Keskimääräinen lukunopeus: kuinka nopeasti aikuinen lukee?",
    cluster: "keskimääräinen lukunopeus · montako sanaa minuutissa · aikuisen lukunopeus",
    lead:
      "Aikuisen keskimääräinen lukunopeus suomeksi ääneen on **161 sanaa minuutissa**: niin nopeasti 18–35-vuotiaat lukivat kansainvälisessä IReST-tutkimuksessa. Hiljaa useimmat lukevat nopeammin. Tässä näet, mistä luvut tulevat, kauanko arkitekstit vievät ja mitä ajatella ”1000 sanasta minuutissa”.",
    takeaways: [
      "Suomelle on oma, tarkasti mitattu normi: **161 sanaa/min** ääneen, aikuiset 18–35 v. (IReST, 2012).",
      "Englanniksi luku on 228 ääneen: ei siksi, että englantia puhuvat lukisivat nopeammin, vaan koska suomen sanat ovat keskimäärin **pidempiä** (taivutuspäätteet ja yhdyssanat).",
      "Hiljaa luet nopeammin. Englannille laaja katsaus antaa hiljaiselle lukemiselle **238** sanaa/min. Lukuja ei voi siirtää suoraan kielestä toiseen.",
      "Paljon normia nopeampi lukeminen on silmäilyä: maksat vauhdin ymmärryksellä.",
      "Oman lukusi selvität [lukunopeustestillä](/kognitiiviset-testit/lukunopeustesti) noin kahdessa minuutissa.",
    ],
    sections: [
      {
        id: "luvut",
        h2: "Aikuisen keskimääräinen lukunopeus: montako sanaa minuutissa?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "161", label: "sanaa/min, suomi ääneen" },
              { value: "228", label: "sanaa/min, englanti ääneen" },
              { value: "17", label: "kieltä mitattu samalla tavalla (IReST)" },
              { value: "238", label: "sanaa/min, englanti hiljaa (katsaus 2019)" },
            ],
          },
          {
            t: "p",
            text: "Luvut tulevat **IReST-tutkimuksesta** (Trauzettel-Klosinski ja Dietz, 2012): vaikeudeltaan samanlaisia tietotekstejä 17 kielellä, kunkin kielen äidinkieliset ääneen lukemina. Se on puhtain vertailu eri kielten lukunormien välillä, ja suomi on ollut mukana alusta asti.",
          },
          {
            t: "bars",
            title: "Ääneen lukeminen, aikuiset 18–35 v.",
            unit: "sanaa/min",
            items: [
              { label: "Suomi", value: 161, highlight: true },
              { label: "Puola", value: 166 },
              { label: "Saksa", value: 179 },
              { label: "Ruotsi", value: 199 },
              { label: "Englanti", value: 228 },
            ],
            note: "Lähde: IReST (2012), Table 2. Kielten väliset erot johtuvat suurelta osin sanojen pituudesta, eivät lukijoiden ”vauhdista”.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Miksi ”ääneen”?",
            text: "Ääneen lukemista on helpompi ja reilumpi mitata: kuulet, että jokainen sana todella luettiin. Hiljainen lukeminen on nopeampaa. Englannille on hiljaisen lukemisen normi **238 sanaa/min** (Brysbaertin katsaus 2019, 190 tutkimusta); suomelle yhtä laajaa katsausta ei ole.",
          },
        ],
      },
      {
        id: "100-sivua",
        h2: "Kauanko 100 sivua vie?",
        blocks: [
          {
            t: "p",
            text: "Sanat minuutissa on abstrakti luku. Arkiteksteillä se näyttää tältä. Tavallisen kirjan sivulla on suomeksi noin 200–250 sanaa, mutta tiheys riippuu paljon painoksesta.",
          },
          {
            t: "table",
            caption: "Lukuaika kahdella nopeudella",
            head: ["Teksti", "Sanoja", "160 sanaa/min", "200 sanaa/min"],
            rows: [
              ["Yksi sivu", "≈ 220", "≈ 1 min 20 s", "≈ 1 min 5 s"],
              ["Lehtiartikkeli", "≈ 600", "≈ 4 min", "≈ 3 min"],
              ["Pitkä reportaasi", "≈ 4 000", "≈ 25 min", "≈ 20 min"],
              ["**100 sivua romaania**", "≈ 22 000", "≈ 2 h 20 min", "≈ 1 h 50 min"],
              ["Lyhyt romaani", "≈ 45 000", "≈ 4 h 40 min", "≈ 3 h 45 min"],
              ["Paksu romaani", "≈ 100 000", "≈ 10 h 25 min", "≈ 8 h 20 min"],
            ],
            note: "Yksinkertainen lasku: sanat ÷ sanaa minuutissa. Todellisuudessa on taukoja, uudelleen lukemista ja vaikeita kohtia.",
          },
          {
            t: "p",
            text: "Keskimääräisellä tahdilla luet tavallista kirjaa noin **45–55 sivua tunnissa**, joten 100 sivua vie noin kaksi tuntia. Vaikea esseeteksti voi helposti puolittaa tahdin: se on normaalia eikä merkki hitaasta lukemisesta.",
          },
        ],
      },
      {
        id: "tarkoitus",
        h2: "Lukunopeus riippuu siitä, miksi luet",
        blocks: [
          { t: "p", text: "Yhtä ainoaa lukunopeutta ei ole. Sama ihminen lukee hyvin eri tavoin tehtävästä riippuen. Mikään tapa ei ole väärä: ne ovat eri työkaluja." },
          {
            t: "table",
            head: ["Lukemisen laji", "Nopeus", "Mitä se antaa"],
            rows: [
              ["**Opiskelu**: lukeminen muistamista varten", "Tavallista hitaampi", "Yksityiskohdat, yhteydet, pysyvä muisto"],
              ["**Tavallinen lukeminen** ymmärtäen", "Tavallinen nopeutesi", "Tekstin täysi ymmärrys"],
              ["**Silmäily**: otsikot, ensimmäiset lauseet, avainsanat", "Paljon nopeampi", "Pääpiirteet; yksityiskohdat katoavat"],
              ["**Haku**: yksi fakta tai nimi", "Nopein", "Vastaus eikä juuri muuta"],
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Päätä ensin: opiskelenko, luenko vai silmäilenkö? Tietoinen valinta on helpoin tapa käyttää vähemmän aikaa ohittamatta olennaista.",
          },
        ],
      },
      {
        id: "tekijat",
        h2: "Mikä nopeuttaa tai hidastaa lukemista",
        blocks: [
          {
            t: "ul",
            items: [
              "**Teksti.** Tuttu aihe, yleiset sanat ja lyhyet lauseet luetaan nopeasti; tekniset tekstit, pitkät lauseet ja uudet sanat hidastavat kaikkia.",
              "**Sanavarasto ja harjoitus.** Paljon lukeva tunnistaa useampia sanoja heti, ja sujuva lukeminen on juuri tätä välitöntä tunnistamista.",
              "**Tieto aiheesta.** Mitä enemmän tiedät, sitä vähemmän tekstissä on uutta ja sitä nopeammin se käy.",
              "**Tarkkaavaisuus.** Suuri osa ”hitaasta lukemisesta” on uudelleen lukemista ajatusten harhailtua.",
              "**Kieli.** Suomen sanat ovat englannin sanoja pidempiä: samalla taidolla ”sanaa/min” on suomeksi vähemmän.",
              "**Näyttö vai paperi.** Nopeudessa ero on yleensä pieni, mutta pitkien tietotekstien ymmärrys on usein hieman parempi paperilla, varsinkin kiireessä.",
            ],
          },
          {
            t: "figure",
            id: "what-changes-speed",
            alt: "Kuva lukunopeuteen vaikuttavista tekijöistä: tekstin vaikeus, sanavarasto, tarkkaavaisuus",
            caption: "Lukunopeuteesi vaikuttavat ennen kaikkea teksti ja sen tuttuus, eivät silmät.",
            brief: "Иллюстрация 16:9: человек читает, вокруг иконки факторов — сложность текста, словарный запас, отвлечения (телефон), знакомая тема. Стиль сайта, светлый фон. Подписи по-фински.",
          },
        ],
      },
      {
        id: "myytit",
        h2: "Lukunopeuden myytit",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Tavallinen aikuinen lukee vähintään 300 sanaa minuutissa.", fact: "Englanniksikin, jossa sanat ovat lyhyempiä, paras arvio hiljaiselle lukemiselle on noin 238 sanaa/min. Ääneen suomeksi se on 161." },
              { myth: "Harjoittelemalla kuka tahansa lukee 1000 sanaa minuutissa täydellä ymmärryksellä.", fact: "Lukemisen tutkimus löytää vaihtokaupan: kaukana tavallisen nopeuden yläpuolella ymmärrys heikkenee. Hyvin suuret nopeudet ovat silmäilyä." },
              { myth: "Sanojen lausuminen mielessä on huono tapa.", fact: "Sisäinen ääni näyttää päinvastoin auttavan ymmärtämistä, erityisesti vaikeissa teksteissä. Joka tukahduttaa sen, maksaa yleensä ymmärryksellä." },
            ],
          },
          { t: "p", text: "Nopean lukemisen tekniikat käymme läpi yksi kerrallaan artikkelissa [pikaluvusta](/artikkelit/pikaluku)." },
        ],
      },
      {
        id: "mittaa",
        h2: "Näin mittaat oman lukunopeutesi",
        blocks: [
          {
            t: "cta",
            href: "/kognitiiviset-testit/lukunopeustesti",
            title: "Nopea tapa: lukunopeustestimme",
            text: "Lyhyt suomenkielinen teksti, näkymätön kello ja kolme kysymystä: nopeus lasketaan vain yhdessä ymmärryksen kanssa.",
            button: "Testiin",
          },
          { t: "h3", text: "Tai käsin, millä tahansa kirjalla" },
          {
            t: "steps",
            items: [
              { title: "Ota tavallista proosaa", text: "Sivu romaanista tai esseestä, jota et tunne. Ei oppikirjaa eikä runoutta." },
              { title: "Laske sanat", text: "Laske kolmen kokonaisen rivin sanat, ota keskiarvo ja kerro sivun rivimäärällä." },
              { title: "Lue minuutti", text: "Laita ajastin ja lue tavalliseen tahtiisi, ikään kuin haluaisit muistaa sisällön." },
              { title: "Laske", text: "Luetut sanat ÷ minuutit = sanasi minuutissa." },
              { title: "Tarkista", text: "Tiivistä lukemasi kahteen lauseeseen. Nopeus ilman ymmärrystä ei ole lukunopeutta." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Montako sanaa minuutissa ihminen lukee?", a: "Aikuisten normit kuvaavat keskiarvoa, eivät vaatimusta. Ääneen 18–35-vuotiaat aikuiset lukevat suomenkielisiä tekstejä keskimäärin 161 sanaa minuutissa, hiljaa nopeammin. Hyvä nopeus on sellainen, jolla ymmärrät ja muistat lukemasi." },
      { q: "Montako sivua tunnissa luetaan?", a: "Keskimääräisellä tahdilla noin 45–55 sivua tavallista kirjaa, sivun tiheydestä ja tekstin vaikeudesta riippuen; 100 sivua vie siis noin kaksi tuntia." },
      { q: "Entä koululaisten lukunopeus?", a: "Koulun lukusujuvuuden mittaukset koskevat lapsia, ääneen lukemista ja luokkahuoneen arviointia. Ne nousevat luokka-asteittain eivätkä liity aikuisten normeihin." },
      { q: "Voiko lukunopeutta kasvattaa?", a: "Enemmän lukemista, laajempi sanavarasto ja tutuista aiheista lukeminen tekevät lukemisesta nopeampaa ja helpompaa. Tekniikat, jotka lupaavat kolminkertaistaa nopeuden, muuttavat lukemisen yleensä silmäilyksi." },
    ],
    sources: [IREST_2012, BRYSBAERT_2019, RAYNER_2016, DELGADO_2018],
    related: [
      { href: "/kognitiiviset-testit/lukunopeustesti", title: "Lukunopeustesti", body: "Sanasi minuutissa ja ymmärryksen tarkistus." },
      { href: "/artikkelit/pikaluku", title: "Pikaluku", body: "Mitä silmänliikkeet kertovat nopeasta lukemisesta." },
      { href: "/aivojumppa/peilikirjoitus", title: "Peilikirjoitus", body: "Lue peilikuvana oleva teksti ja vastaa kysymykseen." },
    ],
    published: "2026-12-03",
  },
];
