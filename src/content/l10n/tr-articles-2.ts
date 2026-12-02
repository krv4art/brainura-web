// Türkçe makaleler, ikinci kısım (02.12.2026): çalışma belleği, Dunning-Kruger etkisi, pomodoro tekniği.
// Çekirdekler — docs/growth/seo/pages/learn/<key>.tr.md. Olgular ve kaynaklar EN ile aynı.

import type { Article } from "../articles";

const BADDELEY_HITCH_1974 = {
  text: "Baddeley, A. D., & Hitch, G. (1974). Working memory. In G. H. Bower (Ed.), Psychology of Learning and Motivation (Vol. 8, pp. 47–89). Academic Press.",
  url: "https://doi.org/10.1016/s0079-7421(08)60452-1",
};
const BADDELEY_2000 = {
  text: "Baddeley, A. (2000). The episodic buffer: a new component of working memory? Trends in Cognitive Sciences, 4(11), 417–423.",
  url: "https://doi.org/10.1016/s1364-6613(00)01538-2",
};
const MILLER_1956 = {
  text: "Miller, G. A. (1956). The magical number seven, plus or minus two: Some limits on our capacity for processing information. Psychological Review, 63(2), 81–97.",
  url: "https://doi.org/10.1037/h0043158",
};
const COWAN_2001 = {
  text: "Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. Behavioral and Brain Sciences, 24(1), 87–114.",
  url: "https://doi.org/10.1017/s0140525x01003922",
};
const MELBY_2013 = {
  text: "Melby-Lervåg, M., & Hulme, C. (2013). Is working memory training effective? A meta-analytic review. Developmental Psychology, 49(2), 270–291.",
  url: "https://doi.org/10.1037/a0028228",
};
const MELBY_2016 = {
  text: "Melby-Lervåg, M., Redick, T. S., & Hulme, C. (2016). Working memory training does not improve performance on measures of intelligence or other measures of “far transfer”: Evidence from a meta-analytic review. Perspectives on Psychological Science, 11(4), 512–534.",
  url: "https://doi.org/10.1177/1745691616635612",
};

const KRUGER_DUNNING_1999 = {
  text: "Kruger, J., & Dunning, D. (1999). Unskilled and unaware of it: How difficulties in recognizing one’s own incompetence lead to inflated self-assessments. Journal of Personality and Social Psychology, 77(6), 1121–1134.",
  url: "https://doi.org/10.1037/0022-3514.77.6.1121",
};
const NUHFER_2016 = {
  text: "Nuhfer, E., Cogan, C., Fleisher, S., Gaze, E., & Wirth, K. (2016). Random number simulations reveal how random noise affects the measurements and graphical portrayals of self-assessed competency. Numeracy, 9(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.9.1.4",
};
const NUHFER_2017 = {
  text: "Nuhfer, E., Fleisher, S., Cogan, C., Wirth, K., & Gaze, E. (2017). How random noise and a graphical convention subverted behavioral scientists’ explanations of self-assessment data: Numeracy underlies better alternatives. Numeracy, 10(1), Article 4.",
  url: "https://doi.org/10.5038/1936-4660.10.1.4",
};
const GIGNAC_2020 = {
  text: "Gignac, G. E., & Zajenkowski, M. (2020). The Dunning-Kruger effect is (mostly) a statistical artefact: Valid approaches to testing the hypothesis with individual differences data. Intelligence, 80, 101449.",
  url: "https://doi.org/10.1016/j.intell.2020.101449",
};
const JANSEN_2021 = {
  text: "Jansen, R. A., Rafferty, A. N., & Griffiths, T. L. (2021). A rational model of the Dunning–Kruger effect supports insensitivity to evidence in low performers. Nature Human Behaviour, 5, 756–763.",
  url: "https://doi.org/10.1038/s41562-021-01057-0",
};

const CIRILLO = {
  text: "Cirillo, F. (2018). The Pomodoro Technique: The Acclaimed Time-Management System That Has Transformed How We Work. Currency.",
};
const ARIGA_2011 = {
  text: "Ariga, A., & Lleras, A. (2011). Brief and rare mental “breaks” keep you focused: Deactivation and reactivation of task goals preempt vigilance decrements. Cognition, 118(3), 439–443.",
  url: "https://doi.org/10.1016/j.cognition.2010.12.007",
};
const BIWER_2023 = {
  text: "Biwer, F., Wiradhany, W., oude Egbrink, M. G. A., & de Bruin, A. B. H. (2023). Understanding effort regulation: Comparing ‘Pomodoro’ breaks and self-regulated breaks. British Journal of Educational Psychology.",
  url: "https://doi.org/10.1111/bjep.12593",
};


