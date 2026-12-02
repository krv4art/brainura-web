// Türkçe oyun sayfaları, ikinci kısım (02.12.2026). Çekirdekler — docs/growth/seo/pages/games/<key>.tr.md. Hitap “sen”.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./tr-games";

const U = "2026-12-02";

export const TR_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Bloklar (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Bloklar",
    blurb: "Japon bulmacası Shikaku: tabloyu sayılara göre dikdörtgenlere böl.",
    page: {
      title: "Shikaku: mantık bulmacası kuralları ve ipuçları",
      description:
        "Shikaku, Japon mantık bulmacalarından biri: tabloyu, içindeki sayıya eşit alanlı dikdörtgenlere böl. Brainura'da kurallar, ipuçları ve seviyeler.",
      h1: "Shikaku: dikdörtgenli mantık bulmacası",
      cluster: "Shikaku · mantık bulmacaları · Japon bulmacaları",
      lead:
        "Shikaku bir Japon mantık bulmacasıdır: tabloyu öyle dikdörtgenlere böl ki her dikdörtgende tam bir sayı olsun ve o sayı dikdörtgenin alanına eşit olsun. Yalnızca kareleri sayarsın, gerisi mantık. Brainura'da oyunun adı “Bloklar”.",
      howToPlay: [
        { title: "Çiz", text: "Bir dikdörtgen çizmek için parmağını tablo üzerinde sürükle." },
        { title: "Her parçada bir sayı", text: "Her dikdörtgende tam bir sayı bulunur." },
        { title: "Alan = sayı", text: "Kare sayısı o sayıya eşittir." },
        { title: "Hepsini doldur", text: "Tablonun tamamını boşluk ve çakışma olmadan kapla. Kaldırmak için bir dikdörtgene dokun." },
      ],
      sections: [
        {
          id: "sekiller",
          h2: "Her sayı hangi dikdörtgenlere izin verir?",
          blocks: [
            {
              t: "table",
              head: ["Sayı", "Olası dikdörtgenler", "Nasıl yardım eder"],
              rows: [
                ["1", "1×1", "Her zaman tek kare: hemen çiz"],
                ["4", "1×4, 2×2, 4×1", "Üç şekil, çoğu zaman yalnızca biri sığar"],
                ["5, 7 (asal sayılar)", "1×5, 5×1 · 1×7, 7×1", "Yalnızca düz şeritler: en fazla iki yön"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Dört şekil: komşular netleşene kadar bekle"],
              ],
            },
            shot("Bloklar", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "cozum",
          h2: "Shikaku nasıl oynanır ve çözülür?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bariz olandan başla", text: "Birler ve köşede ya da başka sayıların arasında sıkışmış sayıların çoğu zaman tek bir olası şekli vardır." },
                { title: "Boş karelere bak", text: "Bir kareye yalnızca tek bir sayının dikdörtgeni ulaşabiliyorsa o kare ona aittir. Bu çoğu zaman zor bir bulmacanın kilidini açar." },
                { title: "Asal sayıları kullan", text: "5 ya da 7 her zaman düz bir şerittir: en fazla iki yönü kontrol edersin." },
                { title: "Her hamleden sonra kontrol et", text: "Her dikdörtgen komşuların olasılıklarını azaltır. Yandaki hangi sayıların artık netleştiğine bak." },
              ],
            },
          ],
        },
        {
          id: "japon-bulmacalari",
          h2: "Japon bulmacaları: seviyeler ve köken",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "ilk tablolar, çok ipucu" },
                { value: "10×10", label: "en büyük tablolar, daha az ipucu" },
                { value: "1", label: "bulmaca başına çözüm, tahmin gerekmez" },
              ],
            },
            {
              t: "p",
              text: "Tablolar 6×6, 7×7 ve 8×8 üzerinden 9×9 ve 10×10'a büyür. Bulmaca, mantık bulmacaları dergileriyle onu ünlü kılan Japonya'dan geliyor; dünyada **Shikaku** (“dörtgenlere bölmek”), Brainura'da “Bloklar” adıyla bilinir.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Naruto'daki Shikaku Nara ile karıştırma",
              text: "Aramalarda “Shikaku” adı Naruto animesindeki bir karakterle karışır. Burada sözü edilen, kalem ve kâğıtla çözülen sayı bulmacası.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Shikaku'nun kuralları nelerdir?", a: "Tabloyu, her dikdörtgende tam bir sayı olacak ve alan o sayıya eşit olacak şekilde dikdörtgenlere böl. Her kare tek bir dikdörtgene aittir." },
        { q: "Tahmin etmek gerekir mi?", a: "Hayır. Brainura'daki her bulmacanın tam bir çözümü var ve yalnızca mantıkla bulunur." },
        { q: "Shikaku'ya benzeyen mantık bulmacaları hangileri?", a: "Sudoku ve kakuro, tablo üzerindeki aynı sayı bulmacaları ailesindendir. Sudoku da Brainura'da var." },
        { q: "“Bloklar” ücretsiz mi?", a: "Premium bir oyun, Premium aboneliğe dahil." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ayna Çizim (simetrik çizim) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "simetrik-cizim",
    name: "Ayna Çizim",
    blurb: "Resmin ikinci yarısını eksene göre simetrik olarak çiz.",
    page: {
      title: "Simetrik çizim: resmin simetrik yarısını tamamla",
      description:
        "Uzamsal düşünme oyunu olarak simetrik çizim: bir resmin simetrik yarısını kare kare tamamla. Ayna simetrisinin kuralı, seviyeler ve ipuçları.",
      h1: "Simetrik çizim: simetrik resmi tamamla",
      cluster: "simetrik çizim · ayna simetrisi · uzamsal düşünme",
      lead:
        "Simetrik çizimde bir resmin yarısı tablo üzerinde durur. Diğer yarısını çiz: kesikli eksene konmuş bir aynadaki görüntünün tıpkısını, parmağınla, kare kare.",
      howToPlay: [
        { title: "Eksenden başla", text: "Kesikli çizgideki başlangıç noktasına dokun." },
        { title: "Çiz", text: "Parmağını hareket ettir. Çizgi düz kalır ve yön değiştirdiğinde bir köşe sabitlenir." },
        { title: "Dikkatle düzelt", text: "Kendi çizginin üzerinden geri gitmek onu siler, ama silinen her köşe hassasiyete mal olur." },
        { title: "Bitiş", text: "Bitiş halkasına ulaş ve yarının ne kadar isabetli olduğunu gör." },
      ],
      sections: [
        {
          id: "neden-zor",
          h2: "Simetrik çizim neden göründüğünden zor?",
          blocks: [
            {
              t: "p",
              text: "Ayna sağı ve solu değiştirir, ama yukarıyla aşağıyı yerinde bırakır. Elin şekli olduğu gibi kopyalamak ister, bu yüzden her dönemeç küçük bir karardır: eksene doğru mu, eksenden uzağa mı? Çizgi eksenden ne kadar uzaklaşırsa mesafeyi kaybetmek o kadar kolaylaşır: ilk köşedeki bir karelik hatayı bitişe kadar sürüklersin.",
            },
            {
              t: "table",
              head: ["Seviye", "Çizerken ne görürsün"],
              rows: [
                ["1–10", "Doğru yol, soluk bir iz olarak"],
                ["11+", "Hiçbir şey: kör çizersin, çözüm bitişte görünür"],
                ["Daha yukarı", "Resimde daha çok köşe ve daha çok ayrı parça"],
              ],
            },
            shot("Ayna Çizim", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "ayna-simetrisi",
          h2: "Ayna simetrisi: kural üç satırda",
          blocks: [
            {
              t: "p",
              text: "Ayna simetrisi her yerde: kelebek kanatları, birçok binanın cephesi, bir yaprak, asla tam simetrik olmasa da kendi yüzümüz. Onu sürekli gördüğümüz için taklit etmek kolay görünür. Beyin simetrik bir şekli hemen tanır, ama onu nokta nokta kurmak başka bir iştir: mesafeleri ölçmen ve yönleri kafanda çevirmen gerekir.",
            },
            {
              t: "table",
              head: ["Örnekte", "Çizdiğin yarıda"],
              rows: [
                ["Eksenin iki kare solunda", "Eksenin iki kare sağında"],
                ["Sağa yukarı giden bir çizgi", "Sola yukarı giden bir çizgi"],
                ["Yukarıda bir köşe", "Aynı yükseklikte bir köşe"],
              ],
              note: "Eksene uzaklıklar aynı kalır, yatay yönler ters döner, yükseklik değişmez.",
            },
          ],
        },
        {
          id: "ipuclari",
          h2: "İkinci yarıyı isabetli çizmek için ipuçları",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Önce gözünle izle", text: "Başlamadan örnek boyunca bir bakış atmak sonradan silmeyi azaltır." },
                { title: "Tahmin etme, kare say", text: "Aynalanan her köşe, orijinali kadar eksenden uzaktadır." },
                { title: "Köşeden köşeye", text: "Örneğin sıradaki köşesini bul, konumunu aynala ve ancak sonra çizgiyi çek." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Aynanın kendisini çizmek değil",
              text: "“Ayna çizimi” diye aranınca çoğu zaman bir aynanın karakalem resmi çıkar. Burada amaç aynayı çizmek değil, bir resmin ayna görüntüsünü tamamlamak. Laboratuvardaki ayna izleme testi de farklıdır: orada kendi elini yalnızca aynada görerek bir şekli izlersin.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Simetrik çizim neyi çalıştırır?", a: "Uzamsal düşünmeyi: bir şekli kafanda tutmayı ve çevirmeyi. Tam da o becerinin eğlenceli bir alıştırması; beyin için büyük faydalar vaadini araştırmalar doğrulamıyor." },
        { q: "İki elle aynı anda çizmekle aynı mı?", a: "Hayır. İki elle aynı anda çizmek koordinasyondur: bunun için Brainura'da “Senkron Çizim” oyunu var. Burada tek el simetrik yarıyı çizer." },
        { q: "Bu ayna testi mi?", a: "Hayır. Klasik testte elini aynada izleyerek bir şeklin üzerinden geçersin. Burada elini normal görürsün ve aynalanan yarıyı kendin çizersin." },
        { q: "Oyun ücretsiz mi?", a: "Premium bir oyun, Premium aboneliğe dahil." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Duyguyu Bil (yüz ifadeleri) ─────────────────────────
  {
    key: "read-the-face",
    slug: "yuz-ifadeleri",
    name: "Duyguyu Bil",
    blurb: "Yüzdeki duyguyu adlandır: geniş bir gülümsemeden anlık bir küçümsemeye.",
    page: {
      title: "Yüz ifadeleri: duyguyu tanıma oyunu",
      description:
        "“Duyguyu Bil” oyunu: geniş bir gülümsemeden küçümsemeye kadar yüz ifadelerinden duyguları tanı ve birbirine benzeyenleri ayırt etmeyi öğren.",
      h1: "Yüz ifadeleri: yüzdeki duyguları tanıma",
      cluster: "yüz ifadeleri · duyguları tanıma · mikro ifadeler",
      lead:
        "İlke basit: bir yüz görünür ve sen ifade ettiği duyguyu adlandırırsın. Yüksek seviyelerde yüz ifadeleri incelir, bir saniyenin kesri kadar parlar ya da yalnızca gözleri görürsün. Böylece yüzden duyguları tanımayı kısa turlarla çalışırsın.",
      howToPlay: [
        { title: "Bak", text: "Bir yüz görünür. Gösterdiği duyguya dokun." },
        { title: "Hızlı cevap ver", text: "Ne kadar hızlı cevap verirsen yüz başına o kadar çok puan alırsın." },
        { title: "Hatalardan öğren", text: "Yanlış mı? Yüz tam ifadesiyle görünür ve doğru ad yanar." },
        { title: "Büyü", text: "Duygular incelir, cevaplar birbirine benzer. İlerledikçe yüz yalnızca bir an görünür, bazen sadece gözler." },
      ],
      sections: [
        {
          id: "duygulari-tanima",
          h2: "Duyguları tanıma: yüz ifadelerini nasıl ayırt edersin?",
          blocks: [
            {
              t: "table",
              caption: "Yüz ifadeleri: nelere bakmalı",
              head: ["Duygu", "İşaretler"],
              rows: [
                ["**Mutluluk** (gerçek)", "Yanaklar yükselir ve göz çevresinde kaz ayakları belirir. Nezaket gülümsemesi çoğu zaman yalnızca dudaklarda kalır."],
                ["**Şaşkınlık**", "Kaşlar kavis çizerek kalkar, gözler kocaman açılır, çene düşer."],
                ["**Korku**", "Gözler yine kocaman açılır, ama kaşlar birbirine yaklaşır ve dudaklar yanlara gerilir."],
                ["**Öfke**", "Kaşlar iner ve çatılır, dudaklar sıkıca kapanır."],
                ["**İğrenme**", "Burun kırışır, üst dudak kalkar."],
                ["**Küçümseme**", "Tek taraflı: dudağın bir köşesi gerilip kalkar."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Korku mu şaşkınlık mı?",
              text: "İkisinde de gözler kocaman açılır. Kaşlara bak: kavis çizerek kalkıyorsa şaşkınlık, birbirine yaklaşıyorsa korku.",
            },
            shot("Duyguyu Bil", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "yuzler",
          h2: "Kodla çizilen yüzler: nasıl ortaya çıkıyor?",
          blocks: [
            {
              t: "p",
              text: "Yüzleri uygulama kendisi çizer; her ifadeyi oluşturan kas hareketlerine dayanarak, araştırmacıların kullandığı **Yüz Hareketleri Kodlama Sistemi'ne (FACS)** göre. Böylece oyun bir ifadenin ne kadar güçlü olduğunu tam olarak ayarlayabilir ve aynı duyguyu farklı yaş ve görünümdeki yüzlerde gösterebilir.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "duygu: klasik altı artı küçümseme" },
                { value: "1", label: "tanesi yüzün yalnızca bir yanında görünür" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Peki mikro ifadeler?",
              text: "Yüksek seviyelerde yüzün kısa parlaması, mikro ifadeler denen şeyi hatırlatır. Ama bu yüzlere dikkat alıştırması, “yalan makinesi” değil: mimiklerden birinin yalan söyleyip söylemediği güvenilir biçimde çıkarılamaz.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Duyguları daha iyi tanımayı öğrenebilir miyim?", a: "Pratikle insanlar bu tür görevlerde yüz ifadelerini daha hızlı ve isabetli tanır. Gerçek bir sohbette bağlam, ses ve beden duruşu da önemlidir: oyunu bir empati testi değil, dikkat antrenmanı olarak gör." },
        { q: "Oyunda hangi duygular var?", a: "Mutluluk, üzüntü, öfke, korku, şaşkınlık, iğrenme ve küçümseme, farklı şiddetlerde." },
        { q: "Bu bir duygusal zeka testi mi?", a: "Hayır. Duygusal zeka testleri davranış ve ilişkiler hakkında anketlerdir. “Duyguyu Bil”, yüz ifadelerini tanıma oyunudur." },
        { q: "Oyun ücretsiz mi?", a: "Premium bir oyun, Premium aboneliğe dahil. Hoş ve hoş olmayan ifadeler üzerine daha hızlı bir oyun olan “Yüz Okuma” da Premium'a dahil." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Çizgi Takibi ─────────────────────────
  {
    key: "line-tracing",
    slug: "cizgi-takibi",
    name: "Çizgi Takibi",
    blurb: "Karmaşanın içinde tek bir çizgiyi gözünle izle ve nerede bittiğini bul.",
    page: {
      title: "Çizgi takibi: yetişkinler için görsel algı alıştırması",
      description:
        "“Çizgi Takibi”: bir karmaşanın içinde tek bir çizgiyi yalnızca gözünle izle ve nerede bittiğini bul. Yetişkinler için görsel algı ve dikkat alıştırması.",
      h1: "Çizgi takibi: gözünle bir çizgiyi izle",
      cluster: "çizgi takibi · görsel algı · çizgi labirent",
      lead:
        "Solda rakamlar, sağda harfler, ortada kesişen çizgilerden bir yumak. Bir çizgiyi yalnızca gözünle izle ve bittiği harfe dokun. Okul öncesi çizgi çalışması değil: onlarca kesişim ve bir zamanlayıcı.",
      howToPlay: [
        { title: "Başlangıcı bul", text: "Yumağın altında bir rakam görünür. Onun çizgisini sol tarafta bul." },
        { title: "Gözünle izle", text: "Çizgiyi parmak kullanmadan tüm kesişimlerden geçerek izle." },
        { title: "Bitişe dokun", text: "Çizginin bittiği harfe dokun." },
        { title: "Büyü", text: "Yüksek seviyelerde daha çok çizgi, kesişim ve döngü olur." },
      ],
      sections: [
        {
          id: "koken",
          h2: "Bu fikir nereden geliyor?",
          blocks: [
            {
              t: "p",
              text: "Oyun, görme ve dikkat araştırmalarından bir görev olan **Groffman Görsel İzleme Testi**ne dayanır: bir yumağın içindeki çizgiyi parmağını kullanmadan bakışınla izlersin. Onlarca başka çizgi dikkatini dağıtmaya çalışırken gözlerin tek bir yolda kalmalı.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Kâğıtta dene",
              text: "Bir kalemle birbirini olabildiğince çok kesen beş uzun, kıvrımlı çizgi çiz, sola rakamlar, sağa harfler yaz ve birinden yalnızca gözleriyle 3 numaralı çizginin nerede bittiğini söylemesini iste. Sonra rolleri değiştirin. Keskin kesişimlerin en zor yerler olduğunu hemen fark edeceksin: oyunda da hataların çoğu tam oradadır.",
            },
            shot("Çizgi Takibi", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "ipuclari",
          h2: "Görsel algı alıştırması: çizgiyi nasıl kaybetmezsin?",
          blocks: [
            {
              t: "ul",
              items: [
                "**Kesişimlerde yavaşla.** Hataların çoğu, iki çizginin dar bir açıyla değdiği yerlerde olur. Devam etmeden önce çizginin nereye gittiğini kontrol et.",
                "**El yok.** Parmakla daha kolay, işte tam da bu yüzden bu oyun gözlerinle ilgili.",
                "**Çizgiyi mi kaybettin? Baştan başla.** Yumağın ortasında tahmin etmek yerine başlangıca dön.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Yalnızca gözler için bir egzersiz daha",
              text: "Schulte tablosu: çevresel görüşünle 1'den 25'e kadar sayıları sırayla bul.",
              button: "Online dene",
            },
          ],
        },
      ],
      faq: [
        { q: "Bu alıştırma neyi çalıştırır?", a: "Çeldiriciler arasında bir çizgiyi izlemek göz takip hareketleri ve seçici dikkat ister. Her zeka oyununda olduğu gibi esas olarak oyunun kendisinde gelişirsin." },
        { q: "Çizgiyi neden parmakla izlememeliyim?", a: "Parmakla çok daha kolay: gözlerin kayarken parmak yeri tutar. Amaç, yolu yalnızca bakışının tutması." },
        { q: "Bu çocuklar için çizgi çalışması mı?", a: "Okul öncesi görsel algı çalışma kâğıtları başka bir şeyi çalıştırır. Bu oyun yetişkinler için: onlarca kesişen çizgi, döngüler ve zamanlayıcı." },
        { q: "Bu oyun ücretsiz mi?", a: "Evet, Brainura'nın ücretsiz oyunlarından biri ve reklamsız." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (resimli matematik) ─────────────────────────
  {
    key: "mathmoji",
    slug: "resimli-matematik-bulmacalari",
    name: "Mathmoji",
    blurb: "Resimlerle işlemler: her sembolün değerini bul ve son satırı çöz.",
    page: {
      title: "Resimli matematik bulmacaları: emojili soru",
      description:
        "Yetişkinler için resimli matematik bulmacaları: her sembolün arkasındaki sayıyı bul ve son işlemi çöz. Cevaplı bir örnek ve bilinen tuzaklar.",
      h1: "Resimli matematik: “Mathmoji” oyunu",
      cluster: "resimli matematik · meyveli matematik sorusu · emoji bulmaca",
      lead:
        "Sembollerin sayıların yerini aldığı birkaç işlem. Her resmin değerini bul ve son satırı çöz. Bu tür resimli matematik soruları sosyal medyada dolaşır; Brainura'da oyunun adı “Mathmoji”.",
      howToPlay: [
        { title: "Bak", text: "Her sembol belirli bir sayıyı temsil eder." },
        { title: "Adım adım çöz", text: "Tek bilinmeyenli işlemle başla, sonra yerine koy." },
        { title: "Cevapla", text: "Son satırı çöz ve doğru cevabı seç." },
      ],
      sections: [
        {
          id: "ornek",
          h2: "Resimli matematik: cevaplı bir örnek",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Tek tür sembol var, yani bir elma **10** eder." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + iki muz = 18, yani bir muz **4** eder." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "yontem",
          h2: "Dört adımlı yöntem",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "En kolay satırı bul", text: "Tek tür sembol olan ya da iki sembolden birini zaten bildiğin satır." },
                { title: "Değeri yaz", text: "Aklında ya da kâğıtta: 🍎 = 10. Hissine güvenme." },
                { title: "Yerine koy", text: "Bulduğun değeri diğer satırlara koy: her satırın artık bir bilinmeyeni eksik." },
                { title: "Son satırı yeniden oku", text: "Cevap seçmeden önce işaretleri, sembol sayısını ve neyin sorulduğunu kontrol et." },
              ],
            },
            {
              t: "p",
              text: "Bu, okuldaki denklem sistemleriyle aynı yaklaşım; sadece x ve y yerine meyveler ve hayvanlar var. Adım adım izleyen, gözle tahmin edenden çok daha az hata yapar.",
            },
          ],
        },
        {
          id: "tuzaklar",
          h2: "Meyveli matematik sorusunda tuzaklara düşmemek",
          blocks: [
            {
              t: "p",
              text: "Yanlış cevaplar rastgele değil: tipik hatalardan çıkarılır. Fazla kolay bir cevap kontrol etmeye değer:",
            },
            {
              t: "ul",
              items: [
                "**karıştırılan işaret**: + yerine − okumak;",
                "**unutulan çarpan**: bir sembolü iki yerine bir kez saymak;",
                "**bir fazla ya da bir eksik** bir cevap;",
                "iki sembolün **karıştırılan değerleri**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Bazı bulmacalarda soru terstir: o zaman bir sembolün değeri ya da işlemdeki eksik işaret sorulur. Önce neyin sorulduğunu oku, sonra hesapla.",
            },
          ],
        },
        {
          id: "sosyal-medya",
          h2: "Bu bulmacalar neden bu kadar paylaşılıyor?",
          blocks: [
            {
              t: "p",
              text: "Resimli işlemler şaka gibi görünür, ama gerçek cebirdir: her sembol bir değişkendir ve çözüm okuldaki yerine koymanın aynısıdır. Basit resimler ve sinsi bir son satır: işte bu yüzden paylaşılır ve cevabı tartışılır.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Matematikte iyi olmak gerekir mi?", a: "Hayır. İşlemler basit, zorluk dikkatli okumada ve adım adım mantıkta." },
        { q: "Bunlar çocuklar için bulmacalar mı?", a: "İlk seviyeleri herkes geçer, ama sonrası yetişkinler için tasarlanmış daha sinsi bulmacalar: cevaplarda tuzaklar ve ters sorular." },
        { q: "“Mathmoji” ücretsiz mi?", a: "Premium bir oyun, Premium aboneliğe dahil." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matematik Yılanı ─────────────────────────
  {
    key: "math-snake",
    slug: "matematik-yilani",
    name: "Matematik Yılanı",
    blurb: "Yılanı doğru cevaba yönlendir: yanlış bir sayı oyunu bitirir.",
    page: {
      title: "Matematik Yılanı: işlemli yılan oyunu",
      description:
        "Matematik Yılanı, işlemli bir yılan oyunu: yılanı doğru cevaba yönlendir, yanlış bir sayı oyunu bitirir. Bu matematik oyununun kuralları ve ipuçları.",
      h1: "Matematik Yılanı: işlemli yılan oyunu",
      cluster: "Matematik Yılanı · yılan oyunu · matematik oyunu",
      lead:
        "Klasik yılan oyununa bir dokunuş: oyun alanının üstünde bir işlem durur ve yılan doğru cevabı yemelidir. Yanlış sayıyı ısırırsan oyun biter.",
      howToPlay: [
        { title: "Hesapla", text: "Baloncuktaki işlemi çöz." },
        { title: "Yönlendir", text: "Ok tuşlarıyla yılanı doğru cevaba yönlendir." },
        { title: "Hata yok", text: "Yanlış bir sayı oyunu hemen bitirir." },
        { title: "Büyü", text: "Her doğru cevap yeni bir işlem ve daha uzun bir yılan getirir. Kenarlardan diğer taraftan çıkarsın, ama kendi kuyruğunu ısırmak yok." },
      ],
      sections: [
        {
          id: "iki-gorev",
          h2: "Aynı anda iki görev",
          blocks: [
            {
              t: "p",
              text: "Oyun seni aynı anda hesaplamaya ve bir rota planlamaya zorlar. Düşünmek için durmak mümkün değil: yılan hep hareket ediyor, yani cevap sen yön verirken gelmeli. İlerledikçe işlemler zorlaşır, yılan hızlanır ve uzar.",
            },
            {
              t: "p",
              text: "Bu yüzden burada işlemden çok rota bozulur: sonucu ararken başın ve kuyruğun nerede olduğunu ve doğru sayıya giden hangi yolun hâlâ açık olduğunu bilmen gerekir. Zihinden işlem ve planlama aynı dikkat için yarışır.",
            },
            {
              t: "compare",
              good: { title: "Düzeltilebilir", items: ["Yanlış bir dönüş", "Uzun bir dolambaç", "Kenardan geçmek"] },
              bad: { title: "Oyun biter", items: ["Yanlış bir sayıyı yemek", "Kendi kuyruğunu ısırmak"] },
            },
            shot("Matematik Yılanı", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "ipuclari",
          h2: "Yılan oyunu için ipuçları",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Önce hesapla, sonra yön ver", text: "Yanlış bir dönüşü düzeltirsin, yanlış bir sayıyı düzeltemezsin." },
                { title: "Kenarları kullan", text: "Bir taraftan çıkıp diğerinden girmek çoğu zaman en kısa yoldur." },
                { title: "Kuyruğuna dikkat", text: "Yılan büyüdükçe dönüşlerini sıradaki için yer kalacak şekilde yap." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium oyun",
              text: "Premium oyunlar Premium aboneliğe dahildir. İyi bir başlangıç “Hızlı Matematik”: ücretsiz bir matematik oyunu ve zihinden işlem antrenmanı.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hangi işlemler var?", a: "Oyun ilerledikçe zorlaşan hızlı zihinden işlemler." },
        { q: "Normal yılan oyunundan farkı ne?", a: "Kontroller aynı, ama tek bir doğru “yem” var: işlemin doğru sonucu. Başka her sayı oyunu bitirir, yani önce hesapla, sonra yön ver." },
        { q: "Oyun ücretsiz mi?", a: "Premium bir oyun, Premium aboneliğe dahil. Ücretsiz alternatif “Hızlı Matematik”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ayna Okuma (ayna yazısı) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "ayna-yazisi",
    name: "Ayna Okuma",
    blurb: "Aynalanmış bir metni oku ve bir soruyu cevapla.",
    page: {
      title: "Ayna yazısı okuma: tersten yazılmış metin",
      description:
        "Ayna yazısıyla ya da baş aşağı yazılmış kısa bir metin ve bir soru. Ayna yazısı neden zor okunur, tersten okuma nasıl hızlanır, Leonardo da Vinci.",
      h1: "Ayna yazısı: aynalanmış ve ters çevrilmiş metin",
      cluster: "ayna yazısı · tersten okuma · ters yazı okuma",
      lead:
        "Kısa bir metin ayna yazısıyla yazılmış, sanki onu aynada görüyormuşsun gibi. Süre bitmeden oku ve bir soruyu cevapla. Oyunun bir kardeşi var: metnin baş aşağı durduğu “Ters Okuma”.",
      howToPlay: [
        { title: "Oku", text: "Aynalanmış metni dikkatle oku. Seviyenin izin verdiği kadar zamanın var." },
        { title: "Cevapla", text: "Okuduğunla ilgili bir soruyu cevapla." },
        { title: "Büyü", text: "Yüksek seviyelerde bazı kelimeler bulanıklaşır, harfler birbirine yaklaşır ve metin eğilir." },
      ],
      sections: [
        {
          id: "neden-zor",
          h2: "Ayna yazısı neden zor okunur?",
          blocks: [
            { t: "p", text: "Deneyimli bir okur bütün bir kelimeyi tek bakışta tanır. Metni aynalarsan bu kestirme yol kaybolur:" },
            {
              t: "ul",
              items: [
                "**b** ve **d**, **p** ve **q** gibi harfler birbirine dönüşür;",
                "kelimelerin tanıdık şekilleri kaybolur;",
                "gözlerin sağdan sola gitmek zorunda kalır.",
              ],
            },
            {
              t: "p",
              text: "Bu yüzden tersten okuma önce yavaş gider: neredeyse harf harf okursun, aynalanmış şekiller tanıdık geldikçe hızlanırsın. Metinden sonra sorular geldiği için çözmek yetmez: dikkatin harflerdeyken içeriği de aklında tutmalısın.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Uygulamasız dene",
              text: "Adını bir kâğıda yaz, yazılı yüzü cama ya da aynaya dönük tut ve ayna görüntüsünü sesli oku. Sonra aynısını daha uzun bir cümleyle yap. Genellikle ilk kelime zorlanarak gelir, birkaç saniye sonra gözün aynalanmış harfleri yakalamaya başlar: oyunun çalıştırdığı tam olarak budur, sadece evde.",
            },
            shot("Ayna Okuma", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Ayna yazısı: Leonardo da Vinci'den bu oyuna",
          blocks: [
            {
              t: "p",
              text: "Ayna yazısının en ünlü ustası Leonardo da Vinci'dir: defterlerini sağdan sola, aynalanmış el yazısıyla doldurmuştu.",
            },
            {
              t: "table",
              head: ["Oyun", "Metin nasıl çevrilmiş", "Erişim"],
              rows: [
                ["**Ters Okuma**", "Baş aşağı", "Ücretsiz"],
                ["**Bu oyun**", "Soldan sağa aynalanmış", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Yazmayı yeni öğrenen çocuklarda harfleri ters çevirmek ve ayna yazısı sık görülür ve genellikle kendiliğinden geçer. Endişelisen bir uzmanla (öğretmen, dil ve konuşma terapisti ya da doktor) konuş: bu oyun bu konuda bir şey söylemez.",
            },
          ],
        },
        {
          id: "ipuclari",
          h2: "Aynalanmış metni daha hızlı okumak için",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Sağdan başla", text: "Satırın başını bul ve ikişer üçer kelimelik bloklar hâlinde oku." },
                { title: "Anlama yaslan", text: "Konu belliyse birçok kelimeyi ilk harflerinden tahmin edersin." },
                { title: "Geri dönme", text: "Okumaya devam et: sorular her kelimeyle değil, ana fikirle ilgili." },
              ],
            },
            {
              t: "cta",
              href: T.reading,
              title: "Peki normal bir metni ne kadar hızlı okuyorsun?",
              text: "Ücretsiz okuma hızı testini çöz: dakikada kelime ve anlama kontrolü.",
              button: "Teste git",
            },
          ],
        },
      ],
      faq: [
        { q: "Aynalanmış okumayı çalışmanın anlamı var mı?", a: "Otomatikleşmiş bir beceriyi yeniden zorlaştırmanın eğlenceli bir yolu; pratikle daha hızlı okursun. Genel olarak okumayı ya da düşünmeyi geliştirdiğine dair kanıt yok: bunu bir meydan okuma olarak gör." },
        { q: "Ayna yazısı yazmaktan farkı ne?", a: "Aynı şeyin iki yüzü: ayna yazısı yazarken Leonardo gibi aynalanmış el yazısıyla yazarsın; burada böyle bir metni okursun." },
        { q: "Tersten okuma da aynı şey mi?", a: "Neredeyse. Tersten okuma genellikle kelimeleri sondan başa okumak demektir; burada metnin tamamı aynalanmış, yani harflerin kendisi de ters." },
        { q: "Okuma oyunları ücretsiz mi?", a: "“Ters Okuma” ücretsiz, bu oyun Premium'a dahil." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Bourdon Testi ─────────────────────────
  {
    key: "bourdon-test",
    slug: "bourdon-testi",
    name: "Bourdon Testi",
    blurb: "Bourdon'un işaretleme testi oyun olarak: tablodaki tüm hedefleri bul ve say.",
    page: {
      title: "Bourdon testi: oyun hâlinde bir dikkat testi",
      description:
        "Dikkat oyunu olarak Bourdon testi: harfleri, rakamları, zar noktalarını ya da takımyıldızları say. Testin kökeni, d2 dikkat testi ve hatalardan kaçınmak.",
      h1: "Bourdon testi: klasik dikkat testi oyun olarak",
      cluster: "Bourdon testi · dikkat testi · d2 dikkat testi",
      lead:
        "Bourdon testi, klasik bir dikkat testinin oyun hâli: Brainura'da işaretlerle dolu bir tablo ve tek bir hedef var. Tabloyu dikkatle tara, hedefin her geçtiği yeri say ve süre bitmeden doğru sayıyı seç.",
      howToPlay: [
        { title: "Hedefe bak", text: "Tablonun üstünde bir harf, bir rakam, bir zar yüzü ya da bir takımyıldızı durur." },
        { title: "Bul ve say", text: "Hedefin tabloda her geçtiği yeri say." },
        { title: "Sayıyı seç", text: "Cevaplar arasından doğru toplamı seç." },
        { title: "Zamanında", text: "Süre bitmeden cevap ver. Yüksek seviyelerde tablolar daha kalabalık, işaretler birbirine daha benzer." },
      ],
      sections: [
        {
          id: "modlar",
          h2: "Dört mod",
          blocks: [
            {
              t: "table",
              head: ["Mod", "Ne sayarsın", "Zorluk nerede"],
              rows: [
                ["**Harfler**", "Hedef harf", "b ve d gibi benzer harfler"],
                ["**Rakamlar**", "Hedef rakam", "6 ve 9 gibi benzer rakamlar"],
                ["**Zar**", "Tek bir zar yüzü", "Beş ve altı noktayı tek bakışta ayırmak"],
                ["**Takımyıldızlar**", "Bir yıldız deseni", "İşaretler yerine desenler"],
              ],
            },
            shot("Bourdon Testi", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "nedir",
          h2: "Bourdon testi nedir?",
          blocks: [
            {
              t: "p",
              text: "Görev, on dokuzuncu yüzyılın sonunda harflerin üstünü çizdiğin bir deneyi tarif eden Fransız psikolog **Benjamin Bourdon**'a dayanır. Bunun çeşitleri, yani **işaretleme testleri**, psikolojide hâlâ birinin dikkatinin ne kadar sürekli ve seçici olduğunu görmek için kullanılır: kişinin hedefleri atlamadan ya da iki kez saymadan materyali ne kadar düzenli taradığını.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Bir oyun, değerlendirme değil",
              text: "Psikoloğun elinde katı bir prosedürle uygulanan bir ölçme aracıdır. Burada yetişkinler için bir alıştırma oyunu: bir dikkat testi olarak sonucun bir anlamı yok, dikkat eksikliğiyle ilgili bir tanı da yalnızca uzman tarafından konur.",
            },
          ],
        },
        {
          id: "aile",
          h2: "Harf işaretlemeden d2 dikkat testine: bir test ailesi",
          blocks: [
            {
              t: "p",
              text: "Bourdon'dan sonra birçok benzer görev geliştirildi. Hepsinin yapısı aynı: taranacak çok materyal, benzer işaretler arasında az sayıda hedef ve durmayan bir süre.",
            },
            {
              t: "table",
              head: ["Görev", "Ne ararsın"],
              rows: [
                ["**Harf işaretleme**", "Basılı harf sıraları arasında bir ya da iki harf"],
                ["**d2 dikkat testi**", "Farklı sayıda çizgisi olan d'ler ve p'ler arasında iki çizgili d harfi"],
                ["**Bu oyun**", "Harfler, rakamlar, zar yüzleri ya da takımyıldızlar; işaretlemek yerine saymak"],
              ],
              note: "Psikolojide bu görevler katı kurallarla uygulanır; oyunda yalnızca alıştırma içindir.",
            },
          ],
        },
        {
          id: "hatasiz",
          h2: "Bir dikkat testini hatasız nasıl yaparsın?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Sabit bir rota izle", text: "Okur gibi satır satır. Tabloda sıçramak, atlamanın ve iki kez saymanın ilk nedenidir." },
                { title: "Yol boyunca say", text: "Toplamı tek bakışta görmeye çalışmak yerine sayımı ilerledikçe tut." },
                { title: "Benzer işaretleri kontrol et", text: "Hızlı bir ikinci bakış, yanlış bir cevaptan daha ucuzdur." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Bir klasik dikkat egzersizi daha",
              text: "Stroop testi: kelimeyi değil rengi seç ve girişim etkini ölç.",
              button: "Online dene",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Bir işaretleme testi neyi ölçer?", a: "Sürekli ve seçici dikkati: dikkat dağıtıcı işaretler arasında bir hedefi uzun süre ve isabetle arama becerisini. Oyun sürümü ölçmek için değil, alıştırma içindir." },
        { q: "d2 dikkat testi nedir?", a: "Bourdon ailesinden standartlaştırılmış bir işaretleme testi: çizgi sayısı farklı d ve p harfleri arasında iki çizgili d'leri işaretlersin. Uzmanlar uygular; bu oyun başka bir şey ve yetişkinler için tasarlandı." },
        { q: "Bu oyun ücretsiz mi?", a: "Premium bir oyun, Premium aboneliğe dahil." },
      ],
      updated: U,
    },
  },
];
