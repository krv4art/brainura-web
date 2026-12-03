// Suomenkieliset artikkelit, osa kaksi (03.12.2026): työmuisti, Dunning-Kruger-efekti, pomodoro-tekniikka.
// Ytimet — docs/growth/seo/pages/learn/<key>.fi.md. Faktat ja lähteet kuten EN.

import type { Article } from "../articles";

const BADDELEY_HITCH_1974 = {
  text: "Baddeley, A. D., & Hitch, G. (1974). Working memory. In G. H. Bower (Ed.), Psychology of Learning and Motivation (Vol. 8, pp. 47–89). Academic Press.",
  url: "https://doi.org/10.1016/s0079-7421(08)60452-1",
};
const BADDELEY_2000 = {
  text: "Baddeley, A. (2000). The episodic buffer: a new component of working memory? Trends in Cognitive Sciences, 4(11), 417–423.",
  url: "https://doi.org/10.1016/s1364-6613(00)01538-2",
};
const MILLER_1956 = {
  text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
  url: "https://doi.org/10.1037/h0043158",
};
const COWAN_2001 = {
  text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
  url: "https://doi.org/10.1017/s0140525x01003922",
};
const MELBY_2013 = {
  text: "Melby-Lervåg, M., & Hulme, C. (2013). Is working memory training effective? A meta-analytic review. Developmental Psychology, 49(2), 270–291.",
  url: "https://doi.org/10.1037/a0028228",
};
const MELBY_2016 = {
  text: "Melby-Lervåg, M., Redick, T. S., & Hulme, C. (2016). Working memory training does not improve performance on measures of intelligence or other measures of “far transfer”: Evidence from a meta-analytic review. Perspectives on Psychological Science, 11(4), 512–534.",
  url: "https://doi.org/10.1177/1745691616635612",
};

const KRUGER_DUNNING_1999 = {
  text: "Kruger, J., & Dunning, D. (1999). Unskilled and unaware of it: How difficulties in recognizing one’s own incompetence lead to inflated self-assessments. Journal of Personality and Social Psychology, 77(6), 1121–1134.",
  url: "https://doi.org/10.1037/0022-3514.77.6.1121",
};
const NUHFER_2016 = {
  text: "Nuhfer, E., Cogan, C., Fleisher, S., Gaze, E., & Wirth, K. (2016). Random number simulations reveal how random noise affects the measurements and graphical portrayals of self-assessed competency. Numeracy, 9(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.9.1.4",
};
const NUHFER_2017 = {
  text: "Nuhfer, E., Fleisher, S., Cogan, C., Wirth, K., & Gaze, E. (2017). How random noise and a graphical convention subverted behavioral scientists’ explanations of self-assessment data: Numeracy underlies better alternatives. Numeracy, 10(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.10.1.4",
};
const GIGNAC_2020 = {
  text: "Gignac, G. E., & Zajenkowski, M. (2020). The Dunning-Kruger effect is (mostly) a statistical artefact: Valid approaches to testing the hypothesis with individual differences data. Intelligence, 80, 101449.",
  url: "https://doi.org/10.1016/j.intell.2020.101449",
};
const JANSEN_2021 = {
  text: "Jansen, R. A., Rafferty, A. N., & Griffiths, T. L. (2021). A rational model of the Dunning–Kruger effect supports insensitivity to evidence in low performers. Nature Human Behaviour, 5, 756–763.",
  url: "https://doi.org/10.1038/s41562-021-01057-0",
};

const CIRILLO = {
  text: "Cirillo, F. (2018). The Pomodoro Technique: The Acclaimed Time-Management System That Has Transformed How We Work. Currency.",
};
const ARIGA_2011 = {
  text: "Ariga, A., & Lleras, A. (2011). Brief and rare mental “breaks” keep you focused: Deactivation and reactivation of task goals preempt vigilance decrements. Cognition, 118(3), 439–443.",
  url: "https://doi.org/10.1016/j.cognition.2010.12.007",
};
const BIWER_2023 = {
  text: "Biwer, F., Wiradhany, W., oude Egbrink, M. G. A., & de Bruin, A. B. H. (2023). Understanding effort regulation: Comparing ‘Pomodoro’ breaks and self-regulated breaks. British Journal of Educational Psychology.",
  url: "https://doi.org/10.1111/bjep.12593",
};

