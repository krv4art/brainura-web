// Svenska testsidor (sv.brainura.app, 02.12.2026, ägarens beslut: samma sidor som en/…/nl).
// Kärnor — docs/growth/seo/pages/tests/<key>.sv.md, status — STATUS_sv.md (appens repo).
// Sökvolymer: Google Keyword Planner, Sverige, 01.12.2026 (semantics_sv.md).
// Fakta och källor som EN. Tilltal ”du” (som i appen), citattecken ”…”, 50 % med mellanslag.

import type { TestPageContent } from "./index";

const U = "2026-12-02";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};

export const SV_TESTS: TestPageContent[] = [
  // ───────────────────────── Minnestest ─────────────────────────
  {
    key: "memory-test",
    slug: "minnestest",
    name: "Minnestest",
    blurb: "Upprepa siffror framlänges, baklänges eller en följd rutor. Ta reda på ditt minnesspann.",
    title: "Minnestest online gratis: korttidsminne och arbetsminne",
    description:
      "Gratis minnestest online: kom ihåg siffror framlänges, baklänges eller rutor i ett rutnät och ta reda på hur stort ditt korttidsminne är. Resultat direkt.",
    h1: "Minnestest online",
    lead:
      "Hur många siffror kan du hålla i huvudet? Det här minnestestet visar en följd, du upprepar den och nästa blir längre. Välj siffror framlänges, siffror baklänges (ett test av arbetsminnet) eller en följd rutor i ett rutnät.",
    sections: [
      {
        id: "vad-mater",
        h2: "Minnestest: vad det mäter",
        blocks: [
          {
            t: "p",
            text: "Testet mäter ditt **minnesspann**: den längsta följd du kan upprepa felfritt direkt efter att ha sett den. Spannuppgifter hör till de äldsta i psykologin: att upprepa siffror ingår i många standardiserade kognitiva tester, och rutnätsvarianten följer idén i Corsis klossar.",
          },
          {
            t: "table",
            head: ["Läge", "Vad det testar", "Typiskt spann hos vuxna"],
            rows: [
              ["**Siffror**", "Korttidsminnet: hålla kvar och upprepa siffror", "ungefär 6 till 8 siffror"],
              ["**Siffror baklänges**", "Arbetsminnet: hålla kvar och vända på", "ungefär 4 till 6 siffror"],
              ["**Rutor i följd**", "Visuellt minne för platser och deras ordning", "ungefär 5 till 7 rutor"],
            ],
          },
        ],
      },
      {
        id: "sa-gar-det-till",
        h2: "Så går ett minnestest till",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Välj läge", text: "Siffror, siffror baklänges eller rutnät, och tryck sedan på ”Start”." },
              { title: "Titta", text: "Siffrorna visas en i taget; i rutnätet lyser rutorna upp efter varandra." },
              { title: "Upprepa", text: "Skriv siffrorna (baklänges i det omvända läget) eller tryck på rutorna i samma ordning." },
              { title: "Längre", text: "Varje rätt svar lägger till ett element. Fel? Du får ett andra försök med samma längd." },
              { title: "Ditt spann", text: "Två fel i rad avslutar testet. Resultatet är den längsta följd du upprepat felfritt." },
            ],
          },
        ],
      },
      {
        id: "resultat",
        h2: "Vad ditt resultat betyder",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Millers klassiska uppskattning för siffror framlänges" },
              { value: "3–5", label: "enheter samtidigt, enligt senare forskning" },
              { value: "5–6", label: "klossar i Corsis test hos friska vuxna" },
            ],
          },
          {
            t: "p",
            text: "I årtionden var George Millers ”sju plus minus två” måttstocken, och de flesta vuxna upprepar faktiskt 6 till 8 siffror framlänges. Senare forskning visade att den verkliga gränsen ligger närmare **3 till 5 enheter**: vi kommer upp i sju för att vi upprepar siffrorna i tanken och grupperar dem. Ett mobilnummer som ”070-123 45 67” minns vi just i grupper.",
          },
          {
            t: "p",
            text: "Spannet baklänges är oftast ett till tre element kortare: att vända på följden kostar kapacitet. Det visuella spannet i rutnätet är något mindre än för siffror.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online varierar resultaten mer än i labbet: störningar, skärmstorlek och hur du skriver spelar in. Gör gärna ett minnestest flera gånger: mest användbara är dina egna trender, till exempel om det går bättre på morgonen eller efter en god natts sömn.",
          },
        ],
      },
      {
        id: "korttidsminne",
        h2: "Korttidsminne: så minns du långa följder",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Gruppera", text: "Slå ihop siffrorna i par eller tretal när de visas. Sex siffror blir tre tvåsiffriga tal, som i ett telefonnummer." },
              { title: "Upprepa i tanken", text: "Rytmisk upprepning i huvudet håller följden färsk tills du svarar." },
              { title: "Se en form i rutnätet", text: "Följ vägen som rutorna ritar i stället för enskilda rutor: en linje, ett sicksack, ett hörn." },
              { title: "Baklänges: vänd direkt", text: "Lägg varje ny siffra före dem du redan har: på slutet är den omvända ordningen klar." },
            ],
          },
          {
            t: "p",
            text: "Skillnaden mellan korttidsminne och [arbetsminne](/artiklar/arbetsminne) förklarar vi i en egen artikel.",
          },
        ],
      },
      {
        id: "trana",
        h2: "Kan man träna upp minnesspannet?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "siffror: en students spann efter över 200 timmars träning" },
              { value: "≈ 6", label: "bokstäver: hans spann för bokstäver förblev detsamma" },
            ],
          },
          {
            t: "p",
            text: "I en berömd studie gjorde en student om grupper av siffror till löptider som han kände väl. Spannet för siffror sköt i höjden, det för bokstäver förblev detsamma. Samma bild syns i forskningen om hjärnträning: förbättringen är verklig, **men gäller främst det du har övat på**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Det finns ett test för fotografiskt minne.",
                fact: "Övertygande data om verkligt fotografiskt minne hos vuxna saknas nästan helt. Människor med ett exceptionellt minne använder nästan alltid inövade tekniker.",
              },
            ],
          },
          {
            t: "p",
            text: "För uppmärksamheten kan du prova [Schulte-tabellen](/kognitiva-tester/schulte-tabell); hur väl du står emot distraktioner visar [Stroop-testet](/kognitiva-tester/stroop-test). Vad som faktiskt hjälper minnet läser du i artikeln [träna minnet](/artiklar/trana-minnet).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vad är ett bra resultat i ett minnestest?",
        a: "De flesta vuxna upprepar 6 till 8 siffror framlänges och 4 till 6 baklänges. I rutnätet oftast 5 till 7 rutor. Resultatet påverkas av sömn, stress och uppmärksamhet: gör testet några gånger och titta på din vanliga nivå, inte på ett enda försök.",
      },
      {
        q: "Vad är skillnaden mellan korttidsminne och arbetsminne?",
        a: "Korttidsminnet håller kvar information några sekunder, som ett telefonnummer du just hört. Arbetsminnet låter dig också arbeta med den: vända, koppla ihop, räkna. Siffror framlänges är korttidsminne, baklänges är arbetsminne.",
      },
      {
        q: "Är det här ett test för demens?",
        a: "Nej. Det här är en kort övning för nyfikenhet och träning, inte ett medicinskt test, och ett sämre resultat en enskild dag säger nästan ingenting. Är du orolig för minnesförändringar hos dig själv eller någon närstående, prata med vårdcentralen: där finns validerade verktyg.",
      },
      {
        q: "Finns det ett test för fotografiskt minne?",
        a: "I praktiken inte: bevis för verkligt fotografiskt minne hos vuxna saknas nästan helt. Mycket livligt minne i bilder (eidetiskt minne) har beskrivits hos ett litet antal barn men förekommer knappt hos vuxna. Människor med ett exceptionellt minne förlitar sig på inövade tekniker, inte på en ”kamera i huvudet”.",
      },
      {
        q: "Kan man öka sitt minnesspann?",
        a: "Med träning och strategi ja, men främst för det material du övat på. I en berömd studie ökade en student på över 200 timmar sitt spann för siffror från ungefär 7 till 80 genom att gruppera dem i kända löptider, medan minnet för bokstäver stannade på vanliga 6.",
      },
      {
        q: "Varför är siffror lättare än rutnätet?",
        a: "Siffror är lätta att upprepa i tanken. Punkter i ett rutnät är svåra att sätta ord på och lutar sig mer mot det visuospatiala minnet. Många är tydligt bättre på det ena än det andra.",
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
      title: "Träna minnet några minuter om dagen",
      body: "I Brainura finns minnesspel som ”Kortmatchning” och ”Minnesmatris” som växer med dig, plus 24 andra korta spel för koncentration, snabbhet och logik. Utan reklam.",
    },
    updated: U,
  },

  // ───────────────────────── Reaktionstest ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reaktionstest",
    name: "Reaktionstest",
    blurb: "Tryck när fältet blir grönt. Fem försök, ditt snitt i millisekunder.",
    title: "Reaktionstest online: mät din reaktionstid",
    description:
      "Gratis reaktionstest online: klicka när fältet blir grönt och mät din reaktionstid i ms. Vad som är en normal reaktionstid och vad som påverkar den.",
    h1: "Reaktionstest online",
    lead:
      "Vänta tills fältet blir grönt och klicka sedan så snabbt du kan (eller tryck på skärmen eller mellanslag). Efter fem försök visar det här reaktionstestet din genomsnittliga reaktionstid i millisekunder. Gratis och utan registrering.",
    sections: [
      {
        id: "sa-fungerar",
        h2: "Reaktionstest: så fungerar det",
        blocks: [
          { t: "p", text: "Det här är ett test av **enkel reaktion**: en signal, ett svar." },
          {
            t: "steps",
            items: [
              { title: "Start", text: "Klicka på fältet: det blir rött." },
              { title: "Vänta", text: "Mellan 1,5 och 4,5 sekunder: ögonblicket går inte att gissa." },
              { title: "Klicka på grönt", text: "Tiden startar när fältet blir grönt och stannar vid ditt klick, tryck eller tangent." },
              { title: "Fem gånger", text: "Du ser varje tid, det snabbaste och långsammaste försöket och snittet." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "För ett rättvist reaktionstest, titta på **snittet**, inte på enskilda klick: ett lyckoklick säger inget, fem försök i rad jämnar ut slumpen. Ditt bästa snitt sparas i den här webbläsaren.",
          },
        ],
      },
      {
        id: "normal",
        h2: "Människans reaktionstid: vad är normalt?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "på ljus, i labbet" },
              { value: "≈ 160 ms", label: "på ljud, i labbet" },
              { value: "250–350 ms", label: "typiskt i webbläsartester" },
            ],
          },
          {
            t: "p",
            text: "Människans reaktionstid har mätts i över 150 år. Översikter av laboratoriestudier anger för studenter ungefär 190 ms på ljus och 160 ms på ljud, uppmätt med utrustning som nästan inte lägger till någon fördröjning.",
          },
          {
            t: "p",
            text: "Ett test online visar alltid mer. En skärm på 60 Hz ritar bara en ny bild var 16,7 ms, webbläsaren behöver en stund för att visa det gröna, och mus, tangentbord och framför allt pekskärm lägger till egen fördröjning. Hos samma person kan skillnaden mellan två enheter vara 30 till 60 ms.",
          },
          {
            t: "table",
            head: ["Snitt i det här testet", "Vad det oftast betyder"],
            rows: [
              ["Under 200 ms", "Mycket snabbt, eller mycket snabb hårdvara (sladdmus, skärm med hög uppdateringsfrekvens)"],
              ["200–250 ms", "Snabb reaktion"],
              ["250–350 ms", "Det vanliga spannet för webbläsartester"],
              ["Över 350 ms", "Långsammare än vanligt: ofta mobilen, trötthet eller distraktion"],
            ],
            note: "En riktpunkt, ingen norm. Testet ersätter ingen medicinsk undersökning: resultatet säger inget om din hälsa.",
          },
        ],
      },
      {
        id: "ljus-ljud",
        h2: "Ljus eller ljud: vad reagerar vi snabbast på?",
        blocks: [
          {
            t: "p",
            text: "På ljud reagerar vi snabbare än på ljus: i labbet ungefär 160 ms mot 190 ms. Ett test med ljudsignal ger därför alltid bättre siffror än ett visuellt, och resultat från olika tester går inte att jämföra rakt av.",
          },
          {
            t: "p",
            text: "Här är signalen visuell: fältet byter färg. Alltså spelar också skärmen, avståndet du tittar från och ljuset i rummet in.",
          },
        ],
      },
      {
        id: "faktorer",
        h2: "Vad som påverkar reaktionstiden",
        blocks: [
          {
            t: "table",
            head: ["Faktor", "Effekt"],
            rows: [
              ["**Sömn**", "Sömnbrist gör reaktionen pålitligt långsammare, ojämnare och ger luckor i uppmärksamheten."],
              ["**Ålder**", "En analys av tusentals vuxna i Storbritannien visade att den enkla reaktionen gradvis blir långsammare med åldern och att skillnaderna mellan människor ökar."],
              ["**Uppmärksamhet**", "Tankar som vandrar, en mobil som vibrerar eller en lång serie kostar millisekunder."],
              ["**Uppvärmning**", "De första försöken i en serie är oftast de långsammaste."],
              ["**Enhet**", "Skärmens uppdateringsfrekvens, inmatningsfördröjning och webbläsarens belastning."],
            ],
          },
        ],
      },
      {
        id: "enkel-val",
        h2: "Enkel reaktion och valreaktion",
        blocks: [
          {
            t: "table",
            head: ["Uppgift", "Vad hjärnan måste göra", "Exempel"],
            rows: [
              ["**Enkel**", "Lägga märke till en signal och ge ett svar", "Det här testet"],
              ["**Val**", "Välja ett av flera svar: beslutstiden växer med antalet alternativ (Hicks lag, 1952)", "En egen tangent för varje färg"],
              ["**Med interferens**", "Dessutom bromsa en automatisk, felaktig reaktion", "[Stroop-test](/kognitiva-tester/stroop-test)"],
            ],
          },
        ],
      },
      {
        id: "rattvist",
        h2: "Reaktionstest: så får du ett rättvist resultat",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Gör dig redo", text: "Fingret på musknappen, styrplattan eller mellanslaget." },
              { title: "Avlasta datorn", text: "Stäng tunga flikar och stäng av laptopens energisparläge." },
              { title: "Värm upp", text: "Gör en provserie och räkna bara de två tre följande." },
              { title: "Jämför rättvist", text: "Bara med dina egna tidigare resultat, på samma enhet." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Och reaktionstiden i trafiken?",
            text: "När bromssträckan räknas ut utgår man ofta från en reaktionstid på ungefär en sekund. Det motsäger inte 250 ms i det här testet: bakom ratten måste du först se en oväntad fara, känna igen den, bestämma dig för att bromsa och flytta foten till pedalen. Här väntar du på en enda känd signal med fingret redo.",
          },
        ],
      },
      {
        id: "trana",
        h2: "Går det att träna upp reaktionsförmågan?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Den som tränar reflexerna i ett spel blir snabbare på allt.",
                fact: "Du blir snabbare på uppgiften du övar på. Bevis för att det smittar av sig på helt andra vardagsfärdigheter är betydligt färre.",
              },
            ],
          },
          {
            t: "p",
            text: "Den pålitliga grunden för snabb reaktion är sömn, regelbunden motion och mindre distraktion. Gillar du sådana utmaningar har Brainura spelet ”Reflex” och 25 andra korta spel för minne, koncentration, snabbhet och logik; svårigheten anpassar sig efter dig.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vad är en bra reaktionstid?",
        a: "I ett webbläsartest som det här räknas ett snitt under 250 ms som snabbt, och många ligger mellan 250 och 350 ms. Din enhet lägger till egen fördröjning, så siffran är mest användbar för att jämföra dina egna resultat på samma skärm med samma mus.",
      },
      {
        q: "Vad är människans genomsnittliga reaktionstid?",
        a: "I laboratoriestudier med specialutrustning ligger unga vuxnas enkla visuella reaktion kring 190–250 ms, och på ljud är den oftast något snabbare än på ljus. I webbläsartester blir värdet högre på grund av skärmens och inmatningens fördröjning.",
      },
      {
        q: "Hur snabba är F1-förare i reaktionstest?",
        a: "Förarnas tider på ljustavlor uppges ofta ligga kring eller under 200 ms, men de mäts med särskild utrustning och hos tränade personer. Att jämföra ditt resultat i ett webbläsartest, med mobilens eller musens fördröjning, med deras blir inte rättvist.",
      },
      {
        q: "Varför är jag långsammare på mobilen?",
        a: "Pekskärmen och skärmen på en smartphone lägger till fördröjning mellan färgbytet och registreringen av ditt tryck. De lägsta värdena får du på en dator med sladdmus och en skärm med hög uppdateringsfrekvens.",
      },
      {
        q: "Blir man långsammare med åldern?",
        a: "I genomsnitt ja. Stora studier visar att den enkla reaktionen gradvis blir långsammare under vuxenlivet, tydligare i hög ålder, och att skillnaderna mellan människor är stora.",
      },
      {
        q: "Vad händer om jag klickar för tidigt?",
        a: "Försöket räknas inte och omgången görs om. Väntetiden före det gröna är slumpmässig (1,5 till 4,5 sekunder), så det lönar sig inte att gissa.",
      },
      {
        q: "Varför är en reaktion under 0,1 sekund en tjuvstart i friidrott?",
        a: "Enligt friidrottens regler är en reaktion på startskottet snabbare än 0,100 s en tjuvstart: man utgår från att en verklig reaktion på ljud inte kan vara så snabb, så löparen har startat före skottet.",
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
      title: "Träna reflexerna varje dag",
      body: "I Brainura finns spelet ”Reflex” och 25 andra korta spel för minne, koncentration och logik. Fem minuter om dagen, utan reklam.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop-test ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-test",
    name: "Stroop-test",
    blurb: "Välj bläckets färg, inte ordet. Mät din Stroopeffekt.",
    title: "Stroop-test online: mät din Stroopeffekt",
    description:
      "Gör Stroop-testet online: välj bläckets färg, inte ordet. Din Stroopeffekt i millisekunder, och varför läsningen står i vägen.",
    h1: "Stroop-test online",
    lead:
      "Ett färgord står i färgat bläck. Klicka på **bläckets färg**, inte på det du läser. Låter enkelt, tills ord och färg säger emot varandra.",
    sections: [
      {
        id: "sa-fungerar",
        h2: "Stroop-test: så fungerar det med ord och färger",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "ord, ett i taget" },
              { value: "4", label: "färger: röd, grön, blå, gul" },
              { value: "½", label: "av orden stämmer med färgen" },
            ],
          },
          {
            t: "p",
            text: "I hälften av orden stämmer betydelse och färg (**lika**), i andra hälften inte (**olika**). Klicka på knappen med bläckets färg eller tryck 1, 2, 3 eller 4 på tangentbordet.",
          },
          {
            t: "table",
            caption: "Ditt resultat",
            head: ["Värde", "Betydelse"],
            rows: [
              ["Lika", "Snittid för ord som stämmer"],
              ["Olika", "Snittid för ord som inte stämmer"],
              ["**Stroopeffekten**", "Skillnaden: interferensens pris"],
              ["Träffsäkerhet", "Andelen rätta svar; bara rätta svar räknas in i tiderna"],
            ],
          },
        ],
      },
      {
        id: "exempel",
        h2: "Så läser du ditt resultat: ett exempel",
        blocks: [
          {
            t: "table",
            caption: "Exempel (påhittade siffror)",
            head: ["Värde", "Siffra", "Betydelse"],
            rows: [
              ["Lika", "640 ms", "Snabbt: ord och färg säger samma sak"],
              ["Olika", "780 ms", "Långsammare: ordet står i vägen"],
              ["**Stroopeffekten**", "140 ms", "780 − 640: interferensens pris"],
              ["Träffsäkerhet", "96 %", "Nästan felfritt: tiderna går att jämföra"],
            ],
            note: "Ett påhittat exempel för att förklara. Dina egna värden beror på enhet, tid på dagen och trötthet: jämför bara dina egna försök.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Testet mäter inte intelligens och ställer ingen diagnos. Det visar bara hur mycket den automatiska läsningen stör dig i just den här uppgiften.",
          },
        ],
      },
      {
        id: "stroopeffekten",
        h2: "Varför det är så svårt: Stroopeffekten",
        blocks: [
          {
            t: "p",
            text: "Den som läser bra läser automatiskt: du kan inte titta på ett känt ord utan att läsa det. Att säga en färg är däremot ett medvetet steg. När båda vägarna leder till olika svar krockar det lästa ordet med färgen du ska säga, och att lösa konflikten tar tid. Precis så känns det när ordet ”RÖD” står skrivet i blått bläck.",
          },
          {
            t: "table",
            head: ["Förklaring", "Idé"],
            rows: [
              ["**Bearbetningshastighet**", "Ord bearbetas snabbare än färger och kommer fram först"],
              ["**Automatik**", "Läsning kräver mindre uppmärksamhet än att säga en färg och sker av sig själv"],
              ["**Moderna modeller**", "Kombinerar båda idéerna: den starkare, mer övade vägen stör tills uppmärksamheten bromsar den"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Originalexperimentet från 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "ord per kort i Stroops experiment" },
              { value: "≈ 74 %", label: "mer tid vid konflikt än vid färgade rutor" },
              { value: "≈ 400", label: "studier om effekten i en översikt från 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop jämförde hur snabbt deltagarna sa bläckfärgen på motsägande ord och färgen på vanliga rutor. Att läsa orden högt påverkades däremot knappt av bläckfärgen. Den **asymmetrin** är kärnan i effekten: den automatiska processen stör den kontrollerade, inte tvärtom.",
          },
        ],
      },
      {
        id: "vad-anvands",
        h2: "Vad används ett Stroop-test till?",
        blocks: [
          {
            t: "p",
            text: "Stroop-uppgiften isolerar förmågan att bromsa en stark vana och har blivit standardmåttet på **inhibition**, en av de viktigaste exekutiva funktionerna vid sidan av arbetsminnet och kognitiv flexibilitet. Varianter används i forskning om:",
          },
          { t: "ul", items: ["uppmärksamhet", "åldrande", "trötthet", "tvåspråkighet"] },
          {
            t: "callout",
            kind: "warning",
            text: "Yrkesverksamma använder standardiserade versioner av testet inom en bredare utredning. Ett test online bedömer ingenting, men är ett konkret sätt att känna hur din uppmärksamhet fungerar.",
          },
        ],
      },
      {
        id: "varianter",
        h2: "Varianter av Stroop-uppgiften",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Uppgift"],
            rows: [
              ["**Emotionell**", "Säga färgen på känsloladdade ord; fördröjningar visar vad som drar till sig uppmärksamheten"],
              ["**Numerisk**", "Välja den fysiskt största siffran när det högre talet är tryckt mindre"],
              ["**Spatial**", "Reagera på en pils riktning eller ett ord som ”VÄNSTER” på fel sida"],
              ["**Omvänd**", "Läsa ordet och strunta i färgen: mycket lättare, samma asymmetri som i originalet"],
            ],
          },
        ],
      },
      {
        id: "battre",
        h2: "Så förbättrar du ditt resultat",
        blocks: [
          {
            t: "p",
            text: "Med övning brukar skillnaden mellan lika och olika ord krympa. Två knep hjälper många:",
          },
          {
            t: "ul",
            items: [
              "**Mjuka upp blicken**, så att du ser färgfläcken och inte ordet.",
              "**Säg färgen i tanken** innan ordet hinner ”tränga in”.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Snabbhet och träffsäkerhet byts mot varandra, så titta på båda. En liten effekt med många fel är inte det bästa resultatet.",
          },
          {
            t: "p",
            text: "Prova också [Schulte-tabellen](/kognitiva-tester/schulte-tabell) för visuellt sökande eller [reaktionstestet](/kognitiva-tester/reaktionstest) för ren snabbhet. I appen Brainura är ”Stroop-test” ett av 26 korta spel, med nivåer som anpassar sig efter dig.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vad är Stroopeffekten?",
        a: "Fördröjningen som uppstår när ett ords betydelse säger emot färgen det är skrivet i. Att säga färgen på ordet ”RÖD” i blått bläck tar längre tid och ger fler fel än ett ord som stämmer med sin färg.",
      },
      {
        q: "Vad är ett Stroop-test?",
        a: "En uppgift där du så snabbt som möjligt säger eller klickar på bläckfärgen hos färgord och struntar i ordens betydelse. Det mäter främst förmågan att hålla tillbaka en automatisk reaktion (läsning) till förmån för den efterfrågade (säga färgen): inhibition, en av de exekutiva funktionerna.",
      },
      {
        q: "Vad är ett bra resultat?",
        a: "Nästan alla blir långsammare på olika ord, så en positiv skillnad är normal. En liten skillnad med hög träffsäkerhet betyder att du hanterar interferensen väl. Resultaten varierar en hel del mellan försök: jämför några på samma enhet.",
      },
      {
        q: "Vem upptäckte Stroopeffekten?",
        a: "Den amerikanske psykologen John Ridley Stroop publicerade de klassiska experimenten 1935, i sin avhandling. Att det går långsammare att säga färger än att läsa ord var känt sedan tidigare, men Stroop visade hur mycket motsägande ord bromsar färgbenämningen.",
      },
      {
        q: "Kan jag göra Stroop-testet om jag är färgblind?",
        a: "Du kan försöka, men om du har svårt att skilja några av de fyra färgerna mäter resultatet ditt färgseende och inte Stroopeffekten. För säkerhets skull står färgnamnen på knapparna.",
      },
      {
        q: "Är det här ett medicinskt eller diagnostiskt test?",
        a: "Nej. Yrkesverksamma använder standardiserade versioner av Stroop-uppgiften inom en bredare utredning. Den här onlineversionen är för nyfikenhet och träning, och resultatet säger inget om din hälsa.",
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
      title: "Spela Stroop-testet varje dag",
      body: "Spelet ”Stroop-test” i Brainura blir svårare i din takt, och 25 andra korta spel för minne, koncentration och logik väntar. Utan reklam.",
    },
    updated: U,
  },

  // ───────────────────────── Läshastighet test ─────────────────────────
  {
    key: "reading-speed-test",
    slug: "lashastighet-test",
    name: "Läshastighet test",
    blurb: "Läs en kort text, svara på tre frågor och ta reda på din läshastighet.",
    title: "Läshastighet test: hur många ord per minut läser du?",
    description:
      "Gratis test av läshastighet: läs en kort text, svara på tre frågor och se hur många ord per minut du läser och hur mycket du förstår.",
    h1: "Testa din läshastighet",
    lead:
      "Mät din läshastighet på ungefär två minuter: välj en text, läs i din vanliga takt och svara på tre korta frågor. Du ser hur många ord per minut du läser och hur väl du förstod texten.",
    sections: [
      {
        id: "sa-fungerar",
        h2: "Så fungerar testet av läshastighet",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Välj en text", text: "Tre korta faktatexter, skrivna på svenska." },
              { title: "Börja läsa", text: "Texten visas och en osynlig klocka startar." },
              { title: "Läs som vanligt", text: "I din egen takt, som om du strax ska återberätta innehållet." },
              { title: "Klar", text: "Texten försvinner och tre frågor visas." },
              { title: "Svara", text: "Utan att titta i texten. Du får din hastighet i ord per minut och ett resultat för förståelsen." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Frågorna är inga kuggfrågor: de kontrollerar kärnan. Svarar du fel på två eller fler, eller läser snabbare än 700 ord per minut, visar resultatet det och rekordet uppdateras inte.",
          },
        ],
      },
      {
        id: "jamforelse",
        h2: "Läshastighet hos vuxna: jämförelsen",
        blocks: [
          {
            t: "bars",
            title: "Högläsning, vuxna 18–35 år (IReST-studien)",
            unit: "ord/min",
            items: [
              { label: "Svenska", value: 199, highlight: true },
              { label: "Tyska", value: 179 },
              { label: "Franska", value: 195 },
              { label: "Spanska", value: 218 },
              { label: "Engelska", value: 228 },
            ],
            note: "Källa: Trauzettel-Klosinski & Dietz (2012), standardiserade IReST-texter, 25 modersmålstalare per språk.",
          },
          {
            t: "p",
            text: "För svenska finns en egen, väldokumenterad norm: i IReST-studien läste vuxna 18–35 år svenska texter högt i genomsnitt **199 ord per minut**. Svenskan har många långa sammansatta ord, därför ligger värdet under engelskans 228 ord, utan att svenskar tänker långsammare. Tyst läser de flesta snabbare.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Inte att förväxla med läsprov i skolan",
            text: "Läsprov och läshastighetsmätningar i skolan gäller barn och högläsning i klassrummet, med egna normer per årskurs. Det här testet är för vuxna.",
          },
        ],
      },
      {
        id: "forstaelse",
        h2: "Snabbhet och förståelse hör ihop",
        blocks: [
          {
            t: "p",
            text: "Att läsa är mer än att flytta blicken. Du känner igen varje ord, sätter det i meningen och kopplar det till det som kom före. Går du över din bekväma takt följer ögonen med men förståelsen släpar efter. En stor översiktsstudie konstaterade att det finns en **avvägning**: att läsa mycket snabbare betyder nästan alltid att förstå mindre.",
          },
          {
            t: "table",
            head: ["Resultat", "Vad det visar"],
            rows: [
              ["220 ord/min, 3 av 3", "En bra normal takt"],
              ["600 ord/min, 1 av 3", "Skumläsning, inte läsning"],
              ["150 ord/min, 3 av 3", "Noggrann läsning: helt normalt, hastigheten kommer med övning"],
            ],
          },
        ],
      },
      {
        id: "lasa-snabbare",
        h2: "Läsa snabbare utan att tappa innehållet",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Läs mer", text: "Den viktigaste hävstången på lång sikt. Snabba läsare känner igen de flesta ord direkt, eftersom de redan sett dem väldigt många gånger." },
              { title: "Bygg kunskap", text: "Ju mer du vet om ett ämne, desto mindre nytt finns i texten och desto snabbare läser du." },
              { title: "Anpassa takten efter målet", text: "Skumma för att hitta något; sakta ner där du behöver förstå. Båda är normala." },
              { title: "Ta bort distraktioner", text: "Att läsa om en rad efter ett avbrott kostar mer än någon ögonteknik ger." },
            ],
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Den som stänger av sin inre röst läser flera gånger snabbare.",
                fact: "Forskning om ögonrörelser stöder knappt det knepet, och den inre rösten verkar tvärtom hjälpa förståelsen.",
              },
            ],
          },
          {
            t: "p",
            text: "Om tekniker läser du mer i artikeln om [speed reading](/artiklar/speed-reading), om normer i artikeln [ord per minut](/artiklar/ord-per-minut). Sugen på en utmaning? Prova [spegelskrift](/hjarngympa/spegelskrift): spegelvänd text med frågor om innehållet.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vad är en normal läshastighet?",
        a: "Enligt IReST-studien läser vuxna 18–35 år svenska texter högt i genomsnitt 199 ord per minut; tyst oftast snabbare. En bra läshastighet är en där du fortfarande förstår och minns texten.",
      },
      {
        q: "Hur räknar man ut ord per minut?",
        a: "Du delar textens antal ord med lästiden i minuter. En text på 150 ord läst på 50 sekunder: 150 ÷ 0,83 ≈ 180 ord per minut.",
      },
      {
        q: "Varför finns det frågor i testet?",
        a: "Ren hastighet är lätt att blåsa upp genom att skumma texten. De tre frågorna kontrollerar att du verkligen läst. Rekordet sparas bara om du har minst två rätt och läser i en realistisk takt.",
      },
      {
        q: "Kan man läsa 1000 ord per minut?",
        a: "Inte med full förståelse av en vanlig text. Forskningen visar att förståelsen sjunker över en viss hastighet, och mycket snabb ”läsning” är i själva verket skumläsning. Skumläsning är användbart, men en annan färdighet.",
      },
      {
        q: "Läser man långsammare på skärm än på papper?",
        a: "I hastighet är skillnaden oftast liten. Vanligare är en liten fördel för papper när det gäller förståelse, särskilt vid långa faktatexter och under tidspress.",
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
      title: "Lässpel som håller dig skärpt",
      body: "I Brainura finns fyra lässpel, från ”Dold text” till ”Spegelläsning”, med frågor om förståelsen, plus 22 andra korta spel för minne, koncentration och logik. Utan reklam.",
    },
    updated: U,
  },

  // ───────────────────────── Schulte-tabell ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulte-tabell",
    name: "Schulte-tabell",
    blurb: "Hitta talen från 1 till 25 i ordning. Den klassiska övningen för uppmärksamhet och visuellt sökande.",
    title: "Schulte-tabell online: gratis övning för uppmärksamhet",
    description:
      "Schulte-tabell online: hitta talen i ordning i rutnät från 3×3 till 7×7 och mät din tid. Förklaring, veckoplan och övningar för perifert seende.",
    h1: "Schulte-tabell online",
    lead:
      "Hitta talen från 1 till 25 i ordning, så snabbt du kan: välj ett rutnät, tryck på ”Start” och tryck på talen ett i taget. Fel räknas, men stoppar inte klockan.",
    sections: [
      {
        id: "vad-ar",
        h2: "Vad är en Schulte-tabell?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "den klassiska tabellen, talen 1 till 25" },
              { value: "3×3 – 7×7", label: "storlekarna på den här sidan" },
              { value: "≈ 5 min", label: "om dagen räcker gott" },
            ],
          },
          {
            t: "p",
            text: "En kvadrat med slumpvis utspridda tal: uppgiften är att hitta dem i stigande ordning. Tabellen är uppkallad efter den tyske psykiatern Walter Schulte och var från början tänkt för att observera uppmärksamhet: hur snabbt någon kommer in i uppgiften, om takten håller i sig och när tröttheten slår till.",
          },
          {
            t: "p",
            text: "I dag används tabellen mest för att träna: på kurser i speed reading ska den lära ögonen att fånga mer på en gång, och många använder den helt enkelt som en kort uppvärmning för uppmärksamheten före jobb eller plugg.",
          },
        ],
      },
      {
        id: "steg-for-steg",
        h2: "Schulte-tabell steg för steg",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Välj rutnät", text: "Till att börja med räcker 3×3 eller 4×4; klassikern är 5×5." },
              { title: "Tryck på ”Start”", text: "Talen visas och tiden går." },
              { title: "Tryck i ordning", text: "Först 1, sedan 2, 3 och så vidare till det sista. Hittade tal bleknar." },
              { title: "Se ditt resultat", text: "Vid sista talet stannar klockan och du ser tid och fel." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Blicken i mitten",
            text: "I rutnät med jämn sida (4×4, 6×6) markerar en liten röd prick mitten, i udda rutnät är det mittrutan. Håll blicken där och leta efter nästa tal med det perifera seendet, i stället för att gå igenom rutorna en och en.",
          },
        ],
      },
      {
        id: "veckoplan",
        h2: "Så tränar du: en enkel veckoplan",
        blocks: [
          {
            t: "table",
            head: ["Dag", "Vad du gör", "Varför"],
            rows: [
              ["1–2", "Två tre tabeller 4×4 utan brådska", "Hitta rytmen: mitt, blick, ordning"],
              ["3–4", "Tre tabeller 5×5", "Det klassiska formatet, ditt första rekord"],
              ["5", "En 5×5 och en 6×6", "Kolla att framstegen inte är slump"],
              ["6–7", "Tre till fem tabeller 5×5 när du vill", "Jämföra morgon och kväll"],
            ],
            note: "Ett exempel, ingen regel: regelbundenhet är viktigare än antalet tabeller.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Vanliga misstag",
            text: "Jaga tid på bekostnad av precision, fixera varje tal i stället för att använda det perifera seendet, och fortsätta när tröttheten redan drar ned resultatet.",
          },
        ],
      },
      {
        id: "perifert-seende",
        h2: "Perifert seende: övningar för att bli snabbare",
        blocks: [
          {
            t: "ul",
            items: [
              "**Slappna av i blicken.** Att hoppa från ruta till ruta är långsamt; en mjuk blick mot mitten hjälper dig att uppfatta tal i kanterna.",
              "**Överblicka hela tabellen först.** Låt blicken svepa över alla rutor innan du letar efter 1: en del positioner fastnar av sig själva.",
              "**Håll en jämn takt.** Brådska ger fel och letande efter tal du redan tryckt på. Precision först, snabbheten kommer av sig själv.",
              "**Gå upp i storlek när det blir lätt.** Går 5×5 smidigt, prova 6×6 och 7×7.",
              "**Sluta medan du fortfarande blir bättre.** Tre till fem tabeller räcker; börjar tiden öka igen är det din signal att sluta.",
            ],
          },
          {
            t: "p",
            text: "Tränar du för [speed reading](/artiklar/speed-reading), läs också vad forskningen säger: det perifera seendet har gränser som träning inte flyttar.",
          },
        ],
      },
      {
        id: "rod-svart",
        h2: "Gorbovs röd-svarta tabell och andra varianter",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Så fungerar den", "Vad den tillför"],
            rows: [
              ["**Bokstäver**", "Alfabetet i stället för tal", "En ny ordning att söka i"],
              ["**Baklänges**", "Från 25 till 1", "Bryter vanan att räkna framåt"],
              ["**Röd-svart tabell** (Gorbov-Schulte)", "Tal i två färger: svarta stigande, röda fallande, omväxlande", "Växla uppmärksamheten mellan två uppgifter"],
            ],
          },
          {
            t: "p",
            text: "Gorbovs röd-svarta tabell anses mycket svårare än en vanlig Schulte-tabell: du håller två räkningar samtidigt, och det är i sig en övning i flexibel uppmärksamhet. Varianterna är meningsfulla när den klassiska versionen blivit lätt.",
          },
        ],
      },
      {
        id: "fordelar",
        h2: "Vad övningen ger, och vad den inte ger",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Ger",
              items: ["Allt snabbare sökande efter tal i tabellen", "En kort, ärlig uppvärmning för uppmärksamheten", "Ett sätt att se hur sömn och trötthet påverkar din koncentration"],
            },
            bad: {
              title: "Ger inte (enligt dagens data)",
              items: ["Mycket snabbare läsning med samma förståelse", "Bättre uppmärksamhet i vardagen, utanför tabellen"],
            },
          },
          {
            t: "p",
            text: "En översikt av läsforskningen visar att ögonövningar inte får dig att läsa mycket snabbare utan att förståelsen tappar. Och en översikt av forskningen om hjärnträning fann att förbättringen främst stannar i den övade uppgiften. Se alltså en Schulte-tabell som träning av uppmärksamheten, inte som en genväg till snabbläsning.",
          },
          {
            t: "cta",
            href: "/kognitiva-tester/stroop-test",
            title: "En övning till för uppmärksamheten",
            text: "Stroop-testet: välj bläckets färg, inte ordet, och märk hur automatisk läsning står i vägen.",
            button: "Till testet",
          },
          {
            t: "p",
            text: "Ren snabbhet mäter du med [reaktionstestet](/kognitiva-tester/reaktionstest).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vad är en Schulte-tabell?",
        a: "En kvadratisk tabell (klassiskt 5×5) med talen 1 till 25 i slumpvis ordning. Du ska hitta och peka på dem i stigande ordning så snabbt som möjligt. Tabellen används för att träna uppmärksamhet, visuellt sökande och perifert seende.",
      },
      {
        q: "Vad tränar man med en Schulte-tabell?",
        a: "Främst visuellt sökande och stabil uppmärksamhet: du lär dig snabbt hitta rätt tal bland liknande. Det sägs ofta att tabellen vidgar synfältet, men övertygande belägg för det saknas. Ärligare är att tala om träning för just den här uppgiften.",
      },
      {
        q: "Vad är en bra tid för en tabell på 5×5?",
        a: "För onlineversioner finns ingen gemensam norm: tiden beror på enheten, rutnätets storlek och hur du trycker. Under de första passen förbättras resultatet oftast snabbt, så titta på ditt eget rekord i stället för andras.",
      },
      {
        q: "Hur mycket ska man träna per dag?",
        a: "Några tabeller, ungefär 5 minuter om dagen, räcker. Korta, regelbundna pass fungerar bättre än ett långt, och när tröttheten kommer slutar tiden att förbättras.",
      },
      {
        q: "Hjälper en Schulte-tabell mot långsam läsning?",
        a: "På kurser i speed reading används den för att ögonen ska fånga mer på en gång. Läsforskare är skeptiska: tabellen ensam gör inte läsningen snabbare med samma förståelse. Det är träning av uppmärksamheten, ingen genväg till snabb läsning.",
      },
      {
        q: "Ska man flytta ögonen eller hålla blicken i mitten?",
        a: "Det klassiska rådet är att hålla blicken nära mitten och leta efter talen med det perifera seendet. Börja med fritt sökande och prova den fasta blicken i mitten när du blir snabbare.",
      },
      {
        q: "Vad är en röd-svart tabell?",
        a: "En svårare variant (Gorbov-Schulte-tabell) med tal i två färger. Du pekar omväxlande på de svarta talen i stigande och de röda i fallande ordning, och växlar alltså hela tiden mellan två uppgifter.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulte-tabeller varje dag, i fickan",
      body: "Spelet ”Schulte-tabeller” i Brainura växer med dig nivå för nivå, tillsammans med 25 andra korta spel för minne, koncentration och logik. Utan reklam.",
    },
    updated: U,
  },
];
