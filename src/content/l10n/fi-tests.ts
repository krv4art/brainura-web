// Suomenkieliset testisivut (fi.brainura.app, 03.12.2026, omistajan päätös: samat sivut kuin en/…/nb).
// Lukunopeustesti mukana: suomelle on IReST-normi 161 sanaa/min ääneen (Trauzettel-Klosinski & Dietz 2012).
// Ytimet — docs/growth/seo/pages/tests/<key>.fi.md, tila — STATUS_fi.md (sovelluksen repo).
// Hakumäärät: Google Keyword Planner, Suomi, 01.12.2026 (semantics_fi.md).
// Faktat ja lähteet kuten EN. Puhuttelu «sinä» (kuten sovelluksessa), lainausmerkit ”…”, 50 % välilyönnillä, tuhannet välilyönnillä.

import type { TestPageContent } from "./index";

const U = "2026-12-03";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The new International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};

export const FI_TESTS: TestPageContent[] = [
  // ───────────────────────── Muistitesti ─────────────────────────
  {
    key: "memory-test",
    slug: "muistitesti",
    name: "Muistitesti",
    blurb: "Toista numerot oikein päin, takaperin tai ruutujen järjestys. Selvitä muistijänteesi.",
    title: "Muistitesti netissä ilmaiseksi: testaa lähimuistisi",
    description:
      "Ilmainen muistitesti netissä: muista numerot oikein päin, takaperin tai ruudut ruudukossa ja selvitä, kuinka suuri lähimuistisi on. Tulos heti.",
    h1: "Muistitesti netissä",
    lead:
      "Montako numeroa pystyt pitämään mielessäsi? Tämä muistitesti näyttää jonon, sinä toistat sen, ja seuraava jono on pidempi. Valitse numerot oikein päin, numerot takaperin (työmuistin testi) tai ruutujen järjestys ruudukossa.",
    sections: [
      {
        id: "mita-mittaa",
        h2: "Mitä muistitesti mittaa",
        blocks: [
          {
            t: "p",
            text: "Tällainen muistitesti mittaa **muistijännettäsi**: pisintä jonoa, jonka pystyt toistamaan virheettä heti näkemisen jälkeen. Jännetehtävät kuuluvat psykologian vanhimpiin: numerosarjojen toistaminen on osa monia standardoituja kognitiivisia testejä, ja ruudukkoversio noudattaa Corsin palikkatestin ajatusta.",
          },
          {
            t: "table",
            head: ["Testin tyyppi", "Mitä se testaa", "Tyypillinen jänne aikuisilla"],
            rows: [
              ["**Numerot**", "Lähimuistia: numeroiden säilyttämistä ja toistamista", "noin 6–8 numeroa"],
              ["**Numerot takaperin**", "Työmuistia: säilyttämistä ja järjestyksen kääntämistä", "noin 4–6 numeroa"],
              ["**Ruudut järjestyksessä**", "Paikkojen ja niiden järjestyksen visuaalista muistia", "noin 5–7 ruutua"],
            ],
          },
        ],
      },
      {
        id: "nain-etenee",
        h2: "Näin testi etenee",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Valitse testin tyyppi", text: "Numerot, numerot takaperin tai ruudukko, ja paina sitten ”Aloita”." },
              { title: "Katso", text: "Numerot näytetään yksi kerrallaan; ruudukossa ruudut syttyvät peräkkäin." },
              { title: "Toista", text: "Kirjoita numerot (käänteisessä versiossa takaperin) tai napauta ruutuja samassa järjestyksessä." },
              { title: "Pidemmäksi", text: "Jokainen oikea vastaus lisää yhden kohteen. Virhe? Saat uuden yrityksen samalla pituudella." },
              { title: "Muistijänteesi", text: "Kaksi virhettä peräkkäin päättää testin. Tulos on pisin jono, jonka toistit virheettä." },
            ],
          },
        ],
      },
      {
        id: "tulos",
        h2: "Mitä tuloksesi tarkoittaa",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Millerin klassinen arvio numeroille" },
              { value: "3–5", label: "kohdetta kerrallaan uudemman tutkimuksen mukaan" },
              { value: "5–6", label: "palikkaa Corsin testissä terveillä aikuisilla" },
            ],
          },
          {
            t: "p",
            text: "Vuosikymmeniä George Millerin ”seitsemän plus miinus kaksi” oli mittapuu, ja useimmat aikuiset toistavatkin 6–8 numeroa oikein päin. Uudempi tutkimus osoitti, että todellinen raja on lähempänä **3–5 kohdetta**: seitsemään päästään, koska toistamme numeroita mielessämme ja kokoamme niitä ryhmiksi. Puhelinnumeron ”040 123 4567” muistammekin juuri ryhminä.",
          },
          {
            t: "p",
            text: "Takaperin jänne on yleensä yhdestä kolmeen kohdetta lyhyempi: järjestyksen kääntäminen vie kapasiteettia. Ruudukon visuaalinen jänne on hieman pienempi kuin numeroiden.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Netissä tulokset vaihtelevat enemmän kuin laboratoriossa: häiriöt, näytön koko ja tapa kirjoittaa vaikuttavat. Tee testi mieluummin useamman kerran: hyödyllisintä on nähdä omat suuntauksesi, esimerkiksi sujuuko aamulla paremmin tai hyvin nukutun yön jälkeen.",
          },
        ],
      },
      {
        id: "lahimuisti",
        h2: "Lähimuisti testi: näin muistat pitkiä jonoja",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Kokoa ryhmiksi", text: "Yhdistä numerot pareiksi tai kolmikoiksi niiden näkyessä. Kuudesta numerosta tulee kolme kaksinumeroista lukua, kuten puhelinnumerossa." },
              { title: "Toista mielessäsi", text: "Rytminen toistaminen pitää jonon tuoreena siihen asti, kun vastaat." },
              { title: "Etsi ruudukosta kuvio", text: "Seuraa ruutujen piirtämää reittiä yksittäisten ruutujen sijaan: viiva, siksak, kulma." },
              { title: "Takaperin: käännä heti", text: "Laita jokainen uusi numero jo muistamiesi eteen: lopussa käänteinen järjestys on valmiina." },
            ],
          },
          {
            t: "p",
            text: "Lähimuistin ja [työmuistin](/artikkelit/tyomuisti) erosta kerromme omassa artikkelissa.",
          },
        ],
      },
      {
        id: "harjoittaa",
        h2: "Voiko muistijännettä harjoittaa?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "numeroa: opiskelijan jänne yli 200 tunnin harjoittelun jälkeen" },
              { value: "≈ 6", label: "kirjainta: kirjainten jänne pysyi ennallaan" },
            ],
          },
          {
            t: "p",
            text: "Kuuluisassa tutkimuksessa opiskelija muutti numeroryhmiä hyvin tuntemikseen juoksuajoiksi. Numeroiden jänne nousi rajusti, kun taas kirjainten jänne pysyi samana. Sama kuva näkyy aivojumpan tutkimuksessa: edistys on todellista, **mutta koskee erityisesti harjoiteltua tehtävää**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Valokuvamuistille on oma testinsä.",
                fact: "Vakuuttavaa näyttöä aikuisten todellisesta valokuvamuistista ei juuri ole. Poikkeuksellisen muistin omaavat ihmiset käyttävät lähes aina opeteltuja tekniikoita.",
              },
            ],
          },
          {
            t: "p",
            text: "Tarkkaavaisuutta voit kokeilla [Schulten taulukolla](/kognitiiviset-testit/schulten-taulukko); sen, miten hyvin kestät häiriöitä, näyttää [Stroop-testi](/kognitiiviset-testit/stroop-testi). Mikä muistia oikeasti auttaa, kerrotaan artikkelissa [muistin parantamisesta](/artikkelit/muistin-parantaminen).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mikä on hyvä tulos muistitestissä?",
        a: "Useimmat aikuiset toistavat 6–8 numeroa oikein päin ja 4–6 takaperin. Ruudukossa yleensä 5–7 ruutua. Tulokseen vaikuttavat uni, stressi ja tarkkaavaisuus: tee testi muutaman kerran ja katso tavallista tasoasi, älä yksittäistä yritystä.",
      },
      {
        q: "Mikä ero on lähimuistilla ja työmuistilla?",
        a: "Lähimuisti säilyttää tietoa muutaman sekunnin, kuten juuri kuulemasi puhelinnumeron. Työmuistin avulla voit myös käsitellä sitä: kääntää, yhdistää, laskea. Numerot oikein päin ovat lähimuistia, takaperin työmuistia.",
      },
      {
        q: "Onko tämä muistisairauden testi?",
        a: "Ei. Tämä on lyhyt harjoitus uteliaisuuden ja harjoittelun vuoksi, ei lääketieteellinen testi, eikä yhden päivän heikompi tulos kerro juuri mitään. Jos olet huolissasi omista tai läheisesi muistimuutoksista, keskustele lääkärin kanssa: muistin arviointiin on olemassa validoidut menetelmät.",
      },
      {
        q: "Onko valokuvamuistille testiä?",
        a: "Käytännössä ei: näyttö aikuisten todellisesta valokuvamuistista puuttuu lähes kokonaan. Hyvin elävää kuvamuistia (eideettistä muistia) on kuvattu pienellä osalla lapsista, mutta aikuisilla sitä tuskin esiintyy. Poikkeuksellisen muistin omaavat nojaavat opeteltuihin tekniikoihin, eivät ”kameraan päässä”.",
      },
      {
        q: "Voiko muistijännettä kasvattaa?",
        a: "Harjoittelulla ja strategialla kyllä, mutta erityisesti harjoitellun aineiston osalta. Kuuluisassa tutkimuksessa opiskelija kasvatti yli 200 tunnissa numeroiden jännettään noin seitsemästä 80:een kokoamalla ne tutuiksi juoksuajoiksi, mutta kirjainten muisti jäi tavalliseen kuuteen.",
      },
      {
        q: "Miksi numerot ovat helpompia kuin ruudukko?",
        a: "Numeroita on helppo toistaa mielessä. Ruudukon pisteitä on vaikea pukea sanoiksi, ja ne kuormittavat enemmän visuaalis-spatiaalista muistia. Moni on selvästi parempi toisessa kuin toisessa.",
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
      title: "Harjoita muistia muutama minuutti päivässä",
      body: "Brainurassa on muistipelejä, kuten ”Muistipeli” ja ”Muistiruudukko”, jotka kasvavat kanssasi, sekä 24 muuta lyhyttä peliä keskittymiselle, nopeudelle ja logiikalle. Ei mainoksia.",
    },
    updated: U,
  },

  // ───────────────────────── Reaktiotesti ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reaktiotesti",
    name: "Reaktiotesti",
    blurb: "Napauta, kun ruutu muuttuu vihreäksi. Viisi yritystä, keskiarvosi millisekunteina.",
    title: "Reaktiotesti netissä: mittaa reaktioaikasi millisekunteina",
    description:
      "Ilmainen reaktiotesti netissä: klikkaa, kun ruutu muuttuu vihreäksi, ja mittaa reaktioaikasi millisekunteina. Mikä on normaali aika ja mikä siihen vaikuttaa.",
    h1: "Reaktiotesti netissä",
    lead:
      "Odota, kunnes ruutu muuttuu vihreäksi, ja klikkaa niin nopeasti kuin pystyt (tai napauta näyttöä tai paina välilyöntiä). Viiden yrityksen jälkeen tämä reaktiotesti näyttää keskimääräisen reaktioaikasi millisekunteina. Ilmainen ja ilman rekisteröitymistä.",
    sections: [
      {
        id: "nain-toimii",
        h2: "Reaktiotesti: näin se toimii",
        blocks: [
          { t: "p", text: "Tämä on **yksinkertaisen reaktion** testi: yksi signaali, yksi vastaus." },
          {
            t: "steps",
            items: [
              { title: "Aloita", text: "Klikkaa ruutua: se muuttuu punaiseksi." },
              { title: "Odota", text: "1,5–4,5 sekuntia: hetkeä ei voi arvata." },
              { title: "Klikkaa vihreää", text: "Aika alkaa, kun ruutu muuttuu vihreäksi, ja pysähtyy klikkaukseesi, napautukseesi tai näppäimen painallukseen." },
              { title: "Viisi kertaa", text: "Näet jokaisen ajan, nopeimman ja hitaimman yrityksen sekä keskiarvon." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Katso **keskiarvoa**, älä yksittäisiä klikkauksia: yksi onnekas klikkaus ei kerro mitään, viisi peräkkäistä yritystä tasoittaa sattuman. Paras keskiarvosi tallentuu tähän selaimeen.",
          },
        ],
      },
      {
        id: "normaali",
        h2: "Ihmisen reaktioaika: mikä on normaalia?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "valoon, laboratoriossa" },
              { value: "≈ 160 ms", label: "ääneen, laboratoriossa" },
              { value: "250–350 ms", label: "tyypillisesti selaintesteissä" },
            ],
          },
          {
            t: "p",
            text: "Ihmisen reaktioaikaa on mitattu yli 150 vuotta. Laboratoriotutkimusten katsaukset antavat opiskelijoille noin 190 ms valoon ja 160 ms ääneen, mitattuna laitteilla, jotka eivät juuri lisää viivettä.",
          },
          {
            t: "p",
            text: "Netissä tehty reaktioaika testi näyttää aina enemmän. 60 Hz:n näyttö piirtää uuden kuvan vain 16,7 ms:n välein, selain tarvitsee hetken vihreän näyttämiseen, ja hiiri, näppäimistö ja varsinkin kosketusnäyttö lisäävät oman viiveensä. Saman ihmisen tulos voi kahdella laitteella erota 30–60 ms.",
          },
          {
            t: "table",
            head: ["Keskiarvo tässä testissä", "Mitä se yleensä tarkoittaa"],
            rows: [
              ["Alle 200 ms", "Erittäin nopea tai erittäin nopea laitteisto (johdollinen hiiri, korkean virkistystaajuuden näyttö)"],
              ["200–250 ms", "Nopea reaktio"],
              ["250–350 ms", "Selaintestien tavallinen vaihteluväli"],
              ["Yli 350 ms", "Tavallista hitaampi: usein puhelin, väsymys tai häiriöt"],
            ],
            note: "Suuntaa antava, ei normi. Testi ei korvaa lääkärin tutkimusta: tulos ei kerro mitään terveydestäsi.",
          },
        ],
      },
      {
        id: "valo-aani",
        h2: "Valo vai ääni: mihin reagoimme nopeimmin?",
        blocks: [
          {
            t: "p",
            text: "Ääneen reagoimme nopeammin kuin valoon: laboratoriossa noin 160 ms vastaan 190 ms. Ääneen perustuva testi antaa siksi aina paremmat luvut kuin visuaalinen, eikä eri testien tuloksia voi verrata suoraan.",
          },
          {
            t: "p",
            text: "Tässä signaali on visuaalinen: ruutu vaihtaa väriä. Siksi myös näyttö, katseluetäisyys ja huoneen valaistus vaikuttavat.",
          },
        ],
      },
      {
        id: "tekijat",
        h2: "Mikä vaikuttaa reaktioaikaan?",
        blocks: [
          {
            t: "table",
            head: ["Tekijä", "Vaikutus"],
            rows: [
              ["**Uni**", "Univaje hidastaa reaktiota luotettavasti, tekee siitä epätasaisemman ja aiheuttaa katkoksia tarkkaavaisuuteen."],
              ["**Ikä**", "Tuhansien brittiaikuisten aineisto osoitti, että yksinkertainen reaktio hidastuu iän myötä vähitellen ja ihmisten väliset erot kasvavat."],
              ["**Tarkkaavaisuus**", "Harhailevat ajatukset, surisava puhelin tai pitkä sarja maksavat millisekunteja."],
              ["**Lämmittely**", "Sarjan ensimmäiset yritykset ovat yleensä hitaimpia."],
              ["**Laite**", "Näytön virkistystaajuus, syöttöviive ja selaimen kuormitus."],
            ],
          },
        ],
      },
      {
        id: "yksinkertainen-valinta",
        h2: "Yksinkertainen reaktio ja valintareaktio",
        blocks: [
          {
            t: "table",
            head: ["Tehtävä", "Mitä aivojen on tehtävä", "Esimerkki"],
            rows: [
              ["**Yksinkertainen**", "Havaita signaali ja antaa yksi vastaus", "Tämä testi"],
              ["**Valinta**", "Valita yksi monesta vastauksesta: päätösaika kasvaa vaihtoehtojen määrän mukana (Hickin laki, 1952)", "Oma näppäin jokaiselle värille"],
              ["**Interferenssi**", "Lisäksi jarruttaa automaattista, väärää reaktiota", "[Stroop-testi](/kognitiiviset-testit/stroop-testi)"],
            ],
          },
        ],
      },
      {
        id: "reilu-tulos",
        h2: "Näin saat reilun tuloksen",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Valmistaudu", text: "Sormi hiiren painikkeella, kosketuslevyllä tai välilyöntinäppäimellä." },
              { title: "Kevennä konetta", text: "Sulje raskaat välilehdet ja kytke kannettavan virransäästö pois." },
              { title: "Lämmittele", text: "Tee yksi harjoitussarja ja laske vasta kaksi tai kolme seuraavaa." },
              { title: "Vertaa reilusti", text: "Vain omiin aiempiin tuloksiisi, samalla laitteella." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Entä reaktioaika liikenteessä?",
            text: "Pysähtymismatkaa laskettaessa reaktioajaksi oletetaan usein noin sekunti. Se ei ole ristiriidassa tämän testin 250 ms:n kanssa: ratissa sinun on ensin huomattava odottamaton vaara, tunnistettava se, päätettävä jarruttaa ja siirrettävä jalka polkimelle. Tässä odotat yhtä tuttua signaalia sormi valmiina.",
          },
        ],
      },
      {
        id: "harjoittaa",
        h2: "Voiko reaktiokykyä harjoittaa?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Joka harjoittaa refleksejään pelissä, nopeutuu kaikessa.",
                fact: "Nopeudut siinä tehtävässä, jota harjoittelet. Näyttöä siitä, että hyöty siirtyy aivan muihin arjen taitoihin, on paljon vähemmän.",
              },
            ],
          },
          {
            t: "p",
            text: "Nopean reaktion luotettava perusta on uni, säännöllinen liikunta ja vähemmän häiriöitä. Jos pidät tällaisista haasteista, Brainurassa on peli ”Refleksi” ja 25 muuta lyhyttä peliä muistille, keskittymiselle, nopeudelle ja logiikalle; vaikeustaso mukautuu sinuun.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mikä on hyvä reaktioaika?",
        a: "Tällaisessa selaintestissä alle 250 ms:n keskiarvoa pidetään nopeana, ja moni sijoittuu 250 ja 350 ms:n välille. Laitteesi lisää oman viiveensä, joten luku on hyödyllisin omien tulosten vertailuun samalla näytöllä ja samalla hiirellä.",
      },
      {
        q: "Mikä on ihmisen keskimääräinen reaktioaika?",
        a: "Erikoislaitteilla tehdyissä laboratoriotutkimuksissa nuorten aikuisten yksinkertainen visuaalinen reaktio on noin 190–250 ms, ja ääneen se on yleensä hieman nopeampi kuin valoon. Selaintesteissä arvo on suurempi näytön ja syötteen viiveen takia.",
      },
      {
        q: "Kuinka nopeita F1-kuljettajat ovat reaktiotestissä?",
        a: "Kuljettajien lähtövaloaikojen kerrotaan usein olevan noin 200 ms tai alle, mutta ne on mitattu erikoislaitteilla ja harjoitelluilta ihmisiltä. Selaintestin tuloksen, jossa on puhelimen tai hiiren viive, vertaaminen niihin ei ole reilua.",
      },
      {
        q: "Miksi olen hitaampi puhelimella?",
        a: "Älypuhelimen kosketusnäyttö ja näyttö lisäävät viivettä värin vaihtumisen ja napautuksesi rekisteröinnin väliin. Pienimmät arvot saat tietokoneella, johdollisella hiirellä ja korkean virkistystaajuuden näytöllä.",
      },
      {
        q: "Hidastuuko reaktioaika iän myötä?",
        a: "Keskimäärin kyllä. Laajat tutkimukset osoittavat, että yksinkertainen reaktio hidastuu vähitellen aikuisiän aikana, selvemmin vanhalla iällä, ja että ihmisten väliset erot ovat suuria.",
      },
      {
        q: "Mitä tapahtuu, jos klikkaan liian aikaisin?",
        a: "Yritystä ei lasketa, ja kierros tehdään uudelleen. Odotusaika ennen vihreää on satunnainen (1,5–4,5 sekuntia), joten arvaaminen ei kannata.",
      },
      {
        q: "Miksi alle 0,1 sekunnin reaktio on yleisurheilussa varaslähtö?",
        a: "Yleisurheilun sääntöjen mukaan lähtölaukaukseen alle 0,100 sekunnissa reagoiminen on varaslähtö: oletetaan, ettei todellinen reaktio ääneen voi olla niin nopea, joten juoksija on lähtenyt ennen laukausta.",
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
      title: "Harjoita refleksejä joka päivä",
      body: "Brainurassa on peli ”Refleksi” ja 25 muuta lyhyttä peliä muistille, keskittymiselle ja logiikalle. Viisi minuuttia päivässä, ei mainoksia.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop-testi ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-testi",
    name: "Stroop-testi",
    blurb: "Valitse musteen väri, älä sanaa. Mittaa oma Stroop-ilmiösi.",
    title: "Stroop-testi netissä: mittaa oma Stroop-ilmiösi",
    description:
      "Tee Stroop-testi netissä suomeksi: valitse musteen väri, älä sanaa. Stroop-ilmiösi millisekunteina ja miksi lukeminen tulee väliin.",
    h1: "Stroop-testi netissä",
    lead:
      "Värin nimi on kirjoitettu värillisellä musteella. Klikkaa **musteen väriä**, älä sitä, mitä luet. Kuulostaa helpolta, kunnes sana ja väri ovat ristiriidassa. Testi on suomeksi: sanat ovat punainen, vihreä, sininen ja keltainen.",
    sections: [
      {
        id: "nain-toimii",
        h2: "Stroop-testi: näin se toimii sanoilla ja väreillä",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "sanaa, yksi kerrallaan" },
              { value: "4", label: "väriä: punainen, vihreä, sininen, keltainen" },
              { value: "½", label: "sanoista sopii väriinsä" },
            ],
          },
          {
            t: "p",
            text: "Puolessa sanoista merkitys ja väri täsmäävät (**sama**), toisessa puolessa eivät (**eri**). Klikkaa musteen värin painiketta tai paina näppäimistöltä P, V, S tai K: suomen värinimien alkukirjaimet eroavat toisistaan.",
          },
          {
            t: "table",
            caption: "Tuloksesi",
            head: ["Arvo", "Merkitys"],
            rows: [
              ["Sama", "Täsmäävien sanojen keskimääräinen aika"],
              ["Eri", "Ristiriitaisten sanojen keskimääräinen aika"],
              ["**Stroop-ilmiö**", "Erotus: interferenssin hinta"],
              ["Tarkkuus", "Oikeiden vastausten osuus; aikoihin lasketaan vain oikeat vastaukset"],
            ],
          },
        ],
      },
      {
        id: "esimerkki",
        h2: "Näin luet tuloksen: esimerkki",
        blocks: [
          {
            t: "table",
            caption: "Esimerkki (keksityt luvut)",
            head: ["Arvo", "Luku", "Merkitys"],
            rows: [
              ["Sama", "640 ms", "Nopea: sana ja väri sanovat saman"],
              ["Eri", "780 ms", "Hitaampi: sana tulee väliin"],
              ["**Stroop-ilmiö**", "140 ms", "780 − 640: interferenssin hinta"],
              ["Tarkkuus", "96 %", "Lähes virheetön: ajat ovat vertailukelpoisia"],
            ],
            note: "Keksitty esimerkki selitystä varten. Omat arvosi riippuvat laitteesta, vuorokaudenajasta ja väsymyksestä: vertaa vain omia yrityksiäsi.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Testi ei mittaa älykkyyttä eikä tee diagnoosia. Se näyttää vain, kuinka paljon automaattinen lukeminen häiritsee sinua juuri tässä tehtävässä.",
          },
        ],
      },
      {
        id: "stroop-ilmio",
        h2: "Miksi se on niin vaikeaa: Stroop-ilmiö",
        blocks: [
          {
            t: "p",
            text: "Hyvä lukija lukee automaattisesti: tuttua sanaa ei voi katsoa lukematta sitä. Värin nimeäminen taas on tietoinen askel. Kun nämä kaksi reittiä johtavat eri vastauksiin, luettu sana törmää sanottavaan väriin, ja ristiriidan ratkaiseminen vie aikaa. Juuri siltä tuntuu, kun sana ”PUNAINEN” on kirjoitettu sinisellä musteella.",
          },
          {
            t: "table",
            head: ["Selitys", "Ajatus"],
            rows: [
              ["**Käsittelynopeus**", "Sanat käsitellään nopeammin kuin värit, ja ne ehtivät ensin"],
              ["**Automaattisuus**", "Lukeminen vaatii vähemmän tarkkaavaisuutta kuin värin nimeäminen ja tapahtuu itsestään"],
              ["**Nykymallit**", "Yhdistävät molemmat: vahvempi, harjoitellumpi reitti häiritsee, kunnes tarkkaavaisuus jarruttaa sitä"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Alkuperäinen koe vuodelta 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "sanaa kortilla Stroopin kokeessa" },
              { value: "≈ 74 %", label: "enemmän aikaa ristiriidassa kuin värillisillä neliöillä" },
              { value: "≈ 400", label: "tutkimusta ilmiöstä vuoden 1991 katsauksessa" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop vertasi, kuinka nopeasti koehenkilöt nimesivät ristiriitaisten sanojen musteen värin ja tavallisten neliöiden värin. Sanojen ääneen lukemiseen musteen väri sen sijaan ei juuri vaikuttanut. Tämä **epäsymmetria** on ilmiön ydin: automaattinen prosessi häiritsee kontrolloitua, ei toisin päin.",
          },
        ],
      },
      {
        id: "kaytto",
        h2: "Mihin Stroop-testiä käytetään?",
        blocks: [
          {
            t: "p",
            text: "Stroop-tehtävä eristää kyvyn jarruttaa vahvaa tottumusta, ja siitä on tullut **inhibition** vakiomittari. Inhibitio on työmuistin ja kognitiivisen joustavuuden ohella yksi tärkeimmistä toiminnanohjauksen osista. Muunnelmia käytetään tutkimuksessa, joka koskee:",
          },
          { t: "ul", items: ["tarkkaavaisuutta", "ikääntymistä", "väsymystä", "kaksikielisyyttä"] },
          {
            t: "callout",
            kind: "warning",
            text: "Ammattilaiset käyttävät testin standardoituja versioita osana laajempaa arviointia. Netissä tehtävä testi ei arvioi mitään, mutta se on konkreettinen tapa tuntea, miten tarkkaavaisuutesi toimii.",
          },
        ],
      },
      {
        id: "muunnelmat",
        h2: "Stroop-tehtävän muunnelmat",
        blocks: [
          {
            t: "table",
            head: ["Muunnelma", "Tehtävä"],
            rows: [
              ["**Emotionaalinen**", "Nimeä tunnepitoisten sanojen väri; viiveet paljastavat, mikä vie tarkkaavaisuutta"],
              ["**Numeerinen**", "Valitse fyysisesti suurin numero, kun suurempi luku on painettu pienemmällä"],
              ["**Spatiaalinen**", "Reagoi nuolen suuntaan tai sanaan ”VASEN” väärällä puolella"],
              ["**Käänteinen**", "Lue sana ja jätä väri huomiotta: paljon helpompaa, sama epäsymmetria kuin alkuperäisessä"],
            ],
          },
        ],
      },
      {
        id: "parempi",
        h2: "Näin parannat tulostasi",
        blocks: [
          {
            t: "p",
            text: "Harjoittelun myötä ero samojen ja eri sanojen välillä yleensä kutistuu. Kaksi niksiä auttaa monia:",
          },
          {
            t: "ul",
            items: [
              "**Pehmennä katsetta**, niin näet väritäplän etkä sanaa.",
              "**Sano väri mielessäsi** ennen kuin sana ehtii ”tunkeutua sisään”.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Nopeus ja tarkkuus käyvät kauppaa keskenään, joten katso molempia. Pieni ilmiö ja paljon virheitä ei ole paras tulos.",
          },
          {
            t: "p",
            text: "Kokeile myös [Schulten taulukkoa](/kognitiiviset-testit/schulten-taulukko) visuaaliseen hakuun tai [reaktiotestiä](/kognitiiviset-testit/reaktiotesti) puhtaaseen nopeuteen. Brainura-sovelluksessa ”Stroopin testi” on yksi 26 lyhyestä pelistä, ja tasot mukautuvat sinuun.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mikä on Stroop-ilmiö?",
        a: "Viive, joka syntyy, kun sanan merkitys on ristiriidassa sen kirjoitusvärin kanssa. Sinisellä musteella kirjoitetun sanan ”PUNAINEN” värin nimeäminen vie enemmän aikaa ja tuottaa enemmän virheitä kuin väriinsä sopivan sanan.",
      },
      {
        q: "Mikä on Stroop-testi?",
        a: "Tehtävä, jossa nimetään tai klikataan värisanojen musteen väri mahdollisimman nopeasti ja jätetään sanojen merkitys huomiotta. Se mittaa erityisesti kykyä pidättää automaattinen reaktio (lukeminen) halutun (värin nimeämisen) hyväksi: inhibitiota, yhtä toiminnanohjauksen osaa.",
      },
      {
        q: "Mikä on hyvä tulos?",
        a: "Lähes kaikki hidastuvat ristiriitaisten sanojen kohdalla, joten positiivinen ero on normaali. Pieni ero ja hyvä tarkkuus tarkoittavat, että hallitset interferenssin hyvin. Tulokset vaihtelevat jonkin verran yrityksestä toiseen: vertaa muutamaa samalla laitteella.",
      },
      {
        q: "Kuka keksi Stroop-ilmiön?",
        a: "Yhdysvaltalainen psykologi John Ridley Stroop julkaisi klassiset kokeensa vuonna 1935 väitöskirjassaan. Että värien nimeäminen on hitaampaa kuin sanojen lukeminen, tiedettiin jo aiemmin, mutta Stroop osoitti, kuinka paljon ristiriitaiset sanat hidastavat värien nimeämistä.",
      },
      {
        q: "Onko Stroop-testiä suomeksi?",
        a: "On, tämä: sanat, painikkeet ja selitykset ovat suomeksi, ja värit ovat punainen, vihreä, sininen ja keltainen. Koska alkukirjaimet eroavat, näppäiminä toimivat P, V, S ja K.",
      },
      {
        q: "Voinko tehdä testin, jos olen värisokea?",
        a: "Voit kokeilla, mutta jos joidenkin neljän värin erottaminen on sinulle vaikeaa, tulos mittaa värinäköäsi eikä Stroop-ilmiötä. Varmuuden vuoksi värien nimet lukevat painikkeissa.",
      },
      {
        q: "Onko tämä lääketieteellinen tai diagnostinen testi?",
        a: "Ei. Ammattilaiset käyttävät Stroop-tehtävän standardoituja versioita osana laajempaa arviointia. Tämä nettiversio on uteliaisuutta ja harjoittelua varten, eikä tulos kerro mitään terveydestäsi.",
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
      title: "Pelaa Stroopin testiä joka päivä",
      body: "Brainuran ”Stroopin testi” vaikeutuu sinun tahdissasi, ja 25 muuta lyhyttä peliä muistille, keskittymiselle ja logiikalle odottaa. Ei mainoksia.",
    },
    updated: U,
  },

  // ───────────────────────── Lukunopeustesti ─────────────────────────
  {
    key: "reading-speed-test",
    slug: "lukunopeustesti",
    name: "Lukunopeustesti",
    blurb: "Lue lyhyt teksti, vastaa kolmeen kysymykseen ja selvitä lukunopeutesi.",
    title: "Lukunopeustesti: montako sanaa minuutissa luet?",
    description:
      "Ilmainen lukunopeustesti aikuisille: lue lyhyt teksti, vastaa kolmeen kysymykseen ja näe, montako sanaa minuutissa luet ja kuinka paljon ymmärrät.",
    h1: "Lukunopeustesti aikuisille",
    lead:
      "Tämä lukunopeustesti vie noin kaksi minuuttia: valitse teksti, lue tavalliseen tahtiisi ja vastaa kolmeen lyhyeen kysymykseen. Näet, montako sanaa minuutissa luet ja kuinka hyvin ymmärsit tekstin.",
    sections: [
      {
        id: "nain-toimii",
        h2: "Näin lukunopeustesti toimii",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Valitse teksti", text: "Kolme lyhyttä tietotekstiä, kirjoitettu suomeksi." },
              { title: "Aloita lukeminen", text: "Teksti tulee näkyviin, ja näkymätön kello käynnistyy." },
              { title: "Lue tavalliseen tapaan", text: "Omaan tahtiisi, ikään kuin kertoisit sisällön pian jollekulle." },
              { title: "Valmis", text: "Teksti katoaa, ja näkyviin tulee kolme kysymystä." },
              { title: "Vastaa", text: "Katsomatta tekstiä. Saat lukunopeutesi sanoina minuutissa ja tuloksen ymmärryksestä." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Kysymykset eivät ole kompakysymyksiä: ne tarkistavat ydinasian. Jos vastaat väärin kahteen tai useampaan tai luet nopeammin kuin 650 sanaa minuutissa, tulos kertoo sen, eikä ennätys päivity.",
          },
        ],
      },
      {
        id: "vertailu",
        h2: "Aikuisen lukunopeus: vertailu",
        blocks: [
          {
            t: "bars",
            title: "Ääneen lukeminen, aikuiset 18–35 v. (IReST-tutkimus)",
            unit: "sanaa/min",
            items: [
              { label: "Suomi", value: 161, highlight: true },
              { label: "Saksa", value: 179 },
              { label: "Ruotsi", value: 199 },
              { label: "Espanja", value: 218 },
              { label: "Englanti", value: 228 },
            ],
            note: "Lähde: Trauzettel-Klosinski & Dietz (2012), standardoidut IReST-tekstit, 25 äidinkielistä lukijaa kieltä kohden.",
          },
          {
            t: "p",
            text: "Suomelle on oma, hyvin dokumentoitu normi: IReST-tutkimuksessa 18–35-vuotiaat aikuiset lukivat suomenkielisiä tekstejä ääneen keskimäärin **161 sanaa minuutissa**. Lukema on taulukon pienimpiä, mutta se ei tarkoita hidasta ajattelua: suomen sanat ovat pitkiä, koska taivutuspäätteet ja yhdyssanat pakkaavat yhteen sanaan sen, mihin englanti tarvitsee useita. Kirjaimina tai tavuina laskettuna ero kutistuu. Hiljaa luettaessa useimmat ovat nopeampia.",
          },
          {
            t: "table",
            caption: "Lukunopeus taulukko: tämän testin tulos",
            head: ["Tulos", "Mitä se tarkoittaa"],
            rows: [
              ["Alle 125 sanaa/min", "Hidas, huolellinen tahti: normaalia vaikeassa tekstissä"],
              ["125–220 sanaa/min", "Aikuisen tavallinen vaihteluväli tässä testissä"],
              ["220–400 sanaa/min", "Nopea lukija, kun ymmärrys pysyy"],
              ["Yli 650 sanaa/min", "Silmäilyä, ei lukemista"],
            ],
            note: "Vaihteluväli on suuntaa antava ja nojaa suomen IReST-normiin (161, ääneen). Hiljaa luettaessa tulos on yleensä suurempi.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Ei koulun lukusujuvuuden testi",
            text: "Koulun lukunopeuden mittaukset koskevat lapsia ja omia normejaan luokka-asteittain (esimerkiksi 2. tai 6. luokka). Tämä lukunopeustesti on tarkoitettu aikuisille.",
          },
        ],
      },
      {
        id: "ymmarrys",
        h2: "Nopeus ja ymmärrys kuuluvat yhteen",
        blocks: [
          {
            t: "p",
            text: "Lukeminen on muutakin kuin katseen siirtämistä. Tunnistat jokaisen sanan, sijoitat sen lauseeseen ja yhdistät sen edeltävään. Jos ylität mukavan tahtisi, silmät pysyvät mukana, mutta ymmärrys jää jälkeen. Laaja katsaustutkimus totesi, että tässä on **vaihtokauppa**: paljon nopeampi lukeminen tarkoittaa lähes aina vähäisempää ymmärrystä.",
          },
          {
            t: "table",
            head: ["Tulos", "Mitä se näyttää"],
            rows: [
              ["190 sanaa/min, 3/3", "Hyvä tavallinen tahti"],
              ["600 sanaa/min, 1/3", "Silmäilyä, ei lukemista"],
              ["130 sanaa/min, 3/3", "Huolellista lukemista: täysin normaalia, nopeus tulee harjoittelemalla"],
            ],
          },
        ],
      },
      {
        id: "nopeammin",
        h2: "Lue nopeammin hukkaamatta sisältöä",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lue enemmän", text: "Tärkein vipu pitkällä aikavälillä. Nopeat lukijat tunnistavat useimmat sanat heti, koska ovat nähneet ne jo hyvin monta kertaa." },
              { title: "Kartuta tietoa", text: "Mitä enemmän aiheesta tiedät, sitä vähemmän tekstissä on uutta ja sitä nopeammin luet." },
              { title: "Sovita tahti tavoitteeseen", text: "Silmäile, kun etsit jotain; hidasta, kun sinun pitää ymmärtää. Molemmat ovat normaaleja." },
              { title: "Poista häiriöt", text: "Rivin lukeminen uudelleen keskeytyksen jälkeen maksaa enemmän kuin mikään silmätekniikka tuo." },
            ],
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Kun sammuttaa sisäisen äänensä, lukee monta kertaa nopeammin.",
                fact: "Silmänliiketutkimus tuskin tukee tätä niksiä, ja sisäinen ääni näyttää päinvastoin auttavan ymmärtämistä.",
              },
            ],
          },
          {
            t: "p",
            text: "Tekniikoista kerrotaan lisää artikkelissa [pikaluvusta](/artikkelit/pikaluku), normeista artikkelissa [keskimääräinen lukunopeus](/artikkelit/keskimaarainen-lukunopeus). Haluatko haasteen? Kokeile [peilikirjoitusta](/aivojumppa/peilikirjoitus): peilikuvana näkyvä teksti ja kysymyksiä sen sisällöstä.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mikä on normaali lukunopeus?",
        a: "IReST-tutkimuksen mukaan 18–35-vuotiaat aikuiset lukevat suomenkielisiä tekstejä ääneen keskimäärin 161 sanaa minuutissa; hiljaa yleensä nopeammin. Hyvä lukunopeus on sellainen, jolla ymmärrät ja muistat tekstin yhä.",
      },
      {
        q: "Miten sanaa minuutissa lasketaan?",
        a: "Jaa tekstin sanamäärä lukuajalla minuutteina. 150 sanan teksti luettuna 50 sekunnissa: 150 ÷ 0,83 ≈ 180 sanaa minuutissa.",
      },
      {
        q: "Miksi testissä on kysymyksiä?",
        a: "Pelkkää nopeutta on helppo paisuttaa silmäilemällä tekstiä. Kolme kysymystä tarkistaa, että todella luit. Ennätys tallentuu vain, jos vastaat oikein vähintään kahteen ja luet realistisella tahdilla.",
      },
      {
        q: "Miksi suomenkielinen lukunopeus on pienempi kuin englanninkielinen?",
        a: "Koska sanoja lasketaan, eivät merkityksiä. Suomen sana kantaa usein sen, mihin englannissa tarvitaan kolme sanaa (esimerkiksi ”talossammekin”). Siksi suomen 161 ja englannin 228 sanaa minuutissa eivät ole suoraan verrattavissa.",
      },
      {
        q: "Voiko lukea 1000 sanaa minuutissa?",
        a: "Ei tavallista tekstiä täydellä ymmärryksellä. Tutkimus osoittaa, että ymmärrys heikkenee tietyn nopeuden yli, ja hyvin nopea ”lukeminen” on todellisuudessa silmäilyä. Silmäily on hyödyllistä, mutta eri taito.",
      },
      {
        q: "Luetaanko näytöltä hitaammin kuin paperilta?",
        a: "Nopeudessa ero on yleensä pieni. Tavallisempi on paperin pieni etu ymmärtämisessä, varsinkin pitkissä tietoteksteissä ja kiireessä.",
      },
    ],
    sources: [
      IREST_2012,
      RAYNER_2016,
      {
        text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
        url: "https://doi.org/10.1016/j.edurev.2018.09.003",
      },
    ],
    download: {
      title: "Lukupelejä, jotka pitävät terävänä",
      body: "Brainurassa on neljä lukupeliä ”Peitetystä tekstistä” ”Peililukemiseen”, ymmärrystä mittaavine kysymyksineen, sekä 22 muuta lyhyttä peliä muistille, keskittymiselle ja logiikalle. Ei mainoksia.",
    },
    updated: U,
  },

  // ───────────────────────── Schulten taulukko ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulten-taulukko",
    name: "Schulten taulukko",
    blurb: "Etsi luvut 1–25 järjestyksessä. Klassinen tarkkaavaisuuden ja visuaalisen haun harjoitus.",
    title: "Schulten taulukko netissä: ilmainen tarkkaavaisuusharjoitus",
    description:
      "Schulten taulukko netissä: etsi luvut järjestyksessä ruudukoissa 3×3–7×7 ja mittaa aikasi. Selitys, viikkosuunnitelma ja ääreisnäön harjoitukset.",
    h1: "Schulten taulukko netissä",
    lead:
      "Etsi luvut 1–25 järjestyksessä niin nopeasti kuin pystyt: valitse ruudukko, paina ”Aloita” ja napauta lukuja yksi kerrallaan. Virheet lasketaan, mutta ne eivät pysäytä kelloa.",
    sections: [
      {
        id: "mika-on",
        h2: "Mikä on Schulten taulukko?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klassinen taulukko, luvut 1–25" },
              { value: "3×3 – 7×7", label: "koot tällä sivulla" },
              { value: "≈ 5 min", label: "päivässä riittää hyvin" },
            ],
          },
          {
            t: "p",
            text: "Neliö, jossa luvut ovat satunnaisessa järjestyksessä: tehtävänä on löytää ne nousevassa järjestyksessä. Taulukko on nimetty saksalaisen psykiatrin Walter Schulten mukaan, ja alun perin sillä havainnoitiin tarkkaavaisuutta: kuinka nopeasti ihminen pääsee tehtävään kiinni, pysyykö tahti tasaisena ja milloin väsymys alkaa näkyä.",
          },
          {
            t: "p",
            text: "Nykyään taulukkoa käytetään lähinnä harjoitteluun: pikalukukursseilla sen on tarkoitus opettaa silmät poimimaan enemmän kerralla, ja moni käyttää sitä yksinkertaisesti lyhyenä tarkkaavaisuuden lämmittelynä ennen töitä tai läksyjä.",
          },
        ],
      },
      {
        id: "vaihe-vaiheelta",
        h2: "Schulten taulukko vaihe vaiheelta",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Valitse ruudukko", text: "Aluksi riittää 3×3 tai 4×4; klassikko on 5×5." },
              { title: "Paina ”Aloita”", text: "Luvut tulevat näkyviin, ja aika käy." },
              { title: "Napauta järjestyksessä", text: "Ensin 1, sitten 2, 3 ja niin edelleen viimeiseen asti. Löydetyt luvut haalistuvat." },
              { title: "Katso tulos", text: "Viimeisen luvun kohdalla kello pysähtyy, ja näet ajan ja virheet." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Katse keskelle",
            text: "Parillisen kokoisissa ruudukoissa (4×4, 6×6) keskikohdan merkitsee pieni punainen piste, parittomissa keskiruutu. Pidä katse siinä ja etsi seuraava luku ääreisnäöllä sen sijaan, että kävisit ruudut läpi yksi kerrallaan.",
          },
        ],
      },
      {
        id: "viikkosuunnitelma",
        h2: "Näin harjoittelet: yksinkertainen viikkosuunnitelma",
        blocks: [
          {
            t: "table",
            head: ["Päivä", "Mitä teet", "Miksi"],
            rows: [
              ["1–2", "Kaksi tai kolme 4×4-taulukkoa kiireettä", "Löydä rytmi: keskikohta, katse, järjestys"],
              ["3–4", "Kolme 5×5-taulukkoa", "Klassinen koko, ensimmäinen ennätyksesi"],
              ["5", "Yksi 5×5 ja yksi 6×6", "Tarkista, ettei edistys ole sattumaa"],
              ["6–7", "Kolmesta viiteen 5×5-taulukkoa, kun sinulle sopii", "Vertaa aamua ja iltaa"],
            ],
            note: "Esimerkki, ei sääntö: säännöllisyys merkitsee enemmän kuin taulukoiden määrä.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Tyypilliset virheet",
            text: "Ajan jahtaaminen tarkkuuden kustannuksella, katseen kiinnittäminen jokaiseen lukuun ääreisnäön käyttämisen sijaan ja jatkaminen, kun väsymys jo heikentää tulosta.",
          },
        ],
      },
      {
        id: "aareisnako",
        h2: "Ääreisnäkö: harjoitukset nopeuteen",
        blocks: [
          {
            t: "ul",
            items: [
              "**Rentouta katse.** Ruudusta ruutuun hyppiminen on hidasta; pehmeä katse keskelle auttaa poimimaan lukuja reunoilta.",
              "**Silmäile ensin koko taulukko.** Anna katseen kulkea kaikkien ruutujen yli ennen kuin etsit ykköstä: osa paikoista jää mieleen itsestään.",
              "**Pidä tahti tasaisena.** Kiire tuottaa virheitä ja jo napautettujen lukujen etsimistä. Tarkkuus ensin, nopeus tulee itsestään.",
              "**Suurenna kokoa, kun se käy helpoksi.** Jos 5×5 sujuu, kokeile 6×6:ta ja 7×7:ää.",
              "**Lopeta, kun vielä paranet.** Kolmesta viiteen taulukkoa riittää; kun aika alkaa taas kasvaa, se on merkki lopettaa.",
            ],
          },
          {
            t: "p",
            text: "Jos harjoittelet lukeaksesi nopeammin, lue myös, mitä tutkimus sanoo [pikaluvusta](/artikkelit/pikaluku): ääreisnäöllä on rajat, joita harjoittelu ei siirrä.",
          },
        ],
      },
      {
        id: "puna-musta",
        h2: "Gorbovin puna-musta taulukko ja muut muunnelmat",
        blocks: [
          {
            t: "table",
            head: ["Muunnelma", "Näin se toimii", "Mitä se tuo"],
            rows: [
              ["**Kirjaimet**", "Aakkoset lukujen sijaan", "Uusi järjestys, jossa etsiä"],
              ["**Takaperin**", "25:stä 1:een", "Rikkoo tavan laskea eteenpäin"],
              ["**Puna-musta taulukko** (Gorbov–Schulte)", "Luvut kahdella värillä: mustat nousevasti, punaiset laskevasti, vuorotellen", "Tarkkaavaisuuden vaihtaminen kahden tehtävän välillä"],
            ],
          },
          {
            t: "p",
            text: "Gorbovin puna-mustaa taulukkoa pidetään paljon tavallista Schulten taulukkoa vaikeampana: pidät mielessä kahta laskentaa yhtä aikaa, ja se on jo itsessään joustavan tarkkaavaisuuden harjoitus. Muunnelmat ovat järkeviä, kun klassinen versio on käynyt helpoksi.",
          },
        ],
      },
      {
        id: "hyodyt",
        h2: "Mitä harjoitus antaa ja mitä ei",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Antaa",
              items: ["Yhä nopeampi lukujen haku taulukosta", "Lyhyt, rehellinen tarkkaavaisuuden lämmittely", "Tavan nähdä, miten uni ja väsymys vaikuttavat keskittymiseesi"],
            },
            bad: {
              title: "Ei anna (nykytiedon mukaan)",
              items: ["Paljon nopeampaa lukemista samalla ymmärryksellä", "Parempaa tarkkaavaisuutta arjessa taulukon ulkopuolella"],
            },
          },
          {
            t: "p",
            text: "Lukemisen tutkimuksen katsaus osoittaa, että silmäharjoitukset eivät saa lukemaan paljon nopeammin ymmärryksen kärsimättä. Ja aivojumpan tutkimuksen katsaus totesi, että edistys jää enimmäkseen harjoiteltuun tehtävään. Pidä siis Schulten taulukkoa tarkkaavaisuuden harjoituksena, ei oikotienä nopeampaan lukemiseen.",
          },
          {
            t: "cta",
            href: "/kognitiiviset-testit/stroop-testi",
            title: "Toinen tarkkaavaisuusharjoitus",
            text: "Stroop-testi: valitse musteen väri, älä sanaa, ja tunne, miten automaattinen lukeminen tulee väliin.",
            button: "Testiin",
          },
          {
            t: "p",
            text: "Puhdasta nopeutta mittaat [reaktiotestillä](/kognitiiviset-testit/reaktiotesti).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mikä on Schulten taulukko?",
        a: "Neliön muotoinen taulukko (klassisesti 5×5), jossa luvut 1–25 ovat satunnaisessa järjestyksessä. Ne pitää löytää ja osoittaa nousevassa järjestyksessä mahdollisimman nopeasti. Taulukolla harjoitetaan tarkkaavaisuutta, visuaalista hakua ja ääreisnäköä.",
      },
      {
        q: "Mitä Schulten taulukolla harjoitetaan?",
        a: "Erityisesti visuaalista hakua ja vakaata tarkkaavaisuutta: opit löytämään oikean luvun nopeasti samankaltaisten joukosta. Usein sanotaan, että taulukko laajentaa näkökenttää, mutta vakuuttava näyttö siitä puuttuu. Rehellisempää on puhua juuri tämän tehtävän harjoittelusta.",
      },
      {
        q: "Mikä on hyvä aika 5×5-taulukossa?",
        a: "Nettiversioille ei ole yhteistä normia: aika riippuu laitteesta, ruudukon koosta ja tavasta napauttaa. Ensimmäisillä harjoituskerroilla tulos paranee yleensä nopeasti, joten katso omaa ennätystäsi muiden sijaan.",
      },
      {
        q: "Paljonko pitäisi harjoitella päivässä?",
        a: "Muutama taulukko, noin 5 minuuttia päivässä, riittää. Lyhyet, säännölliset harjoituskerrat toimivat paremmin kuin yksi pitkä, ja väsymyksen tullessa aika lakkaa paranemasta.",
      },
      {
        q: "Auttaako Schulten taulukko pikaluvussa?",
        a: "Pikalukukursseilla sitä käytetään, jotta silmät poimisivat enemmän kerralla. Lukemisen tutkijat ovat skeptisiä: taulukko yksinään ei nopeuta lukemista samalla ymmärryksellä. Se on tarkkaavaisuuden harjoitus, ei oikotie nopeaan lukemiseen.",
      },
      {
        q: "Pitäisikö silmiä liikuttaa vai pitää katse keskellä?",
        a: "Klassinen neuvo on pitää katse lähellä keskikohtaa ja löytää luvut ääreisnäöllä. Aloita vapaalla haulla ja kokeile kiinteää katsetta keskelle, kun nopeudut.",
      },
      {
        q: "Mikä on puna-musta taulukko?",
        a: "Vaikeampi muunnelma (Gorbovin–Schulten taulukko), jossa luvut ovat kahdella värillä. Osoitat vuorotellen mustia lukuja nousevassa ja punaisia laskevassa järjestyksessä ja vaihdat siis jatkuvasti kahden tehtävän välillä.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulten taulukot joka päivä taskussa",
      body: "Brainuran peli ”Schulten taulukot” kasvaa kanssasi taso tasolta, yhdessä 25 muun lyhyen pelin kanssa muistille, keskittymiselle ja logiikalle. Ei mainoksia.",
    },
    updated: U,
  },
];