export const FI_ARTICLES_2: Article[] = [
  // ───────────────────────── Työmuisti ─────────────────────────
  {
    key: "working-memory",
    slug: "tyomuisti",
    name: "Työmuisti",
    blurb: "Mitä työmuisti on, miten Baddeleyn malli selittää sen ja paljonko siihen mahtuu.",
    title: "Työmuisti: mitä se on ja voiko sitä harjoittaa?",
    description:
      "Työmuisti on ajattelun luonnoslehtiö: muutama asia muutaman sekunnin ajan, kun käytät niitä. Baddeleyn malli, kapasiteetti ja lähimuisti.",
    h1: "Työmuisti: mitä se on ja miten se toimii",
    cluster: "työmuisti · mitä on työmuisti · lähimuisti · työmuistin kapasiteetti",
    lead:
      "Työmuisti on pieni työpöytä päässä: pidät siinä tietoa muutaman sekunnin ja teet sillä jotain samalla, kun lasket päässä, seuraat navigaattorin ohjeita tai pysyt keskustelun kärryillä. Siihen mahtuu vähän, ja silti melkein kaikki ajattelemasi kulkee sen kautta.",
    takeaways: [
      "**Tämä muistin osa** pitää vähän tietoa muutaman sekunnin ja antaa käsitellä sitä. Lähimuisti vain säilyttää; työmuisti säilyttää ja käsittelee.",
      "Tunnetuin selitys on **Baddeleyn ja Hitchin malli**: ”keskusyksikkö” ohjaa tarkkaavaisuutta, erilliset varastot pitävät ääniä ja sanoja sekä kuvia ja paikkoja, ja episodinen puskuri kokoaa kaiken yhteen.",
      "Kapasiteetti on pieni: klassinen luku on **7 ± 2** asiaa, uudempi tutkimus päätyy **noin 4** merkitykselliseen yksikköön.",
      "Tällaisten tehtävien harjoittelu tekee sinusta paremman juuri niissä tehtävissä. Näyttöä siitä, että se nostaisi älykkyyttä tai koulumenestystä, on tuskin lainkaan.",
      "Haluatko testata omasi? [Muistitestin](/kognitiiviset-testit/muistitesti) ”numerot takaperin” -muunnelma on tähän klassinen tehtävä.",
    ],
    sections: [
      {
        id: "mita-on",
        h2: "Mitä työmuisti on? Yksinkertaisesti selitettynä",
        blocks: [
          {
            t: "p",
            text: "Se on muistin osa, jolla ajattelet. Luet tämän lauseen loppuun ja muistat yhä, miten se alkoi: se on juuri tämä järjestelmä toiminnassa. Kuulet puhelinnumeron ja pidät sen mielessä, kunnes olet näppäillyt sen: sama järjestelmä taas.",
          },
          {
            t: "p",
            text: "Brittiläiset psykologit **Alan Baddeley ja Graham Hitch** ottivat käsitteen nykymerkityksessään käyttöön vuonna 1974. Heidän ajatuksensa: aivot eivät vain muista hetken, vaan pitävät tietoa ”päällä” päätelläkseen, ymmärtääkseen ja oppiakseen. Siksi sitä verrataan usein **luonnoslehtiöön** tai **työtasoon**.",
          },
          { t: "h3", text: "Esimerkkejä arjesta" },
          {
            t: "ul",
            items: [
              "**Päässälasku:** kun kerrot 17 neljällä, pidät mielessä 40:n samalla, kun lisäät 28.",
              "**Resepti:** muistat ”kaksi munaa, vatkaa, sitten jauhot”, kun kädet ovat kiinni työssä.",
              "**Reittiohje:** ”toinen vasemmalle, oikealle apteekin kohdalla”, eikä se unohdu ennen apteekkia.",
              "**Keskustelu:** pidät toisen kysymyksen mielessä, kunnes hän on puhunut loppuun.",
              "**Lukeminen:** seuraat pitkää, sivulauseita täynnä olevaa virkettä ja yhdistät lopun alkuun.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Kaikissa esimerkeissä on yksi yhteinen asia: tarvitset tietoa **sekunteja tai minuutteja**, sen jälkeen se saa kadota. Sen, mitä tarvitset viikon päästä, on siirryttävä säilömuistiin.",
          },
        ],
      },
      {
        id: "baddeleyn-malli",
        h2: "Työmuistin rakenne: Baddeleyn ja Hitchin malli",
        blocks: [
          {
            t: "p",
            text: "Vuoden 1974 malli jakaa järjestelmän ohjaavaan osaan ja kahteen varastoon. Vuonna 2000 Baddeley lisäsi neljännen osan, episodisen puskurin. Se on yhä psykologian oppikirjojen tunnetuin malli, ja siitä tulee tavallinen selitys sille, miksi kapasiteetti on niin rajallinen.",
          },
          {
            t: "table",
            caption: "Baddeleyn mallin neljä osaa",
            head: ["Osa", "Mitä se tekee", "Esimerkki"],
            rows: [
              ["Keskusyksikkö", "Ohjaa tarkkaavaisuutta, vaihtaa tehtävien välillä ja päättää, mitä varastoihin pääsee. Itse se ei säilytä juuri mitään.", "Päätät olla kuuntelematta radiota, kun lasket vaihtorahoja"],
              ["Fonologinen silmukka", "Pitää ääniä ja sanoja muutaman sekunnin ja virkistyy, kun niitä toistetaan mielessä (sisäinen ääni).", "Toistat puhelinnumeroa hiljaa itsellesi"],
              ["Visuospatiaalinen luonnoslehtiö", "Pitää kuvia, muotoja ja paikkoja: näkö- ja tilamuisti.", "Kuvittelet, missä auto on, tai käännät kuviota mielessä"],
              ["Episodinen puskuri (vuodesta 2000)", "Kokoaa äänen, kuvan ja merkityksen yhdeksi episodiksi ja on silta säilömuistiin.", "Palautat mieleen lyhyen kohtauksen: kuka sanoi mitä ja missä"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Kaavio Baddeleyn mallista: ylhäällä keskusyksikkö, sen alla fonologinen silmukka, episodinen puskuri ja visuospatiaalinen luonnoslehtiö, alimpana säilömuisti",
            caption: "Baddeleyn monikomponenttimalli (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с финскими подписями: «Keskusyksikkö» сверху; «Fonologinen silmukka», «Episodinen puskuri», «Visuospatiaalinen luonnoslehtiö» в ряд; полоса «Säilömuisti» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Miksi tällainen jako? Koska osat häiritsevät toisiaan eri tavoin. Joka toistaa sanaa ääneen, muistaa sanalistan paljon huonommin, mutta kuvion lähes yhtä hyvin. Liikkuvan pisteen seuraaminen katseella taas häiritsee tilamuistia enemmän kuin kielellistä. Päätelmä: **kielellisellä** ja **visuospatiaalisella** aineksella on kummallakin oma varastonsa ja niiden yllä yhteinen ohjaus.",
          },
        ],
      },
      {
        id: "lahimuisti",
        h2: "Työmuisti ja lähimuisti: mikä ero?",
        blocks: [
          {
            t: "p",
            text: "Näitä muistin lajeja sekoitetaan usein. Ne menevät osittain päällekkäin, mutta eivät ole sama asia. Lähimuisti on **pitämistä varten**, ”työpöytä” **pitämistä ja käsittelyä varten**, säilömuisti **tallentamista varten**.",
          },
          {
            t: "table",
            head: ["", "Lähimuisti", "Työmuisti", "Säilömuisti"],
            rows: [
              ["Mitä se tekee", "Pitää hetken", "Pitää ja käsittelee", "Tallentaa myöhemmäksi"],
              ["Kuinka kauan", "Sekunteja", "Sekunteja, niin kauan kuin pidät tiedon mielessä", "Minuuteista koko elämään"],
              ["Paljonko mahtuu", "Muutama asia", "Muutama asia (noin 4 yksikköä)", "Käytännön rajaa ei ole löydetty"],
              ["Tyypillinen tehtävä", "Toista 7 numeroa kuten kuulit ne", "Toista 7 numeroa takaperin", "Muista, mitä söit eilen aamiaiseksi"],
            ],
            note: "Monet tutkijat eivät pidä lähimuistia omana järjestelmänään vaan työmuistin ”varasto-osana”.",
          },
          {
            t: "cta",
            href: "/kognitiiviset-testit/muistitesti",
            title: "Eteenpäin vai takaperin: kokeile molempia",
            text: "Muistitestissä on numerot, numerot takaperin (juuri ”luonnoslehtiö”) ja ruudukko (tilamuisti). Kaksi minuuttia, ilman rekisteröitymistä.",
            button: "Muistitestiin",
          },
        ],
      },
      {
        id: "kapasiteetti",
        h2: "Työmuistin kapasiteetti: paljonko siihen mahtuu?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "asiaa, George Millerin klassinen arvio (1956)" },
              { value: "≈ 4", label: "yksikköä, Nelson Cowanin arvio (2001)" },
            ],
          },
          {
            t: "p",
            text: "Vuonna 1956 George Miller huomasi, että ihmiset pitävät mielessään noin **seitsemän** asiaa, plus miinus kaksi: numeroita, kirjaimia tai sanoja. ”Maaginen luku seitsemän” nousi yhdeksi psykologian siteeratuimmista ajatuksista.",
          },
          {
            t: "p",
            text: "Myöhemmin seitsemän osoittautui anteliaaksi. Jos asioita ei saa toistaa mielessä tai koota isommiksi paloiksi, työmuistin kapasiteetti on lähempänä **kolmea–viittä yksikköä**; Nelson Cowan tiivisti: noin neljä. Yksikkö on mikä tahansa tuttu kokonaisuus: Y-L-E-H-S-L on kuusi merkkiä, mutta vain kaksi yksikköä, jos luet ne YLE ja HSL.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Miksi ryhmittely auttaa",
            text: "Ei ole sattumaa, että puhelin- ja korttinumerot painetaan ryhminä. Pitkän jonon jakaminen tuttuihin paloihin on helpoin tapa mahduttaa enemmän samalle pienelle työpöydälle.",
          },
          {
            t: "p",
            text: "Kuinka kauan tieto pysyy? Ilman toistoa **muutaman sekunnin**: heti kun tarkkaavaisuus siirtyy, sisältö haalistuu tai uusi syrjäyttää sen. Niin kauan kuin toistat, se pysyy.",
          },
        ],
      },
      {
        id: "harjoittaa",
        h2: "Voiko työmuistia harjoittaa? Ja miten?",
        blocks: [
          {
            t: "p",
            text: "Tässä suositut artikkelit ja tutkimus eroavat. Joka harjoittelee tällaisia tehtäviä, kehittyy luotettavasti **juuri niissä tehtävissä**. Siirtyykö hyöty mihinkään muuhun, on avoin kysymys.",
          },
          {
            t: "compare",
            good: {
              title: "Mitä aineisto vahvistaa",
              items: [
                "Harjoittelu tuo lisää pisteitä harjoitellussa tehtävässä ja hyvin samankaltaisissa (lähisiirtovaikutus).",
                "Tekniikat auttavat heti: ryhmittely, toisto mielessä, kirjoittaminen muistiin.",
                "Kuorman keventäminen auttaa: mitä vähemmän tehtäviä kilpailee tarkkaavaisuudesta, sitä enemmän tilaa tärkeälle.",
              ],
            },
            bad: {
              title: "Mitä se ei vahvista",
              items: [
                "Että harjoittelu nostaisi älykkyyttä.",
                "Että se parantaisi luotettavasti lukemista, matematiikkaa tai arvosanoja (kaukosiirtovaikutus).",
                "Että vaikutus kestäisi pitkään harjoittelun loputtua.",
              ],
            },
          },
          {
            t: "p",
            text: "Monica Melby-Lervågin ja kollegoiden kaksi meta-analyysiä kokosivat kymmeniä harjoittelututkimuksia. Ne löysivät lyhytaikaista edistystä samankaltaisissa tehtävissä, mutta ei vakuuttavaa hyötyä älykkyydelle ja muille ”kaukosiirron” taidoille. Tämä sopii laajempaan keskusteluun [muistin parantamisesta ja aivojumpan hyödystä](/artikkelit/muistin-parantaminen).",
          },
          { t: "h3", text: "Eläminen pienen ”työpöydän” kanssa" },
          {
            t: "steps",
            items: [
              { title: "Kirjoita muistiin", text: "Listat, muistiinpanot ja luonnokset vievät tiedon pois päästä ja vapauttavat tilaa ajattelulle." },
              { title: "Ryhmittele", text: "Yhdistä luvut, vaiheet ja ideat muutamaksi merkitykselliseksi yksiköksi monen pienen sijaan." },
              { title: "Yksi asia kerrallaan", text: "Jokaisessa vaihdossa keskusyksikön on ”ladattava” tehtävä uudelleen. Keskittyneen työn jaksot auttavat, kuten [pomodoro-tekniikka](/artikkelit/pomodoro-tekniikka)." },
              { title: "Toista mielessä", text: "Mielessä toistaminen pitää fonologisen silmukan ”tuoreena” tarvittavat sekunnit." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Se muuttuu vähitellen iän myötä, ja väsymys ja stressi pienentävät sitä tilapäisesti. Jos muistiongelmat haittaavat arkea, keskustele lääkärin kanssa: pelit ja testit eivät korvaa sitä.",
          },
        ],
      },
      {
        id: "harjoitukset",
        h2: "Työmuistin harjoitukset: tunne ”työpöytäsi” rajat",
        blocks: [
          {
            t: "p",
            text: "Harjoitukset eivät rakenna aivoja uudelleen, mutta niiden avulla tunnet, kuinka pieni työpöytä on, ja harjoitat keskittymistä. Kukin vie muutaman minuutin.",
          },
          {
            t: "ul",
            items: [
              "**Numerot takaperin:** katso numerojono ja kirjoita se käänteisenä. Valitse ”takaperin”-muunnelma [muistitestissä](/kognitiiviset-testit/muistitesti).",
              "**Paikat ruudukossa:** muista, mitkä ruudut syttyivät ja missä järjestyksessä. Sitä mittaa saman testin ruudukkomuunnelma, ja samaan ajatukseen perustuu Brainura-sovelluksen peli ”Muistiruudukko”.",
              "**Näkymätön esine:** pelissä ”Kärpänen” seuraat liikkeitä mielikuvituksessa näkemättä niitä.",
              "**Säännön pitäminen häiriötä vastaan:** [Stroop-testissä](/kognitiiviset-testit/stroop-testi) sanot värin, vaikka sana tunkee luettavaksi.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mitä työmuisti on yksinkertaisesti?",
        a: "Luonnoslehtiö päässä: ne harvat asiat, joita pidät mielessä juuri nyt käyttääksesi niitä, kuten luku, jota lasket yhteen, tai reitti, jota seuraat.",
      },
      {
        q: "Ovatko työmuisti ja lähimuisti sama asia?",
        a: "Eivät aivan. Lähimuisti pitää tiedon hetken, työmuisti pitää sen ja antaa työstää sitä. Monet tutkijat pitävät ensimmäistä osana jälkimmäistä.",
      },
      {
        q: "Millainen on normaali työmuisti?",
        a: "Useimmilla aikuisilla siihen mahtuu noin neljä merkityksellistä yksikköä, jos ei saa toistaa mielessä tai ryhmitellä. Vanha ”seitsemän plus miinus kaksi” on liian korkea. Numeroissa takaperin useimmat aikuiset yltävät 4–6:een.",
      },
      {
        q: "Mitä huono työmuisti tarkoittaa?",
        a: "Se vaihtelee ihmisestä toiseen, ja väsymys, stressi ja moniajo pienentävät sitä hetkellisesti. Arjessa auttavat muistiinpanot, ryhmittely ja yksi asia kerrallaan. Jos muistiongelmat haittaavat arkea selvästi, keskustele lääkärin kanssa.",
      },
      {
        q: "Mitä työmuisti kertoo älykkyydestä?",
        a: "Ne liittyvät toisiinsa: ihmiset, joilla on suurempi työmuisti, saavat keskimäärin myös korkeampia tuloksia älykkyystesteissä. Työmuistitehtävien harjoittelu ei kuitenkaan meta-analyysien mukaan nosta älykkyyttä.",
      },
      {
        q: "Voiko työmuistia harjoittaa?",
        a: "Tietyissä tehtävissä kyllä: harjoittelulla pisteet nousevat. Sitä, että se nostaisi älykkyyttä tai koulumenestystä, meta-analyysit tuskin löytävät. Arjessa enemmän auttavat muistiinpanot, ryhmittely ja yksi asia kerrallaan.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/kognitiiviset-testit/muistitesti", title: "Muistitesti", body: "Numerot, numerot takaperin ja ruudukko: selvitä muistijänteesi." },
      { href: "/artikkelit/muistin-parantaminen", title: "Muistin parantaminen", body: "Mitä aivojumpan tutkimus oikeasti osoittaa." },
      { href: "/artikkelit/pomodoro-tekniikka", title: "Pomodoro-tekniikka", body: "Ajastin ja keskittyneen työn jaksot: vähemmän tehtävänvaihtoja." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Dunning-Kruger-efekti ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-kruger-efekti",
    name: "Dunning-Kruger-efekti",
    blurb: "Miksi aloittelijat ovat usein liian varmoja ja miksi osa tutkijoista pitää efektiä tilastollisena harhana.",
    title: "Dunning-Kruger-efekti: selitys, käyrä ja kritiikki",
    description:
      "Dunning-Kruger-efekti yksinkertaisesti: tutkimus vuodelta 1999, oikea kuvaaja vs. kuuluisa käyrä, kritiikki ja minitesti, jonka voit tehdä itse.",
    h1: "Dunning-Kruger-efekti: mitä se on ja onko sitä oikeasti",
    cluster: "Dunning-Kruger-ilmiö · käyrä · esimerkit",
    lead:
      "Dunning-Kruger-efekti kuvaa havaintoa, että tehtävässä heikoimmin suoriutuvat yliarvioivat usein tuloksensa ja parhaat aliarvioivat omansa hieman. David Dunning ja Justin Kruger kuvasivat sen vuoden 1999 tutkimuksessa; Dunning-Kruger-ilmiö on yhtä aikaa erittäin kuuluisa ja erittäin kiistelty.",
    takeaways: [
      "Yksinkertaisesti: **mitä vähemmän tiedät jostain, sitä vaikeampi on nähdä, kuinka vähän tiedät**, koska arvioit suoritusta samalla taidolla, jolla suoriudut.",
      "Vuoden 1999 tutkimuksessa heikoin neljännes oli keskimäärin noin **12. persentiilillä**, mutta sijoitti itsensä noin **62.:lle**.",
      "Kuuluisa käyrä ”tyhmyyden huippuineen” ja ”epätoivon laaksoineen” **ei tule tutkimuksesta**. Oikea kuvaaja on yksinkertaisempi.",
      "Osa tutkijoista pitää efektiä **suurelta osin tilastollisena artefaktina**, toiset löytävät todellisen mutta pienemmän vaikutuksen. Yhdestä he ovat samaa mieltä: sitä yleensä liioitellaan.",
      "Tee [minitesti alempana](#autotest): arvaa ensin tuloksesi ja vertaa sitten.",
    ],
    sections: [
      {
        id: "mita-on",
        h2: "Mikä on Dunning-Kruger-efekti? Yksinkertaisesti selitettynä",
        blocks: [
          {
            t: "p",
            text: "Yksinkertaisesti sanottuna efekti on **itsearvioinnin ajatusvirhe**, eräs ylivertaisuusvinouman muoto. Se, jolta taito puuttuu, arvioi oman tuloksensa usein keskiarvon yläpuolelle. Tekijät selittivät tämän ”kaksoistaakalla”: tieto, jota tarvitaan tehtävän ratkaisemiseen hyvin, on samaa tietoa, jota tarvitaan huomaamaan, että ratkaisee sen huonosti.",
          },
          {
            t: "p",
            text: "Kyse ei ole älykkyydestä yleensä eikä ”tyhmistä ihmisistä, jotka luulevat olevansa fiksuja”. Jokainen meistä on aloittelija useimmissa asioissa. Efekti kuvaa, miten kuka tahansa voi erehtyä itsestään siellä, missä kokemusta on vähän. Alempana luet myös, mitä asialle voi tehdä.",
          },
          {
            t: "quote",
            text: "Tietämättömyys synnyttää useammin itsevarmuutta kuin tieto.",
            cite: "Charles Darwin, ”Ihmisen polveutuminen” (1871): tällä lauseella alkaa Krugerin ja Dunningin artikkeli",
          },
          { t: "h3", text: "Esimerkkejä arjesta" },
          {
            t: "ul",
            items: [
              "**Uusi kuljettaja** tuntee olonsa muutaman viikon jälkeen melko varmaksi: hän ei ole vielä kohdannut tilanteita, jotka osoittaisivat toisin.",
              "**Juuri shakin oppinut** voittaa ystävänsä ja odottaa voittavansa kerhossa, jossa paljastuu, kuinka paljon jäi huomaamatta.",
              "**Uuden työpaikan ensimmäisenä kuukautena** oma raportti näyttää erinomaiselta; kokenut kollega näkee aukot, joita tulokas ei vielä näe.",
              "**Toinen puoli:** asiantuntijan mielestä tehtävä näyttää helpolta kaikille, joten hän sijoittaa itsensä vain vähän keskiarvon yläpuolelle.",
            ],
          },
        ],
      },
      {
        id: "tutkimus",
        h2: "Mistä se tulee: tutkimus vuodelta 1999",
        blocks: [
          {
            t: "p",
            text: "Vuonna 1999 Justin Kruger ja David Dunning Cornellin yliopistosta julkaisivat artikkelin ”Unskilled and Unaware of It” (”Taitamaton eikä tiedä sitä”). Neljässä tutkimuksessa opiskelijat tekivät testejä **huumorista, logiikasta ja englannin kieliopista** ja arvioivat sen jälkeen, miten pärjäsivät muihin verrattuna.",
          },
          {
            t: "p",
            text: "Dunningin mukaan idea syntyi uutisesta vuodelta 1995: pankkiryöstäjä oli hieronut kasvoihinsa sitruunamehua uskoen, että se tekee hänet näkymättömäksi kameroille. Tarina jää mieleen, mutta tutkimus käsittelee tavallisia opiskelijoita ja tavallisia testejä.",
          },
          {
            t: "bars",
            title: "Heikoin neljännes Krugerin ja Dunningin tutkimuksessa (1999)",
            unit: "persentiili",
            items: [
              { label: "Todellinen tulos", value: 12 },
              { label: "Mihin he sijoittivat itsensä", value: 62, highlight: true },
            ],
            note: "Tutkimusten keskiarvo, kuten artikkelin tiivistelmässä. Parhaat päinvastoin aliarvioivat sijoituksensa hieman.",
          },
          {
            t: "p",
            text: "Yhdessä kokeessa lyhyt logiikan opetus paransi heikoimpien osallistujien sekä tulosta että itsearvion tarkkuutta. Se on tekijöiden tärkein perustelu sille, että yliarviointi johtui puuttuvasta taidosta eikä halusta näyttää hyvältä.",
          },
        ],
      },
      {
        id: "kayra",
        h2: "Dunning-Kruger-käyrä: oikea ja kuuluisa",
        blocks: [
          {
            t: "p",
            text: "Jos haet efektin kuvaajaa, löydät näyttävän käyrän: itsevarmuus nousee ”tyhmyyden huipulle”, syöksyy ”epätoivon laaksoon” ja kiipeää hitaasti kohti asiantuntijuutta. Kaunis kuva oppimisesta, mutta **tutkimus löysi jotain muuta**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Tutkimus osoitti, että itsevarmuus ensin nousee jyrkästi ja sitten romahtaa.",
                fact: "Kaikki mitattiin kerran. Kuvaajassa on kaksi viivaa neljän taitoryhmän yli: todellinen tulos nousee jyrkästi, itsearvio loivasti. Viivat leikkaavat; ei ole huippua eikä laaksoa.",
              },
              {
                myth: "Aloittelijat luulevat olevansa parempia kuin asiantuntijat.",
                fact: "Heikoimmat sijoittivat itsensä keskiarvon yläpuolelle, mutta silti alemmas kuin vahvimmat sijoittivat itsensä.",
              },
              {
                myth: "Efekti todistaa, että itsevarmat ihmiset ovat epäpäteviä.",
                fact: "Se kuvaa ryhmien taipumusta, ei sääntöä yksilölle. Moni itsevarma on pätevä, moni aloittelija vaatimaton.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Kaksi viivaa neljän kvartiilin yli: todellinen persentiili nousee jyrkästi noin 12:sta 86:een, itsearvio loivasti noin 60:stä 75:een",
            caption: "Alkuperäisen kuvaajan muoto: todellinen tulos ja itsearvio taitoneljänneksittäin.",
            brief: "Тот же график, что в EN, с финскими подписями: ось X — «Heikoin neljännes», «2.», «3.», «Vahvin neljännes»; линии «Todellinen tulos» и «Itsearvio». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "onko-totta",
        h2: "Onko Dunning-Kruger-efekti totta?",
        blocks: [
          {
            t: "p",
            text: "Tämä on tärkein kysymys, ja rehellinen vastaus on: **osittain, ja se on pienempi kuin yleensä sanotaan**.",
          },
          { t: "h3", text: "Perustelu ”enimmäkseen tilastoa”" },
          {
            t: "p",
            text: "Vuosina 2016 ja 2017 Edward Nuhfer kollegoineen käytti **satunnaislukuja** oikeiden itsearvioiden sijaan. Kun ne piirrettiin kuten vuonna 1999, pelkkä kohina antoi hyvin samanlaisen kuvan: heikko ryhmä ”yliarvioi”, vahva ”aliarvioi”. Kaksi tavallista ilmiötä riittää: regressio kohti keskiarvoa (ääritulokset ovat osin sattumaa) ja lähes kaikkien tapa sijoittaa itsensä hieman keskiarvon yläpuolelle.",
          },
          {
            t: "p",
            text: "Vuonna 2020 Gilles Gignac ja Marcin Zajenkowski testasivat hypoteesia menetelmillä, jotka välttävät tämän ansan, älykkyystestien aineistolla. Heidän päätelmänsä: efekti on **suurelta osin** artefakti, ja todellinen osa on parhaimmillaankin pieni.",
          },
          { t: "h3", text: "Perustelu ”jotain todellista jää”" },
          {
            t: "p",
            text: "Vuonna 2021 Rachel Jansen, Anna Rafferty ja Tom Griffiths keräsivät uutta aineistoa kielioppi- ja logiikkatesteistä ja rakensivat mallin, joka ottaa huomioon kohinan ja tavan ”olen keskiarvon yläpuolella”. Nämä kaksi syytä eivät riittäneet: heikoimpiin **vaikuttivat lisäksi vähemmän signaalit** siitä, miten oli mennyt.",
          },
          {
            t: "compare",
            good: {
              title: "Mikä vahvistuu",
              items: [
                "Ihmiset arvioivat omia tuloksiaan yleisesti epätarkasti.",
                "Heikoimmilla itsearvio on keskimäärin liian korkea.",
                "Palaute ja oppiminen tarkentavat itsearviota.",
              ],
            },
            bad: {
              title: "Mikä ei vahvistu",
              items: [
                "Näyttävä käyrä ”tyhmyyden huippuineen”.",
                "Että vähiten pätevät olisivat itsevarmimpia.",
                "Leimojen lyöminen yksittäisiin ihmisiin.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Arvioi oma kykysi: minitesti",
        blocks: [
          {
            t: "p",
            text: "Ryhmätason efektiä ei voi toistaa yhdellä ihmisellä, mutta ajatuksen voit tuntea: vaikutelma ”meni hyvin” ei aina osu yhteen tuloksen kanssa. Arvaa ennen kuin näet ensimmäisen kysymyksen.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "tyossa",
        h2: "Itsearviointi työssä: näin vältät ansan",
        blocks: [
          {
            t: "p",
            text: "Miten välttää itsevarmuuden sekoittaminen osaamiseen? Työhaastatteluissa ja työpaikalla efektiä etsitään mielellään muista, mutta hyödyllisempää on etsiä sitä itsestä. Hakijoiden tai kollegoiden itsearviota kannattaa verrata käytännön tehtävään eikä heidän huokuvaansa varmuuteen: varmuus ja osaaminen liittyvät toisiinsa heikommin kuin luulisi.",
          },
          {
            t: "steps",
            items: [
              { title: "Vertaa johonkin ulkoiseen", text: "Luvut, määräajat, toisen mielipide. Varmuuden tunne on tietoa, ei todiste." },
              { title: "Pyydä konkreettista palautetta", text: "”Mitä muuttaisit?” antaa enemmän kuin ”Oliko hyvä?”." },
              { title: "Ensin perusteet, sitten arvio", text: "Jo lyhyt logiikan opetus tarkensi vuonna 1999 osallistujien itsearviota." },
              { title: "Muista myös päinvastainen ansa", text: "Pätevät ihmiset aliarvioivat usein itseään. Huijarin tunne hyvistä tuloksista huolimatta on huijarisyndrooma: eri ilmiö." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Tämä on vain yksi ajattelun sokeista pisteistä. Toisen tunnet [Stroop-testissä](/kognitiiviset-testit/stroop-testi): tempun tunteminen ei estä sanaa hidastamasta sinua.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mitä Dunning-Kruger-efekti tarkoittaa yksinkertaisesti?",
        a: "Joka tietää jostain vielä vähän, yliarvioi itsensä usein, muun muassa siksi, että virheet huomaa vain samalla taidolla, jolla ne vältetään.",
      },
      {
        q: "Mikä on esimerkki Dunning-Kruger-ilmiöstä?",
        a: "Uusi kuljettaja, joka muutaman viikon jälkeen tuntee olevansa mestari ratissa; shakin aloittelija, joka on varma voitostaan kerhossa; uusi kollega, joka on ylpeä raportista täynnä aukkoja, joita hän ei vielä näe. Se on ryhmien taipumus, ei diagnoosi eikä syy leimoihin.",
      },
      {
        q: "Onko ilmiö todellinen?",
        a: "Osittain. Simulaatiot osoittavat, että klassinen kuva syntyy suurelta osin tilastollisesta kohinasta ja tavasta sijoittaa itsensä keskiarvon yläpuolelle. Jotkin tutkimukset löytävät silti pienemmän, todellisen vaikutuksen heikoimmilla.",
      },
      {
        q: "Onko Dunning-Kruger-käyrä ”tyhmyyden huippuineen” totta?",
        a: "Ei. Se on suosittu kuvitus, ei vuoden 1999 tutkimuksen tulos: kaikki mitattiin kerran, eikä kuvaajassa ole huippua eikä laaksoa.",
      },
      {
        q: "Mitä tarkoittaa ylivertaisuusvinouma?",
        a: "Taipumusta pitää itseään keskivertoa parempana. Se on yksi syy siihen, että efektin klassinen kuva syntyy osin jo tilastollisesti.",
      },
      {
        q: "Mitä efektille voi tehdä?",
        a: "Vertaa tunnetta ”meni hyvin” objektiiviseen tulokseen, pyydä konkreettista palautetta ja opettele perusteet ennen kuin arvioit omaa työtäsi.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/kognitiiviset-testit/stroop-testi", title: "Stroop-testi", body: "Miten automaattinen lukeminen voittaa aikomuksesi." },
      { href: "/artikkelit/muistin-parantaminen", title: "Muistin parantaminen", body: "Taas yksi suosittu väite verrattuna aineistoon." },
      { href: "/artikkelit/tyomuisti", title: "Työmuisti", body: "Pieni luonnoslehtiö, jonka läpi jokainen ajatus kulkee." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Pomodoro-tekniikka ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-tekniikka",
    name: "Pomodoro-tekniikka",
    blurb: "Ilmainen pomodoro ajastin netissä ja miten tekniikka toimii: vaiheet, opiskelu, taukotutkimus.",
    title: "Pomodoro-tekniikka: pomodoro ajastin netissä ja opas",
    description:
      "Ilmainen pomodoro ajastin ilman rekisteröitymistä: 25 minuuttia työtä, 5 minuuttia taukoa, pitkä tauko 4 kierroksen jälkeen. Näin pomodoro-tekniikka toimii.",
    h1: "Pomodoro-tekniikka ja pomodoro ajastin",
    cluster: "pomodoro-tekniikka · pomodoro ajastin · pomodoro-menetelmä · opiskelu",
    lead:
      "Paina ”Aloita” ja tee 25 minuuttia yhtä asiaa. Kun ajastin soi: 5 minuuttia taukoa. Neljän kierroksen jälkeen tauko on pidempi. Siinä on koko menetelmä; alla oleva ajastin laskee puolestasi, ilmaiseksi ja ilman rekisteröitymistä.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Menetelmä** jakaa työn **25 minuutin jaksoihin** (”pomodoroihin”), joiden välissä on **5 minuutin tauot** ja joka neljännen jälkeen **15–30 minuutin tauko**.",
      "**Francesco Cirillo** keksi sen 1980-luvun lopulla: opiskelijana hän otti lukemisestaan aikaa tomaatin muotoisella munakellolla.",
      "Se toimii erityisesti näin: aloittaminen helpottuu, tarkkaavaisuus suojautuu paremmin häiriöiltä ja tauot tulevat ennen uupumista.",
      "Suoraa tutkimusta menetelmästä on vähän, mutta taukotutkimus tukee ajatusta: lyhyet, suunnitellut tauot auttavat pitämään tarkkaavaisuuden ja väsymään vähemmän.",
      "25 minuuttia on lähtökohta, ei sääntö. Ajat muutat ajastimen asetuksista.",
    ],
    sections: [
      {
        id: "mita-on",
        h2: "Mikä on pomodoro-tekniikka?",
        blocks: [
          {
            t: "p",
            text: "Pomodoro-tekniikka on **ajanhallinnan menetelmä**, joka perustuu lyhyisiin keskittyneen työn jaksoihin ja ajastimeen. Epämääräisen ”koko päivä raportille” sijaan annat yhden yksinkertaisen lupauksen: 25 minuuttia, ja vain tämä tehtävä.",
          },
          {
            t: "steps",
            items: [
              { title: "Valitse tehtävä", text: "Päätä, mihin tämä pomodoro käytetään. Yksi asia, tarpeeksi pieni aloitettavaksi heti." },
              { title: "Tee töitä 25 minuuttia", text: "Käynnistä ajastin, äläkä anna minkään keskeyttää ennen kuin se soi. Jos mieleen tulee jotain muuta, kirjoita se ylös ja palaa tehtävään." },
              { title: "5 minuuttia taukoa", text: "Nouse ylös, venyttele, katso ikkunasta, juo lasi vettä. Mieluiten pois näytön ääreltä." },
              { title: "Joka neljännen pomodoron jälkeen pitkä tauko", text: "15–30 minuuttia. Sitten uusi kierros." },
            ],
          },
          { t: "h3", text: "Miksi sitä kutsutaan pomodoro-menetelmäksi?" },
          {
            t: "p",
            text: "Pomodoro on italiaa ja tarkoittaa **tomaattia**. Francesco Cirillo keksi menetelmän 1980-luvun lopulla opiskelijana Italiassa. Saadakseen itsensä lukemaan läksyjä hän väänsi tomaatin muotoisen munakellon käyntiin ja lupasi itselleen, ettei anna minkään häiritä ennen kuin se soi. Nimi jäi sekä menetelmälle että jokaiselle 25 minuutin jaksolle, ja siksi koko maailma sanoo ”pomodoro” italiaksi.",
          },
        ],
      },
      {
        id: "ajastin",
        h2: "Näin käytät pomodoro ajastinta",
        blocks: [
          {
            t: "ul",
            items: [
              "**Aloita / Tauko** käynnistää nykyisen jakson. Aika näkyy myös selaimen välilehdellä, joten voit siirtyä työikkunaasi.",
              "**Ohita** siirtyy seuraavaan jaksoon, **Nollaa** aloittaa nykyisen alusta.",
              "**Asetuksissa** muutat työn, lyhyen ja pitkän tauon pituuden sekä pomodorojen määrän ennen pitkää taukoa (esimerkiksi 50/10).",
              "Jakson lopussa kuuluu rauhallinen merkkiääni. Kellon alla olevat pisteet näyttävät, missä kohtaa kierrosta olet, laskuri päivän pomodorot.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Välilehti saa olla taustalla: ajastin laskee päättymishetkestä eikä askelin, joten se ei jätätä silloinkaan, kun välilehti on piilossa.",
          },
        ],
      },
      {
        id: "miksi-toimii",
        h2: "Miksi pomodoro-tekniikka toimii",
        blocks: [
          {
            t: "p",
            text: "Tutkimusta itse menetelmästä on yllättävän vähän. Jokainen osa kuitenkin tarttuu tunnettuun tarkkaavaisuuden ongelmaan: siksi sitä pidetään usein yksinkertaisena keinona vitkuttelua vastaan.",
          },
          {
            t: "table",
            head: ["Ongelma", "Mitä menetelmä tekee"],
            rows: [
              ["Ison tehtävän aloittaminen on vaikeaa", "25 minuuttia on pieni, konkreettinen lupaus; aloittaminen on helpompaa kuin ”raportin valmiiksi saaminen”."],
              ["Jatkuvat keskeytykset", "Häiritsevän asian kirjoitat ylös myöhemmäksi sen sijaan, että tekisit sen heti: tarkkaavaisuus pysyy yhdessä tehtävässä."],
              ["Tarkkaavaisuus heikkenee ajan myötä", "Tauot tulevat suunnitellusti, ennen kuin olet loppu, eivät vasta jälkeenpäin."],
              ["Tehtävästä toiseen hyppiminen", "Yksi tehtävä pomodoroa kohden: vähemmän kalliita vaihtoja. Jokainen vaihto pakottaa [työmuistin](/artikkelit/tyomuisti) lataamaan tehtävän uudelleen."],
              ["Aika kuluu huomaamatta", "Pomodorojen määrä näyttää, kauanko asiat oikeasti vievät, ja suunnittelu helpottuu."],
            ],
          },
          { t: "h3", text: "Mitä taukotutkimus sanoo" },
          {
            t: "p",
            text: "Vuoden 2011 tutkimuksessa Atsunori Ariga ja Alejandro Lleras antoivat ryhmälle ihmisiä yksitoikkoisen 50 minuutin tehtävän, joka vaati jatkuvaa tarkkaavaisuutta. Tavallisesti suoritus heikkenee tällaisen jakson aikana. Niillä, jotka vaihtoivat kahdesti välissä lyhyesti toiseen tehtävään, **se ei heikentynyt**. Tekijöiden selitys: lyhyt tauko antaa aivojen ”käynnistää” tavoitteen uudelleen, eikä tarkkaavaisuus kulu loppuun.",
          },
          {
            t: "p",
            text: "Vuoden 2023 tutkimuksessa Felicitas Biwer kollegoineen vertasi **kiinteitä taukoja**, kuten tässä menetelmässä, taukoihin, joita opiskelijat pitivät halutessaan. Niillä opiskelijat raportoivat **vähemmän väsymystä, enemmän keskittymistä ja enemmän motivaatiota**, ja he saivat tehtyä suunnilleen saman verran.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Aineisto tukee siis yleistä ajatusta, lyhyitä ja säännöllisiä taukoja, ei tarkkoja lukuja. Minuutilla 25 ei tapahdu mitään maagista.",
          },
        ],
      },
      {
        id: "opiskelu",
        h2: "Pomodoro-tekniikka opiskelussa",
        blocks: [
          {
            t: "p",
            text: "Miten läksyjä luetaan pomodoro-menetelmällä? Ensimmäiset kokeilijat olivat opiskelijoita, ja se sopii opiskeluun hyvin: istut pitkään, kaikki häiritsee ja vaikeinta on päästä alkuun. Emme lupaa, että ”opit kaksi kertaa nopeammin”: menetelmä ei nopeuta ymmärtämistä, mutta auttaa aloittamaan useammin ja harhailemaan vähemmän.",
          },
          {
            t: "ul",
            items: [
              "**Suunnittele pomodoroina:** ”kaksi pomodoroa kolmanteen lukuun, yksi tehtäviin” on helpompi pitää kuin ”lue biologiaa”.",
              "**Vähintään yksi pomodoro itsesi kuulusteluun.** Kysymyksiin vastaaminen muistista auttaa muistia enemmän kuin uudelleen lukeminen.",
              "**Lepää tauolla kunnolla.** Puhelimen syöte on aivoille myös työtä; lyhyt kävely tai lasi vettä ”käynnistää” paremmin.",
              "**Hajauta aineen pomodorot muutamalle päivälle** sen sijaan, että ahtaisit ne yhteen iltaan.",
              "**Puhelin toiseen huoneeseen** 25 minuutiksi. Yksinkertaisin häiriöitä vastaan toimiva sääntö.",
            ],
          },
          {
            t: "p",
            text: "Montako pomodoroa päivässä? Kiinteää lukua ei ole: moni tekee 6–10 päivässä ajatustyössä, mutta aloita muutamalla ja katso, montako jaksat ilman että laatu kärsii.",
          },
        ],
      },
      {
        id: "tyossa",
        h2: "Pomodoro töissä",
        blocks: [
          {
            t: "p",
            text: "Töissä keskeytykset ovat suurin vihollinen: viestit, puhelut, ”vain nopea kysymys”. Käynnissä oleva pomodoro on oikeutettu syy vastata hieman myöhemmin.",
          },
          {
            t: "compare",
            good: {
              title: "Sopii",
              items: [
                "Tekstit, koodi, analyysit, suunnittelu: syvää työtä yhden tehtävän parissa.",
                "Asiat, joita lykkäät jatkuvasti.",
                "Pikkuasiat koottuna: yksi pomodoro kaikille sähköposteille.",
              ],
            },
            bad: {
              title: "Ei sovi",
              items: [
                "Työ, joka koostuu keskeytyksistä (asiakaspalvelu, päivystys).",
                "Tunnin tai pidempään kestävä syvä työ: pidempi jakso voi sopia paremmin.",
                "Kokoukset ja tiimityö.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro vai aikablokit kalenterissa? Toinen ei sulje toista pois. Blokit päättävät, **mitä** teet minäkin päivän osana, pomodorot **miten** työskentelet blokin sisällä.",
          },
        ],
      },
      {
        id: "virheet",
        h2: "Tyypilliset virheet ja tekniikan mukauttaminen",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Pitää olla tasan 25 minuuttia.", fact: "25/5 on Cirillon oletus. Monelle sopii paremmin 50/10 tai 15/3. Tärkeää on kiinteä jakso ja oikea tauko." },
              { myth: "Tauon ohittaminen säästää aikaa.", fact: "Tauot kuuluvat menetelmään. Ilman niitä tarkkaavaisuus sumenee jo toisella tunnilla." },
              { myth: "Keskeytetty pomodoro lasketaan myös.", fact: "Alkuperäisessä menetelmässä keskeytettyä pomodoroa ei lasketa: aloitat alusta. Laskuri näyttää todellisen keskittymisaikasi." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Jotkut kysyvät, auttaako tekniikka ADHD:ssa. Moni kokee ajastetut jaksot hyviksi, mutta ADHD:ta koskevat kysymykset kannattaa ottaa puheeksi lääkärin tai psykologin kanssa.",
          },
          {
            t: "cta",
            href: "/kognitiiviset-testit/schulten-taulukko",
            title: "Lämmittele tarkkaavaisuus",
            text: "Minuutti Schulten taulukon parissa on hyvä tapa päästä työvireeseen ennen ensimmäistä pomodoroa.",
            button: "Schulten taulukkoon",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mikä on pomodoro-menetelmä?",
        a: "Toinen nimi samalle asialle: tee 25 minuuttia yhtä tehtävää, pidä 5 minuuttia taukoa ja neljän kierroksen jälkeen pitkä tauko. Molempia nimiä käytetään suomeksi.",
      },
      {
        q: "Miksi juuri 25 minuuttia?",
        a: "Niin Francesco Cirillo päätti: tarpeeksi pitkä edistymiseen, tarpeeksi lyhyt, jotta aloittaminen on helppoa. Tutkimusta siitä, että 25 minuuttia olisi ihanteellinen, ei ole: sovita pituus itsellesi.",
      },
      {
        q: "Miten pomodoro-tekniikkaa käytetään opiskelussa?",
        a: "Suunnittele luku pomodoroina, käytä vähintään yksi jakso itsesi kuulusteluun, lepää tauoilla ilman puhelinta ja hajauta saman aineen pomodorot useammalle päivälle.",
      },
      {
        q: "Montako pomodoroa päivässä?",
        a: "Kiinteää lukua ei ole. Moni yltää 6–10 pomodoroon päivässä ajatustyössä; aloita muutamalla ja katso, montako jaksat ilman että laatu kärsii.",
      },
      {
        q: "Mitä 5 minuutin tauolla tehdään?",
        a: "Sitä, mikä palauttaa tarkkaavaisuuden: nouse ylös, venyttele, kävele vähän, juo vettä, katso kauas. Uuden tehtävän aloittaminen tai viesteihin uppoutuminen ei ole hyvä idea.",
      },
      {
        q: "Mitä tehdä, jos pomodoro keskeytyy?",
        a: "Jos asia voi odottaa, kirjoita se ylös ja palaa tehtävään. Muuten pysäytä pomodoro, hoida asia ja aloita uusi.",
      },
      {
        q: "Toimiiko tämä pomodoro ajastin ilman internetiä?",
        a: "Kyllä. Kun sivu on kerran auki, se toimii selaimen välilehdessä ilman tiliä. Asetukset ja päivän laskuri jäävät selaimeesi.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/kognitiiviset-testit/schulten-taulukko", title: "Schulten taulukko", body: "Etsi luvut järjestyksessä siirtämättä katsetta keskeltä." },
      { href: "/aivojumppa/bourdonin-testi", title: "Bourdonin testi", body: "Etsi ja laske kohteet: kestävän tarkkaavaisuuden klassikko." },
      { href: "/artikkelit/tyomuisti", title: "Työmuisti", body: "Miksi tehtävästä toiseen hyppiminen syö tarkkaavaisuutta." },
    ],
    published: "2026-12-03",
  },
];
