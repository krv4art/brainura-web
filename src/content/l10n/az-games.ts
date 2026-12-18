// Azərbaycanca oyun səhifələri (18.12.2026, EN/TR ilə eyni dəst). Nüvələr — docs/growth/seo/pages/games/<key>.az.md.
// Mexanika ingiliscə səhifələrdəki kimidir (tətbiqin kodunda yoxlanılıb). Oyun adları tətbiqdəki kimi
// (lib/models/brain_training/exercise_names/az.dart). Müraciət «siz».

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-18";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Oyunun adı çox vaxt əsas açar sözdür: alt/altyazıda təkrarlamırıq, qısa səhifələrdə artıq təkrar alınır.
  alt: "Brainura tətbiqindən oyun ekranı",
  caption: "Oyun Brainura tətbiqində belə görünür.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять азербайджанский интерфейс (capture_web.py --lang az).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium oyun",
  text: "Premium oyunlar Premium tarifinə daxildir.",
};

/** Testlərin azərbaycanca ünvanları. */
export const T = {
  memory: "/testler/yaddas-testi",
  reaction: "/testler/reaksiya-testi",
  schulte: "/testler/sulte-cedveli",
  stroop: "/testler/stroop-testi",
};

export const AZ_GAMES: LocalizedGame[] = [
  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku",
    name: "Sudoku",
    blurb: "Klassik 9×9, diaqonal və tək-cüt sudoku, reklamsız.",
    page: {
      title: "Sudoku: qaydalar və həllin 3 əsas üsulu",
      description:
        "Sudoku nədir və necə həll olunur: sudoku qaydaları, ən faydalı üç üsul və səviyyələr. Brainura tətbiqində reklamsız sudoku: klassik, diaqonal və tək-cüt.",
      h1: "Sudoku: qaydalar və həllin üç əsas üsulu",
      cluster: "sudoku · sudoku qaydaları · sudoku nədir · diaqonal sudoku",
      lead:
        "Sudoku nədir? Sadə qaydalı rəqəm tapmacası: hər sətri, hər sütunu və hər 3×3 bloku 1-dən 9-a qədər rəqəmlərlə, təkrarsız doldurun. Əvvəlcə yalnız bir rəqəmin sığdığı xanaları doldurun, sonra blokunda yalnız bir yeri qalan rəqəmləri axtarın: tapmacaların çoxu belə həll olunur.",
      howToPlay: [
        { title: "Cədvəli doldurun", text: "Hər sətirdə, sütunda və 3×3 blokda 1-dən 9-a qədər rəqəmlər olur." },
        { title: "Təkrar yoxdur", text: "Bir rəqəm sətirdə, sütunda və ya blokda iki dəfə ola bilməz." },
        { title: "İstədiyiniz kimi", text: "Əvvəl xana, sonra rəqəm və ya əvvəl rəqəm, sonra xanalar. Rəqəm paneli cədvəlin düz altındadır." },
        { title: "Qeydlər və geri qaytarma", text: "Namizədləri qeyd edin və istənilən gedişi geri qaytarın. Səhv rəqəm cədvəldən yox olur." },
      ],
      sections: [
        {
          id: "usullar",
          h2: "Necə həll etməli: bilməyə dəyər üç üsul",
          blocks: [
            {
              t: "table",
              head: ["Üsul", "Necə işləyir"],
              rows: [
                ["**Gizli tək**", "Hər dəfə bir rəqəmə baxın. Blokda 7 yalnız bir xanaya yerləşə bilirsə, həmin xanada başqa namizədlər olsa belə, 7 oraya aiddir."],
                ["**Açıq tək**", "Xanada yalnız bir mümkün rəqəm qalıbsa, onu yazın."],
                ["**Cüt**", "Sətirdə iki xanaya yalnız eyni iki rəqəm sığırsa, bu rəqəmləri sətrin digər xanalarından silirsiniz."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Variantlar üçün məsləhət",
              text: "Diaqonal variantda diaqonallar iki əlavə «sətir»dir: onları da eyni qaydada yoxlayın. Tək-cüt variantda «cüt» və ya «tək» işarəsi xananın namizədlərini başlamamışdan yarıya endirir.",
            },
          ],
        },
        {
          id: "qaydalar",
          h2: "Sudoku qaydaları və variantları: klassikdən diaqonala",
          blocks: [
            {
              t: "table",
              head: ["Səviyyə", "Tapmaca", "Nə dəyişir"],
              rows: [
                ["1–10", "Klassik", "46 verilmiş rəqəm, taymer yoxdur: diqqətlə baxmaq kifayətdir"],
                ["11–30", "Klassik", "Daha az verilmiş rəqəm, vaxt həddi əlavə olunur"],
                ["31–50", "**Diaqonal sudoku**", "Hər iki əsas diaqonalda da 1-dən 9-a qədər rəqəmlər olur"],
                ["51-dən", "**Tək-cüt**", "Hər boş xana cüt və ya tək kimi işarələnib"],
                ["Ən yüksək", "Qarışıq", "Dəyişən rejimlər, iyirmidən bir qədər çox verilmiş rəqəm"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklam, heç vaxt" },
                { value: "1", label: "hər tapmacada həll — məntiqlə tapılır" },
                { value: "Pulsuz", label: "13 pulsuz oyundan biri" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "onlayn",
          h2: "Onlayn və tətbiqdə",
          blocks: [
            {
              t: "p",
              text: "Bu səhifədə qaydaları və həll üsullarını tapırsınız; oyunun özü Brainura tətbiqindədir. Orada o, qeydlərlə, geri qaytarma ilə, səviyyəsi sizə uyğunlaşan və internetsiz işləyən oyundur. Hesab lazım deyil, reklam yoxdur.",
            },
            {
              t: "compare",
              good: { title: "Brainura tətbiqində", items: ["Qeydlər və istənilən gedişin geri qaytarılması", "Səviyyə sizinlə birlikdə böyüyür", "Reklamsız, internetsiz"] },
              bad: { title: "Burada yoxdur", items: ["Avtomatik həll edən proqram", "Çap üçün PDF kitabça", "Uşaqlar üçün 4×4 mini-variant"] },
            },
          ],
        },
        {
          id: "niye",
          h2: "Hər gün bir tapmaca nə verir?",
          blocks: [
            {
              t: "p",
              text: "Bu oyun hesab tələb etmir, yalnız məntiq: yazdığınız hər rəqəm kiçik bir nəticə çıxarmadır. Bir neçə dəqiqə fokuslanmağın sakit və maraqlı yoludur. Hər tapmacada olduğu kimi, qazanc əsasən oyunun özündə qalır; başqa bacarıqlara keçdiyi sübut olunmayıb. Qeydli və reklamsız versiya axtarırsınızsa, Brainura tətbiqində var.",
            },
          ],
        },
      ],
      faq: [
        { q: "Sudoku nədir?", a: "Yapon adı ilə tanınan rəqəm tapmacası: 9×9 cədvəli elə doldurmaq lazımdır ki, hər sətirdə, sütunda və 3×3 blokda 1-dən 9-a qədər hər rəqəm bir dəfə olsun. Hesab yoxdur — yalnız məntiq." },
        { q: "Sudoku qaydaları hansılardır?", a: "9×9 cədvəl doqquz 3×3 bloka bölünür. Hər sətirdə, hər sütunda və hər blokda 1-dən 9-a qədər hər rəqəm düz bir dəfə olmalıdır." },
        { q: "Tapmacanı tez necə həll etmək olar?", a: "Əvvəlcə tək namizədli bütün xanaları doldurun, sonra rəqəm-rəqəm gizli təkləri axtarın. Qeydlər namizədləri yadda saxlamaq yükünü götürür, geri qaytarma düyməsi isə səhv qorxusunu." },
        { q: "Reklamsız sudoku tətbiqi varmı?", a: "Brainura tətbiqində reklam yoxdur. Bu oyun daha 12 oyun kimi pulsuzdur; Premium 27 oyunun qalanını açır." },
        { q: "Diaqonal sudoku nədir?", a: "Sətirlərə, sütunlara və bloklara əlavə olaraq hər iki əsas diaqonalda da 1-dən 9-a qədər hər rəqəmin düz bir dəfə olduğu variant." },
        { q: "Hər tapmacanın bir həlli var?", a: "Bəli, hər tapmacanın düz bir həlli var və o, məntiqlə tapılır." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Rəqəmləri birləşdir) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-oyunu",
    name: "Rəqəmləri birləşdir",
    blurb: "Kafelləri sürüşdürün, eyni rəqəmləri birləşdirin və mümkün qədər yüksəyə qalxın.",
    page: {
      title: "2048 oyunu onlayn: qaydalar, taktika və məsləhətlər",
      description:
        "2048 oyununu onlayn oynayın: 2048 necə oynanılır, kafellər necə birləşir və künc taktikası. Brainura tətbiqində «Rəqəmləri birləşdir» taymersiz və reklamsızdır.",
      h1: "2048 oyunu: qaydalar, taktika, rekord",
      cluster: "2048 oyunu · 2048 online · 2048 game",
      lead:
        "2048 oyunu sadədir: bütün kafelləri birlikdə sürüşdürürsünüz, eyni rəqəmlər birləşib cəmlərini əmələ gətirir, məqsəd isə lövhə dolmamış mümkün qədər böyük kafel yığmaqdır. 2048 online — elə bu səhifədə. Ən vacib taktika isə budur: ən böyük kafeli bir küncdə saxlayın.",
      howToPlay: [
        { title: "Sürüşdürün", text: "Ox düymələri ilə bütün kafelləri birlikdə bir istiqamətə sürüşdürürsünüz." },
        { title: "Birləşdirin", text: "Toqquşan iki eyni kafel iki qat dəyərli bir kafelə çevrilir: 2 + 2 = 4, 4 + 4 = 8 və s." },
        { title: "Yeni kafel", text: "Hər gedişdən sonra boş xanaya kiçik yeni kafel gəlir." },
        { title: "Getdikcə yüksəyə", text: "Heç bir gediş lövhəni dəyişməyəndə oyun bitir. Nəticəniz ən böyük kafelinizdir." },
      ],
      sections: [
        {
          id: "xallar",
          h2: "Brainura tətbiqində xallar və ulduzlar",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "kafeli ★ üçün" },
                { value: "512", label: "kafeli ★★ üçün" },
                { value: "1024", label: "kafeli ★★★ üçün" },
              ],
            },
            {
              t: "p",
              text: "Brainura tətbiqində bu oyunun səviyyəsi yoxdur: hər oyun eyni tapmacadır, çətinlik lövhənin özündədir. **Taymer də, gediş limiti də yoxdur**, ona görə də «Rəqəmləri birləşdir» Brainura tətbiqinin sakit oyunudur. O, sürətli reaksiyanı deyil, bir neçə gediş qabağı düşünməyi mükafatlandırır.",
            },
            shot("Rəqəmləri birləşdir", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "taktika",
          h2: "2048 taktikası: necə qalib gəlmək olar?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bir künc seçin", text: "Ən böyük kafelinizi orada saxlayın. Yaxşı oyunların demək olar ki, hamısı bir künc ətrafında, böyük rəqəmlər bir kənar boyunca düzülməklə qurulur." },
                { title: "İki-üç istiqamətlə oynayın", text: "Bəzən küncdən çıxmaq lazım gəlir: onda kiçik kafel böyüyün yerini tuta bilər." },
                { title: "Kənarı dolu saxlayın", text: "Böyük kafellərin sırası həmişə doludursa, yana sürüşdürmələr düzülüşü pozmur." },
                { title: "Kiçik kafelləri tez birləşdirin", text: "Səpələnmiş 2-lər və 4-lər lövhəni tez doldurub oyunu bitirir." },
              ],
            },
            {
              t: "compare",
              good: { title: "Edin", items: ["Bir kənar boyunca azalan sıra qurun", "Hər sürüşdürmədən əvvəl bir gediş qabağı düşünün", "Kiçik kafelləri tez təmizləyin"] },
              bad: { title: "Çəkinin", items: ["Dörd istiqamətə də sürüşdürməkdən", "Böyük kafeli küncdən çıxarmaqdan", "Kiçik kafellərin yığılmasına imkan verməkdən"] },
            },
          ],
        },
        {
          id: "numune",
          h2: "Necə oynanılır: bir gediş nümunəsi",
          blocks: [
            {
              t: "table",
              head: ["Gediş", "Lövhədəki sıra", "Nə baş verir"],
              rows: [
                ["Başlanğıc", "2 · 2 · 4 · 8", "Bir sırada dörd kafel"],
                ["Sola", "4 · 4 · 8 · —", "İki 2 bir 4 olur, qalanları sürüşür"],
                ["Yenə sola", "8 · 8 · — · —", "İki 4 bir 8 olur"],
                ["Yenə sola", "16 · — · — · —", "İki 8 on altı olur"],
              ],
              note: "Bir gedişdə kafel ən çoxu bir dəfə birləşir, ona görə də bu zəncir üç gediş çəkir.",
            },
          ],
        },
        {
          id: "tarixce",
          h2: "2048 oyunu haradan gəlib?",
          blocks: [
            {
              t: "p",
              text: "Birləşən kafelli oyunlar 2014-cü ildə məqsədi 2048 kafeli olan açıq mənbəli veb-oyundan sonra çox populyarlaşdı; həmin oyun da əvvəlki telefon oyunlarından ilham almışdı. Qaydaları bir neçə saniyəyə öyrənmək olur, planlaşdırma isə təəccüblü dərəcədə dərindir.",
            },
          ],
        },
      ],
      faq: [
        { q: "«Rəqəmləri birləşdir» 2048 ilə eynidir?", a: "Qaydalar eynidir: sürüşdürün, eyni rəqəmləri birləşdirin və lövhəni doldurmayın. Brainura tətbiqində ulduzu yalnız 2048 üçün deyil, 256, 512 və 1024 kafelləri üçün də alırsınız." },
        { q: "Taymer varmı?", a: "Xeyr. Taymer də, gediş limiti də yoxdur: hər gedişi rahatca düşünə bilərsiniz." },
        { q: "Necə qalib gəlmək olar, ən yaxşı taktika hansıdır?", a: "Ən böyük kafelinizi bir küncdə saxlayın, həmin kənar boyunca azalan sıra qurun və böyük kafeli küncdən çıxaran gedişlərdən çəkinin." },
        { q: "Bu oyun nəyi məşq etdirir?", a: "Bir neçə gediş qabağı planlaşdırmağı və lövhəni gözdən qaçırmamağı. Hər tapmacada olduğu kimi, qazanc əsasən oyunun içində qalır: gündəlik bacarıqlara faydası haqqında məlumat demək olar ki, yoxdur." },
        { q: "Oyun pulsuzdur?", a: "Bəli, «Rəqəmləri birləşdir» Brainura tətbiqində pulsuz və reklamsızdır. Elə bu səhifədə də oynaya bilərsiniz." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Söz qrupları (söz oyunu) ─────────────────────────
  {
    key: "word-groups",
    slug: "soz-oyunu",
    name: "Söz qrupları",
    blurb: "Lövhədəki sözləri gizli qruplara ayırın.",
    page: {
      title: "Söz oyunu: gizli söz qruplarını tapın",
      description:
        "«Söz qrupları» söz oyunu: sözləri gizli qruplara ayırın. Tələ sözlər iki qrupa da uyğun gəlir. Lövhəni həll etmək üçün qaydalar və məsləhətlər.",
      h1: "Söz oyunu: gizli söz qruplarını tapın",
      cluster: "söz oyunu · söz qrupları · söz assosiasiyaları",
      lead:
        "Bu söz oyununda lövhədəki hər söz düz bir gizli qrupa aiddir və sizin işiniz hamısını tapmaqdır. Oyunun hiyləsi: bəzi sözlər eyni anda iki qrupa uyğun gəlir kimi görünür.",
      howToPlay: [
        { title: "Lövhəyə baxın", text: "Hər söz bir gizli qrupa aiddir." },
        { title: "Qrup seçin", text: "Bir qrupun sözlərinə toxunun. Son sözü seçəndə qrup yerinə oturur." },
        { title: "Səhv oldu?", text: "Yanlış seçim qırmızı yanıb-sönür və silinir." },
        { title: "Yüksək səviyyələr", text: "İrəlilədikcə heç bir qrupa aid olmayan artıq sözlər, yaxın kateqoriyalar və taymer əlavə olunur." },
      ],
      sections: [
        {
          id: "cetinlik",
          h2: "Söz oyunu və tələlər: çətinlik haradan gəlir",
          blocks: [
            { t: "p", text: "«Söz qrupları»nda çətinlik sözlərin sayı ilə deyil, **tələlərlə** artır:" },
            {
              t: "ul",
              items: [
                "**Çoxmənalı sözlər**: eyni lövhədə iki kateqoriyaya inandırıcı şəkildə uyğun gəlir.",
                "**Yaxın kateqoriyalar**: mənaları demək olar ki, üst-üstə düşür.",
                "**Artıq sözlər**: heç bir qrupa aid deyil.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Aşkar qrup çox vaxt tələdir",
              text: "Əvvəlcə şübhəli sözü olmayan qrupu axtarın, cazibədar olanları sona saxlayın.",
            },
            shot("Söz qrupları", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "numuneler",
          h2: "Nümunələrlə tələlər",
          blocks: [
            {
              t: "table",
              head: ["Söz", "Hansı qruplara uyğun gələ bilər"],
              rows: [
                ["**DİL**", "Ağızdakı orqanlar və ya danışılan dillər"],
                ["**AY**", "Səma cisimləri və ya təqvim vahidləri"],
                ["**ÇAY**", "İçkilər və ya su hövzələri"],
                ["**QAZ**", "Quşlar və ya maddələr"],
              ],
              note: "Nümunə sözlərdir, real lövhənin hissəsi deyil: ikimənalılığın necə tələyə çevrildiyini göstərir.",
            },
          ],
        },
        {
          id: "hell",
          h2: "Söz qruplarını necə həll etməli?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Təkmənalı sözləri tapın", text: "Yalnız bir mənası olan söz öz kateqoriyasını dəqiq açır." },
                { title: "İkimənalılığı axtarın", text: "Həm isim, həm feil ola bilən və ya iki mövzuya uyğun gələn sözlər tələdir." },
                { title: "Sayın", text: "Qrupda bir söz artıq görünürsə, həmin sözlərdən biri başqa qrupa aiddir." },
                { title: "Ən çətini sona", text: "Qalanları yerinə oturanda çox vaxt özü həll olunur." },
              ],
            },
          ],
        },
        {
          id: "diller",
          h2: "Hər dil üçün ayrı oyun",
          blocks: [
            {
              t: "p",
              text: "Söz bankları tərcümə deyil. Hər dilin xüsusi yazılmış öz sözləri və kateqoriyaları var, çünki yaxşı tələlər yalnız bir dilin daxilində işləyir: söz oyunları və ikimənalılıq tərcümədə nadir hallarda sağ qalır. Azərbaycan bankı çoxmənalı Azərbaycan sözlərindən qurulub.",
            },
          ],
        },
      ],
      faq: [
        { q: "Bu necə söz oyunudur?", a: "Sözlərin mənaca bir-birinə bağlandığı oyun: kateqoriya, mövzu və ya ortaq əlamət üzrə. «Söz qrupları»nda lövhədəki sözləri aid olduqları qruplara ayırırsınız." },
        { q: "Söz niyə iki qrupa uyğun gəlir?", a: "Qəsdən. İki kateqoriyaya uyğun görünən sözlər çətinliyin əsas mənbəyidir. Amma hər sözü düzgün qrupa qoyan yalnız bir bölgü var." },
        { q: "Bu, hərflərdən söz düzəltmə oyunudur?", a: "Xeyr. Hərflərdən söz düzəltmək üçün Brainura tətbiqində «Anaqramlar» oyunu var. Burada hazır sözləri mənalarına görə qruplaşdırırsınız. Bu, televiziya verilişi də deyil — tətbiqdəki oyundur." },
        { q: "«Söz qrupları» pulsuzdur?", a: "Bəli, «Söz qrupları» Brainura tətbiqində pulsuz və reklamsızdır." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anaqramlar ─────────────────────────
  {
    key: "anagrams",
    slug: "anaqram",
    name: "Anaqramlar",
    blurb: "Vaxt bitməmiş qarışıq hərflərdən söz düzəldin.",
    page: {
      title: "Anaqram: qarışıq hərflərdən söz tapın, onlayn",
      description:
        "Anaqram nədir və necə həll olunur: vaxt gedərkən qarışıq hərflərdən söz düzəldin. Səviyyələr, nümunə və daha tez tapmaq üçün fəndlər. Burada onlayn oynayın.",
      h1: "Anaqram: qarışıq hərflərdən söz tapın",
      cluster: "anaqram · anaqram nədir · anaqram məntiq · hərflərdən söz düzəltmək",
      lead:
        "Anaqram oyununda sizə bir ovuc qarışıq hərf verilir və vaxt bitməmiş onların içində gizlənən sözü axtarırsınız. Bir oyun qısa çəkir, amma dayanmaq çətindir. 60 saniyəlik versiyanı elə bu səhifədə oynaya bilərsiniz.",
      howToPlay: [
        { title: "Baxın", text: "Qarışıq hərflərə baxın və onların əmələ gətirdiyi sözü tapın." },
        { title: "Yazın", text: "Cavabınızı yazın və təsdiqləyin." },
        { title: "İpucu", text: "İlk 50 səviyyədə ipucu istəyə bilərsiniz." },
        { title: "Tələsin", text: "Hər sözün öz taymeri var. Mümkün qədər çoxunu həll edin." },
      ],
      sections: [
        {
          id: "seviyyeler",
          h2: "Səviyyələr: oyun necə çətinləşir?",
          blocks: [
            {
              t: "table",
              head: ["Səviyyə", "Sözlər", "Nə dəyişir"],
              rows: [
                ["1–10", "Sadə, gündəlik", "Hər sözə təxminən bir dəqiqə"],
                ["11–30", "Orta", "Daha az vaxt"],
                ["31–40", "Çətin", "Daha da az vaxt"],
                ["41–50", "Çətin", "Sözə aid olmayan **artıq hərflər**"],
                ["51+", "Çətin", "Artıq hərflər, **ipucu yoxdur**, ən yuxarıda 20 saniyədən az"],
              ],
            },
            {
              t: "p",
              text: "41-ci səviyyədən görünən bütün hərflər lazım deyil, 51-dən isə kömək də qalmır. Bu ikisi birlikdə sakit söz oyununu vaxt təzyiqi altında söz ehtiyatının həqiqi sınağına çevirir.",
            },
            shot("Anaqramlar", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "tez-tapmaq",
          h2: "Anaqram nədir və onu necə tez həll etməli?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Şəkilçiləri ayırın", text: "Azərbaycan dili şəkilçilərlə qurulur. -ÇI, -LIQ, -LAR, -SIZ kimi şəkilçiləri tapıb kənara qoyun: qısa, tanış kök qalır." },
                { title: "Kökü axtarın", text: "Hərflərin içində qısa, tanış söz görürsünüzsə, onu ayırın: qalanlar çox vaxt şəkilçinin özüdür." },
                { title: "Ahəng qanunundan istifadə edin", text: "Azərbaycan sözlərində saitlər bir-birinə uyğunlaşır: qalın saitlər qalınlarla, incələr incələrlə gəlir. Bu, mümkün düzülüşləri tez azaldır." },
                { title: "Ucadan deyin", text: "Yeni sıra ilə tələffüz etdiyiniz hərflər sözü diqqətlə baxmaqdan daha tez açır." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Həll olunmuş nümunə",
              text: "**QIÇLABI** → -ÇI şəkilçisini ayırın → B, A, L, I, Q qalır → **BALIQ** + ÇI = **BALIQÇI**.",
            },
          ],
        },
        {
          id: "mentiq",
          h2: "Anaqram məntiq testlərində",
          blocks: [
            {
              t: "p",
              text: "Məntiq testlərində belə tapşırıqlar tez-tez rast gəlinir: hərfləri dəyişdirib söz tapmaq, yaxud bir neçə anaqramın içindən fərqli sözü seçmək (məsələn, dörd anaqramdan üçü heyvan, biri meyvədir). Burada sözü tapmaq vərdişi kömək edir: kökü və şəkilçini ayırmaq, saitlərin ahəngini yoxlamaq.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Bu oyun imtahana hazırlıq kitabçası deyil: sual növləri imtahandan imtahana dəyişir. Amma qarışıq hərflərdə sözü tez görmək bacarığını məhz belə qısa, müntəzəm məşq inkişaf etdirir.",
            },
          ],
        },
        {
          id: "niye",
          h2: "Söz oyunları beyinə niyə xoş gəlir?",
          blocks: [
            {
              t: "p",
              text: "Belə tapşırığı həll etmək, yəni hərfləri qarışdırıb onlardan söz düzəltmək, yaddaşda sözü qeyri-adi yolla axtarmağa məcbur edir: mənadan sözə deyil, bir ovuc hərfdən onların içindəki sözə. Tapma anını bu qədər xoş edən də məhz bu axtarışdır. Qohum oyunlarda eyni hərflərdən çoxlu söz düzəldilir; burada isə hər dəfə bir söz axtarılır.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Müntəzəm oynamaq hərf düzülüşlərini və sözləri axtarmağı sürətləndirir. Bu, yaxşı vərdişdir, müalicə deyil: beyin oyunları üzrə tədqiqatlara görə irəliləyiş əsasən məşq olunan tapşırıqda qalır.",
            },
          ],
        },
      ],
      faq: [
        { q: "Anaqram nədir?", a: "Başqa sözün hərflərinin yerini dəyişməklə, hər hərfdən bir dəfə istifadə etməklə alınan söz və ya ifadə. Məsələn, «alma» və «amal» bir-birinin anaqramıdır." },
        { q: "Anaqram məntiq tapşırıqları necə həll olunur?", a: "Əvvəlcə tanış şəkilçiləri (-çı, -lıq, -lar) ayırın, sonra qalan hərflərdə kök axtarın. Saitlərin ahəngi mümkün düzülüşləri azaldır. «Fərqli sözü tapın» tipli tapşırıqlarda əvvəl hər anaqramı həll edin, sonra mənaca müqayisə edin." },
        { q: "Vaxt həddi varmı?", a: "Bəli. Hər sözün öz taymeri var: asan səviyyələrdə təxminən bir dəqiqə, ən yüksək səviyyələrdə 20 saniyədən az. Bu səhifədəki versiya isə 60 saniyədə mümkün qədər çox söz tapmaqdır." },
        { q: "Bu, anaqram həll edən proqramdır?", a: "Xeyr, bu oyundur: sözü özünüz düzəldirsiniz. Hərflərdən söz çıxaran proqramlar başqa vasitədir." },
        { q: "«Anaqramlar» pulsuzdur?", a: "Bəli, «Anaqramlar» Brainura tətbiqinin pulsuz oyunlarından biridir və reklamsızdır." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Hesab krossvordu (riyazi krossvord) ─────────────────────────
  {
    key: "math-cross",
    slug: "riyazi-krossvord",
    name: "Hesab krossvordu",
    blurb: "Rəqəmləri elə yerləşdirin ki, sətirlərdə də, sütunlarda da bütün əməllər düzgün olsun.",
    page: {
      title: "Riyazi krossvord: qaydalar və həll məsləhətləri",
      description:
        "Böyüklər üçün riyazi krossvord: bankdakı rəqəmləri elə yerləşdirin ki, bütün bərabərliklər düzgün olsun. Qaydalar, əməllərin sırası, məsləhətlər və səviyyələr.",
      h1: "Riyazi krossvord: qaydalar və məsləhətlər",
      cluster: "riyazi krossvord · riyazi tapmacalar · rəqəm krossvordu",
      lead:
        "Bu riyazi krossvord krossvord şəklində rəqəm tapmacasıdır və Brainura tətbiqində adı «Hesab krossvordu»dur: hər sətir və hər sütun bir əməldir, siz bankdakı rəqəmləri boş xanalara elə yerləşdirirsiniz ki, bütün bərabərliklər düzgün olsun. Bankdakı hər rəqəmdən düz bir dəfə istifadə edirsiniz.",
      howToPlay: [
        { title: "Cədvələ baxın", text: "Hər sətir və hər sütun bir əməldir." },
        { title: "Rəqəm qoyun", text: "Bankdakı rəqəmə, sonra boş xanaya toxunun." },
        { title: "Hər rəqəm bir dəfə", text: "Qoyduğunuz rəqəmə toxunub onu götürə bilərsiniz. Səhv rəqəm banka qayıdır." },
        { title: "Soldan sağa", text: "Əməllər soldan sağa və yuxarıdan aşağı oxunur; vurmaya üstünlük verilmir." },
      ],
      sections: [
        {
          id: "numune",
          h2: "Addım-addım həll olunmuş nümunə",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Sətir: □ + 4 = 9", text: "Bir rəqəm çatışmır və dərhal görünür: 9 − 4 = **5**." },
                { title: "Sütun: 5 × □ = 15", text: "Kəsişmədə artıq beş var, boş xanaya **3** düşür." },
                { title: "Banka baxın", text: "Bankda bir dənə üç varsa, bu xana hazırdır, digər rəqəmlərə keçin." },
              ],
            },
            { t: "p", text: "Bu tapmacanı saytda oynamaq olmur: oyun Brainura tətbiqindədir; burada qaydaları və həll məsləhətlərini tapırsınız." },
          ],
        },
        {
          id: "ne-mesq-etdirir",
          h2: "Böyüklər üçün riyazi tapmacalar: nəyi məşq etdirir?",
          blocks: [
            {
              t: "p",
              text: "Az hesab, çox yerləşdirmə: hər rəqəm eyni anda iki əməldə — sətirdə və sütunda — düzgün olmalıdır. Daim hesablamaqla yoxlamaq arasında gedib-gəlir, bankda hansı rəqəmlərin qurtardığını yadda saxlayırsınız. Məktəb üçün hazırlanmış riyazi tapmacalara bənzəmir: hədəf böyüklərdir.",
            },
            {
              t: "compare",
              good: { title: "Nə ilə cəlb edir", items: ["Yalnız hesablamaq deyil, düzgün rəqəmi seçmək", "Əməllərin kəsişmələri ipucudur", "Səhvlər dərhal görünür: rəqəm geri qayıdır"] },
              bad: { title: "Gözləməyin", items: ["Məktəbdəki kimi uzun əməllər", "Təxmin işləmir: bank məhduddur", "Yüksək səviyyələrdə asan qələbələr"] },
            },
          ],
        },
        {
          id: "emellerin-sirasi",
          h2: "Təəccübləndirən qayda",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Əməllərin üstünlüyü yoxdur",
              text: "Hər əməli yazıldığı sıra ilə hesablayırsınız: **3 + 4 × 2 = 14**, çünki 3 + 4 = 7, sonra 7 × 2 = 14.",
            },
            shot("Hesab krossvordu", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "seviyyeler",
          h2: "Səviyyələr necə böyüyür?",
          blocks: [
            {
              t: "table",
              head: ["Səviyyə", "Əməllər"],
              rows: [
                ["1–4", "Toplama"],
                ["5–12", "+ çıxma"],
                ["13–24", "+ vurma"],
                ["25-dən", "+ bölmə"],
              ],
            },
            { t: "p", text: "Cədvəllər **7 əməldən 14 əmələ** qədər böyüyür: daha çox boş xana, daha böyük rəqəmlər və daha uzun hesab zəncirləri." },
          ],
        },
        {
          id: "hell",
          h2: "Riyazi krossvordu necə həll etməli?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bir boş xanadan başlayın", text: "Yalnız bir rəqəmin çatışmadığı əməldə xananı birbaşa hesablayırsınız." },
                { title: "Bankdan istifadə edin", text: "Hər rəqəm bir dəfə var. Xanaya bankdan yalnız bir rəqəm uyğun gəlirsə, onu qoyun: beləcə digərləri üçün çıxdaş olunur." },
                { title: "Kəsişmələr açardır", text: "İki əməlin kəsişdiyi xanadakı rəqəm həm sətirdə, həm sütunda düzgün olmalıdır." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Riyazi krossvord nədir?", a: "Sözlər əvəzinə sətir və sütunların əməllər əmələ gətirdiyi cədvəl. Çatışmayan rəqəmləri elə yerləşdirirsiniz ki, hər bərabərlik düzgün olsun." },
        { q: "Bu riyazi tapmacalar uşaqlar üçündür?", a: "Məktəb üçün riyazi tapmacalar və krossvordlar ayrı kateqoriyadır. Bu oyun böyüklər üçündür: yüksək səviyyələrdə 14 əməl, dörd hesab əməli və böyük rəqəmlər." },
        { q: "Burada 3 + 4 × 2 niyə 14-dür?", a: "Cədvəldəki hər əməl üstünlük olmadan, soldan sağa hesablanır: əvvəl 3 + 4 = 7, sonra 7 × 2 = 14." },
        { q: "«Hesab krossvordu» pulsuzdur?", a: "Bu, Premium oyundur, Premium tarifinə daxildir." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Cütünü tap ─────────────────────────
  {
    key: "card-match",
    slug: "cutunu-tap",
    name: "Cütünü tap",
    blurb: "Kartları çevirin və bütün eyni cütləri tapın.",
    page: {
      title: "Cütünü tap oyunu onlayn: böyüklər üçün yaddaş oyunu",
      description:
        "Böyüklər üçün onlayn «Cütünü tap» oyunu: kartları yadda saxlayın, iki-iki çevirin və bütün cütləri tapın. 4×4-dən 8×8-ə qədər cədvəllər və məsləhətlər.",
      h1: "Cütünü tap oyunu: böyüklər üçün yaddaş oyunu",
      cluster: "cütünü tap oyunu · yaddaş oyunları · kartlarla yaddaş oyunu",
      lead:
        "«Cütünü tap» böyüklər üçün klassik yaddaş oyunudur: bir neçə saniyə kartları açıq görürsünüz, sonra onları iki-iki çevirib bütün cütləri mümkün qədər az səhvlə tapırsınız. Cütünü tap oyununu elə bu səhifədə onlayn oynayın.",
      howToPlay: [
        { title: "Yadda saxlayın", text: "Raundun əvvəlində bütün kartlar qısa müddət açıq qalır. Mümkün qədər çoxunu yadda saxlayın." },
        { title: "İki kart çevirin", text: "Kartlar bağlanır. Çevirmək üçün ikisinə toxunun." },
        { title: "Cüt və ya ipucu", text: "Eynidirsə, açıq qalır. Deyilsə, yenidən bağlanır, amma artıq daha iki yeri bilirsiniz." },
        { title: "Lövhəni təmizləyin", text: "Bütün cütləri mümkün qədər az səhvlə tapın: səhv nə qədər az, nəticə o qədər yaxşı." },
      ],
      sections: [
        {
          id: "seviyyeler",
          h2: "Səviyyələr necə böyüyür?",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "cüt: 4×4-dən 8×8 cədvələ qədər" },
                { value: "3 san → 1 san", label: "kartlar bağlanmazdan əvvəl yadda saxlama vaxtı" },
                { value: "Pulsuz", label: "tətbiqdə, reklamsız" },
              ],
            },
            {
              t: "table",
              head: ["Cədvəl", "Cüt", "Nə lazımdır"],
              rows: [
                ["**4×4**, 1-ci səviyyə", "8", "Kartlar asan yadda qalır."],
                ["Orta ölçülü cədvəllər", "addım-addım artır", "Hamısını dumanlı deyil, bir neçəsini dəqiq yadda saxlamaq."],
                ["**8×8**, yüksək səviyyələr", "32", "Üsul: sıra-sıra baxmaq və görülən hər kartı yadda saxlamaq."],
              ],
            },
            {
              t: "p",
              text: "Səviyyə nəticənizi izləyir: yaxşı oynasanız qalxır, pis gündə bir az enir. Böyük cədvəllərdə dəqiq bildiyiniz cüt varsa, təsadüfi kart çevirməyin.",
            },
            shot("Cütünü tap", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "meslehetler",
          h2: "Yaddaş oyunları: kartlarda daha çox necə yadda saxlamalı?",
          blocks: [
            {
              t: "ul",
              items: [
                "**Az, amma dəqiq.** Önbaxış zamanı bir sıranı və ya bir küncü yadda saxlayın. Bütün cədvəli tutmağa çalışan adətən heç nəyi dəqiq yadda saxlamır.",
                "**Gördüyünüzü adlandırın.** İçinizdə «pişik, yuxarı sol» demək yalnız şəkildən daha yaxşı yadda qalır.",
                "**Əvvəl kənarlar.** Künclər və kənarlar böyük cədvəlin ortasındakı xanalardan asan yadda qalır.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "«Pulsuz cüt» fəndi",
              text: "Heç bir cüt bilmirsiniz? Əvvəlcə hələ görmədiyiniz **yeni kartı** çevirin. Yadda saxladığınız kartla uyğun gəlsə, cüt sizindir.",
            },
          ],
        },
        {
          id: "ne-mesq-etdirir",
          h2: "Cütünü tap oyunu nəyi məşq etdirir?",
          blocks: [
            {
              t: "p",
              text: "Bu oyun **vizual işçi yaddaşa**, yəni nəyin necə göründüyünü və harada durduğunu qısa müddət saxlayan yaddaşa əsaslanır. Hər səhv cütü tapana qədər yadda saxlamalı olduğunuz daha bir kart və bir yer əlavə edir.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Cütünü tap oyunları gündəlik yaddaşı yaxşılaşdırır.",
                  fact: "Məşq oyundakı nəticənizi etibarlı şəkildə artırır; bunun gündəlik yaddaşa keçdiyinə dair sübut demək olar ki, yoxdur.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Yaddaş həcminiz nə qədərdir?",
              text: "Pulsuz onlayn yaddaş testini keçin: düz və tərsinə rəqəmlər və ya cədvəldə ardıcıllıq.",
              button: "Testə keçin",
            },
          ],
        },
      ],
      faq: [
        { q: "Cütünü tap oyunu necə oynanılır?", a: "Bütün kartlar bağlıdır. Hər gedişdə iki kart çevirirsiniz: eynidirsə, cüt sizindir; deyilsə, geri bağlayır və yerlərini yadda saxlayırsınız. Bütün cütlər tapılanda oyun bitir." },
        { q: "Bu yaddaş oyunu böyüklər üçün də uyğundur?", a: "Bəli: vizual qısamüddətli yaddaşı yoxlamağın sadə və əyləncəli yolu; böyük cədvəllər təcrübəli oyunçulara da çətinlik yaradır. Oyunda irəliləyiş gözləyin; gündəlik həyatda daha yaxşı yaddaş vədlərini tədqiqatlar təsdiqləmir." },
        { q: "Oyunda neçə kart var?", a: "Brainura tətbiqində oyun 16 kartla (8 cüt) başlayır, ən yüksək səviyyələrdə 64 karta (32 cüt) çatır." },
        { q: "Cütünü tap oyunu pulsuzdur?", a: "Bəli. «Cütünü tap» Brainura tətbiqinin 13 pulsuz oyunundan biridir və reklamsızdır. Elə bu səhifədə də onlayn oynaya bilərsiniz." },
        { q: "Ən yaxşı strategiya hansıdır?", a: "Önbaxış zamanı bir neçə yeri dəqiq yadda saxlayın, təxminə keçməzdən əvvəl yeni kartlar çevirin və bildiyiniz cütü dərhal götürün. Böyük cədvəllərdə üsul təsadüfü üstələyir." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sürətli hesab (şifahi hesablama) ─────────────────────────
  {
    key: "quick-math",
    slug: "sifahi-hesablama",
    name: "Sürətli hesab",
    blurb: "Vaxta qarşı şifahi hesab: sadə toplamadan çoxaddımlı əməllərə qədər.",
    page: {
      title: "Şifahi hesablama: böyüklər üçün vaxta qarşı məşq",
      description:
        "Böyüklər üçün şifahi hesablama məşqi: toplamadan bölməyə qədər vaxta qarşı əməllər. Səviyyələr və ağılda daha tez hesablamaq üçün fəndlər.",
      h1: "Şifahi hesablama: «Sürətli hesab» məşqi",
      cluster: "şifahi hesablama · şifahi hesab · ağılda hesablama",
      lead:
        "«Sürətli hesab» belə işləyir: bir misal, seçmək üçün bir neçə cavab və taymer gəlir. Düzgün cavabı mümkün qədər tez seçin: sürət bonus xal qazandırır. Böyüklər üçün şifahi hesablama məşqinin ən qısa forması budur.",
      howToPlay: [
        { title: "Oxuyun", text: "Misal ekranın yuxarısında görünür." },
        { title: "Cavabı seçin", text: "Verilmiş cavablar arasında düzgün olana toxunun." },
        { title: "Ləngiməyin", text: "Sürət hər düzgün cavab üçün bonus xal qazandırır." },
        { title: "Nəticə", text: "Raundun sonunda dəqiqliyinizi və xalınızı görürsünüz." },
      ],
      sections: [
        {
          id: "seviyyeler",
          h2: "Sürətli hesab: səviyyələr necə böyüyür?",
          blocks: [
            {
              t: "table",
              head: ["Səviyyə", "Əməllər", "Variantların sayı"],
              rows: [
                ["1–10", "Toplama, kiçik rəqəmlər", "3–4"],
                ["11–30", "+ çıxma", "səviyyə ilə artır"],
                ["31–40", "+ vurma", "səviyyə ilə artır"],
                ["41+", "+ bölmə; ən yuxarıda 200-ə qədər rəqəmlər", "6-ya qədər"],
              ],
            },
            {
              t: "p",
              text: "Altı variantda təxmin artıq kifayət etmir. Səviyyə nəticələrinizi izləyir; məşq sizi diqqəti cəmləməli olduğunuz, amma hələ qalib gələ bildiyiniz yerdə saxlayır.",
            },
            shot("Sürətli hesab", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "fendler",
          h2: "Ağılda necə hesablamalı: fəndlər",
          blocks: [
            {
              t: "table",
              head: ["Fənd", "Nümunə"],
              rows: [
                ["**Yuvarlaqlaşdırın və düzəldin**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Ədədi bölün**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Əvvəlcə qiymətləndirin**", "Variantlı tapşırıqda kobud təxmin çox vaxt variantların çoxunu dərhal çıxdaş edir"],
                ["**Dayaq nöqtələrini öyrənin**", "15-ə qədər kvadratlar və 25 ilə 12-nin misilləri bir çox misalı dərhal həll edir"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Əvvəl dəqiqlik, sonra sürət. Səhv və tez cavab düzgün və bir az yavaş cavabdan baha başa gəlir.",
            },
          ],
        },
        {
          id: "niye",
          h2: "Böyük yaşda şifahi hesablamanı niyə məşq etməli?",
          blocks: [
            {
              t: "p",
              text: "Ağılda hesablamaq hər bacarıq kimidir: qısa, müntəzəm məşq onu daha sürətli və asan edir. Kafedə hesabı bölərkən, qiymətləri müqayisə edərkən və ya işdə rəqəmi yoxlayarkən lazım olur.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Məşqə faydalı bacarığın təcrübəsi kimi baxın, «beyin gücləndiricisi» kimi yox: beyin məşqləri üzrə tədqiqatlar ən aydın irəliləyişi məhz məşq olunan tapşırıqda tapır. Məktəb üçün şifahi hesab tapşırıqları ayrı kateqoriyadır; bu oyun böyüklər üçündür.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Bəs reaksiyanız nə qədər sürətlidir?",
              text: "Pulsuz reaksiya testini keçin: sahə yaşıla dönən kimi klikləyin.",
              button: "Testə keçin",
            },
          ],
        },
      ],
      faq: [
        { q: "Böyüklər üçün hansı şifahi hesablama məşqi uyğundur?", a: "Səviyyənizə uyğunlaşan və bir az vaxt təzyiqi verən məşq. Brainura tətbiqindəki «Sürətli hesab» hər ikisini edir; «Hesab krossvordu» isə hər rəqəmin iki əməldə düzgün olmalı olduğu tapmaca əlavə edir." },
        { q: "Hansı əməllər var?", a: "Əvvəl toplama, sonra çıxma (11-ci səviyyədən), vurma (31-dən) və bölmə (41-dən)." },
        { q: "Ağılda tez hesablamağı necə öyrənmək olar?", a: "Qısa gündəlik məşq və bir neçə fənd: yuvarlaqlaşdırıb düzəltmək, ədədləri bölmək və 15-ə qədər kvadratlar kimi dayaq nöqtələrini bilmək. Əvvəl dəqiqliyə çalışın, sürət sonra gələcək." },
        { q: "«Sürətli hesab» pulsuzdur?", a: "Bəli, Brainura tətbiqinin pulsuz oyunlarından biridir və reklamsızdır." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
