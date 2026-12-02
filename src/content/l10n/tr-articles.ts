// Türkçe makaleler (02.12.2026): hızlı okuma, hafıza güçlendirme, ortalama okuma hızı.
// Çekirdekler — docs/growth/seo/pages/learn/<key>.tr.md. İlke: cevap girişin ilk iki cümlesinde, altında daha derin katmanlar.
// Olgular ve kaynaklar EN ile aynı; Türkçe okuma normu IReST tr 166 kelime/dk sesli.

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
const IREST_2012 = {
  text: "Trauzettel-Klosinski, S., & Dietz, K. (2012). Standardized assessment of reading performance: The New International Reading Speed Texts IReST. Investigative Ophthalmology & Visual Science, 53(9), 5452–5461.",
  url: "https://doi.org/10.1167/iovs.11-8284",
};
const DELGADO_2018 = {
  text: "Delgado, P., Vargas, C., Ackerman, R., & Salmerón, L. (2018). Don't throw away your printed books: A meta-analysis on the effects of reading media on reading comprehension. Educational Research Review, 25, 23–38.",
  url: "https://doi.org/10.1016/j.edurev.2018.09.003",
};

export const TR_ARTICLES: Article[] = [
  // ───────────────────────── Hızlı okuma ─────────────────────────
  {
    key: "speed-reading",
    slug: "hizli-okuma",
    name: "Hızlı okuma",
    blurb: "Hızlı okuma işe yarar mı? Araştırmalar ne diyor ve gerçekten nasıl daha hızlı okunur.",
    title: "Hızlı okuma: teknikler, egzersizler ve işe yarayanlar",
    description:
      "Hızlı okuma teknikleri ve egzersizleri hakkında araştırmalar ne diyor, anlamayı kaybetmeden nasıl daha hızlı okunur. Tekniklerin tek tek karşılaştırması.",
    h1: "Hızlı okuma: gerçekten işe yarayanlar",
    cluster: "hızlı okuma · hızlı okuma teknikleri · hızlı okuma egzersizleri",
    lead:
      "Pratikle biraz daha hızlı okursun, ama birkaç kat hızlanmak ancak anlama pahasına olur. Hızlı okuma bu yüzden az şey kazandırır. Burada kısaca nedenini, araştırmacıların hangi teknikleri sınadığını ve daha hızlı okumaya gerçekten neyin yardım ettiğini bulacaksın.",
    takeaways: [
      "Gözlerin satır üzerinde kaymaz, **sıçrar ve durur**; duraklarda okursun, her biri yaklaşık çeyrek saniye sürer.",
      "Yalnızca küçük bir pencereyi net görürsün: baktığın noktanın sağında yaklaşık **14–15 harf** (İngilizce için ölçüldü). Hiçbir alıştırma bunu belirgin biçimde genişletmez.",
      "Normalin çok üstündeki bir hızda **anlama düşer**: 2016 tarihli büyük bir derlemenin ana sonucu bu.",
      "Gerçekten işe yarayanlar gösterişsiz: daha çok okumak, kelime dağarcığını ve bilgini büyütmek, bilinçli göz gezdirmek, dikkat dağıtıcıları uzaklaştırmak.",
    ],
    sections: [
      {
        id: "nasil-okuyoruz",
        h2: "Okuma gerçekte nasıl işler?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ sn", label: "bakışın normal bir durağı: o anda okursun" },
              { value: "7–9", label: "harf, İngilizcede tipik bir göz sıçraması" },
              { value: "14–15", label: "harf sağa doğru göz net tanır (İngilizce)" },
            ],
          },
          {
            t: "p",
            text: "Gözlerin satır üzerinde hızlı sıçramalarla, **sakkadlarla** ilerler ve **fiksasyonlarda** durur. Sıçrama sırasında neredeyse hiçbir şey görmeyiz; duraklarda okuruz. Deneyimli bir okur saniyede birkaç fiksasyon yapar.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Bir satır boyunca göz hareketleri şeması: noktalar fiksasyon, oklar sakkad, biri geriye dönüş",
            caption: "Bir metin satırında fiksasyonlar (noktalar) ve sakkadlar (oklar). Ara sıra bakış geri döner: bu bir geri dönüştür (regresyon).",
            brief: "Схема 16:9: строка турецкого текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-турецки: fiksasyon, sakkad, regresyon.",
          },
          {
            t: "p",
            text: "Her fiksasyonda yalnızca küçük bir alan nettir: İngilizce üzerine yapılan ölçümlerde noktanın sağında yaklaşık 14–15 harf ve solunda birkaç harf. Bunun dışında kelimeler tanınamayacak kadar bulanıktır. Gözün bu sınırı, kursların büyük vaatlerinin duvara çarpmasının ana nedenidir.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Okurken göz hareketlerinin yaklaşık %10–15'i **geriye** gider. Bu geri dönüşler genellikle bir şey anlaşılmadığında olur. Anlama işinin parçasıdır, bırakılması gereken kötü bir alışkanlık değil.",
          },
        ],
      },
      {
        id: "teknikler",
        h2: "Hızlı okuma teknikleri: araştırmalar ne diyor?",
        blocks: [
          {
            t: "p",
            text: "2016'da önde gelen okuma araştırmacılarından oluşan bir grup, bu yöntemin ve kurslarının vaatlerini araştırmalarla ayrıntılı biçimde karşılaştırdı. En popüler tekniklerin sonucu şöyle:",
          },
          {
            t: "table",
            head: ["Teknik", "Ne vaat ediyor", "Araştırmalar ne gösteriyor"],
            rows: [
              ["**Parmak ya da kalemle takip**", "Gözler akıcı ilerler", "Tempoyu ve dikkati korumaya yardım eder. Tam anlamayla birkaç kat hızlı okunduğuna dair kanıt yok."],
              ["**Bir satırı tek bakışta okumak**", "Çevresel görüşü kullanıp daha çok yakalamak", "Net pencere küçük. Dışındaki kelimeleri tanıyamazsın: “görmek” okumak değildir."],
              ["**İç sesi susturmak**", "Seslendirme yavaşlatır", "İç ses aksine anlamaya yardım ediyor gibi, özellikle zor metinlerde."],
              ["**Tek tek kelime gösteren uygulamalar** (RSVP)", "Gereksiz göz hareketi yok", "Geri bakma imkânını elinden alır, zor metinlerde anlama düşer."],
              ["**Göz gezdirme**", "Yalnızca önemli olanı okumak", "Ayrıntıyı hızla takas ettiğini bildiğin sürece meşru bir strateji."],
            ],
          },
          {
            t: "compare",
            good: { title: "Geçerli", items: ["Yalnızca ana fikir önemliyse göz gezdirmek", "Dikkati sayfada tutmak için kalem", "Okumadan önce başlıklara bakmak"] },
            bad: { title: "Geçersiz", items: ["Aynı anlamayla üç kat hız", "Bütün sayfayı tek bakışta “görme” alıştırmaları", "İç sesi kapatmak"] },
          },
        ],
      },
      {
        id: "daha-hizli",
        h2: "Daha hızlı okumak için gerçekten işe yarayanlar",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Daha çok ve çeşitli oku", text: "Deneyimli okurlar esas olarak kelimeleri anında tanıdıkları için hızlıdır. Bunun nedeni onları zaten çok kez görmüş olmalarıdır." },
              { title: "Kelime dağarcığını büyüt", text: "Bilinmeyen her kelime küçük bir duraktır. Daha az durak, daha hızlı okuma." },
              { title: "Konu hakkında bilgi biriktir", text: "Tanıdık konuları daha hızlı okur ve daha iyi anlarsın: işlenecek yeni şey azdır." },
              { title: "Önce göz at", text: "Başlıklara, ilk paragrafa ve sonuca bak. Metnin nereye gittiğini bilirsen daha kolay okursun." },
              { title: "Bilinçli göz gezdir", text: "Birçok gündelik metin için göz gezdirmek tam ihtiyacın olandır. Önemli olan, göz gezdirdiğinin dürüstçe farkında olmak." },
              { title: "Dikkat dağıtıcıları uzaklaştır", text: "Dikkat kaydığı için yeniden okumak, herhangi bir göz tekniğinin kazandırdığından fazlasını kaybettirir." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "“Önce” ve “sonra”yı hız **ve** anlama açısından karşılaştır: benzer zorlukta bir metin al, süreyi tut, dakikada kelimeyi hesapla ve okuduğunu özetle. Bir ay düzenli okuduktan sonra tekrarla.",
          },
        ],
      },
      {
        id: "egzersizler",
        h2: "Hızlı okuma egzersizleri: Schulte tablosu ve diğer antrenmanlar",
        blocks: [
          {
            t: "p",
            text: "Schulte tabloları ve benzer online antrenmanlar bu kursların çoğunda yer alır. Dikkatin için eğlenceli ve ölçülebilir bir ısınmadır, tabloda gerçekten hızlanırsın. Ama veriler bunun tam anlamayla okumayı iyileştirdiğini göstermiyor. Yani egzersizin kendisinin keyfi için çalış.",
          },
          {
            t: "cta",
            href: "/beyin-testleri/schulte-tablosu",
            title: "Online Schulte tablosu",
            text: "1'den 25'e sayıları olabildiğince hızlı sırayla bul. 3×3'ten 7×7'ye tablolar.",
            button: "Oyna",
          },
        ],
      },
      {
        id: "efsaneler",
        h2: "İşe yarar mı? Efsaneler ve gerçekler",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Doğru tekniklerle dakikada 1000 kelime okur ve her şeyi anlarsın.", fact: "Hız normalin çok üstüne çıkınca anlama düşer. Çok yüksek hızlarda yapılan şey göz gezdirmedir." },
              { myth: "Satırda geri dönmek kötü bir alışkanlıktır.", fact: "Geri dönüşler normal okumanın parçasıdır: yanlış anlamaları düzeltmeye yardım ederler." },
              { myth: "Tek tek kelime gösteren uygulamalar daha iyi okumaya giden kestirme yoldur.", fact: "Geri bakma imkânını alırlar ve zor metinleri daha kötü anlarsın." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Hızlı okuma nedir?", a: "Okuma hızını büyük ölçüde artırmayı vaat eden teknikler bütünü: işaretçi kullanmak, satırları bütün okumak, seslendirmeyi kapatmak, kelimeleri tek tek göstermek. Kurslar normal hızının birkaç katını vaat eder." },
      { q: "Hızlı okuma işe yarar mı?", a: "Pratikle biraz daha hızlı okumak: evet. Aynı anlamayla birkaç kat hızlı: hayır. Araştırmalar, çok yüksek hızlarda insanların metne göz gezdirdiğini gösteriyor." },
      { q: "Hızlı okuma teknikleri nelerdir?", a: "İşaretçi, göz gezdirme ve satırları bütün okuma, iç sesi bastırma, kelime kelime gösterim (RSVP) ve önceden göz atma. Bunlardan gerçekten geçerli olanlar bilinçli dikkat yönetimi ve yalnızca ana fikir önemliyse göz gezdirmektir." },
      { q: "Hızlı okuma egzersizleri işe yarar mı?", a: "Göz egzersizleri ve Schulte tabloları o egzersizlerin kendisinde hızlanmanı sağlar. Tam anlamayla okuma hızını belirgin biçimde artırdıklarına dair veri yok." },
      { q: "İç sesimi susturmalı mıyım?", a: "Araştırmalar iç sesin anlamaya yardım ettiğini, özellikle zor metinlerde, gösteriyor. Onu bastıran genellikle anlamayla öder." },
      { q: "Gerçekçi bir hedef ne?", a: "Normal aralığın üst kısmında, tam anlayarak rahatça okumak. Düzenli okuma ve zengin bir kelime dağarcığı çoğu insanı zamanla oraya götürür." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/beyin-testleri/schulte-tablosu", title: "Schulte tablosu", body: "Hızlı okuma kurslarının sevdiği dikkat antrenmanı." },
      { href: "/beyin-testleri/okuma-hizi-testi", title: "Okuma hızı testi", body: "Dakikada kaç kelime okuduğun, anlama kontrolüyle." },
      { href: "/makaleler/hafiza-guclendirme", title: "Hafıza güçlendirme", body: "Araştırmalara göre işe yarayan ve yaramayan." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────── Hafıza güçlendirme ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "hafiza-guclendirme",
    name: "Hafıza güçlendirme",
    blurb: "Araştırmaların doğruladıkları, zeka oyunlarının işe yarayıp yaramadığı ve en iyi alışkanlıklar.",
    title: "Hafıza güçlendirme: işe yarayan ve yaramayan",
    description:
      "Hafıza güçlendirme: araştırmaların doğruladıkları (uyku, kendini sınamak, aralıklı tekrar, hareket) ve zeka oyunlarının hafızaya gerçekten faydası.",
    h1: "Hafıza güçlendirme: işe yarayan ve yaramayan",
    cluster: "hafıza güçlendirme · hafıza nasıl güçlendirilir · zeka oyunları faydaları",
    lead:
      "Hafıza güçlendirme en iyi uyku, yeniden okumak yerine kendini sınamak, aralıklı tekrar ve düzenli hareketle olur. Zeka oyunları seni oyunun kendisinde geliştirir, ama gündelik hafızana pek bir şey katmaz.",
    takeaways: [
      "**Uyku** anıları pekiştirir; uykusuzluk dikkati ve öğrenmeyi güvenilir biçimde kötüleştirir.",
      "**Kendini sınamak** (yeniden okumak yerine hatırlamak) hafızana yeniden okumaktan daha çok yardım eder.",
      "Birkaç güne yayılan **aralıklı tekrar**, her şeyi bir seferde ezberlemeyi yener.",
      "**Aerobik hareket**, yaşlılarda daha iyi hafızayla ilişkilidir.",
      "**Zeka oyunları** oyundaki puanını güvenilir biçimde artırır ama gündelik hafızana pek katkı yapmaz: üç büyük kaynak bu konuda hemfikir.",
    ],
    sections: [
      {
        id: "ise-yarayanlar",
        h2: "Hafıza güçlendirme: kanıtlanmış olanlar",
        blocks: [
          {
            t: "table",
            head: ["Alışkanlık", "Neden yardım eder", "Nasıl başlanır"],
            rows: [
              ["**Uyku**", "Anıların pekişmesi büyük ölçüde uykuda olur; az uyku dikkati ve öğrenmeyi kötüleştirir", "Sabit saatlerde yatmak, özellikle ders çalışacağın günlerden önce"],
              ["**Kendini sınamak**", "Bilgiyi geri çağırmak, hafızaya yeniden okumaktan çok yardım eder", "Okuduktan sonra kitabı kapatıp hatırladıklarını yazmak"],
              ["**Aralıklı tekrar**", "Birkaç güne yayılan tekrar, her şeyi tek oturumda öğrenmekten iyi işler", "Bir gün, birkaç gün ve bir hafta sonra tekrar etmek"],
              ["**Hareket**", "Aerobik aktivite yaşlılarda daha iyi hafıza ve daha büyük bir hipokampusla ilişkili", "Haftanın neredeyse her günü tempolu yürüyüş"],
            ],
          },
          {
            t: "p",
            text: "Sosyal ilişkiler ve bir dil ya da çalgı gibi gerçekten yeni beceriler öğrenmek de uzun vadede daha iyi bilişsel sağlıkla ilişkilidir.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Hafıza geliştirilebilir mi, geri kazanılabilir mi?",
            text: "Unutkanlığın nedenleri çoğu zaman sıradandır: uykusuzluk, stres, aynı anda birçok iş, öğrenmek yerine yalnızca göz gezdirdiğin bilgi. Hiç gerçekten kaydedilmemiş bir şeyi geri çağıramazsın. Hafızanın belirgin biçimde kötüleştiğini fark edersen bir doktora danış.",
          },
        ],
      },
      {
        id: "oyunlar",
        h2: "Zeka oyunlarının faydaları: hafızaya gerçekten yardım eder mi?",
        blocks: [
          { t: "p", text: "Araştırmacılar iki tür ilerlemeyi ayırır. İkisi arasındaki fark, zihin antrenmanının bütün hikâyesidir." },
          {
            t: "compare",
            good: { title: "Yakın aktarım: güvenilir", items: ["Çalışılan oyunda daha yüksek puan", "Çok benzer görevlerde daha iyi sonuçlar", "Günler ya da haftalar içinde görünür"] },
            bad: { title: "Uzak aktarım: az veri", items: ["İsimleri ve randevuları hatırlamak", "Uzun bir sohbeti takip etmek", "Genel olarak zeka ve gündelik hayat"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "yetişkin 6 hafta online antrenman yaptı (2010)" },
              { value: "2.832", label: "yaşlı 10 yıl izlendi (ACTIVE)" },
              { value: "2016", label: "zihin antrenmanı verilerinin büyük derlemesi" },
            ],
          },
          {
            t: "table",
            head: ["Çalışma", "Ne yapıldı", "Ne çıktı"],
            rows: [
              ["**Owen ve ark., 2010** (Nature)", "11.430 yetişkin altı hafta boyunca online hafıza, akıl yürütme ve dikkat çalıştı", "Çalışılan görevlerde ilerleme; çalışılmayan testlerde, benzerlerinde bile, neredeyse hiç iyileşme yok"],
              ["**ACTIVE**, 10 yıl izlem (2014)", "65 yaş üstü 2.832 kişi hafıza, akıl yürütme ya da işlem hızı antrenmanı aldı", "Akıl yürütme ve hızdaki kazanç sürdü; hafıza grubunda kayboldu. Tüm gruplar gündelik hayatta daha az sorun bildirdi (öz bildirim)"],
              ["**Simons ve ark., 2016** (derleme)", "Psikologlar zihin antrenmanı şirketlerinin alıntıladığı çalışmaları inceledi", "Çalışılan görevlerdeki ilerlemeye dair çok veri, ilişkili görevlerde daha az, gündelik becerilerde neredeyse hiç"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "2016'da ABD Federal Ticaret Komisyonu (FTC), kanıtsız sayılan reklam vaatleri nedeniyle bir zihin antrenmanı şirketiyle uzlaşmaya vardı. Hafıza, notlar ya da yaşlanmayı yavaşlatma konusundaki büyük vaatler şüphe için bir nedendir.",
          },
        ],
      },
      {
        id: "alistirmalar",
        h2: "Hafıza nasıl güçlendirilir: günde beş dakika",
        blocks: [
          { t: "p", text: "Günde beş dakikada hafıza antrenmanı: zeka oyunlarını verilerin desteklediği şeylerle birleştir. Basit bir günlük plan:" },
          {
            t: "steps",
            items: [
              { title: "Bir oyunla ısın (2 dk)", text: "Sevdiğin birini seç: bir bulmaca, bir eşleştirme oyunu ya da Schulte tablosu." },
              { title: "Gerçek bir şeyi hatırla (2 dk)", text: "Not kullanmadan dün öğrendiğin üç şeyi yaz. Bu, kendini sınamaktır." },
              { title: "Tekrarı planla (1 dk)", text: "Birkaç gün sonra neyi tekrar edeceğini not et: aralıklı tekrar böyle işler." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Hafızan seni endişelendiriyorsa",
            text: "Oyunlar doktor muayenesinin yerini tutmaz. Kendinde ya da çevrendeki birinde hafıza değişikliklerinden endişe ediyorsan bir doktora danış: bunun için geçerliliği kanıtlanmış araçlar var. “Hafıza güçlendirici” ilaç, vitamin ve takviyelere de temkinli yaklaş: vaatleri kanıtların çok önünde gidiyor.",
          },
        ],
      },
      {
        id: "neden-oynamali",
        h2: "O zaman neden oynamalı?",
        blocks: [
          { t: "p", text: "Kısa bir günlük oyun kendi başına iyi bir alışkanlık olabilir. Yeter ki doğru nedenlerle seç." },
          {
            t: "ul",
            items: [
              "**Beş dakikalık gerçek dikkat.** Bildirim yok, tek görev.",
              "**Görünür ilerleme.** Çalıştığın şeyde gelişmek tatmin eder ve o beceride gerçek bir ilerlemedir.",
              "**Günlük bir barometre.** Sonuçların uykusuzluk, stres ve günün saatiyle değişir; bu da sana kendinle ilgili bir şey söyler.",
              "**Keyif.** Sevdiğin bir bulmaca, sonsuz bir akıştan iyidir.",
            ],
          },
          {
            t: "p",
            text: "Brainura bir antrenman ve eğlence uygulamasıdır: oyunların dayandıkları görevleri çalıştırdığını söylüyoruz; hiçbir şeyi tespit ettiklerini, tedavi ettiklerini ya da önlediklerini vaat etmiyoruz.",
          },
        ],
      },
    ],
    faq: [
      { q: "Zeka oyunları hafızayı güçlendirir mi?", a: "Oyunların kendisindeki ve çok benzer görevlerdeki puanını güvenilir biçimde artırır. Gündelik hafızanı geliştirdiklerine dair veri neredeyse yok." },
      { q: "Hafıza nasıl güçlendirilir?", a: "Özellikle öğrenme ve hatırlama biçimin çalıştırılabilir: iyi uyumak, yeniden okumak yerine kendini sınamak, aralıklı tekrar etmek, hareket etmek ve sosyal olarak aktif kalmak, yalnızca oyunlardan çok daha iyi desteklenir." },
      { q: "Gündelik hayatta hafızamı nasıl çalıştırırım?", a: "Birkaç alışkanlığı birleştir: düzenli uyku, öğrendiklerini her gün yardımcı olmadan hatırlamak, birkaç gün sonra tekrar etmek ve yürüyüş ya da başka aerobik hareket. Etki haftalar içinde birikir." },
      { q: "Hafıza güçlendirici ilaçlar ya da takviyeler işe yarar mı?", a: "Sağlıklı insanlarda hafızayı güçlendirdiği kanıtlanmış bir ilaç ya da takviye yok, vaatler kanıtların çok önünde gidiyor. Bir ilaç ya da takviye düşünüyorsan önce doktoruna danış." },
      { q: "Günde ne kadar zeka oyunu?", a: "Birkaç dakika yeterli. Kısa ve düzenli seansları sürdürmek daha kolay; uzun olanlar faydadan çok yorgunluk getirir." },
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
      { href: "/beyin-testleri/hafiza-testi", title: "Online hafıza testi", body: "İki dakikada kısa süreli hafızanın ve çalışma belleğinin uzamı." },
      { href: "/makaleler/calisma-bellegi", title: "Çalışma belleği", body: "Çalışma belleği nedir ve ona gerçekte ne yardım eder." },
      { href: "/zeka-oyunlari/eslestirme-oyunu", title: "Eşleştirme oyunu", body: "Kartlarla bir hafıza oyunu, hemen oynanabilir." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────── Ortalama okuma hızı ─────────────────────────
  {
    key: "average-reading-speed",
    slug: "ortalama-okuma-hizi",
    name: "Ortalama okuma hızı",
    blurb: "Bir yetişkin dakikada kaç kelime okur ve bu neye bağlıdır.",
    title: "Ortalama okuma hızı: dakikada kaç kelime?",
    description:
      "Türkçede bir yetişkinin ortalama okuma hızı: araştırmalar ne diyor, 100 sayfa ne kadar sürer ve “dakikada 1000 kelime” vaadi neye değer.",
    h1: "Ortalama okuma hızı: bir yetişkin dakikada kaç kelime okur?",
    cluster: "ortalama okuma hızı · dakikada kaç kelime okunmalı · okuma hızı kaç olmalı",
    lead:
      "Türkçe sesli okuyan bir yetişkinin ortalama okuma hızı **dakikada 166 kelimedir**: uluslararası IReST araştırmasında 18–35 yaş arası katılımcılar bu hızda okudu. Sessiz okurken çoğu insan daha hızlıdır. Burada sayıların nereden geldiğini, gündelik metinlerin ne kadar sürdüğünü ve “dakikada 1000 kelime”yi nasıl değerlendirmen gerektiğini bulacaksın.",
    takeaways: [
      "Türkçenin kendine ait, dikkatle ölçülmüş bir normu var: sesli olarak **dakikada 166 kelime**, 18–35 yaş yetişkinler (IReST, 2012).",
      "İngilizcede bu sayı sesli 228: İngilizce okuyanlar daha hızlı olduğu için değil, Türkçe kelimeler ekler aldığı için ortalamada **daha uzun** olduğu için.",
      "Sessiz okurken daha hızlısın. İngilizce için büyük bir derleme sessiz okumada dakikada **238** kelime veriyor. Bu sayılar diller arasında doğrudan aktarılamaz.",
      "Normdan çok daha hızlı okumak göz gezdirmektir: hızın bedelini anlamayla ödersin.",
      "Kendi sayını yaklaşık iki dakikada [okuma hızı testiyle](/beyin-testleri/okuma-hizi-testi) öğrenebilirsin.",
    ],
    sections: [
      {
        id: "sayilar",
        h2: "Ortalama okuma hızı: sayılar",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "166", label: "kelime/dk, Türkçe sesli" },
              { value: "228", label: "kelime/dk, İngilizce sesli" },
              { value: "17", label: "dil aynı yöntemle ölçüldü (IReST)" },
              { value: "238", label: "kelime/dk, İngilizce sessiz (2019 derlemesi)" },
            ],
          },
          {
            t: "p",
            text: "Sayılar **IReST araştırmasından** geliyor (Trauzettel-Klosinski ve Dietz, 2012): 17 dilde eşit zorlukta bilgilendirici metinler, her dilin anadili konuşucuları tarafından sesli okundu. Bu, farklı dillerin okuma normlarını karşılaştırmanın en temiz yolu ve Türkçe de bu dillerden biri.",
          },
          {
            t: "bars",
            title: "Sesli okuma, 18–35 yaş yetişkinler",
            unit: "kelime/dk",
            items: [
              { label: "Türkçe", value: 166, highlight: true },
              { label: "Almanca", value: 179 },
              { label: "Fransızca", value: 195 },
              { label: "İspanyolca", value: 218 },
              { label: "İngilizce", value: 228 },
            ],
            note: "Kaynak: IReST (2012), Table 2. Diller arasındaki fark büyük ölçüde kelime uzunluğundan gelir, okurların “hızından” değil.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Neden “sesli”?",
            text: "Sesli okuma daha kolay ve adil ölçülür: her kelimenin gerçekten okunduğunu duyarsın. Sessiz okuma daha hızlıdır. İngilizce için sessiz okumada dakikada **238 kelime** normu var (Brysbaert'in 2019 derlemesi, 190 çalışma); Türkçe için bu kadar geniş bir derleme yok.",
          },
        ],
      },
      {
        id: "100-sayfa",
        h2: "100 sayfa ne kadar sürer?",
        blocks: [
          {
            t: "p",
            text: "Dakikada kelime soyuttur. İşte gündelik metinler için anlamları. Sıradan bir kitapta bir sayfa yaklaşık 250–300 kelime içerir, ama yoğunluk baskıya göre çok değişir.",
          },
          {
            t: "table",
            caption: "İki hızda okuma süresi",
            head: ["Metin", "Kelime", "160 kelime/dk", "200 kelime/dk"],
            rows: [
              ["Bir sayfa", "≈ 250", "≈ 1 dk 35 sn", "≈ 1 dk 15 sn"],
              ["Gazete makalesi", "≈ 700", "≈ 4,5 dk", "≈ 3,5 dk"],
              ["Uzun röportaj", "≈ 4.500", "≈ 28 dk", "≈ 22 dk"],
              ["**100 sayfa roman**", "≈ 25.000", "≈ 2 sa 35 dk", "≈ 2 sa 5 dk"],
              ["Kısa roman", "≈ 50.000", "≈ 5 sa 10 dk", "≈ 4 sa 10 dk"],
              ["Kalın roman", "≈ 120.000", "≈ 12,5 sa", "≈ 10 sa"],
            ],
            note: "Basit hesap: kelime ÷ dakikada kelime. Gerçekte molalar, yeniden okumalar ve zor bölümler olur.",
          },
          {
            t: "p",
            text: "Ortalama bir hızda sıradan bir kitaptan saatte yaklaşık **40–50 sayfa** okursun; yani 100 sayfa iki saatten biraz fazla sürer. Zor bir deneme bu hızı kolayca yarıya indirebilir: bu normal, yavaş okumanın işareti değil.",
          },
        ],
      },
      {
        id: "amac",
        h2: "Okuma hızı neden okuduğuna bağlıdır",
        blocks: [
          { t: "p", text: "Tek bir okuma hızı yok. Aynı kişi göreve göre çok farklı okur. Hiçbir biçim yanlış değil: farklı araçlar." },
          {
            t: "table",
            head: ["Okuma türü", "Hız", "Ne kazandırır"],
            rows: [
              ["**Ders çalışmak**: hatırlamak için okumak", "Normalden yavaş", "Ayrıntılar, bağlantılar, kalıcı bir anı"],
              ["**Anlayarak normal okumak**", "Her zamanki hızın", "Metni tam anlamak"],
              ["**Göz gezdirmek**: başlıklar, ilk cümleler, anahtar kelimeler", "Çok daha hızlı", "Genel çizgi; ayrıntılar kaybolur"],
              ["**Aramak**: bir bilgi ya da isim", "En hızlısı", "Tek bir cevap ve fazlası değil"],
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Önce karar ver: ders mi çalışıyorum, okuyor muyum, göz mü gezdiriyorum? Bilinçli bir seçim, önemli olanı kaçırmadan daha az zaman harcamanın en kolay yoludur.",
          },
        ],
      },
      {
        id: "etkenler",
        h2: "Okumayı neler hızlandırır, neler yavaşlatır?",
        blocks: [
          {
            t: "ul",
            items: [
              "**Metin.** Tanıdık bir konu, sık kullanılan kelimeler ve kısa cümleler hızlı okunur; teknik metinler, uzun cümleler ve yeni kelimeler herkesi yavaşlatır.",
              "**Kelime dağarcığı ve pratik.** Çok okuyan, daha çok kelimeyi bir bakışta tanır; akıcı okuma da tam olarak bu anında tanımaya dayanır.",
              "**Konu bilgisi.** Ne kadar çok bilirsen metinde o kadar az yeni şey olur ve o kadar hızlı ilerlersin.",
              "**Dikkat.** “Yavaş okumanın” büyük bir kısmı, düşüncelerin dağıldıktan sonra yeniden okumaktır.",
              "**Dil.** Türkçe kelimeler ekler aldığı için İngilizce kelimelerden uzundur: aynı beceride Türkçede daha az “dakikada kelime” çıkar.",
              "**Ekran ya da kâğıt.** Hızda fark genellikle küçüktür, ama uzun bilgilendirici metinlerin anlaşılması kâğıtta çoğu zaman biraz daha iyidir, özellikle zaman baskısı altında.",
            ],
          },
          {
            t: "figure",
            id: "what-changes-speed",
            alt: "Okuma hızını değiştiren etkenlerin illüstrasyonu: metnin zorluğu, kelime dağarcığı, dikkat",
            caption: "Okuma hızını değiştiren esas olarak metin ve ona ne kadar aşina olduğundur, gözlerin değil.",
            brief: "Иллюстрация 16:9: человек читает, вокруг иконки факторов — сложность текста, словарный запас, отвлечения (телефон), знакомая тема. Стиль сайта, светлый фон. Подписи по-турецки.",
          },
        ],
      },
      {
        id: "efsaneler",
        h2: "Ortalama okuma hızı hakkındaki efsaneler",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Sıradan bir yetişkin dakikada 300 kelime ya da daha fazlasını okur.", fact: "Kelimelerin daha kısa olduğu İngilizce için bile sessiz okumada en iyi tahmin dakikada yaklaşık 238 kelime. Türkçe sesli okumada 166." },
              { myth: "Antrenmanla herkes dakikada 1000 kelimeyi tam anlayarak okuyabilir.", fact: "Okuma araştırmaları bir ödünleşim buluyor: normal hızın çok üstünde anlama düşer. Çok yüksek hızlar göz gezdirmedir." },
              { myth: "Kelimeleri kafanda seslendirmek kötü bir alışkanlıktır.", fact: "İç ses aksine anlamaya yardım ediyor gibi, özellikle zor metinlerde. Onu bastıran genellikle anlamayla öder." },
            ],
          },
          { t: "p", text: "Hızlı okuma tekniklerini [hızlı okuma](/makaleler/hizli-okuma) makalesinde tek tek ele alıyoruz." },
        ],
      },
      {
        id: "olcmek",
        h2: "Okuma hızını nasıl ölçersin?",
        blocks: [
          {
            t: "cta",
            href: "/beyin-testleri/okuma-hizi-testi",
            title: "Hızlı yol: okuma testimiz",
            text: "Kısa bir Türkçe metin, görünmez bir saat ve üç soru: hız ancak anlamayla birlikte sayılır.",
            button: "Teste git",
          },
          { t: "h3", text: "Ya da elle, herhangi bir kitapla" },
          {
            t: "steps",
            items: [
              { title: "Sıradan bir düzyazı al", text: "Bilmediğin bir roman ya da denemeden bir sayfa. Ders kitabı ya da şiir değil." },
              { title: "Kelimeleri say", text: "Üç tam satırdaki kelimeleri say, ortalamasını al ve sayfadaki satır sayısıyla çarp." },
              { title: "Bir dakika oku", text: "Zamanlayıcı kur ve her zamanki hızında, içeriği hatırlamak ister gibi oku." },
              { title: "Hesapla", text: "Okunan kelime ÷ dakika = senin dakikada kelimen." },
              { title: "Kontrol et", text: "Okuduğunu iki cümleyle özetle. Anlamasız hız, okuma hızı değildir." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Bir yetişkin dakikada kaç kelime okumalı?", a: "“Okumalı” yanlış kelime: yetişkin normları bir zorunluluğu değil, bir ortalamayı tarif eder. 18–35 yaş yetişkinler Türkçe metinleri sesli olarak ortalama dakikada 166 kelimeyle okur, sessiz daha hızlı. İyi bir hız, okuduğunu anladığın ve hatırladığın hızdır." },
      { q: "Okuma hızı kaç olmalı?", a: "Tek bir doğru sayı yok. Rahatça okuyup metni anladığın hız senin için doğru hızdır; sesli Türkçe için yetişkin ortalaması dakikada 166 kelime." },
      { q: "Saatte kaç sayfa okunur?", a: "Ortalama bir hızda sıradan bir kitaptan yaklaşık 40–50 sayfa; sayfanın yoğunluğuna ve metnin zorluğuna bağlı. Yani 100 sayfa iki saatten biraz fazla sürer." },
      { q: "Peki çocuklar için sınıflara göre normlar?", a: "Okullarda sınıflara göre kullanılan okuma hızı ölçme metinleri ve normları çocuklar, sesli okuma ve sınıf içi değerlendirme içindir. Sınıf sınıf yükselirler ve yetişkin normlarıyla ilgisi yoktur." },
      { q: "Okuma hızını artırabilir miyim?", a: "Daha çok okumak, zengin bir kelime dağarcığı ve tanıdık konularda okumak okumayı hızlandırır ve kolaylaştırır. Üç kat hız vaat eden teknikler okumayı genellikle göz gezdirmeye çevirir." },
    ],
    sources: [IREST_2012, BRYSBAERT_2019, RAYNER_2016, DELGADO_2018],
    related: [
      { href: "/beyin-testleri/okuma-hizi-testi", title: "Okuma hızı testi", body: "Dakikada kaç kelime okuduğun, anlama kontrolüyle." },
      { href: "/makaleler/hizli-okuma", title: "Hızlı okuma", body: "Göz hareketleri hızlı okuma hakkında ne söylüyor." },
      { href: "/zeka-oyunlari/ayna-yazisi", title: "Ayna yazısı", body: "Aynalanmış bir metni oku ve bir soruyu cevapla." },
    ],
    published: "2026-12-02",
  },
];
