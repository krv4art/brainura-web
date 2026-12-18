// Azərbaycanca test səhifələri (az.brainura.app, 18.12.2026, sahibin qərarı: «under ключ», digər dillərlə eyni dəst).
// Nüvələr — docs/growth/seo/pages/tests/<key>.az.md, vəziyyət — STATUS_az.md (tətbiq deposu).
// Axtarış həcmləri: Google Keyword Planner, Azərbaycan, dil filtri olmadan, 01.12.2026 (semantics_az.md).
// Faktlar və mənbələr EN ilə eynidir. Müraciət «siz» (tətbiqdəki kimi), dırnaq «…», faiz işarəsi sonda (50%).
// Oxu sürəti testi yoxdur: IReST-də Azərbaycan dili üçün norma yoxdur.

import type { TestPageContent } from "./index";

const U = "2026-12-18";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

/** Azərbaycanca ünvanlar (mətn daxilindəki keçidlər üçün). */
const P = {
  stroop: "/testler/stroop-testi",
  schulte: "/testler/sulte-cedveli",
  reaction: "/testler/reaksiya-testi",
  speedReading: "/meqaleler/suretli-oxu",
  memoryArticle: "/meqaleler/yaddasi-guclendirmek",
  workingMemory: "/meqaleler/isci-yaddas",
};

