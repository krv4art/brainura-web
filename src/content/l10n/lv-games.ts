// Latviešu spēļu lapas (04.12.2026, tas pats komplekts kā EN). Kodoli — docs/growth/seo/pages/games/<key>.lv.md.
// Mehānika kā angļu lapās (pārbaudīta lietotnes kodā). Spēļu nosaukumi kā lietotnē
// (lib/models/brain_training/exercise_names/lv.dart). Uzruna «jūs», bez divdabjiem un īpašības vārdiem par lietotāju.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-04";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Spēles nosaukums bieži ir galvenais atslēgvārds: alt/parakstā to neatkārtojam, īsās lapās tas būtu surogāts.
  alt: "Spēles ekrānuzņēmums lietotnē Brainura",
  caption: "Tā spēle izskatās lietotnē Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять латышский интерфейс (capture_web.py --lang lv).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium spēle",
  text: "Premium spēles ietilpst Premium abonementā.",
};

/** Latviešu testu adreses. */
export const T = {
  memory: "/kognitivie-testi/atminas-tests",
  reaction: "/kognitivie-testi/reakcijas-tests",
  schulte: "/kognitivie-testi/sultes-tabula",
  stroop: "/kognitivie-testi/stroop-tests",
};

export const LV_GAMES: LocalizedGame[] = [
  // ───────────────────────── Atmiņas spēle (Kāršu pāri) ─────────────────────────
  {
    key: "card-match",
    slug: "atminas-spele",
    name: "Kāršu pāri",
    blurb: "Apgrieziet kārtis un atrodiet visus vienādos pārus.",
    page: {
      title: "Atmiņas spēle tiešsaistē: kāršu pāri pieaugušajiem",
      description:
        "Atmiņas spēle pieaugušajiem: iegaumējiet kārtis, apgrieziet pa divām un atrodiet visus pārus. Laukumi no 4×4 līdz 8×8 un padomi, kā iegaumēt vairāk.",
      h1: "Atmiņas spēle tiešsaistē: pāru meklēšana pieaugušajiem",
      cluster: "atmiņas spēle · atmiņas spēles · kāršu pāri",
      lead:
        "Labi zināmā pāru spēle, tikai pieaugušajiem: dažas sekundes redzat atklātas kārtis, tad apgriežat pa divām un meklējat visus pārus ar pēc iespējas mazāk kļūdām. Šajā lapā atmiņas spēle sākas uzreiz.",
      howToPlay: [
        { title: "Iegaumējiet", text: "Raunda sākumā visas kārtis uz īsu brīdi ir atklātas. Iegaumējiet pēc iespējas vairāk." },
        { title: "Apgrieziet divas", text: "Kārtis apgriežas otrādi. Ar pieskārienu apgriežat divas." },
        { title: "Pāris vai mājiens", text: "Ja tās ir vienādas, paliek atklātas. Ja nē, apgriežas atpakaļ, bet jūs zināt divas vietas vairāk." },
        { title: "Notīriet galdu", text: "Atrodiet visus pārus ar pēc iespējas mazāk kļūdām: mazāk garām gājienu – labāks rezultāts." },
      ],
      sections: [
        {
          id: "limeni",
          h2: "Atmiņas spēle: kā aug līmeņi",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "pāri: no 4×4 līdz 8×8 laukumam" },
                { value: "3 s → 1 s", label: "iegaumēšanai, pirms kārtis apgriežas" },
                { value: "Bez maksas", label: "lietotnē, bez reklāmām" },
              ],
            },
            {
              t: "table",
              head: ["Laukums", "Pāri", "Ko vajag"],
              rows: [
                ["**4×4**, 1. līmenis", "8", "Kārtis iegaumēt ir viegli."],
                ["Vidējie laukumi", "pakāpeniski vairāk", "Dažas kārtis iegaumēt stingri, nevis visas miglaini."],
                ["**8×8**, augstie līmeņi", "32", "Metode: skatīties rindu pēc rindas un noturēt katru redzēto kārti."],
              ],
            },
            {
              t: "p",
              text: "Līmenis seko jūsu rezultātam: kad veicas, kāpj; sliktākā dienā nedaudz nolaižas. Lielos laukumos neapgrieziet nejaušu kārti, ja jau zināt drošu pāri.",
            },
            shot("Kāršu pāri", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "padomi",
          h2: "Atmiņas spēles pieaugušajiem: kā iegaumēt vairāk kāršu",
          blocks: [
            {
              t: "ul",
              items: [
                "**Mazāk, bet stingri.** Apskates laikā iegaumējiet vienu rindu vai vienu stūri. Kas grib aptvert visu laukumu, parasti neko stingri neiegaumē.",
                "**Nosauciet redzēto.** «Kaķis, augšā pa kreisi», pateikts domās, paliek atmiņā labāk nekā tikai attēls.",
                "**Vispirms malas.** Stūrus un malas iegaumēt ir vieglāk nekā rūtiņas liela laukuma vidū.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Triks «bezmaksas pāris»",
              text: "Nezināt nevienu pāri? Vispirms apgrieziet **jaunu kārti**, kas vēl nav bijusi atklāta. Ja tā sakrīt ar iegaumētu kārti, pāris ir jūsu.",
            },
          ],
        },
        {
          id: "ko-attista",
          h2: "Kāršu pāri: ko tas attīsta",
          blocks: [
            {
              t: "p",
              text: "Šī spēle balstās uz **vizuālo darba atmiņu** – īslaicīgu glabāšanu, kā kas izskatījās un kur atradās. Katrs gājiens garām pievieno kārti un vietu, kas jānotur, līdz atrodat pāri.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Šī spēle uzlabo atmiņu ikdienas dzīvē.",
                  fact: "Treniņš droši uzlabo rezultātu spēlē; pierādījumu, ka tas pāriet uz ikdienas atmiņu, gandrīz nav.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Cik liels ir jūsu atmiņas apjoms?",
              text: "Izmēģiniet bezmaksas atmiņas testu tiešsaistē: cipari pēc kārtas un atpakaļgaitā vai secība tabulā.",
              button: "Uz testu",
            },
          ],
        },
      ],
      faq: [
        { q: "Kā spēlē pāru spēli ar kārtīm?", a: "Visas kārtis guļ ar attēlu uz leju. Katrā gājienā apgriežat divas: ja tās ir vienādas, pāri paturat; ja nē, apgriežat atpakaļ un iegaumējat, kur tās guļ. Spēle beidzas, kad atrasti visi pāri." },
        { q: "Vai ir atmiņas spēles pieaugušajiem un senioriem?", a: "Jā: tas ir vienkāršs un jautrs veids, kā izmēģināt vizuālo īstermiņa atmiņu, bet lielie laukumi pārbauda arī pieredzējušus spēlētājus. Gaidiet progresu spēlē; solījumus par labāku ikdienas atmiņu pētījumi neapstiprina." },
        { q: "Cik kāršu ir spēlē?", a: "Lietotnē Brainura spēle sākas ar 16 kārtīm (8 pāriem), augstākajos līmeņos to ir 64 (32 pāri)." },
        { q: "Vai spēle ir bezmaksas?", a: "Jā. «Kāršu pāri» ir viena no 13 bezmaksas spēlēm lietotnē Brainura, bez reklāmām. Šajā lapā to var uzreiz spēlēt arī tiešsaistē." },
        { q: "Kāda stratēģija ir labākā?", a: "Apskates laikā labi iegaumējiet dažas vietas, pirms minēšanas apgrieziet jaunas kārtis, bet zināmu pāri ņemiet uzreiz. Lielos laukumos metode uzvar nejaušību." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 spēle (Skaitļu saplūšana) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "spele-2048",
    name: "Skaitļu saplūšana",
    blurb: "Bīdiet plāksnītes, apvienojiet vienādus skaitļus un tieciet pēc iespējas tālāk.",
    page: {
      title: "2048 spēle tiešsaistē: noteikumi, stratēģija un padomi",
      description:
        "2048 spēle tiešsaistē: kā tā darbojas, kā saplūst plāksnītes un stūra stratēģija, ar kuru uzvar. «Skaitļu saplūšana» bez taimera un bez reklāmām.",
      h1: "2048 spēle: noteikumi, stratēģija, rekords",
      cluster: "2048 spēle · 2048 online · 2048 stratēģija",
      lead:
        "Bīdāt visas plāksnītes vienlaikus, vienādi skaitļi saplūst savā summā, un mērķis ir pēc iespējas lielāka plāksnīte, pirms laukums piepildās. Galvenā stratēģija ir vienkārša: lielāko plāksnīti turiet stūrī.",
      howToPlay: [
        { title: "Bīdiet", text: "Ar bultiņām pārbīdāt visas plāksnītes vienlaikus uz vienu pusi." },
        { title: "Apvienojiet", text: "Divas vienādas plāksnītes, saskaroties, kļūst par vienu ar dubultu vērtību: 2 + 2 = 4, 4 + 4 = 8 utt." },
        { title: "Jauna plāksnīte", text: "Pēc katra gājiena brīvā rūtiņā parādās jauna maza plāksnīte." },
        { title: "Arvien augstāk", text: "Spēle beidzas, kad neviens gājiens vairs nemaina laukumu. Rezultāts ir jūsu lielākā plāksnīte." },
      ],
      sections: [
        {
          id: "punkti",
          h2: "2048 spēle lietotnē Brainura: punkti un zvaigznes",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "plāksnīte par ★" },
                { value: "512", label: "plāksnīte par ★★" },
                { value: "1024", label: "plāksnīte par ★★★" },
              ],
            },
            {
              t: "p",
              text: "Lietotnē Brainura šai spēlei nav līmeņu: katra partija ir tā pati mīkla, un grūtība slēpjas pašā laukumā. **Nav ne taimera, ne gājienu ierobežojuma**, tāpēc «Skaitļu saplūšana» ir mierīga Brainura spēle. Tā atalgo tos, kas domā dažus gājienus uz priekšu, nevis ātrus refleksus.",
            },
            shot("Skaitļu saplūšana", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategija",
          h2: "2048 stratēģija: kā uzvarēt",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Izvēlieties stūri", text: "Tajā turiet lielāko plāksnīti. Gandrīz katra laba partija tiek būvēta ap stūri, ar lieliem skaitļiem pie vienas malas." },
                { title: "Spēlējiet divos vai trīs virzienos", text: "Dažreiz nākas iziet no stūra: tad lielās plāksnītes vietu var ieņemt maza." },
                { title: "Lai mala ir pilna", text: "Kad lielo plāksnīšu rinda vienmēr ir pilna, sānu gājieni nesabojā kārtību." },
                { title: "Mazās plāksnītes apvienojiet agri", text: "Izkaisīti divnieki un četrinieki ātri piepilda laukumu un beidz spēli." },
              ],
            },
            {
              t: "compare",
              good: { title: "Dariet", items: ["Veidot dilstošu virkni pie malas", "Pirms katra gājiena domāt soli uz priekšu", "Mazās plāksnītes sakārtot agri"] },
              bad: { title: "Izvairieties", items: ["Bīdīt uz visām četrām pusēm", "Vilkt lielo plāksnīti no stūra", "Krāt mazās plāksnītes"] },
            },
          ],
        },
        {
          id: "piemers",
          h2: "Kā saplūst plāksnītes: gājienu piemērs",
          blocks: [
            {
              t: "table",
              head: ["Gājiens", "Rinda laukumā", "Kas notiek"],
              rows: [
                ["Sākums", "2 · 2 · 4 · 8", "Četras plāksnītes rindā"],
                ["Pa kreisi", "4 · 4 · 8 · —", "Divi divnieki kļūst par četrinieku, pārējās pabīdās"],
                ["Atkal pa kreisi", "8 · 8 · — · —", "Divi četrinieki kļūst par astoņnieku"],
                ["Atkal pa kreisi", "16 · — · — · —", "Divi astoņnieki kļūst par sešpadsmit"],
              ],
              note: "Vienā gājienā plāksnīte saplūst ne vairāk kā vienu reizi, tāpēc šī ķēde ilgst trīs gājienus.",
            },
          ],
        },
        {
          id: "vesture",
          h2: "No kurienes cēlusies 2048",
          blocks: [
            {
              t: "p",
              text: "Plāksnīšu apvienošanas spēles 2014. gadā kļuva ārkārtīgi populāras pēc atvērtā koda tiešsaistes spēles ar 2048 plāksnīti kā mērķi, ko iedvesmoja senākas mobilās spēles. Noteikumus apgūsiet dažās sekundēs, bet plānošana ir pārsteidzoši dziļa.",
            },
          ],
        },
      ],
      faq: [
        { q: "Vai «Skaitļu saplūšana» ir tas pats, kas 2048?", a: "Noteikumi ir tie paši: bīdīt, apvienot vienādus skaitļus un neļaut laukumam piepildīties. Lietotnē Brainura zvaigznes saņemat arī par 256, 512 un 1024 plāksnītēm, ne tikai par 2048." },
        { q: "Vai ir taimeris?", a: "Nē. Nav ne taimera, ne gājienu ierobežojuma: katru gājienu varat mierīgi apdomāt." },
        { q: "Kā uzvarēt 2048 un kāda stratēģija ir labākā?", a: "Lielāko plāksnīti turiet stūrī, pie tās malas veidojiet dilstošu virkni un izvairieties no gājieniem, kas izvelk lielo plāksnīti no stūra." },
        { q: "Ko attīsta 2048?", a: "Plānošanu dažus gājienus uz priekšu un laukuma pārskatu. Kā jebkurai mīklai, ieguvums galvenokārt paliek pašā spēlē: datu par labumu ikdienas prasmēm gandrīz nav." },
        { q: "Vai spēle ir bezmaksas?", a: "Jā, «Skaitļu saplūšana» lietotnē Brainura ir bez maksas un bez reklāmām. Bet šajā lapā 2048 online spēlējat uzreiz." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagrammas ─────────────────────────
  {
    key: "anagrams",
    slug: "anagrammas",
    name: "Anagrammas",
    blurb: "Salieciet vārdu no sajauktiem burtiem, pirms beidzies laiks.",
    page: {
      title: "Anagrammas tiešsaistē: vārdi no burtiem",
      description:
        "Anagrammas pieaugušajiem: lieciet vārdus no sajauktiem burtiem, kamēr iet laiks. Kas ir anagramma, piemēri latviešu valodā, līmeņi un triki ātrākai risināšanai.",
      h1: "Anagrammas: vārds no sajauktiem burtiem",
      cluster: "anagrammas · vārdi no burtiem · anagrammas latviešu valodā",
      lead:
        "Spēle darbojas vienkārši: saņemat sauju sajauktu burtu un meklējat tajos paslēptu vārdu, pirms beidzies laiks. Viena partija ir īsa, bet apstāties grūti.",
      howToPlay: [
        { title: "Skatieties", text: "Pārlūkojiet sajauktos burtus un atrodiet vārdu, ko tie veido." },
        { title: "Rakstiet", text: "Ievadiet atbildi un apstipriniet." },
        { title: "Palīdzība", text: "Pirmajos 50 līmeņos varat palūgt mājienu." },
        { title: "Ātri", text: "Katram vārdam ir savs taimeris. Atrisiniet pēc iespējas vairāk." },
      ],
      sections: [
        {
          id: "limeni",
          h2: "Anagrammas: kā pakāpeniski kļūst grūtāk",
          blocks: [
            {
              t: "table",
              head: ["Līmenis", "Vārdi", "Kas mainās"],
              rows: [
                ["1–10", "Vienkārši, bieži", "Apmēram minūte vārdam"],
                ["11–30", "Vidēji grūti", "Mazāk laika"],
                ["31–40", "Grūti", "Vēl mazāk laika"],
                ["41–50", "Grūti", "**Lieki burti**, kas nepieder vārdam"],
                ["51+", "Grūti", "Lieki burti, **bez mājieniem**, virsotnē mazāk par 20 sekundēm"],
              ],
            },
            {
              t: "p",
              text: "No 41. līmeņa nav vajadzīgi visi redzamie burti, no 51. palīdzības vairs nav. Kopā tie atpūtas vārdu spēli pārvērš īstā vārdu krājuma pārbaudē laika spiedienā.",
            },
            shot("Anagrammas", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "atrak",
          h2: "Vārdi no burtiem: kā ātrāk",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Meklējiet galotnes", text: "Latviešu vārdi beidzas ar galotnēm: -s, -š, -is, -us, -a, -e. Atdaliet galotni, un paliek īss celms." },
                { title: "Meklējiet priedēkļus un piedēkļus", text: "Pa-, no-, iz-, pār-, sa-, -ība, -ums, -tājs: atrodot vienu, atlikušo vārda daļu atrisināt ir daudz vieglāk." },
                { title: "Meklējiet burtu savienojumus", text: "Savienojumi kā st, kr, pr, ie vai dz bieži iet kopā. Izmēģiniet tos vārda sākumā vai beigās." },
                { title: "Skaļi", text: "Burti, izrunāti jaunā secībā, atklāj vārdu ātrāk nekā saspringta blenšana." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Atrisināts piemērs",
              text: "**SDRIS** → atdaliet galotni -S → paliek S, D, R, I → izmēģiniet SIRD- → **SIRDS**.",
            },
          ],
        },
        {
          id: "piemeri",
          h2: "Anagrammas latviešu valodā: piemēri",
          blocks: [
            {
              t: "table",
              head: ["Vārds", "Anagramma"],
              rows: [
                ["**MAIZE**", "ZIEMA"],
                ["**ROKA**", "KORA"],
                ["**DOMA**", "MODA"],
              ],
              note: "Katrs burts tiek izmantots tieši vienu reizi, mainās tikai secība.",
            },
          ],
        },
        {
          id: "kapec",
          h2: "Kāpēc vārdu spēles uzjautrina smadzenes",
          blocks: [
            {
              t: "p",
              text: "Atrisināt anagrammu, tas ir, sajaukt burtus un salikt no tiem vārdu, liek meklēt vārdu atmiņā neparastā ceļā: nevis no nozīmes uz vārdu, bet no saujas burtu uz vārdu, kas tajos slēpjas. Tieši šīs meklēšanas dēļ atklāsmes brīdis ir tik patīkams.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Regulāra spēlēšana paātrina burtu savienojumu un vārdu meklēšanu. Labs ieradums, nevis terapija: pēc prāta spēļu pētījumiem progress galvenokārt paliek trenētajā uzdevumā.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kas ir anagramma?", a: "Vārds vai teikums, kas iegūts, pārkārtojot cita vārda burtus, katru burtu izmantojot vienu reizi. «Maize» un «ziema» vai «roka» un «kora» ir anagrammas." },
        { q: "Vai ir laika ierobežojums?", a: "Jā. Katram vārdam ir savs taimeris: vieglajos līmeņos apmēram minūte, augstākajos – mazāk par 20 sekundēm." },
        { q: "Vai tas ir anagrammu risinātājs?", a: "Nē, tā ir spēle: vārdu saliekat jūs. Risinātāji, kas no burtiem veido vārdus, ir cits rīks." },
        { q: "Kā uzreiz spēlēt anagrammas?", a: "Tepat šajā lapā: 60 sekunžu versija, kurā saliekat pēc iespējas vairāk vārdu." },
        { q: "Vai anagrammas ir bezmaksas?", a: "Jā, «Anagrammas» ir viena no bezmaksas spēlēm lietotnē Brainura, bez reklāmām." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "ka-risinat-sudoku",
    name: "Sudoku",
    blurb: "Klasiskais 9×9, diagonālais un pāra-nepāra sudoku, bez reklāmām.",
    page: {
      title: "Kā risināt sudoku: noteikumi un 3 metodes",
      description:
        "Kā risināt sudoku: noteikumi, trīs noderīgākās metodes un līmeņi iesācējiem un pieredzējušiem. Sudoku bez reklāmām lietotnē Brainura.",
      h1: "Kā risināt sudoku: noteikumi un trīs metodes",
      cluster: "kā risināt sudoku · sudoku · sudoku online",
      lead:
        "Noteikumi ir vienkārši: katru rindu, katru kolonnu un katru 3×3 kvadrātu aizpildiet ar cipariem no 1 līdz 9 bez atkārtojumiem. Kā risināt ātrāk? Sāciet ar rūtiņām, kurās der tikai viens cipars, tad meklējiet ciparus, kuriem savā kvadrātā ir tikai viena vieta: tā atrisināsiet lielāko daļu uzdevumu.",
      howToPlay: [
        { title: "Aizpildiet režģi", text: "Katrā rindā, kolonnā un 3×3 kvadrātā – cipari no 1 līdz 9." },
        { title: "Bez atkārtojumiem", text: "Cipars nedrīkst atkārtoties rindā, kolonnā vai kvadrātā." },
        { title: "Kā jums ērtāk", text: "Vispirms rūtiņa, tad cipars, vai vispirms cipars, tad rūtiņas. Ciparu panelis ir tieši zem režģa." },
        { title: "Piezīmes un atsaukšana", text: "Pierakstiet kandidātus un atsauciet jebkuru gājienu. Nepareizs cipars pazūd no režģa." },
      ],
      sections: [
        {
          id: "metodes",
          h2: "Kā risināt sudoku: trīs metodes, kas atmaksājas",
          blocks: [
            {
              t: "table",
              head: ["Metode", "Kā darbojas"],
              rows: [
                ["**Slēptais vieninieks**", "Vienmēr sekojiet vienam ciparam. Ja 7 kvadrātā der tikai vienā rūtiņā, tur tas arī pieder, pat ja rūtiņai ir citi kandidāti."],
                ["**Kailais vieninieks**", "Ja rūtiņā palicis tikai viens iespējamais cipars, ierakstiet to."],
                ["**Pāris**", "Divas rindas rūtiņas, kurās der tikai tie paši divi cipari: šos ciparus izsvītrojat no pārējām rindas rūtiņām."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Padomi variantiem",
              text: "Diagonālajā sudoku abas diagonāles ir divas papildu «grupas»: pārbaudiet arī tās. Pāra-nepāra sudoku atzīme «pāra» vai «nepāra» jau pirms sākuma uz pusi samazina rūtiņas kandidātus.",
            },
          ],
        },
        {
          id: "iesacejiem",
          h2: "Sudoku spēles noteikumi iesācējiem un līmeņi",
          blocks: [
            {
              t: "table",
              head: ["Līmenis", "Mīkla", "Kas mainās"],
              rows: [
                ["1–10", "Klasiskā", "46 doti cipari, bez taimera: pietiek uzmanīgi skatīties"],
                ["11–30", "Klasiskā", "Mazāk dotu ciparu, parādās laika ierobežojums"],
                ["31–50", "**Diagonālais sudoku**", "Arī abās galvenajās diagonālēs ir cipari no 1 līdz 9"],
                ["no 51", "**Pāra-nepāra sudoku**", "Katra tukšā rūtiņa atzīmēta kā pāra vai nepāra"],
                ["Augstākie", "Jaukti", "Režīmu maiņa, tik tikko vairāk par divdesmit dotiem cipariem"],
              ],
            },
            {
              t: "p",
              text: "Iesācējiem ir viens noteikums: neminiet. Katram ierakstītajam ciparam jāizriet no noteikumiem, un, kad iestrēgstat, kandidātu piezīmes parāda, kur ir nākamais drošais solis. Pirmie līmeņi apzināti ir bez taimera, lai metodes trenētu mierīgi. Kad slēptie un kailie vieninieki kļūs par rutīnu, pārejiet pie pāriem: ar tiem atveras arī grūtāki uzdevumi, un režģis pildās bez neviena minējuma.",
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklāmu, ne vienas" },
                { value: "1", label: "atrisinājums uzdevumam, atrodams ar loģiku" },
                { value: "Bez maksas", label: "viena no 13 bezmaksas spēlēm" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "kapec",
          h2: "Ko sudoku dod ikdienā",
          blocks: [
            {
              t: "p",
              text: "Sudoku neprasa rēķināšanu, tikai loģiku: katrs ierakstītais cipars ir maza dedukcija. Mierīgs un aizraujošs veids, kā dažas minūtes koncentrēties. Kā ar jebkuru mīklu, ieguvums galvenokārt paliek pašā sudoku; ka tas pāriet uz citām prasmēm, nav pierādīts. Bet, ja meklējat sudoku online lietotni bez reklāmām un ar piezīmēm, Brainura to piedāvā.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kādi ir sudoku noteikumi?", a: "9×9 režģis sadalīts deviņos 3×3 kvadrātos. Katrā rindā, kolonnā un kvadrātā katram ciparam no 1 līdz 9 jābūt tieši vienu reizi." },
        { q: "Kā ātri atrisināt sudoku?", a: "Vispirms aizpildiet visas rūtiņas ar vienu kandidātu, tad ciparu pa ciparam meklējiet slēptos vieniniekus. Piezīmes atbrīvo no kandidātu iegaumēšanas, bet atsaukšanas poga – no bailēm kļūdīties." },
        { q: "Kā sākt risināt sudoku iesācējam?", a: "Izvēlieties vieglu uzdevumu ar daudziem dotiem cipariem, ejiet ciparu pa ciparam un neminiet. Pirmajiem Brainura līmeņiem nav taimera, tāpēc metodes apgūstat bez steigas." },
        { q: "Vai ir sudoku lietotne bez reklāmām?", a: "Brainura nav reklāmu. Sudoku ir bez maksas, tāpat kā vēl 12 spēles; Premium atbloķē pārējās no 26 spēlēm." },
        { q: "Kas ir diagonālais sudoku?", a: "Variants, kurā papildus rindām, kolonnām un kvadrātiem katram ciparam no 1 līdz 9 tieši vienu reizi jābūt arī abās galvenajās diagonālēs." },
        { q: "Vai katram sudoku ir viens atrisinājums?", a: "Jā, katram uzdevumam ir tieši viens atrisinājums, un to atradīsiet ar loģiku." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matemātiskā krustmīkla ─────────────────────────
  {
    key: "math-cross",
    slug: "matematiska-krustmikla",
    name: "Matemātiskā krustmīkla",
    blurb: "Izvietojiet skaitļus tā, lai derētu visas darbības rindās un kolonnās.",
    page: {
      title: "Matemātiskā krustmīkla: noteikumi un risināšanas padomi",
      description:
        "Matemātiskā krustmīkla pieaugušajiem: skaitļus no krājuma izvietojiet tā, lai derētu visas darbības. Noteikumi, darbību secība, padomi un līmeņi.",
      h1: "Matemātiskā krustmīkla: noteikumi un padomi",
      cluster: "matemātiskā krustmīkla · matemātikas mīklas · skaitļu mīklas",
      lead:
        "Tā ir krustvārdu mīklas formas mīkla: katra rinda un katra kolonna ir darbība, un skaitļus no krājuma liekat tukšajās rūtiņās tā, lai derētu visas vienādības. Katru krājuma skaitli izmantojat tieši vienu reizi.",
      howToPlay: [
        { title: "Pārlūkojiet režģi", text: "Katra rinda un katra kolonna ir darbība." },
        { title: "Novietojiet skaitli", text: "Pieskarieties skaitlim krājumā, tad tukšai rūtiņai." },
        { title: "Katrs skaitlis vienreiz", text: "Pieskaroties novietotam skaitlim, to atgriežat. Nepareizs skaitlis atgriežas krājumā." },
        { title: "No kreisās uz labo", text: "Darbības lasa no kreisās uz labo un no augšas uz leju, bez reizināšanas prioritātes." },
      ],
      sections: [
        {
          id: "piemers",
          h2: "Piemērs, atrisināts soli pa solim",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Rinda: □ + 4 = 9", text: "Trūkst tikai viena skaitļa, un tas redzams uzreiz: 9 − 4 = **5**." },
                { title: "Kolonna: 5 × □ = 15", text: "Krustpunktā jau ir pieci, tukšajā rūtiņā der **3**." },
                { title: "Pārbaudiet krājumu", text: "Ja krājumā ir tikai viens trijnieks, rūtiņa ir gatava, un varat turpināt ar citiem skaitļiem." },
              ],
            },
            { t: "p", text: "Līdzīgas mīklas pazīstat no žurnāliem. Tiešsaistē šo krustmīklu spēlēt nevar: spēle ir lietotnē Brainura, bet šeit ir noteikumi un risināšanas padomi." },
          ],
        },
        {
          id: "ko-attista",
          h2: "Matemātikas mīklas pieaugušajiem: ko tās attīsta",
          blocks: [
            {
              t: "p",
              text: "Maz rēķināšanas, daudz izvietošanas: katram skaitlim jāder divās darbībās vienlaikus, rindā un kolonnā. Pastāvīgi mijat rēķināšanu ar pārbaudi un atceraties, kuri krājuma skaitļi jau izmantoti. Atšķirībā no matemātikas spēlēm bērniem šeit ir loģika pieaugušajiem.",
            },
            {
              t: "compare",
              good: { title: "Kas aizrauj", items: ["Ne tikai rēķināt, bet arī izvēlēties pareizo skaitli", "Darbību krustpunkti ir mājieni", "Kļūdas redzamas uzreiz: skaitlis atgriežas"] },
              bad: { title: "Ko negaidīt", items: ["Rakstisku rēķināšanu kā skolā", "Minēšana nepalīdz: krājums ir ierobežots", "Vieglas uzvaras augstos līmeņos"] },
            },
          ],
        },
        {
          id: "darbibu-seciba",
          h2: "Noteikums, kas pārsteidz",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Bez darbību prioritātes",
              text: "Katru darbību rēķināt precīzi tādā secībā, kā uzrakstīts: **3 + 4 × 2 = 14**, jo 3 + 4 = 7, un pēc tam 7 × 2 = 14.",
            },
            shot("Matemātiskā krustmīkla", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "limeni",
          h2: "Kā aug līmeņi",
          blocks: [
            {
              t: "table",
              head: ["Līmenis", "Darbības"],
              rows: [
                ["1–4", "Saskaitīšana"],
                ["5–12", "+ atņemšana"],
                ["13–24", "+ reizināšana"],
                ["no 25", "+ dalīšana"],
              ],
            },
            { t: "p", text: "Režģi aug **no 7 līdz 14 darbībām**: vairāk tukšu rūtiņu, lielāki skaitļi un garākas darbību ķēdes." },
          ],
        },
        {
          id: "risinasana",
          h2: "Kā atrisināt matemātisko krustmīklu",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Sāciet ar vienu tukšu rūtiņu", text: "Darbībā, kurā trūkst viena skaitļa, rūtiņu aprēķināsiet uzreiz." },
                { title: "Izmantojiet krājumu", text: "Katrs skaitlis tur ir vienu reizi. Ja rūtiņā der tikai viens krājuma skaitlis, novietojiet to: citām rūtiņām tas atkrīt." },
                { title: "Krustpunkti ir atslēga", text: "Skaitlim divu darbību krustpunktā jāder gan rindā, gan kolonnā." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Kas ir matemātiskā krustmīkla?", a: "Režģis, kurā vārdu vietā rindas un kolonnas veido darbības. Trūkstošos skaitļus izvietojat tā, lai derētu katra vienādība." },
        { q: "Kā risināt šādas matemātikas mīklas?", a: "Sāciet ar darbībām, kurās trūkst viena skaitļa, un salīdziniet ar krājumu: katru skaitli izmantojat vienu reizi. Divu darbību krustpunkti palīdz izslēgt nederīgus kandidātus." },
        { q: "Kāpēc šeit 3 + 4 × 2 ir 14?", a: "Katra darbība režģī tiek rēķināta stingri no kreisās uz labo, bez prioritātes: vispirms 3 + 4 = 7, pēc tam 7 × 2 = 14." },
        { q: "Vai «Matemātiskā krustmīkla» ir bezmaksas?", a: "Tā ir Premium spēle, kas ietilpst Premium abonementā." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Asociāciju spēle (Asociācijas) ─────────────────────────
  {
    key: "word-groups",
    slug: "asociaciju-spele",
    name: "Asociācijas",
    blurb: "Sašķirojiet laukuma vārdus slēptās grupās.",
    page: {
      title: "Asociāciju spēle: atrodiet slēptās vārdu grupas",
      description:
        "Spēle lietotnē Brainura: sašķirojiet vārdus slēptās grupās. Lamatu vārdi der divām grupām. Noteikumi un padomi, kā atrisināt laukumu.",
      h1: "Asociāciju spēle: atrodiet slēptās kategorijas",
      cluster: "asociāciju spēle · vārdu asociācijas · vārdu spēles",
      lead:
        "Katrs laukuma vārds pieder tieši vienai slēptai grupai, un jūsu uzdevums ir atrast tās visas. Lamatas: daži vārdi izskatās tā, it kā piederētu divām grupām vienlaikus.",
      howToPlay: [
        { title: "Pārlūkojiet laukumu", text: "Katrs vārds pieder vienai slēptai grupai." },
        { title: "Izvēlieties grupu", text: "Pieskarieties vienas grupas vārdiem. Tā nofiksējas, kad izvēlaties pēdējo vārdu." },
        { title: "Garām?", text: "Nepareiza izvēle nozib sarkanā krāsā un tiek atcelta." },
        { title: "Augstāki līmeņi", text: "Vēlāk parādās vārdi bez grupas, tuvākas kategorijas un taimeris." },
      ],
      sections: [
        {
          id: "grutiba",
          h2: "Asociāciju spēle: no kurienes grūtība",
          blocks: [
            { t: "p", text: "Grūtība šeit aug nevis no vārdu skaita, bet no **lamatām**:" },
            {
              t: "ul",
              items: [
                "**Divdomīgi vārdi**, kas pārliecinoši der divām viena laukuma kategorijām.",
                "**Tuvas kategorijas**, kuru nozīmes gandrīz sakrīt.",
                "**Lieki vārdi**, kas nepieder nevienai grupai.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Acīmredzama grupa bieži ir lamatas",
              text: "Vispirms meklējiet grupu bez strīdīgiem vārdiem, bet vilinošos atstājiet vēlākam laikam.",
            },
            shot("Asociācijas", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "piemeri",
          h2: "Vārdu asociācijas: lamatas piemēros",
          blocks: [
            {
              t: "table",
              head: ["Vārds", "Kurām grupām varētu piederēt"],
              rows: [
                ["**PELE**", "Dzīvnieki vai datora ierīces"],
                ["**SPALVA**", "Putna daļas vai rakstāmpiederumi"],
                ["**ATSLĒGA**", "Durvju daļas vai mūzikas zīmes"],
                ["**ZĀLE**", "Augi vai telpas ēkā"],
              ],
              note: "Vārdu piemēri, nevis īsta laukuma daļa: tie rāda, kā divējāda nozīme pārvēršas lamatās.",
            },
          ],
        },
        {
          id: "risinasana",
          h2: "Kā atrisināt laukumu",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Atrodiet viennozīmīgus vārdus", text: "Vārds ar vienu nozīmi droši atklāj savu kategoriju." },
                { title: "Meklējiet divējādu nozīmi", text: "Vārdi, kas der divām tēmām, ir lamatas." },
                { title: "Skaitiet", text: "Ja grupa šķiet par vienu vārdu lielāka, viens no šiem vārdiem pieder citur." },
                { title: "Grūtāko – beigās", text: "Kad viss pārējais ir savās vietās, bieži atrisinās pats." },
              ],
            },
          ],
        },
        {
          id: "valodas",
          h2: "Sava spēle katrai valodai",
          blocks: [
            {
              t: "p",
              text: "Spēlei nav vienas pareizas stratēģijas, bet palīdz kārtība: vispirms viss laukums ar acīm, tad drošās grupas, beigās strīdīgie vārdi. Kas sāk ar pirmo acīs iekritušo vārdu, bieži iekrīt lamatās jau ar pirmo gājienu. Palīdz arī skaļi nosaukt, kas vārdus vieno: «visi ir dzīvnieki» vai «visu var aizslēgt». Nosauktu kategoriju vieglāk pārbaudīt ar pārējiem vārdiem, turklāt tā atklāj vārdu, kas tai pieder tikai šķietami. Kad iestrēgstat, meklējiet vismazāk acīmredzamo grupu: bieži tas ir īsākais ceļš uz mērķi.",
            },
            {
              t: "p",
              text: "Vārdu komplekti nav tulkojumi. Katrai valodai ir savi, atsevišķi sastādīti vārdi un kategorijas, jo labas lamatas darbojas tikai vienas valodas iekšienē: vārdu spēles un divējādas nozīmes reti pārdzīvo tulkojumu. Latviešu komplekts sastādīts no daudznozīmīgiem latviešu vārdiem.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kas ir asociāciju spēle?", a: "Spēle, kurā vārdi saistīti pēc nozīmes: kategorijas, tēmas vai kopīgas īpašības. Šeit laukuma vārdus šķirojat grupās, kurām tie pieder." },
        { q: "Kāpēc vārds der divām grupām?", a: "Apzināti. Vārdi, kas it kā pieder divām kategorijām, ir galvenais grūtības avots. Taču tikai viens izkārtojums katru vārdu ieliek pareizajā grupā." },
        { q: "Vai šī spēle ir bezmaksas?", a: "Jā, lietotnē Brainura tā ir bez maksas un bez reklāmām." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Rēķināšana galvā (Ātrie rēķini) ─────────────────────────
  {
    key: "quick-math",
    slug: "rekinasana-galva",
    name: "Ātrie rēķini",
    blurb: "Rēķināšana galvā uz laiku: no vienkāršas saskaitīšanas līdz vairāku soļu darbībām.",
    page: {
      title: "Rēķināšana galvā: ātrā rēķināšana pieaugušajiem",
      description:
        "Rēķināšana galvā pieaugušajiem: darbības uz laiku, no saskaitīšanas līdz dalīšanai. Līmeņi un triki, kā rēķināt galvā ātrāk.",
      h1: "Rēķināšana galvā: ātrās rēķināšanas vingrinājums",
      cluster: "rēķināšana galvā · ātrā rēķināšana · matemātikas spēles",
      lead:
        "Saņemat darbību, dažus atbilžu variantus un taimeri. Izvēlieties pareizo pēc iespējas ātrāk: ātrums dod papildu punktus. Tā prasme tiek trenēta īsos raundos.",
      howToPlay: [
        { title: "Izlasiet", text: "Darbība parādās ekrāna augšā." },
        { title: "Izvēlieties atbildi", text: "Pieskarieties pareizajai no piedāvātajiem variantiem." },
        { title: "Nevilcinieties", text: "Ātrums dod papildu punktus par katru pareizu atbildi." },
        { title: "Rezultāts", text: "Raunda beigās redzat precizitāti un punktus." },
      ],
      sections: [
        {
          id: "limeni",
          h2: "Līmeņi: no saskaitīšanas līdz dalīšanai",
          blocks: [
            {
              t: "table",
              head: ["Līmenis", "Darbības", "Atbilžu varianti"],
              rows: [
                ["1–10", "Saskaitīšana, mazi skaitļi", "3–4"],
                ["11–30", "+ atņemšana", "pieaug līdz ar līmeni"],
                ["31–40", "+ reizināšana", "pieaug līdz ar līmeni"],
                ["41+", "+ dalīšana; virsotnē skaitļi līdz 200", "līdz 6"],
              ],
            },
            {
              t: "p",
              text: "Ja ir seši varianti, ar novērtējumu vairs nepietiek. Līmenis seko jūsu rezultātiem, tāpēc vingrinājums jūs tur tur, kur jākoncentrējas, bet vēl var uzvarēt.",
            },
            shot("Ātrie rēķini", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "triki",
          h2: "Ātrā rēķināšana: triki",
          blocks: [
            {
              t: "table",
              head: ["Triks", "Piemērs"],
              rows: [
                ["**Noapaļojiet un izlabojiet**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Sadaliet skaitli**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Vispirms novērtējiet**", "Izvēloties atbildi, rupjš novērtējums bieži uzreiz izslēdz lielāko daļu variantu"],
                ["**Iemācieties atbalsta punktus**", "Kvadrāti līdz 15 un 25 un 12 daudzkārtņi daudzas darbības padara acumirklīgas"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Vispirms precizitāte, pēc tam ātrums. Ātra nepareiza atbilde maksā vairāk nekā pareiza un nedaudz lēnāka.",
            },
          ],
        },
        {
          id: "kapec",
          h2: "Kāpēc vērts trenēt rēķināšanu galvā pieaugušo vecumā",
          blocks: [
            {
              t: "p",
              text: "Rēķināt galvā ir prasme kā jebkura cita: īsi regulāri treniņi padara to ātrāku un vieglāku. Noder, dalot rēķinu restorānā, salīdzinot cenas vai pārbaudot skaitli darbā. Matemātikas spēles online ir tikai ērts veids, kā neatmest treniņu.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Vingrinājumu uzskatiet par noderīgas prasmes attīstīšanu, nevis par «smadzeņu pastiprinātāju»: smadzeņu treniņa pētījumi skaidrāko progresu atrod tieši trenētajā uzdevumā. Skolas uzdevumi ir atsevišķa kategorija; šī spēle paredzēta pieaugušajiem.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Cik ātri ir jūsu refleksi?",
              text: "Izmēģiniet bezmaksas reakcijas testu: noklikšķiniet, kad lauks kļūst zaļš.",
              button: "Uz testu",
            },
          ],
        },
      ],
      faq: [
        { q: "Kāds rēķināšanas vingrinājums der pieaugušajiem?", a: "Tāds, kas pielāgojas jūsu līmenim un pievieno nedaudz laika spiediena. «Ātrie rēķini» lietotnē Brainura dara abus, bet «Matemātiskā krustmīkla» pievieno mīklu, kurā katram skaitlim jāder divās darbībās." },
        { q: "Kādas darbības ir iekļautas?", a: "Vispirms saskaitīšana, pēc tam atņemšana (no 11. līmeņa), reizināšana (no 31.) un dalīšana (no 41.)." },
        { q: "Kā iemācīties ātri rēķināt galvā?", a: "Īsi ikdienas treniņi un daži triki: noapaļojiet un izlabojiet, sadaliet skaitļus un ziniet atbalsta punktus, piemēram, kvadrātus līdz 15. Vispirms tiecieties pēc precizitātes, ātrums nāks vēlāk." },
        { q: "Vai «Ātrie rēķini» ir bezmaksas?", a: "Jā, tā ir viena no bezmaksas spēlēm lietotnē Brainura, bez reklāmām." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
