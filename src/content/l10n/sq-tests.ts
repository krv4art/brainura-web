// Faqet e testeve në shqip (sq.brainura.app, 20.12.2026, vendim i pronarit: i njëjti grup si gjuhët e tjera).
// Bërthamat — docs/growth/seo/pages/tests/<key>.sq.md, gjendja — STATUS_sq.md (depoja e aplikacionit).
// Frekuencat e kërkimit nuk janë mbledhur ende (në cloud nuk ka Keyword Planner): fjalët kyçe janë sipas normës së gjuhës.
// Faktet dhe burimet janë të njëjta si në EN. Drejtimi «ju» (si në aplikacion), thonjëza «…», përqindja ngjitur (50%).
// Testi i shpejtësisë së leximit mungon: IReST nuk ka normë për shqipen.

import type { TestPageContent } from "./index";

const U = "2026-12-20";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

/** Adresat në shqip (për lidhjet brenda tekstit). */
const P = {
  stroop: "/teste/testi-stroop",
  schulte: "/teste/tabela-schulte",
  reaction: "/teste/testi-i-reagimit",
  speedReading: "/artikuj/leximi-i-shpejte",
  memoryArticle: "/artikuj/si-te-permiresoni-kujtesen",
  workingMemory: "/artikuj/kujtesa-e-punes",
};

