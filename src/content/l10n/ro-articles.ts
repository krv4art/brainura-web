// Articole în română (02.12.2026): citire rapidă, îmbunătățirea memoriei. Articolul despre viteza medie de citire lipsește:
// pentru română nu există normă IReST. Nuclee — docs/growth/seo/pages/learn/<key>.ro.md.
// Fapte și surse ca în EN; cifrele despre citire sunt pentru engleză și sunt marcate ca atare.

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

export const RO_ARTICLES: Article[] = [
  // ───────────────────────── Citire rapidă ─────────────────────────
  {
    key: "speed-reading",
    slug: "citire-rapida",
    name: "Citire rapidă",
    blurb: "Funcționează citirea rapidă? Ce spune cercetarea și cum citiți cu adevărat mai repede.",
    title: "Citire rapidă: tehnici, exerciții și ce funcționează",
    description:
      "Citire rapidă după cercetare: ce pot tehnicile una câte una și cum citiți mai repede fără să înțelegeți mai puțin. Cu un tabel al tehnicilor și exercițiilor.",
    h1: "Citire rapidă: ce funcționează cu adevărat",
    cluster: "citire rapidă · tehnici de citire rapidă · exerciții de citire rapidă",
    lead:
      "Citirea rapidă aduce puțin: cu exercițiu citiți ceva mai repede, dar de câteva ori mai repede doar cu prețul înțelegerii. Iată pe scurt de ce, ce tehnici au verificat cercetătorii și ce ajută cu adevărat să citiți mai repede.",
    takeaways: [
      "Ochii nu alunecă pe rând, ci **sar și se opresc**; citiți în timpul opririlor, fiecare durând cam un sfert de secundă.",
      "Vedeți clar doar o fereastră mică: aproximativ **14–15 litere** la dreapta punctului privit (măsurat pentru engleză). Niciun exercițiu nu o lărgește vizibil.",
      "La o viteză mult peste cea normală **înțelegerea scade**: concluzia principală a unei mari sinteze din 2016.",
      "Ce ajută cu adevărat e puțin spectaculos: să citiți mai mult, să vă lărgiți vocabularul și cunoștințele, să parcurgeți conștient, să îndepărtați distragerile.",
    ],
    sections: [
      {
        id: "cum-citim",
        h2: "Cum funcționează de fapt cititul",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "durează o oprire obișnuită a privirii: atunci citiți" },
              { value: "7–9", label: "litere are un salt tipic al ochiului în engleză" },
              { value: "14–15", label: "litere la dreapta vede ochiul clar (engleză)" },
            ],
          },
          {
            t: "p",
            text: "Ochii înaintează pe rând prin salturi rapide, **sacade**, și se opresc în **fixații**. În timpul saltului nu vedem aproape nimic; citim în timpul opririlor. Un cititor experimentat face câteva fixații pe secundă.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Schema mișcărilor ochilor pe un rând: fixații ca puncte, sacade ca săgeți, o regresie înapoi",
            caption: "Fixații (puncte) și sacade (săgeți) pe un rând de text. Uneori privirea se întoarce: aceasta e o regresie.",
            brief: "Схема 16:9: строка румынского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-румынски: fixație, sacadă, regresie.",
          },
          {
            t: "p",
            text: "La fiecare fixație e clară doar o zonă mică: în măsurătorile pe engleză, aproximativ 14–15 litere la dreapta punctului și câteva la stânga. În afara ei, cuvintele sunt prea neclare ca să fie recunoscute. Această limită a ochiului e motivul principal pentru care marile promisiuni ale cursurilor se lovesc de un zid.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Aproximativ 10–15% din mișcările ochilor la citit merg **înapoi**. Aceste regresii apar de obicei când ceva n-a fost înțeles. Fac parte din munca de înțelegere și nu sunt un obicei prost de dezvățat.",
          },
        ],
      },
      {
        id: "tehnici",
        h2: "Tehnici de citire rapidă: ce spune cercetarea",
        blocks: [
          {
            t: "p",
            text: "În 2016, un grup de cercetători de top ai citirii a comparat în detaliu promisiunile acestor tehnici și ale cursurilor cu cercetarea. Iată cum au ieșit cele mai populare tehnici.",
          },
          {
            t: "table",
            head: ["Tehnica", "Ce promite", "Ce arată cercetarea"],
            rows: [
              ["**Citit cu degetul sau cu un indicator**", "Ochii avansează lin", "Ajută la menținerea ritmului și a atenției. Nicio dovadă că citiți de câteva ori mai repede cu înțelegere deplină."],
              ["**Un rând dintr-o privire**", "Folosirea vederii periferice pentru a cuprinde mai mult", "Fereastra clară e mică. Cuvintele din afara ei nu le recunoașteți: a „vedea” nu înseamnă a citi."],
              ["**Oprirea vocii interioare**", "Subvocalizarea frânează", "Vocea interioară pare mai degrabă să ajute înțelegerea, mai ales la textele grele."],
              ["**Aplicații cu un cuvânt odată** (RSVP)", "Fără mișcări inutile ale ochilor", "Iau posibilitatea de a reveni, iar înțelegerea textelor grele scade."],
              ["**Parcurgerea rapidă**", "Citiți doar esențialul", "O strategie legitimă, dacă știți că schimbați detaliile pe viteză."],
            ],
          },
          {
            t: "compare",
            good: { title: "Rezistă", items: ["Parcurgerea rapidă când contează doar esențialul", "Un indicator care ține atenția pe pagină", "O privire pe titluri înainte de citit"] },
            bad: { title: "Nu rezistă", items: ["De trei ori mai repede cu aceeași înțelegere", "Exerciții pentru a „vedea” toată pagina deodată", "Oprirea vocii interioare"] },
          },
        ],
      },
      {
        id: "mai-repede",
        h2: "Cum să citiți mai repede: ce ajută cu adevărat",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Citiți mai mult și variat", text: "Cititorii experimentați sunt rapizi mai ales pentru că recunosc cuvintele instantaneu. Asta pentru că le-au văzut deja de foarte multe ori." },
              { title: "Lărgiți-vă vocabularul", text: "Fiecare cuvânt necunoscut e o mică oprire. Mai puține opriri, citire mai rapidă." },
              { title: "Acumulați cunoștințe despre subiect", text: "Subiectele cunoscute le citiți mai repede și le înțelegeți mai bine: e mai puțin de procesat." },
              { title: "Priviți întâi ansamblul", text: "Uitați-vă la titluri, la primul paragraf și la concluzie. Dacă știți încotro merge textul, citiți mai ușor." },
              { title: "Parcurgeți conștient", text: "Pentru multe texte de zi cu zi, parcurgerea rapidă e exact ce vă trebuie. Important e să știți cinstit că parcurgeți." },
              { title: "Îndepărtați distragerile", text: "Recititul pentru că atenția a fugit costă mai mult decât aduce orice tehnică pentru ochi." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Comparați „înainte” și „după” la viteză **și** la înțelegere: luați un text de dificultate asemănătoare, cronometrați, calculați cuvintele pe minut și rezumați ce ați citit. Repetați după o lună de citit regulat.",
          },
        ],
      },
      {
        id: "exercitii",
        h2: "Exerciții de citire rapidă: tabelele Schulte și alte antrenamente",
        blocks: [
          {
            t: "p",
            text: "Tabelele Schulte și antrenamente online asemănătoare fac parte din multe astfel de cursuri. Sunt o încălzire plăcută și măsurabilă a atenției, iar timpii din tabel chiar scad. Dar datele nu arată că astfel se îmbunătățește citirea cu înțelegere deplină. Exersați deci pentru plăcerea exercițiului în sine.",
          },
          {
            t: "cta",
            href: "/teste-cognitive/tabelul-schulte",
            title: "Tabelul Schulte online",
            text: "Găsiți numerele de la 1 la 25 în ordine cât mai repede. Tabele de la 3×3 la 7×7.",
            button: "Jucați",
          },
        ],
      },
      {
        id: "mituri",
        h2: "Mituri și fapte: ce promit cursurile",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Cu tehnicile potrivite citiți 1000 de cuvinte pe minut și înțelegeți tot.", fact: "Când viteza urcă mult peste normal, înțelegerea scade. La viteze foarte mari e vorba de parcurgere rapidă." },
              { myth: "Revenirea pe rând e un obicei prost.", fact: "Regresiile fac parte din cititul normal: ajută la corectarea neînțelegerilor." },
              { myth: "Aplicațiile care arată câte un cuvânt sunt scurtătura spre un citit mai bun.", fact: "Iau posibilitatea de a reveni, iar textele grele le înțelegeți mai prost." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Ce este citirea rapidă?", a: "Un set de tehnici care promit să crească mult viteza de citire: un indicator, citirea rândurilor întregi, oprirea subvocalizării, afișarea cuvintelor unul câte unul. Cursurile promit de câteva ori viteza obișnuită." },
      { q: "Funcționează citirea rapidă?", a: "Să citiți ceva mai repede cu exercițiu: da. De câteva ori mai repede cu aceeași înțelegere: nu. Cercetarea arată că la viteze foarte mari oamenii parcurg textul." },
      { q: "Care sunt tehnicile de citire rapidă?", a: "Indicatorul, parcurgerea și citirea rândurilor întregi, reprimarea vocii interioare, prezentarea cuvânt cu cuvânt (RSVP) și o privire prealabilă. Dintre ele rezistă doar gestionarea conștientă a atenției și parcurgerea rapidă, când contează doar esențialul." },
      { q: "Merită un curs de citire rapidă?", a: "Un curs poate aduce disciplina de a citi mai mult și conștient, ceea ce ajută. Promisiunile de a citi de câteva ori mai repede cu aceeași înțelegere nu sunt susținute de cercetare." },
      { q: "Trebuie să opresc vocea interioară?", a: "Cercetarea arată că vocea interioară ajută înțelegerea, mai ales la textele grele. Cine o reprimă plătește de obicei cu înțelegerea." },
      { q: "Ce rezultat e realist?", a: "Să citiți comod în partea de sus a intervalului normal, cu înțelegere deplină. Cititul regulat și un vocabular bogat duc acolo pe majoritatea oamenilor, cu timpul." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/teste-cognitive/tabelul-schulte", title: "Tabelul Schulte online", body: "Antrenamentul atenției iubit de cursurile de citire rapidă." },
      { href: "/articole/imbunatatirea-memoriei", title: "Îmbunătățirea memoriei", body: "Ce funcționează și ce nu, după cercetare." },
      { href: "/jocuri-pentru-minte/scriere-in-oglinda", title: "Scriere în oglindă", body: "Citiți un text reflectat și răspundeți la o întrebare." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────── Îmbunătățirea memoriei ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "imbunatatirea-memoriei",
    name: "Îmbunătățirea memoriei",
    blurb: "Ce confirmă cercetarea, dacă jocurile pentru minte ajută și ce obiceiuri funcționează cel mai bine.",
    title: "Îmbunătățirea memoriei: ce funcționează și ce nu",
    description:
      "Îmbunătățirea memoriei: ce confirmă cercetarea (somnul, autotestarea, repetarea eșalonată, mișcarea), exerciții de memorie și dacă ajută jocurile pentru minte.",
    h1: "Îmbunătățirea memoriei: ce funcționează și ce nu",
    cluster: "îmbunătățirea memoriei · exerciții pentru memorie · antrenarea memoriei",
    lead:
      "Îmbunătățirea memoriei vine cel mai sigur din somn, din autotestare în loc de recitit, din repetare eșalonată și din mișcare regulată. Jocurile pentru minte vă fac mai buni la jocul în sine, dar ajută puțin memoria de zi cu zi.",
    takeaways: [
      "**Somnul** consolidează amintirile; lipsa somnului înrăutățește sigur atenția și învățarea.",
      "**Autotestarea** (a scoate din memorie în loc de a reciti) ajută memoria mai mult decât recititul.",
      "**Repetarea eșalonată** pe parcursul câtorva zile bate tocitul totul dintr-odată.",
      "**Mișcarea aerobică** e asociată la vârstnici cu o memorie mai bună.",
      "**Jocurile pentru minte** cresc sigur scorul în joc, dar ajută puțin memoria de zi cu zi: trei surse mari sunt de acord în această privință.",
    ],
    sections: [
      {
        id: "ce-functioneaza",
        h2: "Îmbunătățirea memoriei: ce este dovedit",
        blocks: [
          {
            t: "table",
            head: ["Obicei", "De ce ajută", "Cum începeți"],
            rows: [
              ["**Somnul**", "Consolidarea amintirilor are loc în mare parte în somn; somnul puțin înrăutățește atenția și învățarea", "Ore fixe de culcare, mai ales înaintea zilelor în care învățați"],
              ["**Autotestarea**", "A scoate informația din memorie ajută mai mult decât a o reciti", "După citit, închideți cartea și scrieți ce vă amintiți"],
              ["**Repetarea eșalonată**", "Repetarea pe parcursul câtorva zile merge mai bine decât învățatul totul într-o sesiune", "Repetați după o zi, după câteva zile și după o săptămână"],
              ["**Mișcarea**", "Activitatea aerobică e asociată la vârstnici cu o memorie mai bună și un hipocamp mai mare", "Mers alert aproape în fiecare zi a săptămânii"],
            ],
          },
          {
            t: "p",
            text: "Relațiile sociale și învățarea unor abilități cu adevărat noi, ca o limbă sau un instrument, sunt de asemenea asociate pe termen lung cu o sănătate cognitivă mai bună.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Se poate îmbunătăți sau recupera memoria?",
            text: "Cauzele uitării sunt adesea banale: lipsa somnului, stresul, multitaskingul, informații doar parcurse, nu învățate. Ce nu s-a fixat niciodată cu adevărat nu se poate nici recupera. Dacă observați că memoria se înrăutățește clar, discutați cu medicul de familie.",
          },
        ],
      },
      {
        id: "jocuri",
        h2: "Antrenarea memoriei prin jocuri: chiar ajută?",
        blocks: [
          { t: "p", text: "Cercetătorii deosebesc două tipuri de progres. Diferența dintre ele este toată povestea antrenamentului pentru creier." },
          {
            t: "compare",
            good: { title: "Transfer apropiat: sigur", items: ["Scor mai mare în jocul exersat", "Rezultate mai bune în sarcini foarte asemănătoare", "Vizibil în câteva zile sau săptămâni"] },
            bad: { title: "Transfer îndepărtat: puține date", items: ["A ține minte nume și întâlniri", "A urmări o conversație lungă", "Inteligența și viața de zi cu zi în general"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "de adulți s-au antrenat 6 săptămâni online (2010)" },
              { value: "2.832", label: "de vârstnici urmăriți 10 ani (ACTIVE)" },
              { value: "2016", label: "marea sinteză a datelor despre antrenamentul creierului" },
            ],
          },
          {
            t: "table",
            head: ["Studiul", "Ce s-a făcut", "Ce a reieșit"],
            rows: [
              ["**Owen și colab., 2010** (Nature)", "11.430 de adulți au exersat online memoria, raționamentul și atenția timp de șase săptămâni", "Progres la sarcinile exersate; la testele neexersate, chiar asemănătoare, aproape nicio îmbunătățire"],
              ["**ACTIVE**, urmărire pe 10 ani (2014)", "2.832 de persoane peste 65 de ani au primit antrenament de memorie, raționament sau viteză de procesare", "Câștigul la raționament și viteză s-a menținut; în grupul de memorie a dispărut. Toate grupurile au raportat mai puține probleme zilnice (autoevaluare)"],
              ["**Simons și colab., 2016** (sinteză)", "Psihologi au verificat studiile citate de firmele de antrenament pentru creier", "Multe date despre progresul la sarcinile exersate, mai puține la cele înrudite, aproape nimic despre abilitățile zilnice"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "În 2016, autoritatea americană FTC a încheiat în plus un acord cu o firmă de antrenament pentru creier privind promisiuni publicitare considerate nedovedite. Promisiunile mari despre memorie, note sau încetinirea îmbătrânirii sunt un motiv de scepticism.",
          },
        ],
      },
      {
        id: "exercitii",
        h2: "Exerciții pentru memorie: cinci minute pe zi",
        blocks: [
          { t: "p", text: "Antrenarea memoriei în cinci minute pe zi: combinați jocurile pentru minte cu ce susțin datele. Un plan zilnic simplu:" },
          {
            t: "steps",
            items: [
              { title: "Încălzire cu un joc (2 min)", text: "Alegeți unul care vă place: un puzzle, un joc de memorie sau tabelul Schulte." },
              { title: "Scoateți din memorie ceva real (2 min)", text: "Fără notițe, scrieți trei lucruri învățate ieri. Asta e autotestarea." },
              { title: "Planificați repetarea (1 min)", text: "Notați ce repetați peste câteva zile: așa funcționează eșalonarea." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Dacă memoria vă îngrijorează",
            text: "Jocurile nu înlocuiesc vizita la medic. Dacă vă îngrijorează schimbările de memorie la dumneavoastră sau la cineva apropiat, discutați cu medicul de familie: pentru asta există instrumente validate. Fiți prudenți și cu pastilele, vitaminele și suplimentele „pentru memorie”: promisiunile lor sunt cu mult înaintea dovezilor.",
          },
        ],
      },
      {
        id: "de-ce-sa-jucati",
        h2: "Atunci de ce să jucați?",
        blocks: [
          { t: "p", text: "Un joc scurt zilnic poate fi în sine un obicei bun. Trebuie doar ales din motivele potrivite." },
          {
            t: "ul",
            items: [
              "**Cinci minute de atenție reală.** Fără notificări, o singură sarcină.",
              "**Progres vizibil.** A deveni mai bun la ce exersați aduce satisfacție și este un progres real în acea abilitate.",
              "**Un barometru zilnic.** Rezultatele se schimbă cu lipsa somnului, stresul și ora din zi, iar asta vă spune ceva despre dumneavoastră.",
              "**Plăcere.** Un puzzle care vă place e mai bun decât un flux nesfârșit.",
            ],
          },
          {
            t: "p",
            text: "Brainura este o aplicație de antrenament și relaxare: spunem că jocurile antrenează sarcinile pe care se bazează și nu promitem că depistează, tratează sau previn ceva.",
          },
        ],
      },
    ],
    faq: [
      { q: "Ajută jocurile pentru minte la îmbunătățirea memoriei?", a: "Cresc sigur scorul în jocurile înseși și în sarcini foarte asemănătoare. Date că îmbunătățesc memoria de zi cu zi aproape că lipsesc." },
      { q: "Se poate antrena memoria?", a: "Da, mai ales felul în care învățați și scoateți informația din memorie: somnul bun, autotestarea în loc de recitit, repetarea eșalonată, mișcarea și viața socială sunt mai bine susținute decât jocurile singure." },
      { q: "Ce exerciții pentru memorie funcționează în viața de zi cu zi?", a: "Combinați câteva obiceiuri: somn regulat, scoaterea zilnică din memorie a ce învățați fără ajutoare, repetarea după câteva zile și mers pe jos sau altă mișcare aerobică. Efectul se acumulează în câteva săptămâni." },
      { q: "Ajută pastilele pentru memorie?", a: "Pentru oamenii sănătoși nu există pastile sau suplimente dovedite să îmbunătățească memoria, iar promisiunile sunt cu mult înaintea dovezilor. Dacă vă gândiți la un medicament sau supliment, discutați întâi cu medicul." },
      { q: "Cât timp pe zi pentru jocurile pentru minte?", a: "Câteva minute sunt de ajuns. Sesiunile scurte și regulate se țin mai ușor; cele lungi aduc mai multă oboseală decât folos." },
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
      { href: "/teste-cognitive/test-de-memorie", title: "Test de memorie online", body: "Capacitatea memoriei de scurtă durată și de lucru în două minute." },
      { href: "/articole/memoria-de-lucru", title: "Memoria de lucru", body: "Ce este memoria de lucru și ce o ajută cu adevărat." },
      { href: "/jocuri-pentru-minte/joc-de-memorie", title: "Joc de memorie online", body: "Un joc cu perechi de cărți, de jucat imediat." },
    ],
    published: "2026-12-02",
  },
];
