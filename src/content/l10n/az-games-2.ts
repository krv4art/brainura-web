// Azərbaycanca oyun səhifələri, ikinci hissə (18.12.2026). Nüvələr — docs/growth/seo/pages/games/<key>.az.md. Müraciət «siz».

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./az-games";

const U = "2026-12-18";

export const AZ_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Hesab ilanı (ilan oyunu) ─────────────────────────
  {
    key: "math-snake",
    slug: "ilan-oyunu",
    name: "Hesab ilanı",
    blurb: "İlanı düzgün cavaba yönəldin: səhv rəqəm oyunu bitirir.",
    page: {
      title: "Hesab ilanı: misallarla ilan oyunu",
      description:
        "«Hesab ilanı» misallı ilan oyunudur: ilanı düzgün cavaba yönəldin, səhv rəqəm oyunu bitirir. Bu riyazi ilan oyununun qaydaları və məsləhətləri.",
      h1: "Hesab ilanı: misallı ilan oyunu",
      cluster: "ilan oyunu · Hesab ilanı · riyazi oyun",
      lead:
        "Klassik ilan oyununa yeni bir fənd: oyun sahəsinin üstündə misal durur və ilan düzgün cavabı yeməlidir. Səhv rəqəmi dişləsəniz, oyun bitir. Brainura tətbiqində bu ilan oyununun adı «Hesab ilanı»dır.",
      howToPlay: [
        { title: "Hesablayın", text: "Buludcuqdakı misalı həll edin." },
        { title: "Yönəldin", text: "Ox düymələri ilə ilanı düzgün cavaba aparın." },
        { title: "Səhv olmasın", text: "Səhv rəqəm oyunu dərhal bitirir." },
        { title: "Böyüyün", text: "Hər düzgün cavab yeni misal və daha uzun ilan gətirir. Kənardan o biri tərəfə çıxırsınız, amma öz quyruğunuzu dişləmək olmaz." },
      ],
      sections: [
        {
          id: "iki-tapsiriq",
          h2: "Misallı ilan oyunu: eyni anda iki tapşırıq",
          blocks: [
            {
              t: "p",
              text: "Oyun sizi eyni anda hesablamağa və marşrut planlaşdırmağa məcbur edir. Düşünmək üçün dayanmaq olmur: ilan daim hərəkətdədir, yəni cavab siz istiqamət verərkən gəlməlidir. İrəlilədikcə misallar çətinləşir, ilan isə sürətlənir və uzanır.",
            },
            {
              t: "p",
              text: "Ona görə də burada misaldan çox marşrut pozulur: nəticəni axtararkən başın və quyruğun harada olduğunu və düzgün rəqəmə hansı yolun hələ açıq qaldığını bilmək lazımdır. Şifahi hesab və planlaşdırma eyni diqqət uğrunda yarışır.",
            },
            {
              t: "compare",
              good: { title: "Düzəltmək olar", items: ["Səhv dönmə", "Uzun dolama yol", "Kənardan keçmək"] },
              bad: { title: "Oyun bitir", items: ["Səhv rəqəmi yemək", "Öz quyruğunu dişləmək"] },
            },
            shot("Hesab ilanı", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "meslehetler",
          h2: "Bu ilan oyunu üçün məsləhətlər",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Əvvəl hesablayın, sonra yönəldin", text: "Səhv dönməni düzəltmək olar, səhv rəqəmi yox." },
                { title: "Kənarlardan istifadə edin", text: "Bir tərəfdən çıxıb o biri tərəfdən girmək çox vaxt ən qısa yoldur." },
                { title: "Quyruğa diqqət", text: "İlan böyüdükcə dönmələri elə edin ki, növbəti misal üçün yer qalsın." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium oyun",
              text: "Premium oyunlar Premium tarifinə daxildir. Yaxşı başlanğıc — «Sürətli hesab»: pulsuz riyazi oyun və şifahi hesablama məşqi.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hansı misallar var?", a: "Oyun irəlilədikcə çətinləşən sürətli şifahi hesab misalları." },
        { q: "Adi ilan oyunundan fərqi nədir?", a: "İdarəetmə eynidir, amma düzgün «yem» yalnız biridir: misalın düzgün cavabı. Qalan hər rəqəm oyunu bitirir, ona görə də əvvəl hesablayın, sonra yönəldin." },
        { q: "Oyun pulsuzdur?", a: "Bu, Premium oyundur, Premium tarifinə daxildir. Pulsuz alternativ — «Sürətli hesab»." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Burdon testi ─────────────────────────
  {
    key: "bourdon-test",
    slug: "burdon-testi",
    name: "Burdon testi",
    blurb: "Burdonun korrektura sınağı oyun şəklində: cədvəldəki bütün hədəfləri tapın və sayın.",
    page: {
      title: "Burdon testi: oyun şəklində diqqət testi",
      description:
        "Diqqət oyunu kimi Burdon testi: hərfləri, rəqəmləri, zər xallarını və ya bürcləri sayın. Testin mənşəyi, d2 diqqət testi və səhvlərdən necə qaçmalı.",
      h1: "Burdon testi: klassik diqqət testi oyun kimi",
      cluster: "Burdon testi · diqqət testi · d2 diqqət testi",
      lead:
        "Burdon testi klassik diqqət testinin oyun formasıdır: Brainura tətbiqində işarələrlə dolu cədvəl və bir hədəf var. Cədvəli diqqətlə gözdən keçirin, hədəfin hər rast gəldiyi yeri sayın və vaxt bitməmiş düzgün rəqəmi seçin.",
      howToPlay: [
        { title: "Hədəfə baxın", text: "Cədvəlin üstündə hərf, rəqəm, zərin bir üzü və ya bürc durur." },
        { title: "Tapın və sayın", text: "Hədəfin cədvəldə hər rast gəldiyi yeri sayın." },
        { title: "Rəqəmi seçin", text: "Cavablar arasından düzgün cəmi seçin." },
        { title: "Vaxtında", text: "Vaxt bitməmiş cavab verin. Yüksək səviyyələrdə cədvəllər daha sıx, işarələr daha oxşardır." },
      ],
      sections: [
        {
          id: "rejimler",
          h2: "Dörd rejim",
          blocks: [
            {
              t: "table",
              head: ["Rejim", "Nə sayırsınız", "Çətinlik harada"],
              rows: [
                ["**Hərflər**", "Hədəf hərf", "b və d kimi oxşar hərflər"],
                ["**Rəqəmlər**", "Hədəf rəqəm", "6 və 9 kimi oxşar rəqəmlər"],
                ["**Zər**", "Zərin bir üzü", "Beş və altı xalı bir baxışda ayırmaq"],
                ["**Bürclər**", "Ulduz naxışı", "İşarələr əvəzinə naxışlar"],
              ],
            },
            shot("Burdon testi", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "nedir",
          h2: "Burdon testi nədir?",
          blocks: [
            {
              t: "p",
              text: "Tapşırıq XIX əsrin sonunda hərflərin üstündən xətt çəkdiyiniz təcrübəni təsvir edən fransız psixoloqu **Benjamen Burdona** əsaslanır. Onun variantları — **korrektura sınaqları** — psixologiyada hələ də insanın diqqətinin nə qədər davamlı və seçici olduğunu görmək üçün istifadə olunur: hədəfləri buraxmadan və ya iki dəfə saymadan materialı nə qədər səliqəli gözdən keçirdiyini.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Oyundur, müayinə yox",
              text: "Psixoloqun əlində bu, ciddi prosedurla aparılan ölçmə vasitəsidir. Burada isə böyüklər üçün məşq oyunudur: diqqət testi kimi nəticənin mənası yoxdur, diqqət çatışmazlığı ilə bağlı diaqnozu isə yalnız mütəxəssis qoyur.",
            },
          ],
        },
        {
          id: "aile",
          h2: "Hərflərin üstündən xətt çəkməkdən d2 diqqət testinə: testlər ailəsi",
          blocks: [
            {
              t: "p",
              text: "Burdondan sonra çoxlu oxşar tapşırıq hazırlanıb. Hamısının quruluşu eynidir: gözdən keçirmək üçün çox material, oxşar işarələr arasında az sayda hədəf və dayanmayan vaxt.",
            },
            {
              t: "table",
              head: ["Tapşırıq", "Nə axtarırsınız"],
              rows: [
                ["**Hərflərin korrekturası**", "Çap olunmuş hərf sıraları arasında bir və ya iki hərf"],
                ["**d2 diqqət testi**", "Fərqli sayda cizgisi olan d və p hərfləri arasında iki cizgili d"],
                ["**Bu oyun**", "Hərflər, rəqəmlər, zər üzləri və ya bürclər; üstündən xətt çəkmək əvəzinə saymaq"],
              ],
              note: "Psixologiyada bu tapşırıqlar ciddi qaydalarla aparılır; oyunda isə yalnız məşq üçündür.",
            },
          ],
        },
        {
          id: "sehvsiz",
          h2: "Diqqət testini səhvsiz necə keçməli?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Sabit marşrutla gedin", text: "Oxuyurmuş kimi sətir-sətir. Cədvəldə tullanmaq buraxmağın və iki dəfə saymağın birinci səbəbidir." },
                { title: "Yol boyu sayın", text: "Cəmi bir baxışda görməyə çalışmaq əvəzinə irəlilədikcə sayın." },
                { title: "Oxşar işarələri yoxlayın", text: "Tez ikinci baxış səhv cavabdan ucuz başa gəlir." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Daha bir klassik diqqət məşqi",
              text: "Stroop testi: sözü deyil, rəngi seçin və interferensiya effektinizi ölçün.",
              button: "Onlayn sınayın",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Korrektura sınağı nəyi ölçür?", a: "Davamlı və seçici diqqəti: diqqəti yayındıran işarələr arasında hədəfi uzun müddət və dəqiq axtarmaq bacarığını. Oyun versiyası ölçmək üçün deyil, məşq üçündür." },
        { q: "d2 diqqət testi nədir?", a: "Burdon ailəsindən standartlaşdırılmış korrektura testi: cizgilərinin sayı fərqli olan d və p hərfləri arasında iki cizgili d-ləri işarələyirsiniz. Onu mütəxəssislər aparır; bu oyun başqa şeydir və böyüklər üçün hazırlanıb." },
        { q: "Burdon testi hansı yaşdan aparılır?", a: "Psixologiyada korrektura sınaqlarının uşaqlar və böyüklər üçün ayrı formaları və normaları var, onları mütəxəssis seçir. Bu oyun böyüklər üçün məşqdir və heç bir yaş normasına əsaslanmır." },
        { q: "Bu oyun pulsuzdur?", a: "Bu, Premium oyundur, Premium tarifinə daxildir." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Düzbucaqlılar (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Düzbucaqlılar",
    blurb: "Yapon tapmacası Shikaku: cədvəli rəqəmlərə görə düzbucaqlılara bölün.",
    page: {
      title: "Shikaku: məntiq tapmacasının qaydaları və məsləhətlər",
      description:
        "Shikaku yapon məntiq tapmacalarından biridir: cədvəli içindəki rəqəmə bərabər sahəli düzbucaqlılara bölün. Brainura tətbiqində qaydalar, məsləhətlər və səviyyələr.",
      h1: "Shikaku: düzbucaqlılarla məntiq tapmacası",
      cluster: "Shikaku · məntiq tapmacaları · yapon tapmacaları",
      lead:
        "Shikaku yapon məntiq tapmacasıdır: cədvəli elə düzbucaqlılara bölün ki, hər düzbucaqlıda düz bir rəqəm olsun və bu rəqəm düzbucaqlının sahəsinə bərabər olsun. Yalnız xanaları sayırsınız, qalanı məntiqdir. Brainura tətbiqində oyunun adı «Düzbucaqlılar»dır.",
      howToPlay: [
        { title: "Çəkin", text: "Düzbucaqlı çəkmək üçün barmağınızı cədvəl üzərində sürüşdürün." },
        { title: "Hər hissədə bir rəqəm", text: "Hər düzbucaqlıda düz bir rəqəm olur." },
        { title: "Sahə = rəqəm", text: "Xanaların sayı həmin rəqəmə bərabərdir." },
        { title: "Hamısını doldurun", text: "Bütün cədvəli boşluqsuz və üst-üstə düşmədən örtün. Silmək üçün düzbucaqlıya toxunun." },
      ],
      sections: [
        {
          id: "fiqurlar",
          h2: "Hər rəqəm hansı düzbucaqlılara imkan verir?",
          blocks: [
            {
              t: "table",
              head: ["Rəqəm", "Mümkün düzbucaqlılar", "Necə kömək edir"],
              rows: [
                ["1", "1×1", "Həmişə bir xana: dərhal çəkin"],
                ["4", "1×4, 2×2, 4×1", "Üç fiqur, çox vaxt yalnız biri sığır"],
                ["5, 7 (sadə ədədlər)", "1×5, 5×1 · 1×7, 7×1", "Yalnız düz zolaqlar: ən çoxu iki istiqamət"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Dörd fiqur: qonşular aydınlaşana qədər gözləyin"],
              ],
            },
            shot("Düzbucaqlılar", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "hell",
          h2: "Shikaku necə oynanılır və həll olunur?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Aşkar olandan başlayın", text: "Birlərin və küncdə və ya başqa rəqəmlər arasında sıxışmış rəqəmlərin çox vaxt yalnız bir mümkün fiquru olur." },
                { title: "Boş xanalara baxın", text: "Xanaya yalnız bir rəqəmin düzbucaqlısı çata bilirsə, o xana ona aiddir. Bu, çox vaxt çətin tapmacanın açarıdır." },
                { title: "Sadə ədədlərdən istifadə edin", text: "5 və ya 7 həmişə düz zolaqdır: ən çoxu iki istiqaməti yoxlayırsınız." },
                { title: "Hər gedişdən sonra yoxlayın", text: "Hər düzbucaqlı qonşuların imkanlarını azaldır. Yandakı hansı rəqəmlərin artıq aydınlaşdığına baxın." },
              ],
            },
          ],
        },
        {
          id: "yapon-tapmacalari",
          h2: "Yapon tapmacaları: səviyyələr və mənşə",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "ilk cədvəllər, çoxlu ipucu" },
                { value: "10×10", label: "ən böyük cədvəllər, daha az ipucu" },
                { value: "1", label: "hər tapmacada həll, təxmin lazım deyil" },
              ],
            },
            {
              t: "p",
              text: "Cədvəllər 6×6, 7×7 və 8×8-dən keçərək 9×9 və 10×10-a qədər böyüyür. Tapmaca onu məntiq tapmacaları jurnalları ilə məşhurlaşdıran Yaponiyadan gəlir; dünyada **Shikaku** («dördbucaqlılara bölmək»), Brainura tətbiqində isə «Düzbucaqlılar» adı ilə tanınır.",
            },
            {
              t: "callout",
              kind: "note",
              title: "«Naruto»dakı Shikaku Nara ilə qarışdırmayın",
              text: "Axtarışda «Shikaku» adı «Naruto» animesindəki personajla qarışır. Burada söhbət qələm və kağızla həll olunan rəqəm tapmacasından gedir.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Shikaku-nun qaydaları hansılardır?", a: "Cədvəli elə düzbucaqlılara bölün ki, hər düzbucaqlıda düz bir rəqəm olsun və sahə həmin rəqəmə bərabər olsun. Hər xana yalnız bir düzbucaqlıya aiddir." },
        { q: "Təxmin etmək lazımdırmı?", a: "Xeyr. Brainura tətbiqindəki hər tapmacanın düz bir həlli var və o, yalnız məntiqlə tapılır." },
        { q: "Shikaku-ya oxşar məntiq tapmacaları hansılardır?", a: "Sudoku və kakuro cədvəl üzərində həll olunan eyni rəqəm tapmacaları ailəsindəndir. Sudoku da Brainura tətbiqində var." },
        { q: "«Düzbucaqlılar» pulsuzdur?", a: "Bu, Premium oyundur, Premium tarifinə daxildir." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Emosiyanı tap (emosiyaları tanımaq) ─────────────────────────
  {
    key: "read-the-face",
    slug: "emosiyalari-tanimaq",
    name: "Emosiyanı tap",
    blurb: "Üzdəki emosiyanı adlandırın: geniş təbəssümdən ani nifrətə qədər.",
    page: {
      title: "Emosiyaları tanımaq: üz ifadələri oyunu",
      description:
        "«Emosiyanı tap» oyunu: geniş təbəssümdən nifrətə qədər üz ifadələrində emosiyaları tanıyın və bir-birinə oxşayanları ayırmağı öyrənin.",
      h1: "Emosiyaları tanımaq: üzdəki emosiyalar oyunu",
      cluster: "emosiyaları tanımaq · üz ifadələri · mikroifadələr",
      lead:
        "Prinsip sadədir: üz görünür, siz onun ifadə etdiyi emosiyanı adlandırırsınız. Yüksək səviyyələrdə üz ifadələri incələşir, saniyənin bir hissəsi qədər görünür və ya yalnız gözləri görürsünüz. Beləcə emosiyaları tanımağı qısa raundlarla məşq edirsiniz.",
      howToPlay: [
        { title: "Baxın", text: "Üz görünür. Onun göstərdiyi emosiyaya toxunun." },
        { title: "Tez cavab verin", text: "Nə qədər tez cavab versəniz, hər üz üçün o qədər çox xal alırsınız." },
        { title: "Səhvlərdən öyrənin", text: "Səhv etdiniz? Üz tam ifadəsi ilə görünür və düzgün ad yanır." },
        { title: "Böyüyün", text: "Emosiyalar incələşir, cavablar bir-birinə oxşayır. İrəlilədikcə üz yalnız bir an görünür, bəzən yalnız gözlər." },
      ],
      sections: [
        {
          id: "emosiyalari-tanimaq",
          h2: "Emosiyaları tanımaq: üz ifadələrini necə ayırmalı?",
          blocks: [
            {
              t: "table",
              caption: "Üz ifadələri: nəyə baxmalı",
              head: ["Emosiya", "Əlamətlər"],
              rows: [
                ["**Sevinc** (səmimi)", "Yanaqlar qalxır, göz ətrafında «qaz pəncəsi» qırışları yaranır. Nəzakət təbəssümü çox vaxt yalnız dodaqlarda qalır."],
                ["**Təəccüb**", "Qaşlar qövs kimi qalxır, gözlər geniş açılır, çənə düşür."],
                ["**Qorxu**", "Gözlər yenə geniş açılır, amma qaşlar bir-birinə yaxınlaşır, dodaqlar yanlara dartılır."],
                ["**Qəzəb**", "Qaşlar enir və çatılır, dodaqlar bərk sıxılır."],
                ["**İyrənmə**", "Burun qırışır, üst dodaq qalxır."],
                ["**Nifrət**", "Birtərəfli: dodağın bir küncü dartılıb qalxır."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Qorxu yoxsa təəccüb?",
              text: "Hər ikisində gözlər geniş açılır. Qaşlara baxın: qövs kimi qalxırsa — təəccüb, bir-birinə yaxınlaşırsa — qorxu.",
            },
            shot("Emosiyanı tap", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "uzler",
          h2: "Kodla çəkilən üzlər: necə yaranır?",
          blocks: [
            {
              t: "p",
              text: "Üzləri tətbiqin özü çəkir — hər ifadəni yaradan əzələ hərəkətlərinə əsaslanaraq, tədqiqatçıların istifadə etdiyi **Üz Hərəkətlərinin Kodlaşdırılması Sisteminə (FACS)** görə. Beləcə oyun ifadənin nə qədər güclü olduğunu dəqiq tənzimləyə və eyni emosiyanı fərqli yaşda və görünüşdə olan üzlərdə göstərə bilir.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emosiya: klassik altı üstəgəl nifrət" },
                { value: "1", label: "dənəsi üzün yalnız bir tərəfində görünür" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Bəs mikroifadələr?",
              text: "Yüksək səviyyələrdə üzün qısa görünməsi mikroifadələr deyilən şeyi xatırladır. Amma bu, üzlərə diqqət məşqidir, «yalan detektoru» yox: mimikadan insanın yalan danışıb-danışmadığını etibarlı şəkildə müəyyən etmək olmur.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Emosiyaları daha yaxşı tanımağı öyrənmək olarmı?", a: "Məşqlə insanlar belə tapşırıqlarda üz ifadələrini daha tez və dəqiq tanıyır. Real söhbətdə kontekst, səs və bədən duruşu da vacibdir: oyuna empatiya testi kimi deyil, diqqət məşqi kimi baxın." },
        { q: "Oyunda hansı emosiyalar var?", a: "Sevinc, kədər, qəzəb, qorxu, təəccüb, iyrənmə və nifrət — müxtəlif güclə." },
        { q: "Bu, emosional intellekt testidir?", a: "Xeyr. Emosional intellekt testləri davranış və münasibətlər haqqında sorğulardır. «Emosiyanı tap» üz ifadələrini tanıma oyunudur." },
        { q: "Oyun pulsuzdur?", a: "Bu, Premium oyundur, Premium tarifinə daxildir. Xoş və xoşagəlməz ifadələr üzrə daha sürətli oyun olan «Empat» da Premium tarifinə daxildir." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Güzgüdə rəsm ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "guzgude-resm",
    name: "Güzgüdə rəsm",
    blurb: "Şəklin ikinci yarısını oxa görə simmetrik çəkin.",
    page: {
      title: "Güzgüdə rəsm: şəklin simmetrik yarısını çəkin",
      description:
        "Fəza təfəkkürü oyunu kimi güzgüdə rəsm: şəklin simmetrik yarısını xana-xana tamamlayın. Güzgü simmetriyasının qaydası, səviyyələr və məsləhətlər.",
      h1: "Güzgüdə rəsm: simmetrik şəkli tamamlayın",
      cluster: "güzgüdə rəsm · güzgü simmetriyası · fəza təfəkkürü",
      lead:
        "Bu oyunda şəklin yarısı cədvəl üzərində durur. O biri yarısını çəkin: qırıq oxa qoyulmuş güzgüdəki əksin eynisini — barmağınızla, xana-xana.",
      howToPlay: [
        { title: "Oxdan başlayın", text: "Qırıq xətt üzərindəki başlanğıc nöqtəsinə toxunun." },
        { title: "Çəkin", text: "Barmağınızı hərəkət etdirin. Xətt düz qalır, istiqamət dəyişəndə künc sabitlənir." },
        { title: "Ehtiyatla düzəldin", text: "Öz xəttinizin üstü ilə geri qayıtmaq onu silir, amma silinən hər künc dəqiqliyə başa gəlir." },
        { title: "Finiş", text: "Finiş halqasına çatın və yarının nə qədər dəqiq alındığını görün." },
      ],
      sections: [
        {
          id: "niye-cetin",
          h2: "Simmetrik yarını çəkmək niyə göründüyündən çətindir?",
          blocks: [
            {
              t: "p",
              text: "Güzgü sağı və solu dəyişir, yuxarı və aşağını isə yerində saxlayır. Əl fiquru olduğu kimi köçürmək istəyir, ona görə də hər dönmə kiçik bir qərardır: oxa doğru, yoxsa oxdan uzağa? Xətt oxdan nə qədər uzaqlaşsa, məsafəni itirmək bir o qədər asandır: ilk küncdəki bir xanalıq səhvi finişə qədər daşıyırsınız.",
            },
            {
              t: "table",
              head: ["Səviyyə", "Çəkərkən nə görürsünüz"],
              rows: [
                ["1–10", "Düzgün yol — solğun iz kimi"],
                ["11+", "Heç nə: kor çəkirsiniz, həll finişdə görünür"],
                ["Daha yuxarı", "Şəkildə daha çox künc və daha çox ayrı hissə"],
              ],
            },
            shot("Güzgüdə rəsm", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "guzgu-simmetriyasi",
          h2: "Güzgü simmetriyası: qayda üç sətirdə",
          blocks: [
            {
              t: "p",
              text: "Güzgü simmetriyası hər yerdədir: kəpənək qanadları, çox binanın fasadı, yarpaq, heç vaxt tam simmetrik olmasa da öz üzümüz. Onu daim gördüyümüz üçün təkrarlamaq asan görünür. Beyin simmetrik fiquru dərhal tanıyır, amma onu nöqtə-nöqtə qurmaq başqa işdir: məsafələri ölçmək və istiqamətləri ağılda çevirmək lazımdır.",
            },
            {
              t: "table",
              head: ["Nümunədə", "Çəkdiyiniz yarıda"],
              rows: [
                ["Oxdan iki xana solda", "Oxdan iki xana sağda"],
                ["Sağa-yuxarı gedən xətt", "Sola-yuxarı gedən xətt"],
                ["Yuxarıda künc", "Eyni hündürlükdə künc"],
              ],
              note: "Oxa qədər məsafələr eyni qalır, üfüqi istiqamətlər tərsinə çevrilir, hündürlük dəyişmir.",
            },
          ],
        },
        {
          id: "meslehetler",
          h2: "İkinci yarını dəqiq çəkmək üçün məsləhətlər",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Əvvəl gözlə izləyin", text: "Başlamazdan əvvəl nümunəyə bir baxış sonradan silməni azaldır." },
                { title: "Təxmin etməyin, xana sayın", text: "Güzgüdə əks olunan hər künc oxdan orijinal qədər uzaqdadır." },
                { title: "Küncdən küncə", text: "Nümunənin növbəti küncünü tapın, yerini güzgüdə əks etdirin və yalnız sonra xətti çəkin." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Güzgünün özünü çəkmək deyil",
              text: "Bu sözlərlə axtaranda çox vaxt güzgünün karandaş rəsmi çıxır. Burada məqsəd güzgünü çəkmək deyil, şəklin güzgü əksini tamamlamaqdır. Laboratoriyadakı güzgü testi də fərqlidir: orada öz əlinizi yalnız güzgüdə görərək fiquru izləyirsiniz.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Bu oyun nəyi məşq etdirir?", a: "Fəza təfəkkürünü: fiquru ağılda saxlamağı və çevirməyi. Bu, məhz həmin bacarığın əyləncəli məşqidir; beyin üçün böyük fayda vədlərini tədqiqatlar təsdiqləmir." },
        { q: "İki əllə eyni anda çəkməklə eynidir?", a: "Xeyr. İki əllə eyni anda çəkmək koordinasiyadır: bunun üçün Brainura tətbiqində «Sinxron rəsm» oyunu var. Burada bir əl simmetrik yarını çəkir." },
        { q: "Bu, güzgü testidir?", a: "Xeyr. Klassik testdə əlinizi güzgüdə izləyərək fiqurun üstündən keçirsiniz. Burada əlinizi adi şəkildə görürsünüz və güzgü yarısını özünüz çəkirsiniz." },
        { q: "Oyun pulsuzdur?", a: "Bu, Premium oyundur, Premium tarifinə daxildir." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Güzgü oxunuşu (güzgü yazısı) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "guzgu-yazisi",
    name: "Güzgü oxunuşu",
    blurb: "Güzgü əksi kimi yazılmış mətni oxuyun və suala cavab verin.",
    page: {
      title: "Güzgü yazısı: güzgü əksində yazılmış mətni oxuyun",
      description:
        "Güzgü yazısı ilə və ya tərsinə yazılmış qısa mətn və sual. Güzgü yazısı niyə çətin oxunur, tərs mətni oxumaq necə sürətlənir və Leonardo da Vinçi.",
      h1: "Güzgü yazısı: güzgüdə əks olunmuş və çevrilmiş mətn",
      cluster: "güzgü yazısı · tərs yazı · güzgü oxunuşu",
      lead:
        "Qısa mətn güzgü yazısı ilə yazılıb — sanki onu güzgüdə görürsünüz. Vaxt bitməmiş oxuyun və suala cavab verin. Oyunun bir «qardaşı» da var: mətnin başıaşağı durduğu «Tərsinə oxunuş».",
      howToPlay: [
        { title: "Oxuyun", text: "Güzgü əksindəki mətni diqqətlə oxuyun. Səviyyənin icazə verdiyi qədər vaxtınız var." },
        { title: "Cavab verin", text: "Oxuduğunuzla bağlı suala cavab verin." },
        { title: "Böyüyün", text: "Yüksək səviyyələrdə bəzi sözlər bulanıqlaşır, hərflər bir-birinə yaxınlaşır, mətn əyilir." },
      ],
      sections: [
        {
          id: "niye-cetin",
          h2: "Güzgü yazısı niyə çətin oxunur?",
          blocks: [
            { t: "p", text: "Təcrübəli oxucu bütöv sözü bir baxışda tanıyır. Mətni güzgüdə əks etdirsəniz, bu qısa yol itir:" },
            {
              t: "ul",
              items: [
                "**b** və **d**, **p** və **q** kimi hərflər bir-birinə çevrilir;",
                "sözlərin tanış görünüşü itir;",
                "gözləriniz sağdan sola getməli olur.",
              ],
            },
            {
              t: "p",
              text: "Ona görə də belə mətni oxumaq əvvəlcə yavaş gedir: demək olar ki, hərf-hərf oxuyursunuz, güzgü fiqurları tanış gəldikcə sürətlənirsiniz. Mətndən sonra sual gəldiyi üçün açmaq kifayət etmir: diqqətiniz hərflərdə olarkən məzmunu da yadda saxlamalısınız.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Tətbiqsiz sınayın",
              text: "Adınızı kağıza yazın, yazılı tərəfi şüşəyə və ya güzgüyə tutun və əksini ucadan oxuyun. Sonra eyni şeyi daha uzun cümlə ilə edin. Adətən ilk söz çətinliklə gəlir, bir neçə saniyədən sonra isə göz güzgü hərflərini tutmağa başlayır: oyunun məşq etdirdiyi məhz budur, sadəcə evdə.",
            },
            shot("Güzgü oxunuşu", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Güzgü yazısı: Leonardo da Vinçidən bu oyuna",
          blocks: [
            {
              t: "p",
              text: "Bu yazının ən məşhur ustası Leonardo da Vinçidir: o, dəftərlərini sağdan sola, güzgü əlyazması ilə doldururdu.",
            },
            {
              t: "table",
              head: ["Oyun", "Mətn necə çevrilib", "Giriş"],
              rows: [
                ["**Tərsinə oxunuş**", "Başıaşağı", "Pulsuz"],
                ["**Bu oyun**", "Soldan sağa güzgü əksi", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Yazmağı yenicə öyrənən uşaqlarda hərfləri və sözləri tərsinə yazmaq tez-tez rast gəlinir və adətən özbaşına keçir. Narahatsınızsa, mütəxəssislə (müəllim, loqoped və ya həkim) danışın: bu oyun bu barədə heç nə demir.",
            },
          ],
        },
        {
          id: "meslehetler",
          h2: "Güzgü mətnini daha tez oxumaq üçün",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Sağdan başlayın", text: "Sətrin əvvəlini tapın və iki-üç sözlük bloklarla oxuyun." },
                { title: "Mənaya arxalanın", text: "Mövzu aydındırsa, çox sözü ilk hərflərindən təxmin edirsiniz." },
                { title: "Geri qayıtmayın", text: "Oxumağa davam edin: sual hər sözlə deyil, əsas fikirlə bağlıdır." },
              ],
            },
            {
              t: "cta",
              href: "/meqaleler/suretli-oxu",
              title: "Bəs adi mətni nə qədər tez oxuyursunuz?",
              text: "Sürətli oxu haqqında məqalə: göz sətir boyunca necə hərəkət edir və nə həqiqətən kömək edir.",
              button: "Məqaləni oxuyun",
            },
          ],
        },
      ],
      faq: [
        { q: "Güzgü mətnini oxumağı məşq etməyin mənası varmı?", a: "Avtomatlaşmış bacarığı yenidən çətinləşdirməyin əyləncəli yoludur; məşqlə daha tez oxuyursunuz. Ümumilikdə oxumağı və ya düşünməyi yaxşılaşdırdığına dair sübut yoxdur: buna çağırış kimi baxın." },
        { q: "Belə yazmaqdan fərqi nədir?", a: "Eyni şeyin iki üzü: yazanda Leonardo kimi güzgü əlyazması ilə yazırsınız; burada isə belə mətni oxuyursunuz." },
        { q: "Tərs oxumaq da eyni şeydir?", a: "Demək olar. Tərs oxumaq adətən sözləri sondan əvvələ oxumaq deməkdir; burada isə bütün mətn güzgü əksindədir, yəni hərflərin özləri də tərsinədir." },
        { q: "Oxu oyunları pulsuzdur?", a: "«Tərsinə oxunuş» pulsuzdur, bu oyun isə Premium tarifinə daxildir." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (şəkilli riyazi tapmacalar) ─────────────────────────
  {
    key: "mathmoji",
    slug: "sekilli-riyazi-tapmacalar",
    name: "Mathmoji",
    blurb: "Şəkillərlə misallar: hər simvolun qiymətini tapın və son sətri həll edin.",
    page: {
      title: "Şəkilli riyazi tapmacalar: emojili misallar",
      description:
        "Böyüklər üçün şəkilli riyazi tapmacalar: hər simvolun arxasındakı rəqəmi tapın və son misalı həll edin. Cavablı nümunə və məlum tələlər.",
      h1: "Şəkilli riyazi tapmacalar: «Mathmoji» oyunu",
      cluster: "şəkilli riyazi tapmaca · meyvəli misallar · emoji tapmaca",
      lead:
        "Simvolların rəqəmləri əvəz etdiyi bir neçə misal. Hər şəklin qiymətini tapın və son sətri həll edin. Belə tapmacalar sosial şəbəkələrdə gəzir; Brainura tətbiqində oyunun adı «Mathmoji»dir.",
      howToPlay: [
        { title: "Baxın", text: "Hər simvol müəyyən bir rəqəmi bildirir." },
        { title: "Addım-addım həll edin", text: "Bir məchullu misaldan başlayın, sonra yerinə qoyun." },
        { title: "Cavab verin", text: "Son sətri həll edin və düzgün cavabı seçin." },
      ],
      sections: [
        {
          id: "numune",
          h2: "Şəkilli riyazi tapmaca: cavablı nümunə",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Yalnız bir növ simvol var, yəni bir alma **10**-dur." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + iki banan = 18, yəni bir banan **4**-dür." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "usul",
          h2: "Dörd addımlı üsul",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Ən asan sətri tapın", text: "Bir növ simvolu olan və ya iki simvoldan birini artıq bildiyiniz sətir." },
                { title: "Qiyməti yazın", text: "Ağılda və ya kağızda: 🍎 = 10. Hissə güvənməyin." },
                { title: "Yerinə qoyun", text: "Tapdığınız qiyməti digər sətirlərə qoyun: hər sətirdə indi bir məchul az olur." },
                { title: "Son sətri yenidən oxuyun", text: "Cavab seçməzdən əvvəl işarələri, simvolların sayını və nəyin soruşulduğunu yoxlayın." },
              ],
            },
            {
              t: "p",
              text: "Bu, məktəbdəki tənliklər sistemi ilə eyni yanaşmadır; sadəcə x və y əvəzinə meyvələr və heyvanlar var. Addım-addım gedən gözlə təxmin edəndən xeyli az səhv edir.",
            },
          ],
        },
        {
          id: "teleler",
          h2: "Meyvəli misallarda tələlərə düşməmək",
          blocks: [
            {
              t: "p",
              text: "Səhv cavablar təsadüfi deyil: tipik səhvlərdən götürülür. Həddən artıq asan cavabı yoxlamağa dəyər:",
            },
            {
              t: "ul",
              items: [
                "**qarışdırılmış işarə**: + yerinə − oxumaq;",
                "**unudulmuş vuruq**: simvolu iki dəfə yerinə bir dəfə saymaq;",
                "**bir artıq və ya bir əskik** cavab;",
                "iki simvolun **qarışdırılmış qiymətləri**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Bəzi tapmacalarda sual tərsinədir: onda simvolun qiyməti və ya misaldakı çatışmayan işarə soruşulur. Əvvəl nəyin soruşulduğunu oxuyun, sonra hesablayın.",
            },
          ],
        },
        {
          id: "sosial-sebekeler",
          h2: "Bu tapmacalar niyə bu qədər paylaşılır?",
          blocks: [
            {
              t: "p",
              text: "Belə misallar zarafat kimi görünür, amma əsl cəbrdir: hər simvol dəyişəndir, həll isə məktəbdəki yerinə qoyma üsulunun eynisidir. Sadə şəkillər və hiyləgər son sətir: məhz buna görə paylaşılır və cavabı mübahisə doğurur.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Riyaziyyatı yaxşı bilmək lazımdırmı?", a: "Xeyr. Misallar sadədir, çətinlik diqqətli oxumaqda və addım-addım məntiqdədir." },
        { q: "Bunlar uşaqlar üçün tapmacalardır?", a: "İlk səviyyələri hər kəs keçir, sonrası isə böyüklər üçün hazırlanmış daha hiyləgər tapmacalardır: cavablarda tələlər və tərs suallar." },
        { q: "«Mathmoji» pulsuzdur?", a: "Bu, Premium oyundur, Premium tarifinə daxildir." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Xətt boyunca ─────────────────────────
  {
    key: "line-tracing",
    slug: "xetti-izlemek",
    name: "Xətt boyunca",
    blurb: "Dolaşıq xətlər arasında bir xətti gözlə izləyin və harada bitdiyini tapın.",
    page: {
      title: "Xətti izləmək: böyüklər üçün vizual qavrayış məşqi",
      description:
        "«Xətt boyunca»: dolaşıq xətlər arasında bir xətti yalnız gözlə izləyin və harada bitdiyini tapın. Böyüklər üçün vizual qavrayış və diqqət məşqi.",
      h1: "Xətti izləmək: bir xətti gözlə izləyin",
      cluster: "xətti izləmək · vizual qavrayış · xətt labirinti",
      lead:
        "Solda rəqəmlər, sağda hərflər, ortada isə kəsişən xətlərdən yumaq. Bir xətti yalnız gözlə izləyin və onun bitdiyi hərfə toxunun. Bu, məktəbəqədər xətt tapşırığı deyil: onlarla kəsişmə və taymer var.",
      howToPlay: [
        { title: "Başlanğıcı tapın", text: "Yumağın altında rəqəm görünür. Onun xəttini sol tərəfdə tapın." },
        { title: "Gözlə izləyin", text: "Xətti barmaqsız, bütün kəsişmələrdən keçərək izləyin." },
        { title: "Sona toxunun", text: "Xəttin bitdiyi hərfə toxunun." },
        { title: "Böyüyün", text: "Yüksək səviyyələrdə daha çox xətt, kəsişmə və ilmək olur." },
      ],
      sections: [
        {
          id: "mense",
          h2: "Bu ideya haradan gəlir?",
          blocks: [
            {
              t: "p",
              text: "Oyun görmə və diqqət tədqiqatlarından olan tapşırığa — **Qroffmanın vizual izləmə testinə** əsaslanır: yumaqdakı xətti barmaqdan istifadə etmədən baxışla izləyirsiniz. Onlarla başqa xətt diqqəti yayındırmağa çalışarkən gözləriniz bir yolda qalmalıdır.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Kağızda sınayın",
              text: "Qələmlə bir-birini mümkün qədər çox kəsən beş uzun, əyri xətt çəkin, sola rəqəmlər, sağa hərflər yazın və kimdənsə yalnız gözlə 3 nömrəli xəttin harada bitdiyini deməsini xahiş edin. Sonra rolları dəyişin. Kəskin kəsişmələrin ən çətin yerlər olduğunu dərhal görəcəksiniz: oyunda da səhvlərin çoxu məhz oradadır.",
            },
            shot("Xətt boyunca", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "meslehetler",
          h2: "Xətti izləmək: onu necə itirməməli?",
          blocks: [
            {
              t: "ul",
              items: [
                "**Kəsişmələrdə yavaşlayın.** Səhvlərin çoxu iki xəttin iti bucaq altında toxunduğu yerlərdə olur. Davam etməzdən əvvəl xəttin hara getdiyini yoxlayın.",
                "**Əl olmadan.** Barmaqla daha asandır, məhz ona görə də bu oyun gözlərinizlə bağlıdır.",
                "**Xətti itirdiniz? Yenidən başlayın.** Yumağın ortasında təxmin etmək əvəzinə başlanğıca qayıdın.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Yalnız gözlər üçün daha bir məşq",
              text: "Şulte cədvəli: periferik görmə ilə 1-dən 25-ə qədər rəqəmləri ardıcıl tapın.",
              button: "Onlayn sınayın",
            },
          ],
        },
      ],
      faq: [
        { q: "Bu məşq nəyi inkişaf etdirir?", a: "Bu, vizual qavrayış məşqidir: diqqəti yayındıran xətlər arasında bir xətti izləmək gözün izləmə hərəkətlərini və seçici diqqəti tələb edir. Hər beyin oyununda olduğu kimi, əsasən oyunun özündə inkişaf edirsiniz." },
        { q: "Xətti niyə barmaqla izləmək olmaz?", a: "Barmaqla xeyli asandır: gözlər sürüşəndə barmaq yeri saxlayır. Məqsəd yolu yalnız baxışla saxlamaqdır." },
        { q: "Bu, uşaqlar üçün xətt tapşırığıdır?", a: "Məktəbəqədər vizual qavrayış vərəqələri başqa şeyi məşq etdirir. Bu oyun böyüklər üçündür: onlarla kəsişən xətt, ilməklər və taymer." },
        { q: "Bu oyun pulsuzdur?", a: "Bəli, Brainura tətbiqinin pulsuz oyunlarından biridir və reklamsızdır." },
      ],
      updated: U,
    },
  },
];
