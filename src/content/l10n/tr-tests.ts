// Türkçe test sayfaları (tr.brainura.app, 02.12.2026, sahibin kararı: en/…/nl ile aynı sayfa seti).
// Çekirdekler — docs/growth/seo/pages/tests/<key>.tr.md, durum — STATUS_tr.md (uygulama deposu).
// Arama hacimleri: Google Keyword Planner, Türkiye, 01.12.2026 (semantics_tr.md).
// Olgular ve kaynaklar EN ile aynı. Hitap “sen” (uygulamadaki gibi), tırnak “…”, yüzde işareti başta (%50).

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

/** Türkçe adresler (metin içi bağlantılar için). */
const P = {
  stroop: "/beyin-testleri/stroop-testi",
};

export const TR_TESTS: TestPageContent[] = [
  // ───────────────────────── Refleks testi ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "refleks-testi",
    name: "Refleks testi",
    blurb: "Alan yeşile döner dönmez dokun. Beş deneme, milisaniye cinsinden ortalaman.",
    title: "Refleks testi: tepki süreni online ölç",
    description:
      "Ücretsiz online refleks testi: alan yeşile döner dönmez tıkla ve tepki süreni milisaniye cinsinden ölç. Normal tepki süresi nedir, neye bağlıdır?",
    h1: "Online refleks testi",
    lead:
      "Alanın yeşile dönmesini bekle, sonra olabildiğince hızlı tıkla (ya da ekrana dokun veya boşluk tuşuna bas). Beş denemeden sonra bu refleks testi, milisaniye cinsinden ortalama tepki süreni gösterir. Ücretsiz, kayıt gerekmez.",
    sections: [
      {
        id: "nasil-calisir",
        h2: "Refleks testi nasıl çalışır?",
        blocks: [
          { t: "p", text: "Bu bir **basit tepki** testidir: tek sinyal, tek cevap." },
          {
            t: "steps",
            items: [
              { title: "Başla", text: "Alana tıkla: kırmızıya döner." },
              { title: "Bekle", text: "1,5 ile 4,5 saniye arası: anı tahmin edemezsin." },
              { title: "Yeşilde tıkla", text: "Süre, alan yeşile döndüğü anda başlar ve tıklaman, dokunman ya da tuşa basmanla durur." },
              { title: "Beş kez", text: "Her süreyi, en hızlı ve en yavaş denemeyi ve ortalamayı görürsün." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Adil bir reaksiyon testi için tek tek tıklamalara değil, **ortalamaya** bak: tek bir şanslı tıklama bir şey söylemez, art arda beş deneme tesadüfü dengeler. En iyi ortalaman bu tarayıcıda saklanır.",
          },
        ],
      },
      {
        id: "normal",
        h2: "İnsanın tepki süresi: normal olan ne?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "ışığa, laboratuvarda" },
              { value: "≈ 160 ms", label: "sese, laboratuvarda" },
              { value: "250–350 ms", label: "tarayıcı testlerinde tipik" },
            ],
          },
          {
            t: "p",
            text: "İnsanın tepki süresi 150 yılı aşkın süredir ölçülüyor. Laboratuvar araştırmalarını derleyen incelemeler, üniversite öğrencileri için ışığa yaklaşık 190 ms, sese yaklaşık 160 ms veriyor; bu değerler neredeyse hiç gecikme eklemeyen cihazlarla ölçülmüş.",
          },
          {
            t: "p",
            text: "Online bir test her zaman daha fazlasını gösterir. 60 Hz'lik bir ekran yalnızca her 16,7 ms'de bir yeni görüntü çizer, tarayıcının yeşili göstermesi zaman alır; fare, klavye ve özellikle dokunmatik ekran da kendi gecikmesini ekler. Aynı kişide iki cihaz arasındaki fark 30 ila 60 ms olabilir.",
          },
          {
            t: "table",
            head: ["Bu testteki ortalama", "Genellikle ne anlama gelir"],
            rows: [
              ["200 ms altı", "Çok hızlı ya da çok hızlı donanım (kablolu fare, yüksek yenileme hızlı ekran)"],
              ["200–250 ms", "Hızlı tepki"],
              ["250–350 ms", "Tarayıcı testleri için olağan aralık"],
              ["350 ms üstü", "Her zamankinden yavaş: çoğu zaman telefon, yorgunluk ya da dikkat dağınıklığı"],
            ],
            note: "Bir yol gösterici, norm değil. Test tıbbi bir muayenenin yerini tutmaz: sonuç sağlığın hakkında bir şey söylemez.",
          },
        ],
      },
      {
        id: "isik-ses",
        h2: "Işık mı ses mi: hangisine daha hızlı tepki veririz?",
        blocks: [
          {
            t: "p",
            text: "Sese ışıktan daha hızlı tepki veririz: laboratuvarda yaklaşık 160 ms'ye karşı 190 ms. Bu yüzden ses sinyali kullanan bir test her zaman görsel bir testten daha iyi sayılar verir ve farklı testlerin sonuçları doğrudan karşılaştırılamaz.",
          },
          {
            t: "p",
            text: "Burada sinyal görsel: alanın rengi değişiyor. Yani ekran, bakış mesafen ve odadaki ışık da hesaba girer.",
          },
        ],
      },
      {
        id: "etkenler",
        h2: "Tepki süresini neler etkiler?",
        blocks: [
          {
            t: "table",
            head: ["Etken", "Etkisi"],
            rows: [
              ["**Uyku**", "Uykusuzluk tepkiyi güvenilir biçimde yavaşlatır, düzensizleştirir ve dikkatte boşluklar yaratır."],
              ["**Yaş**", "Birleşik Krallık'ta binlerce yetişkinin analizi, basit tepkinin yaşla birlikte yavaş yavaş uzadığını ve insanlar arasındaki farkların büyüdüğünü gösterdi."],
              ["**Dikkat**", "Dalıp giden düşünceler, titreşen bir telefon ya da uzun bir seri milisaniyelere mal olur."],
              ["**Isınma**", "Bir serinin ilk denemeleri genellikle en yavaşlarıdır."],
              ["**Cihaz**", "Ekranın yenileme hızı, giriş gecikmesi ve tarayıcının yükü."],
            ],
          },
        ],
      },
      {
        id: "basit-secimli",
        h2: "Basit tepki ve seçimli tepki: reaksiyon testi türleri",
        blocks: [
          {
            t: "table",
            head: ["Görev", "Beynin yapması gereken", "Örnek"],
            rows: [
              ["**Basit**", "Bir sinyali fark etmek ve tek bir cevap vermek", "Bu test"],
              ["**Seçimli**", "Birkaç cevaptan birini seçmek: seçenek arttıkça karar süresi uzar (Hick yasası, 1952)", "Her renk için ayrı bir tuş"],
              ["**Girişimli**", "Ayrıca otomatik, yanlış bir tepkiyi frenlemek", "[Stroop testi](/beyin-testleri/stroop-testi)"],
            ],
          },
        ],
      },
      {
        id: "adil-sonuc",
        h2: "Adil bir sonuç için ipuçları",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Hazır ol", text: "Parmağını farenin tuşuna, dokunmatik yüzeye ya da boşluk tuşuna koy." },
              { title: "Bilgisayarı rahatlat", text: "Ağır sekmeleri kapat ve dizüstünün güç tasarrufunu kapat." },
              { title: "Isın", text: "Bir deneme serisi yap, sadece sonraki iki üç seriyi say." },
              { title: "Adil karşılaştır", text: "Yalnızca aynı cihazdaki kendi önceki sonuçlarınla." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Peki trafikteki tepki süresi?",
            text: "Fren mesafesi hesaplanırken tepki süresi genellikle yaklaşık bir saniye alınır. Bu, bu testteki 250 ms ile çelişmez: direksiyon başında beklenmedik bir tehlikeyi önce görmen, tanıman, frene basmaya karar vermen ve ayağını pedala götürmen gerekir. Burada ise parmağın hazırken bildiğin tek bir sinyali bekliyorsun.",
          },
        ],
      },
      {
        id: "gelistirmek",
        h2: "Refleksler geliştirilebilir mi?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Bir oyunda reflekslerini çalıştıran herkes her konuda hızlanır.",
                fact: "Çalıştığın görevde hızlanırsın. Bunun çok farklı gündelik becerilere aktarıldığına dair kanıt çok daha azdır.",
              },
            ],
          },
          {
            t: "p",
            text: "Hızlı tepkinin güvenilir temeli uyku, düzenli hareket ve daha az dikkat dağınıklığıdır. Bu tür meydan okumaları seviyorsan Brainura'da “Refleks” oyunu ve hafıza, dikkat, hız ve mantık için 25 kısa oyun daha var; zorluk sana göre ayarlanır.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "İyi bir tepki süresi kaç ms?",
        a: "Bunun gibi bir tarayıcı testinde 250 ms'nin altındaki ortalama hızlı sayılır ve birçok kişi 250 ile 350 ms arasındadır. Cihazın kendi gecikmesini eklediği için sayı en çok aynı ekran ve aynı fareyle kendi sonuçlarını karşılaştırmaya yarar.",
      },
      {
        q: "Ortalama insan tepki süresi nedir?",
        a: "Özel cihazlarla yapılan laboratuvar çalışmalarında genç yetişkinlerin basit görsel tepkisi 190–250 ms civarındadır; sese tepki genellikle ışığa tepkiden biraz hızlıdır. Tarayıcı testlerinde ekran ve giriş gecikmesi yüzünden değer daha yüksektir.",
      },
      {
        q: "F1 pilotlarının refleks testi ne kadar?",
        a: "Pilotların ışıklı tahtalarda ölçülen süreleri sık sık 200 ms civarı ya da altı olarak aktarılır; ancak bunlar özel donanımla ve antrenmanlı kişilerde ölçülür. Senin sonucunu bir tarayıcı testinde, telefon ya da fare gecikmesiyle onlarınkiyle karşılaştırmak adil olmaz.",
      },
      {
        q: "Telefonda tepkim neden daha yavaş?",
        a: "Akıllı telefonun dokunmatik ekranı ve ekranı, renk değişimi ile dokunmanın algılanması arasına gecikme ekler. En düşük değerler kablolu fare ve yüksek yenileme hızlı monitörlü bir bilgisayarda elde edilir.",
      },
      {
        q: "Yaşla birlikte yavaşlar mıyız?",
        a: "Ortalamada evet. Büyük çalışmalar, basit tepkinin yetişkinlik boyunca yavaş yavaş uzadığını, ileri yaşta daha belirgin olduğunu ve insanlar arasındaki farkların büyük olduğunu gösteriyor.",
      },
      {
        q: "Bu tıbbi bir refleks testi mi?",
        a: "Hayır. Doktorların yaptığı refleks testleri (örneğin diz refleksi ya da akustik refleks testi) sinir sistemini muayene eder ve bambaşka bir şeydir. Bu sayfa yalnızca bir sinyale ne kadar hızlı tepki verdiğini ölçer.",
      },
      {
        q: "Erken tıklarsam ne olur?",
        a: "Deneme sayılmaz ve tur tekrarlanır. Yeşilden önceki bekleme süresi rastgeledir (1,5 ile 4,5 saniye arası), yani tahmin etmeye çalışmak işe yaramaz.",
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
      title: "Reflekslerini her gün çalıştır",
      body: "Brainura'da “Refleks” oyunu ve hafıza, dikkat ve mantık için 25 kısa oyun daha var. Günde beş dakika, reklamsız.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop testi ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-testi",
    name: "Stroop testi",
    blurb: "Kelimeyi değil, mürekkebin rengini seç. Stroop etkini ölç.",
    title: "Stroop testi online: Stroop etkini ölç",
    description:
      "Stroop testini online çöz: kelimeyi değil, mürekkebin rengini seç. Milisaniye cinsinden Stroop etkin ve okumanın neden ayağına dolandığı.",
    h1: "Online Stroop testi",
    lead:
      "Renkli mürekkeple bir renk adı görünür. Okuduğun kelimeye değil, **mürekkebin rengine** tıkla. Bu renk kelime testi kolay görünür, ta ki kelime ile renk çelişene kadar.",
    sections: [
      {
        id: "nasil-calisir",
        h2: "Stroop testi nasıl çalışır: kelimeler ve renkler",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "kelime, tek tek" },
              { value: "4", label: "renk: kırmızı, yeşil, mavi, sarı" },
              { value: "½", label: "kelimelerin rengiyle uyumlu" },
            ],
          },
          {
            t: "p",
            text: "Kelimelerin yarısında anlam ve renk aynıdır (**uyumlu**), diğer yarısında değildir (**uyumsuz**). Mürekkep renginin düğmesine tıkla ya da klavyede K, Y, M veya S'ye bas.",
          },
          {
            t: "table",
            caption: "Sonucun",
            head: ["Değer", "Anlamı"],
            rows: [
              ["Uyumlu", "Uyumlu kelimelerde ortalama süre"],
              ["Uyumsuz", "Uyumsuz kelimelerde ortalama süre"],
              ["**Stroop etkisi**", "Aradaki fark: girişimin bedeli"],
              ["Doğruluk", "Doğru cevapların oranı; süreler yalnızca doğru cevaplardan hesaplanır"],
            ],
          },
        ],
      },
      {
        id: "ornek",
        h2: "Sonucunu nasıl okursun: bir örnek",
        blocks: [
          {
            t: "table",
            caption: "Örnek (uydurma sayılar)",
            head: ["Değer", "Sayı", "Anlamı"],
            rows: [
              ["Uyumlu", "640 ms", "Hızlı: kelime ve renk aynı şeyi söylüyor"],
              ["Uyumsuz", "780 ms", "Daha yavaş: kelime yolu kesiyor"],
              ["**Stroop etkisi**", "140 ms", "780 − 640: girişimin bedeli"],
              ["Doğruluk", "%96", "Neredeyse hatasız: süreler karşılaştırılabilir"],
            ],
            note: "Açıklama için uydurulmuş bir örnek. Kendi değerlerin cihaza, saate ve yorgunluğa bağlıdır: yalnızca kendi denemelerini karşılaştır.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Test zekayı ölçmez ve teşhis koymaz. Yalnızca bu görevde otomatik okumanın sana ne kadar engel olduğunu gösterir.",
          },
        ],
      },
      {
        id: "stroop-etkisi",
        h2: "Neden bu kadar zor: Stroop etkisi",
        blocks: [
          {
            t: "p",
            text: "İyi okuyan biri otomatik okur: tanıdık bir kelimeye okumadan bakamazsın. Bir rengi adlandırmak ise bilinçli bir adımdır. İki yol farklı cevaplara çıktığında okunan kelime, söylemen gereken renkle çatışır; bu çatışmayı çözmek de zaman alır. Mavi mürekkeple yazılmış “KIRMIZI” kelimesini gördüğünde olan tam olarak budur.",
          },
          {
            t: "table",
            head: ["Açıklama", "Fikir"],
            rows: [
              ["**İşlem hızı**", "Kelimeler renklerden daha hızlı işlenir ve önce ulaşır"],
              ["**Otomatiklik**", "Okumak, rengi adlandırmaktan daha az dikkat ister ve kendiliğinden olur"],
              ["**Modern modeller**", "İki fikri birleştirir: daha güçlü, daha çok çalışılmış yol, dikkat onu frenleyene kadar karışır"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "1935'teki orijinal deney",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "Stroop'un deneyinde kart başına kelime" },
              { value: "≈ %74", label: "çelişkide renkli karelere göre fazladan süre" },
              { value: "≈ 400", label: "1991 tarihli bir derlemedeki çalışma sayısı" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop, katılımcıların çelişkili kelimelerin mürekkep rengini ne kadar hızlı söylediğini, düz renkli karelerin rengini söyleme hızıyla karşılaştırdı. Kelimeleri yüksek sesle okumak ise mürekkep renginden neredeyse hiç etkilenmiyordu. Bu **asimetri** etkinin özüdür: otomatik süreç kontrollü olanı bozar, tersi olmaz.",
          },
        ],
      },
      {
        id: "neyi-olcer",
        h2: "Stroop testi neyi ölçer?",
        blocks: [
          {
            t: "p",
            text: "Stroop görevi, güçlü bir alışkanlığı frenleme becerisini ayırt eder ve **ketleme** (inhibisyon) için standart ölçü hâline gelmiştir. Ketleme, çalışma belleği ve bilişsel esneklikle birlikte en önemli yürütücü işlevlerden biridir. Görevin çeşitleri şu alanlardaki araştırmalarda kullanılır:",
          },
          { t: "ul", items: ["dikkat", "yaşlanma", "yorgunluk", "iki dillilik"] },
          {
            t: "callout",
            kind: "warning",
            text: "Uzmanlar, daha kapsamlı bir değerlendirmenin parçası olarak standartlaştırılmış sürümleri ve basılı kartları kullanır. Online bir test hiçbir şeyi değerlendirmez, ama dikkatinin nasıl çalıştığını hissetmenin somut bir yoludur.",
          },
        ],
      },
      {
        id: "cesitler",
        h2: "Stroop görevinin çeşitleri",
        blocks: [
          {
            t: "table",
            head: ["Çeşit", "Görev"],
            rows: [
              ["**Duygusal**", "Duygu yüklü kelimelerin rengini söylemek; gecikmeler dikkati neyin çektiğini gösterir"],
              ["**Sayısal**", "Büyük sayı küçük basıldığında fiziksel olarak en büyük rakamı seçmek"],
              ["**Uzamsal**", "Bir okun yönüne ya da yanlış tarafta duran “SOL” gibi bir kelimeye tepki vermek"],
              ["**Ters**", "Kelimeyi okuyup rengi yok saymak: çok daha kolay, orijinaldeki asimetrinin aynısı"],
            ],
          },
        ],
      },
      {
        id: "daha-iyi",
        h2: "Sonucunu nasıl iyileştirirsin?",
        blocks: [
          {
            t: "p",
            text: "Pratikle uyumlu ve uyumsuz kelimeler arasındaki fark genellikle küçülür. İki hile birçok kişiye yardım eder:",
          },
          {
            t: "ul",
            items: [
              "**Bakışını yumuşat**, böylece kelimeyi değil renk lekesini görürsün.",
              "**Rengi aklından söyle**, kelime bilincine “sızmadan” önce.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Hız ve doğruluk birbirinin karşılığıdır, ikisine de bak. Çok hatayla gelen küçük bir etki en iyi sonuç değildir.",
          },
          {
            t: "p",
            text: "Görsel arama için [Schulte tablosunu](/beyin-testleri/schulte-tablosu), saf hız için [refleks testini](/beyin-testleri/refleks-testi) de dene. Brainura uygulamasında “Stroop Testi”, seviyesi sana göre ayarlanan 26 kısa oyundan biridir.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Stroop etkisi nedir?",
        a: "Bir kelimenin anlamı ile yazıldığı renk çeliştiğinde ortaya çıkan gecikmedir. Mavi mürekkeple yazılmış “KIRMIZI” kelimesinin rengini söylemek, rengiyle uyumlu bir kelimeye göre daha uzun sürer ve daha sık hata yapılır.",
      },
      {
        q: "Stroop testi nedir?",
        a: "Renk kelimelerinin anlamını yok sayarak mürekkep rengini olabildiğince hızlı söylediğin ya da tıkladığın bir görevdir. Esas olarak otomatik bir tepkiyi (okuma) istenene (rengi söyleme) yer açmak için durdurma becerisini, yani yürütücü işlevlerden biri olan ketlemeyi ölçer.",
      },
      {
        q: "İyi bir sonuç nedir?",
        a: "Neredeyse herkes uyumsuz kelimelerde yavaşlar, bu yüzden pozitif bir fark normaldir. Yüksek doğrulukla küçük bir fark, girişimle iyi başa çıktığını gösterir. Sonuçlar denemeden denemeye epey değişir: aynı cihazda birkaçını karşılaştır.",
      },
      {
        q: "Stroop etkisini kim buldu?",
        a: "Amerikalı psikolog John Ridley Stroop, klasik deneyleri 1935'te doktora tezinde yayımladı. Renk adlandırmanın kelime okumaktan yavaş olduğu daha önce de biliniyordu; Stroop ise çelişkili kelimelerin renk adlandırmayı ne kadar yavaşlattığını gösterdi.",
      },
      {
        q: "Renk körüysem Stroop testini yapabilir miyim?",
        a: "Deneyebilirsin, ama dört renkten bazılarını ayırt etmekte zorlanıyorsan sonuç Stroop etkisini değil renk görmeni ölçer. Yardımcı olsun diye düğmelerde renk adları yazıyor.",
      },
      {
        q: "Bu tıbbi ya da tanı koyucu bir test mi?",
        a: "Hayır. Uzmanlar Stroop görevinin standartlaştırılmış sürümlerini daha kapsamlı bir değerlendirmenin parçası olarak kullanır. Bu online sürüm merak ve antrenman içindir; sonuç sağlığın hakkında bir şey söylemez.",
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
      title: "Stroop Testi'ni her gün oyna",
      body: "Brainura'daki “Stroop Testi” oyunu seninle birlikte zorlaşır; hafıza, dikkat ve mantık için 25 kısa oyun daha seni bekliyor. Reklamsız.",
    },
    updated: U,
  },

  // ───────────────────────── Okuma hızı testi ─────────────────────────
  {
    key: "reading-speed-test",
    slug: "okuma-hizi-testi",
    name: "Okuma hızı testi",
    blurb: "Kısa bir metin oku, üç soruyu cevapla ve okuma hızını öğren.",
    title: "Okuma hızı testi: dakikada kaç kelime okuyorsun?",
    description:
      "Ücretsiz okuma hızı testi: kısa bir metin oku, üç soruyu cevapla ve dakikada kaç kelime okuduğunu ve ne kadarını anladığını gör.",
    h1: "Okuma hızı testi",
    lead:
      "Okuma hızını yaklaşık iki dakikada ölç: bir metin seç, her zamanki hızında oku ve üç kısa soruyu cevapla. Dakikada kaç kelime okuduğunu ve metni ne kadar iyi anladığını görürsün.",
    sections: [
      {
        id: "nasil-calisir",
        h2: "Okuma hızı testi nasıl çalışır?",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Bir metin seç", text: "Türkçe yazılmış üç kısa bilgilendirici metin." },
              { title: "Okumaya başla", text: "Metin görünür ve görünmez bir saat işlemeye başlar." },
              { title: "Her zamanki gibi oku", text: "Kendi hızında, içeriği birazdan birine anlatacakmış gibi." },
              { title: "Bitti", text: "Metin kaybolur ve üç soru görünür." },
              { title: "Cevapla", text: "Metne bakmadan. Dakikada kelime cinsinden hızını ve anlama puanını alırsın." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Sorular tuzak değil: ana fikri kontrol eder. İkisini ya da daha fazlasını yanlış cevaplarsan veya dakikada 700 kelimeden hızlı okursan sonuç bunu belirtir ve rekorun güncellenmez.",
          },
        ],
      },
      {
        id: "karsilastirma",
        h2: "Okuma hızı ölçme: yetişkinlerle karşılaştırma",
        blocks: [
          {
            t: "bars",
            title: "Sesli okuma, 18–35 yaş yetişkinler (IReST araştırması)",
            unit: "kelime/dk",
            items: [
              { label: "Türkçe", value: 166, highlight: true },
              { label: "Almanca", value: 179 },
              { label: "Fransızca", value: 195 },
              { label: "İspanyolca", value: 218 },
              { label: "İngilizce", value: 228 },
            ],
            note: "Kaynak: Trauzettel-Klosinski & Dietz (2012), standartlaştırılmış IReST metinleri, her dil için 25 anadili konuşucusu.",
          },
          {
            t: "p",
            text: "Türkçe için iyi belgelenmiş, kendine ait bir norm var: IReST araştırmasında 18–35 yaş arası yetişkinler Türkçe metinleri sesli olarak ortalama **dakikada 166 kelime** hızla okudu. Türkçe sondan eklemeli bir dil: tek bir kelime, İngilizcede birkaç kelimeyle anlatılanı taşıyabilir. Bu yüzden değer İngilizcenin 228 kelimesinin altında, ama bu Türkçe okuyanların daha yavaş düşündüğü anlamına gelmez. Sessiz okurken çoğu insan daha hızlıdır.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Okuldaki okuma hızı ölçme metinleriyle karıştırma",
            text: "Sınıflara göre okuma hızı ölçme metinleri ve normları çocuklar ve sınıfta sesli okuma içindir. Bu test yetişkinler için tasarlandı.",
          },
        ],
      },
      {
        id: "anlama",
        h2: "Hız ve anlama birlikte gider",
        blocks: [
          {
            t: "p",
            text: "Okumak gözlerini hareket ettirmekten fazlasıdır. Her kelimeyi tanır, cümleye yerleştirir ve öncekiyle bağlarsın. Rahat hızının üstüne çıkarsan gözlerin ilerler ama anlama geride kalır. Büyük bir derleme araştırması bir **ödünleşim** olduğu sonucuna vardı: çok daha hızlı okumak neredeyse her zaman daha az anlamak demektir.",
          },
          {
            t: "table",
            head: ["Sonuç", "Ne gösterir"],
            rows: [
              ["200 kelime/dk, 3'te 3", "İyi, normal bir hız"],
              ["600 kelime/dk, 3'te 1", "Göz gezdirme, okuma değil"],
              ["140 kelime/dk, 3'te 3", "Dikkatli okuma: gayet normal, hız pratikle gelir"],
            ],
          },
        ],
      },
      {
        id: "daha-hizli",
        h2: "İçeriği kaybetmeden daha hızlı okumak",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Daha çok oku", text: "Uzun vadede en önemli kaldıraç. Hızlı okuyanlar kelimelerin çoğunu anında tanır, çünkü onları zaten çok kez görmüşlerdir." },
              { title: "Bilgini artır", text: "Bir konuyu ne kadar iyi bilirsen metinde o kadar az yeni şey olur ve o kadar hızlı okursun." },
              { title: "Hızını amacına göre ayarla", text: "Bir şey bulmak için göz gezdir; anlaman gereken yerde yavaşla. İkisi de normal." },
              { title: "Dikkat dağıtıcıları uzaklaştır", text: "Bir kesintiden sonra satırı yeniden okumak, herhangi bir göz tekniğinin kazandırdığından fazlasını kaybettirir." },
            ],
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "İç sesini kapatan biri birkaç kat hızlı okur.",
                fact: "Göz hareketleri araştırmaları bu hileyi pek desteklemez; iç ses aksine anlamaya yardım ediyor gibi görünüyor.",
              },
            ],
          },
          {
            t: "p",
            text: "Teknikler hakkında [hızlı okuma](/makaleler/hizli-okuma) makalesinde, normlar hakkında [ortalama okuma hızı](/makaleler/ortalama-okuma-hizi) makalesinde daha fazlasını bulabilirsin. Meydan okuma mı istiyorsun? [Ayna yazısını](/zeka-oyunlari/ayna-yazisi) dene: içerik sorularıyla birlikte aynalanmış metin.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Normal okuma hızı ne olmalı?",
        a: "IReST araştırmasına göre 18–35 yaş arası yetişkinler Türkçe metinleri sesli olarak ortalama dakikada 166 kelime hızla okur; sessiz okumada genellikle daha hızlı. İyi bir okuma hızı, metni hâlâ anlayıp hatırladığın hızdır.",
      },
      {
        q: "Dakikada kaç kelime okuduğumu nasıl hesaplarım?",
        a: "Metindeki kelime sayısını dakika cinsinden okuma süresine bölersin. 150 kelimelik bir metni 50 saniyede okuduysan: 150 ÷ 0,83 ≈ dakikada 180 kelime.",
      },
      {
        q: "Testte neden sorular var?",
        a: "Saf hızı metne göz gezdirerek kolayca şişirebilirsin. Üç soru gerçekten okuyup okumadığını kontrol eder. Rekorun yalnızca en az ikisini doğru cevaplarsan ve gerçekçi bir hızda okursan kaydedilir.",
      },
      {
        q: "Dakikada 1000 kelime okunabilir mi?",
        a: "Sıradan bir metni tam anlayarak okumak mümkün değil. Araştırmalar belirli bir hızın üstünde anlamanın düştüğünü, çok hızlı “okumanın” aslında göz gezdirme olduğunu gösteriyor. Göz gezdirmek faydalıdır, ama başka bir beceridir.",
      },
      {
        q: "Ekranda kâğıttan daha mı yavaş okunur?",
        a: "Hızda fark genellikle küçüktür. Daha sık görülen, özellikle uzun bilgilendirici metinlerde ve zaman baskısı altında anlamada kâğıdın hafif üstünlüğüdür.",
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
      title: "Zihni keskin tutan okuma oyunları",
      body: "Brainura'da “Maskeli Metin”den “Ayna Okuma”ya kadar anlama sorulu dört okuma oyunu ve hafıza, dikkat ve mantık için 22 kısa oyun daha var. Reklamsız.",
    },
    updated: U,
  },

  // ───────────────────────── Schulte tablosu ─────────────────────────
  {
    key: "schulte-table",
    slug: "schulte-tablosu",
    name: "Schulte tablosu",
    blurb: "1'den 25'e kadar sayıları sırayla bul. Dikkat ve görsel arama için klasik egzersiz.",
    title: "Schulte tablosu online: ücretsiz dikkat egzersizi",
    description:
      "Schulte tablosu online: 3×3'ten 7×7'ye kadar tablolarda sayıları sırayla bul ve süreni ölç. Nedir, nasıl yapılır, haftalık plan ve çevresel görme egzersizleri.",
    h1: "Online Schulte tablosu",
    lead:
      "1'den 25'e kadar sayıları sırayla, olabildiğince hızlı bul: bir tablo seç, “Başla”ya bas ve sayılara tek tek dokun. Hatalar sayılır ama saati durdurmaz.",
    sections: [
      {
        id: "nedir",
        h2: "Schulte tablosu nedir?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klasik tablo, 1'den 25'e sayılar" },
              { value: "3×3 – 7×7", label: "bu sayfadaki boyutlar" },
              { value: "≈ 5 dk", label: "günde fazlasıyla yeterli" },
            ],
          },
          {
            t: "p",
            text: "Sayıların rastgele dağıtıldığı bir kare: görev, onları artan sırayla bulmaktır. Tablo adını Alman psikiyatr Walter Schulte'den alır ve başlangıçta dikkati gözlemlemek için tasarlanmıştı: kişinin göreve ne kadar hızlı girdiğini, temposunun sabit kalıp kalmadığını ve yorgunluğun ne zaman başladığını görmek için.",
          },
          {
            t: "p",
            text: "Bugün tablo daha çok antrenman için kullanılıyor: hızlı okuma kurslarında gözlere tek bakışta daha fazlasını yakalamayı öğretmesi beklenir, birçok kişi de onu işten ya da dersten önce dikkat için kısa bir ısınma olarak kullanır.",
          },
        ],
      },
      {
        id: "nasil-yapilir",
        h2: "Schulte tablosu nasıl yapılır: adım adım",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Tabloyu seç", text: "Başlamak için 3×3 ya da 4×4 yeterli; klasik olan 5×5." },
              { title: "“Başla”ya bas", text: "Sayılar görünür ve süre başlar." },
              { title: "Sırayla dokun", text: "Önce 1, sonra 2, 3 ve sonuncuya kadar. Bulunan sayılar soluklaşır." },
              { title: "Sonuca bak", text: "Son sayıda saat durur ve süreni ve hatalarını görürsün." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Bakış ortada",
            text: "Kenarı çift sayılı tablolarda (4×4, 6×6) küçük kırmızı bir nokta ortayı gösterir, tek sayılılarda orta kare merkezdir. Bakışını orada tut ve kareleri tek tek taramak yerine sıradaki sayıyı çevresel görüşünle ara.",
          },
        ],
      },
      {
        id: "haftalik-plan",
        h2: "Nasıl çalışılır: basit bir haftalık plan",
        blocks: [
          {
            t: "table",
            head: ["Gün", "Ne yapıyorsun", "Neden"],
            rows: [
              ["1–2", "Acele etmeden iki üç tane 4×4", "Ritmi bulmak: merkez, bakış, sıra"],
              ["3–4", "Üç tane 5×5", "Klasik boyut, ilk rekorun"],
              ["5", "Bir 5×5 ve bir 6×6", "İlerlemenin tesadüf olmadığını kontrol etmek"],
              ["6–7", "İstediğin saatte üç ila beş tane 5×5", "Sabahı ve akşamı karşılaştırmak"],
            ],
            note: "Bir örnek, kural değil: düzenlilik tablo sayısından önemlidir.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Sık yapılan hatalar",
            text: "Doğruluk pahasına süre kovalamak, çevresel görüşü kullanmak yerine her sayıya ayrı ayrı bakmak ve yorgunluk sonucunu düşürmeye başladığı hâlde devam etmek.",
          },
        ],
      },
      {
        id: "cevresel-gorme",
        h2: "Çevresel görme egzersizleri: daha hızlı olmak için",
        blocks: [
          {
            t: "ul",
            items: [
              "**Bakışını gevşet.** Kareden kareye atlamak yavaştır; merkeze yumuşak bir bakış, kenarlardaki sayıları fark etmeye yardım eder.",
              "**Önce bütün tabloya göz at.** 1'i aramadan önce gözlerinle tüm kareleri dolaş: konumların bir kısmı kendiliğinden aklında kalır.",
              "**Tempoyu sabit tut.** Acele, hatalara ve zaten dokunduğun sayıları aramaya yol açar. Önce doğruluk, hız kendiliğinden gelir.",
              "**Kolaylaşınca büyük tabloya geç.** 5×5 akıcı gidiyorsa 6×6 ve 7×7'yi dene.",
              "**Hâlâ ilerlerken bırak.** Üç ila beş tablo yeterli; süre yeniden uzamaya başlarsa bırakma işaretin budur.",
            ],
          },
          {
            t: "p",
            text: "[Hızlı okuma](/makaleler/hizli-okuma) için çalışıyorsan araştırmaların ne dediğini de oku: çevresel görmenin, pratikle genişlemeyen sınırları var.",
          },
        ],
      },
      {
        id: "kirmizi-siyah",
        h2: "Gorbov'un kırmızı-siyah tablosu ve diğer çeşitler",
        blocks: [
          {
            t: "table",
            head: ["Çeşit", "Nasıl çalışır", "Ne katar"],
            rows: [
              ["**Harfler**", "Sayılar yerine alfabe", "Aranacak yeni bir sıra"],
              ["**Tersten**", "25'ten 1'e", "İleri sayma alışkanlığını kırar"],
              ["**Kırmızı-siyah tablo** (Gorbov-Schulte)", "İki renkte sayılar: siyahlar artan, kırmızılar azalan sırayla, dönüşümlü", "Dikkatini iki görev arasında değiştirmek"],
            ],
          },
          {
            t: "p",
            text: "Gorbov'un kırmızı-siyah tablosu, normal tablodan çok daha zor kabul edilir: iki sayımı aynı anda tutarsın, bu da başlı başına esnek dikkat egzersizidir. Bu çeşitler klasik tablo kolaylaştıktan sonra anlamlıdır.",
          },
        ],
      },
      {
        id: "ne-ise-yarar",
        h2: "Schulte tablosu ne işe yarar, ne işe yaramaz?",
        blocks: [
          {
            t: "compare",
            good: {
              title: "İşe yarar",
              items: ["Tablodaki sayıları giderek daha hızlı bulmak", "Dikkat için kısa ve dürüst bir ısınma", "Uyku ve yorgunluğun odaklanmanı nasıl etkilediğini görmenin bir yolu"],
            },
            bad: {
              title: "İşe yaramaz (bugünkü verilere göre)",
              items: ["Aynı anlamayla çok daha hızlı okumak", "Tablonun dışında, gündelik hayatta daha iyi dikkat"],
            },
          },
          {
            t: "p",
            text: "Okuma araştırmalarını derleyen bir inceleme, göz egzersizlerinin anlamayı kaybetmeden çok daha hızlı okumayı sağlamadığını gösteriyor. Zihin antrenmanı araştırmalarının bir derlemesi de ilerlemenin çoğunlukla çalışılan görevde kaldığını buldu. Yani tabloyu bir dikkat antrenmanı olarak gör, hızlı okumaya kestirme olarak değil.",
          },
          {
            t: "cta",
            href: P.stroop,
            title: "Bir dikkat egzersizi daha",
            text: "Stroop testi: kelimeyi değil mürekkebin rengini seç ve otomatik okumanın nasıl araya girdiğini fark et.",
            button: "Teste git",
          },
          {
            t: "p",
            text: "Saf hızı [refleks testiyle](/beyin-testleri/refleks-testi) ölçebilirsin.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Schulte tablosu nedir?",
        a: "1'den 25'e kadar sayıların rastgele dizildiği kare bir tablo (klasik olarak 5×5). Sayıları olabildiğince hızlı artan sırayla bulup göstermen gerekir. Dikkat, görsel arama ve çevresel görüşü çalıştırmak için kullanılır.",
      },
      {
        q: "Schulte tablosu ne işe yarar?",
        a: "Esas olarak görsel aramayı ve kararlı dikkati çalıştırır: benzer sayılar arasında doğru olanı hızla bulmayı öğrenirsin. Tablonun görme alanını genişlettiği sık söylenir, ama buna dair ikna edici kanıt yok. Bu görev için yapılan bir antrenman demek daha dürüst.",
      },
      {
        q: "5×5 tablo için iyi bir süre ne kadar?",
        a: "Online sürümler için ortak bir norm yok: süre cihazına, tablonun boyutuna ve dokunma şekline bağlı. İlk antrenmanlarda sonuç genellikle hızla iyileşir, bu yüzden başkalarınınkine değil kendi rekoruna bak.",
      },
      {
        q: "Günde ne kadar çalışmalıyım?",
        a: "Birkaç tablo, günde yaklaşık 5 dakika yeterli. Kısa ve düzenli seanslar tek bir uzun seanstan iyi işler; yorgunluk başlayınca süre iyileşmeyi bırakır.",
      },
      {
        q: "Schulte tablosu hızlı okumaya yardım eder mi?",
        a: "Hızlı okuma kurslarında gözlerin tek bakışta daha fazlasını yakalaması için kullanılır. Okuma araştırmacıları şüpheci: tablo tek başına aynı anlamayla okumayı hızlandırmaz. Bu bir dikkat antrenmanı, hızlı okumaya kestirme değil.",
      },
      {
        q: "Gözlerimi mi hareket ettirmeliyim, bakışımı ortada mı tutmalıyım?",
        a: "Klasik tavsiye, bakışını merkeze yakın tutup sayıları çevresel görüşünle aramaktır. Serbest aramayla başla, hızlandıkça bakışı merkezde sabitlemeyi dene.",
      },
      {
        q: "Kırmızı-siyah tablo nedir?",
        a: "İki renkte sayılarla daha zor bir çeşit (Gorbov-Schulte tablosu). Siyah sayıları artan, kırmızıları azalan sırayla dönüşümlü gösterirsin; yani sürekli iki görev arasında geçiş yaparsın.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Schulte tabloları her gün, cebinde",
      body: "Brainura'daki “Schulte Tabloları” oyunu seviye seviye seninle büyür; hafıza, dikkat ve mantık için 25 kısa oyun daha var. Reklamsız.",
    },
    updated: U,
  },

  // ───────────────────────── Hafıza testi ─────────────────────────
  {
    key: "memory-test",
    slug: "hafiza-testi",
    name: "Hafıza testi",
    blurb: "Rakamları düz, tersten ya da bir tablodaki sırayı tekrarla. Hafıza kapasiteni öğren.",
    title: "Hafıza testi online: kısa süreli bellek ve çalışma belleği",
    description:
      "Ücretsiz online hafıza testi: rakamları düz ya da tersten veya tablodaki kareleri hatırla ve kısa süreli hafızanın kapasitesini öğren. Sonuç hemen.",
    h1: "Online hafıza testi",
    lead:
      "Kaç rakamı aklında tutabilirsin? Bu hafıza testi bir dizi gösterir, sen tekrarlarsın ve sıradaki daha uzun olur. Düz rakamlar, tersten rakamlar (çalışma belleği testi) ya da bir tablodaki kare dizisi arasından seç.",
    sections: [
      {
        id: "neyi-olcer",
        h2: "Bu hafıza testi neyi ölçer?",
        blocks: [
          {
            t: "p",
            text: "Test **hafıza kapasiteni** (bellek uzamı) ölçer: gördükten hemen sonra hatasız tekrarlayabildiğin en uzun dizi. Uzam görevleri psikolojinin en eskilerindendir: rakam tekrarı birçok standart bilişsel testin parçasıdır, tablo çeşidi ise Corsi blok testinin fikrini izler.",
          },
          {
            t: "table",
            head: ["Mod", "Neyi test eder", "Yetişkinlerde tipik uzam"],
            rows: [
              ["**Rakamlar**", "Kısa süreli hafıza: rakamları tutmak ve tekrarlamak", "yaklaşık 6 ila 8 rakam"],
              ["**Tersten rakamlar**", "Çalışma belleği: tutmak ve ters çevirmek", "yaklaşık 4 ila 6 rakam"],
              ["**Kare dizisi**", "Görsel hafıza testi: yerler ve sıraları", "yaklaşık 5 ila 7 kare"],
            ],
          },
        ],
      },
      {
        id: "akis",
        h2: "Test nasıl ilerler?",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Modu seç", text: "Rakamlar, tersten rakamlar ya da tablo; sonra “Başla”ya bas." },
              { title: "İzle", text: "Rakamlar tek tek görünür; tabloda kareler birbiri ardına yanar." },
              { title: "Tekrarla", text: "Rakamları yaz (ters modda tersten) ya da karelere aynı sırayla dokun." },
              { title: "Daha uzun", text: "Her doğru cevap bir öğe ekler. Yanlış mı? Aynı uzunlukta ikinci bir deneme hakkın var." },
              { title: "Uzamın", text: "Üst üste iki hata testi bitirir. Sonuç, hatasız tekrarladığın en uzun dizidir." },
            ],
          },
        ],
      },
      {
        id: "sonuc",
        h2: "Sonucun ne anlama geliyor?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "Miller'ın düz rakamlar için klasik tahmini" },
              { value: "3–5", label: "aynı anda birim, sonraki araştırmalara göre" },
              { value: "5–6", label: "sağlıklı yetişkinlerde Corsi testinde blok" },
            ],
          },
          {
            t: "p",
            text: "On yıllar boyunca George Miller'ın “yedi artı eksi iki”si referans noktasıydı ve yetişkinlerin çoğu gerçekten 6 ila 8 rakamı düz tekrarlar. Sonraki araştırmalar gerçek sınırın **3 ila 5 birime** daha yakın olduğunu gösterdi: yediye ulaşırız, çünkü rakamları aklımızda tekrarlar ve gruplarız. Telefon numarasını “0532 – 123 – 45 – 67” diye bölerek aklında tutmak tam olarak budur.",
          },
          {
            t: "p",
            text: "Ters uzam genellikle bir ila üç öğe daha kısadır: ters çevirmek kapasite harcar. Tablodaki görsel uzam rakamlarınkinden biraz küçüktür.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Online sonuçlar laboratuvardakinden daha çok dalgalanır: dikkat dağınıklığı, ekran boyutu ve yazma şekli rol oynar. En faydalısı kendi eğilimlerindir; örneğin sabahları ya da iyi bir uykudan sonra daha iyi gidip gitmediği.",
          },
        ],
      },
      {
        id: "kisa-sureli",
        h2: "Kısa süreli hafıza: uzun dizileri nasıl aklında tutarsın?",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Grupla", text: "Rakamları göründükçe ikişer ya da üçer birleştir. Altı rakam, iki basamaklı üç sayı olur, telefon numarasındaki gibi." },
              { title: "Aklında tekrarla", text: "Kafanda ritimli tekrarlamak, cevap verene kadar diziyi taze tutar." },
              { title: "Tabloda şekil gör", text: "Tek tek kareler yerine çizdikleri yolu izle: bir çizgi, bir zikzak, bir köşe." },
              { title: "Tersten: hemen çevir", text: "Her yeni rakamı elindekilerin önüne koy: sonunda ters sıra hazır olur." },
            ],
          },
          {
            t: "p",
            text: "Kısa süreli hafıza ile [çalışma belleği](/makaleler/calisma-bellegi) arasındaki farkı ayrı bir makalede anlatıyoruz.",
          },
        ],
      },
      {
        id: "gelistirmek",
        h2: "Hafıza kapasiten geliştirilebilir mi?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "rakam: bir öğrencinin 200 saatten fazla çalıştıktan sonraki uzamı" },
              { value: "≈ 6", label: "harf: harf uzamı aynı kaldı" },
            ],
          },
          {
            t: "p",
            text: "Ünlü bir çalışmada bir öğrenci rakam gruplarını iyi bildiği koşu derecelerine dönüştürdü. Rakam uzamı fırladı, harf uzamı aynı kaldı. Zihin antrenmanı araştırmalarında da aynı tablo görülür: ilerleme gerçektir, **ama esas olarak çalışılan şeyle sınırlıdır**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Fotografik hafızayı ölçen bir test var.",
                fact: "Yetişkinlerde gerçek bir fotografik hafızaya dair ikna edici veri yok denecek kadar az. Olağanüstü hafızası olan insanlar neredeyse her zaman çalışılmış teknikler kullanır.",
              },
            ],
          },
          {
            t: "p",
            text: "Dikkat için [Schulte tablosunu](/beyin-testleri/schulte-tablosu) deneyebilirsin; dikkat dağıtıcılara ne kadar dayandığını [Stroop testi](/beyin-testleri/stroop-testi) gösterir. Hafızaya gerçekten neyin yardım ettiğini [hafıza güçlendirme](/makaleler/hafiza-guclendirme) makalesinde bulabilirsin.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bir hafıza testinde iyi sonuç nedir?",
        a: "Yetişkinlerin çoğu 6 ila 8 rakamı düz, 4 ila 6 rakamı tersten tekrarlar. Tabloda genellikle 5 ila 7 kare. Sonuç uyku, stres ve dikkate bağlıdır: testi birkaç kez yap ve tek denemeye değil olağan seviyene bak.",
      },
      {
        q: "Kısa süreli hafıza ile çalışma belleği arasındaki fark nedir?",
        a: "Kısa süreli hafıza bilgiyi birkaç saniye tutar, az önce duyduğun bir telefon numarası gibi. Çalışma belleği onunla çalışmana da izin verir: ters çevirmek, bağlamak, hesaplamak. Rakamları düz tekrarlamak kısa süreli hafızadır, tersten tekrarlamak çalışma belleğidir.",
      },
      {
        q: "Görsel hafıza testi de var mı?",
        a: "Evet: “Kare dizisi” modu görsel hafızanı ölçer. Kareler tek tek yanar, sen de aynı sırayla dokunursun. Bu, rakamlardan farklı olarak görsel-uzamsal belleğe dayanır.",
      },
      {
        q: "Bu bir demans testi mi?",
        a: "Hayır. Bu, merak ve antrenman için kısa bir alıştırma, tıbbi bir test değil; bir gündeki zayıf sonuç neredeyse hiçbir şey söylemez. Kendinde ya da çevrendeki birinde hafıza değişikliklerinden endişe ediyorsan bir doktora danış: bunun için geçerliliği kanıtlanmış araçlar var.",
      },
      {
        q: "Fotografik hafıza testi var mı?",
        a: "Aslında yok: yetişkinlerde gerçek bir fotografik hafızanın kanıtı neredeyse yok. Görüntülerle çok canlı bir hatırlama (eidetik hafıza) az sayıda çocukta tarif edilmiştir, yetişkinlerde pratikte görülmez. Olağanüstü hafızası olanlar “kafadaki kameraya” değil, çalışılmış tekniklere dayanır.",
      },
      {
        q: "Hafıza kapasitemi artırabilir miyim?",
        a: "Pratik ve stratejiyle evet, ama esas olarak çalıştığın malzeme için. Ünlü bir çalışmada bir öğrenci, rakamları bildiği koşu derecelerine gruplayarak 200 saatten fazla sürede rakam uzamını yaklaşık 7'den 80'e çıkardı; harf hafızası ise olağan 6'da kaldı.",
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
      title: "Günde birkaç dakika hafıza antrenmanı",
      body: "Brainura'da seninle büyüyen “Kart Eşleştirme” ve “Zihin Matrisi” gibi hafıza oyunları ve dikkat, hız ve mantık için 24 kısa oyun daha var. Reklamsız.",
    },
    updated: U,
  },
];