export const TR_ARTICLES_2: Article[] = [
  // ───────────────────────── Çalışma belleği ─────────────────────────
  {
    key: "working-memory",
    slug: "calisma-bellegi",
    name: "Çalışma belleği",
    blurb: "Çalışma belleği nedir, Baddeley modeli onu nasıl açıklar ve içine ne kadar sığar.",
    title: "Çalışma belleği nedir, nasıl çalışır, geliştirilebilir mi?",
    description:
      "Çalışma belleği (işleyen bellek) düşüncenin karalama defteridir: birkaç şeyi birkaç saniye tutarken onlarla çalışırsın. Baddeley modeli ve kapasite.",
    h1: "Çalışma belleği nedir ve nasıl çalışır?",
    cluster: "çalışma belleği nedir · işleyen bellek · kısa süreli bellek · çalışma belleği nasıl geliştirilir",
    lead:
      "Çalışma belleği, işleyen bellek adıyla da bilinir: kafandaki küçük bir masa. Bilgiyi onunla bir şey yaparken birkaç saniye üzerinde tutarsın: zihinden hesap yapmak, navigasyonun talimatlarını izlemek, bir sohbetin ipini kaçırmamak. Üstüne az şey sığar, ama düşündüğün neredeyse her şey oradan geçer.",
    takeaways: [
      "**Bu bellek** az miktarda bilgiyi birkaç saniye tutar ve onunla çalışmanı sağlar. Kısa süreli bellek yalnızca saklar; bu ise saklar ve işler.",
      "En bilinen açıklama **Baddeley ve Hitch modelidir**: bir “merkezî yönetici” dikkati yönetir, ayrı depolar sesleri ve kelimeleri, görüntüleri ve yerleri tutar, epizodik tampon da hepsini birleştirir.",
      "Kapasite küçüktür: klasik sayı **7 ± 2** öğedir, daha yeni araştırmalar **yaklaşık 4** anlamlı birim buluyor.",
      "Bu tür görevlerle çalışmak tam o görevlerde geliştirir. Zekayı ya da okul başarısını artırdığına dair kanıt neredeyse yok.",
      "Kendininkini denemek ister misin? [Hafıza testindeki](/beyin-testleri/hafiza-testi) “tersten rakamlar” modu bunun için klasik görevdir.",
    ],
    sections: [
      {
        id: "nedir",
        h2: "Çalışma belleği nedir? Basitçe",
        blocks: [
          {
            t: "p",
            text: "Belleğinin düşünmek için kullandığın kısmıdır. Bu cümleyi sonuna kadar okuyup nasıl başladığını hâlâ biliyorsan, bu çalışan bir çalışma belleğidir. Bir telefon numarasını duyup tuşlayana kadar aklında tutman da öyle.",
          },
          {
            t: "p",
            text: "Kavramı bugünkü anlamıyla İngiliz psikologlar **Alan Baddeley ve Graham Hitch** 1974'te ortaya koydu. Fikirleri şuydu: beyin yalnızca kısa süre hatırlamaz, akıl yürütmek, anlamak ve öğrenmek için bilgiyi “açık” tutar. Bu yüzden sık sık bir **karalama defterine** ya da **çalışma masasına** benzetilir.",
          },
          { t: "h3", text: "Gündelik hayattan örnekler" },
          {
            t: "ul",
            items: [
              "**Zihinden işlem:** 17'yi 4 ile çarpmak için 40'ı aklında tutarken 28 eklersin.",
              "**Tarif:** elin doluyken “iki yumurta, çırp, sonra un” cümlesini hatırlamak.",
              "**Yol tarifi:** “ikinci soldan, eczanede sağa” ve eczaneye varana kadar unutmamak.",
              "**Sohbet:** karşındaki cümlesini bitirene kadar sorusunu aklında tutmak.",
              "**Okuma:** yan cümlelerle dolu uzun bir cümleyi izleyip sonunu başına bağlamak.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Bütün örneklerin ortak noktası var: bilgiye **saniyeler ya da dakikalar** boyunca ihtiyacın olur, sonra gidebilir. Bir hafta sonra lazım olacak bilgi uzun süreli belleğe geçmelidir.",
          },
        ],
      },
      {
        id: "baddeley-modeli",
        h2: "Nasıl kurulu: Baddeley ve Hitch modeli",
        blocks: [
          {
            t: "p",
            text: "1974 modeli sistemi yöneten bir parçaya ve iki depoya ayırır. Baddeley 2000'de dördüncü bir bileşen, epizodik tamponu ekledi. Psikoloji kitaplarında hâlâ en bilinen model budur ve kapasitenin neden bu kadar sınırlı olduğuna dair yaygın açıklama da buradan gelir.",
          },
          {
            t: "table",
            caption: "Baddeley modelinin dört bileşeni",
            head: ["Bileşen", "Ne yapar", "Örnek"],
            rows: [
              ["Merkezî yönetici", "Dikkati yönetir, görevler arasında geçiş yapar, depoya neyin gireceğine karar verir. Kendisi neredeyse hiçbir şey saklamaz.", "Para üstünü sayarken radyoyu dinlememeye karar vermek"],
              ["Fonolojik döngü", "Sesleri ve kelimeleri birkaç saniye tutar ve onları içinden tekrarlayarak tazeler (iç ses).", "Bir telefon numarasını kendi kendine fısıldamak"],
              ["Görsel-uzamsal karalama tahtası", "Görüntüleri, şekilleri ve yerleri tutar: görsel ve uzamsal bellek.", "Arabanı nereye park ettiğini gözünün önüne getirmek ya da bir şekli kafanda döndürmek"],
              ["Epizodik tampon (2000'den beri)", "Sesi, görüntüyü ve anlamı bir olay hâlinde birleştirir ve uzun süreli belleğe köprü kurar.", "Kısa bir sahneyi hatırlamak: kim, nerede, ne dedi"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Baddeley modelinin şeması: yukarıda merkezî yönetici, altında fonolojik döngü, epizodik tampon ve görsel-uzamsal karalama tahtası, en altta uzun süreli bellek",
            caption: "Baddeley'in çok bileşenli modeli (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с турецкими подписями: «Merkezî yönetici» сверху; «Fonolojik döngü», «Epizodik tampon», «Görsel-uzamsal karalama tahtası» в ряд; полоса «Uzun süreli bellek» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Neden bu bölümleme? Çünkü parçalar birbirini farklı biçimlerde bozar. Tek bir kelimeyi sesli tekrarlayan biri bir kelime listesini çok daha kötü hatırlar, ama bir deseni neredeyse aynı iyilikte. Hareket eden bir noktayı gözle izlemek ise uzamsal belleği sözel olandan daha çok bozar. Buradan **sözel** ve **görsel-uzamsal** malzemenin her birinin kendi deposu olduğu, üstlerinde de ortak bir yönetici bulunduğu sonucu çıkar.",
          },
        ],
      },
      {
        id: "kisa-sureli-bellek",
        h2: "Kısa süreli bellekten farkı ne?",
        blocks: [
          {
            t: "p",
            text: "Bu bellek türleri sık sık karıştırılır. Örtüşürler ama aynı değildirler. Kısa süreli bellek **tutmak**, çalışma belleği **tutmak ve işlemek**, uzun süreli bellek **saklamak** içindir.",
          },
          {
            t: "table",
            head: ["", "Kısa süreli bellek", "Çalışma belleği", "Uzun süreli bellek"],
            rows: [
              ["Ne yapar", "Kısa süre tutar", "Tutar ve işler", "Sonrası için saklar"],
              ["Ne kadar", "Saniyeler", "Saniyeler, bilgiyi tuttuğun sürece", "Dakikalardan bir ömre"],
              ["Ne kadar sığar", "Az öğe", "Az öğe (yaklaşık 4 birim)", "Pratik bir sınır bulunamadı"],
              ["Tipik görev", "7 rakamı duyduğun gibi tekrarlamak", "7 rakamı tersten tekrarlamak", "Dün kahvaltıda ne yediğini hatırlamak"],
            ],
            note: "Birçok araştırmacı kısa süreli belleği ayrı bir sistem değil, çalışma belleğinin “depo kısmı” olarak görür.",
          },
          {
            t: "cta",
            href: "/beyin-testleri/hafiza-testi",
            title: "Düz ya da tersten: iki modu da dene",
            text: "Hafıza testinde rakamlar, tersten rakamlar (tam o “karalama defteri”) ve bir tablo (uzamsal) var. İki dakika, kayıt yok.",
            button: "Hafıza testine git",
          },
        ],
      },
      {
        id: "kapasite",
        h2: "Kapasite: masaya ne kadar sığar?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "öğe, George Miller'ın klasik tahmini (1956)" },
              { value: "≈ 4", label: "birim, Nelson Cowan'ın tahmini (2001)" },
            ],
          },
          {
            t: "p",
            text: "1956'da George Miller, insanların rakam, harf ya da kelime gibi yaklaşık **yedi** öğeyi, artı eksi iki, tuttuğunu fark etti. “Sihirli yedi sayısı” psikolojinin en çok alıntılanan fikirlerinden biri oldu.",
          },
          {
            t: "p",
            text: "Sonradan yedinin cömert olduğu anlaşıldı. Öğeleri içinden tekrarlamak ya da daha büyük parçalar hâlinde gruplamak yasaklanırsa sınır **üç ila beş birime** yaklaşır; Nelson Cowan'ın özeti: yaklaşık dört. Birim tanıdık olan her şeydir: T-H-Y-P-T-T beş değil altı harftir, ama THY ve PTT diye okursan yalnızca iki birimdir.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Gruplamak neden işe yarar?",
            text: "Telefon ve kart numaralarının gruplar hâlinde basılması boşuna değil. Uzun bir diziyi tanıdık parçalara bölmek, aynı küçük masaya daha çok şey sığdırmanın en basit yoludur.",
          },
          {
            t: "p",
            text: "Bilgi ne kadar kalır? Tekrar etmezsen **birkaç saniye**: dikkatin kaydığı anda içerik solar ya da yenisi tarafından itilir. Tekrar ettiğin sürece kalır.",
          },
        ],
      },
      {
        id: "gelistirmek",
        h2: "Çalışma belleği nasıl geliştirilir, geliştirilebilir mi?",
        blocks: [
          {
            t: "p",
            text: "Popüler makalelerle araştırmalar burada ayrılır. Bu tür görevleri çalışan biri **tam o görevlerde** güvenilir biçimde gelişir. Faydanın başka bir şeye aktarılıp aktarılmadığı ise açık bir soru.",
          },
          {
            t: "compare",
            good: {
              title: "Verilerin doğruladıkları",
              items: [
                "Antrenman, çalışılan görevde ve çok benzer görevlerde puanı artırır (yakın aktarım).",
                "Teknikler hemen işe yarar: gruplamak, içinden tekrarlamak, not almak.",
                "Yükü azaltmak yardım eder: dikkat için yarışan görev ne kadar azsa önemli olana o kadar yer kalır.",
              ],
            },
            bad: {
              title: "Doğrulamadıkları",
              items: [
                "Böyle bir antrenmanın zekayı artırdığı.",
                "Okumayı, matematiği ya da notları güvenilir biçimde iyileştirdiği (uzak aktarım).",
                "Çalışmayı bırakınca etkinin uzun süre kaldığı.",
              ],
            },
          },
          {
            t: "p",
            text: "Monica Melby-Lervåg ve arkadaşlarının iki meta-analizi, antrenman üzerine onlarca çalışmayı bir araya getirdi. Benzer görevlerde kısa süreli ilerleme buldular, ama zeka ve diğer “uzak aktarım” becerileri için ikna edici bir fayda bulamadılar. Bu, [hafıza güçlendirme ve zeka oyunlarının faydası](/makaleler/hafiza-guclendirme) üzerine daha geniş tartışmayla örtüşüyor.",
          },
          { t: "h3", text: "Küçük bir “masa”yla yaşamak" },
          {
            t: "steps",
            items: [
              { title: "Yaz", text: "Listeler, notlar ve çizimler bilgiyi kafandan çıkarır ve düşünmeye yer açar." },
              { title: "Grupla", text: "Sayıları, adımları ve fikirleri çok sayıda küçük parça yerine birkaç anlamlı birimde birleştir." },
              { title: "Bir seferde bir iş", text: "Her geçişte merkezî yönetici görevi “yeniden yüklemek” zorunda kalır. [Pomodoro tekniği](/makaleler/pomodoro-teknigi) gibi odaklı çalışma blokları yardım eder." },
              { title: "İçinden tekrarla", text: "Kafanda tekrar etmek, fonolojik döngüyü gereken saniyeler boyunca “taze” tutar." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Yaşla birlikte yavaş yavaş değişir; yorgunluk ve stres onu geçici olarak küçültür. Hafıza sorunları gündelik hayatını zorlaştırıyorsa bir doktora ya da uzmana danış: oyunlar ve testler bunun yerini tutmaz.",
          },
        ],
      },
      {
        id: "alistirmalar",
        h2: "Etkinlikler: “masanın” sınırlarını hisset",
        blocks: [
          {
            t: "p",
            text: "Alıştırmalar beynini yeniden inşa etmez, ama o masanın ne kadar küçük olduğunu hissettirir ve odaklanmanı çalıştırır. Her biri birkaç dakika sürer.",
          },
          {
            t: "ul",
            items: [
              "**Tersten rakamlar:** bir rakam dizisine bak ve tersten yaz. [Hafıza testinde](/beyin-testleri/hafiza-testi) “tersten” modunu seç.",
              "**Tablodaki yerler:** hangi karelerin hangi sırayla yandığını hatırla. Aynı testin tablo modu bunu yapar; Brainura uygulamasındaki “Zihin Matrisi” oyunu da aynı fikre dayanır.",
              "**Görünmez nesne:** “Sinek” oyununda hareketleri görmeden, hayalinde izlersin.",
              "**Girişime karşı bir kuralı tutmak:** [Stroop testinde](/beyin-testleri/stroop-testi) kelime okunmak için araya girerken rengi söylemen gerekir.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Çalışma belleği nedir, basitçe?",
        a: "Kafandaki bir karalama defteri: şu an kullanmak için tuttuğun birkaç şey, topladığın bir sayı ya da izlediğin bir yol gibi.",
      },
      {
        q: "İşleyen bellek ile çalışma belleği aynı şey mi?",
        a: "Evet, İngilizce “working memory” kavramının iki Türkçe karşılığı. Bazı kaynaklar “çalışan bellek” de der.",
      },
      {
        q: "Çalışma belleği ile kısa süreli bellek aynı mı?",
        a: "Tam olarak değil. Kısa süreli bellek bilgiyi kısa süre tutar, çalışma belleği onu tutar ve onunla çalışmanı sağlar. Birçok araştırmacı ilkini ikincisinin bir parçası olarak görür.",
      },
      {
        q: "Normal bir çalışma belleği ne kadardır?",
        a: "İçinden tekrarlamak ya da gruplamak yasakken çoğu yetişkinde yaklaşık dört anlamlı birim sığar. Eski “yedi artı eksi iki” fazla yüksek. Tersten rakamlarda yetişkinlerin çoğu 4–6'ya ulaşır.",
      },
      {
        q: "Çalışma belleği geliştirilebilir mi?",
        a: "Belirli görevlerde evet: pratikle puan yükselir. Zekayı ya da okul başarısını artırdığını meta-analizler neredeyse hiç bulmuyor. Gündelik hayatta not almak, gruplamak ve bir seferde bir iş yapmak daha çok yardım eder.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/beyin-testleri/hafiza-testi", title: "Hafıza testi", body: "Rakamlar, tersten rakamlar ve tablo: hafıza uzamını öğren." },
      { href: "/makaleler/hafiza-guclendirme", title: "Hafıza güçlendirme", body: "Zihin antrenmanı araştırmalarının gerçekte gösterdiği." },
      { href: "/makaleler/pomodoro-teknigi", title: "Pomodoro tekniği", body: "Zamanlayıcı ve odaklı çalışma blokları: daha az görev geçişi." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────── Dunning-Kruger etkisi ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "dunning-kruger-etkisi",
    name: "Dunning-Kruger etkisi",
    blurb: "Yeni başlayanlar neden çoğu zaman fazla özgüvenlidir ve bazı araştırmacılar etkiyi neden istatistiksel bir yanılsama sayar.",
    title: "Dunning-Kruger etkisi: açıklama, grafik ve eleştiri",
    description:
      "Dunning-Kruger etkisi (cahil cesareti) basitçe: 1999 araştırması, gerçek grafik ve “aptallık zirvesi”, eleştiriler ve kendin deneyebileceğin bir mini test.",
    h1: "Dunning-Kruger etkisi: nedir ve gerçekten var mı?",
    cluster: "Dunning-Kruger etkisi · Dunning-Kruger sendromu · cahil cesareti · örnekler",
    lead:
      "Dunning-Kruger etkisi, bir görevde en zayıf sonuçları alan insanların sonuçlarını çoğu zaman olduğundan yüksek, en iyilerin ise biraz düşük tahmin ettiği gözlemidir. David Dunning ve Justin Kruger bunu 1999'daki bir çalışmada tarif etti; etki hem çok ünlü hem de çok tartışmalı.",
    takeaways: [
      "Basitçe: **bir konuda ne kadar az bilirsen ne kadar az bildiğini görmek o kadar zorlaşır**, çünkü bir performansı, onu ortaya koyduğun becerinin aynısıyla değerlendirirsin.",
      "1999 çalışmasında en zayıf çeyrek ortalamada **12. yüzdelik dilim** civarındaydı, ama kendini **62.** civarında tahmin etti.",
      "“**Aptallık zirvesi**” ve “umutsuzluk vadisi” olan ünlü eğri **araştırmadan gelmiyor**. Gerçek grafik daha basit.",
      "Bazı araştırmacılar etkiyi **büyük ölçüde istatistiksel bir yapay ürün** sayıyor, bazıları gerçek ama daha küçük bir etki buluyor. Bir konuda hemfikirler: genellikle abartılıyor.",
      "[Aşağıdaki mini testi](#autotest) dene: önce puanını tahmin et, sonra karşılaştır.",
    ],
    sections: [
      {
        id: "nedir",
        h2: "Dunning-Kruger etkisi nedir? Basitçe",
        blocks: [
          {
            t: "p",
            text: "Basitçe söylemek gerekirse bu bir **öz değerlendirme yanlılığıdır**; popüler adıyla “Dunning-Kruger sendromu” da denir, ama bir hastalık değildir; Türkçede halk arasındaki adıyla “cahil cesareti”ne yakın bir durum. Bir beceriden yoksun olan kişi kendi sonucunu çoğu zaman ortalamanın üstünde tahmin eder. Yazarlar bunu “çifte yük” ile açıkladı: bir görevi iyi yapmak için gereken bilgi, onu kötü yaptığını fark etmek için gereken bilginin ta kendisidir.",
          },
          {
            t: "p",
            text: "Genel olarak zekayla ya da “kendini akıllı sanan aptallarla” ilgili değil. Her birimiz çoğu şeyde acemiyiz. Etki, herkesin az deneyimi olduğu yerde kendisi hakkında nasıl yanılabileceğini tarif eder. Aşağıda buna karşı ne yapabileceğini de okuyacaksın.",
          },
          {
            t: "quote",
            text: "Cehalet, bilgiden çok daha sık özgüven doğurur.",
            cite: "Charles Darwin, “İnsanın Türeyişi” (1871): Kruger ve Dunning'in makalesi bu cümleyle açılır",
          },
          { t: "h3", text: "Dunning-Kruger etkisi örnekleri" },
          {
            t: "ul",
            items: [
              "**Ehliyeti yeni alan sürücüler** birkaç hafta sonra kendilerini epey emin hisseder: aksini gösterecek durumlarla henüz karşılaşmamışlardır.",
              "**Satrancı yeni öğrenen biri** arkadaşlarını yener ve kulüpte de kazanmayı bekler; orada neleri görmediği ortaya çıkar.",
              "**Yeni bir işin ilk ayında** kendi raporun mükemmel görünür; deneyimli iş arkadaşı, yeni gelenin henüz göremediği boşlukları görür.",
              "**Öbür taraf:** bir uzmana görev herkes için kolay görünür, bu yüzden kendini ortalamanın ancak biraz üstüne koyar.",
            ],
          },
        ],
      },
      {
        id: "arastirma",
        h2: "Nereden çıktı: 1999 araştırması",
        blocks: [
          {
            t: "p",
            text: "1999'da Cornell Üniversitesi'nden Justin Kruger ve David Dunning “Unskilled and Unaware of It” (“Beceriksiz ve bunun farkında değil”) makalesini yayımladı. Dört çalışmada öğrenciler **mizah, mantık ve İngilizce dilbilgisi** testlerini çözdü, ardından başkalarına göre ne kadar iyi yaptıklarını tahmin etti.",
          },
          {
            t: "p",
            text: "Dunning'e göre fikir 1995'teki bir haberden çıktı: bir banka soyguncusu, yüzüne limon suyu sürerse kameralara görünmeyeceğine inanmıştı. Hikâye etkileyici, ama araştırma sıradan öğrencilerle ve sıradan testlerle ilgili.",
          },
          {
            t: "bars",
            title: "Kruger ve Dunning'de (1999) en zayıf çeyrek",
            unit: "yüzdelik dilim",
            items: [
              { label: "Gerçek sonuçları", value: 12 },
              { label: "Kendilerini koydukları yer", value: 62, highlight: true },
            ],
            note: "Makalenin özetindeki gibi çalışmaların ortalaması. En iyiler ise konumlarını biraz düşük tahmin etti.",
          },
          {
            t: "p",
            text: "Deneylerden birinde kısa bir mantık eğitimi, en zayıf katılımcılarda hem sonucu hem de öz değerlendirmenin isabetini iyileştirdi. Yazarların, aşırı tahminin iyi görünme isteğinden değil beceri eksikliğinden geldiğine dair ana argümanı budur.",
          },
        ],
      },
      {
        id: "grafik",
        h2: "Dunning-Kruger grafiği: gerçeği ve “aptallık zirvesi”",
        blocks: [
          {
            t: "p",
            text: "Dunning-Kruger etkisinin grafiğini ararsan çarpıcı bir eğri bulursun: özgüven “aptallık zirvesine” fırlar, “umutsuzluk vadisine” çöker ve yavaşça uzmanlığa tırmanır. Öğrenmenin güzel bir resmi, ama **araştırma başka bir şey buldu**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Araştırma, özgüvenin önce dik yükselip sonra çöktüğünü gösterdi.",
                fact: "Herkes bir kez ölçüldü. Grafik dört beceri grubu üzerinde iki çizgi gösterir: gerçek sonuç dik, öz değerlendirme düz yükselir. Çizgiler kesişir; dağ da vadi de yok.",
              },
              {
                myth: "Yeni başlayanlar uzmanlardan daha iyi olduklarını düşünür.",
                fact: "En zayıflar kendilerini ortalamanın üstüne koydu, ama yine de en güçlülerin kendilerini koyduğu yerin altına.",
              },
              {
                myth: "Etki, özgüvenli insanların beceriksiz olduğunu kanıtlar.",
                fact: "Gruplardaki bir eğilimi tarif eder, bireyler için bir kural değil. Özgüvenli insanların çoğu yetkin, acemilerin çoğu alçakgönüllüdür.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dört çeyrek üzerinde iki çizgi: gerçek yüzdelik yaklaşık 12'den 86'ya dik yükseliyor, öz değerlendirme yaklaşık 60'tan 75'e düz yükseliyor",
            caption: "Orijinal grafiğin biçimi: beceri çeyreklerine göre gerçek sonuç ve öz değerlendirme.",
            brief: "Тот же график, что в EN, с турецкими подписями: ось X — «En zayıf çeyrek», «2.», «3.», «En güçlü çeyrek»; линии «Gerçek sonuç» и «Öz değerlendirme». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "gercek-mi",
        h2: "Bu etki gerçekten var mı?",
        blocks: [
          {
            t: "p",
            text: "En önemli soru bu ve dürüst cevap şu: **kısmen, ve genellikle anlatıldığından küçük**.",
          },
          { t: "h3", text: "“Çoğunlukla istatistik” argümanı" },
          {
            t: "p",
            text: "2016 ve 2017'de Edward Nuhfer ve arkadaşları gerçek öz değerlendirmeler yerine **rastgele sayılar** kullandı. 1999'daki gibi çizildiğinde saf gürültü çok benzer bir resim verdi: zayıf grup “fazla”, güçlü grup “az” tahmin ediyor. İki sıradan olgu yeterli: ortalamaya gerileme (uç sonuçların bir kısmı tesadüftür) ve neredeyse herkesin kendini ortalamanın biraz üstüne koyma alışkanlığı.",
          },
          {
            t: "p",
            text: "2020'de Gilles Gignac ve Marcin Zajenkowski hipotezi bu tuzaktan kaçınan yöntemlerle, zeka testi verileri üzerinde sınadı. Vardıkları sonuç: etki **büyük ölçüde** bir yapay üründür, gerçek kısmı olsa olsa küçüktür.",
          },
          { t: "h3", text: "“Gerçek bir şey kalıyor” argümanı" },
          {
            t: "p",
            text: "2021'de Rachel Jansen, Anna Rafferty ve Tom Griffiths dilbilgisi ve mantık testlerinden yeni veriler topladı ve gürültüyü ve “ben ortalamanın üstündeyim” alışkanlığını hesaba katan bir model kurdu. Bu iki neden yetmedi: en zayıflar **bunun yanında, nasıl yaptıklarına dair ipuçlarından daha az etkilendi**.",
          },
          {
            t: "compare",
            good: {
              title: "Doğrulanan",
              items: [
                "İnsanlar genel olarak kendi sonuçlarını isabetsiz tahmin eder.",
                "En zayıflarda öz değerlendirme ortalamada fazla yüksektir.",
                "Geri bildirim ve öğrenme öz değerlendirmeyi isabetli kılar.",
              ],
            },
            bad: {
              title: "Doğrulanmayan",
              items: [
                "“Aptallık zirvesi” olan çarpıcı eğri.",
                "En az yetkinlerin en özgüvenli olduğu.",
                "Tek tek insanlara etiket yapıştırmak.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Kendi becerini tahmin et: bir mini test",
        blocks: [
          {
            t: "p",
            text: "Bir grup etkisi tek bir kişide taklit edilemez, ama fikri hissedebilirsin: “iyi geçti” izlenimi sonuçla örtüşmeyebilir. İlk soruyu görmeden tahminini yap.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "is-hayati",
        h2: "İş hayatında öz değerlendirme: tuzağa düşmemek için",
        blocks: [
          {
            t: "p",
            text: "Özgüveni yetkinlik sanmaktan nasıl kaçınırsın? İş görüşmelerinde ve iş yerinde bu etkiyi başkalarında aramayı severiz, ama onu kendinde aramak daha faydalıdır. Adayların ya da iş arkadaşlarının öz değerlendirmesini yaydıkları güvenle değil, pratik bir görevle karşılaştırmak daha iyidir: güven ile yetkinlik düşündüğünden daha zayıf ilişkilidir.",
          },
          {
            t: "steps",
            items: [
              { title: "Dışarıdan bir şeyle karşılaştır", text: "Sayılar, teslim tarihleri, ikinci bir görüş. Emin olma hissi bilgidir, kanıt değil." },
              { title: "Somut geri bildirim iste", text: "“Sen neyi değiştirirdin?” sorusu “Nasıldı, iyi miydi?” sorusundan daha çok şey kazandırır." },
              { title: "Önce temel, sonra yargı", text: "1999'da kısa bir mantık eğitimi bile katılımcıların öz değerlendirmesini daha isabetli yaptı." },
              { title: "Ters tuzağı da düşün", text: "Yetkin insanlar çoğu zaman kendilerini küçümser. İyi sonuçlara rağmen kendini sahtekâr hissetmek imposter sendromudur: başka bir olgu." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Bu, düşüncenin kör noktalarından yalnızca biri. Bir başkasını [Stroop testinde](/beyin-testleri/stroop-testi) hissedersin: hileyi bilmek, kelimenin seni yavaşlatmasını engellemez.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Dunning-Kruger etkisi basitçe ne demek?",
        a: "Bir konuda henüz az şey bilen kişi çoğu zaman kendini fazla yüksek tahmin eder; kısmen de hataları ancak onlardan kaçınmayı sağlayan becerinin aynısıyla fark edebildiğin için.",
      },
      {
        q: "Dunning-Kruger sendromu bir hastalık mı?",
        a: "Hayır. “Sendrom” kelimesi popüler kullanımda yaygın, ama bu bir tanı ya da rahatsızlık değil; gruplarda gözlenen bir öz değerlendirme eğilimi.",
      },
      {
        q: "Cahil cesareti ne demek, Dunning-Kruger etkisiyle aynı mı?",
        a: "“Cahil cesareti”, bir konuyu bilmeyenin gösterdiği yersiz özgüven için kullanılan halk deyimi. Dunning-Kruger etkisine yakın, ama etki bir hakaret değil, herkeste görülebilen ölçülebilir bir eğilim; üstelik ne kadar büyük olduğu tartışmalı.",
      },
      {
        q: "Dunning-Kruger etkisine bir örnek nedir?",
        a: "Birkaç hafta sonra direksiyon başında kendini usta hisseden yeni bir sürücü; kulüpte kazanacağından emin acemi bir satranççı; henüz göremediği boşluklarla dolu raporuyla gurur duyan yeni bir çalışan. Bu bir grup eğilimi, tanı değil ve etiket gerekçesi de değil.",
      },
      {
        q: "“Aptallık zirvesi” var mı?",
        a: "Hayır. Popüler bir illüstrasyon, 1999 araştırmasının sonucu değil: herkes bir kez ölçüldü ve grafikte ne dağ ne vadi var.",
      },
      {
        q: "Etkiye karşı ne yapılabilir?",
        a: "“İyi geçti” hissini nesnel bir sonuçla karşılaştırmak, somut geri bildirim istemek ve kendi işini değerlendirmeden önce temeli öğrenmek.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/beyin-testleri/stroop-testi", title: "Stroop testi", body: "Otomatik okuma niyetini nasıl yener." },
      { href: "/makaleler/hafiza-guclendirme", title: "Hafıza güçlendirme", body: "Popüler bir iddia daha verilerle karşılaştırılıyor." },
      { href: "/makaleler/calisma-bellegi", title: "Çalışma belleği", body: "Her düşüncenin geçtiği küçük karalama defteri." },
    ],
    published: "2026-12-02",
  },

  // ───────────────────────── Pomodoro tekniği ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-teknigi",
    name: "Pomodoro tekniği",
    blurb: "Ücretsiz online pomodoro sayacı ve tekniğin nasıl işlediği: adımlar, ders çalışma, molalar üzerine araştırmalar.",
    title: "Pomodoro tekniği: online pomodoro sayacı ve rehber",
    description:
      "Kayıtsız ücretsiz pomodoro sayacı: 25 dakika çalışma, 5 dakika mola, 4 turda bir uzun mola. Pomodoro tekniği nasıl uygulanır, ders çalışma ve kimlere uymaz.",
    h1: "Pomodoro tekniği ve pomodoro sayacı",
    cluster: "pomodoro tekniği · pomodoro sayacı · pomodoro ile ders çalışma · günde kaç pomodoro",
    lead:
      "“Başla”ya bas ve 25 dakika tek bir işe odaklan. Zamanlayıcı çalınca 5 dakika mola. Dört turdan sonra mola uzar. Pomodoro tekniği bundan ibaret; aşağıdaki sayaç senin yerine sayar, ücretsiz ve kayıtsız.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Pomodoro yöntemi** işi **25 dakikalık bloklara** (“pomodoro”) böler; aralarda **5 dakikalık molalar** ve her dört blokta bir **15–30 dakikalık mola** vardır.",
      "**Francesco Cirillo** onu 1980'lerin sonunda buldu: öğrenciyken derslerini domates biçiminde bir mutfak saatiyle zamanlıyordu.",
      "Esas olarak şöyle işe yarar: başlamak kolaylaşır, dikkatin dağıtıcılara karşı daha iyi korunur ve molalar tükenmeden gelir.",
      "Tekniğin kendisi üzerine doğrudan araştırma az, ama molalar üzerine araştırmalar fikri destekliyor: kısa, planlı molalar dikkati korumaya ve daha az yorulmaya yardım eder.",
      "25 dakika bir başlangıç noktası, kural değil. Süreyi sayacın ayarlarından değiştirebilirsin.",
    ],
    sections: [
      {
        id: "nedir",
        h2: "Pomodoro tekniği nedir?",
        blocks: [
          {
            t: "p",
            text: "Pomodoro, bir zamanlayıcıyla kısa odaklı çalışma bloklarına dayanan bir **zaman yönetimi yöntemidir**. “Bütün gün rapor” gibi belirsiz bir plan yerine tek bir söz verirsin: 25 dakika, yalnızca bu iş.",
          },
          {
            t: "steps",
            items: [
              { title: "Bir iş seç", text: "Bu pomodoronun ne için olduğuna karar ver. Tek bir şey, hemen başlanabilecek kadar küçük." },
              { title: "25 dakika çalış", text: "Zamanlayıcıyı başlat ve çalana kadar dikkatini dağıtma. Aklına başka bir şey gelirse not al ve işine dön." },
              { title: "5 dakika mola", text: "Kalk, gerin, pencereden bak, bir bardak su iç. Tercihen ekrandan uzakta." },
              { title: "Her dört pomodoroda bir uzun mola", text: "15–30 dakika. Sonra yeni bir tur." },
            ],
          },
          { t: "h3", text: "“Pomodoro” ne demek?" },
          {
            t: "p",
            text: "Pomodoro, İtalyancada **domates** demek. Francesco Cirillo yöntemi 1980'lerin sonunda İtalya'da öğrenciyken buldu. Kendini derse oturtmak için domates biçiminde bir mutfak saatini kurdu ve zil çalana kadar dikkatini dağıtmayacağına söz verdi. Ad hem yönteme hem de her 25 dakikalık bloğa yapıştı; bu yüzden tüm dünya İtalyanca “pomodoro” der.",
          },
        ],
      },
      {
        id: "sayac",
        h2: "Pomodoro sayacı nasıl kullanılır?",
        blocks: [
          {
            t: "ul",
            items: [
              "**Başla / Duraklat** mevcut bloğu başlatır. Süre tarayıcı sekmesinde de görünür, böylece çalışma pencerene geçebilirsin.",
              "**Atla** sonraki bloğa geçer, **Sıfırla** mevcut bloğu baştan başlatır.",
              "**Ayarlarda** çalışma, kısa ve uzun mola sürelerini ve uzun moladan önceki pomodoro sayısını değiştirirsin (örneğin 50/10).",
              "Bir bloğun sonunda sakin bir ses çalar. Saatin altındaki noktalar turun neresinde olduğunu, sayaç da bugünkü pomodoroları gösterir.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Sekme arka planda kalabilir: sayaç adım adım değil bitiş saatinden hesaplar, yani sekme gizli olsa bile geride kalmaz.",
          },
        ],
      },
      {
        id: "neden-ise-yarar",
        h2: "Pomodoro tekniği gerçekten işe yarıyor mu?",
        blocks: [
          {
            t: "p",
            text: "Tekniğin kendisi üzerine araştırma şaşırtıcı derecede az. Ama her parçası bilinen bir dikkat sorununu ele alıyor: bu yüzden sık sık ertelemeye karşı basit bir çare olarak görülüyor.",
          },
          {
            t: "table",
            head: ["Sorun", "Yöntem ne yapar"],
            rows: [
              ["Büyük bir işe başlamak zor", "25 dakika küçük, somut bir söz; başlamak “raporu bitirmek”ten kolay."],
              ["Sürekli dikkat dağınıklığı", "Dikkatini dağıtanı hemen yapmak yerine sonrası için not edersin: dikkatin tek işte kalır."],
              ["Dikkat zamanla düşer", "Molalar tükenmeden önce, plana göre gelir."],
              ["Görevler arası geçiş", "Pomodoro başına bir iş: daha az pahalı geçiş. Her geçiş [çalışma belleğini](/makaleler/calisma-bellegi) görevi yeniden yüklemeye zorlar."],
              ["Zaman fark edilmeden uçar", "Pomodoro sayısı işlerin gerçekte ne kadar sürdüğünü gösterir ve planlama kolaylaşır."],
            ],
          },
          { t: "h3", text: "Molalar üzerine araştırmalar ne diyor?" },
          {
            t: "p",
            text: "2011'deki bir çalışmada Atsunori Ariga ve Alejandro Lleras bir gruba sürekli dikkat isteyen 50 dakikalık tekdüze bir görev verdi. Genellikle böyle bir sürede performans düşer. Oturum başına iki kez kısa süreliğine başka bir göreve geçenlerde **düşmedi**. Yazarların açıklaması: kısa bir mola beynin hedefi “yeniden başlatmasını” sağlar ve dikkat aşınmaz.",
          },
          {
            t: "p",
            text: "2023'teki bir çalışmada Felicitas Biwer ve arkadaşları, pomodoro yöntemindeki gibi **sabit molaları**, öğrencilerin istedikleri zaman verdiği molalarla karşılaştırdı. Sabit molalarla öğrenciler **daha az yorgunluk, daha çok odak ve daha çok motivasyon** bildirdi ve yaklaşık aynı miktarda iş çıkardı.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Yani veriler genel fikri, kısa ve düzenli molaları destekliyor, tam sayıları değil. 25. dakikada sihirli bir şey olmuyor.",
          },
        ],
      },
      {
        id: "ders-calisma",
        h2: "Pomodoro ile ders çalışma",
        blocks: [
          {
            t: "p",
            text: "Pomodoro yöntemiyle nasıl ders çalışılır? Onu ilk deneyenler öğrencilerdi ve ders çalışmaya çok uyuyor: uzun süre oturursun, her şey dikkat dağıtır ve en zoru başlamaktır. “İki kat hızlı öğrenirsin” diye söz vermiyoruz: teknik anlamayı hızlandırmaz, ama daha sık başlamana ve daha az dalmana yardım eder.",
          },
          {
            t: "ul",
            items: [
              "**Pomodoro birimiyle planla:** “üçüncü üniteye iki pomodoro, sorulara bir pomodoro”yu sürdürmek “biyoloji tekrarı”ndan kolaydır.",
              "**En az bir pomodoroyu kendini sınamaya ayır.** Soruları ezberden cevaplamak hafızana yeniden okumaktan çok yardım eder.",
              "**Molada gerçekten dinlen.** Telefondaki akış da beyin için iştir; kısa bir yürüyüş ya da bir bardak su daha iyi “yeniden başlatır”.",
              "**Bir dersin pomodorolarını birkaç güne yay**, bir akşama sıkıştırma.",
              "**O 25 dakika için telefonun başka odada.** Dikkat dağınıklığına karşı işe yarayan en basit kural.",
            ],
          },
          {
            t: "p",
            text: "Günde kaç pomodoro? Sabit bir sayı yok: düşünce işinde birçok kişi günde 6–10 pomodoro yapıyor, ama birkaç taneyle başla ve kalite düşmeden kaç tane yapabildiğine bak.",
          },
        ],
      },
      {
        id: "is-yerinde",
        h2: "İş yerinde pomodoro tekniği",
        blocks: [
          {
            t: "p",
            text: "İş yerinde en büyük düşman bölünmedir: mesajlar, aramalar, “hızlı bir sorum var”. Süren bir pomodoro, biraz sonra cevap vermek için meşru bir nedendir.",
          },
          {
            t: "compare",
            good: {
              title: "Uygun",
              items: [
                "Metin, kod, analiz, tasarım: tek bir iş üzerinde derin çalışma.",
                "Sürekli ertelediğin şeyler.",
                "Gruplanmış küçük işler: bütün e-postalar için bir pomodoro.",
              ],
            },
            bad: {
              title: "Uygun değil",
              items: [
                "Bölünmelerden oluşan işler (müşteri hizmetleri, nöbet).",
                "Bir saat ya da daha uzun süren derin çalışma: daha uzun bir blok daha uygun olabilir.",
                "Toplantılar ve ekip çalışması.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro mu, takvimde zaman blokları mı? Biri diğerini dışlamaz. Bloklar günün hangi kısmında **ne** yapacağını, pomodorolar bir bloğun içinde **nasıl** çalışacağını belirler.",
          },
        ],
      },
      {
        id: "hatalar",
        h2: "Sık yapılan hatalar ve tekniği kendine uyarlamak",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Tam olarak 25 dakika olmalı.", fact: "25/5 Cirillo'nun standardı. Birçok kişiye 50/10 ya da 15/3 daha iyi uyar. Önemli olan sabit bir blok ve gerçek bir mola." },
              { myth: "Molayı atlamak zaman kazandırır.", fact: "Molalar yöntemin parçası. Molasız dikkat daha ikinci saatte bulanıklaşır." },
              { myth: "Bölünen bir pomodoro da sayılır.", fact: "Orijinal yöntemde bölünen pomodoro sayılmaz: baştan başlarsın. Sayaç gerçek odaklanma süreni gösterir." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Bu yaklaşımın DEHB'ye yardım edip etmediği bazen sorulur. Birçok kişi zamanlayıcılı blokları faydalı bulur, ama DEHB ile ilgili soruları bir uzmanla konuşmak en iyisi.",
          },
          {
            t: "cta",
            href: "/beyin-testleri/schulte-tablosu",
            title: "Dikkatini ısıt",
            text: "Schulte tablosuyla bir dakika, ilk pomodorodan önce çalışma moduna girmenin iyi bir yolu.",
            button: "Schulte tablosuna git",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Neden tam 25 dakika?",
        a: "Francesco Cirillo böyle belirledi: ilerlemek için yeterince uzun, başlamak kolay olacak kadar kısa. 25 dakikanın ideal olduğunu kanıtlayan bir araştırma yok: süreyi kendine göre ayarla.",
      },
      {
        q: "Günde kaç pomodoro yapılmalı?",
        a: "Sabit bir sayı yok. Düşünce işinde birçok kişi günde 6–10 pomodoroya ulaşıyor; birkaç taneyle başla ve kalite düşmeden kaç tane yapabildiğine bak.",
      },
      {
        q: "1 pomodoro kaç saat?",
        a: "Bir pomodoro 25 dakikalık çalışma artı 5 dakikalık moladır, yani yaklaşık yarım saat. Dört pomodoroluk bir tur uzun molayla birlikte yaklaşık iki saat sürer.",
      },
      {
        q: "5 dakikalık molada ne yapmalı?",
        a: "Dikkatini toparlayan şeyler: kalkmak, gerinmek, biraz yürümek, su içmek, uzağa bakmak. Yeni bir işe başlamak ya da mesajlara dalmak iyi bir fikir değil.",
      },
      {
        q: "Pomodoronun ortasında bölünürsem?",
        a: "Bekleyebiliyorsa not al ve işine dön. Bekleyemiyorsa pomodoroyu durdur, hallet ve yenisini başlat.",
      },
      {
        q: "Bu pomodoro sayacı internetsiz çalışıyor mu?",
        a: "Evet. Bir kez açıldığında sayfa tarayıcı sekmesinde, hesap olmadan çalışır. Ayarlar ve bugünkü sayaç yalnızca tarayıcında kalır.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/beyin-testleri/schulte-tablosu", title: "Schulte tablosu", body: "Bakışını merkezden ayırmadan sayıları sırayla bul." },
      { href: "/zeka-oyunlari/bourdon-testi", title: "Bourdon testi", body: "Hedef işaretleri bul ve say: sürekli dikkatin klasiği." },
      { href: "/makaleler/calisma-bellegi", title: "Çalışma belleği", body: "Görev geçişleri neden dikkatini yer." },
    ],
    published: "2026-12-02",
  },
];