export const SQ_TESTS: TestPageContent[] = [
  // ───────────────────────── Testi i kujtesës ─────────────────────────
  {
    key: "memory-test",
    slug: "testi-i-kujteses",
    name: "Testi i kujtesës",
    blurb: "Përsëritni shifrat drejt, mbrapsht ose radhën e katrorëve në tabelë. Zbuloni kapacitetin e kujtesës suaj.",
    title: "Test kujtese online: kujtesa afatshkurtër dhe e punës",
    description:
      "Test kujtese falas online: mbani mend shifra drejt, mbrapsht ose katrorë në tabelë dhe zbuloni kapacitetin e kujtesës afatshkurtër. Rezultati menjëherë.",
    h1: "Test kujtese online",
    lead:
      "Sa shifra mund të mbani në mend? Ky test kujtese ju tregon një radhë, ju e përsëritni, dhe tjetra bëhet më e gjatë. Zgjidhni mënyrën: shifra drejt, shifra mbrapsht (test i kujtesës së punës) ose radhë katrorësh në tabelë.",
    sections: [
      {
        id: "cfare-mat",
        h2: "Çfarë mat ky test kujtese?",
        blocks: [
          {
            t: "p",
            text: "Testi mat **kapacitetin e kujtesës suaj**: radhën më të gjatë që mund ta përsërisni pa gabim menjëherë pasi e keni parë. Detyra të tilla janë ndër më të vjetrat në psikologji: përsëritja e shifrave është pjesë e shumë testeve standarde konjitive, ndërsa varianti me tabelë ndjek idenë e testit të blloqeve Corsi.",
          },
          {
            t: "table",
            head: ["Mënyra", "Çfarë kontrollon", "Kapaciteti tipik te të rriturit"],
            rows: [
              ["**Shifra**", "Kujtesa afatshkurtër: mbajtja dhe përsëritja e shifrave", "rreth 6–8 shifra"],
              ["**Shifra mbrapsht**", "Kujtesa e punës: mbajtja dhe përmbysja", "rreth 4–6 shifra"],
              ["**Radhë katrorësh**", "Kujtesa vizuale: vendet dhe radha e tyre", "rreth 5–7 katrorë"],
            ],
          },
        ],
      },
      {
        id: "si-zhvillohet",
        h2: "Si zhvillohet testi?",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Zgjidhni mënyrën", text: "Shifra, shifra mbrapsht ose tabelë; pastaj shtypni «Fillo»." },
              { title: "Shikoni", text: "Shifrat shfaqen një nga një; në tabelë katrorët ndizen njëri pas tjetrit." },
              { title: "Përsëritni", text: "Shkruani shifrat (në mënyrën mbrapsht — në radhë të kundërt) ose prekni katrorët në të njëjtën radhë." },
              { title: "Më gjatë", text: "Çdo përgjigje e saktë shton një element. Gabuat? Keni një provë të dytë me të njëjtën gjatësi." },
              { title: "Kapaciteti juaj", text: "Dy gabime radhazi e mbyllin testin. Rezultati është radha më e gjatë që përsëritët pa gabim." },
            ],
          },
        ],
      },
      {
        id: "rezultati",
        h2: "Çfarë do të thotë rezultati juaj?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "vlerësimi klasik i Miller-it për shifrat drejt" },
              { value: "3–5", label: "njësi njëherësh — sipas studimeve të mëvonshme" },
              { value: "5–6", label: "blloqe në testin Corsi te të rriturit e shëndetshëm" },
            ],
          },
          {
            t: "p",
            text: "Për dekada me radhë rregulli i George Miller-it «shtatë plus-minus dy» ishte pika kryesore e referimit, dhe shumica e të rriturve vërtet përsërisin 6–8 shifra drejt. Studimet e mëvonshme treguan se kufiri real është më afër **3–5 njësive**: arrijmë te shtata sepse i përsërisim shifrat me vete dhe i grupojmë. Kur një numër telefoni e mbani mend si «069 – 123 – 45 – 67», bëni pikërisht këtë.",
          },
          {
            t: "p",
            text: "Kapaciteti mbrapsht zakonisht është një deri në tre elemente më i shkurtër: përmbysja merr një pjesë të kapacitetit. Kapaciteti vizual në tabelë është pak më i vogël se ai i shifrave.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Rezultatet online ndryshojnë më shumë se në laborator: ndikojnë shpërqendrimet, madhësia e ekranit dhe mënyra e shkrimit. Më e dobishme janë tendencat tuaja — për shembull, nëse rezultati është më i mirë në mëngjes ose pas një gjumi të mirë.",
          },
        ],
      },
      {
        id: "afatshkurter",
        h2: "Kujtesa afatshkurtër: si të mbani mend një radhë të gjatë?",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Gruponi", text: "Bashkojini shifrat dy nga dy ose tre nga tre ndërsa shfaqen. Gjashtë shifra bëhen tre numra dyshifrorë — si te numri i telefonit." },
              { title: "Përsëritni me vete", text: "Përsëritja me vete me ritëm e mban radhën të freskët derisa të përgjigjeni." },
              { title: "Shihni një figurë në tabelë", text: "Në vend të katrorëve të veçantë, ndiqni rrugën që vizatojnë: vijë, zigzag, qoshe." },
              { title: "Mbrapsht: përmbyseni menjëherë", text: "Çdo shifër të re vendoseni para atyre që keni: në fund radha e kundërt është gati." },
            ],
          },
          {
            t: "p",
            text: "Dallimin mes kujtesës afatshkurtër dhe [kujtesës së punës](" + P.workingMemory + ") e shpjegojmë në një artikull të veçantë.",
          },
        ],
      },
      {
        id: "zhvillimi",
        h2: "A mund të rritet kapaciteti i kujtesës?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "shifra: kapaciteti i një studenti pas mbi 200 orësh stërvitje" },
              { value: "≈ 6", label: "shkronja: kapaciteti për shkronjat nuk ndryshoi" },
            ],
          },
          {
            t: "p",
            text: "Në një studim të njohur, një student i kthente grupet e shifrave në kohë vrapimi që i njihte mirë. Kapaciteti për shifrat u rrit ndjeshëm, ndërsa ai për shkronjat mbeti siç ishte. E njëjta pamje del edhe në studimet për stërvitjen e trurit: përparimi është real, **por kryesisht kufizohet te ajo që stërvitni**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Ekziston një test që mat kujtesën fotografike.",
                fact: "Për kujtesë të vërtetë fotografike te të rriturit pothuajse nuk ka të dhëna bindëse. Njerëzit me kujtesë fenomenale pothuajse gjithmonë përdorin teknika të mësuara.",
              },
            ],
          },
          {
            t: "p",
            text: "Për vëmendjen mund të provoni [tabelën Schulte](" + P.schulte + "); sa i qëndroni shpërqendrimeve e tregon [testi Stroop](" + P.stroop + "). Çfarë e ndihmon vërtet kujtesën, lexojeni në artikullin [si të përmirësoni kujtesën](" + P.memoryArticle + ").",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Cili është një rezultat i mirë në testin e kujtesës?",
        a: "Shumica e të rriturve përsërisin 6–8 shifra drejt dhe 4–6 mbrapsht. Në tabelë zakonisht 5–7 katrorë. Rezultati varet nga gjumi, stresi dhe vëmendja: bëjeni testin disa herë dhe shikoni nivelin tuaj të zakonshëm, jo një provë të vetme.",
      },
      {
        q: "Cili është dallimi mes kujtesës afatshkurtër dhe kujtesës së punës?",
        a: "Kujtesa afatshkurtër e mban informacionin për disa sekonda — për shembull, një numër telefoni që sapo dëgjuat. Kujtesa e punës ju lejon edhe të punoni me të: ta përmbysni, ta lidhni, të llogaritni. Përsëritja e shifrave drejt është kujtesë afatshkurtër, përsëritja mbrapsht — kujtesë e punës.",
      },
      {
        q: "A ka edhe test të kujtesës vizuale?",
        a: "Po: mënyra «Radhë katrorësh» mat kujtesën vizuale. Katrorët ndizen një nga një dhe ju i prekni në të njëjtën radhë. Ndryshe nga shifrat, kjo mbështetet te kujtesa vizuale dhe hapësinore.",
      },
      {
        q: "A është ky test për demencën?",
        a: "Jo. Është një detyrë e shkurtër për kureshtje dhe stërvitje, jo test mjekësor; një rezultat i dobët në një ditë nuk thotë pothuajse asgjë. Nëse ju shqetësojnë ndryshimet e kujtesës te vetja ose te dikush i afërt, drejtohuni te mjeku: për këtë ka mjete me besueshmëri të provuar.",
      },
      {
        q: "A ekziston një test për kujtesën fotografike?",
        a: "Në fakt jo: te të rriturit pothuajse nuk ka prova për kujtesë të vërtetë fotografike. Kujtimi shumë i gjallë i figurave (kujtesa eidetike) është përshkruar te pak fëmijë dhe praktikisht nuk ndeshet te të rriturit. Njerëzit me kujtesë fenomenale mbështeten te teknika të mësuara, jo te një «kamerë në kokë».",
      },
      {
        q: "A mund ta rris kapacitetin e kujtesës?",
        a: "Me stërvitje dhe strategji — po, por kryesisht për materialin që stërvitni. Në një studim të njohur, një student, duke i grupuar shifrat në kohë vrapimi të njohura, e çoi kapacitetin për shifrat nga rreth 7 në 80 në mbi 200 orë; kujtesa për shkronjat mbeti në nivelin e zakonshëm 6.",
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
      title: "Stërvitje e kujtesës, disa minuta në ditë",
      body: "Aplikacioni Brainura ka lojëra kujtese si «Çiftet e kartave» dhe «Matrica e mendjes», që vështirësohen bashkë me ju, si edhe 21 lojëra të tjera të shkurtra për vëmendjen, shpejtësinë dhe logjikën. Pa reklama.",
    },
    updated: U,
  },

  // ───────────────────────── Testi Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "testi-stroop",
    name: "Testi Stroop",
    blurb: "Zgjidhni ngjyrën e bojës, jo fjalën. Matni efektin tuaj Stroop.",
    title: "Testi Stroop online: matni efektin tuaj Stroop",
    description:
      "Bëni testin Stroop online: zgjidhni ngjyrën e bojës, jo fjalën. Efekti juaj Stroop në milisekonda dhe pse leximi ju pengon.",
    h1: "Testi Stroop online",
    lead:
      "Në ekran shfaqet emri i një ngjyre, i shkruar me bojë me ngjyrë. Klikoni **ngjyrën e bojës**, jo fjalën që lexoni. Ky test Stroop duket i lehtë — derisa fjala dhe ngjyra të bien ndesh me njëra-tjetrën.",
    sections: [
      {
        id: "si-funksionon",
        h2: "Si funksionon testi Stroop: fjalë dhe ngjyra",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "fjalë, një nga një" },
              { value: "4", label: "ngjyra: e kuqe, jeshile, blu, e verdhë" },
              { value: "½", label: "e fjalëve kanë ngjyrën që përputhet me kuptimin" },
            ],
          },
          {
            t: "p",
            text: "Te gjysma e fjalëve kuptimi dhe ngjyra janë të njëjta (**përputhen**), te gjysma tjetër jo (**nuk përputhen**). Shtypni butonin që i përgjigjet ngjyrës së bojës ose një nga shkronjat K, J, B, V në tastierë.",
          },
          {
            t: "table",
            caption: "Rezultati juaj",
            head: ["Treguesi", "Çfarë do të thotë"],
            rows: [
              ["Përputhen", "Koha mesatare te fjalët që përputhen"],
              ["Nuk përputhen", "Koha mesatare te fjalët që nuk përputhen"],
              ["**Efekti Stroop**", "Diferenca mes tyre: çmimi i interferencës"],
              ["Saktësia", "Pjesa e përgjigjeve të sakta; koha llogaritet vetëm nga përgjigjet e sakta"],
            ],
          },
        ],
      },
      {
        id: "shembull",
        h2: "Si ta lexoni rezultatin: shembull",
        blocks: [
          {
            t: "table",
            caption: "Shembull (numra të sajuar)",
            head: ["Treguesi", "Numri", "Çfarë do të thotë"],
            rows: [
              ["Përputhen", "640 ms", "Shpejt: fjala dhe ngjyra thonë të njëjtën gjë"],
              ["Nuk përputhen", "780 ms", "Më ngadalë: fjala pengon"],
              ["**Efekti Stroop**", "140 ms", "780 − 640: çmimi i interferencës"],
              ["Saktësia", "96%", "Pothuajse pa gabime: kohët mund të krahasohen"],
            ],
            note: "Shembull i sajuar për shpjegim. Treguesit tuaj varen nga pajisja, ora e ditës dhe lodhja: krahasoni vetëm provat tuaja.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Testi nuk mat inteligjencën dhe nuk vendos diagnozë. Tregon vetëm sa ju pengon leximi automatik në këtë detyrë.",
          },
        ],
      },
      {
        id: "efekti-stroop",
        h2: "Pse është kaq e vështirë: efekti Stroop",
        blocks: [
          {
            t: "p",
            text: "Kush lexon mirë, lexon automatikisht: nuk mund ta shikoni një fjalë të njohur pa e lexuar. Emërtimi i ngjyrës, përkundrazi, është një hap i vetëdijshëm. Kur të dyja rrugët çojnë te përgjigje të ndryshme, fjala e lexuar përplaset me ngjyrën që duhet të thoni, dhe zgjidhja e kësaj përplasjeje merr kohë. Kjo ndodh pikërisht kur shihni fjalën «E KUQE» të shkruar me bojë blu.",
          },
          {
            t: "table",
            head: ["Shpjegimi", "Ideja"],
            rows: [
              ["**Shpejtësia e përpunimit**", "Fjalët përpunohen më shpejt se ngjyrat dhe mbërrijnë të parat"],
              ["**Automatizmi**", "Leximi kërkon më pak vëmendje se emërtimi i ngjyrës dhe ndodh vetvetiu"],
              ["**Modelet bashkëkohore**", "Bashkojnë të dyja idetë: rruga më e fortë, më e stërvitur ndërhyn derisa vëmendja ta frenojë"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Eksperimenti origjinal i vitit 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "fjalë në çdo kartë të eksperimentit të Stroop-it" },
              { value: "≈ 74%", label: "kohë shtesë te konflikti krahasuar me katrorët me ngjyrë" },
              { value: "≈ 400", label: "studime në përmbledhjen e vitit 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop krahasoi sa shpejt pjesëmarrësit emërtonin ngjyrën e bojës së fjalëve në konflikt me shpejtësinë e emërtimit të ngjyrës së katrorëve të thjeshtë me ngjyrë. Leximi me zë i fjalëve, përkundrazi, pothuajse nuk ndikohej nga ngjyra e bojës. Thelbi i efektit qëndron te kjo **asimetri**: procesi automatik prish atë të kontrolluar, jo anasjelltas.",
          },
        ],
      },
      {
        id: "cfare-mat",
        h2: "Çfarë mat testi Stroop?",
        blocks: [
          {
            t: "p",
            text: "Detyra Stroop izolon aftësinë për të frenuar një zakon të fortë dhe është bërë matja standarde e **frenimit** (inhibicionit). Frenimi, bashkë me kujtesën e punës dhe fleksibilitetin konjitiv, është një nga funksionet kryesore ekzekutive. Variante të detyrës përdoren në kërkime për:",
          },
          { t: "ul", items: ["vëmendjen", "plakjen", "lodhjen", "dygjuhësinë"] },
          {
            t: "callout",
            kind: "warning",
            text: "Specialistët përdorin versione të standardizuara dhe karta të shtypura si pjesë të një ekzaminimi më të gjerë. Testi online nuk vlerëson asgjë, por është një mënyrë e qartë për të ndjerë si funksionon vëmendja juaj.",
          },
        ],
      },
      {
        id: "variantet",
        h2: "Variantet e detyrës Stroop",
        blocks: [
          {
            t: "table",
            head: ["Varianti", "Detyra"],
            rows: [
              ["**Emocional**", "Emërtimi i ngjyrës së fjalëve me ngarkesë emocionale; vonesat tregojnë çfarë e tërheq vëmendjen"],
              ["**Numerik**", "Zgjedhja e numrit fizikisht më të madh kur numri i madh është shkruar me shkronja të vogla"],
              ["**Hapësinor**", "Reagimi ndaj drejtimit të shigjetës ose ndaj një fjale si «MAJTAS» që qëndron në anën e gabuar"],
              ["**I kundërt**", "Leximi i fjalës duke shpërfillur ngjyrën: shumë më e lehtë — vetë asimetria e origjinalit"],
            ],
          },
        ],
      },
      {
        id: "permiresimi",
        h2: "Si ta përmirësoni rezultatin?",
        blocks: [
          {
            t: "p",
            text: "Me stërvitje, diferenca mes fjalëve që përputhen dhe atyre që nuk përputhen zakonisht zvogëlohet. Dy truke ndihmojnë shumë njerëz:",
          },
          {
            t: "ul",
            items: [
              "**Zbutni shikimin**, që të shihni njollën e ngjyrës, jo fjalën.",
              "**Thoni ngjyrën me vete** — para se fjala të «rrjedhë» në vetëdije.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Shpejtësia dhe saktësia shkëmbehen me njëra-tjetrën, shikoni të dyja. Një efekt i vogël me shumë gabime nuk është rezultati më i mirë.",
          },
          {
            t: "p",
            text: "Provoni edhe [tabelën Schulte](" + P.schulte + ") për kërkimin vizual dhe [testin e reagimit](" + P.reaction + ") për shpejtësinë e pastër. Në aplikacionin Brainura, «Testi Stroop» është një nga 23 lojërat e shkurtra me nivel që përshtatet me ju.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Çfarë është efekti Stroop?",
        a: "Është vonesa që lind kur kuptimi i një fjale bie ndesh me ngjyrën me të cilën është shkruar. Emërtimi i ngjyrës së fjalës «E KUQE» të shkruar me bojë blu merr më shumë kohë dhe çon më shpesh në gabim sesa një fjalë ngjyra e së cilës përputhet me kuptimin.",
      },
      {
        q: "Çfarë është testi Stroop?",
        a: "Është një detyrë ku emërtoni ose klikoni sa më shpejt ngjyrën e bojës, duke shpërfillur kuptimin e emrave të ngjyrave. Kryesisht mat aftësinë për të frenuar një reagim automatik (leximin) për t'i lënë vend atij që kërkohet (emërtimit të ngjyrës), pra frenimin, një nga funksionet ekzekutive.",
      },
      {
        q: "Çfarë mat testi Stroop?",
        a: "Vëmendjen selektive dhe frenimin: sa mirë përqendroheni te ajo që duhet dhe e frenoni leximin automatik. Rezultati është çmimi i interferencës — diferenca e kohës mes fjalëve që nuk përputhen dhe atyre që përputhen.",
      },
      {
        q: "Cili është një rezultat i mirë?",
        a: "Pothuajse të gjithë ngadalësohen te fjalët që nuk përputhen, prandaj një diferencë pozitive është normale. Një diferencë e vogël me saktësi të lartë tregon se e përballoni mirë interferencën. Rezultatet ndryshojnë shumë nga prova në provë: krahasoni disa në të njëjtën pajisje.",
      },
      {
        q: "Kush e zbuloi efektin Stroop?",
        a: "Psikologu amerikan John Ridley Stroop i botoi eksperimentet e tij klasike në vitin 1935, në tezën e doktoraturës. Që emërtimi i ngjyrës është më i ngadaltë se leximi i fjalës dihej më parë; Stroop tregoi sa shumë e ngadalësojnë emërtimin e ngjyrës fjalët në konflikt.",
      },
      {
        q: "A mund ta bëj testin Stroop nëse kam vështirësi të dalloj ngjyrat?",
        a: "Mund të provoni, por nëse disa nga katër ngjyrat i dalloni me vështirësi, rezultati do të masë shikimin tuaj të ngjyrave, jo efektin Stroop. Si ndihmë, në butona janë shkruar emrat e ngjyrave.",
      },
      {
        q: "A është ky test mjekësor apo diagnostikues?",
        a: "Jo. Specialistët përdorin versione të standardizuara të detyrës Stroop si pjesë të një ekzaminimi më të gjerë. Ky version online është për kureshtje dhe stërvitje; rezultati nuk thotë asgjë për shëndetin tuaj.",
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
      title: "Luajeni testin Stroop çdo ditë",
      body: "Loja «Testi Stroop» në aplikacionin Brainura vështirësohet bashkë me ju; ju presin edhe 22 lojëra të tjera të shkurtra për kujtesën, vëmendjen dhe logjikën. Pa reklama.",
    },
    updated: U,
  },

  // ───────────────────────── Testi i reagimit ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "testi-i-reagimit",
    name: "Testi i reagimit",
    blurb: "Prekni sapo fusha të bëhet jeshile. Pesë prova, koha mesatare e reagimit në milisekonda.",
    title: "Test reagimi online: matni kohën e reagimit",
    description:
      "Test reagimi falas online: klikoni sapo fusha të bëhet jeshile dhe matni kohën e reagimit në milisekonda. Sa është norma dhe nga çfarë varet?",
    h1: "Test reagimi online",
    lead:
      "Prisni që fusha të bëhet jeshile, pastaj klikoni sa më shpejt (ose prekni ekranin, ose shtypni tastin e hapësirës). Pas pesë provash, ky test reagimi ju tregon kohën mesatare të reagimit në milisekonda. Falas, pa regjistrim.",
    sections: [
      {
        id: "si-funksionon",
        h2: "Si funksionon testi i reagimit?",
        blocks: [
          { t: "p", text: "Ky është test i **reagimit të thjeshtë**: një sinjal, një përgjigje." },
          {
            t: "steps",
            items: [
              { title: "Filloni", text: "Klikoni fushën: ajo bëhet e kuqe." },
              { title: "Prisni", text: "1,5–4,5 sekonda: momentin nuk mund ta parashikoni." },
              { title: "Klikoni te jeshilja", text: "Koha nis në çastin kur fusha bëhet jeshile dhe ndalon me klikimin, prekjen ose tastin." },
              { title: "Pesë herë", text: "Do të shihni çdo rezultat, provën më të shpejtë dhe më të ngadaltë, si dhe mesataren." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Për një rezultat të drejtë shikoni **mesataren**, jo klikimet e veçanta: një klikim me fat nuk thotë asgjë, ndërsa pesë prova radhazi e balancojnë rastësinë. Mesatarja juaj më e mirë ruhet në këtë shfletues.",
          },
        ],
      },
      {
        id: "norma",
        h2: "Koha e reagimit te njeriu: sa është norma?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "ndaj dritës, në laborator" },
              { value: "≈ 160 ms", label: "ndaj zërit, në laborator" },
              { value: "250–350 ms", label: "tipike në testet në shfletues" },
            ],
          },
          {
            t: "p",
            text: "Koha e reagimit te njeriu matet prej më shumë se 150 vjetësh. Përmbledhjet e studimeve laboratorike japin për studentët universitarë rreth 190 ms ndaj dritës dhe rreth 160 ms ndaj zërit; këto shifra janë matur me pajisje që pothuajse nuk shtojnë vonesë.",
          },
          {
            t: "p",
            text: "Testi online tregon gjithmonë më shumë. Një ekran 60 Hz e vizaton figurën e re vetëm çdo 16,7 ms, shfletuesit i duhet kohë për ta shfaqur jeshilen; miu, tastiera dhe sidomos ekrani me prekje shtojnë vonesën e tyre. Te i njëjti person, diferenca mes dy pajisjeve mund të jetë 30–60 ms.",
          },
          {
            t: "table",
            head: ["Rezultati mesatar në këtë test", "Çfarë do të thotë zakonisht"],
            rows: [
              ["Nën 200 ms", "Shumë i shpejtë ose pajisje shumë e shpejtë (mi me kabllo, ekran me frekuencë të lartë)"],
              ["200–250 ms", "Reagim i shpejtë"],
              ["250–350 ms", "Diapazoni i zakonshëm për testet në shfletues"],
              ["Mbi 350 ms", "Më ngadalë se zakonisht: shpesh telefoni, lodhja ose shpërqendrimi"],
            ],
            note: "Kjo është për orientim, jo normë. Testi nuk zëvendëson ekzaminimin mjekësor: rezultati nuk thotë asgjë për shëndetin tuaj.",
          },
        ],
      },
      {
        id: "drite-ze",
        h2: "Drita apo zëri: ndaj cilit reagojmë më shpejt?",
        blocks: [
          {
            t: "p",
            text: "Ndaj zërit reagojmë më shpejt se ndaj dritës: në laborator rreth 160 ms kundrejt 190 ms. Prandaj një test me sinjal zanor jep gjithmonë numra më të mirë se një test vizual, dhe rezultatet e testeve të ndryshme nuk mund të krahasohen drejtpërdrejt.",
          },
          {
            t: "p",
            text: "Këtu sinjali është vizual: ndryshon ngjyra e fushës. Pra, në rezultat ndikojnë edhe ekrani, largësia e shikimit dhe drita në dhomë.",
          },
        ],
      },
      {
        id: "faktoret",
        h2: "Çfarë ndikon te koha e reagimit?",
        blocks: [
          {
            t: "table",
            head: ["Faktori", "Ndikimi"],
            rows: [
              ["**Gjumi**", "Mungesa e gjumit e ngadalëson me siguri reagimin, e bën të paqëndrueshëm dhe krijon zbrazëti në vëmendje."],
              ["**Mosha**", "Një analizë e mijëra të rriturve në Mbretërinë e Bashkuar tregoi se reagimi i thjeshtë zgjatet gradualisht me moshën dhe se dallimet mes njerëzve rriten."],
              ["**Vëmendja**", "Mendimet e shpërndara, një telefon që dridhet ose një seri e gjatë kushtojnë milisekonda."],
              ["**Ngrohja**", "Provat e para të serisë zakonisht janë më të ngadaltat."],
              ["**Pajisja**", "Frekuenca e rifreskimit të ekranit, vonesa e hyrjes dhe ngarkesa e shfletuesit."],
            ],
          },
        ],
      },
      {
        id: "e-thjeshte-me-zgjedhje",
        h2: "Reagimi i thjeshtë dhe me zgjedhje: llojet e testeve të reagimit",
        blocks: [
          {
            t: "table",
            head: ["Detyra", "Çfarë duhet të bëjë truri", "Shembull"],
            rows: [
              ["**E thjeshtë**", "Të vërejë një sinjal dhe të japë një përgjigje", "Ky test"],
              ["**Me zgjedhje**", "Të zgjedhë një nga disa përgjigje: sa më shumë opsione, aq më e gjatë koha e vendimit (ligji i Hick-ut, 1952)", "Një buton i veçantë për çdo ngjyrë"],
              ["**Me interferencë**", "Plus frenimi i një reagimi automatik të gabuar", "[Testi Stroop](" + P.stroop + ")"],
            ],
          },
        ],
      },
      {
        id: "rezultat-i-drejte",
        h2: "Këshilla për një rezultat të drejtë",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Bëhuni gati", text: "Vendoseni gishtin te butoni i miut, te paneli me prekje ose te tasti i hapësirës." },
              { title: "Lehtësoni kompjuterin", text: "Mbyllni skedat e rënda dhe në laptop çaktivizoni kursimin e energjisë." },
              { title: "Ngrohuni", text: "Bëni një seri prove dhe numëroni vetëm dy-tre seritë pasuese." },
              { title: "Krahasoni drejt", text: "Vetëm me rezultatet tuaja të mëparshme në të njëjtën pajisje." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Po koha e reagimit në timon?",
            text: "Kur llogaritet distanca e frenimit, koha e reagimit zakonisht merret rreth një sekondë. Kjo nuk bie ndesh me 250 ms të këtij testi: në timon duhet së pari ta shihni rrezikun e papritur, ta njihni, të vendosni të frenoni dhe ta çoni këmbën te pedali. Këtu, përkundrazi, gishti juaj pret gati një sinjal që e njihni.",
          },
        ],
      },
      {
        id: "zhvillimi",
        h2: "A mund të zhvillohet reagimi?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Kush e stërvit reagimin në një lojë, shpejtohet në gjithçka.",
                fact: "Shpejtoheni te detyra që stërvitni. Prova se kjo kalon te aftësi shumë të ndryshme të përditshme ka shumë më pak.",
              },
            ],
          },
          {
            t: "p",
            text: "Baza e sigurt e një reagimi të shpejtë është gjumi, lëvizja e rregullt dhe pak shpërqendrime. Nëse ju pëlqejnë sfida të tilla, aplikacioni Brainura ka lojën «Refleksi» dhe 22 lojëra të tjera të shkurtra për kujtesën, vëmendjen, shpejtësinë dhe logjikën; vështirësia përshtatet me ju.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Sa ms është një kohë e mirë reagimi?",
        a: "Në një test të tillë në shfletues, një mesatare nën 250 ms konsiderohet e shpejtë, ndërsa shumë njerëz janë mes 250 dhe 350 ms. Meqë pajisja shton vonesën e saj, ky numër vlen më së shumti për të krahasuar rezultatet tuaja me të njëjtin ekran dhe të njëjtin mi.",
      },
      {
        q: "Sa është koha mesatare e reagimit te njeriu?",
        a: "Në studimet laboratorike me pajisje të posaçme, reagimi i thjeshtë vizual te të rriturit e rinj është rreth 190–250 ms; reagimi ndaj zërit zakonisht është pak më i shpejtë se ai ndaj dritës. Në testet në shfletues numri është më i lartë për shkak të vonesës së ekranit dhe të hyrjes.",
      },
      {
        q: "A janë e njëjta gjë koha e reagimit dhe shpejtësia e reagimit?",
        a: "Në të folurit e përditshëm po: të dyja tregojnë kohën nga sinjali te përgjigja. Por «shpejtësia e reaksionit» përdoret edhe në kimi — atje bëhet fjalë për sa shpejt ecën një reaksion kimik. Kjo faqe mat vetëm sa shpejt i përgjigjet njeriu një sinjali.",
      },
      {
        q: "Pse reagimi im është më i ngadaltë në telefon?",
        a: "Ekrani me prekje dhe displeji i telefonit shtojnë vonesë mes ndryshimit të ngjyrës dhe regjistrimit të prekjes. Numrat më të ulët arrihen në kompjuter me mi me kabllo dhe monitor me frekuencë të lartë.",
      },
      {
        q: "A ngadalësohemi me moshën?",
        a: "Mesatarisht po. Studimet e mëdha tregojnë se reagimi i thjeshtë zgjatet gradualisht gjatë moshës madhore, më dukshëm në moshën e thyer, ndërsa dallimet mes njerëzve janë të mëdha.",
      },
      {
        q: "A është ky test mjekësor i reflekseve?",
        a: "Jo. Reflekset që kontrollojnë mjekët (për shembull, refleksi i gjurit) ose testet e alergjisë ekzaminojnë sistemin nervor dhe organizmin — diçka krejt tjetër. Kjo faqe mat vetëm sa shpejt reagoni ndaj një sinjali.",
      },
      {
        q: "Çfarë ndodh nëse klikoj shumë herët?",
        a: "Prova nuk numërohet dhe raundi përsëritet. Koha e pritjes para jeshiles është e rastësishme (1,5–4,5 sekonda), prandaj nuk ka kuptim të përpiqeni ta parashikoni momentin.",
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
      title: "Stërvitni reagimin çdo ditë",
      body: "Aplikacioni Brainura ka lojën «Refleksi» dhe 22 lojëra të tjera të shkurtra për kujtesën, vëmendjen dhe logjikën. Pesë minuta në ditë, pa reklama.",
    },
    updated: U,
  },

  // ───────────────────────── Tabela Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "tabela-schulte",
    name: "Tabela Schulte",
    blurb: "Gjeni me radhë numrat nga 1 deri në 25. Ushtrimi klasik për vëmendjen dhe kërkimin vizual.",
    title: "Tabela Schulte online: ushtrim falas për vëmendjen",
    description:
      "Tabela Schulte online: gjeni numrat me radhë në tabela nga 3×3 deri në 7×7 dhe matni kohën. Çfarë është, si të punoni me të, plan javor dhe shikimi periferik.",
    h1: "Tabela Schulte online",
    lead:
      "Gjeni numrat nga 1 deri në 25 me radhë dhe sa më shpejt: zgjidhni madhësinë e tabelës Schulte, shtypni «Fillo» dhe prekni numrat një nga një. Gabimet numërohen, por nuk e ndalin orën.",
    sections: [
      {
        id: "cfare-eshte",
        h2: "Çfarë është tabela Schulte?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "tabela klasike, numrat nga 1 deri në 25" },
              { value: "3×3 – 7×7", label: "madhësitë në këtë faqe" },
              { value: "≈ 5 min", label: "në ditë mjaftojnë plotësisht" },
            ],
          },
          {
            t: "p",
            text: "Një katror me numra të shpërndarë rastësisht: detyra është t'i gjeni në rend rritës. Tabela e ka marrë emrin nga psikiatri gjerman Walter Schulte dhe fillimisht u krijua për të vëzhguar vëmendjen: për të parë sa shpejt hyn njeriu në detyrë, nëse ritmi i tij mbetet i qëndrueshëm dhe kur fillon lodhja.",
          },
          {
            t: "p",
            text: "Sot tabela përdoret më shumë për stërvitje: në kurset e leximit të shpejtë pritet që t'i mësojë sytë të kapin më shumë me një shikim, ndërsa shumë njerëz e përdorin si ngrohje të shkurtër të vëmendjes para punës ose mësimit.",
          },
        ],
      },
      {
        id: "si-te-punoni",
        h2: "Si të punoni me tabelën Schulte: hap pas hapi",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Zgjidhni tabelën", text: "Për fillim mjaftojnë 3×3 ose 4×4; madhësia klasike është 5×5." },
              { title: "Shtypni «Fillo»", text: "Numrat shfaqen dhe koha nis." },
              { title: "Prekni me radhë", text: "Së pari 1, pastaj 2, 3 e kështu me radhë deri te i fundit. Numrat e gjetur zbehen." },
              { title: "Shikoni rezultatin", text: "Te numri i fundit ora ndalon dhe shihni kohën dhe gabimet tuaja." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Shikimi në qendër",
            text: "Te tabelat me brinjë çift (4×4, 6×6) një pikë e vogël e kuqe tregon qendrën, te ato tek qendra është katrori i mesit. Mbajeni shikimin aty dhe kërkojeni numrin tjetër me shikimin periferik, në vend që t'i kontrolloni katrorët një nga një.",
          },
        ],
      },
      {
        id: "plani-javor",
        h2: "Si të stërviteni: një plan i thjeshtë javor",
        blocks: [
          {
            t: "table",
            head: ["Dita", "Çfarë bëni", "Pse"],
            rows: [
              ["1–2", "Dy-tre tabela 4×4 pa nxitim", "Të gjeni ritmin: qendra, shikimi, radha"],
              ["3–4", "Tri tabela 5×5", "Madhësia klasike, rekordi juaj i parë"],
              ["5", "Një 5×5 dhe një 6×6", "Të kontrolloni që përparimi nuk është rastësi"],
              ["6–7", "Tri deri në pesë tabela 5×5 kur të doni", "Të krahasoni mëngjesin me mbrëmjen"],
            ],
            note: "Ky është shembull, jo rregull: rregullsia ka më shumë rëndësi se numri i tabelave.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Gabime të shpeshta",
            text: "Ndjekja e kohës në kurriz të saktësisë, shikimi i çdo numri veç e veç në vend të shikimit periferik dhe vazhdimi kur lodhja e ka përkeqësuar tashmë rezultatin.",
          },
        ],
      },
      {
        id: "shikimi-periferik",
        h2: "Ushtrime për shikimin periferik: si të bëheni më të shpejtë",
        blocks: [
          {
            t: "ul",
            items: [
              "**Çlironi shikimin.** Kërcimi nga katrori në katror është i ngadaltë; një shikim i butë në qendër ju ndihmon të shihni numrat në skaje.",
              "**Hidhini sytë fillimisht mbi gjithë tabelën.** Para se të kërkoni 1-shin, kalojini me sy të gjithë katrorët: një pjesë e vendeve mbahet mend vetvetiu.",
              "**Mbajeni ritmin të qëndrueshëm.** Nxitimi çon në gabime dhe në kërkimin e numrave që i keni prekur tashmë. Së pari saktësia, shpejtësia vjen vetë.",
              "**Kaloni te tabela më e madhe kur bëhet e lehtë.** Nëse 5×5 shkon rrjedhshëm, provoni 6×6 dhe 7×7.",
              "**Ndaluni kur ende po përparoni.** Tre deri në pesë tabela mjaftojnë; nëse koha fillon të zgjatet përsëri, kjo është shenjë për të ndaluar.",
            ],
          },
          {
            t: "p",
            text: "Nëse stërviteni për [leximin e shpejtë](" + P.speedReading + "), lexoni edhe çfarë thonë studimet: shikimi periferik ka kufij që nuk zgjerohen me stërvitje.",
          },
        ],
      },
      {
        id: "kuq-zi",
        h2: "Tabela kuq-zi e Gorbov-it dhe variante të tjera",
        blocks: [
          {
            t: "table",
            head: ["Varianti", "Si funksionon", "Çfarë jep"],
            rows: [
              ["**Shkronja**", "Alfabeti në vend të numrave", "Një radhë e re për të kërkuar"],
              ["**Mbrapsht**", "Nga 25 te 1", "Thyen zakonin e numërimit përpara"],
              ["**Tabela kuq-zi** (Gorbov–Schulte)", "Numra me dy ngjyra: të zinjtë në rend rritës, të kuqtë në rend zbritës, me radhë", "Kalimi i vëmendjes mes dy detyrave"],
            ],
          },
          {
            t: "p",
            text: "Tabela kuq-zi e Gorbov-it konsiderohet shumë më e vështirë se ajo e zakonshme: mbani dy numërime njëherësh, dhe kjo në vetvete është stërvitje e vëmendjes fleksibile. Këto variante kanë kuptim pasi tabela klasike të jetë bërë e lehtë.",
          },
        ],
      },
      {
        id: "dobia",
        h2: "Për çfarë ndihmon tabela Schulte dhe për çfarë jo?",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Ndihmon",
              items: ["Të gjeni numrat në tabelë gjithnjë e më shpejt", "Ngrohje e shkurtër dhe e ndershme për vëmendjen", "Mënyrë për të parë si ndikojnë gjumi dhe lodhja te përqendrimi"],
            },
            bad: {
              title: "Nuk ndihmon (sipas të dhënave të sotme)",
              items: ["Të lexoni shumë më shpejt me të njëjtin kuptim", "Për vëmendje më të mirë jashtë tabelës, në jetën e përditshme"],
            },
          },
          {
            t: "p",
            text: "Një përmbledhje e kërkimeve për leximin tregon se ushtrimet e syve nuk ju lejojnë të lexoni shumë më shpejt pa humbur kuptimin. Edhe përmbledhja e studimeve për stërvitjen e trurit gjeti se përparimi mbetet kryesisht te detyra e stërvitur. Pra, shikojeni tabelën Schulte si stërvitje vëmendjeje, jo si shkurtore drejt leximit të shpejtë.",
          },
          {
            t: "cta",
            href: P.stroop,
            title: "Edhe një ushtrim për vëmendjen",
            text: "Testi Stroop: zgjidhni ngjyrën e bojës, jo fjalën, dhe ndjeni si pengon leximi automatik.",
            button: "Shko te testi",
          },
          {
            t: "p",
            text: "Shpejtësinë e pastër mund ta matni me [testin e reagimit](" + P.reaction + ").",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Çfarë është tabela Schulte?",
        a: "Një tabelë katrore ku numrat nga 1 deri në 25 janë vendosur rastësisht (klasikisht 5×5). Duhet t'i gjeni dhe t'i tregoni numrat në rend rritës sa më shpejt. Përdoret për të stërvitur vëmendjen, kërkimin vizual dhe shikimin periferik.",
      },
      {
        q: "Për çfarë shërben tabela Schulte?",
        a: "Kryesisht stërvit kërkimin vizual dhe vëmendjen e qëndrueshme: mësoni të gjeni shpejt atë që duhet mes numrave të ngjashëm. Shpesh thuhet se tabela e zgjeron fushën e shikimit, por për këtë nuk ka prova bindëse. Më e ndershme është ta quash stërvitje për këtë detyrë.",
      },
      {
        q: "Cila është një kohë e mirë për tabelën 5×5?",
        a: "Për versionet online nuk ka normë të përbashkët: koha varet nga pajisja, madhësia e tabelës dhe mënyra e prekjes. Në stërvitjet e para rezultati zakonisht përmirësohet shpejt, prandaj shikoni rekordin tuaj, jo atë të të tjerëve.",
      },
      {
        q: "Sa duhet të stërvitem në ditë?",
        a: "Disa tabela, rreth 5 minuta në ditë, mjaftojnë. Seancat e shkurtra dhe të rregullta funksionojnë më mirë se një seancë e gjatë; kur fillon lodhja, koha ndalon së përmirësuari.",
      },
      {
        q: "A ndihmon tabela Schulte për leximin e shpejtë?",
        a: "Në kurset e leximit të shpejtë përdoret që sytë të kapin më shumë me një shikim. Kërkuesit e leximit janë skeptikë: tabela vetë nuk e shpejton leximin me të njëjtin kuptim. Është stërvitje e vëmendjes, jo shkurtore drejt leximit të shpejtë.",
      },
      {
        q: "A duhet t'i lëviz sytë apo ta mbaj shikimin në qendër?",
        a: "Këshilla klasike është ta mbani shikimin pranë qendrës dhe t'i kërkoni numrat me shikimin periferik. Filloni me kërkim të lirë dhe, kur të shpejtoheni, provoni ta fiksoni shikimin në qendër.",
      },
      {
        q: "Çfarë është tabela kuq-zi?",
        a: "Një variant më i vështirë me numra me dy ngjyra (tabela Gorbov–Schulte). Numrat e zinj i tregoni në rend rritës dhe të kuqtë në rend zbritës, me radhë, pra kaloni vazhdimisht mes dy detyrave.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Tabela Schulte çdo ditë, në xhepin tuaj",
      body: "Loja «Tabelat Schulte» në aplikacionin Brainura rritet bashkë me ju nivel pas niveli; ka edhe 22 lojëra të tjera të shkurtra për kujtesën, vëmendjen dhe logjikën. Pa reklama.",
    },
    updated: U,
  },
];
