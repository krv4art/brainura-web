// Articole în română, partea a doua (02.12.2026): memoria de lucru, efectul Dunning-Kruger, tehnica Pomodoro.
// Nuclee — docs/growth/seo/pages/learn/<key>.ro.md. Fapte și surse ca în EN.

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


export const RO_ARTICLES_2: Article[] = [
  // ───────────────────────── Memoria de lucru ─────────────────────────
  {
    key: "working-memory",
    slug: "memoria-de-lucru",
    name: "Memoria de lucru",
    blurb: "Ce este memoria de lucru, cum o explică modelul lui Baddeley și câte lucruri încap în ea.",
    title: "Memoria de lucru: ce este și se poate antrena?",
    description:
      "Memoria de lucru este ciorna gândirii: câteva elemente ținute minte câteva secunde cât lucrați cu ele. Modelul Baddeley, capacitatea, memoria de scurtă durată.",
    h1: "Memoria de lucru: ce este și cum funcționează",
    cluster: "memoria de lucru · ce este memoria de lucru · memoria de scurtă durată · antrenarea memoriei de lucru",
    lead:
      "Memoria de lucru este un birou mic din minte, pe care țineți o informație câteva secunde cât faceți ceva cu ea: un calcul în gând, indicațiile GPS-ului, firul unei conversații. Pe biroul acesta nu încap multe, și totuși aproape tot ce gândiți trece pe acolo.",
    takeaways: [
      "**Acest tip de memorie** păstrează puțină informație câteva secunde și vă lasă să lucrați cu ea. Memoria de scurtă durată doar păstrează; cea de lucru păstrează și prelucrează.",
      "Cea mai cunoscută explicație este **modelul lui Baddeley și Hitch**: un „executiv central” dirijează atenția, depozite separate țin sunetele și cuvintele, imaginile și locurile, iar un tampon episodic le leagă pe toate.",
      "Capacitatea e mică: cifra clasică este **7 ± 2** elemente, cercetările mai noi ajung la **aproximativ 4** unități cu sens.",
      "Exercițiile de acest fel aduc progres la exact acele exerciții. Dovezi că ar crește inteligența sau notele la școală aproape că nu există.",
      "Vreți să o încercați pe a dumneavoastră? Modul „cifre în ordine inversă” din [testul de memorie](/teste-cognitive/test-de-memorie) este sarcina clasică pentru ea.",
    ],
    sections: [
      {
        id: "ce-este",
        h2: "Ce este memoria de lucru? Explicat simplu",
        blocks: [
          {
            t: "p",
            text: "Memoria de lucru este partea memoriei cu care gândiți. Citiți fraza aceasta până la capăt și încă vă amintiți cum a început: asta e ea la treabă. Auziți un număr de telefon și îl țineți minte până îl formați: tot ea.",
          },
          {
            t: "p",
            text: "Psihologii britanici **Alan Baddeley și Graham Hitch** au introdus termenul în sensul de azi în 1974. Ideea lor: creierul nu doar reține pe termen scurt, ci ține informația „aprinsă” ca să poată raționa, înțelege și învăța. De aceea e comparată des cu o **ciornă** sau cu un **spațiu de lucru**.",
          },
          { t: "h3", text: "Exemple din viața de zi cu zi" },
          {
            t: "ul",
            items: [
              "**Calcul mintal:** ca să înmulțiți 17 cu 4, țineți minte 40 cât adunați 28.",
              "**O rețetă:** să rețineți „două ouă, bateți-le, apoi făina” cât aveți mâinile ocupate.",
              "**Indicații de drum:** „a doua la stânga, la dreapta la farmacie”, și să nu le uitați înainte de farmacie.",
              "**O conversație:** să păstrați întrebarea celuilalt cât își termină fraza.",
              "**Lectura:** să urmăriți o frază lungă, plină de subordonate, și să legați sfârșitul de început.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Toate exemplele au ceva în comun: informația vă trebuie **câteva secunde sau minute**, apoi poate dispărea. Ce vă trebuie peste o săptămână trebuie să ajungă în memoria de lungă durată.",
          },
        ],
      },
      {
        id: "modelul-baddeley",
        h2: "Cum e alcătuită: modelul Baddeley și Hitch",
        blocks: [
          {
            t: "p",
            text: "Modelul din 1974 împarte sistemul într-o parte care conduce și două depozite. În 2000, Baddeley a adăugat o a patra componentă, tamponul episodic. Este în continuare modelul cel mai cunoscut din manualele de psihologie, și de aici vine explicația obișnuită pentru capacitatea atât de limitată.",
          },
          {
            t: "table",
            caption: "Cele patru componente ale modelului Baddeley",
            head: ["Componentă", "Ce face", "Exemplu"],
            rows: [
              ["Executivul central", "Dirijează atenția, trece de la o sarcină la alta, decide ce intră în depozite. El însuși nu stochează aproape nimic.", "Să nu mai ascultați radioul cât numărați restul"],
              ["Bucla fonologică", "Ține sunete și cuvinte câteva secunde și le împrospătează repetându-le în gând (vocea interioară).", "Să repetați în șoaptă un număr de telefon"],
              ["Agenda vizuo-spațială", "Ține imagini, forme și locuri: memoria vizuală și spațială.", "Să vă imaginați unde e parcată mașina sau să rotiți o figură în minte"],
              ["Tamponul episodic (din 2000)", "Leagă sunetul, imaginea și sensul într-un episod și face puntea cu memoria de lungă durată.", "Să vă amintiți o scenă scurtă: cine ce a spus și unde"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Schema modelului Baddeley: sus executivul central, dedesubt bucla fonologică, tamponul episodic și agenda vizuo-spațială, jos memoria de lungă durată",
            caption: "Modelul cu mai multe componente al lui Baddeley (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с румынскими подписями: «Executivul central» сверху; «Bucla fonologică», «Tamponul episodic», «Agenda vizuo-spațială» в ряд; полоса «Memoria de lungă durată» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "De ce această împărțire? Pentru că părțile se încurcă una pe alta în moduri diferite. Cine repetă cu voce tare un cuvânt reține mult mai prost o listă de cuvinte, dar un model vizual aproape la fel de bine. Să urmăriți cu privirea un punct care se mișcă încurcă, în schimb, mai mult memoria spațială decât pe cea verbală. Concluzia: materialul **verbal** și cel **vizuo-spațial** au fiecare depozitul lui, cu o conducere comună deasupra.",
          },
        ],
      },
      {
        id: "scurta-durata",
        h2: "Memoria de lucru și memoria de scurtă durată: diferența",
        blocks: [
          {
            t: "p",
            text: "Aceste tipuri de memorie sunt des confundate. Se suprapun, dar nu sunt același lucru. Memoria de scurtă durată servește la a **reține**, cea de lucru la a **reține și prelucra**, memoria de lungă durată la a **păstra**.",
          },
          {
            t: "table",
            head: ["", "De scurtă durată", "De lucru", "De lungă durată"],
            rows: [
              ["Ce face", "Reține pentru scurt timp", "Reține și prelucrează", "Păstrează pentru mai târziu"],
              ["Cât timp", "Secunde", "Secunde, cât timp țineți informația activă", "De la minute la o viață"],
              ["Cât încape", "Puține elemente", "Puține elemente (circa 4 unități)", "Nu s-a găsit o limită practică"],
              ["Sarcină tipică", "Să repetați 7 cifre cum le-ați auzit", "Să repetați 7 cifre în ordine inversă", "Să vă amintiți ce ați mâncat ieri la micul dejun"],
            ],
            note: "Mulți cercetători nu văd memoria de scurtă durată ca pe un sistem separat, ci ca pe „partea de stocare” a celei de lucru.",
          },
          {
            t: "cta",
            href: "/teste-cognitive/test-de-memorie",
            title: "Înainte sau înapoi: încercați ambele moduri",
            text: "Testul de memorie are cifre, cifre în ordine inversă (exact „ciorna”) și o grilă (spațial). Două minute, fără înregistrare.",
            button: "La testul de memorie",
          },
        ],
      },
      {
        id: "capacitate",
        h2: "Capacitatea: cât încape pe „birou”?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elemente, estimarea clasică a lui George Miller (1956)" },
              { value: "≈ 4", label: "unități, estimarea lui Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "În 1956, George Miller a observat că oamenii rețin cam **șapte** elemente, plus sau minus două: cifre, litere sau cuvinte. „Numărul magic șapte” a devenit una dintre cele mai citate idei din psihologie.",
          },
          {
            t: "p",
            text: "Mai târziu s-a dovedit că șapte era generos. Dacă nu aveți voie să repetați elementele în gând sau să le grupați în bucăți mai mari, limita e mai aproape de **trei-cinci unități**; Nelson Cowan a rezumat: în jur de patru. O unitate este orice lucru cunoscut: B-C-R-C-F-R sunt șase litere, dar doar două unități dacă le citiți ca BCR și CFR.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "De ce ajută gruparea",
            text: "Nu întâmplător numerele de telefon și de card sunt tipărite în grupuri. Să tăiați un șir lung în bucăți cunoscute este cel mai simplu mod de a încăpea mai mult pe același birou mic.",
          },
          {
            t: "p",
            text: "Cât rămâne informația acolo? Fără repetare, **câteva secunde**: imediat ce atenția se mută, conținutul se estompează sau e împins afară de ceva nou. Cât timp îl repetați, rămâne.",
          },
        ],
      },
      {
        id: "antrenare",
        h2: "Se poate antrena? Și cum?",
        blocks: [
          {
            t: "p",
            text: "Aici articolele populare și cercetarea o iau pe drumuri diferite. Cine exersează astfel de sarcini devine sigur mai bun **la exact acele sarcini**. Dacă folosul trece și asupra altor lucruri este întrebarea deschisă.",
          },
          {
            t: "compare",
            good: {
              title: "Ce confirmă datele",
              items: [
                "Antrenamentul crește scorul la sarcina exersată și la sarcini foarte asemănătoare (transfer apropiat).",
                "Tehnicile ajută imediat: grupați, repetați în gând, notați.",
                "Descărcarea ajută: cu cât mai puține sarcini se bat pe atenție, cu atât mai mult loc pentru ce contează.",
              ],
            },
            bad: {
              title: "Ce nu confirmă",
              items: [
                "Că un astfel de antrenament crește inteligența.",
                "Că îmbunătățește în mod sigur cititul, matematica sau notele (transfer îndepărtat).",
                "Că efectul durează mult după ce încetați să exersați.",
              ],
            },
          },
          {
            t: "p",
            text: "Două metaanalize ale Monicăi Melby-Lervåg și colegilor au adunat zeci de studii despre antrenament. Au găsit progrese de scurtă durată la sarcini asemănătoare, dar niciun folos convingător pentru inteligență și alte abilități de „transfer îndepărtat”. Se potrivește cu discuția mai largă despre [îmbunătățirea memoriei și jocurile pentru minte](/articole/imbunatatirea-memoriei).",
          },
          { t: "h3", text: "Cum să trăiți cu un „birou” mic" },
          {
            t: "steps",
            items: [
              { title: "Notați", text: "Listele, notițele și schițele scot informația din minte și fac loc pentru gândire." },
              { title: "Grupați", text: "Strângeți numere, pași și idei în câteva unități cu sens, nu în multe bucăți mici." },
              { title: "Un lucru pe rând", text: "La fiecare schimbare, executivul central trebuie să „reîncarce” sarcina. Ajută blocurile de lucru concentrat, ca în [tehnica Pomodoro](/articole/tehnica-pomodoro)." },
              { title: "Repetați în gând", text: "Repetarea în minte ține bucla fonologică „proaspătă” secundele de care e nevoie." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Capacitatea ei se schimbă treptat cu vârsta, iar oboseala și stresul o micșorează temporar. Dacă problemele de memorie vă încurcă viața de zi cu zi, vorbiți cu medicul de familie sau cu un specialist: jocurile și testele nu țin locul acestei discuții.",
          },
        ],
      },
      {
        id: "exercitii",
        h2: "Exerciții: simțiți limitele „biroului”",
        blocks: [
          {
            t: "p",
            text: "Exercițiile nu reconstruiesc creierul, dar vă lasă să simțiți cât de mic e biroul și antrenează concentrarea. Fiecare durează câteva minute.",
          },
          {
            t: "ul",
            items: [
              "**Cifre în ordine inversă:** priviți un șir de cifre și scrieți-l de la coadă la cap. Alegeți modul „invers” din [testul de memorie](/teste-cognitive/test-de-memorie).",
              "**Locuri într-o grilă:** să rețineți ce pătrate s-au aprins și în ce ordine. Asta face modul grilă din același test, iar jocul „Matricea memoriei” din aplicația Brainura pornește de la aceeași idee.",
              "**Obiectul invizibil:** în jocul „Musca” urmăriți mișcările în imaginație, fără să le vedeți.",
              "**Regula ținută în fața interferenței:** în [testul Stroop](/teste-cognitive/testul-stroop) trebuie să spuneți culoarea în timp ce cuvântul se împinge să fie citit.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ce este memoria de lucru, în cuvinte simple?",
        a: "O ciornă din minte: cele câteva lucruri pe care le țineți acum ca să le folosiți, ca un număr pe care îl adunați sau drumul pe care îl urmați.",
      },
      {
        q: "Memoria de lucru e același lucru cu memoria de scurtă durată?",
        a: "Nu chiar. Memoria de scurtă durată ține informația puțin timp, cea de lucru o ține și vă lasă să lucrați cu ea. Mulți cercetători o văd pe prima ca parte a celei de-a doua.",
      },
      {
        q: "Cât de mare e o memorie de lucru obișnuită?",
        a: "La majoritatea adulților încap cam patru unități cu sens, dacă nu au voie să repete în gând sau să grupeze. Vechiul „șapte plus sau minus doi” e prea mult. La cifre în ordine inversă, cei mai mulți adulți ajung la 4–6.",
      },
      {
        q: "Ce legătură are memoria de lucru cu inteligența?",
        a: "Sunt legate: oamenii cu memorie de lucru mai mare au în medie și rezultate mai bune la testele de inteligență. Dar antrenamentul pe sarcini de memorie de lucru nu crește inteligența, arată metaanalizele.",
      },
      {
        q: "Se poate îmbunătăți memoria de lucru?",
        a: "La sarcini anume, da: cu exercițiu, scorul crește. Că ar crește inteligența sau notele, metaanalizele aproape că nu găsesc. În viața de zi cu zi ajută mai mult să notați, să grupați și să faceți un lucru pe rând.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/teste-cognitive/test-de-memorie", title: "Test de memorie", body: "Cifre, cifre în ordine inversă și grilă: aflați-vă capacitatea memoriei." },
      { href: "/articole/imbunatatirea-memoriei", title: "Îmbunătățirea memoriei", body: "Ce arată de fapt cercetarea despre jocurile pentru minte." },
      { href: "/articole/tehnica-pomodoro", title: "Tehnica Pomodoro", body: "Cronometru și blocuri de lucru concentrat: mai puține schimbări de sarcină." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────── Efectul Dunning-Kruger ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "efectul-dunning-kruger",
    name: "Efectul Dunning-Kruger",
    blurb: "De ce începătorii au des prea multă încredere și de ce unii cercetători văd efectul ca pe o iluzie statistică.",
    title: "Efectul Dunning-Kruger: explicație, grafic și critici",
    description:
      "Efectul Dunning-Kruger explicat simplu: studiul din 1999, graficul real față de curba celebră, criticile și un mini-test pe care îl puteți face acum.",
    h1: "Efectul Dunning-Kruger: ce este și dacă există cu adevărat",
    cluster: "efectul Dunning-Kruger · sindromul Dunning-Kruger · diagrama Dunning-Kruger · exemple",
    lead:
      "Efectul Dunning-Kruger descrie observația că persoanele cu cele mai slabe rezultate la o sarcină le supraestimează adesea, iar cele mai bune le subestimează puțin. David Dunning și Justin Kruger l-au descris într-un studiu din 1999, iar efectul e pe cât de celebru, pe atât de contestat.",
    takeaways: [
      "Pe scurt: **cu cât știi mai puțin despre ceva, cu atât e mai greu să vezi cât de puțin știi**, pentru că judeci o performanță cu aceeași abilitate cu care o realizezi.",
      "În studiul din 1999, sfertul cel mai slab se afla în medie în jurul **percentilei 12**, dar se plasa singur în jurul **percentilei 62**.",
      "Celebra curbă cu „vârful prostiei” și „valea disperării” **nu vine din cercetare**. Graficul real e mai simplu.",
      "Unii cercetători văd efectul ca pe **un artefact statistic, în mare parte**, alții găsesc un efect real, dar mai mic. Într-un punct sunt de acord: de obicei e exagerat.",
      "Faceți [mini-testul de mai jos](#autotest): ghiciți întâi rezultatul, apoi comparați.",
    ],
    sections: [
      {
        id: "ce-este",
        h2: "Ce este efectul Dunning-Kruger? Explicat simplu",
        blocks: [
          {
            t: "p",
            text: "Pe scurt, efectul Dunning-Kruger este o **eroare de gândire în autoevaluare**, o formă anume de supraestimare de sine. Cine nu stăpânește o abilitate își judecă adesea rezultatul ca peste medie. Autorii au explicat-o printr-o „povară dublă”: cunoștințele de care ai nevoie ca să faci bine o sarcină sunt aceleași de care ai nevoie ca să observi că o faci prost.",
          },
          {
            t: "p",
            text: "Nu e vorba de inteligență în general și nici de „oameni proști care se cred deștepți”. Fiecare dintre noi e începător în majoritatea domeniilor. Efectul descrie cum oricine se poate înșela asupra propriei persoane acolo unde experiența e mică. Mai jos găsiți și ce se poate face în privința lui.",
          },
          {
            t: "quote",
            text: "Ignoranța naște mai des încredere decât o face cunoașterea.",
            cite: "Charles Darwin, „Descendența omului” (1871): cu această frază începe articolul lui Kruger și Dunning",
          },
          { t: "h3", text: "Exemple de efect Dunning-Kruger" },
          {
            t: "ul",
            items: [
              "**Șoferii abia ieșiți de la școala de șoferi** se simt după câteva săptămâni destul de stăpâni pe volan: nu au întâlnit încă situațiile care le-ar arăta contrariul.",
              "**Cine tocmai a învățat șah** își bate prietenii și se așteaptă să câștige și la club, unde iese la iveală cât nu vedea.",
              "**În prima lună la un loc de muncă nou**, propriul raport arată excelent; colegul cu experiență vede goluri pe care un nou-venit nu le poate vedea încă.",
              "**Cealaltă parte:** pentru un expert, o sarcină pare ușoară pentru toată lumea, așa că se plasează doar puțin peste medie.",
            ],
          },
        ],
      },
      {
        id: "studiul",
        h2: "De unde vine: studiul din 1999",
        blocks: [
          {
            t: "p",
            text: "În 1999, Justin Kruger și David Dunning de la Universitatea Cornell au publicat articolul „Unskilled and Unaware of It” („Nepricepuți și fără să știe asta”). În patru studii, studenți au dat teste de **umor, logică și gramatică engleză**, apoi au apreciat cât de bine s-au descurcat față de ceilalți.",
          },
          {
            t: "p",
            text: "După spusele lui Dunning, ideea a pornit de la o știre din 1995: un jefuitor de bănci își unsese fața cu suc de lămâie, convins că așa devine invizibil pentru camere. Povestea impresionează, dar cercetarea e despre studenți obișnuiți și teste obișnuite.",
          },
          {
            t: "bars",
            title: "Sfertul cel mai slab la Kruger și Dunning (1999)",
            unit: "percentilă",
            items: [
              { label: "Rezultatul lor real", value: 12 },
              { label: "Unde s-au plasat singuri", value: 62, highlight: true },
            ],
            note: "Media studiilor, ca în rezumatul articolului. Cei mai buni și-au subestimat, din contră, puțin poziția.",
          },
          {
            t: "p",
            text: "Într-unul dintre experimente, un antrenament scurt de logică a îmbunătățit atât rezultatul, cât și precizia autoevaluării la participanții cei mai slabi. E argumentul principal al autorilor că supraestimarea venea din lipsa abilității, nu din dorința de a părea bun.",
          },
        ],
      },
      {
        id: "diagrama",
        h2: "Diagrama Dunning-Kruger: cea reală și cea celebră",
        blocks: [
          {
            t: "p",
            text: "Dacă vă uitați după graficul efectului Dunning-Kruger, găsiți o curbă spectaculoasă: încrederea urcă până la „vârful prostiei”, se prăbușește în „valea disperării” și urcă încet spre expertiză. O imagine frumoasă a învățării, dar **cercetarea a găsit altceva**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Cercetarea a arătat că încrederea întâi crește abrupt, apoi se prăbușește.",
                fact: "Toți au fost măsurați o singură dată. Graficul arată două linii peste patru grupe de abilitate: rezultatul real urcă abrupt, autoevaluarea urcă lin. Liniile se intersectează; nu există nici vârf, nici vale.",
              },
              {
                myth: "Începătorii se cred mai buni decât experții.",
                fact: "Cei mai slabi s-au plasat peste medie, dar tot mai jos decât s-au plasat cei mai buni.",
              },
              {
                myth: "Efectul dovedește că oamenii plini de încredere sunt incompetenți.",
                fact: "Descrie o tendință în grupuri, nu o regulă pentru indivizi. Mulți oameni încrezători sunt competenți, mulți începători sunt modești.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Două linii peste patru sferturi: percentila reală urcă abrupt de la circa 12 la 86, autoevaluarea urcă lin de la circa 60 la 75",
            caption: "Forma graficului original: rezultatul real și autoevaluarea pe sferturi de abilitate.",
            brief: "Тот же график, что в EN, с румынскими подписями: ось X — «Sfertul cel mai slab», «Al 2-lea», «Al 3-lea», «Sfertul cel mai bun»; линии «Rezultat real» и «Autoevaluare». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "exista",
        h2: "Există cu adevărat efectul Dunning-Kruger?",
        blocks: [
          {
            t: "p",
            text: "Este întrebarea cea mai importantă, iar răspunsul cinstit e: **în parte, și e mai mic decât se spune de obicei**.",
          },
          { t: "h3", text: "Argumentul „mai ales statistică”" },
          {
            t: "p",
            text: "În 2016 și 2017, Edward Nuhfer și colegii au folosit **numere aleatoare** în locul autoevaluărilor reale. Desenat ca în 1999, zgomotul pur a dat o imagine foarte asemănătoare: grupa slabă „supraestimează”, cea puternică „subestimează”. Sunt de ajuns două fenomene obișnuite: regresia spre medie (rezultatele extreme țin parțial de noroc) și obiceiul aproape tuturor de a se plasa puțin peste medie.",
          },
          {
            t: "p",
            text: "În 2020, Gilles Gignac și Marcin Zajenkowski au testat ipoteza cu metode care ocolesc această capcană, pe date din teste de inteligență. Concluzia lor: efectul e **în mare parte** un artefact, iar partea reală e cel mult mică.",
          },
          { t: "h3", text: "Argumentul „rămâne ceva real”" },
          {
            t: "p",
            text: "În 2021, Rachel Jansen, Anna Rafferty și Tom Griffiths au strâns date noi din teste de gramatică și logică și au construit un model care ține cont de zgomot și de obiceiul „sunt peste medie”. Cele două explicații nu au fost suficiente: cei mai slabi erau, în plus, **mai puțin influențați de semnalele** despre cum le-a mers.",
          },
          {
            t: "compare",
            good: {
              title: "Ce se confirmă",
              items: [
                "Oamenii își judecă în general imprecis propriile rezultate.",
                "La cei mai slabi, autoevaluarea e în medie prea mare.",
                "Feedbackul și învățarea fac autoevaluarea mai precisă.",
              ],
            },
            bad: {
              title: "Ce nu se confirmă",
              items: [
                "Curba spectaculoasă cu „vârful prostiei”.",
                "Că cei mai puțin competenți sunt cei mai încrezători.",
                "Etichetele puse unor oameni anume.",
              ],
            },
          },
          { t: "h3", text: "„Sindromul Dunning-Kruger”: e o boală?" },
          {
            t: "p",
            text: "Nu. Expresia „sindromul Dunning-Kruger” e folosită des, dar nu este un diagnostic și nu apare în nicio clasificare medicală. Este un efect observat în date de grup, despre cât de precis ne judecăm abilitățile, nu o tulburare a cuiva.",
          },
        ],
      },
      {
        id: "autotest",
        h2: "Evaluați-vă propria abilitate: un mini-test",
        blocks: [
          {
            t: "p",
            text: "Un efect de grup nu se poate reproduce la o singură persoană, dar ideea se poate simți: impresia „mi-a mers bine” nu coincide mereu cu rezultatul. Faceți-vă estimarea înainte să vedeți prima întrebare.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "la-munca",
        h2: "Autoevaluarea la muncă: cum să nu cădeți în capcană",
        blocks: [
          {
            t: "p",
            text: "Cum să nu confundați încrederea cu competența? La interviuri și la muncă, efectul e căutat de obicei la alții, dar e mai util să-l căutați la dumneavoastră. Autoevaluarea candidaților sau a colegilor se compară mai bine cu o sarcină practică decât cu siguranța pe care o afișează: siguranța și competența sunt mai slab legate decât s-ar crede.",
          },
          {
            t: "steps",
            items: [
              { title: "Comparați cu ceva din afară", text: "Cifre, termene, o a doua opinie. Senzația de siguranță e o informație, nu o dovadă." },
              { title: "Cereți feedback concret", text: "„Ce ați schimba?” aduce mai mult decât „A fost bine?”." },
              { title: "Întâi bazele, apoi judecata", text: "Deja un antrenament scurt de logică a făcut autoevaluarea participanților din 1999 mai precisă." },
              { title: "Gândiți-vă și la capcana inversă", text: "Oamenii competenți se subestimează des. Senzația de impostură în ciuda rezultatelor bune este sindromul impostorului: un alt fenomen." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Este doar una dintre petele oarbe ale gândirii. Pe alta o simțiți în [testul Stroop](/teste-cognitive/testul-stroop): să cunoașteți trucul nu împiedică cuvântul să vă încetinească.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ce înseamnă efectul Dunning-Kruger, în cuvinte simple?",
        a: "Cine știe încă puțin despre ceva se supraestimează des, între altele pentru că greșelile le observi doar cu aceeași abilitate cu care le eviți.",
      },
      {
        q: "Care e un exemplu de efect Dunning-Kruger?",
        a: "Un șofer abia ieșit de la școala de șoferi care după câteva săptămâni se simte maestru la volan; un începător la șah convins că va câștiga la club; un coleg nou mândru de un raport plin de goluri pe care încă nu le vede. E o tendință în grupuri, nu un diagnostic și nici un motiv pentru etichete.",
      },
      {
        q: "Există cu adevărat efectul Dunning-Kruger?",
        a: "În parte. Simulările arată că imaginea clasică vine în mare parte din zgomotul statistic și din obiceiul de a te plasa peste medie. Unele studii găsesc totuși un efect real, mai mic, la cei mai slabi.",
      },
      {
        q: "Sindromul Dunning-Kruger este o boală?",
        a: "Nu. „Sindromul” e doar un nume popular pentru efect; nu e un diagnostic și nu apare în clasificările medicale.",
      },
      {
        q: "Există diagrama Dunning-Kruger cu „vârful prostiei”?",
        a: "Nu. Este o ilustrație populară, nu un rezultat al studiului din 1999: toți au fost măsurați o dată, iar graficul nu are nici vârf, nici vale.",
      },
      {
        q: "Ce se poate face împotriva efectului?",
        a: "Să comparați senzația „mi-a mers bine” cu un rezultat obiectiv, să cereți feedback concret și să învățați bazele înainte să vă judecați propria muncă.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/teste-cognitive/testul-stroop", title: "Testul Stroop", body: "Cum cititul automat câștigă în fața intenției." },
      { href: "/articole/imbunatatirea-memoriei", title: "Îmbunătățirea memoriei", body: "Încă o afirmație populară pusă față în față cu datele." },
      { href: "/articole/memoria-de-lucru", title: "Memoria de lucru", body: "Mica ciornă prin care trece orice gând." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────── Tehnica Pomodoro ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "tehnica-pomodoro",
    name: "Tehnica Pomodoro",
    blurb: "Un pomodoro timer online gratuit și cum funcționează metoda: pași, învățat, cercetări despre pauze.",
    title: "Tehnica Pomodoro: pomodoro timer online și ghid",
    description:
      "Pomodoro timer gratuit, fără înregistrare: 25 de minute de lucru, 5 minute pauză, pauză lungă după 4 runde. Cum funcționează tehnica Pomodoro.",
    h1: "Tehnica Pomodoro și pomodoro timer",
    cluster: "tehnica Pomodoro · pomodoro timer · metoda Pomodoro · învățat",
    lead:
      "Apăsați „Start” și lucrați 25 de minute la un singur lucru. Când sună cronometrul: 5 minute pauză. După patru runde, pauza e mai lungă. Asta e toată tehnica Pomodoro; cronometrul de mai jos numără pentru dumneavoastră, gratuit și fără înregistrare.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Metoda Pomodoro** împarte munca în **blocuri de 25 de minute** („pomodori”) cu **pauze de 5 minute**, iar la fiecare al patrulea bloc o **pauză de 15–30 de minute**.",
      "A inventat-o **Francesco Cirillo** la sfârșitul anilor 1980: ca student, își cronometra învățatul cu un ceas de bucătărie în formă de roșie.",
      "Funcționează mai ales așa: e mai ușor să începeți, atenția e mai bine apărată de distrageri, iar pauzele vin înainte de epuizare.",
      "Cercetări directe despre metodă sunt puține, dar cele despre pauze susțin ideea: pauzele scurte și planificate ajută la menținerea atenției și reduc oboseala.",
      "25 de minute e un punct de plecare, nu o regulă. Duratele le schimbați din setările cronometrului.",
    ],
    sections: [
      {
        id: "ce-este",
        h2: "Ce este tehnica Pomodoro?",
        blocks: [
          {
            t: "p",
            text: "Tehnica Pomodoro este o **metodă de gestionare a timpului** bazată pe blocuri scurte de lucru concentrat, cu cronometru. În locul unui vag „toată ziua pentru raport”, vă faceți o singură promisiune: 25 de minute, și doar sarcina aceasta.",
          },
          {
            t: "steps",
            items: [
              { title: "Alegeți o sarcină", text: "Hotărâți pentru ce e acest pomodoro. Un singur lucru, destul de mic ca să-l puteți începe imediat." },
              { title: "Lucrați 25 de minute", text: "Porniți cronometrul și nu lăsați nimic să vă distragă până sună. Dacă vă vine în minte altceva, notați și reveniți la sarcină." },
              { title: "5 minute pauză", text: "Ridicați-vă, întindeți-vă, priviți pe fereastră, beți un pahar cu apă. Ideal, departe de ecran." },
              { title: "La fiecare al patrulea pomodoro, o pauză lungă", text: "15–30 de minute. Apoi o rundă nouă." },
            ],
          },
          { t: "h3", text: "De ce se numește tehnica Pomodoro?" },
          {
            t: "p",
            text: "Pomodoro înseamnă **roșie** în italiană. Francesco Cirillo a inventat metoda la sfârșitul anilor 1980, ca student în Italia. Ca să se pună pe învățat, a întors un ceas de bucătărie în formă de roșie și și-a promis să nu se lase distras până nu sună. Numele a rămas metodei și fiecărui bloc de 25 de minute, de aceea toată lumea spune „pomodoro” în italiană.",
          },
        ],
      },
      {
        id: "timer",
        h2: "Cum folosiți pomodoro timer-ul",
        blocks: [
          {
            t: "ul",
            items: [
              "**Start / Pauză** pornește blocul curent. Timpul apare și în fila browserului, așa că puteți trece la fereastra de lucru.",
              "**Sari peste** trece la blocul următor, **Resetează** reia blocul curent de la început.",
              "Din **setări** schimbați durata lucrului, a pauzei scurte și lungi și numărul de pomodori înainte de pauza lungă (de exemplu 50/10).",
              "La finalul unui bloc se aude un semnal discret. Punctele de sub ceas arată unde sunteți în rundă, contorul — pomodorii de azi.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Fila poate sta în fundal: cronometrul calculează de la ora de final, nu pas cu pas, așa că nu rămâne în urmă nici când fila e ascunsă.",
          },
        ],
      },
      {
        id: "de-ce-functioneaza",
        h2: "Este bună metoda Pomodoro? De ce funcționează",
        blocks: [
          {
            t: "p",
            text: "Cercetările despre metoda în sine sunt surprinzător de puține. Dar fiecare parte a ei abordează o problemă cunoscută a atenției: de aceea e văzută des ca un remediu simplu împotriva amânării.",
          },
          {
            t: "table",
            head: ["Problema", "Ce face metoda"],
            rows: [
              ["E greu să vă apucați de o sarcină mare", "25 de minute sunt o promisiune mică și concretă; e mai ușor de început decât „să termin raportul”."],
              ["Distrageri continue", "Ce vă distrage notați pentru mai târziu, în loc să faceți pe loc: atenția rămâne la o singură sarcină."],
              ["Atenția scade în timp", "Pauzele vin după plan, înainte de epuizare, nu după."],
              ["Treceri de la o sarcină la alta", "O sarcină pe pomodoro: mai puține treceri costisitoare. Fiecare trecere obligă [memoria de lucru](/articole/memoria-de-lucru) să reîncarce sarcina."],
              ["Timpul zboară fără să observați", "Numărul de pomodori arată cât durează lucrurile de fapt, iar planificarea devine mai ușoară."],
            ],
          },
          { t: "h3", text: "Ce spun cercetările despre pauze" },
          {
            t: "p",
            text: "Într-un studiu din 2011, Atsunori Ariga și Alejandro Lleras au dat unui grup de oameni o sarcină monotonă de 50 de minute, care cerea atenție constantă. De obicei, performanța scade într-un astfel de interval. La cei care de două ori pe parcurs au trecut scurt la altă sarcină, ea **nu a scăzut**. Explicația autorilor: o pauză scurtă lasă creierul să „repornească” scopul, iar atenția nu se tocește.",
          },
          {
            t: "p",
            text: "Într-un studiu din 2023, Felicitas Biwer și colegii au comparat **pauzele fixe**, ca în metoda Pomodoro, cu pauzele pe care studenții le luau când voiau. Cu pauze fixe, studenții au raportat **mai puțină oboseală, mai multă concentrare și mai multă motivație**, și au lucrat cam la fel de mult.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Datele susțin deci ideea generală, pauze scurte și regulate, nu cifrele exacte. La minutul 25 nu se întâmplă nimic magic.",
          },
        ],
      },
      {
        id: "invatat",
        h2: "Tehnica Pomodoro pentru învățat",
        blocks: [
          {
            t: "p",
            text: "Cum se învață cu tehnica Pomodoro? Primii care au încercat-o au fost studenții, și se potrivește bine studiului: stați mult pe scaun, totul vă distrage, iar cel mai greu e să începeți. Nu promitem că „învățați de două ori mai repede”: metoda nu grăbește înțelegerea, dar vă ajută să vă apucați mai des de treabă și să rătăciți mai puțin.",
          },
          {
            t: "ul",
            items: [
              "**Planificați în pomodori:** „doi pomodori pentru capitolul trei, unul pentru exerciții” e mai ușor de respectat decât „recapitulez biologia”.",
              "**Măcar un pomodoro pentru a vă verifica cunoștințele.** Să răspundeți la întrebări din memorie ajută memoria mai mult decât recititul.",
              "**Odihniți-vă cu adevărat în pauză.** Un feed pe telefon tot muncă e pentru creier; o plimbare scurtă sau un pahar cu apă „repornesc” mai bine.",
              "**Împărțiți pomodorii unei materii pe câteva zile**, în loc să-i înghesuiți într-o seară.",
              "**Telefonul în altă cameră** în cele 25 de minute. Cea mai simplă regulă împotriva distragerilor care chiar funcționează.",
            ],
          },
          {
            t: "p",
            text: "Câți pomodori pe zi? Nu există un număr fix: mulți fac 6–10 pe zi la munca intelectuală, dar începeți cu câțiva și vedeți câți puteți face fără să scadă calitatea.",
          },
        ],
      },
      {
        id: "la-munca",
        h2: "Metoda Pomodoro la muncă",
        blocks: [
          {
            t: "p",
            text: "La muncă, cel mai mare dușman sunt întreruperile: mesaje, apeluri, „doar o întrebare rapidă”. Un pomodoro în desfășurare e un motiv legitim să răspundeți puțin mai târziu.",
          },
          {
            t: "compare",
            good: {
              title: "Se potrivește pentru",
              items: [
                "Texte, cod, analize, design: muncă profundă la o singură sarcină.",
                "Lucruri pe care le tot amânați.",
                "Mărunțișuri adunate la un loc: un pomodoro pentru toate e-mailurile.",
              ],
            },
            bad: {
              title: "Nu se potrivește pentru",
              items: [
                "Munca făcută din întreruperi (suport clienți, gărzi).",
                "Munca profundă care ține o oră sau mai mult: un bloc mai lung poate fi mai potrivit.",
                "Ședințe și lucru în echipă.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro sau blocuri de timp în calendar? Una nu o exclude pe cealaltă. Blocurile stabilesc **ce** faceți în ce parte a zilei, pomodorii — **cum** lucrați în interiorul unui bloc.",
          },
        ],
      },
      {
        id: "greseli",
        h2: "Greșeli frecvente și cum adaptați metoda",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Trebuie să fie exact 25 de minute.", fact: "25/5 este standardul lui Cirillo. Multora le merge mai bine 50/10 sau 15/3. Contează un bloc fix și o pauză adevărată." },
              { myth: "Dacă săriți peste pauză, câștigați timp.", fact: "Pauzele fac parte din metodă. Fără ele, atenția se încețoșează deja din a doua oră." },
              { myth: "Un pomodoro întrerupt se numără și el.", fact: "În metoda originală, un pomodoro întrerupt nu se numără: o luați de la capăt. Contorul arată timpul real de concentrare." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Uneori se întreabă dacă metoda ajută la ADHD. Multor oameni blocurile cu cronometru le prind bine, dar întrebările despre ADHD e mai bine să le discutați cu un specialist.",
          },
          {
            t: "cta",
            href: "/teste-cognitive/tabelul-schulte",
            title: "Încălziți atenția",
            text: "Un minut cu tabelul Schulte este un mod bun de a intra în ritmul de lucru înainte de primul pomodoro.",
            button: "La tabelul Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "De ce tocmai 25 de minute?",
        a: "Așa a hotărât Francesco Cirillo: destul de mult ca să avansați, destul de puțin ca să fie ușor de început. Nu există cercetări care să arate că 25 de minute e ideal: adaptați durata după cum vă convine.",
      },
      {
        q: "Câți pomodori pe zi?",
        a: "Nu există un număr fix. Mulți ajung la 6–10 pomodori pe zi la munca intelectuală; începeți cu câțiva și vedeți câți puteți face fără să scadă calitatea.",
      },
      {
        q: "Ce faceți în pauza de 5 minute?",
        a: "Ce vă reface atenția: să vă ridicați, să vă întindeți, să mergeți puțin, să beți apă, să priviți în depărtare. Să începeți o sarcină nouă sau să vă cufundați în mesaje nu e o idee bună.",
      },
      {
        q: "Ce faceți dacă vă întrerupe cineva în mijlocul unui pomodoro?",
        a: "Dacă poate aștepta, notați și reveniți la sarcină. Altfel, opriți pomodoro-ul, rezolvați problema și porniți unul nou.",
      },
      {
        q: "Care pomodoro timer e cel mai bun?",
        a: "Unul care nu distrage: un clic ca să porniți, un semnal discret și durate reglabile. Cronometrul de pe această pagină face exact asta, gratuit și fără cont.",
      },
      {
        q: "Funcționează acest pomodoro timer fără internet?",
        a: "Da. Odată ce pagina e deschisă, funcționează în fila browserului, fără cont. Setările și contorul de azi rămân în browserul dumneavoastră.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/teste-cognitive/tabelul-schulte", title: "Tabelul Schulte", body: "Găsiți numerele în ordine fără să mutați privirea de la centru." },
      { href: "/jocuri-pentru-minte/testul-bourdon", title: "Testul Bourdon", body: "Găsiți și numărați semnele-țintă: clasicul atenției susținute." },
      { href: "/articole/memoria-de-lucru", title: "Memoria de lucru", body: "De ce trecerile de la o sarcină la alta mănâncă atenția." },
    ],
    published: "2026-12-02",
  },
];
