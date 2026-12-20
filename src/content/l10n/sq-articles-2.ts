// Artikuj në shqip, pjesa e dytë (20.12.2026): kujtesa e punës, efekti Dunning-Kruger, teknika Pomodoro.
// Bërthamat — docs/growth/seo/pages/learn/<key>.sq.md. Faktet dhe burimet janë të njëjta si në EN.
// Emrat e kërkuesve perëndimorë — në shkrimin origjinal, si zakonisht në shqip.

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

export const SQ_ARTICLES_2: Article[] = [
  // ───────────────────────── Kujtesa e punës ─────────────────────────
  {
    key: "working-memory",
    slug: "kujtesa-e-punes",
    name: "Kujtesa e punës",
    blurb: "Çfarë është kujtesa e punës, si e shpjegon modeli i Baddeley-t dhe sa nxë.",
    title: "Kujtesa e punës: çfarë është, si funksionon, a zhvillohet?",
    description:
      "Kujtesa e punës është blloku i shënimeve të mendjes: mbani disa gjëra për pak sekonda dhe punoni me to. Modeli i Baddeley-t, kapaciteti, kujtesa afatshkurtër.",
    h1: "Çfarë është kujtesa e punës dhe si funksionon?",
    cluster: "kujtesa e punës · çfarë është kujtesa e punës · kujtesa afatshkurtër · zhvillimi i kujtesës së punës",
    lead:
      "Kujtesa e punës është një tavolinë e vogël pune në kokën tuaj. Mbani mbi të informacionin për disa sekonda ndërsa bëni diçka me të: llogaritni me mend, ndiqni udhëzimet e navigatorit, nuk e humbni fillin e bisedës. Nxë pak, por pothuajse gjithçka që mendoni kalon që andej.",
    takeaways: [
      "Ajo **mban** një sasi të vogël informacioni për disa sekonda dhe ju lejon të punoni me të. Kujtesa afatshkurtër vetëm mban; kjo mban dhe përpunon.",
      "Shpjegimi më i njohur është **modeli i Baddeley-t dhe Hitch-it**: «ekzekutivi qendror» drejton vëmendjen, depo të veçanta mbajnë tingujt dhe fjalët, figurat dhe vendet, ndërsa buferi episodik i bashkon të gjitha.",
      "Kapaciteti është i vogël: numri klasik është **7 ± 2** elemente, ndërsa studimet më të reja gjejnë **rreth 4** njësi kuptimore.",
      "Stërvitja me detyra të tilla ju përmirëson pikërisht te ato detyra. Për rritje të inteligjencës ose të suksesit në mësime pothuajse nuk ka prova.",
      "Doni ta provoni tuajën? Mënyra «shifra mbrapsht» te [testi i kujtesës](/teste/testi-i-kujteses) është detyra klasike për këtë.",
    ],
    sections: [
      {
        id: "cfare-eshte",
        h2: "Çfarë është kujtesa e punës? Me fjalë të thjeshta",
        blocks: [
          {
            t: "p",
            text: "Është pjesa e kujtesës që përdorni për të menduar. Nëse e lexoni këtë fjali deri në fund dhe ende e dini si filloi, ajo po punon. Po kështu kur një numër telefoni që e dëgjuat e mbani mend derisa ta formoni.",
          },
          {
            t: "p",
            text: "Konceptin në kuptimin e sotëm e propozuan në vitin 1974 psikologët anglezë **Alan Baddeley dhe Graham Hitch**. Ideja e tyre ishte kjo: truri nuk mban mend vetëm për pak kohë, por e mban informacionin «të hapur» për arsyetim, kuptim dhe të mësuar. Prandaj shpesh e krahasojnë me një **bllok shënimesh** ose me një **tavolinë pune**.",
          },
          { t: "h3", text: "Shembuj nga jeta e përditshme" },
          {
            t: "ul",
            items: [
              "**Llogaritja me mend:** për të shumëzuar 17 me 4 mbani mend 40 dhe i shtoni 28.",
              "**Receta:** të mbani mend «dy vezë, rrihi, pastaj miell» ndërsa duart i keni të zëna.",
              "**Udhëzimet e rrugës:** «në kthesën e dytë majtas, pas farmacisë djathtas» dhe të mos i harroni derisa të arrini te farmacia.",
              "**Biseda:** të mbani mend pyetjen tuaj derisa bashkëbiseduesi ta mbarojë fjalinë.",
              "**Leximi:** të ndiqni një fjali të gjatë plot me fjali të nënrenditura dhe ta lidhni fundin me fillimin.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Të gjithë shembujt kanë diçka të përbashkët: informacioni duhet për **sekonda ose minuta**, pastaj mund të ikë. Informacioni që do t'ju duhet pas një jave duhet të kalojë në kujtesën afatgjatë.",
          },
        ],
      },
      {
        id: "modeli-baddeley",
        h2: "Si është ndërtuar: modeli i Baddeley-t dhe Hitch-it",
        blocks: [
          {
            t: "p",
            text: "Modeli i vitit 1974 e ndan sistemin në një pjesë drejtuese dhe dy depo. Në vitin 2000 Baddeley shtoi një përbërës të katërt — buferin episodik. Në tekstet e psikologjisë ky është ende modeli më i njohur, dhe prej tij vjen edhe shpjegimi i përhapur pse kapaciteti është kaq i kufizuar.",
          },
          {
            t: "table",
            caption: "Katër përbërësit e modelit të Baddeley-t",
            head: ["Përbërësi", "Çfarë bën", "Shembull"],
            rows: [
              ["Ekzekutivi qendror", "Drejton vëmendjen, kalon nga një detyrë te tjetra, vendos çfarë hyn në depo. Vetë nuk mban pothuajse asgjë.", "Të vendosësh të mos dëgjosh radion ndërsa numëron kusurin"],
              ["Laku fonologjik", "Mban tingujt dhe fjalët për disa sekonda dhe i rifreskon duke i përsëritur me vete (zëri i brendshëm).", "Të pëshpëritësh me vete një numër telefoni"],
              ["Blloku vizual-hapësinor", "Mban figurat, format dhe vendet: kujtesa vizuale dhe hapësinore.", "Të përfytyrosh ku e le makinën ose të rrotullosh një figurë me mend"],
              ["Buferi episodik (nga 2000)", "Bashkon tingullin, figurën dhe kuptimin në një ngjarje dhe ndërton urën drejt kujtesës afatgjatë.", "Të kujtosh një skenë të shkurtër: kush, ku, çfarë tha"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Skema e modelit të Baddeley-t: lart ekzekutivi qendror, poshtë tij laku fonologjik, buferi episodik dhe blloku vizual-hapësinor, në fund kujtesa afatgjatë",
            caption: "Modeli shumëpërbërës i Baddeley-t (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с албанскими подписями: «Ekzekutivi qendror» сверху; «Laku fonologjik», «Buferi episodik», «Blloku vizual-hapësinor» в ряд; полоса «Kujtesa afatgjatë» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Pse kjo ndarje? Sepse pjesët e prishin njëra-tjetrën në mënyra të ndryshme. Kush përsërit me zë një fjalë, mban mend shumë më keq një listë fjalësh, por një model pothuajse po aq mirë. Ndjekja me sy e një pike që lëviz, përkundrazi, e prish kujtesën hapësinore më shumë se atë verbale. Prej këtej del se materiali **verbal** dhe ai **vizual-hapësinor** kanë secili depon e vet, dhe mbi to qëndron një drejtues i përbashkët.",
          },
        ],
      },
      {
        id: "kujtesa-afatshkurter",
        h2: "Si ndryshon nga kujtesa afatshkurtër?",
        blocks: [
          {
            t: "p",
            text: "Këto lloje kujtese shpesh ngatërrohen. Mbivendosen, por nuk janë e njëjta gjë. Kujtesa afatshkurtër shërben për të **mbajtur**, ajo e punës për të **mbajtur dhe përpunuar**, ndërsa kujtesa afatgjatë për të **ruajtur**.",
          },
          {
            t: "table",
            head: ["", "Kujtesa afatshkurtër", "Kujtesa e punës", "Kujtesa afatgjatë"],
            rows: [
              ["Çfarë bën", "Mban për pak kohë", "Mban dhe përpunon", "Ruan për më vonë"],
              ["Sa gjatë", "Sekonda", "Sekonda — për sa kohë e mbani informacionin", "Nga minuta deri në gjithë jetën"],
              ["Sa nxë", "Pak elemente", "Pak elemente (rreth 4 njësi)", "Nuk është gjetur kufi praktik"],
              ["Detyrë tipike", "Të përsëritësh 7 shifra siç i dëgjove", "Të përsëritësh 7 shifra mbrapsht", "Të kujtosh çfarë hëngre dje në mëngjes"],
            ],
            note: "Shumë kërkues e konsiderojnë kujtesën afatshkurtër jo sistem më vete, por «pjesën depo» të kujtesës së punës.",
          },
          {
            t: "cta",
            href: "/teste/testi-i-kujteses",
            title: "Drejt apo mbrapsht: provoni të dyja mënyrat",
            text: "Testi i kujtesës ka shifra, shifra mbrapsht (pikërisht ai «bllok shënimesh») dhe tabelë (hapësinore). Dy minuta, pa regjistrim.",
            button: "Shko te testi i kujtesës",
          },
        ],
      },
      {
        id: "kapaciteti",
        h2: "Kapaciteti: sa nxë tavolina?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elemente, vlerësimi klasik i George Miller-it (1956)" },
              { value: "≈ 4", label: "njësi, vlerësimi i Nelson Cowan-it (2001)" },
            ],
          },
          {
            t: "p",
            text: "Në vitin 1956 George Miller vuri re se njerëzit mbajnë rreth **shtatë** elemente si shifra, shkronja ose fjalë, plus-minus dy. «Numri magjik shtatë» u bë një nga idetë më të cituara të psikologjisë.",
          },
          {
            t: "p",
            text: "Më pas doli se shtata është një numër bujar. Nëse ndalohet përsëritja me vete e elementeve ose grupimi i tyre në copa më të mëdha, kufiri afrohet te **tre deri në pesë njësi**; përfundimi i Nelson Cowan-it: rreth katër. Njësi është çdo gjë e njohur: R-T-S-H-T-V janë gjashtë shkronja, por nëse i lexoni si «RTSH» dhe «TV», janë vetëm dy njësi.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Pse ndihmon grupimi?",
            text: "Nuk është rastësi që numrat e telefonit dhe të kartave shkruhen në grupe. Ndarja e një radhe të gjatë në copa të njohura është mënyra më e thjeshtë për të futur më shumë në të njëjtën tavolinë të vogël.",
          },
          {
            t: "p",
            text: "Sa qëndron informacioni? Nëse nuk e përsëritni, **disa sekonda**: sapo shpërqendrohet vëmendja, përmbajtja zbehet ose zëvendësohet nga e reja. Qëndron për sa kohë e përsëritni.",
          },
        ],
      },
      {
        id: "zhvillimi",
        h2: "Si të zhvilloni kujtesën e punës, dhe a mundet?",
        blocks: [
          {
            t: "p",
            text: "Këtu artikujt popullorë dhe studimet ndahen. Kush stërvitet me detyra të tilla, përmirësohet me siguri **pikërisht te ato detyra**. Nëse dobia kalon te diçka tjetër, kjo është pyetje e hapur.",
          },
          {
            t: "compare",
            good: {
              title: "Çfarë konfirmojnë të dhënat",
              items: [
                "Stërvitja e rrit rezultatin te detyra e stërvitur dhe te detyra shumë të ngjashme (transferimi i afërt).",
                "Teknikat ndihmojnë menjëherë: grupimi, përsëritja me vete, shënimi.",
                "Ndihmon pakësimi i ngarkesës: sa më pak detyra garojnë për vëmendje, aq më shumë vend mbetet për të rëndësishmen.",
              ],
            },
            bad: {
              title: "Çfarë nuk konfirmojnë",
              items: [
                "Që një stërvitje e tillë e rrit inteligjencën.",
                "Që e përmirëson me siguri leximin, matematikën ose notat (transferimi i largët).",
                "Që efekti zgjat shumë pasi ndalet stërvitja.",
              ],
            },
          },
          {
            t: "p",
            text: "Dy meta-analiza të Monica Melby-Lervåg dhe kolegëve bashkuan dhjetëra studime për stërvitjen. Gjetën përparim afatshkurtër te detyra të ngjashme, por asnjë dobi bindëse për inteligjencën dhe aftësi të tjera të «transferimit të largët». Kjo përputhet me diskutimin më të gjerë për [si të përmirësoni kujtesën dhe dobinë e lojërave të trurit](/artikuj/si-te-permiresoni-kujtesen).",
          },
          { t: "h3", text: "Të jetosh me një «tavolinë» të vogël" },
          {
            t: "steps",
            items: [
              { title: "Shkruani", text: "Listat, shënimet dhe skicat e nxjerrin informacionin nga koka dhe hapin vend për të menduar." },
              { title: "Gruponi", text: "Bashkojini shifrat, hapat dhe idetë në disa njësi kuptimore, në vend të shumë copave të vogla." },
              { title: "Një punë në një kohë", text: "Në çdo kalim, ekzekutivi qendror duhet ta «ringarkojë» detyrën. Ndihmojnë blloqet e punës me përqendrim si [teknika Pomodoro](/artikuj/teknika-pomodoro)." },
              { title: "Përsëritni me vete", text: "Përsëritja me mend e mban lakun fonologjik «të freskët» gjatë sekondave që ju duhen." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Kjo kujtesë ndryshon gradualisht me moshën; lodhja dhe stresi e zvogëlojnë përkohësisht. Nëse problemet e kujtesës jua vështirësojnë jetën e përditshme, drejtohuni te mjeku ose te një specialist: lojërat dhe testet nuk e zëvendësojnë këtë.",
          },
        ],
      },
      {
        id: "ushtrimet",
        h2: "Detyra: ndjeni kufijtë e «tavolinës»",
        blocks: [
          {
            t: "p",
            text: "Ushtrimet nuk e rindërtojnë trurin tuaj, por ju bëjnë të ndjeni sa e vogël është ajo tavolinë dhe e stërvitin përqendrimin. Secili zgjat disa minuta.",
          },
          {
            t: "ul",
            items: [
              "**Shifra mbrapsht:** shikoni një radhë shifrash dhe shkruajeni mbrapsht. Te [testi i kujtesës](/teste/testi-i-kujteses) zgjidhni mënyrën «mbrapsht».",
              "**Vendet në tabelë:** mbani mend cilët katrorë u ndezën dhe me çfarë radhe. Këtë e bën mënyra me tabelë e të njëjtit test; edhe loja «Matrica e mendjes» në aplikacionin Brainura mbështetet në të njëjtën ide.",
              "**Objekti i padukshëm:** te loja «Miza» i ndiqni lëvizjet pa i parë, me imagjinatë.",
              "**Ruajtja e rregullit kundër interferencës:** te [testi Stroop](/teste/testi-stroop) duhet të thoni ngjyrën ndërsa fjala ju pengon duke kërkuar të lexohet.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Çfarë është kujtesa e punës, me fjalë të thjeshta?",
        a: "Blloku i shënimeve në kokën tuaj: disa gjëra që i mbani për t'i përdorur tani — si një numër që po mblidhni ose një rrugë që po ndiqni.",
      },
      {
        q: "A janë e njëjta gjë kujtesa e punës dhe kujtesa afatshkurtër?",
        a: "Jo plotësisht. Kujtesa afatshkurtër e mban informacionin për pak kohë, ndërsa e dyta e mban dhe ju lejon të punoni me të. Shumë kërkues e konsiderojnë të parën pjesë të së dytës.",
      },
      {
        q: "Sa është kujtesa normale e punës?",
        a: "Kur ndalohet përsëritja me vete dhe grupimi, te shumica e të rriturve nxënë rreth katër njësi kuptimore. «Shtatë plus-minus dy» i vjetër është tepër i lartë. Te shifrat mbrapsht shumica e të rriturve arrijnë 4–6.",
      },
      {
        q: "A mund të zhvillohet kujtesa e punës?",
        a: "Te detyra të caktuara po: me stërvitje rezultati ngjitet. Që e rrit inteligjencën ose suksesin në mësime, meta-analizat pothuajse nuk e gjejnë. Në jetën e përditshme ndihmojnë më shumë shënimi, grupimi dhe një punë në një kohë.",
      },
      {
        q: "Çfarë është kujtesa e punës (WMI) në teste?",
        a: "Në disa teste inteligjence, ajo matet si tregues më vete (në anglisht WMI). Llogaritet nga detyra si përsëritja e shifrave mbrapsht dhe ka kuptim vetëm brenda një testi standard që e zhvillon një specialist.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/teste/testi-i-kujteses", title: "Testi i kujtesës", body: "Shifra, shifra mbrapsht dhe tabelë: zbuloni kapacitetin e kujtesës suaj." },
      { href: "/artikuj/si-te-permiresoni-kujtesen", title: "Si të përmirësoni kujtesën", body: "Çfarë tregojnë në të vërtetë studimet për stërvitjen e trurit." },
      { href: "/artikuj/teknika-pomodoro", title: "Teknika Pomodoro", body: "Kohëmatës dhe blloqe pune me përqendrim: më pak kalime mes detyrave." },
    ],
    published: "2026-12-20",
  },

  // ───────────────────────── Efekti Dunning-Kruger ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "efekti-dunning-kruger",
    name: "Efekti Dunning-Kruger",
    blurb: "Pse fillestarët shpesh janë tepër të sigurt dhe pse disa kërkues e quajnë efektin iluzion statistikor.",
    title: "Efekti Dunning-Kruger: shpjegimi, grafiku dhe kritika",
    description:
      "Efekti Dunning-Kruger me fjalë të thjeshta: studimi i vitit 1999, grafiku i vërtetë dhe «maja e marrëzisë», kritika dhe një mini-test që mund ta provoni vetë.",
    h1: "Efekti Dunning-Kruger: çfarë është dhe a ekziston vërtet?",
    cluster: "efekti Dunning-Kruger · sindroma Dunning-Kruger · shembuj · grafiku",
    lead:
      "Efekti Dunning-Kruger është vëzhgimi se njerëzit me rezultatet më të dobëta në një detyrë shpesh e mbivlerësojnë rezultatin e tyre, ndërsa më të mirët e nënvlerësojnë pak. David Dunning dhe Justin Kruger e përshkruan në një studim të vitit 1999; efekti është njëkohësisht shumë i njohur dhe shumë i diskutueshëm.",
    takeaways: [
      "Me fjalë të thjeshta: **sa më pak të dini për një temë, aq më e vështirë është të shihni sa pak dini**, sepse rezultatin e vlerësoni me vetë aftësinë me të cilën e arritët.",
      "Në studimin e vitit 1999, çerekun më të dobët mesatarisht e kishte rreth **përqindëshi i 12-të**, por ai e vlerësoi veten rreth të **62-tit**.",
      "Kurba e famshme me «**majën e marrëzisë**» dhe «luginën e dëshpërimit» **nuk vjen nga studimi**. Grafiku i vërtetë është më i thjeshtë.",
      "Disa kërkues e quajnë efektin **kryesisht artefakt statistikor**, të tjerë gjejnë një efekt real, por më të vogël. Për një gjë bien dakord: zakonisht ekzagjerohet.",
      "Provoni [mini-testin më poshtë](#vetetest): fillimisht parashikoni rezultatin, pastaj krahasoni.",
    ],
    sections: [
      {
        id: "cfare-eshte",
        h2: "Çfarë është efekti Dunning-Kruger? Me fjalë të thjeshta",
        blocks: [
          {
            t: "p",
            text: "Thënë thjesht, është një **shtrembërim i vetëvlerësimit**; ndonjëherë thuhet edhe «sindroma Dunning-Kruger», por nuk është sëmundje. Kush nuk ka një aftësi, shpesh e vlerëson rezultatin e vet mbi mesataren. Autorët e shpjeguan me një «barrë të dyfishtë»: dija që ju duhet për ta bërë mirë një detyrë është e njëjta dije që ju duhet për të kuptuar se po e bëni keq.",
          },
          {
            t: "p",
            text: "Nuk bëhet fjalë fare për inteligjencën ose për «budallenjtë që e mbajnë veten të zgjuar». Secili prej nesh është fillestar në shumë gjëra. Efekti përshkruan si mund të gabojë kushdo për veten aty ku ka pak përvojë. Më poshtë do të lexoni edhe çfarë mund të bëni kundër tij.",
          },
          {
            t: "quote",
            text: "Padija lind më shpesh besim sesa dija.",
            cite: "Charles Darwin, «Prejardhja e njeriut» (1871): artikulli i Kruger-it dhe Dunning-ut hapet me këtë fjali",
          },
          { t: "h3", text: "Shembuj të efektit Dunning-Kruger" },
          {
            t: "ul",
            items: [
              "**Shoferët që sapo morën patentën** ndihen pas disa javësh shumë të sigurt: ende nuk kanë hasur situatat që do t'u tregonin të kundërtën.",
              "**Kush sapo ka mësuar shahun** mund miqtë dhe pret të fitojë edhe në klub; atje del çfarë nuk shihte.",
              "**Në muajin e parë në një punë të re** raporti juaj duket i përsosur; një koleg me përvojë sheh boshllëqet që i ardhuri i ri ende nuk mund t'i shohë.",
              "**Ana tjetër:** ekspertit detyra i duket e lehtë për të gjithë, prandaj e vendos veten vetëm pak mbi mesataren.",
            ],
          },
        ],
      },
      {
        id: "studimi",
        h2: "Nga lindi: studimi i vitit 1999",
        blocks: [
          {
            t: "p",
            text: "Në vitin 1999 Justin Kruger dhe David Dunning nga Universiteti Cornell botuan artikullin «Unskilled and Unaware of It» («Pa aftësi dhe pa dijeni për këtë»). Në katër studime, studentët zgjidhën teste për **humorin, logjikën dhe gramatikën angleze**, pastaj vlerësuan sa mirë ia kishin dalë krahasuar me të tjerët.",
          },
          {
            t: "p",
            text: "Sipas Dunning-ut, ideja lindi nga një lajm i vitit 1995: një grabitës banke besonte se, nëse lyente fytyrën me lëng limoni, kamerat nuk do ta shihnin. Historia bën përshtypje, por studimi është për studentë të zakonshëm dhe teste të zakonshme.",
          },
          {
            t: "bars",
            title: "Çereku më i dobët te Kruger dhe Dunning (1999)",
            unit: "përqindësh",
            items: [
              { label: "Rezultati i vërtetë", value: 12 },
              { label: "Ku e vendosi veten", value: 62, highlight: true },
            ],
            note: "Mesatarja e studimeve, si në përmbledhjen e artikullit. Më të mirët, përkundrazi, e nënvlerësuan pak vendin e tyre.",
          },
          {
            t: "p",
            text: "Në njërin nga eksperimentet, një trajnim i shkurtër logjike i përmirësoi pjesëmarrësve më të dobët edhe rezultatin, edhe saktësinë e vetëvlerësimit. Ky është argumenti kryesor i autorëve: vlerësimi tepër i lartë nuk vjen nga dëshira për t'u dukur mirë, por nga mungesa e aftësisë.",
          },
        ],
      },
      {
        id: "grafiku",
        h2: "Grafiku Dunning-Kruger: i vërteti dhe «maja e marrëzisë»",
        blocks: [
          {
            t: "p",
            text: "Nëse kërkoni grafikun e efektit Dunning-Kruger, do të gjeni një kurbë mbresëlënëse: besimi ngjitet në «majën e marrëzisë», bie në «luginën e dëshpërimit» dhe ngjitet ngadalë drejt mjeshtërisë. Është një tablo e bukur e të mësuarit, por **studimi gjeti diçka tjetër**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Studimi tregoi se besimi fillimisht ngjitet shumë dhe pastaj rrëzohet.",
                fact: "Secili u mat vetëm një herë. Grafiku tregon dy vija sipas katër grupeve të aftësisë: rezultati i vërtetë ngjitet pjerrët, vetëvlerësimi në mënyrë të sheshtë. Vijat kryqëzohen; nuk ka as mal, as luginë.",
              },
              {
                myth: "Fillestarët mendojnë se janë më të mirë se ekspertët.",
                fact: "Më të dobëtit e vendosën veten mbi mesataren, por gjithsesi më poshtë se ku e vendosën veten më të fortët.",
              },
              {
                myth: "Efekti provon se njerëzit e sigurt nuk janë të aftë.",
                fact: "Përshkruan një prirje në grupe, jo një rregull për njerëz të veçantë. Shumë njerëz të sigurt janë të aftë, ndërsa shumë fillestarë janë modestë.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dy vija sipas katër çerekëve: përqindëshi i vërtetë ngjitet pjerrët nga rreth 12 në 86, vetëvlerësimi ngjitet sheshtë nga rreth 60 në 75",
            caption: "Forma e grafikut origjinal: rezultati i vërtetë dhe vetëvlerësimi sipas çerekëve të aftësisë.",
            brief: "Тот же график, что в EN, с албанскими подписями: ось X — «Çereku më i dobët», «i 2-ti», «i 3-ti», «Çereku më i fortë»; линии «Rezultati i vërtetë» и «Vetëvlerësimi». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "a-ekziston",
        h2: "A ekziston vërtet ky efekt?",
        blocks: [
          {
            t: "p",
            text: "Kjo është pyetja më e rëndësishme, dhe përgjigjja e ndershme është: **pjesërisht dhe zakonisht më i vogël se sa tregohet**.",
          },
          { t: "h3", text: "Argumenti «kryesisht statistikë»" },
          {
            t: "p",
            text: "Në vitet 2016 dhe 2017, Edward Nuhfer dhe kolegët përdorën **numra të rastësishëm** në vend të vetëvlerësimeve të vërteta. Kur u vizatuan si në vitin 1999, «zhurma» e pastër dha një tablo shumë të ngjashme: grupi i dobët vlerëson «tepër lart», grupi i fortë «poshtë». Mjaftojnë dy dukuri të zakonshme: regresioni drejt mesatares (një pjesë e rezultateve ekstreme është rastësi) dhe zakoni i pothuajse gjithkujt për ta vendosur veten pak mbi mesataren.",
          },
          {
            t: "p",
            text: "Në vitin 2020, Gilles Gignac dhe Marcin Zajenkowski e testuan hipotezën me metoda që e shmangin këtë kurth, mbi të dhëna nga testet e inteligjencës. Përfundimi: efekti është **kryesisht** artefakt, ndërsa pjesa reale është më së shumti e vogël.",
          },
          { t: "h3", text: "Argumenti «mbetet diçka reale»" },
          {
            t: "p",
            text: "Në vitin 2021, Rachel Jansen, Anna Rafferty dhe Tom Griffiths mblodhën të dhëna të reja nga teste gramatike dhe logjike dhe ndërtuan një model që merr parasysh zhurmën dhe zakonin «jam mbi mesataren». Këto dy shkaqe nuk mjaftuan: më të dobëtit, **për më tepër, u ndikuan më pak nga sinjalet për mënyrën si ia kishin dalë**.",
          },
          {
            t: "compare",
            good: {
              title: "Çfarë konfirmohet",
              items: [
                "Njerëzit në përgjithësi e vlerësojnë jo saktë rezultatin e tyre.",
                "Te më të dobëtit vetëvlerësimi mesatarisht është tepër i lartë.",
                "Reagimet dhe të mësuarit e bëjnë vetëvlerësimin më të saktë.",
              ],
            },
            bad: {
              title: "Çfarë nuk konfirmohet",
              items: [
                "Kurba mbresëlënëse me «majën e marrëzisë».",
                "Që më pak të aftët janë më të sigurtit.",
                "T'u ngjitësh etiketa njerëzve të veçantë.",
              ],
            },
          },
        ],
      },
      {
        id: "vetetest",
        h2: "Vlerësoni aftësinë tuaj: mini-test",
        blocks: [
          {
            t: "p",
            text: "Efekti i grupit nuk mund të përsëritet te një njeri i vetëm, por mund ta ndjeni idenë: përshtypja «më doli mirë» mund të mos përputhet me rezultatin. Bëjeni vlerësimin para se të shihni pyetjen e parë.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "ne-pune",
        h2: "Vetëvlerësimi në punë: si të mos bini në kurth",
        blocks: [
          {
            t: "p",
            text: "Si të mos e ngatërroni sigurinë me aftësinë? Në intervista dhe në vendin e punës na pëlqen ta kërkojmë këtë efekt te të tjerët, por është më e dobishme ta kërkojmë te vetja. Më mirë krahasoni vetëvlerësimin e kandidatëve ose kolegëve me një detyrë praktike, jo me sigurinë që përcjellin: siguria dhe aftësia lidhen më dobët se sa mendoni.",
          },
          {
            t: "steps",
            items: [
              { title: "Krahasoni me diçka të jashtme", text: "Shifra, afate, një mendim i dytë. Ndjenja e sigurisë është informacion, jo provë." },
              { title: "Kërkoni reagime konkrete", text: "Pyetja «Çfarë do të ndryshonit ju?» jep më shumë se «Si ishte, mirë?»." },
              { title: "Së pari bazat, pastaj gjykimi", text: "Në vitin 1999 edhe një trajnim i shkurtër logjike e bëri vetëvlerësimin e pjesëmarrësve më të saktë." },
              { title: "Mbani mend edhe kurthin e kundërt", text: "Njerëzit e aftë shpesh e nënvlerësojnë veten. Të ndihesh mashtrues pavarësisht rezultateve të mira është «sindroma e mashtruesit»: dukuri tjetër." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Kjo është vetëm një nga pikat e verbra të mendimit. Një tjetër e ndjeni te [testi Stroop](/teste/testi-stroop): ta njohësh trukun nuk e pengon fjalën t'ju ngadalësojë.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Çfarë do të thotë efekti Dunning-Kruger me fjalë të thjeshta?",
        a: "Kush ende di pak për një temë, shpesh e mbivlerëson veten — pjesërisht sepse gabimet mund t'i shohësh vetëm me të njëjtën aftësi që të lejon t'i shmangësh.",
      },
      {
        q: "A është sindroma Dunning-Kruger sëmundje?",
        a: "Jo. Fjala «sindromë» është përhapur në përdorimin popullor, por nuk është diagnozë as çrregullim — është një prirje vetëvlerësimi e vëzhguar në grupe. Edhe emri shkruhet ndryshe: Dunning-Kruger, Dunning–Kruger — është e njëjta gjë.",
      },
      {
        q: "Cili është një shembull i efektit Dunning-Kruger?",
        a: "Shoferi i ri që pas disa javësh ndihet mjeshtër në timon; shahisti i ri që është i sigurt se do të fitojë në klub; punonjësi i ri që krenohet me një raport plot boshllëqe që ende nuk mund t'i shohë. Është prirje grupi, jo diagnozë dhe as arsye për etiketa.",
      },
      {
        q: "A shfaqet efekti në ekonomi dhe në punë?",
        a: "Gabimet e vetëvlerësimit luajnë rol kudo: investime, afate projektesh, punësime. Por ajo që tregojnë studimet është një prirje grupi dhe madhësia e saj diskutohet. Përfundimi i dobishëm është i përgjithshëm: vendimin mbështeteni te shifra që mund të verifikohen, jo te ndjenja e sigurisë.",
      },
      {
        q: "A ekziston «maja e marrëzisë»?",
        a: "Jo. Është një ilustrim i njohur, jo përfundim i studimit të vitit 1999: secili u mat një herë dhe në grafik nuk ka as mal, as luginë.",
      },
      {
        q: "Çfarë mund të bëhet kundër efektit?",
        a: "Ta krahasoni ndjesinë «më doli mirë» me një rezultat objektiv, të kërkoni reagime konkrete dhe të mësoni bazat para se ta vlerësoni punën tuaj.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/teste/testi-stroop", title: "Testi Stroop", body: "Si e mund leximi automatik qëllimin." },
      { href: "/artikuj/si-te-permiresoni-kujtesen", title: "Si të përmirësoni kujtesën", body: "Edhe një pohim i njohur përballë të dhënave." },
      { href: "/artikuj/kujtesa-e-punes", title: "Kujtesa e punës", body: "Blloku i vogël i shënimeve nëpër të cilin kalon çdo mendim." },
    ],
    published: "2026-12-20",
  },

  // ───────────────────────── Teknika Pomodoro ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "teknika-pomodoro",
    name: "Teknika Pomodoro",
    blurb: "Kohëmatës Pomodoro falas online dhe si funksionon teknika: hapat, mësimi, studimet për pushimet.",
    title: "Teknika Pomodoro: kohëmatës online dhe udhëzues",
    description:
      "Kohëmatës Pomodoro falas: 25 minuta punë, 5 minuta pushim, një pushim i gjatë çdo 4 cikle. Çfarë është teknika Pomodoro, si zbatohet, për të mësuar.",
    h1: "Teknika Pomodoro dhe kohëmatësi Pomodoro",
    cluster: "teknika Pomodoro · kohëmatës Pomodoro · metoda Pomodoro · mësimi me Pomodoro",
    lead:
      "Shtypni «Fillo» dhe përqendrohuni 25 minuta te një punë. Kur bie kohëmatësi, 5 minuta pushim. Pas katër cikleve pushimi zgjatet. Kjo është gjithë teknika Pomodoro; kohëmatësi më poshtë numëron për ju — falas dhe pa regjistrim.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Teknika Pomodoro** e ndan punën në **blloqe 25-minutëshe** («pomodoro»); mes tyre ka **pushime 5-minutëshe**, ndërsa pas çdo katër blloqesh **një pushim 15–30 minutësh**.",
      "E shpiku **Francesco Cirillo** në fund të viteve 1980: si student, i matte orët e mësimit me një kohëmatës kuzhine në formë domateje.",
      "Ndihmon kryesisht kështu: fillimi bëhet më i lehtë, shpërqendrimet mbahen më mirë larg, ndërsa pushimet vijnë para se të shteroni.",
      "Studime të drejtpërdrejta për vetë teknikën ka pak, por kërkimet për pushimet e mbështesin idenë: pushimet e shkurtra dhe të planifikuara ndihmojnë të ruani vëmendjen dhe të lodheni më pak.",
      "25 minuta janë pikë nisjeje, jo rregull. Kohëzgjatjen mund ta ndryshoni te cilësimet e kohëmatësit.",
    ],
    sections: [
      {
        id: "cfare-eshte",
        h2: "Çfarë është teknika Pomodoro?",
        blocks: [
          {
            t: "p",
            text: "Pomodoro është një **metodë e menaxhimit të kohës** e bazuar në blloqe të shkurtra pune me përqendrim, me kohëmatës. Në vend të një plani të paqartë si «raporti gjithë ditën», jepni një premtim: 25 minuta, vetëm kjo punë.",
          },
          {
            t: "steps",
            items: [
              { title: "Zgjidhni një detyrë", text: "Vendosni për çfarë është ky pomodoro. Një gjë, mjaft e vogël sa ta filloni menjëherë." },
              { title: "Punoni 25 minuta", text: "Nisni kohëmatësin dhe mos u shpërqendroni derisa të bjerë. Nëse ju vjen ndër mend diçka tjetër, shënojeni dhe kthehuni te puna." },
              { title: "5 minuta pushim", text: "Ngrihuni, shtrihuni, shikoni nga dritarja, pini një gotë ujë. Më mirë larg ekranit." },
              { title: "Pas çdo katër pomodorosh, një pushim i gjatë", text: "15–30 minuta. Pastaj një cikël i ri." },
            ],
          },
          { t: "h3", text: "Çfarë do të thotë «pomodoro»?" },
          {
            t: "p",
            text: "Pomodoro në italisht do të thotë **domate**. Francesco Cirillo e shpiku metodën në fund të viteve 1980 në Itali, kur ishte student. Për ta detyruar veten të ulej për të mësuar, kurdiste një kohëmatës kuzhine në formë domateje dhe premtonte të mos shpërqendrohej derisa të binte zilja. Emri iu ngjit si metodës, ashtu edhe çdo blloku 25-minutësh; prandaj gjithë bota thotë «pomodoro» në italisht.",
          },
        ],
      },
      {
        id: "kohematesi",
        h2: "Si ta përdorni kohëmatësin Pomodoro?",
        blocks: [
          {
            t: "ul",
            items: [
              "**Fillo / Pauzë** nis bllokun aktual. Koha duket edhe në skedën e shfletuesit, kështu që mund të kaloni te dritarja e punës.",
              "**Kapërce** kalon te blloku tjetër, **Rivendos** e nis nga e para bllokun aktual.",
              "Te **Cilësimet** ndryshoni kohëzgjatjen e punës, të pushimit të shkurtër dhe të gjatë, si edhe numrin e pomodorove para pushimit të gjatë (për shembull, 50/10).",
              "Në fund të bllokut bie një tingull i qetë. Pikat nën orë tregojnë ku jeni në cikël, ndërsa numëruesi pomodorot e sotme.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Skeda mund të mbetet në sfond: kohëmatësi nuk numëron hap pas hapi, por nga ora e mbarimit, prandaj nuk mbetet prapa edhe kur skeda është e fshehur.",
          },
        ],
      },
      {
        id: "a-funksionon",
        h2: "A funksionon vërtet teknika Pomodoro?",
        blocks: [
          {
            t: "p",
            text: "Studime për vetë teknikën ka çuditërisht pak. Por çdo pjesë e saj zgjidh një problem të njohur të vëmendjes: prandaj shpesh shihet si një mjet i thjeshtë kundër shtyrjes së punës për më vonë.",
          },
          {
            t: "table",
            head: ["Problemi", "Çfarë bën metoda"],
            rows: [
              ["Është vështirë të fillosh një punë të madhe", "25 minuta janë një premtim i vogël dhe konkret; fillimi është më i lehtë se «ta mbaroj raportin»."],
              ["Shpërqendrime të vazhdueshme", "Në vend që ta bëni menjëherë atë që ju shpërqendron, e shënoni për më vonë: vëmendja mbetet te një punë."],
              ["Vëmendja bie me kohën", "Pushimet vijnë sipas planit, para se të shteroni."],
              ["Kalimi nga një detyrë te tjetra", "Një punë për një pomodoro: më pak kalime të kushtueshme. Çdo kalim e detyron [kujtesën e punës](/artikuj/kujtesa-e-punes) ta ringarkojë detyrën."],
              ["Koha fluturon pa u ndier", "Numri i pomodorove tregon sa zgjasin vërtet punët, dhe planifikimi bëhet më i lehtë."],
            ],
          },
          { t: "h3", text: "Çfarë thonë studimet për pushimet?" },
          {
            t: "p",
            text: "Në një studim të vitit 2011, Atsunori Ariga dhe Alejandro Lleras i dhanë një grupi një detyrë monotone 50-minutëshe që kërkonte vëmendje të qëndrueshme. Zakonisht në një kohë të tillë rezultati bie. Te ata që gjatë seancës kaluan dy herë për pak kohë te një detyrë tjetër, **nuk ra**. Shpjegimi i autorëve: një pushim i shkurtër i lejon trurit ta «rinisë» qëllimin dhe vëmendja nuk konsumohet.",
          },
          {
            t: "p",
            text: "Në një studim të vitit 2023, Felicitas Biwer dhe kolegët krahasuan **pushimet e fiksuara**, si te metoda Pomodoro, me pushimet që studentët i bënin kur donin. Me pushime të fiksuara, studentët raportuan **më pak lodhje, më shumë përqendrim dhe më shumë motivim**, dhe bënë pothuajse të njëjtën sasi pune.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Pra, të dhënat mbështesin idenë e përgjithshme — pushime të shkurtra dhe të rregullta — jo numrat e saktë. Në minutën e 25-të nuk ndodh asgjë magjike.",
          },
        ],
      },
      {
        id: "mesimi",
        h2: "Mësimi me Pomodoro",
        blocks: [
          {
            t: "p",
            text: "Si të mësoni me metodën Pomodoro? Të parët që e provuan ishin studentët, dhe i përshtatet shumë mirë mësimit: rrini ulur gjatë, gjithçka ju shpërqendron dhe më e vështira është fillimi. Nuk themi «do të mësoni dy herë më shpejt»: teknika nuk e shpejton të kuptuarit, por ju ndihmon të filloni më shpesh dhe të shpërqendroheni më pak.",
          },
          {
            t: "ul",
            items: [
              "**Planifikoni me njësi pomodoro:** «dy pomodoro për temën e tretë, një pomodoro për pyetjet» vazhdohet më lehtë se «ta përsëris biologjinë».",
              "**Kushtojini vetëkontrollit të paktën një pomodoro.** T'u përgjigjesh pyetjeve përmendsh e ndihmon kujtesën më shumë se rileximi.",
              "**Gjatë pushimit pushoni vërtet.** Edhe rrjedha në telefon është punë për trurin; një ecje e shkurtër ose një gotë ujë e «rinisin» më mirë.",
              "**Pomodorot e një lënde shpërndajini në disa ditë**, mos i ngjeshni në një mbrëmje.",
              "**Gjatë atyre 25 minutave telefoni në një dhomë tjetër.** Rregulli më i thjeshtë që funksionon kundër shpërqendrimit.",
            ],
          },
          {
            t: "p",
            text: "Sa pomodoro në ditë? Nuk ka numër të fiksuar: në punën mendore shumë njerëz bëjnë 6–10 pomodoro në ditë, por filloni me disa dhe shihni sa mund të bëni pa ra cilësia.",
          },
        ],
      },
      {
        id: "ne-pune",
        h2: "Teknika Pomodoro në punë",
        blocks: [
          {
            t: "p",
            text: "Në vendin e punës armiku kryesor janë ndërprerjet: mesazhet, telefonatat, «kam një pyetje». Një pomodoro në vazhdim është arsye e ligjshme për t'u përgjigjur pak më vonë.",
          },
          {
            t: "compare",
            good: {
              title: "I përshtatet",
              items: [
                "Tekst, kod, analizë, dizajn: punë e thellë mbi një detyrë.",
                "Gjërat që i shtyni vazhdimisht.",
                "Punë të vogla të grupuara: një pomodoro për të gjithë emailat.",
              ],
            },
            bad: {
              title: "Nuk i përshtatet",
              items: [
                "Punë që përbëhet nga ndërprerje (shërbimi i klientit, kujdestaria).",
                "Punë e thellë një orë ose më shumë: një bllok më i gjatë mund të jetë më i përshtatshëm.",
                "Takimet dhe puna në ekip.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro apo blloqe kohe në kalendar? Njëra nuk e përjashton tjetrën. Blloqet përcaktojnë **çfarë** do të bëni në cilën pjesë të ditës, pomodorot **si** do të punoni brenda bllokut.",
          },
        ],
      },
      {
        id: "gabimet",
        h2: "Gabime të shpeshta dhe si ta përshtatni teknikën me veten",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Duhet të jenë saktësisht 25 minuta.", fact: "25/5 është standardi i Cirillo-s. Shumë njerëzve u shkon më mirë 50/10 ose 15/3. E rëndësishme është një bllok i qëndrueshëm dhe një pushim i vërtetë." },
              { myth: "Kapërcimi i pushimit kursen kohë.", fact: "Pushimet janë pjesë e metodës. Pa pushime, vëmendja turbullohet që në orën e dytë." },
              { myth: "Edhe pomodoro i ndërprerë numërohet.", fact: "Në metodën origjinale pomodoro i ndërprerë nuk numërohet: filloni nga e para. Numëruesi tregon kohën tuaj të vërtetë të përqendrimit." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Ndonjëherë pyetet nëse kjo qasje ndihmon me ADHD-në. Shumë njerëz i gjejnë të dobishme blloqet me kohëmatës, por pyetjet për ADHD-në është më mirë t'i diskutoni me një specialist.",
          },
          {
            t: "cta",
            href: "/teste/tabela-schulte",
            title: "Ngrohni vëmendjen",
            text: "Një minutë me tabelën Schulte para pomodoros së parë është një mënyrë e mirë për të hyrë në ritmin e punës.",
            button: "Shko te tabela Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Pse pikërisht 25 minuta?",
        a: "Kështu e vendosi Francesco Cirillo: mjaft gjatë për të përparuar, mjaft shkurt sa fillimi të jetë i lehtë. Nuk ka studim që provon se 25 minuta janë ideale: përshtateni kohëzgjatjen me veten.",
      },
      {
        q: "Sa pomodoro duhet të bëj në ditë?",
        a: "Nuk ka numër të fiksuar. Në punën mendore shumë njerëz arrijnë 6–10 pomodoro në ditë; filloni me disa dhe shihni sa mund të bëni pa ra cilësia.",
      },
      {
        q: "Sa minuta është 1 pomodoro?",
        a: "Një pomodoro është 25 minuta punë plus 5 minuta pushim, pra rreth gjysmë ore. Një cikël me katër pomodoro bashkë me pushimin e gjatë zgjat rreth dy orë.",
      },
      {
        q: "Çfarë të bëj gjatë pushimit 5-minutësh?",
        a: "Gjëra që e rikthejnë vëmendjen: të ngriheni, të shtriheni, të ecni pak, të pini ujë, të shikoni larg. Të filloni një punë të re ose të zhyteni në mesazhe nuk është ide e mirë.",
      },
      {
        q: "Po nëse më ndërpresin në mes të pomodoros?",
        a: "Nëse mund të presë, shënojeni dhe kthehuni te puna. Nëse nuk mund të presë, ndalojeni pomodoron, zgjidheni çështjen dhe nisni një të ri.",
      },
      {
        q: "A punon ky kohëmatës Pomodoro pa internet?",
        a: "Po. Pasi hapet një herë, faqja punon në skedën e shfletuesit, pa llogari. Cilësimet dhe numëruesi i ditës mbeten vetëm në shfletuesin tuaj.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/teste/tabela-schulte", title: "Tabela Schulte", body: "Gjeni numrat me radhë pa e ndarë shikimin nga qendra." },
      { href: "/lojera-logjike/testi-bourdon", title: "Testi Bourdon", body: "Gjeni dhe numëroni shenjat objektiv: klasikja e vëmendjes së qëndrueshme." },
      { href: "/artikuj/kujtesa-e-punes", title: "Kujtesa e punës", body: "Pse kalimet mes detyrave e hanë vëmendjen." },
    ],
    published: "2026-12-20",
  },
];
