// Svenska spelsidor, del två (02.12.2026). Kärnor — docs/growth/seo/pages/games/<key>.sv.md. Tilltal ”du”.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./sv-games";

const U = "2026-12-02";

export const SV_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Kvarter (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Kvarter",
    blurb: "Det japanska pusslet Shikaku: dela rutnätet i rektanglar efter talen.",
    page: {
      title: "Shikaku: regler för det logiska pusslet",
      description:
        "Shikaku är ett japanskt logiskt pussel: dela rutnätet i rektanglar med en yta lika med talet inuti. Regler, tips och nivåer i Brainura.",
      h1: "Shikaku: det logiska pusslet med rektanglar",
      cluster: "Shikaku · japanska pussel · logiska pussel",
      lead:
        "Shikaku är ett japanskt logiskt pussel: dela rutnätet i rektanglar så att varje rektangel innehåller exakt ett tal och talet är lika med rektangelns yta. Du räknar bara rutor, resten är logik. I Brainura heter spelet ”Kvarter”.",
      howToPlay: [
        { title: "Rita", text: "Dra med fingret över rutnätet för att rita en rektangel." },
        { title: "Ett tal per del", text: "I varje rektangel står exakt ett tal." },
        { title: "Yta = tal", text: "Antalet rutor är lika med talet." },
        { title: "Fyll allt", text: "Täck hela rutnätet utan luckor eller överlapp. Tryck på en rektangel för att ta bort den." },
      ],
      sections: [
        {
          id: "former",
          h2: "Vilka rektanglar varje tal tillåter",
          blocks: [
            {
              t: "table",
              head: ["Tal", "Möjliga rektanglar", "Hur det hjälper"],
              rows: [
                ["1", "1×1", "Alltid en ruta: rita direkt"],
                ["4", "1×4, 2×2, 4×1", "Tre former, ofta passar bara en"],
                ["5, 7 (primtal)", "1×5, 5×1 · 1×7, 7×1", "Bara raka remsor: högst två riktningar"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Fyra former: vänta tills grannarna är klara"],
              ],
            },
            shot("Kvarter", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "losa",
          h2: "Så löser du en Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Börja med det uppenbara", text: "Ettor och tal i ett hörn eller inklämda mellan andra tal har ofta bara en möjlig form." },
                { title: "Titta på tomma rutor", text: "Kan bara ett tals rektangel nå en ruta hör rutan till det talet. Det låser ofta upp ett svårt pussel." },
                { title: "Använd primtalen", text: "5 eller 7 är alltid en rak remsa: du kontrollerar högst två riktningar." },
                { title: "Kolla efter varje drag", text: "Varje rektangel tar bort möjligheter från grannarna. Se vilka tal bredvid som nu är entydiga." },
              ],
            },
          ],
        },
        {
          id: "japanska-pussel",
          h2: "Japanska pussel: nivåer och ursprung",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "de första rutnäten, många ledtrådar" },
                { value: "10×10", label: "de största rutnäten, färre ledtrådar" },
                { value: "1", label: "lösning per pussel, utan gissningar" },
              ],
            },
            {
              t: "p",
              text: "Rutnäten växer via 6×6, 7×7 och 8×8 upp till 9×9 och 10×10. Pusslet kommer från Japan, där pusseltidningar gjorde det känt; i världen heter det **Shikaku** (”dela i fyrkanter”), i Brainura ”Kvarter”.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Inte att förväxla med ”japanska pussel” i korsordstidningar",
              text: "I svenska pysseltidningar betyder japanska pussel oftast nonogram: en bild som du färglägger utifrån tal längs kanten. Shikaku är ett annat logiskt pussel från Japan, med rektanglar.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Vilka är reglerna i Shikaku?", a: "Dela rutnätet i rektanglar så att varje rektangel innehåller exakt ett tal och ytan är lika med det talet. Varje ruta hör till en rektangel." },
        { q: "Måste man gissa?", a: "Nej. Varje pussel i Brainura har exakt en lösning, som du hittar med logik." },
        { q: "Vilka logiska pussel liknar Shikaku?", a: "Sudoku och kakuro hör till samma familj av sifferpussel på ett rutnät. Sudoku finns också i Brainura." },
        { q: "Är ”Kvarter” gratis?", a: "Det är ett premiumspel som ingår i Premium-prenumerationen." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spegelritning ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "spegelritning",
    name: "Spegelritning",
    blurb: "Rita bildens andra halva, symmetriskt kring axeln.",
    page: {
      title: "Spegelritning: rita den symmetriska halvan",
      description:
        "Spegelritning som spel för rumsuppfattning: rita den symmetriska halvan av en bild, ruta för ruta. Regeln för symmetri, nivåer och tips.",
      h1: "Spegelritning: gör klart den symmetriska bilden",
      cluster: "spegelritning · symmetri · rumsuppfattning",
      lead:
        "I spegelritning står halva bilden på ett rutnät. Rita den andra halvan: den exakta spegelbilden i en spegel på den streckade axeln, med fingret, ruta för ruta.",
      howToPlay: [
        { title: "Börja vid axeln", text: "Tryck på startpunkten på den streckade linjen." },
        { title: "Rita", text: "Rör fingret. Linjen förblir rak och ett hörn låses när du byter riktning." },
        { title: "Rätta försiktigt", text: "Går du tillbaka över din linje suddas den, men varje suddat hörn kostar precision." },
        { title: "Mål", text: "Nå målringen och se hur exakt din halva är." },
      ],
      sections: [
        {
          id: "varfor-svart",
          h2: "Varför spegelritning är svårare än det ser ut",
          blocks: [
            {
              t: "p",
              text: "En spegel byter plats på höger och vänster men lämnar upp och ned som de är. Handen vill bara kopiera formen, så varje sväng är ett litet beslut: mot axeln eller bort från den? Ju längre linjen går från axeln, desto lättare tappar du avståndet: ett fel på en ruta vid första hörnet drar du med dig till målet.",
            },
            {
              t: "table",
              head: ["Nivå", "Vad du ser medan du ritar"],
              rows: [
                ["1–10", "Rätt väg som ett svagt spår"],
                ["11+", "Ingenting: du ritar blint, lösningen visas vid målet"],
                ["Högre", "Fler hörn och fler separata delar i bilden"],
              ],
            },
            shot("Spegelritning", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "symmetri",
          h2: "Symmetri på ett rutnät: regeln på tre rader",
          blocks: [
            {
              t: "p",
              text: "Spegelsymmetri finns överallt: fjärilsvingar, fasaderna på många hus, ett löv, vårt eget ansikte, som ändå aldrig är helt symmetriskt. Eftersom vi ser den hela tiden verkar den lätt att efterlikna. Hjärnan känner igen en symmetrisk form direkt, men att bygga den punkt för punkt är något annat: du måste mäta avstånd och vända riktningar i huvudet.",
            },
            {
              t: "table",
              head: ["På förlagan", "I halvan du ritar"],
              rows: [
                ["Två rutor till vänster om axeln", "Två rutor till höger om axeln"],
                ["En linje uppåt höger", "En linje uppåt vänster"],
                ["Ett hörn högt upp", "Ett hörn på samma höjd"],
              ],
              note: "Avstånden till axeln förblir lika, vågräta riktningar vänds, höjden ändras inte.",
            },
          ],
        },
        {
          id: "tips",
          h2: "Så ritar du den andra halvan exakt",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Följ först med blicken", text: "En titt längs förlagan innan du börjar sparar suddande senare." },
                { title: "Räkna rutor, gissa inte", text: "Varje speglat hörn ligger lika långt från axeln som originalet." },
                { title: "Hörn för hörn", text: "Hitta förlagans nästa hörn, spegla dess läge och dra först sedan linjen." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Inte labbets spegelritningstest",
              text: "I den klassiska labbuppgiften ritar du efter en figur medan du bara ser din egen hand i en spegel. Här ser du handen som vanligt, och den speglade halvan ritar du själv.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Vad tränar spegelritning?", a: "Rumsuppfattning: att hålla en form i huvudet och vända den. En rolig övning av just den färdigheten; löften om stora fördelar för hjärnan bekräftas inte av forskningen." },
        { q: "Är det samma sak som att rita med båda händerna samtidigt?", a: "Nej. Att rita med båda händerna samtidigt är koordination: för det har Brainura spelet ”Synkronritning”. Här ritar en hand den symmetriska halvan." },
        { q: "Är det här spegeltestet?", a: "Nej. I det klassiska testet ritar du efter en figur och tittar på din hand i en spegel. Här ser du handen som vanligt och ritar den speglade halvan själv." },
        { q: "Är spelet gratis?", a: "Det är ett premiumspel som ingår i Premium-prenumerationen." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Gissa känslan (ansiktsuttryck) ─────────────────────────
  {
    key: "read-the-face",
    slug: "ansiktsuttryck",
    name: "Gissa känslan",
    blurb: "Namnge känslan i ansiktet, från ett brett leende till en blixt av förakt.",
    page: {
      title: "Ansiktsuttryck: spel för att känna igen känslor",
      description:
        "Spelet ”Gissa känslan”: känn igen känslor i ansiktsuttryck, från ett brett leende till förakt, och lär dig skilja på de som liknar varandra.",
      h1: "Ansiktsuttryck: känna igen känslor i ansiktet",
      cluster: "ansiktsuttryck · känna igen känslor · mikrouttryck",
      lead:
        "Principen är enkel: ett ansikte visas och du namnger känslan det uttrycker. På höga nivåer blir ansiktsuttrycken subtilare, blinkar förbi på en bråkdel av en sekund eller visar bara ögonen. Så tränar du att läsa känslor i ansiktet, i korta omgångar.",
      howToPlay: [
        { title: "Titta", text: "Ett ansikte visas. Tryck på känslan det visar." },
        { title: "Svara snabbt", text: "Ju snabbare du svarar, desto fler poäng per ansikte." },
        { title: "Lär av misstagen", text: "Fel? Ansiktet visas med fullt uttryck och rätt namn lyser upp." },
        { title: "Väx", text: "Känslorna blir subtilare och svaren mer lika. Längre fram blinkar ansiktet bara förbi, ibland syns bara ögonen." },
      ],
      sections: [
        {
          id: "kanna-igen",
          h2: "Känna igen känslor: så skiljer du ansiktsuttryck åt",
          blocks: [
            {
              t: "table",
              caption: "Ansiktsuttryck: vad du ska titta på",
              head: ["Känsla", "Kännetecken"],
              rows: [
                ["**Glädje** (äkta)", "Kinderna lyfts och skrattrynkor syns runt ögonen. Ett artigt leende stannar ofta på läpparna."],
                ["**Förvåning**", "Ögonbrynen höjs i en båge, ögonen spärras upp, hakan faller."],
                ["**Rädsla**", "Också uppspärrade ögon, men ögonbrynen dras ihop och läpparna sträcks åt sidorna."],
                ["**Ilska**", "Ögonbrynen sänks och dras ihop, läpparna pressas samman."],
                ["**Avsky**", "Näsan rynkas, överläppen lyfts."],
                ["**Förakt**", "Ensidigt: ena mungipan spänns och lyfts."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Rädsla eller förvåning?",
              text: "I båda spärras ögonen upp. Titta på ögonbrynen: höjda i en båge är förvåning, ihopdragna är rädsla.",
            },
            shot("Gissa känslan", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "ansikten",
          h2: "Ansikten ritade av kod: så skapas de",
          blocks: [
            {
              t: "p",
              text: "Ansiktena ritas av appen själv, utifrån de muskelrörelser som varje uttryck består av, enligt **Facial Action Coding System (FACS)** som forskare använder. Så kan spelet ställa in exakt hur starkt ett uttryck är och visa samma känsla på ansikten i olika åldrar och med olika utseende.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "känslor: de sex klassiska plus förakt" },
                { value: "1", label: "av dem syns bara på ena sidan av ansiktet" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Och mikrouttryck?",
              text: "Ansiktets korta blixt på höga nivåer påminner om så kallade mikrouttryck. Men det här är en övning i uppmärksamhet på ansikten, ingen ”lögndetektor”: av mimiken kan man inte pålitligt avgöra om någon ljuger.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kan man bli bättre på att känna igen känslor?", a: "Med övning känner människor igen ansiktsuttryck snabbare och säkrare i uppgifter som den här. I ett riktigt samtal spelar också sammanhang, röst och hållning in: se spelet som träning av uppmärksamheten, inte som ett empatitest." },
        { q: "Vilka känslor finns i spelet?", a: "Glädje, sorg, ilska, rädsla, förvåning, avsky och förakt, i olika styrka." },
        { q: "Är det här ett test av emotionell intelligens?", a: "Nej. Tester av emotionell intelligens är frågeformulär om beteende och relationer. ”Gissa känslan” är ett spel för att känna igen ansiktsuttryck." },
        { q: "Är spelet gratis?", a: "Det är ett premiumspel som ingår i Premium-prenumerationen. Även ”Läs ansiktet”, ett snabbare spel om behagliga och obehagliga uttryck, ingår i Premium." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Linjespårning ─────────────────────────
  {
    key: "line-tracing",
    slug: "linjesparning",
    name: "Linjespårning",
    blurb: "Följ en linje i virrvarret med blicken och hitta var den slutar.",
    page: {
      title: "Linjespårning: övning i visuell perception",
      description:
        "”Linjespårning”: följ en linje genom ett virrvarr bara med blicken och hitta var den slutar. En övning i visuell perception och uppmärksamhet för vuxna.",
      h1: "Linjespårning: följ linjen med blicken",
      cluster: "linjespårning · visuell perception · följa linjer",
      lead:
        "Till vänster siffror, till höger bokstäver och i mitten ett nystan av korsande linjer. I linjespårning följer du en linje bara med blicken och trycker på bokstaven där den slutar. Inga förskoleuppgifter: dussintals korsningar och en timer.",
      howToPlay: [
        { title: "Hitta början", text: "Under nystanet visas en siffra. Hitta dess linje på vänster sida." },
        { title: "Följ med blicken", text: "Följ linjen genom alla korsningar, utan finger." },
        { title: "Tryck på slutet", text: "Tryck på bokstaven där linjen slutar." },
        { title: "Väx", text: "På höga nivåer blir det fler linjer, korsningar och öglor." },
      ],
      sections: [
        {
          id: "ursprung",
          h2: "Var idén kommer ifrån",
          blocks: [
            {
              t: "p",
              text: "Spelet bygger på **Groffman Visual Tracing Test**, en uppgift från forskningen om syn och uppmärksamhet: du följer en linje i ett nystan med blicken, utan att använda fingret. Ögonen måste stanna på en väg medan dussintals andra försöker dra bort dem.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Prova på papper",
              text: "Rita fem långa, slingrande linjer med en penna som korsar varandra så ofta som möjligt, sätt siffror till vänster och bokstäver till höger, och be någon säga var linje 3 slutar med bara blicken. Byt sedan roller. Du märker snabbt att de spetsiga korsningarna är svårast: precis där blir det flest fel i spelet också.",
            },
            shot("Linjespårning", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "tips",
          h2: "Visuell perception: så tappar du inte linjen",
          blocks: [
            {
              t: "ul",
              items: [
                "**Sakta ned vid korsningar.** De flesta fel uppstår där två linjer möts i en spetsig vinkel. Kolla vart din linje går innan du fortsätter.",
                "**Inga händer.** Med fingret är det lättare, och just därför handlar det här spelet om ögonen.",
                "**Tappat linjen? Börja om.** Gå tillbaka till början i stället för att gissa mitt i nystanet.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "En övning till bara för ögonen",
              text: "Schulte-tabellen: hitta talen från 1 till 25 i ordning med det perifera seendet.",
              button: "Prova online",
            },
          ],
        },
      ],
      faq: [
        { q: "Vad tränar den här övningen?", a: "Att följa en linje bland distraktorer kräver följerörelser med ögonen och selektiv uppmärksamhet. Som i alla hjärngympaspel blir du främst bättre i spelet självt." },
        { q: "Varför ska man inte följa linjen med fingret?", a: "Med fingret är det mycket lättare: det håller platsen medan blicken vandrar. Poängen är att bara blicken ska hålla vägen." },
        { q: "Är det övningar för barn?", a: "Uppgifter i visuell perception för förskolan tränar något annat. Det här spelet är för vuxna: dussintals korsande linjer, öglor och en timer." },
        { q: "Är spelet gratis?", a: "Ja, det är ett av Brainuras gratis spel, utan reklam." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (mattegåtor med bilder) ─────────────────────────
  {
    key: "mathmoji",
    slug: "mattegator-med-bilder",
    name: "Mathmoji",
    blurb: "Uträkningar med bilder: ta reda på vad varje symbol är värd och lös sista raden.",
    page: {
      title: "Mattegåtor med bilder: emojigåtor med svar",
      description:
        "Mattegåtor med bilder för vuxna: hitta talet bakom varje symbol och lös den sista uträkningen. Ett exempel med svar och de vanliga fällorna.",
      h1: "Mattegåtor med bilder: spelet ”Mathmoji”",
      cluster: "mattegåtor med bilder · emoji mattegåta · bildgåtor",
      lead:
        "Några uträkningar där symboler står i stället för tal. Ta reda på vad varje bild är värd och lös den sista raden. Sådana mattegåtor med bilder sprids i sociala medier; i Brainura heter spelet ”Mathmoji”.",
      howToPlay: [
        { title: "Titta", text: "Varje symbol står för ett visst tal." },
        { title: "Lös steg för steg", text: "Börja med uträkningen med en okänd, sätt sedan in." },
        { title: "Svara", text: "Lös sista raden och välj rätt svar." },
      ],
      sections: [
        {
          id: "exempel",
          h2: "Mattegåtor med bilder: ett exempel med svar",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Det finns bara en sorts symbol, så ett äpple är värt **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + två bananer = 18, så en banan är värd **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metod",
          h2: "Metoden i fyra steg",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hitta den enklaste raden", text: "Den med en sorts symbol, eller med två där du redan känner den ena." },
                { title: "Skriv ned värdet", text: "I huvudet eller på papper: 🍎 = 10. Lita inte på känslan." },
                { title: "Sätt in", text: "Sätt in det funna värdet i de andra raderna: varje rad har nu en okänd mindre." },
                { title: "Läs sista raden igen", text: "Kontrollera tecken, antal symboler och vad som frågas innan du väljer svar." },
              ],
            },
            {
              t: "p",
              text: "Det är samma metod som för ekvationssystem i skolan, bara med frukt och djur i stället för x och y. Den som följer den steg för steg gör mycket färre fel än den som gissar på ögonmått.",
            },
          ],
        },
        {
          id: "fallor",
          h2: "Så går du inte i fällorna",
          blocks: [
            {
              t: "p",
              text: "De felaktiga svaren är inte slumpmässiga: de kommer från typiska misstag. Ett för enkelt svar är värt att kontrollera:",
            },
            {
              t: "ul",
              items: [
                "**förväxlat tecken**: + läst som −;",
                "**glömd faktor**: en symbol räknad en gång i stället för två;",
                "ett svar som är **ett för stort eller för litet**;",
                "**förväxlade värden** för två symboler.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "I vissa gåtor är frågan omvänd: då gäller det en symbols värde eller det saknade tecknet i uträkningen. Läs först vad som frågas, räkna sedan.",
            },
          ],
        },
        {
          id: "sociala-medier",
          h2: "Varför de här gåtorna delas så mycket",
          blocks: [
            {
              t: "p",
              text: "Uträkningar med bilder ser ut som ett skämt, men är riktig algebra: varje symbol är en variabel och lösningen är samma insättning som i skolan. Enkla bilder och en lömsk sista rad: därför delas de och svaret diskuteras.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Måste man vara bra på matte?", a: "Nej. Uträkningarna är enkla, svårigheten ligger i noggrann läsning och logik steg för steg." },
        { q: "Är det gåtor för barn?", a: "De första nivåerna klarar alla, men sedan kommer lömskare gåtor för vuxna: fällor bland svaren och omvända frågor." },
        { q: "Är ”Mathmoji” gratis?", a: "Det är ett premiumspel som ingår i Premium-prenumerationen." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matteorm ─────────────────────────
  {
    key: "math-snake",
    slug: "matteorm",
    name: "Matteorm",
    blurb: "Styr ormen till rätt svar: ett fel tal avslutar spelet.",
    page: {
      title: "Matteorm: snake-spel med uträkningar",
      description:
        "Matteorm är ett snake-spel med uträkningar: styr ormen till rätt svar, ett fel tal avslutar spelet. Regler och tips för det här mattespelet.",
      h1: "Matteorm: snake med uträkningar",
      cluster: "Matteorm · snake spel · ormspel",
      lead:
        "Det klassiska snake-spelet med en twist: ovanför spelplanen står en uträkning och ormen måste äta rätt svar. Hugger du i fel tal är spelet slut.",
      howToPlay: [
        { title: "Räkna", text: "Lös uträkningen i pratbubblan." },
        { title: "Styr", text: "Med piltangenterna styr du ormen mot rätt svar." },
        { title: "Inga fel", text: "Ett fel tal avslutar spelet direkt." },
        { title: "Väx", text: "Varje rätt svar ger en ny uträkning och en längre orm. Genom kanterna kommer du ut på andra sidan, men du får inte bita dig själv i svansen." },
      ],
      sections: [
        {
          id: "tva-uppgifter",
          h2: "Snake spel med två uppgifter samtidigt",
          blocks: [
            {
              t: "p",
              text: "Spelet tvingar dig att räkna och planera en väg samtidigt. Att stanna och tänka går inte: ormen rör sig hela tiden, så svaret måste komma medan du redan styr. Längre fram blir uträkningarna svårare och ormen snabbare och längre.",
            },
            {
              t: "p",
              text: "Därför går vägen oftare fel än uträkningen: medan du letar efter resultatet måste du veta var huvud och svans är och vilken väg till rätt tal som fortfarande är fri. Huvudräkning och planering slåss om samma uppmärksamhet.",
            },
            {
              t: "compare",
              good: { title: "Går att rätta till", items: ["En fel sväng", "En lång omväg", "Gå genom kanten"] },
              bad: { title: "Spelet är slut", items: ["Äta ett fel tal", "Bita sig själv i svansen"] },
            },
            shot("Matteorm", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "tips",
          h2: "Tips för ormspelet",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Räkna först, styr sedan", text: "En fel sväng går att rätta till, ett fel tal inte." },
                { title: "Använd kanterna", text: "Ut på ena sidan och in på den andra är ofta kortaste vägen." },
                { title: "Se upp med svansen", text: "När ormen växer, lägg svängarna så att det finns plats för nästa." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Premiumspel",
              text: "Premiumspel ingår i Premium-prenumerationen. En bra start är ”Snabb matematik”, den gratis träningen i huvudräkning.",
            },
          ],
        },
      ],
      faq: [
        { q: "Vilken sorts räkning ingår?", a: "Snabb huvudräkning som blir svårare ju längre spelet pågår." },
        { q: "Vad skiljer det från ett vanligt snake-spel?", a: "Styrningen är densamma, men det finns bara en rätt ”mat”: det rätta svaret på uträkningen. Alla andra tal avslutar spelet, så räkna först och styr sedan." },
        { q: "Är ”Matteorm” gratis?", a: "Det är ett premiumspel som ingår i Premium-prenumerationen. Gratisalternativet är ”Snabb matematik”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Spegelläsning (spegelskrift) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "spegelskrift",
    name: "Spegelläsning",
    blurb: "Läs en spegelvänd text och svara på en fråga.",
    page: {
      title: "Spegelskrift: så läser du den snabbare",
      description:
        "En kort text i spegelskrift eller upp och ned, och sedan en fråga. Varför spegelskrift är svår att läsa, hur du läser den snabbare och Leonardo da Vinci.",
      h1: "Spegelskrift: spegelvänd och uppochnedvänd text",
      cluster: "spegelskrift · spegelläsning · läsa baklänges",
      lead:
        "En kort text står i spegelskrift, som om du såg den i en spegel. Läs den innan tiden tar slut och svara på en fråga. Spelet har en syster, ”Upp-och-ner-läsning”, där texten står på huvudet.",
      howToPlay: [
        { title: "Läs", text: "Läs den spegelvända texten noggrant. Du har så mycket tid som din nivå tillåter." },
        { title: "Svara", text: "Svara på en fråga om det du läst." },
        { title: "Väx", text: "På höga nivåer suddas vissa ord ut, bokstäverna kryper närmare varandra och texten lutar." },
      ],
      sections: [
        {
          id: "varfor-svart",
          h2: "Varför spegelskrift är svår att läsa",
          blocks: [
            { t: "p", text: "En van läsare känner igen ett helt ord på en blick. Speglar du texten försvinner den genvägen:" },
            {
              t: "ul",
              items: [
                "bokstäver som **b** och **d**, **p** och **q** byter plats med varandra;",
                "ordens välbekanta former försvinner;",
                "ögonen måste gå från höger till vänster.",
              ],
            },
            {
              t: "p",
              text: "Spegelläsning går därför långsamt i början, ungefär som att läsa baklänges: du läser nästan bokstav för bokstav och blir snabbare i takt med att de speglade formerna blir bekanta. Eftersom frågor följer efter texten räcker det inte att tyda den: du måste hålla innehållet kvar medan uppmärksamheten är hos bokstäverna.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Prova utan app",
              text: "Skriv ditt namn på en lapp, håll den med skriften mot ett fönster eller framför en spegel och läs spegelbilden högt. Gör sedan samma sak med en längre mening. Oftast går det första ordet trögt, och efter några sekunder börjar ögat fånga de speglade bokstäverna: precis det spelet tränar, fast hemma.",
            },
            shot("Spegelläsning", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Spegelskrift: från Leonardo da Vinci till det här spelet",
          blocks: [
            {
              t: "p",
              text: "Spegelskriftens mest berömda mästare är Leonardo da Vinci: han fyllde sina anteckningsböcker med speglad handstil, från höger till vänster.",
            },
            {
              t: "table",
              head: ["Spel", "Hur texten är vänd", "Tillgång"],
              rows: [
                ["**Upp-och-ner-läsning**", "Upp och ned", "Gratis"],
                ["**Det här spelet**", "Speglad från vänster till höger", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Hos barn som lär sig skriva är omvända bokstäver och spegelskrift vanligt och går oftast över av sig själv. Är du orolig, prata med en specialist (lärare, logoped eller barnläkare): det här spelet säger ingenting om det.",
            },
          ],
        },
        {
          id: "tips",
          h2: "Så läser du speglad text snabbare",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Börja till höger", text: "Hitta början av raden och läs i block om två tre ord." },
                { title: "Luta dig mot betydelsen", text: "Är ämnet tydligt gissar du många ord på de första bokstäverna." },
                { title: "Gå inte tillbaka", text: "Läs vidare: frågorna gäller kärnan, inte varje ord." },
              ],
            },
            {
              t: "cta",
              href: T.reading,
              title: "Och hur snabbt läser du en vanlig text?",
              text: "Gör det gratis testet av läshastighet: ord per minut och en kontroll av förståelsen.",
              button: "Till testet",
            },
          ],
        },
      ],
      faq: [
        { q: "Är det någon idé att öva på speglad läsning?", a: "Det är ett roligt sätt att göra en automatisk färdighet svår igen, och med övning läser du snabbare. Bevis för att det förbättrar läsning eller tänkande i allmänhet saknas: se det som en utmaning." },
        { q: "Vad är skillnaden mot att skriva spegelskrift?", a: "Det är två sidor av samma sak: när du skriver spegelskrift skriver du med speglad handstil, som Leonardo; här läser du en sådan text." },
        { q: "Är att läsa baklänges samma sak?", a: "Nästan. Att läsa baklänges betyder oftast att läsa ord från slutet; här är hela texten speglad, så även bokstäverna själva är vända." },
        { q: "Är lässpelen gratis?", a: "”Upp-och-ner-läsning” är gratis, det här spelet ingår i Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdon-test ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdon-test",
    name: "Bourdon-test",
    blurb: "Bourdons överstrykningstest som spel: hitta och räkna alla mål i rutnätet.",
    page: {
      title: "Bourdon-test: ett uppmärksamhetstest som spel",
      description:
        "Bourdon-test som uppmärksamhetsspel: räkna bokstäver, siffror, tärningsprickar eller stjärnbilder. Testets ursprung och hur du undviker fel.",
      h1: "Bourdon-test: det klassiska uppmärksamhets\u00ADtestet som spel",
      cluster: "Bourdon-test · uppmärksamhetstest · överstrykningstest",
      lead:
        "Bourdon-test i spelform: i Brainura har du ett rutnät fullt av tecken och ett mål. Gå igenom rutnätet noggrant, räkna varje gång målet förekommer och välj rätt antal innan tiden är ute.",
      howToPlay: [
        { title: "Titta på målet", text: "Ovanför rutnätet står en bokstav, en siffra, en tärningssida eller en stjärnbild." },
        { title: "Sök och räkna", text: "Räkna varje gång målet förekommer i rutnätet." },
        { title: "Välj antal", text: "Välj rätt summa bland svaren." },
        { title: "I tid", text: "Svara innan tiden är ute. På höga nivåer är rutnäten tätare och tecknen mer lika." },
      ],
      sections: [
        {
          id: "lagen",
          h2: "Fyra lägen",
          blocks: [
            {
              t: "table",
              head: ["Läge", "Vad du räknar", "Var svårigheten ligger"],
              rows: [
                ["**Bokstäver**", "Målbokstaven", "Liknande bokstäver, som b och d"],
                ["**Siffror**", "Målsiffran", "Liknande siffror, som 6 och 9"],
                ["**Tärning**", "En tärningssida", "Skilja fem och sex prickar på en blick"],
                ["**Stjärnbilder**", "Ett mönster av stjärnor", "Mönster i stället för tecken"],
              ],
            },
            shot("Bourdon-test", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "vad-ar",
          h2: "Vad är Bourdon-testet?",
          blocks: [
            {
              t: "p",
              text: "Uppgiften går tillbaka till den franske psykologen **Benjamin Bourdon**, som i slutet av 1800-talet beskrev ett försök där man stryker över bokstäver. Varianter av det, **överstrykningstest**, används fortfarande inom psykologin för att se hur uthållig och selektiv någons uppmärksamhet är: hur jämnt personen går igenom materialet utan att missa mål eller räkna dubbelt.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Ett spel, ingen utredning",
              text: "Hos psykologen är det ett mätinstrument med strikt procedur. Här är det ett övningsspel för vuxna: som uppmärksamhetstest betyder resultatet ingenting, och en diagnos ställs bara av specialist.",
            },
          ],
        },
        {
          id: "familj",
          h2: "Överstrykningstest: en familj av uppgifter",
          blocks: [
            {
              t: "p",
              text: "Efter Bourdon har många liknande uppgifter tagits fram. Alla har samma uppbyggnad: mycket material att gå igenom, få mål bland liknande tecken och en tid som går.",
            },
            {
              t: "table",
              head: ["Uppgift", "Vad du letar efter"],
              rows: [
                ["**Stryka över bokstäver**", "En eller två bokstäver i rader av tryckta bokstäver"],
                ["**d2-testet**", "Bokstaven d med två streck bland d och p med annat antal streck"],
                ["**Det här spelet**", "Bokstäver, siffror, tärningssidor eller stjärnbilder, räknade i stället för överstrukna"],
              ],
              note: "Inom psykologin genomförs uppgifterna enligt strikta regler; i spelet används de bara för övning.",
            },
          ],
        },
        {
          id: "utan-fel",
          h2: "Så gör du ett uppmärksamhetstest utan fel",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Följ en fast väg", text: "Rad för rad, som när du läser. Hopp i rutnätet är den främsta orsaken till missar och dubbelräkning." },
                { title: "Räkna under vägen", text: "Håll räkningen löpande i stället för att vilja se summan på en blick." },
                { title: "Kolla liknande tecken", text: "En snabb andra titt kostar mindre än ett fel svar." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "En klassisk uppmärksamhetsövning till",
              text: "Stroop-testet: välj färgen, inte ordet, och mät din interferenseffekt.",
              button: "Prova online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Vad mäter ett överstrykningstest?", a: "Uthållig och selektiv uppmärksamhet: förmågan att länge och noggrant leta efter ett mål bland distraherande tecken. Spelversionen är för övning, inte för mätning." },
        { q: "Är det samma Bourdon-test som psykologer använder?", a: "Nej. En psykolog använder en standardiserad version med en fast procedur. Det här spelet lånar bara idén och är tänkt som träning för vuxna." },
        { q: "Är spelet gratis?", a: "Det är ett premiumspel som ingår i Premium-prenumerationen." },
      ],
      updated: U,
    },
  },
];
