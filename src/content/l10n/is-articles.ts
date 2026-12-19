// Íslenskar greinar (17.12.2026): hraðlestur og hvernig á að bæta minnið. Staðreyndir og heimildir eins og í EN.
// Engin grein um meðallestrarhraða: IReST-viðmið fyrir íslensku er ekki til (STATUS_is.md).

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

export const IS_ARTICLES: Article[] = [
  // ───────────────────────── Hraðlestur ─────────────────────────
  {
    key: "speed-reading",
    slug: "hradlestur",
    name: "Hraðlestur",
    blurb: "Virkar hraðlestur? Hvað rannsóknir segja og hvernig þú lest í raun hraðar.",
    title: "Hraðlestur: aðferðir, æfingar og hvað virkar",
    description:
      "Hraðlestur og speed reading: hvað rannsóknir segja um aðferðirnar og hvernig þú lest hraðar án þess að skilja minna. Með yfirliti yfir aðferðirnar.",
    h1: "Hraðlestur: það sem raunverulega virkar",
    cluster: "hraðlestur · speed reading · lesa hraðar",
    lead:
      "Hraðlestur skilar minna en hann lofar: með æfingu lestu aðeins hraðar, en margfalt hraðar aðeins á kostnað skilningsins. Hér stuttlega hvers vegna, hvaða aðferðir fræðimenn hafa prófað og hvað hjálpar þér í raun að lesa hraðar.",
    takeaways: [
      "Augun renna ekki eftir línunni, þau **hoppa og stoppa**; þú lest í stoppunum, sem hvert varir um fjórðung úr sekúndu.",
      "Þú sérð aðeins lítinn glugga skýrt: um **14–15 stafi** hægra megin við punktinn sem þú horfir á (mælt fyrir ensku). Engin æfing gerir hann merkjanlega breiðari.",
      "Við hraða langt yfir því venjulega **minnkar skilningurinn**: helsta niðurstaða stórs yfirlits frá 2016.",
      "Það sem raunverulega hjálpar er ekki stórfenglegt: lesa meira, byggja upp orðaforða og þekkingu, renna yfir texta meðvitað, fjarlægja truflanir.",
    ],
    sections: [
      {
        id: "hvernig-vid-lesum",
        h2: "Hvernig lestur virkar í raun",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "varir venjulegt stopp augnanna: þá lestu" },
              { value: "7–9", label: "stafir eru dæmigert augnhopp á ensku" },
              { value: "14–15", label: "stafi hægra megin sér augað skýrt (enska)" },
            ],
          },
          {
            t: "p",
            text: "Augun hreyfast eftir línunni í hröðum hoppum, **augnstökkum** (sakkadum), og stoppa við **festingar**. Í hoppi sjáum við nánast ekkert; við lesum í stoppunum. Vanur lesandi gerir nokkrar festingar á sekúndu.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Skýringarmynd af augnhreyfingum eftir línu: festingar sem punktar, augnstökk sem örvar, eitt afturhvarf",
            caption: "Festingar (punktar) og augnstökk (örvar) á textalínu. Stundum fer augað til baka: það er afturhvarf.",
            brief: "Схема 16:9: строка исландского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-исландски: festing, augnstökk, afturhvarf.",
          },
          {
            t: "p",
            text: "Við hverja festingu er aðeins lítið svæði skýrt: í mælingum á ensku um 14–15 stafir hægra megin við punktinn og nokkrir vinstra megin. Utan þess eru orðin of óskýr til að þekkjast. Takmörk augans eru helsta ástæða þess að stóru loforð námskeiðanna rekast á vegg.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Um 10–15% augnhreyfinga við lestur fara **til baka**. Afturhvörfin verða yfirleitt þegar eitthvað hefur ekki skilist. Þau eru hluti af skilningsvinnunni en ekki ósiður sem þarf að venja sig af.",
          },
        ],
      },
      {
        id: "adferdir",
        h2: "Speed reading: hvað rannsóknir segja um aðferðirnar",
        blocks: [
          {
            t: "p",
            text: "Árið 2016 fór hópur fremstu lestrarfræðinga vandlega yfir loforð hraðlestrar og námskeiðanna og bar þau saman við rannsóknir. Svona fór fyrir vinsælustu aðferðunum.",
          },
          {
            t: "table",
            head: ["Aðferð", "Hvað hún lofar", "Hvað rannsóknir sýna"],
            rows: [
              ["**Lesa með fingri eða bendli**", "Augun hreyfast jafnt áfram", "Hjálpar til að halda hraða og athygli. Engin gögn um að þú lesir margfalt hraðar með fullum skilningi."],
              ["**Lesa heila línu í einu**", "Nota jaðarsjónina og grípa meira", "Skýri glugginn er lítill. Orð utan hans þekkirðu ekki: að „sjá“ er ekki að lesa."],
              ["**Slökkva á innri röddinni**", "Hljóðlaus framburður hægir á", "Innri röddin virðist þvert á móti hjálpa skilningi, einkum í erfiðum textum."],
              ["**Öpp með eitt orð í einu** (RSVP)", "Engar óþarfa augnhreyfingar", "Þau taka burt möguleikann á að fara til baka og skilningur á erfiðum textum minnkar."],
              ["**Yfirlestur**", "Lesa aðeins það mikilvæga", "Lögmæt aðferð, ef þú veist að þú skiptir á smáatriðum og hraða."],
            ],
          },
          {
            t: "compare",
            good: { title: "Heldur", items: ["Renndu yfir þegar aðeins kjarninn skiptir máli", "Bendill sem heldur athyglinni á síðunni", "Skoðaðu fyrirsagnirnar áður en þú lest"] },
            bad: { title: "Heldur ekki", items: ["Þrisvar sinnum hraðar með sama skilningi", "Að æfa sig í að „sjá“ alla síðuna í einu", "Að slökkva á innri röddinni"] },
          },
        ],
      },
      {
        id: "lesa-hradar",
        h2: "Að lesa hraðar: það sem raunverulega hjálpar",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lestu meira og fjölbreyttara", text: "Vanir lesendur eru einkum fljótir af því að þeir þekkja orð samstundis. Það er vegna þess að þeir hafa séð þau ótal sinnum." },
              { title: "Byggðu upp orðaforðann", text: "Hvert óþekkt orð er lítið stopp. Færri stopp, hraðari lestur." },
              { title: "Byggðu upp þekkingu á efninu", text: "Kunnugleg efni lestu hraðar og skilur betur: það er minna nýtt að vinna úr." },
              { title: "Skoðaðu textann fyrst", text: "Líttu á fyrirsagnir, fyrstu efnisgrein og niðurstöðuna. Ef þú veist hvert textinn stefnir lestu léttar." },
              { title: "Renndu yfir meðvitað", text: "Fyrir marga hversdagstexta er yfirlestur einmitt það sem þú þarft. Það sem skiptir máli er að þú vitir heiðarlega að þú ert að renna yfir." },
              { title: "Fjarlægðu truflanir", text: "Að lesa aftur af því að athyglin flögraði burt kostar meira en nokkur augnaðferð gefur." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Berðu saman „fyrir“ og „eftir“ í hraða **og** skilningi: taktu texta af svipuðum erfiðleika, taktu tímann, reiknaðu orð á mínútu og skrifaðu stutta samantekt á því sem þú last. Endurtaktu eftir mánuð af reglulegum lestri.",
          },
        ],
      },
      {
        id: "aefingar",
        h2: "Æfingar í hraðlestri: Schulte-töflur og önnur þjálfun",
        blocks: [
          {
            t: "p",
            text: "Schulte-töflur og svipuð þjálfun á netinu eru hluti af mörgum hraðlestrarnámskeiðum. Þær eru skemmtileg og mælanleg upphitun fyrir athyglina og í töflunni verðurðu virkilega fljótari. En gögn sýna ekki að lestur með fullum skilningi batni af því. Æfðu þig því æfingarinnar vegna.",
          },
          {
            t: "cta",
            href: "/prof/schulte-tafla",
            title: "Schulte-tafla á netinu",
            text: "Finndu tölurnar frá 1 upp í 25 í röð eins hratt og þú getur. Töflur frá 3×3 upp í 7×7.",
            button: "Spila",
          },
        ],
      },
      {
        id: "maetur",
        h2: "Virkar hraðlestur? Mýtur og staðreyndir",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Með réttu aðferðunum lestu 1.000 orð á mínútu og skilur allt.", fact: "Skilningurinn minnkar þegar hraðinn fer langt yfir það venjulega. Við mjög mikinn hraða er um yfirlestur að ræða." },
              { myth: "Að fara til baka í línu er ósiður.", fact: "Afturhvörf tilheyra eðlilegum lestri: þau hjálpa til við að leiðrétta misskilning." },
              { myth: "Öpp sem sýna eitt orð í einu eru flýtileiðin að betri lestri.", fact: "Þau taka burt möguleikann á að fara til baka og erfiða texta skilurðu verr." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Hvað er hraðlestur?", a: "Safn aðferða sem lofa að auka lestrarhraðann verulega: bendill, lesa heilar línur, slökkva á hljóðlausum framburði, sýna orð eitt í einu. Námskeið lofa margföldun venjulegs hraða. Á ensku heitir það speed reading." },
      { q: "Virkar speed reading?", a: "Að lesa aðeins hraðar með æfingu: já. Margfalt hraðar með sama skilningi: nei. Rannsóknir sýna að við mjög mikinn hraða rennir fólk aðeins yfir textann." },
      { q: "Hvernig er hægt að lesa hraðar?", a: "Með því að lesa mikið og fjölbreytt, byggja upp orðaforða og þekkingu, skoða textann fyrst og renna yfir þegar aðeins kjarninn skiptir máli. Af aðferðum námskeiðanna halda aðeins meðvituð stjórn athyglinnar og yfirlestur." },
      { q: "Á ég að hætta að bera orðin fram í huganum?", a: "Rannsóknir sýna að innri röddin hjálpar skilningi, einkum í erfiðum textum. Sá sem bælir hana niður borgar yfirleitt með skilningi." },
      { q: "Hvaða árangur er raunhæfur?", a: "Að lesa þægilega í efri hluta venjulega bilsins, með fullum skilningi. Reglulegur lestur og ríkur orðaforði koma flestum þangað, með tímanum." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/prof/schulte-tafla", title: "Schulte-tafla á netinu", body: "Athyglisþjálfunin sem hraðlestrarnámskeið elska." },
      { href: "/greinar/baeta-minnid", title: "Hvernig á að bæta minnið", body: "Hvað virkar og hvað ekki, samkvæmt rannsóknum." },
      { href: "/prof/stroop-prof", title: "Stroop-próf á netinu", body: "Finndu hvernig sjálfvirkur lestur þvælist fyrir litnum." },
    ],
    published: "2026-12-17",
  },

  // ───────────────────────── Hvernig á að bæta minnið ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "baeta-minnid",
    name: "Að bæta minnið",
    blurb: "Hvað rannsóknir staðfesta, hvort heilaþjálfun hjálpi og hvaða venjur virka best.",
    title: "Hvernig á að bæta minnið: hvað virkar og hvað ekki",
    description:
      "Að bæta minnið svo það virki: hvað rannsóknir staðfesta (svefn, að prófa sjálfan sig, dreifð endurtekning, hreyfing) og hvort heilaþjálfun bæti minnið.",
    h1: "Hvernig á að bæta minnið: það sem virkar og það sem virkar ekki",
    cluster: "bæta minnið · minnisþjálfun · þjálfa minnið · heilaþjálfun",
    lead:
      "Minnið bætirðu best með svefni, með því að rifja upp í stað þess að lesa aftur, með dreifðri endurtekningu og reglulegri hreyfingu. Heilaþjálfun gerir þig betri í leiknum sjálfum en gerir lítið fyrir minnið í daglegu lífi.",
    takeaways: [
      "**Svefn** festir minningar; svefnleysi skerðir áreiðanlega athygli og nám.",
      "**Að rifja upp** (sækja fram í stað þess að lesa aftur) hjálpar minninu meira en endurlestur.",
      "**Dreifð endurtekning** yfir nokkra daga slær út að troða öllu í sig í einu.",
      "**Þolþjálfun** tengist betra minni hjá eldra fólki.",
      "**Heilaþjálfun** bætir áreiðanlega stigin þín í leiknum en gerir lítið fyrir minnið í daglegu lífi: þrjár stórar heimildir eru sammála um það.",
    ],
    sections: [
      {
        id: "virkar",
        h2: "Að þjálfa minnið: þetta er sannað",
        blocks: [
          {
            t: "table",
            head: ["Venja", "Hvers vegna hún hjálpar", "Svona byrjarðu"],
            rows: [
              ["**Svefn**", "Minningar festast að miklu leyti í svefni; of lítill svefn skerðir athygli og nám", "Fastir svefntímar, einkum fyrir daga þegar þú þarft að læra eitthvað"],
              ["**Að rifja upp**", "Að sækja upplýsingar fram hjálpar minninu meira en að lesa þær aftur", "Lokaðu bókinni eftir lesturinn og skrifaðu niður það sem þú manst"],
              ["**Dreifð endurtekning**", "Endurtekning yfir nokkra daga virkar betur en að læra allt í einu", "Endurtaktu eftir einn dag, eftir nokkra daga og eftir viku"],
              ["**Hreyfing**", "Hjá eldra fólki tengist hreyfing sem hækkar púlsinn betra minni og stærri dreka (hippocampus)", "Röskleg ganga flesta daga vikunnar"],
            ],
          },
          {
            t: "p",
            text: "Félagsleg samskipti og að læra raunverulega nýja færni, eins og tungumál eða hljóðfæri, tengjast líka betri hugrænni heilsu til lengri tíma.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Er hægt að bæta minnið eða fá það aftur?",
            text: "Ástæður gleymsku eru oft hversdagslegar: svefnleysi, streita, fjölverkavinnsla, upplýsingar sem þú hefur aðeins rennt yfir í stað þess að læra. Það sem aldrei var raunverulega geymt geturðu heldur ekki sótt. Ef þú finnur að minnið versnar greinilega skaltu ræða við lækninn þinn.",
          },
        ],
      },
      {
        id: "heilathjalfun",
        h2: "Minnisþjálfun með leikjum: hjálpar hún í raun?",
        blocks: [
          { t: "p", text: "Fræðimenn greina á milli tvenns konar framfara. Munurinn á þeim er öll sagan um heilaþjálfun." },
          {
            t: "compare",
            good: { title: "Nær yfirfærsla: áreiðanleg", items: ["Hærri stig í leiknum sem æfður var", "Betri árangur í mjög svipuðum verkefnum", "Sést eftir daga eða vikur"] },
            bad: { title: "Fjær yfirfærsla: lítil gögn", items: ["Muna nöfn og stefnumót", "Fylgja löngu samtali", "Greind og daglegt líf almennt"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "fullorðnir þjálfuðu á netinu í 6 vikur (2010)" },
              { value: "2.832", label: "eldri einstaklingum fylgt eftir í 10 ár (ACTIVE)" },
              { value: "2016", label: "stórt yfirlit yfir gögn um heilaþjálfun" },
            ],
          },
          {
            t: "table",
            head: ["Rannsókn", "Hvað var gert", "Hvað kom út úr því"],
            rows: [
              ["**Owen o.fl., 2010** (Nature)", "11.430 fullorðnir þjálfuðu minni, rökhugsun og athygli á netinu í sex vikur", "Framfarir í æfðu verkefnunum; í óæfðum prófum nánast engin bæting, ekki heldur í svipuðum"],
              ["**ACTIVE**, 10 ára eftirfylgni (2014)", "2.832 manns yfir 65 ára fengu þjálfun í minni, rökhugsun eða vinnsluhraða", "Ávinningur í rökhugsun og hraða hélst; í minnishópnum hvarf hann. Allir hópar sögðu frá færri vandamálum í daglegu lífi (sjálfsmat)"],
              ["**Simons o.fl., 2016** (yfirlit)", "Sálfræðingar fóru yfir rannsóknirnar sem fyrirtæki í heilaþjálfun vísa í", "Mikið af gögnum um framfarir í æfðum verkefnum, minna í skyldum, nánast ekkert um færni í daglegu lífi"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Árið 2016 gerði bandaríska stofnunin FTC auk þess sátt við fyrirtæki í heilaþjálfun vegna auglýsingaloforða sem talin voru órökstudd. Stór loforð um minni, einkunnir eða hægari öldrun eru ástæða til efasemda.",
          },
        ],
      },
      {
        id: "fimm-minutur",
        h2: "Að bæta minnið með æfingum: fimm mínútur á dag",
        blocks: [
          { t: "p", text: "Fimm mínútur á dag: sameinaðu leik og það sem gögn styðja. Einföld dagleg áætlun." },
          {
            t: "steps",
            items: [
              { title: "Hitaðu upp með leik (2 mín.)", text: "Veldu einn sem þér líkar: þraut, paraspil eða Schulte-töfluna." },
              { title: "Sæktu fram eitthvað raunverulegt (2 mín.)", text: "Skrifaðu án minnispunkta niður þrennt sem þú lærðir í gær. Það er að rifja upp." },
              { title: "Skipuleggðu endurtekninguna (1 mín.)", text: "Skrifaðu niður hvað þú endurtekur eftir nokkra daga: þannig virkar dreifing." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Ef minnið veldur þér áhyggjum",
            text: "Leikir koma ekki í stað heimsóknar til læknis. Ef þú hefur áhyggjur af breytingum á minni hjá þér eða einhverjum nákomnum skaltu ræða við lækni: til eru viðurkennd matstæki. Farðu líka varlega með vítamín og fæðubótarefni „fyrir minnið“: loforðin eru langt á undan sönnununum.",
          },
        ],
      },
      {
        id: "hvers-vegna-spila",
        h2: "Hvers vegna þá að spila?",
        blocks: [
          { t: "p", text: "Stuttur daglegur leikur getur í sjálfu sér verið góður vani. Þú þarft bara að velja hann af réttum ástæðum." },
          {
            t: "ul",
            items: [
              "**Fimm mínútur af raunverulegri athygli.** Engar tilkynningar, eitt verkefni.",
              "**Sýnilegar framfarir.** Að verða betri í því sem þú æfir veitir ánægju og eru raunverulegar framfarir í þeirri færni.",
              "**Daglegur loftvogur.** Niðurstöðurnar þínar breytast með svefnleysi, streitu og tíma dags og það segir eitthvað um þig.",
              "**Gleði.** Þraut sem þér líkar er betri en endalaust fréttastreymi.",
            ],
          },
          {
            t: "p",
            text: "Brainura er app til þjálfunar og slökunar: við segjum að leikirnir þjálfi verkefnin sem þeir byggja á og lofum ekki að þeir greini, meðhöndli eða komi í veg fyrir neitt.",
          },
        ],
      },
    ],
    faq: [
      { q: "Hjálpar heilaþjálfun til við að bæta minnið?", a: "Hún bætir áreiðanlega stigin þín í leikjunum sjálfum og í mjög svipuðum verkefnum. Gögn um að hún bæti minnið í daglegu lífi vantar nær alveg." },
      { q: "Er hægt að þjálfa minnið?", a: "Já, einkum hvernig þú lærir og sækir fram: góður svefn, að rifja upp í stað þess að lesa aftur, dreifð endurtekning ásamt hreyfingu og félagslegum samskiptum eru betur sönnuð en leikir einir." },
      { q: "Hvernig þjálfa ég minnið í daglegu lífi?", a: "Sameinaðu nokkrar venjur: reglulegan svefn, sæktu á hverjum degi fram það sem þú lærðir án hjálpargagna, endurtaktu eftir nokkra daga og farðu í göngutúra eða stundaðu þolþjálfun. Áhrifin byggjast upp á vikum." },
      { q: "Er hægt að þjálfa skammtímaminnið?", a: "Að æfa ákveðið verkefni, eins og paraspil eða að muna staðsetningu hluta, bætir einmitt það verkefni. Ef þú vilt gagn af því í daglegu lífi þarftu meðvitaðar aðferðir: að koma orðum að því sem þú sérð og ímynda þér senu." },
      { q: "Er minnisþjálfun fyrir eldra fólk?", a: "Sömu venjur gilda á öllum aldri: svefn, hreyfing, félagsleg samskipti, ný færni og að rifja upp. Ef þú hefur áhyggjur af breytingum á minni skaltu ræða við lækninn þinn." },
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
      { href: "/prof/minnisprof", title: "Minnispróf á netinu", body: "Spönn skammtíma- og vinnsluminnisins á tveimur mínútum." },
      { href: "/greinar/vinnsluminni", title: "Vinnsluminni", body: "Hvað vinnsluminnið er og hvað raunverulega hjálpar því." },
      { href: "/heilaleikir/paraspil", title: "Paraspil á netinu", body: "Spilapörin, tilbúin til að spila strax." },
    ],
    published: "2026-12-17",
  },
];
