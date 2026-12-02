// Türkçe oyun sayfaları (02.12.2026, EN/NL ile aynı set). Çekirdekler — docs/growth/seo/pages/games/<key>.tr.md.
// Mekanik İngilizce sayfalardaki gibi (uygulama kodunda doğrulandı). Oyun adları uygulamadaki gibi
// (lib/models/brain_training/exercise_names/tr.dart). Hitap “sen”.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-02";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Oyun adı çoğu zaman ana anahtar kelime: alt/altyazıda tekrarlama, kısa sayfalarda aşırı tekrar olur.
  alt: "Brainura uygulamasından oyun ekranı",
  caption: "Oyun Brainura uygulamasında böyle görünüyor.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять турецкий интерфейс (capture_web.py --lang tr).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium oyun",
  text: "Premium oyunlar Premium aboneliğe dahildir.",
};

/** Testlerin Türkçe adresleri. */
export const T = {
  memory: "/beyin-testleri/hafiza-testi",
  reaction: "/beyin-testleri/refleks-testi",
  schulte: "/beyin-testleri/schulte-tablosu",
  stroop: "/beyin-testleri/stroop-testi",
  reading: "/beyin-testleri/okuma-hizi-testi",
};

export const TR_GAMES: LocalizedGame[] = [
  // ───────────────────────── 2048 (Sayı Birleştirme) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-oyna",
    name: "Sayı Birleştirme",
    blurb: "Karoları kaydır, aynı sayıları birleştir ve olabildiğince yükseğe çık.",
    page: {
      title: "2048 oyna: kurallar, taktikler ve ipuçları",
      description:
        "2048 oyna ve kazan: 2048 nasıl oynanır, karolar nasıl birleşir ve köşe taktiği. Brainura'daki “Sayı Birleştirme” zamanlayıcısız ve reklamsız.",
      h1: "2048 oyna: kurallar, taktikler, rekor",
      cluster: "2048 oyna · 2048 oyunu · 2048 taktikleri",
      lead:
        "2048 oyunu basit: tüm karoları birlikte kaydırırsın, aynı sayılar birleşip toplamlarını oluşturur ve amaç tahta dolmadan olabildiğince büyük bir karo yapmaktır. Bu sayfada hemen 2048 oyna. En önemli taktik ise şu: en büyük karoyu bir köşede tut.",
      howToPlay: [
        { title: "Kaydır", text: "Ok tuşlarıyla tüm karoları birlikte bir yöne kaydırırsın." },
        { title: "Birleştir", text: "Çarpışan iki aynı karo, iki katı değerinde tek bir karo olur: 2 + 2 = 4, 4 + 4 = 8 ve böyle devam eder." },
        { title: "Yeni karo", text: "Her hamleden sonra boş bir kareye küçük yeni bir karo gelir." },
        { title: "Hep daha yükseğe", text: "Hiçbir hamle tahtayı değiştirmeyince oyun biter. Sonucun en büyük karondur." },
      ],
      sections: [
        {
          id: "puanlar",
          h2: "Brainura'da 2048: puanlar ve yıldızlar",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "karosu ★ için" },
                { value: "512", label: "karosu ★★ için" },
                { value: "1024", label: "karosu ★★★ için" },
              ],
            },
            {
              t: "p",
              text: "Brainura'nın 2048'inde seviye yok: her oyun aynı bulmaca, zorluk tahtanın kendisinde. **Zamanlayıcı da hamle sınırı da yok**, bu yüzden “Sayı Birleştirme” Brainura'nın sakin oyunudur. Hızlı reflekslerini değil, birkaç hamle ilerisini düşünmeni ödüllendirir.",
            },
            shot("Sayı Birleştirme", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "taktikler",
          h2: "2048 taktikleri: nasıl kazanılır?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bir köşe seç", text: "En büyük karonu orada tut. İyi oyunların neredeyse hepsi bir köşe etrafında, büyük sayılar tek bir kenar boyunca dizilerek kurulur." },
                { title: "İki üç yönle oyna", text: "Bazen köşeden çıkman gerekir: o zaman küçük bir karo büyüğün yerine geçebilir." },
                { title: "Kenarı dolu tut", text: "Büyük karoların sırası hep doluysa yana kaydırmalar düzeni bozmaz." },
                { title: "Küçük karoları erken birleştir", text: "Dağınık 2'ler ve 4'ler tahtayı çabuk doldurup oyunu bitirir." },
              ],
            },
            {
              t: "compare",
              good: { title: "Yap", items: ["Bir kenar boyunca azalan bir sıra kur", "Her kaydırmadan önce bir hamle ilerisini düşün", "Küçük karoları erken temizle"] },
              bad: { title: "Kaçın", items: ["Dört yöne de kaydırmak", "Büyük karoyu köşeden çıkarmak", "Küçük karoların birikmesine izin vermek"] },
            },
          ],
        },
        {
          id: "ornek",
          h2: "2048 nasıl oynanır: örnek bir hamle",
          blocks: [
            {
              t: "table",
              head: ["Hamle", "Tahtadaki sıra", "Ne olur"],
              rows: [
                ["Başlangıç", "2 · 2 · 4 · 8", "Bir sırada dört karo"],
                ["Sola", "4 · 4 · 8 · —", "İki 2 bir 4 olur, kalanlar kayar"],
                ["Yine sola", "8 · 8 · — · —", "İki 4 bir 8 olur"],
                ["Yine sola", "16 · — · — · —", "İki 8 on altı olur"],
              ],
              note: "Bir hamlede bir karo en fazla bir kez birleşir; bu zincir bu yüzden üç hamle sürer.",
            },
          ],
        },
        {
          id: "tarihce",
          h2: "2048 oyunu nereden geliyor?",
          blocks: [
            {
              t: "p",
              text: "Birleşen karolu oyunlar 2014'te, hedefi 2048 karosu olan açık kaynaklı bir web oyunundan sonra çok popüler oldu; o oyun da daha önceki telefon oyunlarından ilham almıştı. Kurallar birkaç saniyede öğrenilir, planlama ise şaşırtıcı derecede derindir.",
            },
          ],
        },
      ],
      faq: [
        { q: "“Sayı Birleştirme” 2048 ile aynı mı?", a: "Kurallar aynı: kaydır, aynı sayıları birleştir ve tahtayı doldurma. Brainura'da yalnızca 2048 için değil, 256, 512 ve 1024 karoları için de yıldız kazanırsın." },
        { q: "Zamanlayıcı var mı?", a: "Hayır. Zamanlayıcı da hamle sınırı da yok: her hamleyi rahatça düşünebilirsin." },
        { q: "2048'de nasıl kazanılır, en iyi taktik ne?", a: "En büyük karonu bir köşede tut, o kenar boyunca azalan bir sıra kur ve büyük karoyu köşeden çıkaran hamlelerden kaçın." },
        { q: "2048 neyi çalıştırır?", a: "Birkaç hamle ilerisini planlamayı ve tahtayı gözden kaçırmamayı. Her bulmacada olduğu gibi kazanç esas olarak oyunun içinde kalır: gündelik becerilere faydasına dair veri neredeyse yok." },
        { q: "Oyun ücretsiz mi?", a: "Evet, “Sayı Birleştirme” Brainura'da ücretsiz ve reklamsız. Bu sayfada da hemen 2048 oynayabilirsin." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Kart Eşleştirme (eşleştirme oyunu) ─────────────────────────
  {
    key: "card-match",
    slug: "eslestirme-oyunu",
    name: "Kart Eşleştirme",
    blurb: "Kartları çevir ve tüm eş çiftleri bul.",
    page: {
      title: "Eşleştirme oyunu online: yetişkinler için hafıza oyunu",
      description:
        "Yetişkinler için online eşleştirme oyunu: kartları aklında tut, ikişer çevir ve tüm çiftleri bul. 4×4'ten 8×8'e tablolar ve hatırlama ipuçları.",
      h1: "Eşleştirme oyunu: yetişkinler için hafıza kartları oyunu",
      cluster: "eşleştirme oyunu · hafıza kartları oyunu · eşini bul",
      lead:
        "“Kart Eşleştirme”, yetişkinler için klasik eşleştirme oyunudur: birkaç saniye kartları açık görürsün, sonra ikişer ikişer çevirip tüm çiftleri olabildiğince az hatayla bulursun.",
      howToPlay: [
        { title: "Aklında tut", text: "Turun başında tüm kartlar kısa süre açık durur. Olabildiğince çoğunu hatırla." },
        { title: "İki kart çevir", text: "Kartlar kapanır. Çevirmek için ikisine dokun." },
        { title: "Çift ya da ipucu", text: "Aynıysa açık kalırlar. Değilse yeniden kapanırlar, ama artık iki yer daha biliyorsun." },
        { title: "Tahtayı temizle", text: "Tüm çiftleri olabildiğince az hatayla bul: daha az ıska, daha iyi sonuç." },
      ],
      sections: [
        {
          id: "seviyeler",
          h2: "Seviyeler nasıl büyür?",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "çift: 4×4'ten 8×8 tabloya" },
                { value: "3 sn → 1 sn", label: "kartlar kapanmadan önce ezberleme süresi" },
                { value: "Ücretsiz", label: "uygulamada, reklamsız" },
              ],
            },
            {
              t: "table",
              head: ["Tablo", "Çift", "Ne gerekir"],
              rows: [
                ["**4×4**, seviye 1", "8", "Kartlar kolay akılda kalır."],
                ["Orta boy tablolar", "adım adım artar", "Hepsini bulanık değil, birkaçını iyi hatırlamak."],
                ["**8×8**, yüksek seviyeler", "32", "Yöntem: sıra sıra bakmak ve görülen her kartı aklında tutmak."],
              ],
            },
            {
              t: "p",
              text: "Seviye sonucunu izler: iyi oynarsan yükselir, kötü bir günde biraz düşer. Büyük tablolarda kesin bir çift biliyorsan rastgele kart çevirme.",
            },
            shot("Kart Eşleştirme", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "ipuclari",
          h2: "Hafıza kartları oyununda daha çok nasıl hatırlarsın?",
          blocks: [
            {
              t: "ul",
              items: [
                "**Az ama kesin.** Önizleme sırasında bir sırayı ya da bir köşeyi hatırla. Bütün tabloyu yakalamaya çalışan genellikle hiçbir şeyi kesin hatırlamaz.",
                "**Gördüğünü adlandır.** Aklından “kedi, sol üst” demek yalnızca resimden daha iyi akılda kalır.",
                "**Önce kenarlar.** Köşeler ve kenarlar, büyük bir tablonun ortasındaki karelerden daha kolay hatırlanır.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "“Bedava çift” hilesi",
              text: "Hiç çift bilmiyor musun? Önce henüz görmediğin **yeni bir kart** çevir. Hatırladığın bir kartla eşleşiyorsa çift senindir.",
            },
          ],
        },
        {
          id: "ne-calistirir",
          h2: "Eşleştirme oyunu neyi çalıştırır?",
          blocks: [
            {
              t: "p",
              text: "Bu oyun **görsel çalışma belleğine**, yani bir şeyin nasıl göründüğünü ve nerede durduğunu kısa süre saklayan belleğe dayanır. Her ıska, çifti bulana kadar aklında tutman gereken bir kart ve bir yer ekler.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Eşini bul oyunları gündelik hafızanı geliştirir.",
                  fact: "Pratik, oyundaki puanını güvenilir biçimde artırır; bunun gündelik hafızana aktarıldığına dair kanıt neredeyse yok.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Senin hafıza kapasiten ne kadar?",
              text: "Ücretsiz online hafıza testini çöz: düz ve tersten rakamlar ya da tabloda bir dizi.",
              button: "Teste git",
            },
          ],
        },
      ],
      faq: [
        { q: "Eşleştirme oyunu nasıl oynanır?", a: "Tüm kartlar kapalıdır. Her turda iki kart çevirirsin: aynıysa çifti alırsın; değilse geri kapatır ve yerlerini hatırlarsın. Tüm çiftler bulununca oyun biter." },
        { q: "Bu hafıza oyunu yetişkinler için de uygun mu?", a: "Evet: görsel kısa süreli hafızanı sınamanın basit ve eğlenceli bir yolu; büyük tablolar deneyimli oyuncuları da zorlar. Oyunda ilerleme bekle; gündelik hayatta daha iyi hafıza vaatlerini araştırmalar doğrulamıyor." },
        { q: "Oyunda kaç kart var?", a: "Brainura'da oyun 16 kartla (8 çift) başlar, en yüksek seviyelerde 64 karta (32 çift) çıkar." },
        { q: "Eşini bul oyunu ücretsiz mi?", a: "Evet. “Kart Eşleştirme”, Brainura'nın 13 ücretsiz oyunundan biri ve reklamsız. Bu sayfada da hemen online oynayabilirsin." },
        { q: "En iyi strateji ne?", a: "Önizleme sırasında birkaç yeri iyi hatırla, tahmine girişmeden önce yeni kartlar çevir ve bildiğin bir çifti hemen al. Büyük tablolarda yöntem şansı yener." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Matematik Bulmacası ─────────────────────────
  {
    key: "math-cross",
    slug: "matematik-bulmacasi",
    name: "Matematik Bulmacası",
    blurb: "Sayıları öyle yerleştir ki satırlarda da sütunlarda da bütün işlemler doğru olsun.",
    page: {
      title: "Matematik bulmaca: kurallar ve çözüm ipuçları",
      description:
        "Yetişkinler için matematik bulmaca: havuzdaki sayıları öyle yerleştir ki bütün işlemler doğru olsun. Kurallar, işlem sırası, ipuçları ve seviyeler.",
      h1: "Matematik bulmaca oyunu: kurallar ve ipuçları",
      cluster: "matematik bulmaca · sayı bulmaca · matematik oyunları",
      lead:
        "Bu matematik bulmaca, çapraz bulmaca biçiminde bir sayı oyunudur ve Brainura'daki adı “Matematik Bulmacası”: her satır ve her sütun bir işlemdir, havuzdaki sayıları boş karelere öyle yerleştirirsin ki tüm eşitlikler doğru olsun. Havuzdaki her sayıyı tam bir kez kullanırsın.",
      howToPlay: [
        { title: "Tabloya bak", text: "Her satır ve her sütun bir işlemdir." },
        { title: "Sayı yerleştir", text: "Havuzdaki bir sayıya, sonra boş bir kareye dokun." },
        { title: "Her sayı bir kez", text: "Yerleştirdiğin sayıya dokunarak kaldırabilirsin. Yanlış sayı havuza geri döner." },
        { title: "Soldan sağa", text: "İşlemler soldan sağa ve yukarıdan aşağıya okunur; çarpmaya öncelik verilmez." },
      ],
      sections: [
        {
          id: "ornek",
          h2: "Adım adım çözülmüş bir örnek",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Satır: □ + 4 = 9", text: "Tek bir sayı eksik ve hemen görülüyor: 9 − 4 = **5**." },
                { title: "Sütun: 5 × □ = 15", text: "Kesişimde zaten beş var, boş kareye **3** gelir." },
                { title: "Havuzu kontrol et", text: "Havuzda tek bir üç varsa bu kare tamam, diğer sayılara geç." },
              ],
            },
            { t: "p", text: "Bulmacayı bu sitede oynayamazsın: oyun Brainura uygulamasında; burada kuralları ve çözüm ipuçlarını bulursun." },
          ],
        },
        {
          id: "ne-calistirir",
          h2: "Yetişkinler için sayı bulmaca: neyi çalıştırır?",
          blocks: [
            {
              t: "p",
              text: "Az hesap, çok yerleştirme: her sayı aynı anda iki işlemde, satırda ve sütunda doğru olmalı. Sürekli hesaplamakla kontrol etmek arasında gidip gelir, havuzdaki hangi sayıların bittiğini aklında tutarsın. Okul için hazırlanan matematik oyunları gibi değil: hedef yetişkinler.",
            },
            {
              t: "compare",
              good: { title: "Bağımlılık yapan yanı", items: ["Sadece hesaplamak değil, doğru sayıyı seçmek", "İşlemlerin kesişimleri ipucudur", "Hatalar hemen görünür: sayı geri döner"] },
              bad: { title: "Bekleme", items: ["Okuldaki gibi uzun işlemler", "Tahmin işe yaramaz: havuz sınırlı", "Yüksek seviyelerde kolay zaferler"] },
            },
          ],
        },
        {
          id: "islem-sirasi",
          h2: "Şaşırtan kural",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "İşlem önceliği yok",
              text: "Her işlemi yazıldığı sırayla hesaplarsın: **3 + 4 × 2 = 14**, çünkü 3 + 4 = 7, sonra 7 × 2 = 14.",
            },
            shot("Matematik Bulmacası", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "seviyeler",
          h2: "Seviyeler nasıl büyür?",
          blocks: [
            {
              t: "table",
              head: ["Seviye", "İşlemler"],
              rows: [
                ["1–4", "Toplama"],
                ["5–12", "+ çıkarma"],
                ["13–24", "+ çarpma"],
                ["25'ten itibaren", "+ bölme"],
              ],
            },
            { t: "p", text: "Tablolar **7 işlemden 14 işleme** büyür: daha çok boş kare, daha büyük sayılar ve daha uzun hesap zincirleri." },
          ],
        },
        {
          id: "cozum",
          h2: "Matematik bulmaca nasıl çözülür?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Tek boş kareyle başla", text: "Tek bir sayının eksik olduğu bir işlemde kareyi doğrudan hesaplarsın." },
                { title: "Havuzu kullan", text: "Her sayı bir kez var. Bir kareye havuzdan yalnızca bir sayı uyuyorsa koy: böylece diğerleri için elenmiş olur." },
                { title: "Kesişimler anahtardır", text: "İki işlemin kesiştiği karedeki sayı hem satırda hem sütunda doğru olmalı." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "“Matematik Bulmacası” gibi bir bulmaca nedir?", a: "Kelimeler yerine satır ve sütunların işlem oluşturduğu bir tablo. Eksik sayıları her eşitlik doğru olacak şekilde yerleştirirsin." },
        { q: "Bu matematik oyunları çocuklar için mi?", a: "Okul için hazırlanmış matematik oyunları ve bulmacalar ayrı bir kategori. Bu oyun yetişkinler için: yüksek seviyelerde 14 işlem, dört işlem ve büyük sayılar." },
        { q: "Burada 3 + 4 × 2 neden 14?", a: "Tablodaki her işlem öncelik olmadan, soldan sağa hesaplanır: önce 3 + 4 = 7, sonra 7 × 2 = 14." },
        { q: "“Matematik Bulmacası” ücretsiz mi?", a: "Premium bir oyun, Premium aboneliğe dahil." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku-nasil-cozulur",
    name: "Sudoku",
    blurb: "Klasik 9×9, çapraz sudoku ve tek-çift sudoku, reklamsız.",
    page: {
      title: "Sudoku nasıl çözülür: kurallar ve 3 teknik",
      description:
        "Sudoku nasıl çözülür: sudoku kuralları, en işe yarayan üç teknik ve seviyeler. Brainura'da reklamsız sudoku: klasik, çapraz ve tek-çift.",
      h1: "Sudoku nasıl çözülür: kurallar ve önemli üç teknik",
      cluster: "sudoku nasıl çözülür · sudoku kuralları · çapraz sudoku",
      lead:
        "Sudoku nasıl çözülür sorusunun cevabı basit kurallarla başlar: her satırı, her sütunu ve her 3×3 bloğu 1'den 9'a kadar rakamlarla, tekrar etmeden doldur. Önce tek bir rakamın sığdığı kareleri doldur, sonra bloğunda yalnızca bir yeri kalan rakamları ara: bulmacaların çoğu böyle çözülür.",
      howToPlay: [
        { title: "Tabloyu doldur", text: "Her satırda, sütunda ve 3×3 blokta 1'den 9'a kadar rakamlar bulunur." },
        { title: "Tekrar yok", text: "Bir rakam bir satırda, sütunda ya da blokta iki kez olamaz." },
        { title: "İstediğin gibi", text: "Önce kare sonra rakam, ya da önce rakam sonra kareler. Rakam paneli tablonun hemen altında." },
        { title: "Notlar ve geri alma", text: "Adayları not al ve her hamleyi geri al. Yanlış rakam tablodan kaybolur." },
      ],
      sections: [
        {
          id: "teknikler",
          h2: "Sudoku nasıl çözülür: bilmeye değer üç teknik",
          blocks: [
            {
              t: "table",
              head: ["Teknik", "Nasıl çalışır"],
              rows: [
                ["**Gizli tekli**", "Her seferinde tek bir rakama bak. Bir blokta 7 yalnızca bir kareye girebiliyorsa, o karede başka adaylar olsa bile oraya aittir."],
                ["**Açık tekli**", "Bir karede yalnızca bir olası rakam kaldıysa onu yaz."],
                ["**Çift**", "Bir satırdaki iki kareye yalnızca aynı iki rakam sığıyorsa, bu rakamları satırın diğer karelerinden silersin."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Çeşitler için ipuçları",
              text: "Çapraz sudokuda köşegenler iki ek “satır”dır: onları da aynı şekilde kontrol et. Tek-çift sudokuda “çift” ya da “tek” işareti, daha başlamadan bir karenin adaylarını yarıya indirir.",
            },
          ],
        },
        {
          id: "kurallar",
          h2: "Sudoku kuralları ve çeşitleri: kolaydan çapraz sudokuya",
          blocks: [
            {
              t: "table",
              head: ["Seviye", "Bulmaca", "Ne değişir"],
              rows: [
                ["1–10", "Klasik", "46 verilmiş rakam, zamanlayıcı yok: dikkatli bakmak yeterli"],
                ["11–30", "Klasik", "Daha az verilmiş rakam, süre sınırı gelir"],
                ["31–50", "**Çapraz sudoku**", "İki ana köşegen de 1'den 9'a rakamları içerir"],
                ["51'den itibaren", "**Tek-çift sudoku**", "Her boş kare çift ya da tek olarak işaretli"],
                ["En yüksek", "Karışık", "Değişen modlar, yirmiyi biraz aşan verilmiş rakam"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklam, hiç" },
                { value: "1", label: "bulmaca başına çözüm, mantıkla bulunur" },
                { value: "Ücretsiz", label: "13 ücretsiz oyundan biri" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "neden",
          h2: "Her gün sudoku ne kazandırır?",
          blocks: [
            {
              t: "p",
              text: "Sudoku hesap istemez, yalnızca mantık: yazdığın her rakam küçük bir çıkarımdır. Birkaç dakika odaklanmanın sakin ve sürükleyici bir yolu. Her bulmacada olduğu gibi kazanç esas olarak sudokunun kendisinde; başka becerilere aktarıldığı kanıtlanmadı. Notlu ve reklamsız bir sudoku uygulaması arıyorsan Brainura'da var.",
            },
          ],
        },
      ],
      faq: [
        { q: "Sudoku kuralları nelerdir?", a: "9×9 tablo dokuz adet 3×3 bloğa bölünmüştür. Her satırda, her sütunda ve her blokta 1'den 9'a kadar her rakam tam bir kez bulunmalıdır." },
        { q: "Sudoku hızlı nasıl çözülür?", a: "Önce tek adaylı tüm kareleri doldur, sonra rakam rakam gizli teklileri ara. Notlar adayları ezberleme yükünü alır, geri alma düğmesi de hata korkusunu." },
        { q: "Reklamsız bir sudoku uygulaması var mı?", a: "Brainura'da reklam yok. Sudoku, 12 başka oyun gibi ücretsiz; Premium, 26 oyunun geri kalanını açar." },
        { q: "Çapraz sudoku nedir?", a: "Satırlara, sütunlara ve bloklara ek olarak iki ana köşegenin de 1'den 9'a her rakamı tam bir kez içerdiği bir çeşit." },
        { q: "Her sudokunun tek çözümü mü var?", a: "Evet, her bulmacanın tam bir çözümü var ve mantıkla bulunur." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Kelime grupları (kelime çağrışım oyunu) ─────────────────────────
  {
    key: "word-groups",
    slug: "kelime-gruplari",
    name: "Kelime grupları",
    blurb: "Tahtadaki kelimeleri gizli gruplara ayır.",
    page: {
      title: "Kelime çağrışım oyunu: gizli grupları bul",
      description:
        "Brainura'da “Kelime grupları”: kelimeleri gizli gruplara ayır. Tuzak kelimeler iki gruba da uyar. Tahtayı çözmek için kurallar ve ipuçları.",
      h1: "Kelime çağrışım oyunu: gizli grupları bul",
      cluster: "kelime çağrışım oyunu · kelime grupları · kelime oyunu",
      lead:
        "Bu kelime çağrışım oyununda tahtadaki her kelime tam bir gizli gruba aittir ve senin görevin hepsini bulmak. İşin püf noktası: bazı kelimeler aynı anda iki gruba uyar gibi görünür.",
      howToPlay: [
        { title: "Tahtaya bak", text: "Her kelime bir gizli gruba aittir." },
        { title: "Bir grup seç", text: "Bir grubun kelimelerine dokun. Son kelimeyi seçtiğinde grup yerine oturur." },
        { title: "Iska mı?", text: "Yanlış seçim kırmızı yanıp söner ve silinir." },
        { title: "Yüksek seviyeler", text: "İlerledikçe hiçbir gruba ait olmayan fazla kelimeler, yakın kategoriler ve zamanlayıcı gelir." },
      ],
      sections: [
        {
          id: "zorluk",
          h2: "Zorluk nereden geliyor: tuzaklar ve yakın kategoriler",
          blocks: [
            { t: "p", text: "“Kelime grupları”nda zorluk kelime sayısıyla değil, **tuzaklarla** artar:" },
            {
              t: "ul",
              items: [
                "**İki anlamlı kelimeler**: aynı tahtada iki kategoriye inandırıcı biçimde uyarlar.",
                "**Yakın kategoriler**: anlamları neredeyse örtüşür.",
                "**Fazla kelimeler**: hiçbir gruba ait değildir.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Bariz grup çoğu zaman tuzaktır",
              text: "Önce şüpheli kelimesi olmayan bir grup ara, cazip olanları sona bırak.",
            },
            shot("Kelime grupları", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "ornekler",
          h2: "Örneklerle tuzaklar",
          blocks: [
            {
              t: "table",
              head: ["Kelime", "Hangi gruplara uyabilir"],
              rows: [
                ["**YÜZ**", "Vücut bölümleri ya da sayılar"],
                ["**DİL**", "Ağızdaki organlar ya da konuşulan diller"],
                ["**BAĞ**", "Bahçe ve tarım ya da düğüm ve ip"],
                ["**ÇAY**", "İçecekler ya da akarsular"],
              ],
              note: "Örnek kelimeler, gerçek bir tahtanın parçası değil: çift anlamın nasıl tuzağa dönüştüğünü gösteriyor.",
            },
          ],
        },
        {
          id: "cozum",
          h2: "Kelime grupları nasıl çözülür?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Tek anlamlı kelimeleri bul", text: "Tek anlamı olan bir kelime kategorisini kesin olarak ele verir." },
                { title: "Çift anlamları ara", text: "Hem isim hem fiil olabilen ya da iki temaya uyan kelimeler tuzaktır." },
                { title: "Say", text: "Bir grup bir kelime fazla görünüyorsa, o kelimelerden biri başka bir gruba aittir." },
                { title: "En zoru sona", text: "Geri kalanlar yerine oturunca çoğu zaman kendiliğinden çözülür." },
              ],
            },
          ],
        },
        {
          id: "diller",
          h2: "Her dil için ayrı bir oyun",
          blocks: [
            {
              t: "p",
              text: "Kelime bankaları çeviri değil. Her dilin, özel olarak yazılmış kendi kelimeleri ve kategorileri var, çünkü iyi tuzaklar yalnızca tek bir dilin içinde işler: kelime oyunları ve çift anlamlar çeviride nadiren hayatta kalır. Türkçe banka, birden çok anlamı olan Türkçe kelimelerden kuruldu.",
            },
          ],
        },
      ],
      faq: [
        { q: "Kelime çağrışım oyunu nedir?", a: "Kelimelerin anlamla birbirine bağlandığı bir oyun: bir kategori, bir tema ya da ortak bir özellik üzerinden. “Kelime grupları”nda tahtadaki kelimeleri ait oldukları gruplara ayırırsın." },
        { q: "Bir kelime neden iki gruba uyuyor?", a: "Bilerek. İki kategoriye uyar gibi görünen kelimeler zorluğun ana kaynağıdır. Ama her kelimeyi doğru gruba koyan yalnızca bir dağılım vardır." },
        { q: "Kelime türetme oyunuyla aynı mı?", a: "Hayır. Kelime türetmede harflerden kelime kurarsın; bunun için Brainura'da “Anagramlar” oyunu var. Burada hazır kelimeleri anlamlarına göre gruplarsın." },
        { q: "“Kelime grupları” ücretsiz mi?", a: "Evet, “Kelime grupları” Brainura'da ücretsiz ve reklamsız." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagramlar (harflerden kelime bulma) ─────────────────────────
  {
    key: "anagrams",
    slug: "harflerden-kelime-bulma",
    name: "Anagramlar",
    blurb: "Süre bitmeden karışık harflerden bir kelime kur.",
    page: {
      title: "Harflerden kelime bulma oyunu: anagram",
      description:
        "Yetişkinler için harflerden kelime bulma: süre işlerken karışık harflerden kelime kur. Anagram nedir, seviyeler ve daha hızlı çözmek için hileler.",
      h1: "Harflerden kelime bulma: anagram oyunu",
      cluster: "harflerden kelime bulma · anagram · kelime türetme",
      lead:
        "Harflerden kelime bulma oyununda sana bir avuç karışık harf verilir ve süre bitmeden içlerinde saklı kelimeyi ararsın. Bir oyun kısa sürer, ama bırakmak zordur.",
      howToPlay: [
        { title: "Bak", text: "Karışık harflere bak ve oluşturdukları kelimeyi bul." },
        { title: "Yaz", text: "Cevabını yaz ve onayla." },
        { title: "İpucu", text: "İlk 50 seviyede ipucu isteyebilirsin." },
        { title: "Hızlı ol", text: "Her kelimenin kendi zamanlayıcısı var. Olabildiğince çoğunu çöz." },
      ],
      sections: [
        {
          id: "seviyeler",
          h2: "Nasıl zorlaşır?",
          blocks: [
            {
              t: "table",
              head: ["Seviye", "Kelimeler", "Ne değişir"],
              rows: [
                ["1–10", "Basit, gündelik", "Kelime başına yaklaşık bir dakika"],
                ["11–30", "Orta", "Daha az süre"],
                ["31–40", "Zor", "Daha da az süre"],
                ["41–50", "Zor", "Kelimeye ait olmayan **fazla harfler**"],
                ["51+", "Zor", "Fazla harfler, **ipucu yok**, en üstte 20 saniyeden az"],
              ],
            },
            {
              t: "p",
              text: "41. seviyeden itibaren görünen harflerin hepsine ihtiyacın yok, 51'den itibaren de yardım kalmaz. İkisi birlikte rahat bir kelime oyununu zaman baskısı altında gerçek bir kelime dağarcığı sınavına çevirir.",
            },
            shot("Anagramlar", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "daha-hizli",
          h2: "Harflerden kelime bulma: daha hızlı nasıl çözülür?",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Ekleri ayır", text: "Türkçe eklerle kurulan bir dil. -CI, -LIK, -LER, -SIZ gibi ekleri bul ve kenara koy: geriye kısa, tanıdık bir kök kalır." },
                { title: "Kökü ara", text: "Harflerin içinde kısa, bildik bir kelime görüyorsan onu ayır: kalanlar çoğu zaman ekin kendisidir." },
                { title: "Ünlü uyumunu kullan", text: "Türkçe kelimelerde ünlüler birbirine uyar: kalın ünlüler kalınlarla, inceler incelerle gelir. Bu, olası dizilimleri hızla eler." },
                { title: "Sesli söyle", text: "Yeni bir sırayla telaffuz ettiğin harfler, kelimeyi dikkatle bakmaktan daha hızlı ele verir." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Çözülmüş bir örnek",
              text: "**ÇIRFINI** → -CI ekini ayır → F, I, R, I, N kalır → **FIRIN** + CI = **FIRINCI**.",
            },
          ],
        },
        {
          id: "neden",
          h2: "Kelime oyunları beyni neden keyiflendirir?",
          blocks: [
            {
              t: "p",
              text: "Bir anagram çözmek, yani harfleri karıştırıp onlardan bir kelime kurmak, bir kelimeyi hafızanda alışılmadık bir yoldan aramaya zorlar: anlamdan kelimeye değil, bir avuç harften içlerindeki kelimeye. Bulma anını bu kadar tatmin edici yapan da tam bu aramadır. Akrabası kelime türetme oyunlarında aynı harflerden birçok kelime kurulur; burada her seferinde tek bir kelime aranır.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Düzenli oynamak harf dizilimlerini ve kelimeleri aramayı hızlandırır. İyi bir alışkanlık, tedavi değil: zeka oyunları araştırmalarına göre ilerleme esas olarak çalışılan görevde kalır.",
            },
          ],
        },
      ],
      faq: [
        { q: "Anagram nedir?", a: "Başka bir kelimenin harflerinin yeri değiştirilerek, her harf bir kez kullanılarak elde edilen kelime ya da söz. “Kalem” ile “kelam”, “orman” ile “roman” birbirinin anagramıdır." },
        { q: "Kelime türetme ile farkı ne?", a: "Kelime türetmede verilen harflerden olabildiğince çok kelime kurarsın. Burada her seferinde karışık harflerin hepsini kullanan tek bir kelimeyi bulursun; yüksek seviyelerde fazla harfler araya karışır." },
        { q: "Süre sınırı var mı?", a: "Evet. Her kelimenin kendi zamanlayıcısı var: kolay seviyelerde yaklaşık bir dakika, en yüksek seviyelerde 20 saniyeden az." },
        { q: "Bu bir anagram çözücü mü?", a: "Hayır, bu bir oyun: kelimeyi kendin kurarsın. Harflerden kelime çıkaran çözücüler başka bir araçtır. Bu sayfada 60 saniyelik sürümünü oynayabilirsin." },
        { q: "Anagramlar ücretsiz mi?", a: "Evet, “Anagramlar” Brainura'nın ücretsiz oyunlarından biri ve reklamsız." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Hızlı Matematik (zihinden işlem) ─────────────────────────
  {
    key: "quick-math",
    slug: "zihinden-islem",
    name: "Hızlı Matematik",
    blurb: "Zamana karşı zihinden işlem: basit toplamadan çok adımlı işlemlere.",
    page: {
      title: "Zihinden işlem: yetişkinler için zamana karşı antrenman",
      description:
        "Yetişkinler için zihinden işlem antrenmanı: toplamadan bölmeye zamana karşı işlemler. Seviyeler ve kafadan daha hızlı hesaplamak için hileler.",
      h1: "Zihinden işlem: “Hızlı Matematik” antrenmanı",
      cluster: "zihinden işlem · hızlı matematik · zihinden işlem yapma becerisi",
      lead:
        "“Hızlı Matematik” şöyle çalışır: bir işlem, aralarından seçeceğin birkaç cevap ve bir zamanlayıcı gelir. Doğru cevabı olabildiğince hızlı seç: hız bonus puan kazandırır.",
      howToPlay: [
        { title: "Oku", text: "İşlem ekranın üstünde görünür." },
        { title: "Cevabı seç", text: "Verilen cevaplar arasında doğru olana dokun." },
        { title: "Oyalanma", text: "Hız, her doğru cevap için bonus puan kazandırır." },
        { title: "Sonuç", text: "Turun sonunda doğruluğunu ve puanını görürsün." },
      ],
      sections: [
        {
          id: "seviyeler",
          h2: "Hızlı matematik: seviyeler nasıl büyür?",
          blocks: [
            {
              t: "table",
              head: ["Seviye", "İşlemler", "Seçenek sayısı"],
              rows: [
                ["1–10", "Toplama, küçük sayılar", "3–4"],
                ["11–30", "+ çıkarma", "seviye yükseldikçe artar"],
                ["31–40", "+ çarpma", "seviye yükseldikçe artar"],
                ["41+", "+ bölme; en üstte 200'e kadar sayılar", "6'ya kadar"],
              ],
            },
            {
              t: "p",
              text: "Altı seçenekte yalnızca tahmin yetmez. Seviye sonuçlarını izler; antrenman seni odaklanman gereken ama hâlâ kazanabileceğin yerde tutar.",
            },
            shot("Hızlı Matematik", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "hileler",
          h2: "Zihinden işlem nasıl yapılır: hileler",
          blocks: [
            {
              t: "table",
              head: ["Hile", "Örnek"],
              rows: [
                ["**Yuvarla ve düzelt**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Sayıyı böl**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Önce tahmin et**", "Çoktan seçmelide kaba bir tahmin çoğu zaman seçeneklerin çoğunu hemen eler"],
                ["**Dayanak noktaları öğren**", "15'e kadar kareler ve 25 ile 12'nin katları birçok işlemi anında çözer"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Önce doğruluk, sonra hız. Yanlış ve hızlı bir cevap, doğru ve biraz daha yavaş bir cevaptan daha pahalıya gelir.",
            },
          ],
        },
        {
          id: "neden",
          h2: "Yetişkin olarak zihinden işlem neden çalışılır?",
          blocks: [
            {
              t: "p",
              text: "Kafadan hesap yapmak her beceri gibidir: kısa, düzenli bir pratik onu daha hızlı ve kolay kılar. Kafeteryada hesabı bölüşürken, fiyatları karşılaştırırken ya da işte bir sayıyı kontrol ederken işe yarar.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Antrenmanı faydalı bir becerinin pratiği olarak gör, “beyin güçlendirici” olarak değil: zihin antrenmanı araştırmaları en net ilerlemeyi tam da çalışılan görevde buluyor. Okul için hazırlanan zihinden toplama alıştırmaları ayrı bir kategori; bu oyun yetişkinler için.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Peki refleksin ne kadar hızlı?",
              text: "Ücretsiz refleks testini çöz: alan yeşile döner dönmez tıkla.",
              button: "Teste git",
            },
          ],
        },
      ],
      faq: [
        { q: "Yetişkinlere hangi zihinden işlem antrenmanı uygun?", a: "Seviyene uyum sağlayan ve biraz zaman baskısı veren bir antrenman. Brainura'daki “Hızlı Matematik” ikisini de yapıyor; “Matematik Bulmacası” ise her sayının iki işlemde doğru olması gereken bir bulmaca ekliyor." },
        { q: "Hangi işlemler var?", a: "Önce toplama, sonra çıkarma (11. seviyeden), çarpma (31'den) ve bölme (41'den)." },
        { q: "Kafadan hızlı hesap yapmayı nasıl öğrenirim?", a: "Kısa bir günlük pratik ve birkaç hile: yuvarlayıp düzeltmek, sayıları bölmek ve 15'e kadar kareler gibi dayanak noktalarını bilmek. Önce doğruluğu hedefle, hız sonra gelir." },
        { q: "“Hızlı Matematik” ücretsiz mi?", a: "Evet, Brainura'nın ücretsiz oyunlarından biri ve reklamsız." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
