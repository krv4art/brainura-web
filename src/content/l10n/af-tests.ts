// Afrikaanse toetsbladsye (af.brainura.app, 20.12.2026, besluit van die eienaar: dieselfde stel as is, eers tekste, semantiek later).
// Geen leesspoedtoets nie: daar is geen IReST-norm vir Afrikaans nie (Trauzettel-Klosinski & Dietz 2012) en ons maak nie self een nie.
// KP-soekfrekwensies ontbreek nog (word later op die eienaar se rekenaar versamel) — slakke en sleutelwoorde volgens die algemeenste
// woorde van die taal; status — STATUS_af.md (app-repo). Feite en bronne soos in EN. Aanspreekvorm «jy» (soos in die app),
// aanhalingstekens “…”, 50% sonder spasie, duisende met 'n spasie, desimale komma.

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

export const AF_TESTS: TestPageContent[] = [
  // ───────────────────────── Geheuetoets ─────────────────────────
  {
    key: "memory-test",
    slug: "geheuetoets",
    name: "Geheuetoets",
    blurb: "Herhaal syfers vorentoe, agteruit of 'n reeks blokkies. Vind jou geheuespan.",
    title: "Geheuetoets aanlyn: toets jou korttermyngeheue",
    description:
      "Gratis geheuetoets aanlyn: onthou syfers vorentoe, agteruit of blokkies in 'n rooster en sien hoe groot jou korttermyngeheue is. Uitslag dadelik.",
    h1: "Geheuetoets aanlyn",
    lead:
      "Hoeveel syfers kan jy in jou kop hou? Hierdie geheuetoets wys 'n reeks, jy herhaal dit en die volgende een word langer. Kies syfers vorentoe, syfers agteruit ('n toets van die werkgeheue) of 'n reeks blokkies in 'n rooster.",
    sections: [
      {
        id: "wat-meet-dit",
        h2: "Wat 'n geheuetoets meet",
        blocks: [
          {
            t: "p",
            text: "'n Geheuetoets soos hierdie meet jou **geheuespan**: die langste reeks wat jy foutloos kan herhaal net nadat jy dit gesien het. Spantake is van die oudstes in die sielkunde: syfers herhaal is deel van baie gestandaardiseerde kognitiewe toetse, en die rooster volg die idee agter Corsi se blokkietoets.",
          },
          {
            t: "table",
            head: ["Soort toets", "Wat dit toets", "Gewone span by volwassenes"],
            rows: [
              ["**Syfers**", "Korttermyngeheue: syfers vashou en herhaal", "omtrent 6 tot 8 syfers"],
              ["**Syfers agteruit**", "Werkgeheue: vashou en omkeer", "omtrent 4 tot 6 syfers"],
              ["**Blokkies in volgorde**", "Visuele geheue vir plekke en hul volgorde", "omtrent 5 tot 7 blokkies"],
            ],
          },
        ],
      },
      {
        id: "hoe-werk-dit",
        h2: "So werk die toets",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Kies 'n soort", text: "Syfers, syfers agteruit of die rooster, en tik dan op “Begin”." },
              { title: "Kyk", text: "Die syfers verskyn een vir een; in die rooster lig die blokkies een na die ander op." },
              { title: "Herhaal", text: "Tik die syfers in (agteruit in die omgekeerde weergawe) of tik die blokkies in dieselfde volgorde." },
              { title: "Langer", text: "Elke regte antwoord voeg een item by. 'n Fout? Jy kry nog 'n poging met dieselfde lengte." },
              { title: "Jou span", text: "Twee foute na mekaar beëindig die toets. Die uitslag is die langste reeks wat jy foutloos herhaal het." },
            ],
          },
        ],
      },
      {
        id: "uitslag",
        h2: "Wat jou uitslag beteken",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Miller se klassieke skatting vir syfers vorentoe" },
              { value: "3–5", label: "eenhede tegelyk volgens nuwer navorsing" },
              { value: "5–6", label: "blokkies in Corsi se toets by gesonde volwassenes" },
            ],
          },
          {
            t: "p",
            text: "Dekades lank was George Miller se “sewe plus minus twee” die maatstaf, en die meeste volwassenes herhaal inderdaad 6 tot 8 syfers vorentoe. Nuwer navorsing het gewys dat die werklike grens nader aan **3 tot 5 eenhede** lê: ons haal sewe omdat ons die syfers in ons kop herhaal en groepeer. 'n Selfoonnommer soos “082 555 1234” onthou ons juis in drie stukke.",
          },
          {
            t: "p",
            text: "Die span agteruit is gewoonlik een tot drie items korter: om die reeks om te keer kos ruimte. Die visuele span in die rooster is effens kleiner as vir syfers.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Aanlyn wissel die uitslae meer as in 'n laboratorium: afleidings, skermgrootte en hoe jy tik speel 'n rol. Doen die toets gerus 'n paar keer: die nuttigste is jou eie verloop, byvoorbeeld of dit soggens beter gaan of ná 'n goeie nag se slaap.",
          },
        ],
      },
      {
        id: "korttermyngeheue",
        h2: "Korttermyngeheue: so onthou jy lang reekse",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Groepeer", text: "Voeg die syfers saam in pare of drietalle terwyl hulle verskyn. Ses syfers word drie getalle van twee syfers, soos in 'n telefoonnommer." },
              { title: "Herhaal in jou kop", text: "Ritmiese herhaling in jou kop hou die reeks vars totdat jy antwoord." },
              { title: "Sien vorms in die rooster", text: "Volg die pad wat die blokkies teken eerder as afsonderlike blokkies: 'n lyn, 'n sigsag, 'n hoek." },
              { title: "Agteruit: keer dadelik om", text: "Sit elke nuwe syfer voor aan die reeks wat jy reeds het: aan die einde is die omgekeerde reeks klaar." },
            ],
          },
          {
            t: "p",
            text: "Die verskil tussen korttermyngeheue en [werkgeheue](/artikels/werkgeheue) verduidelik ons in 'n aparte artikel.",
          },
        ],
      },
      {
        id: "oefen",
        h2: "Kan jy jou geheuespan oefen?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "syfers: 'n student se span ná meer as 200 uur oefening" },
              { value: "≈ 6", label: "letters: sy span vir letters het dieselfde gebly" },
            ],
          },
          {
            t: "p",
            text: "In 'n bekende studie het 'n student groepe syfers in hardlooptye omskep wat hy goed geken het. Sy span vir syfers het die hoogte ingeskiet, maar vir letters het dit dieselfde gebly. Navorsing oor breinoefening wys dieselfde prentjie: die vordering is werklik, **maar geld veral vir dit wat jy geoefen het**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Daar is 'n toets vir 'n fotografiese geheue.",
                fact: "Oortuigende bewyse vir 'n ware fotografiese geheue by volwassenes ontbreek feitlik heeltemal. Mense met 'n uitsonderlike geheue gebruik byna altyd geoefende tegnieke.",
              },
            ],
          },
          {
            t: "p",
            text: "Vir aandag kan jy die [Schulte-tabel](/breintoetse/schulte-tabel) probeer; hoe goed jy afleidings weerstaan, wys die [Stroop-toets](/breintoetse/stroop-toets). Wat jou geheue regtig help, lees jy in die artikel oor [hoe om jou geheue te verbeter](/artikels/geheue-verbeter).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat is 'n goeie uitslag in 'n geheuetoets?",
        a: "Die meeste volwassenes herhaal 6 tot 8 syfers vorentoe en 4 tot 6 agteruit. In die rooster gewoonlik 5 tot 7 blokkies. Slaap, stres en aandag beïnvloed die uitslag: doen die toets 'n paar keer en kyk na jou gewone vermoë, nie na een poging nie.",
      },
      {
        q: "Wat is die verskil tussen korttermyngeheue en werkgeheue?",
        a: "Die korttermyngeheue hou inligting 'n paar sekondes lank vas, soos 'n telefoonnommer wat jy pas gehoor het. Die werkgeheue laat jou ook daarmee werk: omkeer, verbind, reken. Syfers vorentoe is korttermyngeheue, agteruit is werkgeheue.",
      },
      {
        q: "Is dit 'n toets vir demensie?",
        a: "Nee. Dit is 'n kort oefening vir pret en oefening, nie 'n mediese toets nie, en 'n swakker uitslag op een dag sê feitlik niks. As jy bekommerd is oor veranderinge in jou geheue of dié van iemand na aan jou, praat met 'n dokter: daar is erkende assesseringsinstrumente.",
      },
      {
        q: "Is daar 'n toets vir 'n fotografiese geheue?",
        a: "Nie regtig nie: bewyse vir 'n ware fotografiese geheue by volwassenes ontbreek feitlik heeltemal. 'n Baie lewendige beeldgeheue (eidetiese geheue) is by enkele kinders beskryf, maar kom skaars by volwassenes voor. Mense met 'n uitsonderlike geheue steun op geoefende tegnieke, nie op 'n “kamera in die kop” nie.",
      },
      {
        q: "Kan jy jou geheuespan vergroot?",
        a: "Met oefening en 'n tegniek, ja, maar veral vir die materiaal wat jy geoefen het. In 'n bekende studie het 'n student in meer as 200 uur sy span vir syfers van omtrent 7 tot 80 vergroot deur hulle in bekende hardlooptye te groepeer, maar sy geheue vir letters het op die gewone 6 gebly.",
      },
      {
        q: "Hoekom is syfers makliker as die rooster?",
        a: "Syfers is maklik om in jou kop te herhaal. Kolletjies in 'n rooster is moeilik om in woorde te sit en vra meer van die visueel-ruimtelike geheue. Baie mense is duidelik beter in die een as in die ander.",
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
      title: "Oefen jou geheue 'n paar minute per dag",
      body: "Brainura het geheuespeletjies soos “Kaartpare” en “Breinmatriks” wat saam met jou groei, plus 21 ander kort speletjies vir konsentrasie, spoed en logika. Geen advertensies nie.",
    },
    updated: U,
  },

  // ───────────────────────── Reaksietyd-toets ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reaksietyd-toets",
    name: "Reaksietyd-toets",
    blurb: "Tik wanneer die blok groen word. Vyf pogings, jou gemiddelde in millisekondes.",
    title: "Reaksietyd-toets aanlyn: meet jou reaksietyd in ms",
    description:
      "Gratis reaksietyd-toets aanlyn: klik wanneer die blok groen word en meet jou reaksietyd in ms. Wat 'n normale reaksietyd is en wat dit beïnvloed.",
    h1: "Reaksietyd-toets aanlyn",
    lead:
      "Wag totdat die blok groen word en klik dan so vinnig as wat jy kan (of tik op die skerm of druk die spasiebalk). Ná vyf pogings wys hierdie reaksietyd-toets jou gemiddelde reaksietyd in millisekondes. Gratis en sonder registrasie.",
    sections: [
      {
        id: "hoe-werk-dit",
        h2: "Reaksietyd-toets: so werk dit",
        blocks: [
          { t: "p", text: "Dit is 'n toets van **eenvoudige reaksie**: een sein, een antwoord." },
          {
            t: "steps",
            items: [
              { title: "Begin", text: "Klik op die blok: dit word rooi." },
              { title: "Wag", text: "Tussen 1,5 en 4,5 sekondes: die oomblik kan jy nie raai nie." },
              { title: "Klik op groen", text: "Die tyd begin wanneer die blok groen word en stop met 'n klik, tik of sleuteldruk." },
              { title: "Vyf keer", text: "Jy sien elke tyd, die vinnigste en stadigste poging en die gemiddelde." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Kyk na die **gemiddelde**, nie na enkele klikke nie: een gelukkige klik sê niks, vyf pogings na mekaar maak toevallighede gelyk. Jou beste gemiddelde word in hierdie blaaier gestoor.",
          },
        ],
      },
      {
        id: "normaal",
        h2: "Menslike reaksietyd: wat is normaal?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "op lig, in die laboratorium" },
              { value: "≈ 160 ms", label: "op klank, in die laboratorium" },
              { value: "250–350 ms", label: "algemeen in blaaiertoetse" },
            ],
          },
          {
            t: "p",
            text: "Menslike reaksietyd word al meer as 150 jaar gemeet. Oorsigte van laboratoriumstudies gee vir universiteitstudente omtrent 190 ms op lig en 160 ms op klank, gemeet met toerusting wat feitlik geen vertraging byvoeg nie.",
          },
          {
            t: "p",
            text: "'n Aanlyn toets wys altyd meer. 'n 60 Hz-skerm teken net elke 16,7 ms 'n nuwe beeld, die blaaier het 'n oomblik nodig om die groen te wys, en 'n muis, sleutelbord en veral 'n raakskerm voeg hul eie vertraging by. By dieselfde persoon kan die verskil tussen twee toestelle 30 tot 60 ms wees.",
          },
          {
            t: "table",
            head: ["Gemiddeld in hierdie toets", "Wat dit gewoonlik beteken"],
            rows: [
              ["Onder 200 ms", "Baie vinnig, of baie vinnige toerusting ('n muis met 'n kabel, 'n skerm met 'n hoë verversingstempo)"],
              ["200–250 ms", "Vinnige reaksie"],
              ["250–350 ms", "Die gewone reeks in blaaiertoetse"],
              ["Bo 350 ms", "Stadiger as gewoonlik: dikwels die foon, moegheid of afleiding"],
            ],
            note: "'n Riglyn, nie 'n norm nie. Die toets vervang nie 'n mediese ondersoek nie: die uitslag sê niks oor jou gesondheid nie.",
          },
        ],
      },
      {
        id: "lig-klank",
        h2: "Lig of klank: waarop reageer ons die vinnigste?",
        blocks: [
          {
            t: "p",
            text: "Ons reageer vinniger op klank as op lig: in die laboratorium omtrent 160 ms teenoor 190 ms. 'n Toets met 'n klanksein gee dus altyd beter getalle as 'n visuele toets, en uitslae van verskillende toetse kan nie direk vergelyk word nie.",
          },
          {
            t: "p",
            text: "Hier is die sein visueel: die blok verander van kleur. Daarom speel die skerm, die afstand waarvandaan jy kyk en die lig in die kamer ook 'n rol.",
          },
        ],
      },
      {
        id: "faktore",
        h2: "Wat beïnvloed jou reaksietyd?",
        blocks: [
          {
            t: "table",
            head: ["Faktor", "Effek"],
            rows: [
              ["**Slaap**", "Slaaptekort maak jou reaksie betroubaar stadiger en meer ongelyk en veroorsaak gate in jou aandag."],
              ["**Ouderdom**", "'n Ontleding van duisende volwassenes in Brittanje het gewys dat eenvoudige reaksie geleidelik met ouderdom stadiger word en dat die verskil tussen mense groter word."],
              ["**Aandag**", "Dwalende gedagtes, 'n foon wat vibreer of 'n lang reeks kos millisekondes."],
              ["**Opwarming**", "Die eerste pogings in 'n reeks is gewoonlik die stadigste."],
              ["**Toestel**", "Die skerm se verversingstempo, invoervertraging en die las op die blaaier."],
            ],
          },
        ],
      },
      {
        id: "eenvoudig-keuse",
        h2: "Eenvoudige reaksie en keusereaksie",
        blocks: [
          {
            t: "table",
            head: ["Taak", "Wat die brein moet doen", "Voorbeeld"],
            rows: [
              ["**Eenvoudig**", "'n Sein raaksien en een antwoord gee", "Hierdie toets"],
              ["**Keuse**", "Een van 'n paar antwoorde kies: die besluitnemingstyd groei met die aantal opsies (Hick se wet, 1952)", "Een sleutel vir elke kleur"],
              ["**Met steuring**", "Daarbenewens 'n outomatiese, verkeerde reaksie onderdruk", "[Stroop-toets](/breintoetse/stroop-toets)"],
            ],
          },
        ],
      },
      {
        id: "regverdig",
        h2: "So kry jy 'n betroubare uitslag",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Maak jou gereed", text: "Jou vinger op die muisknoppie, die raakblad of die spasiebalk." },
              { title: "Ontlas die rekenaar", text: "Maak swaar oortjies toe en skakel die skootrekenaar se kragbesparing af." },
              { title: "Warm op", text: "Doen een oefenreeks en tel net die volgende twee of drie." },
              { title: "Vergelyk regverdig", text: "Net met jou eie vorige uitslae, op dieselfde toestel." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "En jou reaksietyd in die motor?",
            text: "Wanneer remafstand bereken word, word dikwels 'n reaksietyd van omtrent een sekonde aanvaar. Dit weerspreek nie die 250 ms in hierdie toets nie: agter die stuur moet jy eers 'n onverwagte gevaar sien, dit herken, besluit om te rem en jou voet na die pedaal skuif. Hier wag jy vir een bekende sein met jou vinger gereed.",
          },
        ],
      },
      {
        id: "oefen",
        h2: "Kan jy jou reaksie oefen?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Wie sy reaksies in 'n speletjie oefen, word in alles vinniger.",
                fact: "Jy word vinniger in die taak wat jy oefen. Bewyse dat dit oorspoel na heel ander vaardighede in die daaglikse lewe is baie skaarser.",
              },
            ],
          },
          {
            t: "p",
            text: "'n Betroubare grondslag vir 'n vinnige reaksie is slaap, gereelde oefening en minder afleidings. As jy van so 'n uitdaging hou, het Brainura die speletjie “Refleks” en 22 ander kort speletjies vir geheue, konsentrasie, spoed en logika; die moeilikheid pas by jou aan.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat is 'n goeie reaksietyd?",
        a: "In 'n blaaiertoets soos hierdie geld 'n gemiddeld onder 250 ms as vinnig, en baie mense lê tussen 250 en 350 ms. Jou toestel voeg sy eie vertraging by, so die getal is die nuttigste om jou eie uitslae op dieselfde skerm met dieselfde muis te vergelyk.",
      },
      {
        q: "Wat is die gemiddelde menslike reaksietyd?",
        a: "In laboratoriumstudies met spesiale toerusting is die eenvoudige visuele reaksie van jong volwassenes omtrent 190–250 ms, en op klank is dit gewoonlik effens vinniger as op lig. In blaaiertoetse is die waarde hoër weens vertraging in die skerm en invoer.",
      },
      {
        q: "Hoe vinnig is Formule 1-jaers in 'n reaksietyd-toets?",
        a: "Jaers se tye op die wegspringligte word dikwels as omtrent of onder 200 ms aangegee, maar hulle word met spesiale toerusting en by geoefende mense gemeet. Om jou uitslag uit 'n blaaiertoets, met die vertraging van 'n foon of muis, met hulle s'n te vergelyk, is nie regverdig nie.",
      },
      {
        q: "Hoekom is ek stadiger op my foon?",
        a: "'n Raakskerm en 'n slimfoon se skerm voeg vertraging by tussen die kleurverandering en die registrasie van jou tik. Die laagste waardes kry jy op 'n rekenaar met 'n muis met 'n kabel en 'n skerm met 'n hoë verversingstempo.",
      },
      {
        q: "Word 'n mens stadiger met ouderdom?",
        a: "Gemiddeld ja. Groot studies wys dat eenvoudige reaksie geleidelik stadiger word in die volwasse jare, duideliker op ouer ouderdom, en dat die verskil tussen mense groot is.",
      },
      {
        q: "Wat gebeur as ek te vroeg klik?",
        a: "Die poging tel nie en die rondte word oorgedoen. Die wagtyd voor die groen is lukraak (1,5 tot 4,5 sekondes), so dit betaal nie om te raai nie.",
      },
      {
        q: "Hoekom is 'n reaksie onder 0,1 sekonde 'n valse wegspring in atletiek?",
        a: "Volgens die reëls van atletiek is 'n reaksie op die wegspringskoot vinniger as 0,100 s 'n valse wegspring: daar word aanvaar dat 'n werklike reaksie op klank nie so vinnig kan wees nie, so die atleet het voor die skoot weggespring.",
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
      title: "Oefen jou reaksies elke dag",
      body: "Brainura het die speletjie “Refleks” en 22 ander kort speletjies vir geheue, konsentrasie en logika. Vyf minute per dag, geen advertensies nie.",
    },
    updated: U,
  },
  // ───────────────────────── Stroop-toets ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-toets",
    name: "Stroop-toets",
    blurb: "Kies die kleur van die letters, nie die woord nie. Meet jou Stroop-effek.",
    title: "Stroop-toets aanlyn: meet jou Stroop-effek",
    description:
      "Doen die Stroop-toets aanlyn: kies die kleur van die letters, nie die woord nie. Jou Stroop-effek in millisekondes en hoekom lees in die pad kom.",
    h1: "Stroop-toets aanlyn",
    lead:
      "'n Kleurwoord is in gekleurde letters geskryf. Klik op **die kleur van die letters**, nie op wat jy lees nie. Dit klink maklik, totdat die woord en die kleur bots.",
    sections: [
      {
        id: "hoe-werk-dit",
        h2: "Stroop-toets: so werk dit met woorde en kleure",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "woorde, een op 'n slag" },
              { value: "4", label: "kleure: rooi, groen, blou, geel" },
              { value: "½", label: "van die woorde pas by die kleur" },
            ],
          },
          {
            t: "p",
            text: "By die helfte van die woorde pas betekenis en kleur (**pas**), by die ander helfte nie (**pas nie**). Klik op die knoppie met die kleur van die letters of druk 1, 2, 3 of 4 op die sleutelbord.",
          },
          {
            t: "table",
            caption: "Jou uitslag",
            head: ["Waarde", "Betekenis"],
            rows: [
              ["Pas", "Gemiddelde tyd vir woorde wat pas"],
              ["Pas nie", "Gemiddelde tyd vir woorde wat nie pas nie"],
              ["**Stroop-effek**", "Die verskil: die prys van die steuring"],
              ["Akkuraatheid", "Persentasie regte antwoorde; net regte antwoorde tel in die tye"],
            ],
          },
        ],
      },
      {
        id: "voorbeeld",
        h2: "So lees jy jou uitslag: 'n voorbeeld",
        blocks: [
          {
            t: "table",
            caption: "Voorbeeld (versonne getalle)",
            head: ["Waarde", "Getal", "Betekenis"],
            rows: [
              ["Pas", "640 ms", "Vinnig: woord en kleur sê dieselfde"],
              ["Pas nie", "780 ms", "Stadiger: die woord kom in die pad"],
              ["**Stroop-effek**", "140 ms", "780 − 640: die prys van die steuring"],
              ["Akkuraatheid", "96%", "Feitlik foutloos: die tye is vergelykbaar"],
            ],
            note: "'n Versonne voorbeeld ter verduideliking. Jou waardes hang af van jou toestel, die tyd van die dag en moegheid: vergelyk net jou eie pogings.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Die toets meet nie intelligensie nie en diagnoseer niks nie. Dit wys net hoeveel outomatiese lees jou in juis hierdie taak steur.",
          },
        ],
      },
      {
        id: "stroop-effek",
        h2: "Hoekom dit so moeilik is: die Stroop-effek",
        blocks: [
          {
            t: "p",
            text: "Wie goed lees, lees outomaties: jy kan nie na 'n bekende woord kyk sonder om dit te lees nie. 'n Kleur benoem is daarenteen 'n bewuste stap. As die twee paaie na verskillende antwoorde lei, bots die gelese woord met die kleur wat jy moet noem, en dit kos tyd om die konflik op te los. Presies so voel dit wanneer die woord “ROOI” in blou letters geskryf is.",
          },
          {
            t: "table",
            head: ["Verklaring", "Idee"],
            rows: [
              ["**Verwerkingspoed**", "Woorde word vinniger verwerk as kleure en kom eerste aan"],
              ["**Outomatisme**", "Lees vra minder aandag as om 'n kleur te benoem en gebeur vanself"],
              ["**Moderne modelle**", "Kombineer albei idees: die sterker, beter geoefende pad steur totdat die aandag dit stop"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Die oorspronklike eksperiment van 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "woorde op elke kaart in Stroop se eksperiment" },
              { value: "≈ 74%", label: "meer tyd by konflik as by gekleurde vierkante" },
              { value: "≈ 400", label: "studies oor die effek in 'n oorsig van 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop het vergelyk hoe vinnig deelnemers die letterkleur benoem van woorde wat daarmee bots, en die kleur van gewone vierkante. Om die woorde hardop te lees, is daarenteen feitlik nie deur die letterkleur beïnvloed nie. Daardie **asimmetrie** is die kern van die effek: die outomatiese proses steur die beheerde een, nie andersom nie.",
          },
        ],
      },
      {
        id: "gebruik",
        h2: "Waarvoor word die Stroop-toets gebruik?",
        blocks: [
          {
            t: "p",
            text: "Die Stroop-taak isoleer die vermoë om 'n sterk gewoonte te onderdruk en het 'n standaardmaat geword vir **inhibisie**, een van die belangrikste uitvoerende funksies saam met werkgeheue en kognitiewe buigsaamheid. Weergawes word gebruik in navorsing oor:",
          },
          { t: "ul", items: ["aandag", "veroudering", "moegheid", "tweetaligheid"] },
          {
            t: "callout",
            kind: "warning",
            text: "Kundiges gebruik gestandaardiseerde weergawes van die toets as deel van 'n breër assessering. 'n Aanlyn toets assesseer niks nie, maar dit is 'n tasbare manier om te voel hoe jou aandag werk.",
          },
        ],
      },
      {
        id: "weergawes",
        h2: "Weergawes van die Stroop-taak",
        blocks: [
          {
            t: "table",
            head: ["Weergawe", "Taak"],
            rows: [
              ["**Emosioneel**", "Die kleur van emosioneel gelaaide woorde benoem; vertragings wys wat die aandag trek"],
              ["**Numeries**", "Die syfer kies wat groter lyk, wanneer die hoër getal kleiner gedruk is"],
              ["**Ruimtelik**", "Reageer op die rigting van 'n pyl of 'n woord soos “LINKS” op die verkeerde plek"],
              ["**Omgekeerd**", "Die woord lees en die kleur ignoreer: baie makliker, dieselfde asimmetrie as in die oorspronklike toets"],
            ],
          },
        ],
      },
      {
        id: "beter",
        h2: "So verbeter jy jou uitslag",
        blocks: [
          {
            t: "p",
            text: "Met oefening krimp die verskil tussen woorde wat pas en woorde wat nie pas nie gewoonlik. Twee truuks help baie mense:",
          },
          {
            t: "ul",
            items: [
              "**Maak jou blik sag**, sodat jy die kleurvlek sien en nie die woord nie.",
              "**Noem die kleur in jou kop** voordat die woord kans kry om “in te sluip”.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Spoed en akkuraatheid weeg teen mekaar op, so let op albei. 'n Klein effek met baie foute is nie die beste uitslag nie.",
          },
          {
            t: "p",
            text: "Probeer ook die [Schulte-tabel](/breintoetse/schulte-tabel) vir visuele soektog of die [reaksietyd-toets](/breintoetse/reaksietyd-toets) vir suiwer spoed. In die Brainura-app is “Stroop-toets” een van 23 kort speletjies, met vlakke wat by jou aanpas.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat is die Stroop-effek?",
        a: "Die vertraging wat ontstaan wanneer die betekenis van 'n woord bots met die kleur waarin dit geskryf is. Om die kleur van die woord “ROOI” in blou letters te benoem, neem langer en lei tot meer foute as 'n woord wat by sy kleur pas.",
      },
      {
        q: "Wat is 'n Stroop-toets?",
        a: "'n Taak waarin jy die letterkleur van kleurwoorde so vinnig as wat jy kan benoem of daarop klik, en die betekenis van die woorde ignoreer. Dit meet veral die vermoë om 'n outomatiese reaksie (lees) te onderdruk ten gunste van wat gevra word (die kleur benoem): inhibisie, een van die uitvoerende funksies.",
      },
      {
        q: "Wat is 'n goeie uitslag?",
        a: "Byna almal word stadiger by woorde wat nie pas nie, so 'n positiewe verskil is normaal. 'n Klein verskil met hoë akkuraatheid beteken jy hanteer die steuring goed. Die uitslae wissel taamlik tussen pogings: vergelyk 'n paar op dieselfde toestel.",
      },
      {
        q: "Wie het die Stroop-effek ontdek?",
        a: "Die Amerikaanse sielkundige John Ridley Stroop het die klassieke eksperimente in 1935 in sy doktorale proefskrif gepubliseer. Dat dit langer neem om kleure te benoem as om woorde te lees, was al bekend, maar Stroop het gewys hoeveel woorde wat met die kleur bots die benoeming vertraag.",
      },
      {
        q: "Is daar 'n Stroop-toets in Afrikaans?",
        a: "Ja, hierdie een: die woorde, knoppies en verduidelikings is in Afrikaans en die kleure is rooi, groen, blou en geel. Omdat groen en geel albei met G begin, gebruik die sleutelbord die syfers 1 tot 4 in plaas van die eerste letters.",
      },
      {
        q: "Kan ek die Stroop-toets doen as ek kleurblind is?",
        a: "Jy kan probeer, maar as dit moeilik is om tussen sommige van die vier kleure te onderskei, meet die uitslag jou kleursig en nie die Stroop-effek nie. Vir die veiligheid staan die kleurname op die knoppies.",
      },
      {
        q: "Is dit 'n mediese of diagnostiese toets?",
        a: "Nee. Kundiges gebruik gestandaardiseerde weergawes van die Stroop-taak as deel van 'n breër assessering. Hierdie aanlyn weergawe is vir pret en oefening, en die uitslag sê niks oor jou gesondheid nie.",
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
      title: "Speel die Stroop-toets elke dag",
      body: "Die speletjie “Stroop-toets” in Brainura word moeiliker teen jou eie tempo, en 22 ander kort speletjies vir geheue, konsentrasie en logika wag. Geen advertensies nie.",
    },
    updated: U,
  },

  // ───────────────────────── Schulte-tabel ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulte-tabel",
    name: "Schulte-tabel",
    blurb: "Vind die getalle van 1 tot 25 in volgorde. 'n Klassieke oefening vir aandag en visuele soektog.",
    title: "Schulte-tabel aanlyn: gratis aandagoefening",
    description:
      "Schulte-tabel aanlyn: vind die getalle in volgorde in tabelle van 3×3 tot 7×7 en meet jou tyd. Verduideliking, 'n weekplan en oefeninge vir periferiese visie.",
    h1: "Schulte-tabel aanlyn",
    lead:
      "Vind die getalle van 1 tot 25 in volgorde, so vinnig as wat jy kan: kies 'n tabel, tik op “Begin” en tik die getalle een vir een. Foute word getel, maar stop nie die klok nie.",
    sections: [
      {
        id: "wat-is-dit",
        h2: "Wat is 'n Schulte-tabel?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "die klassieke tabel, getalle 1 tot 25" },
              { value: "3×3 – 7×7", label: "die groottes op hierdie bladsy" },
              { value: "≈ 5 min.", label: "per dag is heeltemal genoeg" },
            ],
          },
          {
            t: "p",
            text: "'n Vierkant met getalle wat lukraak versprei is: die taak is om hulle in stygende volgorde te vind. Die tabel is vernoem na die Duitse psigiater Walter Schulte en was oorspronklik bedoel om aandag te monitor: hoe vinnig iemand aan die gang kom met die taak, of die tempo volgehou word en wanneer moegheid intree.",
          },
          {
            t: "p",
            text: "Vandag word die tabel meestal vir oefening gebruik: in spoedleeskursusse moet dit die oë leer om meer tegelyk raak te sien, en baie mense gebruik dit sommer as 'n kort opwarming vir die aandag voor werk of huiswerk.",
          },
        ],
      },
      {
        id: "stap-vir-stap",
        h2: "Schulte-tabel stap vir stap",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Kies 'n tabel", text: "Aan die begin is 3×3 of 4×4 genoeg; die klassieke een is 5×5." },
              { title: "Tik op “Begin”", text: "Die getalle verskyn en die tyd begin loop." },
              { title: "Tik in volgorde", text: "Eers 1, dan 2, 3 en so aan tot by die laaste. Gevonde getalle vervaag." },
              { title: "Sien jou uitslag", text: "By die laaste getal stop die klok en sien jy jou tyd en foute." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Oë op die middel",
            text: "In tabelle met 'n ewe sy (4×4, 6×6) merk 'n klein rooi kolletjie die middel, in onewe tabelle is dit die middelste blokkie. Hou jou oë daar en vind die volgende getal met jou periferiese visie, in plaas daarvan om die blokkies een vir een deur te gaan.",
          },
        ],
      },
      {
        id: "weekplan",
        h2: "So oefen jy: 'n eenvoudige weekplan",
        blocks: [
          {
            t: "table",
            head: ["Dag", "Wat jy doen", "Hoekom"],
            rows: [
              ["1–2", "Twee tot drie 4×4-tabelle sonder haas", "Vind die ritme: middel, blik, volgorde"],
              ["3–4", "Drie 5×5-tabelle", "Die klassieke formaat, jou eerste rekord"],
              ["5", "Een 5×5 en een 6×6", "Kyk of die vordering toevallig is"],
              ["6–7", "Drie tot vyf 5×5-tabelle wanneer dit jou pas", "Vergelyk oggende en aande"],
            ],
            note: "'n Voorbeeld, nie 'n reël nie: reëlmaat is belangriker as die aantal tabelle.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Algemene foute",
            text: "Tyd najaag ten koste van akkuraatheid, jou oë op elke getal vaspen in plaas daarvan om jou periferiese visie te gebruik, en aanhou wanneer moegheid jou uitslag reeds afdruk.",
          },
        ],
      },
      {
        id: "periferiese-visie",
        h2: "Periferiese visie: oefeninge om vinniger te word",
        blocks: [
          {
            t: "ul",
            items: [
              "**Ontspan jou blik.** Om van blokkie na blokkie te spring is stadig; 'n sagte blik op die middel help jou om getalle aan die kante raak te sien.",
              "**Kyk eers na die hele tabel.** Laat jou oë oor al die blokkies gly voordat jy na 1 soek: sommige posisies bly vanself vassit.",
              "**Hou 'n gelyke tempo.** Haas lei tot foute en soek na getalle wat jy reeds getik het. Akkuraatheid eerste, die spoed kom vanself.",
              "**Maak die tabel groter as dit maklik word.** As 5×5 vlot gaan, probeer 6×6 en 7×7.",
              "**Hou op terwyl jy nog verbeter.** Drie tot vyf tabelle is genoeg; as die tyd weer langer word, is dit 'n teken om op te hou.",
            ],
          },
          {
            t: "p",
            text: "As jy oefen om vinniger te lees, lees ook wat navorsing oor [spoedlees](/artikels/spoedlees) sê: periferiese visie het grense wat oefening nie verskuif nie.",
          },
        ],
      },
      {
        id: "rooi-swart",
        h2: "Gorbov se rooi-swart tabel en ander weergawes",
        blocks: [
          {
            t: "table",
            head: ["Weergawe", "So werk dit", "Wat dit byvoeg"],
            rows: [
              ["**Letters**", "Die alfabet in plaas van getalle", "'n Nuwe volgorde om in te soek"],
              ["**Agteruit**", "Van 25 af tot by 1", "Breek die gewoonte om vorentoe te tel"],
              ["**Rooi-swart tabel** (Gorbov-Schulte)", "Getalle in twee kleure: swart stygend, rooi dalend, om die beurt", "Die aandag tussen twee take skuif"],
            ],
          },
          {
            t: "p",
            text: "Gorbov se rooi-swart tabel word as baie moeiliker beskou as 'n gewone Schulte-tabel: jy hou twee tellings tegelyk dop, en dit is op sigself 'n oefening in buigsame aandag. Die weergawes maak sin wanneer die klassieke een maklik geword het.",
          },
        ],
      },
      {
        id: "voordele",
        h2: "Wat die oefening gee en wat nie",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Gee",
              items: ["Al hoe vinniger soektog na getalle in die tabel", "'n Kort, eerlike opwarming vir die aandag", "'n Manier om te sien hoe slaap en moegheid jou konsentrasie beïnvloed"],
            },
            bad: {
              title: "Gee nie (volgens huidige data)",
              items: ["Baie vinniger lees met dieselfde begrip", "Beter aandag in die daaglikse lewe, buite die tabel"],
            },
          },
          {
            t: "p",
            text: "'n Oorsig van leesnavorsing wys dat oogoefeninge jou nie baie vinniger laat lees sonder dat begrip verlore gaan nie. En 'n oorsig van navorsing oor breinoefening het bevind dat die vordering veral in die geoefende taak bly. Sien 'n Schulte-tabel dus as aandagoefening, nie as 'n kortpad na vinniger lees nie.",
          },
          {
            t: "cta",
            href: "/breintoetse/stroop-toets",
            title: "Nog 'n oefening vir die aandag",
            text: "Die Stroop-toets: kies die kleur van die letters, nie die woord nie, en voel hoe outomatiese lees in die pad kom.",
            button: "Na die toets",
          },
          {
            t: "p",
            text: "Suiwer spoed meet jy met die [reaksietyd-toets](/breintoetse/reaksietyd-toets).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Wat is 'n Schulte-tabel?",
        a: "'n Vierkantige tabel (klassiek 5×5) met die getalle 1 tot 25 in lukrake volgorde. Jy moet hulle in stygende volgorde vind en aanwys, so vinnig as wat jy kan. Die tabel word gebruik om aandag, visuele soektog en periferiese visie te oefen.",
      },
      {
        q: "Wat oefen 'n Schulte-tabel?",
        a: "Veral visuele soektog en volgehoue aandag: jy leer om die regte getal vinnig tussen soortgelykes raak te sien. Daar word dikwels gesê dat die tabel jou gesigsveld verbreed, maar oortuigende data daaroor ontbreek. Dit is eerliker om van oefening in juis hierdie taak te praat.",
      },
      {
        q: "Wat is 'n goeie tyd vir 'n 5×5-tabel?",
        a: "Vir aanlyn weergawes is daar geen gemeenskaplike norm nie: die tyd hang af van die toestel, die grootte van die tabel en hoe jy tik. In die eerste rondtes verbeter die uitslag gewoonlik vinnig, so kyk na jou eie rekord eerder as na ander s'n.",
      },
      {
        q: "Hoeveel moet jy per dag oefen?",
        a: "'n Paar tabelle, omtrent 5 minute per dag, is genoeg. Kort, gereelde sessies werk beter as een lang een, en wanneer moegheid intree, hou die tyd op verbeter.",
      },
      {
        q: "Help 'n Schulte-tabel met spoedlees?",
        a: "In spoedleeskursusse word dit gebruik sodat die oë meer tegelyk raaksien. Leeskundiges is skepties: die tabel op sigself maak lees nie vinniger met dieselfde begrip nie. Dit is aandagoefening, nie 'n kortpad na vinnige lees nie.",
      },
      {
        q: "Moet jy jou oë beweeg of jou blik op die middel hou?",
        a: "Die klassieke raad is om jou oë naby die middel te hou en die getalle met jou periferiese visie te vind. Begin met vrye soek en probeer 'n vaste blik op die middel wanneer jy vinniger word.",
      },
      {
        q: "Wat is 'n rooi-swart tabel?",
        a: "'n Moeiliker weergawe (Gorbov-Schulte-tabel) met getalle in twee kleure. Jy wys om die beurt die swart getalle in stygende volgorde en die rooi getalle in dalende volgorde aan, en wissel dus voortdurend tussen twee take.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulte-tabelle elke dag, in jou sak",
      body: "Die speletjie “Schulte-tabelle” in Brainura groei vlak vir vlak saam met jou, saam met 22 ander kort speletjies vir geheue, konsentrasie en logika. Geen advertensies nie.",
    },
    updated: U,
  },
];