export const AZ_TESTS: TestPageContent[] = [
  // ───────────────────────── Yaddaş testi ─────────────────────────
  {
    key: "memory-test",
    slug: "yaddas-testi",
    name: "Yaddaş testi",
    blurb: "Rəqəmləri düz, tərsinə və ya cədvəldəki ardıcıllığı təkrarlayın. Yaddaş həcminizi öyrənin.",
    title: "Yaddaş testi onlayn: qısamüddətli və işçi yaddaş",
    description:
      "Pulsuz onlayn yaddaş testi: rəqəmləri düz və ya tərsinə, yaxud cədvəldəki xanaları yadda saxlayın və qısamüddətli yaddaşınızın həcmini öyrənin. Nəticə dərhal.",
    h1: "Onlayn yaddaş testi",
    lead:
      "Yaddaşınızda neçə rəqəm saxlaya bilirsiniz? Bu yaddaş testi bir ardıcıllıq göstərir, siz onu təkrarlayırsınız, növbəti isə daha uzun olur. Rejimi seçin: düz rəqəmlər, tərsinə rəqəmlər (işçi yaddaş testi) və ya cədvəldə xanalar ardıcıllığı.",
    sections: [
      {
        id: "ne-olcur",
        h2: "Bu yaddaş testi nəyi ölçür?",
        blocks: [
          {
            t: "p",
            text: "Test **yaddaş həcminizi** ölçür: gördükdən dərhal sonra səhvsiz təkrarlaya bildiyiniz ən uzun ardıcıllıq. Belə tapşırıqlar psixologiyanın ən qədimlərindəndir: rəqəmlərin təkrarı bir çox standart koqnitiv testin hissəsidir, cədvəl variantı isə Korsi blokları testinin ideyasını izləyir.",
          },
          {
            t: "table",
            head: ["Rejim", "Nəyi yoxlayır", "Böyüklərdə tipik həcm"],
            rows: [
              ["**Rəqəmlər**", "Qısamüddətli yaddaş: rəqəmləri saxlamaq və təkrarlamaq", "təxminən 6–8 rəqəm"],
              ["**Tərsinə rəqəmlər**", "İşçi yaddaş: saxlamaq və tərsinə çevirmək", "təxminən 4–6 rəqəm"],
              ["**Xanalar ardıcıllığı**", "Vizual yaddaş: yerlər və onların sırası", "təxminən 5–7 xana"],
            ],
          },
        ],
      },
      {
        id: "gedisat",
        h2: "Test necə keçir?",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Rejimi seçin", text: "Rəqəmlər, tərsinə rəqəmlər və ya cədvəl; sonra «Başla» düyməsini basın." },
              { title: "Baxın", text: "Rəqəmlər bir-bir görünür; cədvəldə xanalar bir-birinin ardınca yanır." },
              { title: "Təkrarlayın", text: "Rəqəmləri yazın (tərs rejimdə — tərsinə) və ya xanalara eyni ardıcıllıqla toxunun." },
              { title: "Daha uzun", text: "Hər düzgün cavab bir element əlavə edir. Səhv etdiniz? Eyni uzunluqda ikinci cəhdiniz var." },
              { title: "Həcminiz", text: "Ardıcıl iki səhv testi bitirir. Nəticə — səhvsiz təkrarladığınız ən uzun ardıcıllıqdır." },
            ],
          },
        ],
      },
      {
        id: "netice",
        h2: "Nəticəniz nə deməkdir?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Millerin düz rəqəmlər üçün klassik qiyməti" },
              { value: "3–5", label: "eyni anda vahid — sonrakı tədqiqatlara görə" },
              { value: "5–6", label: "sağlam böyüklərdə Korsi testində blok" },
            ],
          },
          {
            t: "p",
            text: "Onilliklər boyu Corc Millerin «yeddi üstəgəl-çıxı iki» qaydası əsas istinad nöqtəsi idi və böyüklərin çoxu həqiqətən 6–8 rəqəmi düz təkrarlayır. Sonrakı tədqiqatlar göstərdi ki, real hədd **3–5 vahidə** daha yaxındır: yeddiyə çatırıq, çünki rəqəmləri içimizdə təkrarlayır və qruplaşdırırıq. Telefon nömrəsini «050 – 123 – 45 – 67» kimi hissələrə bölüb yadda saxlamaq məhz budur.",
          },
          {
            t: "p",
            text: "Tərs həcm adətən bir-üç element qısadır: çevirmək həcmin bir hissəsini aparır. Cədvəldəki vizual həcm rəqəmlərinkindən bir qədər kiçikdir.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Onlayn nəticələr laboratoriyadakından çox dəyişir: diqqəti yayındıran şeylər, ekranın ölçüsü və yazma üsulu rol oynayır. Ən faydalısı öz meyllərinizdir — məsələn, səhər və ya yaxşı yuxudan sonra nəticənin daha yaxşı olub-olmadığı.",
          },
        ],
      },
      {
        id: "qisamuddetli",
        h2: "Qısamüddətli yaddaş: uzun ardıcıllığı necə yadda saxlamalı?",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Qruplaşdırın", text: "Rəqəmləri göründükcə iki-iki və ya üç-üç birləşdirin. Altı rəqəm üç ikirəqəmli ədədə çevrilir — telefon nömrəsindəki kimi." },
              { title: "İçinizdə təkrarlayın", text: "Ritmlə içinizdə təkrar etmək ardıcıllığı cavab verənə qədər təzə saxlayır." },
              { title: "Cədvəldə fiqur görün", text: "Ayrı-ayrı xanalar əvəzinə onların çəkdiyi yolu izləyin: xətt, ziqzaq, künc." },
              { title: "Tərsinə: dərhal çevirin", text: "Hər yeni rəqəmi əlinizdəkilərin önünə qoyun: sonda tərs sıra hazır olur." },
            ],
          },
          {
            t: "p",
            text: "Qısamüddətli yaddaşla [işçi yaddaş](" + P.workingMemory + ") arasındakı fərqi ayrıca məqalədə izah edirik.",
          },
        ],
      },
      {
        id: "inkisaf",
        h2: "Yaddaş həcmini artırmaq olarmı?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "rəqəm: 200 saatdan çox məşqdən sonra bir tələbənin həcmi" },
              { value: "≈ 6", label: "hərf: hərf həcmi dəyişmədi" },
            ],
          },
          {
            t: "p",
            text: "Məşhur bir tədqiqatda tələbə rəqəm qruplarını yaxşı bildiyi qaçış nəticələrinə çevirirdi. Rəqəm həcmi kəskin artdı, hərf həcmi isə olduğu kimi qaldı. Beyin məşqləri üzrə tədqiqatlarda da eyni mənzərə görünür: irəliləyiş realdır, **amma əsasən məşq etdiyiniz şeylə məhdudlaşır**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Fotoqrafik yaddaşı ölçən test var.",
                fact: "Böyüklərdə həqiqi fotoqrafik yaddaşa dair inandırıcı məlumat demək olar ki, yoxdur. Fenomenal yaddaşı olan insanlar demək olar ki, həmişə öyrənilmiş texnikalardan istifadə edir.",
              },
            ],
          },
          {
            t: "p",
            text: "Diqqət üçün [Şulte cədvəlini](" + P.schulte + ") sınaya bilərsiniz; diqqəti yayındıran şeylərə nə qədər davamlı olduğunuzu [Stroop testi](" + P.stroop + ") göstərir. Yaddaşa həqiqətən nəyin kömək etdiyini [yaddaşı gücləndirmək](" + P.memoryArticle + ") haqqında məqalədə oxuyun.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Yaddaş testində yaxşı nəticə nədir?",
        a: "Böyüklərin çoxu 6–8 rəqəmi düz, 4–6 rəqəmi tərsinə təkrarlayır. Cədvəldə adətən 5–7 xana. Nəticə yuxudan, stresdən və diqqətdən asılıdır: testi bir neçə dəfə keçin və bir cəhdə deyil, adi səviyyənizə baxın.",
      },
      {
        q: "Qısamüddətli yaddaşla işçi yaddaş arasında fərq nədir?",
        a: "Qısamüddətli yaddaş məlumatı bir neçə saniyə saxlayır — məsələn, indicə eşitdiyiniz telefon nömrəsini. İşçi yaddaş isə onunla işləməyə də imkan verir: tərsinə çevirmək, əlaqələndirmək, hesablamaq. Rəqəmləri düz təkrarlamaq qısamüddətli yaddaşdır, tərsinə təkrarlamaq — işçi yaddaş.",
      },
      {
        q: "Vizual yaddaş testi də var?",
        a: "Bəli: «Xanalar ardıcıllığı» rejimi vizual yaddaşı ölçür. Xanalar bir-bir yanır, siz də onlara eyni ardıcıllıqla toxunursunuz. Bu, rəqəmlərdən fərqli olaraq görmə-məkan yaddaşına əsaslanır.",
      },
      {
        q: "Bu, demensiya testidir?",
        a: "Xeyr. Bu, maraq və məşq üçün qısa tapşırıqdır, tibbi test deyil; bir gündəki zəif nəticə demək olar ki, heç nə demir. Özünüzdə və ya yaxınınızda yaddaş dəyişikliklərindən narahatsınızsa, həkimə müraciət edin: bunun üçün etibarlılığı sübut olunmuş vasitələr var.",
      },
      {
        q: "Fotoqrafik yaddaş testi varmı?",
        a: "Əslində yox: böyüklərdə həqiqi fotoqrafik yaddaşın sübutu demək olar ki, yoxdur. Təsvirlərin çox canlı xatırlanması (eydetik yaddaş) az sayda uşaqda təsvir olunub, böyüklərdə praktiki olaraq rast gəlinmir. Fenomenal yaddaşı olanlar «başdakı kameraya» yox, öyrənilmiş texnikalara arxalanır.",
      },
      {
        q: "Yaddaş həcmimi artıra bilərəmmi?",
        a: "Məşq və strategiya ilə — bəli, amma əsasən məşq etdiyiniz material üçün. Məşhur tədqiqatda bir tələbə rəqəmləri tanış qaçış nəticələrinə qruplaşdıraraq 200 saatdan çox vaxtda rəqəm həcmini təxminən 7-dən 80-ə çatdırdı; hərf yaddaşı isə adi 6 səviyyəsində qaldı.",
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
      title: "Gündə bir neçə dəqiqə yaddaş məşqi",
      body: "Brainura tətbiqində sizinlə birlikdə çətinləşən «Cütünü tap» və «Yaddaş matrisi» kimi yaddaş oyunları, həmçinin diqqət, sürət və məntiq üçün daha 25 qısa oyun var. Reklamsız.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop testi ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-testi",
    name: "Stroop testi",
    blurb: "Sözü deyil, mürəkkəbin rəngini seçin. Stroop effektinizi ölçün.",
    title: "Stroop testi onlayn: Stroop effektinizi ölçün",
    description:
      "Stroop testini onlayn keçin: sözü deyil, mürəkkəbin rəngini seçin. Stroop effektiniz millisaniyələrlə və oxumağın niyə mane olduğu.",
    h1: "Onlayn Stroop testi",
    lead:
      "Ekranda rəngli mürəkkəblə rəng adı görünür. Oxuduğunuz sözə yox, **mürəkkəbin rənginə** klikləyin. Bu Stroop testi asan görünür — ta ki söz və rəng bir-birinə zidd olana qədər.",
    sections: [
      {
        id: "nece-isleyir",
        h2: "Stroop testi necə işləyir: sözlər və rənglər",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "söz, bir-bir" },
              { value: "4", label: "rəng: qırmızı, yaşıl, göy, sarı" },
              { value: "½", label: "sözlərin rəngi mənası ilə uyğundur" },
            ],
          },
          {
            t: "p",
            text: "Sözlərin yarısında məna və rəng eynidir (**uyğun**), digər yarısında — yox (**uyğunsuz**). Mürəkkəbin rənginə uyğun düyməni basın və ya klaviaturada Q, Y, G, S hərflərindən birini basın.",
          },
          {
            t: "table",
            caption: "Nəticəniz",
            head: ["Göstərici", "Mənası"],
            rows: [
              ["Uyğun", "Uyğun sözlərdə orta vaxt"],
              ["Uyğunsuz", "Uyğunsuz sözlərdə orta vaxt"],
              ["**Stroop effekti**", "Aradakı fərq: interferensiyanın qiyməti"],
              ["Dəqiqlik", "Düzgün cavabların payı; vaxt yalnız düzgün cavablardan hesablanır"],
            ],
          },
        ],
      },
      {
        id: "numune",
        h2: "Nəticəni necə oxumalı: nümunə",
        blocks: [
          {
            t: "table",
            caption: "Nümunə (uydurma rəqəmlər)",
            head: ["Göstərici", "Rəqəm", "Mənası"],
            rows: [
              ["Uyğun", "640 ms", "Sürətli: söz və rəng eyni şeyi deyir"],
              ["Uyğunsuz", "780 ms", "Daha yavaş: söz mane olur"],
              ["**Stroop effekti**", "140 ms", "780 − 640: interferensiyanın qiyməti"],
              ["Dəqiqlik", "96%", "Demək olar ki, səhvsiz: vaxtları müqayisə etmək olar"],
            ],
            note: "İzah üçün uydurulmuş nümunədir. Sizin göstəriciləriniz cihazdan, günün vaxtından və yorğunluqdan asılıdır: yalnız öz cəhdlərinizi müqayisə edin.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Test intellekti ölçmür və diaqnoz qoymur. O, yalnız bu tapşırıqda avtomatik oxumanın sizə nə qədər mane olduğunu göstərir.",
          },
        ],
      },
      {
        id: "stroop-effekti",
        h2: "Niyə bu qədər çətindir: Stroop effekti",
        blocks: [
          {
            t: "p",
            text: "Yaxşı oxuyan insan avtomatik oxuyur: tanış sözə onu oxumadan baxa bilmirsiniz. Rəngi adlandırmaq isə şüurlu addımdır. Hər iki yol fərqli cavaba aparanda oxunan söz deməli olduğunuz rənglə toqquşur, bu toqquşmanı həll etmək isə vaxt aparır. Göy mürəkkəblə yazılmış «QIRMIZI» sözünü görəndə baş verən məhz budur.",
          },
          {
            t: "table",
            head: ["İzah", "İdeya"],
            rows: [
              ["**Emal sürəti**", "Sözlər rənglərdən daha sürətli emal olunur və birinci çatır"],
              ["**Avtomatiklik**", "Oxumaq rəngi adlandırmaqdan az diqqət tələb edir və özbaşına baş verir"],
              ["**Müasir modellər**", "Hər iki ideyanı birləşdirir: daha güclü, daha çox məşq olunmuş yol diqqət onu saxlayana qədər müdaxilə edir"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "1935-ci ilin orijinal təcrübəsi",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "Stroopun təcrübəsində hər kartda söz" },
              { value: "≈ 74%", label: "rəngli kvadratlarla müqayisədə ziddiyyətdə əlavə vaxt" },
              { value: "≈ 400", label: "1991-ci il icmalında tədqiqat" },
            ],
          },
          {
            t: "p",
            text: "Con Ridli Stroop iştirakçıların ziddiyyətli sözlərin mürəkkəb rəngini nə qədər tez adlandırdığını sadə rəngli kvadratların rəngini adlandırma sürəti ilə müqayisə etdi. Sözləri ucadan oxumaq isə mürəkkəbin rəngindən demək olar ki, təsirlənmirdi. Effektin mahiyyəti bu **asimmetriyadadır**: avtomatik proses nəzarət olunanı pozur, əksinə yox.",
          },
        ],
      },
      {
        id: "ne-olcur",
        h2: "Stroop testi nəyi ölçür?",
        blocks: [
          {
            t: "p",
            text: "Stroop tapşırığı güclü vərdişi saxlamaq bacarığını ayırır və **tormozlanmanın** (inhibisiyanın) standart ölçüsünə çevrilib. Tormozlanma işçi yaddaş və koqnitiv çeviklik ilə birlikdə əsas icraedici funksiyalardan biridir. Tapşırığın variantları bu sahələrdəki tədqiqatlarda istifadə olunur:",
          },
          { t: "ul", items: ["diqqət", "yaşlanma", "yorğunluq", "ikidillilik"] },
          {
            t: "callout",
            kind: "warning",
            text: "Mütəxəssislər daha geniş müayinənin bir hissəsi kimi standartlaşdırılmış versiyalardan və çap kartlarından istifadə edir. Onlayn test heç nəyi qiymətləndirmir, amma diqqətinizin necə işlədiyini hiss etməyin əyani üsuludur.",
          },
        ],
      },
      {
        id: "variantlar",
        h2: "Stroop tapşırığının variantları",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Tapşırıq"],
            rows: [
              ["**Emosional**", "Emosional yüklü sözlərin rəngini adlandırmaq; ləngimələr diqqəti nəyin çəkdiyini göstərir"],
              ["**Rəqəmsal**", "Böyük ədəd kiçik şriftlə yazılanda fiziki olaraq ən böyük rəqəmi seçmək"],
              ["**Məkan**", "Oxun istiqamətinə və ya səhv tərəfdə duran «SOL» kimi sözə reaksiya vermək"],
              ["**Tərs**", "Sözü oxuyub rəngə məhəl qoymamaq: xeyli asandır — orijinaldakı asimmetriyanın özü"],
            ],
          },
        ],
      },
      {
        id: "yaxsilasdirmaq",
        h2: "Nəticəni necə yaxşılaşdırmalı?",
        blocks: [
          {
            t: "p",
            text: "Məşqlə uyğun və uyğunsuz sözlər arasındakı fərq adətən azalır. İki fənd çoxlarına kömək edir:",
          },
          {
            t: "ul",
            items: [
              "**Baxışınızı yumşaldın** ki, sözü yox, rəng ləkəsini görəsiniz.",
              "**Rəngi içinizdə deyin** — söz şüura «sızmamışdan» əvvəl.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Sürət və dəqiqlik bir-birinin əvəzinədir, hər ikisinə baxın. Çox səhvlə gələn kiçik effekt ən yaxşı nəticə deyil.",
          },
          {
            t: "p",
            text: "Vizual axtarış üçün [Şulte cədvəlini](" + P.schulte + "), təmiz sürət üçün [reaksiya testini](" + P.reaction + ") də sınayın. Brainura tətbiqində «Stroop testi» səviyyəsi sizə uyğunlaşan 27 qısa oyundan biridir.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Stroop effekti nədir?",
        a: "Sözün mənası ilə onun yazıldığı rəng zidd olanda yaranan ləngimədir. Göy mürəkkəblə yazılmış «QIRMIZI» sözünün rəngini adlandırmaq rəngi ilə uyğun gələn sözə nisbətən daha çox vaxt aparır və daha tez-tez səhvə yol açır.",
      },
      {
        q: "Stroop testi nədir?",
        a: "Rəng adlarının mənasına məhəl qoymadan mürəkkəbin rəngini mümkün qədər tez adlandırdığınız və ya kliklədiyiniz tapşırıqdır. Əsasən avtomatik reaksiyanı (oxumağı) saxlayıb tələb olunana (rəngi adlandırmağa) yer açmaq bacarığını, yəni icraedici funksiyalardan biri olan tormozlanmanı ölçür.",
      },
      {
        q: "Stroop testi nəyi ölçür?",
        a: "Seçici diqqəti və tormozlanmanı: lazım olana fokuslanıb avtomatik oxumağı nə qədər yaxşı saxladığınızı. Nəticə interferensiyanın qiymətidir — uyğunsuz və uyğun sözlərdəki vaxt fərqi.",
      },
      {
        q: "Yaxşı nəticə nədir?",
        a: "Demək olar ki, hər kəs uyğunsuz sözlərdə yavaşlayır, ona görə də müsbət fərq normaldır. Yüksək dəqiqliklə kiçik fərq interferensiyanın öhdəsindən yaxşı gəldiyinizi göstərir. Nəticələr cəhddən cəhdə xeyli dəyişir: eyni cihazda bir neçəsini müqayisə edin.",
      },
      {
        q: "Stroop effektini kim kəşf edib?",
        a: "Amerikalı psixoloq Con Ridli Stroop klassik təcrübələrini 1935-ci ildə doktorluq dissertasiyasında dərc etdi. Rəngi adlandırmağın sözü oxumaqdan yavaş olduğu əvvəldən məlum idi; Stroop isə ziddiyyətli sözlərin rəngi adlandırmağı nə qədər yavaşlatdığını göstərdi.",
      },
      {
        q: "Rəngləri ayırd etməkdə çətinlik çəkirəmsə, Stroop testini keçə bilərəmmi?",
        a: "Cəhd edə bilərsiniz, amma dörd rəngdən bəzilərini ayırd etmək çətindirsə, nəticə Stroop effektini deyil, rəng görmənizi ölçəcək. Kömək üçün düymələrdə rəng adları yazılıb.",
      },
      {
        q: "Bu, tibbi və ya diaqnostik testdir?",
        a: "Xeyr. Mütəxəssislər Stroop tapşırığının standartlaşdırılmış versiyalarından daha geniş müayinənin bir hissəsi kimi istifadə edir. Bu onlayn versiya maraq və məşq üçündür; nəticə sağlamlığınız haqqında heç nə demir.",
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
      title: "Stroop testini hər gün oynayın",
      body: "Brainura tətbiqindəki «Stroop testi» oyunu sizinlə birlikdə çətinləşir; yaddaş, diqqət və məntiq üçün daha 26 qısa oyun da sizi gözləyir. Reklamsız.",
    },
    updated: U,
  },

  // ───────────────────────── Reaksiya testi ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reaksiya-testi",
    name: "Reaksiya testi",
    blurb: "Sahə yaşıla dönən kimi toxunun. Beş cəhd, millisaniyələrlə orta reaksiya vaxtınız.",
    title: "Reaksiya testi onlayn: reaksiya vaxtınızı ölçün",
    description:
      "Pulsuz onlayn reaksiya testi: sahə yaşıla dönən kimi klikləyin və reaksiya vaxtınızı millisaniyələrlə ölçün. Norma nə qədərdir və nədən asılıdır?",
    h1: "Onlayn reaksiya testi",
    lead:
      "Sahənin yaşıla dönməsini gözləyin, sonra mümkün qədər tez klikləyin (və ya ekrana toxunun, yaxud boşluq düyməsini basın). Beş cəhddən sonra bu reaksiya testi orta reaksiya vaxtınızı millisaniyələrlə göstərir. Pulsuzdur, qeydiyyat lazım deyil.",
    sections: [
      {
        id: "nece-isleyir",
        h2: "Reaksiya testi necə işləyir?",
        blocks: [
          { t: "p", text: "Bu, **sadə reaksiya** testidir: bir siqnal, bir cavab." },
          {
            t: "steps",
            items: [
              { title: "Başlayın", text: "Sahəyə klikləyin: o, qırmızıya dönür." },
              { title: "Gözləyin", text: "1,5–4,5 saniyə: anı təxmin edə bilməzsiniz." },
              { title: "Yaşılda klikləyin", text: "Vaxt sahə yaşıla dönən anda başlayır və klik, toxunuş və ya düymə ilə dayanır." },
              { title: "Beş dəfə", text: "Hər nəticəni, ən sürətli və ən yavaş cəhdi və ortalamanı görəcəksiniz." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Ədalətli nəticə üçün ayrı-ayrı kliklərə deyil, **ortalamaya** baxın: bir uğurlu klik heç nə demir, ardıcıl beş cəhd isə təsadüfü tarazlayır. Ən yaxşı ortalamanız bu brauzerdə saxlanılır.",
          },
        ],
      },
      {
        id: "norma",
        h2: "İnsanın reaksiya vaxtı: norma nədir?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "işığa, laboratoriyada" },
              { value: "≈ 160 ms", label: "səsə, laboratoriyada" },
              { value: "250–350 ms", label: "brauzer testlərində tipik" },
            ],
          },
          {
            t: "p",
            text: "İnsanın reaksiya vaxtı 150 ildən çoxdur ölçülür. Laboratoriya tədqiqatlarını ümumiləşdirən icmallar universitet tələbələri üçün işığa təxminən 190 ms, səsə təxminən 160 ms göstərir; bu rəqəmlər demək olar ki, gecikmə əlavə etməyən cihazlarla ölçülüb.",
          },
          {
            t: "p",
            text: "Onlayn test həmişə daha çox göstərir. 60 Hz ekran yeni təsviri yalnız hər 16,7 ms-də bir çəkir, brauzerin yaşılı göstərməsi vaxt aparır; siçan, klaviatura və xüsusilə sensor ekran da öz gecikməsini əlavə edir. Eyni insanda iki cihaz arasındakı fərq 30–60 ms ola bilər.",
          },
          {
            t: "table",
            head: ["Bu testdə orta nəticə", "Adətən nə deməkdir"],
            rows: [
              ["200 ms-dən az", "Çox sürətli və ya çox sürətli avadanlıq (naqilli siçan, yüksək tezlikli ekran)"],
              ["200–250 ms", "Sürətli reaksiya"],
              ["250–350 ms", "Brauzer testləri üçün adi diapazon"],
              ["350 ms-dən çox", "Adi haldan yavaş: çox vaxt telefon, yorğunluq və ya diqqətin yayınması"],
            ],
            note: "Bu, istiqamət üçündür, norma deyil. Test tibbi müayinəni əvəz etmir: nəticə sağlamlığınız haqqında heç nə demir.",
          },
        ],
      },
      {
        id: "isiq-ses",
        h2: "İşıq yoxsa səs: nəyə daha tez reaksiya veririk?",
        blocks: [
          {
            t: "p",
            text: "Səsə işıqdan daha tez reaksiya veririk: laboratoriyada təxminən 160 ms-ə qarşı 190 ms. Ona görə də səs siqnalı ilə test həmişə vizual testdən daha yaxşı rəqəmlər verir və fərqli testlərin nəticələrini birbaşa müqayisə etmək olmaz.",
          },
          {
            t: "p",
            text: "Burada siqnal vizualdır: sahənin rəngi dəyişir. Yəni ekran, baxış məsafəsi və otaqdakı işıq da nəticəyə təsir edir.",
          },
        ],
      },
      {
        id: "amiller",
        h2: "Reaksiya vaxtına nə təsir edir?",
        blocks: [
          {
            t: "table",
            head: ["Amil", "Təsiri"],
            rows: [
              ["**Yuxu**", "Yuxusuzluq reaksiyanı etibarlı şəkildə yavaşladır, qeyri-sabit edir və diqqətdə boşluqlar yaradır."],
              ["**Yaş**", "Böyük Britaniyada minlərlə böyüyün təhlili sadə reaksiyanın yaşla tədricən uzandığını və insanlar arasındakı fərqlərin artdığını göstərdi."],
              ["**Diqqət**", "Fikrin yayınması, titrəyən telefon və ya uzun seriya millisaniyələrə başa gəlir."],
              ["**İsinmə**", "Seriyanın ilk cəhdləri adətən ən yavaş olur."],
              ["**Cihaz**", "Ekranın yenilənmə tezliyi, daxiletmə gecikməsi və brauzerin yüklənməsi."],
            ],
          },
        ],
      },
      {
        id: "sade-secimli",
        h2: "Sadə və seçimli reaksiya: reaksiya testlərinin növləri",
        blocks: [
          {
            t: "table",
            head: ["Tapşırıq", "Beyin nə etməlidir", "Nümunə"],
            rows: [
              ["**Sadə**", "Bir siqnalı görmək və bir cavab vermək", "Bu test"],
              ["**Seçimli**", "Bir neçə cavabdan birini seçmək: variant artdıqca qərar vaxtı uzanır (Hik qanunu, 1952)", "Hər rəng üçün ayrı düymə"],
              ["**İnterferensiyalı**", "Üstəlik avtomatik, səhv reaksiyanı saxlamaq", "[Stroop testi](" + P.stroop + ")"],
            ],
          },
        ],
      },
      {
        id: "edaletli-netice",
        h2: "Ədalətli nəticə üçün məsləhətlər",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Hazır olun", text: "Barmağınızı siçanın düyməsinə, sensor panelə və ya boşluq düyməsinə qoyun." },
              { title: "Kompüteri yüngülləşdirin", text: "Ağır tabları bağlayın və noutbukda enerji qənaətini söndürün." },
              { title: "İsinin", text: "Bir sınaq seriyası edin, yalnız sonrakı iki-üç seriyanı sayın." },
              { title: "Ədalətli müqayisə edin", text: "Yalnız eyni cihazdakı öz əvvəlki nəticələrinizlə." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Bəs sükan arxasında reaksiya vaxtı?",
            text: "Əyləc məsafəsi hesablananda reaksiya vaxtı adətən təxminən bir saniyə götürülür. Bu, bu testdəki 250 ms ilə ziddiyyət təşkil etmir: sükan arxasında gözlənilməz təhlükəni əvvəlcə görmək, tanımaq, əyləcə basmağa qərar vermək və ayağı pedala aparmaq lazımdır. Burada isə barmağınız hazır vəziyyətdə bildiyiniz bir siqnalı gözləyir.",
          },
        ],
      },
      {
        id: "inkisaf",
        h2: "Reaksiyanı inkişaf etdirmək olarmı?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Oyunda reaksiyasını məşq etdirən hər kəs hər şeydə sürətlənir.",
                fact: "Məşq etdiyiniz tapşırıqda sürətlənirsiniz. Bunun çox fərqli gündəlik bacarıqlara keçdiyinə dair sübut xeyli azdır.",
              },
            ],
          },
          {
            t: "p",
            text: "Sürətli reaksiyanın etibarlı əsası yuxu, müntəzəm hərəkət və diqqəti yayındıran şeylərin azlığıdır. Belə çağırışları sevirsinizsə, Brainura tətbiqində «Refleks» oyunu və yaddaş, diqqət, sürət və məntiq üçün daha 26 qısa oyun var; çətinlik sizə uyğunlaşır.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Yaxşı reaksiya vaxtı neçə ms-dir?",
        a: "Belə brauzer testində 250 ms-dən az orta nəticə sürətli sayılır, çox insan isə 250–350 ms arasındadır. Cihaz öz gecikməsini əlavə etdiyi üçün bu rəqəm ən çox eyni ekran və eyni siçanla öz nəticələrinizi müqayisə etməyə yarayır.",
      },
      {
        q: "İnsanın orta reaksiya vaxtı nə qədərdir?",
        a: "Xüsusi cihazlarla laboratoriya tədqiqatlarında gənc böyüklərin sadə vizual reaksiyası təxminən 190–250 ms-dir; səsə reaksiya adətən işığa reaksiyadan bir qədər sürətlidir. Brauzer testlərində ekran və daxiletmə gecikməsi səbəbindən rəqəm daha yüksəkdir.",
      },
      {
        q: "Reaksiya vaxtı ilə reaksiya sürəti eyni şeydir?",
        a: "Gündəlik danışıqda bəli: hər ikisi siqnaldan cavaba qədər keçən vaxtı bildirir. Amma «reaksiya sürəti» kimyada da işlənir — orada kimyəvi reaksiyanın nə qədər tez getdiyi nəzərdə tutulur. Bu səhifə yalnız insanın siqnala nə qədər tez cavab verdiyini ölçür.",
      },
      {
        q: "Telefonda reaksiyam niyə yavaşdır?",
        a: "Smartfonun sensor ekranı və displeyi rəngin dəyişməsi ilə toxunuşun qeydə alınması arasına gecikmə əlavə edir. Ən aşağı rəqəmlər naqilli siçan və yüksək tezlikli monitorlu kompüterdə alınır.",
      },
      {
        q: "Yaşla yavaşlayırıqmı?",
        a: "Orta hesabla bəli. Böyük tədqiqatlar göstərir ki, sadə reaksiya yetkinlik dövründə tədricən uzanır, ahıl yaşda bu daha nəzərəçarpandır, insanlar arasındakı fərqlər isə böyükdür.",
      },
      {
        q: "Bu, tibbi refleks testidir?",
        a: "Xeyr. Həkimlərin yoxladığı reflekslər (məsələn, diz refleksi) və ya allergiya testləri sinir sistemini və orqanizmi müayinə edir — tamam başqa şeydir. Bu səhifə yalnız siqnala nə qədər tez reaksiya verdiyinizi ölçür.",
      },
      {
        q: "Tez kliksəm nə olur?",
        a: "Cəhd sayılmır və raund təkrarlanır. Yaşıldan əvvəlki gözləmə vaxtı təsadüfidir (1,5–4,5 saniyə), ona görə də anı təxmin etməyə çalışmaq faydasızdır.",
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
      title: "Reaksiyanızı hər gün məşq etdirin",
      body: "Brainura tətbiqində «Refleks» oyunu və yaddaş, diqqət və məntiq üçün daha 26 qısa oyun var. Gündə beş dəqiqə, reklamsız.",
    },
    updated: U,
  },

  // ───────────────────────── Şulte cədvəli ─────────────────────────
  {
    key: "schulte-table",
    slug: "sulte-cedveli",
    name: "Şulte cədvəli",
    blurb: "1-dən 25-ə qədər rəqəmləri ardıcıl tapın. Diqqət və vizual axtarış üçün klassik məşq.",
    title: "Şulte cədvəli onlayn: pulsuz diqqət məşqi",
    description:
      "Şulte cədvəli onlayn: 3×3-dən 7×7-yə qədər cədvəllərdə rəqəmləri ardıcıl tapın və vaxtı ölçün. Nədir, necə işləməli, həftəlik plan və periferik görmə.",
    h1: "Onlayn Şulte cədvəli",
    lead:
      "1-dən 25-ə qədər rəqəmləri ardıcıl və mümkün qədər tez tapın: Şulte cədvəlinin ölçüsünü seçin, «Başla» düyməsini basın və rəqəmlərə bir-bir toxunun. Səhvlər sayılır, amma saatı dayandırmır.",
    sections: [
      {
        id: "nedir",
        h2: "Şulte cədvəli nədir?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klassik cədvəl, 1-dən 25-ə qədər rəqəmlər" },
              { value: "3×3 – 7×7", label: "bu səhifədəki ölçülər" },
              { value: "≈ 5 dəq", label: "gündə tamamilə kifayətdir" },
            ],
          },
          {
            t: "p",
            text: "Rəqəmləri təsadüfi səpələnmiş kvadrat: tapşırıq onları artan sıra ilə tapmaqdır. Cədvəl adını alman psixiatrı Valter Şultedən alıb və əvvəlcə diqqəti müşahidə etmək üçün hazırlanıb: insanın tapşırığa nə qədər tez girdiyini, tempinin sabit qalıb-qalmadığını və yorğunluğun nə vaxt başladığını görmək üçün.",
          },
          {
            t: "p",
            text: "Bu gün cədvəl daha çox məşq üçün istifadə olunur: sürətli oxu kurslarında ondan gözlərə bir baxışda daha çox şey tutmağı öyrətməyi gözləyirlər, çoxları isə onu işdən və ya dərsdən əvvəl diqqət üçün qısa isinmə kimi istifadə edir.",
          },
        ],
      },
      {
        id: "nece-islemeli",
        h2: "Şulte cədvəli ilə necə işləməli: addım-addım",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Cədvəli seçin", text: "Başlamaq üçün 3×3 və ya 4×4 kifayətdir; klassik ölçü 5×5-dir." },
              { title: "«Başla» düyməsini basın", text: "Rəqəmlər görünür və vaxt başlayır." },
              { title: "Ardıcıl toxunun", text: "Əvvəl 1, sonra 2, 3 və sonuncuya qədər. Tapılan rəqəmlər solğunlaşır." },
              { title: "Nəticəyə baxın", text: "Sonuncu rəqəmdə saat dayanır və vaxtınızı və səhvlərinizi görürsünüz." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Baxış mərkəzdə",
            text: "Tərəfi cüt olan cədvəllərdə (4×4, 6×6) kiçik qırmızı nöqtə mərkəzi göstərir, tək olanlarda mərkəz orta xanadır. Baxışınızı orada saxlayın və xanaları bir-bir yoxlamaq əvəzinə növbəti rəqəmi periferik görmə ilə axtarın.",
          },
        ],
      },
      {
        id: "heftelik-plan",
        h2: "Necə məşq etməli: sadə həftəlik plan",
        blocks: [
          {
            t: "table",
            head: ["Gün", "Nə edirsiniz", "Niyə"],
            rows: [
              ["1–2", "Tələsmədən iki-üç dənə 4×4", "Ritmi tapmaq: mərkəz, baxış, sıra"],
              ["3–4", "Üç dənə 5×5", "Klassik ölçü, ilk rekordunuz"],
              ["5", "Bir 5×5 və bir 6×6", "İrəliləyişin təsadüf olmadığını yoxlamaq"],
              ["6–7", "İstədiyiniz vaxt üç-beş dənə 5×5", "Səhəri və axşamı müqayisə etmək"],
            ],
            note: "Bu, nümunədir, qayda deyil: müntəzəmlik cədvəllərin sayından vacibdir.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Tez-tez rast gəlinən səhvlər",
            text: "Dəqiqlik hesabına vaxt qovmaq, periferik görmədən istifadə etmək əvəzinə hər rəqəmə ayrıca baxmaq və yorğunluq nəticəni artıq pisləşdirəndə davam etmək.",
          },
        ],
      },
      {
        id: "periferik-gorme",
        h2: "Periferik görmə məşqləri: daha sürətli olmaq üçün",
        blocks: [
          {
            t: "ul",
            items: [
              "**Baxışınızı rahatlaşdırın.** Xanadan xanaya tullanmaq yavaşdır; mərkəzə yumşaq baxış kənarlardakı rəqəmləri görməyə kömək edir.",
              "**Əvvəlcə bütün cədvələ göz gəzdirin.** 1-i axtarmazdan əvvəl gözlərinizlə bütün xanaları dolaşın: yerlərin bir hissəsi özbaşına yadda qalır.",
              "**Tempi sabit saxlayın.** Tələskənlik səhvlərə və artıq toxunduğunuz rəqəmləri axtarmağa aparır. Əvvəl dəqiqlik, sürət özü gələcək.",
              "**Asanlaşanda böyük cədvələ keçin.** 5×5 rəvan gedirsə, 6×6 və 7×7-ni sınayın.",
              "**Hələ irəliləyərkən dayanın.** Üç-beş cədvəl kifayətdir; vaxt yenidən uzanmağa başlayırsa, bu, dayanmaq üçün işarədir.",
            ],
          },
          {
            t: "p",
            text: "[Sürətli oxu](" + P.speedReading + ") üçün məşq edirsinizsə, tədqiqatların nə dediyini də oxuyun: periferik görmənin məşqlə genişlənməyən sərhədləri var.",
          },
        ],
      },
      {
        id: "qirmizi-qara",
        h2: "Qorbovun qırmızı-qara cədvəli və digər variantlar",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Necə işləyir", "Nə verir"],
            rows: [
              ["**Hərflər**", "Rəqəmlər əvəzinə əlifba", "Axtarmaq üçün yeni sıra"],
              ["**Tərsinə**", "25-dən 1-ə", "İrəli saymaq vərdişini qırır"],
              ["**Qırmızı-qara cədvəl** (Qorbov-Şulte)", "İki rəngdə rəqəmlər: qaralar artan, qırmızılar azalan sıra ilə, növbə ilə", "Diqqəti iki tapşırıq arasında keçirmək"],
            ],
          },
          {
            t: "p",
            text: "Qorbovun qırmızı-qara cədvəli adi cədvəldən xeyli çətin sayılır: iki sayımı eyni anda saxlayırsınız və bu, özlüyündə çevik diqqət məşqidir. Bu variantlar klassik cədvəl asanlaşdıqdan sonra mənalıdır.",
          },
        ],
      },
      {
        id: "faydasi",
        h2: "Şulte cədvəli nəyə kömək edir, nəyə yox?",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Kömək edir",
              items: ["Cədvəldəki rəqəmləri getdikcə daha tez tapmağa", "Diqqət üçün qısa və dürüst isinmə", "Yuxu və yorğunluğun fokusa necə təsir etdiyini görmək üsulu"],
            },
            bad: {
              title: "Kömək etmir (bugünkü məlumatlara görə)",
              items: ["Eyni anlama ilə xeyli sürətli oxumağa", "Cədvəldən kənarda, gündəlik həyatda daha yaxşı diqqətə"],
            },
          },
          {
            t: "p",
            text: "Oxu tədqiqatlarını ümumiləşdirən icmal göz məşqlərinin anlamanı itirmədən xeyli sürətli oxumağa imkan vermədiyini göstərir. Beyin məşqləri üzrə tədqiqatların icmalı da irəliləyişin əsasən məşq olunan tapşırıqda qaldığını müəyyən edib. Yəni Şulte cədvəlinə diqqət məşqi kimi baxın, sürətli oxuya qısa yol kimi yox.",
          },
          {
            t: "cta",
            href: P.stroop,
            title: "Daha bir diqqət məşqi",
            text: "Stroop testi: sözü yox, mürəkkəbin rəngini seçin və avtomatik oxumanın necə mane olduğunu hiss edin.",
            button: "Testə keçin",
          },
          {
            t: "p",
            text: "Təmiz sürəti [reaksiya testi](" + P.reaction + ") ilə ölçə bilərsiniz.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Şulte cədvəli nədir?",
        a: "1-dən 25-ə qədər rəqəmlərin təsadüfi düzüldüyü kvadrat cədvəl (klassik olaraq 5×5). Rəqəmləri mümkün qədər tez artan sıra ilə tapıb göstərmək lazımdır. Diqqəti, vizual axtarışı və periferik görməni məşq etdirmək üçün istifadə olunur.",
      },
      {
        q: "Şulte cədvəli nəyə lazımdır?",
        a: "Əsasən vizual axtarışı və davamlı diqqəti məşq etdirir: oxşar rəqəmlər arasında lazım olanı tez tapmağı öyrənirsiniz. Cədvəlin görmə sahəsini genişləndirdiyi tez-tez deyilir, amma buna inandırıcı sübut yoxdur. Bu tapşırıq üçün məşq demək daha dürüstdür.",
      },
      {
        q: "5×5 cədvəl üçün yaxşı vaxt nə qədərdir?",
        a: "Onlayn versiyalar üçün ümumi norma yoxdur: vaxt cihazınızdan, cədvəlin ölçüsündən və toxunma üsulundan asılıdır. İlk məşqlərdə nəticə adətən tez yaxşılaşır, ona görə də başqalarına deyil, öz rekordunuza baxın.",
      },
      {
        q: "Gündə nə qədər məşq etməli?",
        a: "Bir neçə cədvəl, gündə təxminən 5 dəqiqə kifayətdir. Qısa və müntəzəm seanslar bir uzun seansdan yaxşı işləyir; yorğunluq başlayanda vaxt yaxşılaşmağı dayandırır.",
      },
      {
        q: "Şulte cədvəli sürətli oxuya kömək edirmi?",
        a: "Sürətli oxu kurslarında gözlərin bir baxışda daha çox şey tutması üçün istifadə olunur. Oxu tədqiqatçıları şübhə ilə yanaşır: cədvəl təkbaşına eyni anlama ilə oxumağı sürətləndirmir. Bu, diqqət məşqidir, sürətli oxuya qısa yol yox.",
      },
      {
        q: "Gözlərimi hərəkət etdirməliyəm, yoxsa baxışı mərkəzdə saxlamalıyam?",
        a: "Klassik məsləhət baxışı mərkəzə yaxın saxlayıb rəqəmləri periferik görmə ilə axtarmaqdır. Sərbəst axtarışla başlayın, sürətləndikcə baxışı mərkəzdə sabitləməyi sınayın.",
      },
      {
        q: "Qırmızı-qara cədvəl nədir?",
        a: "İki rəngli rəqəmlərlə daha çətin variant (Qorbov-Şulte cədvəli). Qara rəqəmləri artan, qırmızıları azalan sıra ilə növbə ilə göstərirsiniz, yəni daim iki tapşırıq arasında keçid edirsiniz.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Şulte cədvəli hər gün, cibinizdə",
      body: "Brainura tətbiqindəki «Şulte cədvəli» oyunu səviyyə-səviyyə sizinlə böyüyür; yaddaş, diqqət və məntiq üçün daha 26 qısa oyun da var. Reklamsız.",
    },
    updated: U,
  },
];
