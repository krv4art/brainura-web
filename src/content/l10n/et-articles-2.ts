// Eestikeelsed artiklid, teine osa (04.12.2026): töömälu, Dunningi-Krugeri efekt, pomodoro tehnika.
// Tuumad — docs/growth/seo/pages/learn/<key>.et.md. Faktid ja allikad nagu EN-is. Pöördumine «sa».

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

export const ET_ARTICLES_2: Article[] = [
  // ───────────────────────── Töömälu ─────────────────────────
  {
    key: "working-memory",
    slug: "toomalu",
    name: "Töömälu",
    blurb: "Mis on töömälu, kuidas seda seletab Baddeley mudel ja kui palju sinna mahub.",
    title: "Töömälu: mis see on, kuidas toimib, kas seda saab treenida",
    description:
      "Töömälu on mõtlemise märkmik: hoiad mõnda asja mõne sekundi ja töötad nendega. Baddeley mudel, töömälu maht ja erinevus lühimälust.",
    h1: "Töömälu: mis see on ja kuidas see toimib",
    cluster: "töömälu · lühimälu · Baddeley mudel",
    lead:
      "Töömälu on väike laud peas, millel hoiad infot mõne sekundi, kuni sellega midagi teed: arvutad peast, järgid navigaatori juhiseid, ei kaota vestluse lõnga. Sinna mahub vähe, kuid selle kaudu käib peaaegu kõik, millest mõtled.",
    takeaways: [
      "**See süsteem** hoiab mõne sekundi väikest hulka infot ja laseb sellega töötada. Lühimälu ainult hoiab; töömälu hoiab ja töötleb.",
      "Tuntuim seletus on **Baddeley ja Hitchi mudel**: „tsentraalne täidesaatja“ juhib tähelepanu, kaks eraldi hoidlat säilitavad helisid ja sõnu ning pilte ja kohti, episoodiline puhver seob selle kõik kokku.",
      "Maht on väike: klassikaline arv on **7 ± 2** elementi, uuemad uuringud räägivad **umbes 4** tähenduslikust ühikust.",
      "Selliste ülesannete treenimine parandab just neid ülesandeid. Tõendeid, et see tõstab intelligentsust või õppetulemusi, peaaegu pole.",
      "Tahad seda enda peal proovida? Režiim „numbrid tagurpidi“ [mälutestis](/kognitiivsed-testid/malutest) on selleks mõeldud klassikaline ülesanne.",
    ],
    sections: [
      {
        id: "mis-see-on",
        h2: "Mis on töömälu? Lihtsalt",
        blocks: [
          {
            t: "p",
            text: "See on mälu osa, millega mõtled. Loed selle lause lõpuni ja tead ikka, kuidas see algas: see on töötav mälu. Kuuled telefoninumbrit ja hoiad seda peas, kuni selle valid: ka see on tema.",
          },
          {
            t: "p",
            text: "Mõiste tänapäevases tähenduses tõid 1974. aastal sisse Briti psühholoogid **Alan Baddeley ja Graham Hitch**. Nende mõte: aju ei hoia asju ainult lühiajaliselt, vaid hoiab infot ka „sisselülitatuna“, et saaksime teha järeldusi, mõista ja õppida. Seepärast võrreldakse seda sageli **märkmiku** või **tööpinnaga**.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Pole arvutist",
            text: "Seda mõistet otsides hüppab sageli esile arvuti RAM ehk muutmälu. Võrdlus sobib ainult kujundina: inimese mälu pole kindla gigabaitide arvuga koht ja seda ei saa „juurde osta“.",
          },
          { t: "h3", text: "Näited igapäevaelust" },
          {
            t: "ul",
            items: [
              "**Peast arvutamine:** et korrutada 17 neljaga, hoiad 40 ja liidad 28.",
              "**Retsept:** hoida meeles „kaks muna, vahusta, siis jahu“, kui käed on hõivatud.",
              "**Tee:** „teisest vasakule, apteegi juures paremale“ – ja mitte unustada apteegini.",
              "**Vestlus:** hoida meeles vestluskaaslase küsimust, kuni ta lause lõpetab.",
              "**Lugemine:** jälgida pikka keerulist lauset ja siduda lõpp algusega.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Kõigil näidetel on ühine see, et infot on vaja **sekundeid või minuteid**, siis võib selle lahti lasta. Mida on vaja nädala pärast, see peab jõudma pikaajalisse mällu.",
          },
        ],
      },
      {
        id: "baddeley-mudel",
        h2: "Kuidas see on üles ehitatud: Baddeley mudel",
        blocks: [
          {
            t: "p",
            text: "1974. aasta mudel jagab süsteemi juhtivaks osaks ja kaheks hoidlaks. 2000. aastal lisas Baddeley neljanda komponendi – episoodilise puhvri. Seni on see psühholoogia õpikute tuntuim mudel ja sellest tuleneb tavaline seletus, miks maht on nii piiratud.",
          },
          {
            t: "table",
            caption: "Baddeley mudeli neli komponenti",
            head: ["Komponent", "Mida teeb", "Näide"],
            rows: [
              ["Tsentraalne täidesaatja", "Juhib tähelepanu, vahetab ülesandeid, otsustab, mis jõuab hoidlatesse. Ise ei hoia peaaegu midagi.", "Otsustada mitte kuulata raadiot, kui arvutad jääki"],
              ["Fonoloogiline silmus", "Hoiab mõne sekundi helisid ja sõnu ning uuendab neid mõttes kordamisega (sisehääl).", "Sosistada endale telefoninumbrit"],
              ["Visuaal-ruumiline visandiplokk", "Hoiab pilte, kujusid ja kohti: visuaalset ja ruumilist mälu.", "Kujutleda, kus auto seisab, või pöörata kujundit peas"],
              ["Episoodiline puhver (alates 2000)", "Seob heli, pildi ja tähenduse üheks episoodiks ning on sild pikaajalise mäluni.", "Meenutada lühikest stseeni: kes, kus ja mida ütles"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Baddeley mudeli skeem: üleval tsentraalne täidesaatja, selle all fonoloogiline silmus, episoodiline puhver ja visuaal-ruumiline visandiplokk, all pikaajaline mälu",
            caption: "Baddeley mitmekomponendiline mudel (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с эстонскими подписями: «Tsentraalne täidesaatja» сверху; «Fonoloogiline silmus», «Episoodiline puhver», «Visuaal-ruumiline visandiplokk» в ряд; полоса «Pikaajaline mälu» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Miks selline jaotus? Sest osad segavad üksteist erinevalt. Kes kordab valjusti üht sõna, jätab sõnade loendi meelde palju halvemini, mustri aga peaaegu sama hästi. Silmadega liikuva punkti jälgimine segab vastupidi rohkem ruumilist kui sõnalist mälu. Järeldus: **sõnalisel** ja **visuaal-ruumilisel** materjalil on kummalgi oma hoidla ja ühine „juht“ nende kohal.",
          },
        ],
      },
      {
        id: "luhimalu",
        h2: "Lühimälu ja töömälu: erinevus",
        blocks: [
          {
            t: "p",
            text: "Neid mäluliike aetakse sageli segi. Need kattuvad, kuid pole üks ja sama. Lühimälu on **hoidmiseks**, töömälu **hoidmiseks ja töötlemiseks**, pikaajaline mälu **säilitamiseks**.",
          },
          {
            t: "table",
            head: ["", "Lühimälu", "Töömälu", "Pikaajaline mälu"],
            rows: [
              ["Mida teeb", "Hoiab lühidalt", "Hoiab ja töötleb", "Säilitab hilisemaks"],
              ["Kui kaua", "Sekundid", "Sekundid, kuni infot hoiad", "Minutitest kogu eluni"],
              ["Kui palju mahub", "Vähe elemente", "Vähe elemente (umbes 4 ühikut)", "Praktilist piiri pole leitud"],
              ["Tüüpiline ülesanne", "Korrata 7 numbrit nii, nagu need öeldi", "Korrata 7 numbrit tagurpidi", "Meenutada, mida eile hommikusöögiks sõid"],
            ],
            note: "Paljud teadlased peavad lühimälu mitte eraldi süsteemiks, vaid töömälu „hoiuosaks“.",
          },
          {
            t: "cta",
            href: "/kognitiivsed-testid/malutest",
            title: "Järjest või tagurpidi: proovi mõlemat režiimi",
            text: "Mälutestis on numbrid, numbrid tagurpidi (just see „märkmik“) ja tabel (ruum). Kaks minutit, ilma registreerimiseta.",
            button: "Mälutesti juurde",
          },
        ],
      },
      {
        id: "maht",
        h2: "Töömälu maht: kui palju lauale mahub",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elementi – George Milleri klassikaline hinnang (1956)" },
              { value: "≈ 4", label: "ühikut – Nelson Cowani hinnang (2001)" },
            ],
          },
          {
            t: "p",
            text: "1956. aastal märkas George Miller, et inimesed hoiavad umbes **seitset** elementi, pluss-miinus kaks: numbreid, tähti või sõnu. „Maagilisest arvust seitse“ sai üks psühholoogia enim tsiteeritud ideid.",
          },
          {
            t: "p",
            text: "Hiljem selgus, et seitse on helde. Kui elemente ei saa mõttes korrata ega suuremateks tervikuteks liita, on piir lähemal **kolmele kuni viiele ühikule**; Nelson Cowan võttis selle kokku: umbes neli. Ühik on mis tahes tuttav asi: E-R-R-E-T-V on kuus tähte, aga ainult kaks ühikut, kui loed neid kui ERR ja ETV.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Miks rühmitamine aitab",
            text: "Telefoni- ja kaardinumbreid ei trükita asjata rühmadena. Pika rea jagamine tuttavateks tükkideks on lihtsaim viis samale väikesele lauale rohkem mahutada.",
          },
          {
            t: "p",
            text: "Kui kaua info püsib? Kordamiseta **mõne sekundi**: niipea kui tähelepanu kõrvale kaldub, sisu kustub või selle tõrjub välja uus. Kuni kordad, see püsib.",
          },
        ],
      },
      {
        id: "treenimine",
        h2: "Kas töömälu saab treenida? Ja kuidas?",
        blocks: [
          {
            t: "p",
            text: "Siin lähevad populaarsed artiklid ja uuringud lahku. Kes treenib selliseid ülesandeid, parandab kindlalt tulemust **just neis**. Kas kasu kandub üle millelegi muule, on lahtine küsimus.",
          },
          {
            t: "compare",
            good: {
              title: "Mida andmed kinnitavad",
              items: [
                "Treening parandab tulemust treenitud ja väga sarnastes ülesannetes (lähiülekanne).",
                "Võtted aitavad kohe: rühmitada, mõttes korrata, üles kirjutada.",
                "Aitab koormuse vähendamine: vähem ülesandeid võitleb tähelepanu pärast, rohkem ruumi olulisele.",
              ],
            },
            bad: {
              title: "Mida ei kinnita",
              items: [
                "Et selline treening tõstab intelligentsust.",
                "Et see parandab kindlalt lugemist, matemaatikat või hindeid (kaugülekanne).",
                "Et mõju püsib kaua pärast treeningu lõppu.",
              ],
            },
          },
          {
            t: "p",
            text: "Kaks Monica Melby-Lervågi ja kolleegide metaanalüüsi võtsid kokku kümneid treeninguuringuid. Need leidsid lühiajalise edu sarnastes ülesannetes, kuid mitte mingit veenvat kasu intelligentsusele ja teistele „kaugülekande“ oskustele. See ühtib laiema aruteluga sellest, [kuidas mälu parandada ja kas ajumängud aitavad](/artiklid/kuidas-malu-parandada).",
          },
          { t: "h3", text: "Kuidas elada väikese „lauaga“" },
          {
            t: "steps",
            items: [
              { title: "Kirjuta üles", text: "Nimekirjad, märkmed ja visandid tõstavad info peast välja ja vabastavad ruumi mõtlemiseks." },
              { title: "Rühmita", text: "Liida arvud, sammud ja ideed mõneks tähenduslikuks ühikuks, mitte paljudeks pisikesteks." },
              { title: "Üks asi korraga", text: "Pärast iga vahetust peab tsentraalne täidesaatja ülesande uuesti „laadima“. Aitavad keskendunud töö plokid, näiteks [pomodoro tehnika](/artiklid/pomodoro-tehnika)." },
              { title: "Korda mõttes", text: "Peas kordamine hoiab fonoloogilise silmuse „värskena“ need mõned vajalikud sekundid." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Aastatega see vähehaaval muutub, väsimus ja stress aga nõrgestavad seda ajutiselt. Kui mäluraskused segavad igapäevaelu, pea nõu arstiga: mängud ja testid seda ei asenda.",
          },
        ],
      },
      {
        id: "harjutused",
        h2: "Harjutused: proovi oma „laua“ piire",
        blocks: [
          {
            t: "p",
            text: "Harjutused ei ehita aju ümber, kuid lasevad tunda, kui väike see laud on, ja treenivad keskendumist. Igaüks kestab mõne minuti.",
          },
          {
            t: "ul",
            items: [
              "**Numbrid tagurpidi:** vaata numbririda ja kirjuta see ümberpööratud järjekorras. [Mälutestis](/kognitiivsed-testid/malutest) vali režiim „tagurpidi“.",
              "**Kohad tabelis:** jäta meelde, millised ruudud süttisid ja mis järjekorras. Seda teeb sama testi tabelirežiim ja samal ideel põhineb mäng „Mälumaatriks“ rakenduses Brainura.",
              "**Nähtamatu objekt:** mängus „Kärbes“ jälgid liikumisi kujutluses, kuigi neid ei näe.",
              "**Hoida reeglit segajate vastu:** [Stroopi testis](/kognitiivsed-testid/stroopi-test) tuleb nimetada värv, kui sõna tükib end lugema.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mis on töömälu lihtsate sõnadega?",
        a: "Märkmik peas: mõned asjad, mida just praegu hoiad, et neid kasutada, näiteks arv, mida liidad, või tee, mida mööda lähed.",
      },
      {
        q: "Kas see on sama mis lühimälu?",
        a: "Mitte päris. Lühimälu hoiab infot lühidalt, töömälu hoiab seda ja laseb sellega töötada. Paljud teadlased peavad esimest teise osaks.",
      },
      {
        q: "Milline on normaalne töömälu maht?",
        a: "Enamikule täiskasvanutele mahub umbes neli tähenduslikku ühikut, kui mõttes korrata või rühmitada ei saa. Vana „seitse pluss-miinus kaks“ on liiga palju. Tagurpidi kordab enamik täiskasvanuid 4–6 numbrit.",
      },
      {
        q: "Mida see ütleb intelligentsuse kohta?",
        a: "Need on seotud: suurema töömäluga inimesed saavad keskmiselt ka intelligentsustestides kõrgemaid tulemusi. Kuid metaanalüüside järgi selliste ülesannete treening intelligentsust ei tõsta.",
      },
      {
        q: "Kas seda saab treenida?",
        a: "Konkreetsetes ülesannetes jah: treenides tulemus kasvab. Et see tõstaks intelligentsust või õppetulemusi, metaanalüüsid peaaegu ei leia. Igapäevaelus aitab rohkem üles kirjutada, rühmitada ja teha üht asja korraga.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/kognitiivsed-testid/malutest", title: "Mälutest", body: "Numbrid, numbrid tagurpidi ja tabel: saa teada oma mälumaht." },
      { href: "/artiklid/kuidas-malu-parandada", title: "Kuidas mälu parandada", body: "Mida ajutreeningu uuringud tegelikult näitavad." },
      { href: "/artiklid/pomodoro-tehnika", title: "Pomodoro tehnika", body: "Taimer ja keskendunud töö plokid: vähem ülesannete vahetamist." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Dunningi-Krugeri efekt ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunningi-krugeri-efekt",
    name: "Dunningi-Krugeri efekt",
    blurb: "Miks algajad on sageli liiga enesekindlad ja miks mõned teadlased peavad efekti statistikatrikiks.",
    title: "Dunningi-Krugeri efekt: selgitus, graafik, kriitika",
    description:
      "Dunningi-Krugeri efekt lihtsalt: 1999. aasta uuring, päris graafik versus „rumaluse tipp“, kriitika ja minitest, mida saad ise teha.",
    h1: "Dunningi-Krugeri efekt: mis see on ja kas see on päriselt olemas",
    cluster: "Dunningi-Krugeri efekt · Dunning Kruger · enesehinnang",
    lead:
      "Dunningi-Krugeri efekt (ka Dunning-Krugeri efekt, inglise keeles Dunning-Kruger effect) kirjeldab tähelepanekut, et inimesed, kelle tulemused mingis ülesandes on nõrgimad, hindavad neid sageli üle, parimad aga hindavad end veidi alla. David Dunning ja Justin Kruger kirjeldasid seda 1999. aasta uuringus; see on korraga väga kuulus ja väga vaieldav.",
    takeaways: [
      "Lihtsalt: **mida vähem millestki tead, seda halvemini näed, kui vähe tead**, sest hindad oma sooritust sama oskusega, millega seda teed.",
      "1999. aasta uuringus oli nõrgim veerand keskmiselt umbes **12. protsentiilil**, hindas end aga umbes **62.** protsentiilile.",
      "Kuulus kõver „**rumaluse tipu**“ ja „meeleheite oruga“ **ei pärine uuringust**. Päris graafik on lihtsam.",
      "Mõned teadlased peavad nähtust **peamiselt statistiliseks artefaktiks**, teised leiavad päris, kuid väiksema efekti. Ühes ollakse üksmeelel: tavaliselt seda liialdatakse.",
      "Proovi [allpool olevat minitesti](#enesehinnang): hinda kõigepealt tulemust, siis võrdle.",
    ],
    sections: [
      {
        id: "mis-see-on",
        h2: "Mis on Dunningi-Krugeri efekt? Lihtsalt",
        blocks: [
          {
            t: "p",
            text: "Lihtsalt öeldes on see **enesehinnangu moonutus**, enese ülehindamise eriline vorm. Kellel oskusest puudu jääb, see hindab oma tulemust sageli keskmisest kõrgemaks. Autorid seletasid seda „kahekordse kohmakusega“: teadmised, mida on vaja ülesande hästi tegemiseks, on samad, mida on vaja märkamaks, et teed seda halvasti.",
          },
          {
            t: "p",
            text: "See pole intelligentsusest üldiselt ega „rumalatest, kes peavad end tarkadeks“. Igaüks meist on paljudes valdkondades algaja. Nähtus kirjeldab, kuidas igaüks võib enda suhtes eksida seal, kus kogemust on vähe. Edasi – ka sellest, mida sellega peale hakata.",
          },
          {
            t: "quote",
            text: "Teadmatus tekitab sagedamini enesekindlust kui teadmine.",
            cite: "Charles Darwin, „Inimese põlvnemine“ (1871): selle lausega algab Krugeri ja Dunningi artikkel",
          },
          { t: "h3", text: "Näited elust" },
          {
            t: "ul",
            items: [
              "**Uus autojuht** tunneb end mõne nädala pärast üsna kindlalt: ta pole veel sattunud olukordadesse, mis näitaksid vastupidist.",
              "**Äsja male selgeks saanud inimene** võidab sõpru ja ootab võite klubis, kus selgub, kui palju on veel nägemata.",
              "**Esimesel kuul uuel töökohal** tundub oma aruanne suurepärane; kogenud kolleeg näeb auke, mida uustulnuk veel näha ei saanud.",
              "**Teine pool:** eksperdile tundub ülesanne kõigile lihtne, seega paigutab ta end ainult veidi keskmisest kõrgemale.",
            ],
          },
        ],
      },
      {
        id: "uuring",
        h2: "Kust see pärineb: 1999. aasta uuring",
        blocks: [
          {
            t: "p",
            text: "1999. aastal avaldasid Justin Kruger ja David Dunning Cornelli ülikoolist artikli „Unskilled and Unaware of It“ („Oskamatud ja ei tea seda“). Neljas uuringus lahendasid üliõpilased **huumori, loogika ja inglise keele grammatika** teste ning hindasid seejärel, kuidas neil teistega võrreldes läks.",
          },
          {
            t: "p",
            text: "Dunningi sõnul tekkis idee 1995. aasta uudisest: pangaröövel määris näo sidrunimahlaga, olles veendunud, et kaamerad teda ei näe. Lugu on värvikas, aga uuring puudutab tavalisi üliõpilasi ja tavalisi teste.",
          },
          {
            t: "bars",
            title: "Nõrgim veerand Krugeri ja Dunningi uuringus (1999)",
            unit: "protsentiil",
            items: [
              { label: "Nende tegelik tulemus", value: 12 },
              { label: "Kuhu nad end paigutasid", value: 62, highlight: true },
            ],
            note: "Uuringute keskmine, nagu artikli kokkuvõttes märgitud. Parimad hindasid oma kohta vastupidi veidi alla.",
          },
          {
            t: "p",
            text: "Ühes katses parandas lühike loogikaõpe nõrgimatel osalejatel nii tulemust kui ka enesehinnangu täpsust. See on autorite peamine argument, et ülehindamine tuleneb oskuse puudumisest, mitte soovist parem välja näha.",
          },
        ],
      },
      {
        id: "graafik",
        h2: "Dunningi-Krugeri efekti graafik: päris ja „rumaluse tipp“",
        blocks: [
          {
            t: "p",
            text: "Otsides graafikut „Dunning Kruger“, leiad muljetavaldava kõvera: enesekindlus sööstab „rumaluse tippu“, kukub „meeleheite orgu“ ja tõuseb aeglaselt meisterlikkuseni. Ilus õppimise illustratsioon, kuid **uuring leidis midagi muud**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Uuring näitas, et enesekindlus kasvab alguses järsult ja kukub siis kokku.",
                fact: "Igaüht mõõdeti üks kord. Graafikul on kaks joont üle nelja oskusrühma: tegelik tulemus tõuseb järsult, enesehinnang laugelt. Jooned ristuvad; pole ei tippu ega orgu.",
              },
              {
                myth: "Algajad peavad end paremaks kui eksperdid.",
                fact: "Nõrgimad paigutasid end keskmisest kõrgemale, kuid siiski madalamale kui tugevaimad.",
              },
              {
                myth: "Nähtus tõestab, et enesekindlad inimesed on ebakompetentsed.",
                fact: "See kirjeldab suundumust rühmades, mitte reeglit üksikisikute kohta. Paljud enesekindlad inimesed on kompetentsed ja paljud algajad tagasihoidlikud.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Kaks joont üle nelja kvartiili: tegelik protsentiil tõuseb järsult umbes 12-st 86-ni, enesehinnang laugelt umbes 60-st 75-ni",
            caption: "Algse graafiku kuju: tegelik tulemus ja enesehinnang oskusveerandite kaupa.",
            brief: "Тот же график, что в EN, с эстонскими подписями: ось X — «Nõrgim veerand», «2.», «3.», «Tugevaim veerand»; линии «Tegelik tulemus» и «Enesehinnang». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "olemas",
        h2: "Kas see nähtus on päriselt olemas?",
        blocks: [
          {
            t: "p",
            text: "See on kõige olulisem küsimus ja aus vastus oleks: **osaliselt ning see on väiksem, kui tavaliselt väidetakse**.",
          },
          { t: "h3", text: "Argument „peamiselt statistika“" },
          {
            t: "p",
            text: "2016. ja 2017. aastal kasutasid Edward Nuhfer ja kolleegid päris enesehinnangute asemel **juhuslikke arve**. 1999. aasta kombel kujutatuna andis puhas müra väga sarnase pildi: nõrk rühm „hindab üle“, tugev „hindab alla“. Piisab kahest tavalisest nähtusest: regressioonist keskmisele (äärmuslikud tulemused on osaliselt juhuslikud) ja peaaegu kõigi harjumusest paigutada end veidi keskmisest kõrgemale.",
          },
          {
            t: "p",
            text: "2020. aastal kontrollisid Gilles Gignac ja Marcin Zajenkowski hüpoteesi meetoditega, mis neist lõksudest mööda lähevad, kasutades intelligentsustestide andmeid. Nende järeldus: efekt on **suuresti** artefakt, päris osa on parimal juhul väike.",
          },
          { t: "h3", text: "Argument „midagi päris jääb alles“" },
          {
            t: "p",
            text: "2021. aastal kogusid Rachel Jansen, Anna Rafferty ja Tom Griffiths uusi grammatika- ja loogikatestide andmeid ning lõid mudeli, mis arvestab nii müra kui ka harjumust „olen keskmisest parem“. Neist kahest põhjusest ei piisanud: nõrgimad **arvestasid lisaks vähem signaale** selle kohta, kuidas neil läks. Seega pole Dunning Kruger ainult müra, kuid pole ka see hiiglaslik nähtus populaarsetest tekstidest.",
          },
          {
            t: "compare",
            good: {
              title: "Mis kinnitust leiab",
              items: [
                "Inimesed hindavad üldiselt oma tulemusi ebatäpselt.",
                "Nõrgimate enesehinnang on keskmiselt liiga kõrge.",
                "Tagasiside ja õppimine muudavad enesehinnangu täpsemaks.",
              ],
            },
            bad: {
              title: "Mis mitte",
              items: [
                "Muljetavaldav kõver „rumaluse tipuga“.",
                "Et kõige vähem kompetentsed on kõige enesekindlamad.",
                "Siltide kleepimine üksikutele inimestele.",
              ],
            },
          },
        ],
      },
      {
        id: "enesehinnang",
        h2: "Hinda oma võimeid: minitest",
        blocks: [
          {
            t: "p",
            text: "Rühma nähtust ühe inimese peal korrata ei saa, aga ideed tunda saab: mulje „läks hästi“ ei ühti alati tulemusega. Hinda juba enne esimest küsimust.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "toos",
        h2: "Enesehinnang töös: kuidas lõksu vältida",
        blocks: [
          {
            t: "p",
            text: "Kuidas mitte segi ajada enesekindlust ja kompetentsust? Tööintervjuudel ja töös otsime seda nähtust meelsasti teistest, kasulikum on aga iseendast. Kandidaatide või kolleegide enesehinnangut on parem võrrelda praktilise ülesandega kui nende kiiratava kindlusega: kindlus ja kompetentsus on seotud nõrgemalt, kui võiks arvata.",
          },
          {
            t: "steps",
            items: [
              { title: "Võrdle millegi välisega", text: "Arvud, tähtajad, teine arvamus. Kindlustunne on info, mitte tõend." },
              { title: "Küsi konkreetset tagasisidet", text: "„Mida sa muudaksid?“ annab rohkem kui „No, oli hea?“." },
              { title: "Kõigepealt alused, siis hinnang", text: "Juba lühike loogikaõpe muutis 1999. aastal osalejate enesehinnangu täpsemaks." },
              { title: "Pea meeles ka vastupidist lõksu", text: "Kompetentsed inimesed hindavad end sageli alla. Tunne, et edu pole teenitud, hoolimata headest tulemustest, on petturisündroom: teine nähtus." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "See on vaid üks mõtlemise pimetähnidest. Teist proovid [Stroopi testis](/kognitiivsed-testid/stroopi-test): teadmine triki kohta ei takista sõnal sind aeglustamast.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mida Dunningi-Krugeri efekt lihtsalt tähendab?",
        a: "Kes teab millestki veel vähe, see hindab end sageli üle, osaliselt seetõttu, et vigu märkad ainult sama oskusega, millega neid väldid.",
      },
      {
        q: "Mis on näide igapäevaelust?",
        a: "Uus autojuht, kes tunneb end mõne nädala pärast sõidumeistrina; male algaja, kes on klubis võidus kindel; uus kolleeg, kes on uhke aruande üle, mis on täis auke, mida ta veel ei näe. See on suundumus rühmades, mitte diagnoos ega põhjus siltideks.",
      },
      {
        q: "Kas Dunning Kruger on päriselt olemas?",
        a: "Osaliselt. Simulatsioonid näitavad, et klassikaline pilt tuleneb suuresti statistilisest mürast ja harjumusest paigutada end keskmisest kõrgemale. Mõned uuringud leiavad nõrgimate rühmas siiski väiksema päris efekti.",
      },
      {
        q: "Kas „rumaluse tipp“ on olemas?",
        a: "Ei. See on populaarne illustratsioon, mitte 1999. aasta uuringu tulemus: igaüht mõõdeti üks kord ja graafikul pole ei tippu ega orgu.",
      },
      {
        q: "Kas Dunningi-Krugeri sündroom on haigus?",
        a: "Ei. Sõna „sündroom“ kasutatakse populaarsetes tekstides, kuid see pole ei diagnoos ega häire: see on enesehinnangu suundumus, mida on täheldatud rühmades.",
      },
      {
        q: "Mida sellega teha?",
        a: "Võrrelda tunnet „läks hästi“ objektiivse tulemusega, küsida konkreetset tagasisidet ning õppida kõigepealt alused selgeks ja alles siis oma tööd hinnata.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/kognitiivsed-testid/stroopi-test", title: "Stroopi test", body: "Kuidas automaatne lugemine kavatsuse üle võidab." },
      { href: "/artiklid/kuidas-malu-parandada", title: "Kuidas mälu parandada", body: "Veel üks populaarne väide, võrreldud andmetega." },
      { href: "/artiklid/toomalu", title: "Töömälu", body: "Väike märkmik, mille kaudu käib iga mõte." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Pomodoro tehnika ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-tehnika",
    name: "Pomodoro tehnika",
    blurb: "Tasuta pomodoro taimer veebis ja kuidas tehnika toimib: sammud, õppimine, pauside uuringud.",
    title: "Pomodoro tehnika: pomodoro taimer veebis",
    description:
      "Tasuta pomodoro taimer ilma registreerimiseta: 25 minutit tööd, 5 minutit pausi, pärast 4 ringi pikk paus. Kuidas pomodoro tehnika toimib.",
    h1: "Pomodoro tehnika ja pomodoro taimer",
    cluster: "pomodoro tehnika · pomodoro taimer · ajaplaneerimine",
    lead:
      "Vajuta „Alusta“ ja pühenda 25 minutit ühele asjale. Kui taimer heliseb – 5 minutit pausi. Pärast nelja ringi on paus pikem. See ongi kogu pomodoro tehnika; allolev taimer loeb sinu eest, tasuta ja ilma registreerimiseta.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Meetod** jagab töö **25-minutilisteks plokkideks** („tomatiteks“) **viieminutiliste pausidega**, iga nelja ploki järel tuleb **15–30-minutiline paus**.",
      "Selle mõtles välja **Francesco Cirillo** 1980. aastate lõpus: õpingute ajal mõõtis ta õppimisaega tomatit meenutava köögitaimeriga.",
      "See toimib peamiselt nii: lihtsam alustada, tähelepanu on segajate eest paremini kaitstud ja pausid tulevad enne kurnatust.",
      "Otseseid uuringuid tehnika enda kohta on vähe, kuid pauside uuringud toetavad ideed: lühikesed planeeritud pausid aitavad tähelepanu hoida ja vähem väsida.",
      "25 minutit on lähtepunkt, mitte reegel. Kestust muudad taimeri seadetes.",
    ],
    sections: [
      {
        id: "mis-see-on",
        h2: "Mis on pomodoro tehnika",
        blocks: [
          {
            t: "p",
            text: "See on **ajaplaneerimise meetod**, mis põhineb lühikestel keskendunud töö plokkidel taimeriga. Ebamäärase „terve päev aruande jaoks“ asemel annad ühe lubaduse: 25 minutit ja ainult see ülesanne.",
          },
          {
            t: "steps",
            items: [
              { title: "Vali ülesanne", text: "Otsusta, millele see tomat on pühendatud. Üks asi, piisavalt väike, et saaksid kohe alustada." },
              { title: "Tööta 25 minutit", text: "Käivita taimer ja ära lase end segada, kuni see heliseb. Kui pähe tuleb midagi muud, kirjuta üles ja pöördu ülesande juurde tagasi." },
              { title: "5 minutit pausi", text: "Tõuse püsti, venita, vaata aknast välja, joo vett. Kõige parem – ekraanist eemal." },
              { title: "Iga nelja tomati järel – pikk paus", text: "15–30 minutit. Siis uus ring." },
            ],
          },
          { t: "h3", text: "Mida tähendab „pomodoro“?" },
          {
            t: "p",
            text: "Itaalia keeles tähendab pomodoro **tomatit**. Francesco Cirillo mõtles meetodi välja 1980. aastate lõpus Itaalias õppides. Et sundida end õppima, keeras ta üles tomatikujulise köögitaimeri ja lubas endale mitte alla anda, kuni see heliseb. Nimi jäi külge nii meetodile kui ka igale 25-minutilisele plokile, seega ütleb kogu maailm itaalia keeles „pomodoro“.",
          },
        ],
      },
      {
        id: "taimer",
        h2: "Kuidas pomodoro taimerit kasutada",
        blocks: [
          {
            t: "ul",
            items: [
              "**Alusta / Paus** käivitab praeguse ploki. Aeg on näha ka brauseri vahekaardil, seega võid minna tööaknasse.",
              "**Jäta vahele** läheb järgmisele plokile, **Algusest** alustab praegust uuesti.",
              "**Seadetes** muudad töö, lühikese ja pika pausi kestust ning tomatite arvu pika pausini (näiteks 50/10).",
              "Ploki lõpus kõlab rahulik signaal. Punktid kella all näitavad, kus ringis oled, loendur aga tänaseid tomateid.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Vahekaart võib jääda taustale: taimer loeb lõpuhetkest, mitte hüpetega, seega ei jää see maha isegi siis, kui vahekaart on peidus.",
          },
        ],
      },
      {
        id: "miks-toimib",
        h2: "Kas see meetod on hea? Miks see toimib",
        blocks: [
          {
            t: "p",
            text: "Tehnika enda uuringuid on üllatavalt vähe. Kuid iga selle osa lahendab tuntud tähelepanuprobleemi: seepärast valitakse see sageli lihtsaks rohuks edasilükkamise vastu.",
          },
          {
            t: "table",
            head: ["Probleem", "Mida meetod teeb"],
            rows: [
              ["Suurt ülesannet on raske alustada", "25 minutit on väike konkreetne lubadus; alustada on lihtsam kui „lõpetada aruanne“."],
              ["Pidevad segajad", "Mis tähelepanu kõrvale juhib, selle kirjutad hilisemaks üles, mitte ei tee kohe: tähelepanu jääb ühe ülesande juurde."],
              ["Tähelepanu nõrgeneb aja jooksul", "Pausid tulevad plaani järgi, enne kurnatust, mitte pärast seda."],
              ["Ülesannete vahetamine", "Üks ülesanne ühe tomati kohta: vähem kalleid vahetusi. Iga vahetus sunnib [töömälu](/artiklid/toomalu) ülesannet uuesti laadima."],
              ["Aeg lendab märkamatult", "Tomatite arv näitab, kui kaua asjad tegelikult võtavad, seega on planeerida lihtsam."],
            ],
          },
          { t: "h3", text: "Mida ütlevad pauside uuringud" },
          {
            t: "p",
            text: "2011. aasta uuringus andsid Atsunori Ariga ja Alejandro Lleras inimrühmale üksluise 50-minutilise ülesande, mis nõudis katkematut tähelepanu. Tavaliselt halvenevad sellise aja jooksul tulemused. Neil, kes vahetasid seansi ajal kaks korda lühidalt teise ülesande vastu, **need ei halvenenud**. Autorite seletus: lühike paus laseb ajul eesmärgi „uuesti käivitada“, seega tähelepanu ei kurna.",
          },
          {
            t: "p",
            text: "2023. aasta uuringus võrdlesid Felicitas Biwer ja kolleegid **fikseeritud pause** nagu pomodoro meetodis pausidega, mida üliõpilased võtsid siis, kui tahtsid. Fikseeritud pausidega teatasid üliõpilased **vähemast väsimusest, suuremast keskendumisest ja suuremast motivatsioonist**, tööd tegid nad aga umbes sama palju.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Seega toetavad andmed üldist ideed – lühikesi ja regulaarseid pause –, mitte täpseid arve. 25. minutil ei juhtu midagi imelist.",
          },
        ],
      },
      {
        id: "oppimine",
        h2: "Pomodoro tehnika õppimisel: kuidas plokkidena õppida",
        blocks: [
          {
            t: "p",
            text: "Kuidas pomodoro meetodiga õppida? Esimesena proovisid seda üliõpilased ja õppimiseks see sobib: tuleb kaua istuda, kõik segab ja kõige raskem on alustada. Me ei luba „kaks korda kiiremat õppimist“: tehnika ei kiirenda mõistmist, kuid aitab sagedamini alustada ja vähem mõtetes eksida.",
          },
          {
            t: "ul",
            items: [
              "**Planeeri tomatites:** „kaks tomatit kolmandale peatükile, üks ülesannetele“ on lihtsam pidada kui „korrata bioloogiat“.",
              "**Vähemalt üks tomat enesekontrolliks.** Küsimustele peast vastamine aitab mälu rohkem kui uuesti lugemine.",
              "**Pausi ajal puhka päriselt.** Telefonis kerimine on ajule samuti töö; lühike jalutuskäik või klaas vett „laeb“ paremini.",
              "**Jaota ühe aine tomatid mitmele päevale**, mitte ära suru neid ühte õhtusse.",
              "**Nendeks 25 minutiks telefon teise tuppa.** Lihtsaim toimiv reegel segajate vastu.",
            ],
          },
          {
            t: "p",
            text: "Mitu tomatit päevas? Püsivat arvu pole: paljud teevad vaimset tööd tehes päevas 6–10, aga alusta mõnest ja jälgi, kui palju jaksad kvaliteedi languseta.",
          },
        ],
      },
      {
        id: "toos",
        h2: "Pomodoro töös",
        blocks: [
          {
            t: "p",
            text: "Töös on suurim vaenlane katkestused väljastpoolt: sõnumid, kõned, „ainult üks lühike küsimus“. Käimasolev tomat on õigustatud põhjus vastata veidi hiljem.",
          },
          {
            t: "compare",
            good: {
              title: "Sobib",
              items: [
                "Tekstidele, koodile, analüüsidele, pakkumistele: sügavale tööle ühe ülesandega.",
                "Asjadele, mida pidevalt edasi lükkad.",
                "Rühmitatud pisiasjadele: üks tomat kõigile e-kirjadele.",
              ],
            },
            bad: {
              title: "Ei sobi",
              items: [
                "Tööle, mis koosneb katkestustest (klienditeenindus, valvetööd).",
                "Sügavale tööle, mis kestab tund ja kauem: ehk sobib pikem plokk.",
                "Koosolekutele ja meeskonnatööle.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro või ajaplokid kalendris? Need ei välista teineteist. Plokid määravad, **mida** teed mis päevaosas, tomatid aga, **kuidas** ploki sees töötad.",
          },
        ],
      },
      {
        id: "vead",
        h2: "Sagedased vead ja kuidas tehnikat kohandada",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Peab olema täpselt 25 minutit.", fact: "25/5 on Cirillo standard. Paljudele sobib paremini 50/10 või 15/3. Oluline on kindel plokk ja päris paus." },
              { myth: "Pausi vahele jättes säästad aega.", fact: "Pausid on meetodi osa. Ilma nendeta hajub tähelepanu juba teisel tunnil." },
              { myth: "Katkestatud tomat loeb ka.", fact: "Algses meetodis katkestatud tomat ei loe: alustad uuesti. Loendur näitab sinu päris keskendumisaega." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Mõnikord tekib küsimus, kas selline viis aitab ATH puhul. Paljudele sobivad taimeriga plokid, kuid ATH küsimusi on kõige parem arutada spetsialistiga.",
          },
          {
            t: "cta",
            href: "/kognitiivsed-testid/schulte-tabel",
            title: "Soojenda tähelepanu",
            text: "Minut Schulte tabeliga on hea viis enne esimest tomatit töörežiimi lülituda.",
            button: "Schulte tabeli juurde",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Miks just 25 minutit?",
        a: "Nii otsustas Francesco Cirillo: piisavalt kaua, et edasi jõuda, piisavalt lühike, et oleks lihtne alustada. Ükski uuring ei tõesta, et 25 minutit on ideaalne: kohanda kestust.",
      },
      {
        q: "Mitu tomatit päevas?",
        a: "Püsivat arvu pole. Paljud jõuavad vaimset tööd tehes 6–10 tomatini päevas; alusta mõnest ja jälgi, kui palju jõuad kvaliteedi languseta.",
      },
      {
        q: "Mida teha 5-minutilise pausi ajal?",
        a: "Seda, mis taastab tähelepanu: tõusta püsti, venitada, jalutada, juua vett, vaadata kaugusse. Uue ülesande alustamine või sõnumitesse sukeldumine pole parim mõte.",
      },
      {
        q: "Aga kui keegi katkestab tomati keskel?",
        a: "Kui saab oodata, kirjuta üles ja pöördu ülesande juurde tagasi. Kui ei, peata tomat, aja asi korda ja alusta uut.",
      },
      {
        q: "Milline pomodoro taimer on parim?",
        a: "See, mis ei sega: üks klõps alustamiseks, rahulik signaal ja muudetavad ajad. Selle lehe taimer teebki just seda, tasuta ja ilma kontota.",
      },
      {
        q: "Kas see taimer töötab ilma internetita?",
        a: "Jah. Kui leht on avatud, töötab see brauseri vahekaardil ilma kontota. Seaded ja tänane loendur jäävad ainult sinu brauserisse.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/kognitiivsed-testid/schulte-tabel", title: "Schulte tabel", body: "Leia numbrid järjest pilguga, mis jääb keskele." },
      { href: "/loogikamangud/bourdoni-test", title: "Bourdoni test", body: "Leia ja loe kokku sihtmärgid: püsiva tähelepanu klassika." },
      { href: "/artiklid/toomalu", title: "Töömälu", body: "Miks ülesannete vahetamine tähelepanu kulutab." },
    ],
    published: "2026-12-04",
  },
];
