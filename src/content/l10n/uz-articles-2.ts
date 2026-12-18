// O‘zbekcha maqolalar, ikkinchi qism (18.12.2026): ishchi xotira, Danning — Kryuger effekti, pomodoro texnikasi.
// Yadro — docs/growth/seo/pages/learn/<key>.uz.md. Faktlar va manbalar EN bilan bir xil. Murojaat «siz».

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

export const UZ_ARTICLES_2: Article[] = [
  // ───────────────────────── Ishchi xotira ─────────────────────────
  {
    key: "working-memory",
    slug: "ishchi-xotira",
    name: "Ishchi xotira",
    blurb: "Ishchi xotira nima, Baddeley modeli uni qanday tushuntiradi va unga qancha ma’lumot sig‘adi.",
    title: "Ishchi xotira: nima, qanday ishlaydi, mashq qilinadimi",
    description:
      "Ishchi xotira — fikrlash daftarchasi: bir lahza ushlab turiladigan va qayta ishlanadigan bir necha narsa. Baddeley modeli, hajmi va chegaralari.",
    h1: "Ishchi xotira: nima va qanday ishlaydi",
    cluster: "ishchi xotira · qisqa muddatli xotira · Baddeley modeli",
    lead:
      "Ishchi xotira — boshdagi kichik taxtacha: unda ma’lumotni u bilan biror ish qilguningizcha bir necha soniya ushlab turasiz — ichida hisoblash, navigator ko‘rsatmalariga amal qilish, suhbat ipini yo‘qotmaslik. Joy kam, lekin fikrlaganingizning deyarli hammasi shu yerdan o‘tadi.",
    takeaways: [
      "**Bu tizim** oz ma’lumotni bir necha soniya ushlab turadi va u bilan ishlashga imkon beradi. Qisqa muddatli xotira faqat saqlaydi; ishchi xotira esa saqlaydi va qayta ishlaydi.",
      "Eng mashhur tushuntirish — **Baddeley va Xitch modeli**: «markaziy ijrochi» diqqatni boshqaradi, ikkita alohida ombor tovush va so‘zlarni hamda tasvir va joylarni saqlaydi, epizodik bufer esa hammasini bog‘laydi.",
      "Hajmi kichik: klassik raqam — **7 ± 2** element; yangiroq tadqiqotlar **taxminan 4** ta ma’noli birlik haqida gapiradi.",
      "Bunday vazifalarni mashq qilish aynan shu vazifalarni yaxshilaydi. Aql yoki o‘qishdagi natijalarni oshirishiga dalil deyarli yo‘q.",
      "Sinab ko‘rmoqchimisiz? [Xotira testi](/aqliy-testlar/xotira-testi)ning «teskari raqamlar» rejimi buning uchun klassik vazifa.",
    ],
    sections: [
      {
        id: "nima",
        h2: "Ishchi xotira nima? Oddiy tilda",
        blocks: [
          {
            t: "p",
            text: "Bu xotiraning fikrlash uchun ishlatadigan qismi. Bu jumlani oxirigacha o‘qib, uning qanday boshlanganini hali ham bilasiz: bu ishlayotgan xotira. Telefon raqamini eshitib, uni terib bo‘lguningizcha boshda ushlab turasiz: bu ham u.",
          },
          {
            t: "p",
            text: "Tushunchani bugungi ma’nosida 1974-yilda britaniyalik psixologlar **Alan Baddeley va Grem Xitch** kiritgan. Ularning g‘oyasi: miya narsalarni shunchaki vaqtincha saqlamaydi, balki fikr yuritish, tushunish va o‘rganish uchun ma’lumotni «yoniq» ushlab turadi. Shuning uchun u ko‘pincha **daftarcha** yoki **ish stoli**ga qiyoslanadi.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Bu operativ xotira (RAM) emas",
            text: "Bu atamani qidirsangiz, doim kompyuterning operativ xotirasi chiqadi. Qiyos faqat metafora sifatida yaraydi: inson xotirasi belgilangan gigabaytli joy emas va uni «ko‘proq sotib olib» bo‘lmaydi.",
          },
          { t: "h3", text: "Kundalik hayotdan misollar" },
          {
            t: "ul",
            items: [
              "**Ichida hisoblash:** 17 ni to‘rtga ko‘paytirish uchun 40 ni ushlab turib, unga 28 ni qo‘shasiz.",
              "**Retsept:** qo‘llaringiz band bo‘lganda «ikkita tuxum, ko‘pirtiring, keyin un» ni eslab turish.",
              "**Yo‘l:** «ikkinchi ko‘chadan chapga, dorixonadan o‘ngga» — va dorixonaga yetguncha unutmaslik.",
              "**Suhbat:** suhbatdoshingiz jumlasini tugatguncha uning savolini eslab turish.",
              "**O‘qish:** uzun va murakkab jumlani kuzatib, uning oxirini boshi bilan bog‘lash.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Bu misollarning umumiy jihati — ma’lumot **soniyalar yoki daqiqalar** davomida kerak, keyin uni qo‘yib yuborish mumkin. Bir haftadan keyin kerak bo‘ladigan narsa uzoq muddatli xotiraga o‘tishi kerak.",
          },
        ],
      },
      {
        id: "baddeley-modeli",
        h2: "U qanday tuzilgan: Baddeley modeli",
        blocks: [
          {
            t: "p",
            text: "1974-yilgi model tizimni boshqaruv qismi va ikkita omborga ajratgan. 2000-yilda Baddeley to‘rtinchi qism — epizodik buferni qo‘shgan. Bugun ham bu psixologiya darsliklaridagi eng mashhur model va hajm nega bunchalik cheklangani haqidagi odatiy tushuntirish shundan kelib chiqadi.",
          },
          {
            t: "table",
            caption: "Baddeley modelining to‘rt qismi",
            head: ["Qism", "Nima qiladi", "Misol"],
            rows: [
              ["Markaziy ijrochi", "Diqqatni boshqaradi, vazifalarni almashtiradi, omborlarga nima kirishini hal qiladi. O‘zi deyarli hech narsa saqlamaydi.", "Qaytimni hisoblayotganda radioni tinglamaslikka qaror qilish"],
              ["Fonologik halqa", "Tovush va so‘zlarni bir necha soniya saqlaydi va ichida takrorlash (ichki ovoz) bilan yangilab turadi.", "Telefon raqamini pichirlab takrorlash"],
              ["Ko‘rish-fazoviy blaknot", "Tasvir, shakl va joylarni saqlaydi: ko‘rish va fazoviy xotira.", "Mashinani qayerga qo‘yganingizni ko‘z oldingizga keltirish yoki shaklni boshda aylantirish"],
              ["Epizodik bufer (2000-yildan)", "Tovush, tasvir va ma’noni bitta epizodga bog‘laydi va uzoq muddatli xotiraga ko‘prik bo‘ladi.", "Qisqa sahnani eslash: kim, qayerda va nima deyildi"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Baddeley modeli sxemasi: tepada markaziy ijrochi, ostida fonologik halqa, epizodik bufer va ko‘rish-fazoviy blaknot, eng pastda uzoq muddatli xotira",
            caption: "Baddeleyning ko‘p komponentli modeli (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с узбекскими подписями: «Markaziy ijrochi» сверху; «Fonologik halqa», «Epizodik bufer», «Ko‘rish-fazoviy blaknot» в ряд; полоса «Uzoq muddatli xotira» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Nega aynan shunday bo‘linish? Chunki qismlar bir-biriga turlicha xalaqit beradi. Bir so‘zni ovoz chiqarib takrorlayotgan odam so‘zlar ro‘yxatini ancha yomon eslaydi, naqshni esa deyarli o‘shandek yaxshi. Harakatlanayotgan nuqtani ko‘z bilan kuzatish esa so‘zlardan ko‘ra fazoviy xotiraga ko‘proq zarar yetkazadi. Xulosa: **og‘zaki** va **ko‘rish-fazoviy** materialning o‘z omborlari bor, ularning ustida esa umumiy «boshqaruvchi».",
          },
        ],
      },
      {
        id: "qisqa-muddatli",
        h2: "Qisqa muddatli xotira va ishchi xotira: farqi",
        blocks: [
          {
            t: "p",
            text: "Bu xotira turlari ko‘pincha chalkashtiriladi. Ular ustma-ust tushadi, lekin bir xil emas. Qisqa muddatli xotira **ushlab turish** uchun, ishchi xotira **ushlab turish va qayta ishlash** uchun, uzoq muddatli xotira esa **saqlash** uchun.",
          },
          {
            t: "table",
            head: ["", "Qisqa muddatli xotira", "Ishchi xotira", "Uzoq muddatli xotira"],
            rows: [
              ["Nima qiladi", "Bir lahza ushlab turadi", "Ushlab turadi va qayta ishlaydi", "Keyinga saqlaydi"],
              ["Qancha vaqt", "Soniyalar", "Soniyalar, ma’lumotni ushlab turgan paytingizda", "Daqiqalardan butun umrgacha"],
              ["Qancha sig‘adi", "Bir necha element", "Bir necha element (taxminan 4 birlik)", "Amaliy chegarasi topilmagan"],
              ["Odatiy vazifa", "Aytilgan 7 raqamni o‘sha tartibda takrorlash", "7 raqamni teskari tartibda takrorlash", "Kecha nonushtada nima yeganingizni eslash"],
            ],
            note: "Ko‘p tadqiqotchilar qisqa muddatli xotirani alohida tizim emas, balki o‘sha tizimning «saqlash qismi» deb hisoblaydi.",
          },
          {
            t: "cta",
            href: "/aqliy-testlar/xotira-testi",
            title: "To‘g‘ri yoki teskari: ikkala rejimni sinab ko‘ring",
            text: "Xotira testida raqamlar, teskari raqamlar (aynan «daftarcha») va jadval (fazoviy) bor. Ikki daqiqa, ro‘yxatdan o‘tmasdan.",
            button: "Xotira testiga",
          },
        ],
      },
      {
        id: "hajm",
        h2: "Hajm: stolga qancha sig‘adi",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "element — Jorj Millerning klassik bahosi (1956)" },
              { value: "≈ 4", label: "birlik — Nelson Kouenning bahosi (2001)" },
            ],
          },
          {
            t: "p",
            text: "1956-yilda Jorj Miller odamlar taxminan **yetti** elementni, ortiq-kam ikkitasini ushlab turishini payqagan: raqamlar, harflar yoki so‘zlar. «Sehrli yetti raqami» psixologiyadagi eng ko‘p iqtibos keltiriladigan g‘oyalardan biriga aylandi.",
          },
          {
            t: "p",
            text: "Keyinroq yetti — saxiy raqam ekani ma’lum bo‘ldi. Elementlarni ichida takrorlash yoki kattaroq butunga guruhlash mumkin bo‘lmasa, chegara **uchdan beshgacha birlik**ka yaqin; Nelson Kouen buni shunday umumlashtirgan: taxminan to‘rtta. Birlik — har qanday tanish narsa: U-S-A-B-B-C — oltita harf, lekin USA va BBC deb o‘qisangiz, faqat ikki birlik.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Nega guruhlash yordam beradi",
            text: "Telefon va karta raqamlari guruhlab bosilishi tasodif emas. Uzun ketma-ketlikni tanish bo‘laklarga bo‘lish — o‘sha kichik stolga ko‘proq narsa sig‘dirishning eng oddiy usuli.",
          },
          {
            t: "p",
            text: "Ma’lumot qancha saqlanadi? Takrorlamasangiz — **bir necha soniya**: diqqat almashishi bilan mazmun yo‘qoladi yoki uni yangisi siqib chiqaradi. Takrorlab turganingizda esa saqlanadi.",
          },
        ],
      },
      {
        id: "mashq",
        h2: "Ishchi xotirani mashq qildirsa bo‘ladimi? Qanday?",
        blocks: [
          {
            t: "p",
            text: "Bu yerda ommabop maqolalar va tadqiqotlar turli yo‘llardan ketadi. Bunday vazifalarni mashq qilgan odam **o‘sha vazifada** albatta yaxshilanadi. Foyda boshqa narsalarga o‘tadimi — ochiq savol.",
          },
          {
            t: "compare",
            good: {
              title: "Ma’lumotlar nimani tasdiqlaydi",
              items: [
                "Mashq mashq qilingan vazifada va juda o‘xshash vazifalarda natijani yaxshilaydi (yaqin o‘tkazish).",
                "Usullar darhol yordam beradi: guruhlash, ichida takrorlash, yozib qo‘yish.",
                "Yukni kamaytirish yordam beradi: diqqat uchun kurashadigan vazifalar kamroq bo‘lsa, muhimiga ko‘proq joy.",
              ],
            },
            bad: {
              title: "Nima tasdiqlanmaydi",
              items: [
                "Bunday mashq aqlni oshirishi.",
                "O‘qish, matematika yoki baholarni aniq yaxshilashi (uzoq o‘tkazish).",
                "Samara mashq tugaganidan keyin uzoq saqlanishi.",
              ],
            },
          },
          {
            t: "p",
            text: "Monika Melbi-Lervog va hamkasblarining ikkita meta-tahlili o‘nlab mashq tadqiqotlarini umumlashtirgan. Ular o‘xshash vazifalarda qisqa muddatli o‘sishni topgan, lekin aql yoki boshqa «uzoq o‘tkazish» ko‘nikmalarida ishonarli foyda topmagan. Bu [xotirani kuchaytirish va aqliy o‘yinlar yordam beradimi](/maqolalar/xotirani-kuchaytirish) degan kengroq bahs bilan bog‘liq.",
          },
          { t: "h3", text: "Kichik «stol» bilan qanday yashash kerak" },
          {
            t: "steps",
            items: [
              { title: "Yozib qo‘ying", text: "Ro‘yxatlar, eslatmalar va chizmalar ma’lumotni boshdan chiqarib, fikrlash uchun joy bo‘shatadi." },
              { title: "Guruhlang", text: "Raqamlar, qadamlar va g‘oyalarni ko‘p mayda bo‘lakka emas, bir nechta ma’noli birlikka birlashtiring." },
              { title: "Bir vaqtda bitta ish", text: "Har bir almashishdan keyin markaziy ijrochi vazifani «qayta yuklashi» kerak. Jamlangan ish bloklari yordam beradi, masalan [pomodoro texnikasi](/maqolalar/pomodoro-texnikasi)." },
              { title: "Ichida takrorlang", text: "Boshda takrorlash fonologik halqani kerakli soniyalar davomida «yangi» ushlab turadi." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "U yosh bilan asta-sekin o‘zgaradi, charchoq va stress esa uni vaqtincha zaiflashtiradi. Xotira qiyinchiliklari kundalik hayotga xalaqit bersa, shifokor bilan gaplashing: o‘yinlar va testlar uning o‘rnini bosmaydi.",
          },
        ],
      },
      {
        id: "mashqlar",
        h2: "Mashqlar: «stolingiz» chegarasini sinab ko‘ring",
        blocks: [
          {
            t: "p",
            text: "Mashqlar miyani qayta qurmaydi, lekin stol qanchalik kichikligini his qildiradi va diqqatni mashq qildiradi. Har biri bir necha daqiqa davom etadi.",
          },
          {
            t: "ul",
            items: [
              "**Teskari raqamlar:** raqamlar ketma-ketligiga qarang va uni teskari tartibda yozing. [Xotira testi](/aqliy-testlar/xotira-testi)da «teskari» rejimni tanlang.",
              "**Jadvaldagi joylar:** qaysi kataklar va qaysi tartibda yonganini eslab qoling. O‘sha testning jadval rejimi aynan shuni qiladi, Brainura ilovasidagi «Aql matritsasi» o‘yini ham shu g‘oyaga asoslangan.",
              "**Ko‘rinmas narsa:** «Pashsha» o‘yinida harakatni ko‘rmasangiz ham xayolan kuzatasiz.",
              "**Xalaqitga qarshi qoidani ushlab turish:** [Stroop testi](/aqliy-testlar/stroop-testi)da so‘z o‘qilishga intilayotganda rangni aytishingiz kerak.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Ishchi xotira oddiy so‘zlar bilan nima?",
        a: "Boshdagi daftarcha: hozir ishlatish uchun ushlab turgan bir necha narsangiz — masalan, qo‘shayotgan soningiz yoki ketayotgan yo‘lingiz.",
      },
      {
        q: "Bu qisqa muddatli xotira bilan bir xilmi?",
        a: "To‘liq emas. Qisqa muddatli xotira ma’lumotni bir lahza saqlaydi; ishchi xotira uni saqlaydi va u bilan ishlashga imkon beradi. Ko‘p tadqiqotchilar birinchisini ikkinchisining bir qismi deb hisoblaydi.",
      },
      {
        q: "Odatiy hajm qancha?",
        a: "Ichida takrorlash yoki guruhlash mumkin bo‘lmasa, ko‘pchilik kattalarda taxminan to‘rtta ma’noli birlik sig‘adi. Eski «yetti, ortiq-kam ikki» — juda ko‘p. Teskari tartibda ko‘pchilik kattalar 4–6 ta raqamni takrorlaydi.",
      },
      {
        q: "Uning aql bilan qanday aloqasi bor?",
        a: "Ular bog‘liq: hajmi kattaroq odamlar aql testlarida ham o‘rtacha yuqoriroq ball oladi. Lekin meta-tahlillarga ko‘ra, bunday vazifalarni mashq qilish aqlni oshirmaydi.",
      },
      {
        q: "Uni mashq qildirsa bo‘ladimi?",
        a: "Aniq vazifalarda — ha: natija mashq bilan yaxshilanadi. Aql yoki o‘qishdagi natijalarni oshirishini meta-tahlillar deyarli topmaydi. Kundalik hayotda yozib qo‘yish, guruhlash va bir vaqtda bitta ish qilish ko‘proq yordam beradi.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/aqliy-testlar/xotira-testi", title: "Xotira testi", body: "Raqamlar, teskari raqamlar va jadval: xotira hajmingizni bilib oling." },
      { href: "/maqolalar/xotirani-kuchaytirish", title: "Xotirani kuchaytirish", body: "Miya mashqlari bo‘yicha tadqiqotlar haqiqatan nimani ko‘rsatadi." },
      { href: "/maqolalar/pomodoro-texnikasi", title: "Pomodoro texnikasi", body: "Taymer va jamlangan ish bloklari: vazifa almashishi kamroq." },
    ],
    published: "2026-12-18",
  },

  // ───────────────────────── Danning — Kryuger effekti ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "danning-kryuger-effekti",
    name: "Danning — Kryuger effekti",
    blurb: "Nega yangi boshlovchilar ko‘pincha o‘ziga ortiqcha ishonadi va nega ba’zi tadqiqotchilar bu effektni statistik hiyla deb hisoblaydi.",
    title: "Danning — Kryuger effekti: nima, grafik va tanqid",
    description:
      "Danning — Kryuger effekti oddiy tilda: 1999-yilgi tadqiqot, haqiqiy grafik va «ahmoqlik cho‘qqisi», tanqid hamda o‘zingiz sinab ko‘radigan mini-test.",
    h1: "Danning — Kryuger effekti: nima va u haqiqatan bormi",
    cluster: "Danning — Kryuger effekti · dunning kruger · o‘zini baholash",
    lead:
      "Danning — Kryuger effekti biror vazifada eng past natija ko‘rsatgan odamlar ko‘pincha bu natijani ortiqcha baholashi, eng yaxshilari esa o‘zini biroz past baholashi haqidagi kuzatuvni tasvirlaydi. Uni Devid Danning va Jastin Kryuger 1999-yilgi tadqiqotda tasvirlagan; u bir vaqtning o‘zida ham juda mashhur, ham juda munozarali.",
    takeaways: [
      "Oddiy qilib aytganda: **biror narsani qancha kam bilsangiz, qanchalik kam bilishingizni ko‘rish shuncha qiyin**, chunki ishni uni bajarayotgan o‘sha ko‘nikma bilan baholaysiz.",
      "1999-yilgi tadqiqotda eng zaif chorak o‘rtacha **12-persentil** atrofida bo‘lgan, lekin o‘zini **62-persentil** atrofida deb baholagan.",
      "«**Ahmoqlik cho‘qqisi**» va «umidsizlik vodiysi» bilan mashhur egri chiziq **o‘sha tadqiqotdan emas**. Haqiqiy grafik oddiyroq.",
      "Ba’zi tadqiqotchilar bu hodisani **asosan statistik artefakt** deb hisoblaydi; boshqalar haqiqiy, lekin kichikroq effektni topadi. Bir narsada ular hamfikr: uni odatda bo‘rttirib ko‘rsatishadi.",
      "[Quyidagi mini-test](#ozini-baholash)ni sinab ko‘ring: avval natijani taxmin qiling, keyin solishtiring.",
    ],
    sections: [
      {
        id: "nima",
        h2: "Danning — Kryuger effekti nima? Oddiy tilda",
        blocks: [
          {
            t: "p",
            text: "Oddiy qilib aytganda, bu **o‘zini baholashdagi xato**, o‘zini ortiqcha baholashning aniq bir shakli. Ko‘nikmasi yetarli bo‘lmagan odam ko‘pincha natijasini o‘rtachadan yuqori baholaydi. Mualliflar buni «ikki tomonlama yuk» deb ta’riflagan: vazifani yaxshi bajarish uchun kerak bo‘lgan bilim uni yomon bajarayotganingizni sezish uchun ham kerak.",
          },
          {
            t: "p",
            text: "Gap umuman aql haqida ham, «o‘zini aqlli deb o‘ylaydigan ahmoqlar» haqida ham emas. Hammamiz ko‘p sohalarda yangi boshlovchimiz. Hodisa har qanday odam tajribasi kam bo‘lgan joyda o‘zi haqida qanday adashishi mumkinligini tasvirlaydi. Quyida — bu bilan nima qilish mumkinligi ham.",
          },
          {
            t: "quote",
            text: "Johillik bilimga qaraganda ko‘proq ishonch tug‘diradi.",
            cite: "Charlz Darvin, «The Descent of Man» (1871): Kryuger va Danning maqolasi shu jumla bilan boshlanadi",
          },
          { t: "h3", text: "Hayotdan misollar" },
          {
            t: "ul",
            items: [
              "**Yangi haydovchi** bir necha haftadan keyin o‘zini ishonchli his qiladi: u hali buning aksini ko‘rsatadigan vaziyatlarga tushmagan.",
              "**Shaxmatni endi o‘rgangan odam** do‘stlarini yutadi va klubda ham yutishni kutadi, u yerda esa hali ko‘p narsani ko‘rmasligini bilib oladi.",
              "**Yangi ishdagi birinchi oyda** o‘z hisobotingiz ajoyib tuyuladi; tajribali hamkasb unda yangi xodim hali ko‘ra olmaydigan kamchiliklarni ko‘radi.",
              "**Teskari tomoni:** mutaxassisga vazifa hamma uchun oson tuyuladi, shuning uchun u o‘zini o‘rtachadan sal yuqori qo‘yadi, xolos.",
            ],
          },
        ],
      },
      {
        id: "tadqiqot",
        h2: "U qayerdan paydo bo‘lgan: 1999-yilgi tadqiqot",
        blocks: [
          {
            t: "p",
            text: "1999-yilda Kornell universitetidan Jastin Kryuger va Devid Danning «Unskilled and Unaware of It» («Malakasiz va buni bilmaydi») maqolasini e’lon qilgan. To‘rtta tadqiqotda talabalar **hazil, mantiq va ingliz tili grammatikasi** bo‘yicha sinovlardan o‘tib, keyin natijalarini boshqalarnikiga nisbatan baholagan.",
          },
          {
            t: "p",
            text: "Danningning aytishicha, g‘oya 1995-yilgi bir xabardan tug‘ilgan: bank o‘g‘risi kameralar uni ko‘rmaydi degan ishonch bilan yuziga limon sharbatini surtgan. Hikoya qiziq, lekin tadqiqot oddiy talabalar va oddiy sinovlar haqida.",
          },
          {
            t: "bars",
            title: "Kryuger va Danning tadqiqotidagi eng zaif chorak (1999)",
            unit: "persentil",
            items: [
              { label: "Haqiqiy natijasi", value: 12 },
              { label: "O‘zini qayerga qo‘ygan", value: 62, highlight: true },
            ],
            note: "Maqola annotatsiyasida keltirilgan tadqiqot o‘rtachalari. Eng yaxshilari esa o‘z o‘rnini biroz past baholagan.",
          },
          {
            t: "p",
            text: "Tajribalardan birida qisqa mantiq mashqi eng zaif ishtirokchilarning ham natijasini, ham o‘zini baholash aniqligini yaxshilagan. Bu mualliflarning ortiqcha baholash yaxshiroq ko‘rinish istagidan emas, ko‘nikma yetishmasligidan kelib chiqadi degan asosiy dalili.",
          },
        ],
      },
      {
        id: "grafik",
        h2: "Danning — Kryuger effekti grafigi: haqiqiysi va «ahmoqlik cho‘qqisi»",
        blocks: [
          {
            t: "p",
            text: "«Dunning kruger» grafigini qidirsangiz, ta’sirli egri chiziqni topasiz: ishonch «ahmoqlik cho‘qqisi»gacha ko‘tariladi, «umidsizlik vodiysi»ga qulaydi va asta-sekin malaka tomon ko‘tariladi. O‘rganishning chiroyli tasviri, lekin **tadqiqot boshqa narsani topgan**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Tadqiqot ishonch avval ko‘tarilib, keyin qulashini ko‘rsatgan.",
                fact: "Har bir odam bir marta o‘lchangan. Grafikda to‘rtta ko‘nikma guruhi bo‘yicha ikkita chiziq bor: haqiqiy natija keskin ko‘tariladi, o‘zini baholash deyarli tekis. Chiziqlar kesishadi; cho‘qqi ham, vodiy ham yo‘q.",
              },
              {
                myth: "Yangi boshlovchilar o‘zini mutaxassislardan yaxshiroq deb biladi.",
                fact: "Eng zaiflar o‘zini o‘rtachadan yuqori qo‘ygan, lekin baribir eng kuchlilardan pastroq.",
              },
              {
                myth: "Hodisa o‘ziga ishongan odamlar malakasiz ekanini isbotlaydi.",
                fact: "U alohida shaxslar haqidagi qoida emas, guruhlardagi tendensiyani tasvirlaydi. O‘ziga ishongan ko‘p odamlar haqiqatan malakali, ko‘p yangi boshlovchilar esa kamtar.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "To‘rtta kvartil bo‘yicha ikki chiziq: haqiqiy persentil 12 dan 86 gacha keskin ko‘tariladi, o‘zini baholash 60 dan 75 gacha deyarli tekis",
            caption: "Asl grafik shakli: ko‘nikma choraklari bo‘yicha haqiqiy natija va o‘zini baholash.",
            brief: "Тот же график, что в EN, с узбекскими подписями: ось X — «Eng zaif chorak», «2-chorak», «3-chorak», «Eng kuchli chorak»; линии «Haqiqiy natija» и «O‘zini baholash». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "bormi",
        h2: "Hodisa haqiqatan bormi?",
        blocks: [
          {
            t: "p",
            text: "Bu eng muhim savol va halol javob: **qisman bor va odatda aytilganidan kichikroq**.",
          },
          { t: "h3", text: "«Asosan statistika» dalili" },
          {
            t: "p",
            text: "2016 va 2017-yillarda Edvard Nafer va hamkasblari haqiqiy o‘zini baholash o‘rniga **tasodifiy sonlardan** foydalangan. 1999-yildagidek ko‘rsatilganda, shovqinning o‘zi juda o‘xshash manzara bergan: zaif guruhlar «o‘zini ortiqcha baholaydi», kuchlilar «past baholaydi». Ikkita oddiy hodisa yetarli: o‘rtachaga regressiya (keskin natijalar qisman tasodif) va deyarli hammaning o‘zini o‘rtachadan biroz yuqori qo‘yish odati.",
          },
          {
            t: "p",
            text: "2020-yilda Jil Gignak va Marchin Zayenkovskiy gipotezani aql testlari ma’lumotlarida bu tuzoqdan qochadigan usul bilan sinab ko‘rgan. Ularning xulosasi: effekt **katta qismi** bilan artefakt, haqiqiy qismi esa eng yaxshi holatda ham kichik.",
          },
          { t: "h3", text: "«Haqiqiy narsa bor» dalili" },
          {
            t: "p",
            text: "2021-yilda Reychel Yansen, Anna Rafferti va Tom Griffits grammatika va mantiq sinovlaridan yangi ma’lumotlar to‘plab, shovqinni va «men o‘rtachadan yaxshiman» odatini hisobga oladigan model qurgan. Bu ikki sabab yetarli emas: eng zaiflar natijalari haqidagi **signallarni ham kamroq hisobga oladi**. Demak, dunning kruger shunchaki shovqin emas, lekin ommabop matnlardagi ulkan hodisa ham emas.",
          },
          {
            t: "compare",
            good: {
              title: "Nima tasdiqlanadi",
              items: [
                "Umuman olganda, odamlar o‘z natijasini unchalik aniq baholamaydi.",
                "Eng zaiflarning o‘zini bahosi o‘rtacha juda yuqori.",
                "Fikr-mulohaza va o‘rganish o‘zini baholashni aniqroq qiladi.",
              ],
            },
            bad: {
              title: "Nima tasdiqlanmaydi",
              items: [
                "«Ahmoqlik cho‘qqisi» bilan ta’sirli egri chiziq.",
                "Eng kam malakalilar eng ishonchli ekani.",
                "Aniq odamlarga yorliq yopishtirish.",
              ],
            },
          },
        ],
      },
      {
        id: "ozini-baholash",
        h2: "Qobiliyatlaringizni baholang: mini-test",
        blocks: [
          {
            t: "p",
            text: "Guruh hodisasini bitta odamda takrorlab bo‘lmaydi, lekin g‘oyani his qilish mumkin: «yaxshi bajardim» hissi har doim ham natijaga mos kelmaydi. Taxminni birinchi savoldan oldin qiling.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "ish",
        h2: "Ishda o‘zini baholash: tuzoqdan qanday qochish kerak",
        blocks: [
          {
            t: "p",
            text: "Ishonchni malaka bilan qanday adashtirmaslik kerak? Suhbatlarda va ishda bu hodisani boshqalarda izlashni yaxshi ko‘ramiz, lekin uni o‘zimizda izlash foydaliroq. Nomzod yoki hamkasbning o‘zini bahosini u ko‘rsatayotgan ishonch bilan emas, amaliy vazifalar bilan solishtirgan ma’qul: ishonch va malaka ko‘ringanidan kamroq bog‘liq.",
          },
          {
            t: "steps",
            items: [
              { title: "Tashqi narsa bilan solishtiring", text: "Raqamlar, muddatlar, ikkinchi fikr. Ishonch hissi — ma’lumot, isbot emas." },
              { title: "Aniq fikr-mulohaza so‘rang", text: "«Nimani o‘zgartirgan bo‘lardingiz?» savoli «Yaxshi, shundaymi?» dan ko‘proq beradi." },
              { title: "Avval asos, keyin baho", text: "1999-yilda hatto qisqa mantiq mashqi ham ishtirokchilarning o‘zini bahosini aniqroq qilgan." },
              { title: "Teskari tuzoqni ham yodda tuting", text: "Malakali odamlar ko‘pincha o‘zini past baholaydi. Yaxshi natijalarga qaramay muvaffaqiyatga loyiq emasman deb his qilish — «firibgar sindromi»: bu boshqa hodisa." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Bu fikrlashning ko‘r nuqtalaridan faqat biri. Yana birini [Stroop testi](/aqliy-testlar/stroop-testi)da sinab ko‘rishingiz mumkin: hiylani bilish so‘z sizni sekinlashtirishiga to‘sqinlik qilmaydi.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Danning — Kryuger effekti oddiy qilib nimani anglatadi?",
        a: "Biror narsani hali kam biladigan odam ko‘pincha o‘zini ortiqcha baholaydi, qisman shuning uchunki xatolarni ulardan qochish uchun kerak bo‘lgan o‘sha ko‘nikma bilangina sezasiz.",
      },
      {
        q: "Kundalik hayotdan qanday misol bor?",
        a: "Bir necha haftadan keyin o‘zini usta deb biladigan yangi haydovchi; klubda yutishiga ishongan yangi shaxmatchi; hali ko‘ra olmaydigan kamchiliklarga to‘la hisobotidan faxrlanadigan yangi hamkasb. Bu guruhlardagi tendensiya, tashxis yoki yorliq yopishtirish uchun bahona emas.",
      },
      {
        q: "Dunning kruger haqiqatan bormi?",
        a: "Qisman. Simulyatsiyalar klassik manzaraning katta qismi statistik shovqin va o‘zini o‘rtachadan yuqori qo‘yish odatidan kelib chiqishini ko‘rsatadi. Shunga qaramay, ba’zi tadqiqotlar eng zaif guruhda kichikroq haqiqiy effektni topadi.",
      },
      {
        q: "«Ahmoqlik cho‘qqisi» bormi?",
        a: "Yo‘q. Bu 1999-yilgi tadqiqot natijasi emas, ommabop tasvir: har bir odam bir marta o‘lchangan va grafikda cho‘qqi ham, vodiy ham yo‘q.",
      },
      {
        q: "Danning — Kryuger sindromi kasallikmi?",
        a: "Yo‘q. «Sindrom» so‘zi ommabop matnlarda uchraydi, lekin bu tashxis ham, buzilish ham emas: guruhlarda kuzatilgan o‘zini baholash tendensiyasi.",
      },
      {
        q: "Bu bilan nima qilish mumkin?",
        a: "«Yaxshi bajardim» hissini xolis natijalar bilan solishtiring, aniq fikr-mulohaza so‘rang va ishingizni baholashdan oldin asoslarni o‘zlashtiring.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/aqliy-testlar/stroop-testi", title: "Stroop testi", body: "Avtomatik o‘qish niyatni qanday yengadi." },
      { href: "/maqolalar/xotirani-kuchaytirish", title: "Xotirani kuchaytirish", body: "Yana bir mashhur qarash, ma’lumotlar bilan solishtirilgan." },
      { href: "/maqolalar/ishchi-xotira", title: "Ishchi xotira", body: "Har bir fikr o‘tadigan kichik daftarcha." },
    ],
    published: "2026-12-18",
  },

  // ───────────────────────── Pomodoro texnikasi ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-texnikasi",
    name: "Pomodoro texnikasi",
    blurb: "Bepul onlayn pomodoro taymeri va texnika qanday ishlaydi: qadamlar, o‘qish, tanaffuslar haqidagi tadqiqotlar.",
    title: "Pomodoro texnikasi: onlayn pomodoro taymeri",
    description:
      "Ro‘yxatdan o‘tmasdan bepul pomodoro taymeri: 25 daqiqa ish, 5 daqiqa tanaffus va har 4 raunddan keyin uzun tanaffus. Pomodoro texnikasi qanday ishlaydi.",
    h1: "Pomodoro texnikasi va pomodoro taymeri",
    cluster: "pomodoro texnikasi · pomidor usuli · vaqtni boshqarish",
    lead:
      "«Boshlash»ni bosing va 25 daqiqani bitta ishga bag‘ishlang. Taymer jiringlaganda — 5 daqiqa tanaffus. To‘rt raunddan keyin tanaffus uzunroq bo‘ladi. Pomodoro texnikasining hammasi shu; quyidagi taymer siz uchun hisoblaydi, bepul va ro‘yxatdan o‘tmasdan.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Bu usul** ishni **25 daqiqalik bloklarga** («pomidorlar») va **besh daqiqalik tanaffuslarga** bo‘ladi, har to‘rt blokdan keyin esa **15–30 daqiqalik tanaffus** keladi.",
      "Uni 1980-yillar oxirida **Franchesko Chirillo** o‘ylab topgan: talabalik paytida o‘qish vaqtini pomidor shaklidagi oshxona taymeri bilan o‘lchagan.",
      "Asosan shunday ishlaydi: boshlash osonroq, diqqat chalg‘ituvchilardan ko‘proq himoyalangan va tanaffus charchoqdan oldin keladi.",
      "Texnikaning o‘zi haqida to‘g‘ridan-to‘g‘ri tadqiqotlar kam, lekin tanaffuslar bo‘yicha tadqiqotlar g‘oyani qo‘llab-quvvatlaydi: rejalashtirilgan qisqa tanaffuslar diqqatni saqlashga va kamroq charchashga yordam beradi.",
      "25 daqiqa — boshlang‘ich nuqta, me’yor emas. Davomiylikni taymer sozlamalarida o‘zgartirasiz.",
    ],
    sections: [
      {
        id: "nima",
        h2: "Pomodoro texnikasi nima",
        blocks: [
          {
            t: "p",
            text: "Bu taymer bilan qisqa jamlangan ish bloklariga asoslangan **vaqtni boshqarish usuli**. «Butun kun hisobot uchun» degan noaniq reja o‘rniga faqat bitta va’da berasiz: 25 daqiqa va faqat shu vazifa.",
          },
          {
            t: "steps",
            items: [
              { title: "Vazifani tanlang", text: "Bu pomidor nima uchun ekanini hal qiling. Faqat bitta ish, darhol boshlasa bo‘ladigan darajada kichik." },
              { title: "25 daqiqa ishlang", text: "Taymerni yoqing va u jiringlamaguncha hech narsa sizni chalg‘itmasin. Boshqa narsa yodingizga tushsa, yozib qo‘yib, vazifaga qayting." },
              { title: "5 daqiqa tanaffus", text: "Turing, kerishing, derazadan qarang, suv iching. Ekrandan uzoqda bo‘lsa, yaxshiroq." },
              { title: "Har to‘rt pomidordan keyin — uzun tanaffus", text: "15–30 daqiqa. Keyin yangi raund." },
            ],
          },
          { t: "h3", text: "«Pomodoro» nimani anglatadi?" },
          {
            t: "p",
            text: "Italyanchada pomodoro — **pomidor**. Franchesko Chirillo bu usulni 1980-yillar oxirida Italiyada o‘qib yurgan paytida o‘ylab topgan. O‘zini o‘qishga majburlash uchun pomidor shaklidagi oshxona taymerini burab, u jiringlamaguncha to‘xtamaslikka va’da bergan. Nom usulga va har bir 25 daqiqalik blokka yopishib qolgan, shuning uchun hamma uni italyancha «pomodoro» deydi, o‘zbekchada esa ba’zan «pomidor usuli» deb ham ataladi.",
          },
        ],
      },
      {
        id: "taymer",
        h2: "Pomodoro taymeridan qanday foydalanish kerak",
        blocks: [
          {
            t: "ul",
            items: [
              "**Boshlash / Pauza** joriy blokni ishga tushiradi. Vaqt brauzer varag‘ida ham ko‘rinadi, shuning uchun ish oynasiga o‘tishingiz mumkin.",
              "**O‘tkazish** keyingi blokka o‘tadi; **Qayta boshlash** joriy blokni boshidan boshlaydi.",
              "**Sozlamalar**da ish, qisqa va uzun tanaffus davomiyligini hamda uzun tanaffusgacha nechta pomidor bo‘lishini o‘zgartirasiz (masalan, 50/10).",
              "Blok tugaganda sokin signal chalinadi. Soat ostidagi nuqtalar raund ichida qayerdaligingizni, hisoblagich esa bugungi pomidorlarni ko‘rsatadi.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Varaqni orqa fonda qoldirishingiz mumkin: taymer sakrab emas, tugash vaqtidan hisoblaydi, shuning uchun varaq yashirin bo‘lsa ham kechikmaydi.",
          },
        ],
      },
      {
        id: "nega-ishlaydi",
        h2: "Bu usul foydalimi? Nega ishlaydi",
        blocks: [
          {
            t: "p",
            text: "Texnikaning o‘zi haqidagi tadqiqotlar hayratlanarli darajada kam. Lekin uning har bir qismi diqqatning ma’lum bir muammosini hal qiladi: shuning uchun u ko‘pincha ishni ortga surishga qarshi oddiy vosita sifatida tanlanadi.",
          },
          {
            t: "table",
            head: ["Muammo", "Usul bunga nima qiladi"],
            rows: [
              ["Katta vazifani boshlash qiyin", "25 daqiqa — kichik va aniq va’da; «hisobotni tugatish»dan ko‘ra boshlash osonroq."],
              ["Doimiy chalg‘ish", "Chalg‘itayotgan narsani darhol qilmay, keyinga yozib qo‘yasiz: diqqat bitta vazifada qoladi."],
              ["Diqqat vaqt o‘tishi bilan pasayadi", "Tanaffus charchoqdan keyin emas, oldin — reja bo‘yicha keladi."],
              ["Vazifa almashtirish", "Bir pomidorga bitta vazifa: qimmat almashishlar kamroq. Har bir almashish [ishchi xotira](/maqolalar/ishchi-xotira)ni vazifani qayta yuklashga majbur qiladi."],
              ["Vaqt sezdirmay o‘tib ketadi", "Pomidorlar soni ish haqiqatan qancha davom etishini ko‘rsatadi va rejalashtirish osonlashadi."],
            ],
          },
          { t: "h3", text: "Tanaffuslar haqida tadqiqotlar nima deydi" },
          {
            t: "p",
            text: "2011-yilgi tadqiqotda Atsunori Ariga va Alexandro Lleras bir guruhga doimiy diqqat talab qiladigan zerikarli 50 daqiqalik vazifa bergan. Odatda bunday vaqtda natija pasayadi. Mashg‘ulot davomida ikki marta qisqa muddatga boshqa vazifaga o‘tganlarda esa **natija pasaymagan**. Mualliflarning tushuntirishi: qisqa tanaffuslar miyaga maqsadni «qayta yuklash» imkonini beradi va diqqat tugab qolmaydi.",
          },
          {
            t: "p",
            text: "2023-yilgi tadqiqotda Felisitas Biver va hamkasblari pomodoro usulidagidek **qat’iy tanaffuslarni** talabalar xohlagan paytda qilgan tanaffuslar bilan solishtirgan. Qat’iy tanaffuslarda talabalar o‘xshash hajmdagi ish bilan **kamroq charchagan, ko‘proq jamlangan va motivatsiyasi yuqoriroq** ekanini aytgan.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Demak, ma’lumotlar aniq raqamlarni emas, umumiy g‘oyani — qisqa va muntazam tanaffuslarni qo‘llab-quvvatlaydi. 25-daqiqada hech qanday sehr yo‘q.",
          },
        ],
      },
      {
        id: "oqish",
        h2: "O‘qish uchun pomodoro texnikasi: bloklab qanday o‘qish mumkin",
        blocks: [
          {
            t: "p",
            text: "Pomodoro usuli bilan qanday o‘qish kerak? Uni birinchi bo‘lib talabalar sinab ko‘rgan va u o‘qishga mos keladi: uzoq o‘tirish kerak, hamma narsa chalg‘itadi, eng qiyini esa boshlash. «Ikki baravar tez o‘qiysiz» deb va’da bermaymiz: texnika tushunishni tezlashtirmaydi, lekin tez-tez boshlashga va kamroq chalg‘ishga yordam beradi.",
          },
          {
            t: "ul",
            items: [
              "**Pomidorlarda rejalashtiring:** «uchinchi mavzuga ikki pomidor, mashqlarga bitta» degan reja «biologiyani takrorlash»dan osonroq bajariladi.",
              "**Kamida bitta pomidor — o‘zini sinash uchun.** Savollarga yoddan javob berish eslab qolishga qayta o‘qishdan ko‘ra ko‘proq yordam beradi.",
              "**Tanaffusda haqiqatan dam oling.** Telefonga qarash ham miya uchun ish; qisqa sayr yoki bir stakan suv ko‘proq «quvvat beradi».",
              "**Bir fanning pomidorlarini bir necha kunga taqsimlang**, hammasini bir kechaga tiqmang.",
              "**O‘sha 25 daqiqada telefon boshqa xonada.** Chalg‘ishga qarshi ishlaydigan eng oddiy qoida.",
            ],
          },
          {
            t: "p",
            text: "Kuniga nechta pomidor? Qat’iy raqam yo‘q: aqliy mehnat bilan shug‘ullanadigan ko‘p odamlar kuniga 6–10 ta qiladi, lekin bir nechtadan boshlab, sifat pasaymasdan nechtasiga chidashingizni ko‘ring.",
          },
        ],
      },
      {
        id: "ishda",
        h2: "Ishda pomodoro",
        blocks: [
          {
            t: "p",
            text: "Ishda asosiy dushman — tashqi uzilishlar: xabarlar, qo‘ng‘iroqlar, «bitta tez savol». Ketayotgan pomidor — biroz keyinroq javob berish uchun qonuniy sabab.",
          },
          {
            t: "compare",
            good: {
              title: "Mos keladi",
              items: [
                "Matn, kod, tahlil, takliflar uchun: bitta vazifali chuqur ish.",
                "Doim ortga surib kelayotgan ishlaringiz uchun.",
                "Guruhlangan mayda vazifalar uchun: barcha xatlarga bitta pomidor.",
              ],
            },
            bad: {
              title: "Mos kelmaydi",
              items: [
                "Uzilishlardan iborat ishlar uchun (mijozlarga xizmat, navbatchilik).",
                "Bir soat va undan ortiq chuqur ish uchun: uzunroq bloklar yaxshiroq mos kelishi mumkin.",
                "Yig‘ilishlar va jamoaviy ish uchun.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro yoki kalendardagi vaqt bloklari? Ular bir-biriga zid emas. Blok kunning bir qismida **nima** qilishingizni hal qiladi; pomidor esa blok ichida **qanday** ishlashingizni. Bu bir-birini to‘ldiradigan ikki vaqtni boshqarish vositasi.",
          },
        ],
      },
      {
        id: "xatolar",
        h2: "Odatiy xatolar va texnikani qanday moslashtirish kerak",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Aynan 25 daqiqa bo‘lishi shart.", fact: "25/5 — Chirillo standarti. Ko‘pchilikka 50/10 yoki 15/3 qulayroq. Muhimi — muntazam bloklar va haqiqiy tanaffuslar." },
              { myth: "Tanaffusni o‘tkazib yuborish vaqtni tejaydi.", fact: "Tanaffus usulning bir qismi. Usiz diqqat ikkinchi soatdayoq yo‘qoladi." },
              { myth: "Uzilib qolgan pomidor ham hisoblanadi.", fact: "Asl usulda uzilgan pomidor hisoblanmaydi: qaytadan boshlaysiz. Hisoblagich haqiqiy jamlanish vaqtingizni ko‘rsatadi." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Ba’zan bu tizim DEHB (diqqat yetishmasligi va giperaktivlik)da yordam beradimi deb so‘rashadi. Ko‘pchilikka taymerli bloklar yoqadi, lekin DEHB haqidagi savollarni shifokor yoki mutaxassis bilan muhokama qilgan ma’qul.",
          },
          {
            t: "cta",
            href: "/aqliy-testlar/shulte-jadvali",
            title: "Diqqatni qizdiring",
            text: "Shulte jadvali bilan bir daqiqa — birinchi pomidordan oldin ish rejimiga kirishning yaxshi usuli.",
            button: "Shulte jadvaliga",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Nega aynan 25 daqiqa?",
        a: "Franchesko Chirillo shunday qaror qilgan: oldinga siljish uchun yetarlicha uzun, boshlash oson bo‘lishi uchun yetarlicha qisqa. Hech bir tadqiqot 25 daqiqa ideal ekanini isbotlamagan: davomiylikni moslashtiring.",
      },
      {
        q: "Kuniga nechta pomidor?",
        a: "Qat’iy raqam yo‘q. Aqliy mehnat bilan shug‘ullanadigan ko‘p odamlar kuniga 6–10 ta pomidorga yetadi; bir nechtadan boshlab, sifat pasaymasdan nechtasiga chidashingizni ko‘ring.",
      },
      {
        q: "5 daqiqalik tanaffusda nima qilish kerak?",
        a: "Diqqatni tiklaydigan narsalarni: turish, kerishish, yurish, suv ichish, uzoqqa qarash. Yangi vazifani boshlash yoki xabarlarga sho‘ng‘ish — yaxshi fikr emas.",
      },
      {
        q: "Pomidor o‘rtasida kimdir chalg‘itsa-chi?",
        a: "Kuta olsa, yozib qo‘yib, vazifaga qayting. Kuta olmasa, pomidorni to‘xtating, masalani hal qiling va yangisini boshlang.",
      },
      {
        q: "Eng yaxshi pomodoro taymeri qaysi?",
        a: "Xalaqit bermaydigani: boshlash uchun bitta bosish, sokin signal va o‘zgartirsa bo‘ladigan davomiyliklar. Bu sahifadagi taymer aynan shuni qiladi, bepul va hisobsiz.",
      },
      {
        q: "Bu taymer internetsiz ishlaydimi?",
        a: "Ha. Sahifa ochiq turguncha u brauzer varag‘ida hisobsiz ishlaydi. Sozlamalar va bugungi hisob faqat brauzeringizda qoladi.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/aqliy-testlar/shulte-jadvali", title: "Shulte jadvali", body: "Nigohni markazda ushlab, sonlarni tartib bilan toping." },
      { href: "/mantiqiy-oyinlar/burdon-testi", title: "Burdon testi", body: "Nishonlarni toping va sanang: barqaror diqqatning klassikasi." },
      { href: "/maqolalar/ishchi-xotira", title: "Ishchi xotira", body: "Nega vazifa almashtirish diqqatni tugatadi." },
    ],
    published: "2026-12-18",
  },
];
