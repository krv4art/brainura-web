// O‘zbekcha test sahifalari (uz.brainura.app, 18.12.2026): 4 ta test, o‘qish tezligi testisiz (o‘zbek tili uchun IReST me’yori yo‘q).
// Yadro — docs/growth/seo/pages/tests/<key>.uz.md, holat — STATUS_uz.md (ilova reposida).
// Qidiruv iboralari: Google Keyword Planner, O‘zbekiston, 01.12.2026 (semantics_uz.md).
// Faktlar va manbalar EN bilan bir xil. Murojaat «siz»; o‘/g‘ — U+2018, tutuq belgisi — U+2019; qo‘shtirnoq «…».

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

export const UZ_TESTS: TestPageContent[] = [
  // ───────────────────────── Xotira testi ─────────────────────────
  {
    key: "memory-test",
    slug: "xotira-testi",
    name: "Xotira testi",
    blurb: "Raqamlarni to‘g‘ri yoki teskari tartibda, yoki kataklar ketma-ketligini takrorlang. Xotira hajmingizni bilib oling.",
    title: "Xotira testi onlayn: qisqa muddatli xotira",
    description:
      "Bepul onlayn xotira testi: raqamlarni to‘g‘ri yoki teskari tartibda, yoki jadvaldagi kataklarni eslab qoling va qisqa muddatli xotira hajmingizni bilib oling.",
    h1: "Xotira testi onlayn",
    lead:
      "Boshingizda nechta raqamni ushlab tura olasiz? Bu xotira testi sizga ketma-ketlikni ko‘rsatadi, siz uni takrorlaysiz, keyingisi esa bitta elementga uzunroq bo‘ladi. Raqamlarni to‘g‘ri tartibda, teskari tartibda (ishchi xotira sinovi) yoki jadvaldagi kataklar ketma-ketligini — ya’ni ko‘rish xotirasini tanlang.",
    sections: [
      {
        id: "nimani-olchaydi",
        h2: "Bu xotira testi nimani o‘lchaydi",
        blocks: [
          {
            t: "p",
            text: "U sizning **xotira hajmingizni** o‘lchaydi: ko‘rgan zahoti xatosiz takrorlay oladigan eng uzun ketma-ketlik. Hajm vazifalari psixologiyadagi eng qadimgilaridan: raqamlarni takrorlash ko‘plab standart kognitiv testlarga kiradi, jadval varianti esa Korsi kublari g‘oyasidan kelib chiqqan.",
          },
          {
            t: "table",
            head: ["Rejim", "Nimani tekshiradi", "Kattalardagi odatiy hajm"],
            rows: [
              ["**Raqamlar**", "Qisqa muddatli xotira: raqamlarni ushlab turish va takrorlash", "taxminan 6–8 ta raqam"],
              ["**Teskari raqamlar**", "Ishchi xotira: ushlab turish va tartibni teskari aylantirish", "taxminan 4–6 ta raqam"],
              ["**Kataklar ketma-ketligi**", "Joylar va ularning tartibi uchun ko‘rish xotirasi", "taxminan 5–7 ta katak"],
            ],
          },
        ],
      },
      {
        id: "qadamlar",
        h2: "Test qanday ishlaydi",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Rejimni tanlang", text: "Raqamlar, teskari raqamlar yoki jadval — keyin «Boshlash» tugmasini bosing." },
              { title: "Kuzating", text: "Raqamlar birin-ketin chiqadi; jadvalda kataklar navbat bilan yonadi." },
              { title: "Takrorlang", text: "Raqamlarni yozing (teskari rejimda — oxiridan boshlab) yoki kataklarni xuddi shu tartibda bosing." },
              { title: "Uzunroq ketma-ketlik", text: "Har bir to‘g‘ri javob bitta element qo‘shadi. Xato qildingizmi? Shu uzunlikda ikkinchi urinish bor." },
              { title: "Sizning hajmingiz", text: "Ketma-ket ikki xato testni tugatadi. Natija — xatosiz takrorlangan eng uzun ketma-ketlik." },
            ],
          },
        ],
      },
      {
        id: "natija",
        h2: "Natijangiz nimani anglatadi",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "to‘g‘ri tartibdagi raqamlar uchun Millerning klassik bahosi" },
              { value: "3–5", label: "keyingi tadqiqotlarga ko‘ra bir vaqtdagi birliklar" },
              { value: "5–6", label: "sog‘lom kattalarda Korsi testidagi kublar" },
            ],
          },
          {
            t: "p",
            text: "O‘nlab yillar davomida Jorj Millerning «yetti, ortiq-kam ikki» degan bahosi mezon bo‘lib keldi va haqiqatan ham ko‘pchilik kattalar to‘g‘ri tartibda 6–8 ta raqamni takrorlaydi. Keyingi tadqiqotlar asl chegara **3–5 birlikka** yaqinroq ekanini ko‘rsatdi: yettiga yetishimizning sababi — raqamlarni ichimizda takrorlab, guruhlarga ajratamiz. «90 123 45 67» kabi telefon raqamini ham bo‘laklab eslab qolamiz.",
          },
          {
            t: "p",
            text: "Teskari hajm odatda bir-uch elementga qisqaroq bo‘ladi: tartibni aylantirish imkoniyatning bir qismini band qiladi. Jadvaldagi ko‘rish hajmi raqamlarnikidan biroz kichikroq.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Onlayn natijalar laboratoriyadagidan ko‘proq o‘zgarib turadi: chalg‘ituvchilar, ekran o‘lchami va yozish tezligi ta’sir qiladi. Eng foydalisi — o‘z naqshingiz: masalan, ertalab yoki yaxshi uxlagandan keyin natijangiz yaxshiroqmi.",
          },
        ],
      },
      {
        id: "qisqa-muddatli",
        h2: "Qisqa muddatli xotira: uzun ketma-ketlikni qanday eslab qolish mumkin",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Guruhlang", text: "Raqamlar chiqishi bilan ularni juft yoki uchtadan birlashtiring. Olti raqam telefon raqamidagidek uchta ikki xonali songa aylanadi." },
              { title: "Ichingizda takrorlang", text: "Bir maromda ichida takrorlash ketma-ketlikni javob berguningizcha yangi saqlaydi." },
              { title: "Jadvalda shaklga qarang", text: "Katakma-katak emas, ular chizgan yo‘lni kuzating: chiziq, ilon izi, burchak." },
              { title: "Teskari rejimda darhol aylantiring", text: "Har bir yangi raqamni oldingilarining oldiga qo‘ying: oxirida teskari ketma-ketlik tayyor bo‘ladi." },
            ],
          },
          {
            t: "p",
            text: "Qisqa muddatli xotira va [ishchi xotira](/maqolalar/ishchi-xotira) orasidagi farqni alohida maqolada tushuntiramiz. Bu yerda shuni bilish kifoya: «to‘g‘ri tartibdagi raqamlar» rejimi qisqa muddatli xotirani sinaydi, «teskari» rejim esa qayta ishlashni ham talab qiladi.",
          },
        ],
      },
      {
        id: "mashq",
        h2: "Natijani mashq bilan oshirsa bo‘ladimi?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "raqam: 200 soatdan ortiq mashqdan keyin bir talabaning hajmi" },
              { value: "≈ 6", label: "harf: uning harflar bo‘yicha hajmi o‘zgarmadi" },
            ],
          },
          {
            t: "p",
            text: "Mashhur tadqiqotda bir talaba raqam guruhlarini o‘ziga yaxshi tanish bo‘lgan yugurish natijalariga aylantirgan. Uning raqamlar hajmi juda katta o‘sdi, harflar hajmi esa o‘sha-o‘sha qoldi. Miya mashqlari bo‘yicha tadqiqotlar ham shu manzarani ko‘rsatadi: o‘sish haqiqiy, **lekin asosan mashq qilinayotgan vazifada**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Fotografik xotira uchun maxsus test bor.",
                fact: "Kattalarda haqiqiy fotografik xotira borligi haqida ishonchli ma’lumot deyarli yo‘q. Ajoyib xotiraga ega odamlar deyarli har doim mashq qilingan usullardan foydalanadi.",
              },
            ],
          },
          {
            t: "p",
            text: "Diqqat uchun [Shulte jadvali](/aqliy-testlar/shulte-jadvali)ni sinab ko‘ring; xalaqitlarga qanday dosh berishingizni [Stroop testi](/aqliy-testlar/stroop-testi) ko‘rsatadi. Xotiraga haqiqatan nima yordam berishi — [xotirani kuchaytirish](/maqolalar/xotirani-kuchaytirish) haqidagi maqolada. Aqlingizni ko‘proq vazifalarda sinamoqchi bo‘lsangiz, Brainura ilovasida 27 ta qisqa o‘yin bor.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Xotira testida qanday natija yaxshi hisoblanadi?",
        a: "Ko‘pchilik kattalar to‘g‘ri tartibda 6–8 ta, teskari tartibda 4–6 ta raqamni takrorlaydi. Jadvalda odatda 5–7 ta katak. Natija uyqu, stress va jamlanishga bog‘liq: testni bir necha marta topshirib, bitta urinishga emas, odatiy darajangizga qarang.",
      },
      {
        q: "Qisqa muddatli xotira va ishchi xotiraning farqi nima?",
        a: "Qisqa muddatli xotira ma’lumotni bir necha soniya ushlab turadi — masalan, hozirgina aytilgan telefon raqamini. Ishchi xotira esa bundan tashqari u bilan ishlashga imkon beradi: aylantirish, birlashtirish, hisoblash. Raqamlarni to‘g‘ri tartibda takrorlash — qisqa muddatli xotira, teskari tartibda — ishchi xotira.",
      },
      {
        q: "Bu Altsgeymer yoki demensiya testimi?",
        a: "Yo‘q. Bu qiziqish va mashq uchun qisqa mashg‘ulot, tibbiy tekshiruv emas; biror kundagi past natija deyarli hech narsani anglatmaydi. O‘zingiz yoki yaqiningizning xotirasidagi o‘zgarishlar sizni xavotirga solsa, shifokor bilan gaplashing: unda buning uchun tasdiqlangan vositalar bor.",
      },
      {
        q: "Fotografik xotira testi bormi?",
        a: "Aslida yo‘q: kattalarda haqiqiy fotografik xotiraga dalil deyarli yo‘q. Juda yorqin tasvirlar (eydetik xotira) bir nechta bolalarda tasvirlangan, kattalarda esa amalda uchramaydi. Ajoyib xotirali odamlar «boshdagi kamera»ga emas, mashq qilingan usullarga tayanadi.",
      },
      {
        q: "Xotira hajmini kengaytirsa bo‘ladimi?",
        a: "Mashq va usullar bilan — ha, lekin asosan mashq qilingan material uchun. Mashhur tadqiqotda bir talaba raqam guruhlarini yugurish natijalariga aylantirib, 200 soatdan ortiq mashqda taxminan 7 ta raqamdan 80 tagacha yetgan, harflarda esa odatiy 6 tada qolgan.",
      },
      {
        q: "Nega raqamlarni eslab qolish jadvaldan osonroq?",
        a: "Raqamlarni ichida takrorlash oson. Jadvaldagi nuqtalarni so‘zga aylantirish qiyin, shuning uchun ular ko‘proq ko‘rish-fazoviy xotiraga tayanadi. Ko‘p odamlar bu ikkisidan birida aniq kuchliroq bo‘ladi.",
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
      title: "Xotirani kuniga bir necha daqiqa mashq qildiring",
      body: "Brainura ilovasida siz bilan birga o‘sadigan «Juftini top» va «Aql matritsasi» kabi xotira o‘yinlari, shuningdek diqqat, tezlik va mantiq uchun yana 25 ta qisqa o‘yin bor. Reklamasiz.",
    },
    updated: U,
  },

  // ───────────────────────── Stroop testi ─────────────────────────
  {
    key: "stroop-test",
    slug: "stroop-testi",
    name: "Stroop testi",
    blurb: "So‘zni emas, siyoh rangini tanlang. Stroop effektingizni o‘lchang.",
    title: "Stroop testi onlayn: Stroop effektingizni o‘lchang",
    description:
      "Stroop testi onlayn: so‘zni emas, siyoh rangini tanlang. Stroop effektingiz millisoniyalarda va nega bu yerda o‘qish odati xalaqit beradi.",
    h1: "Stroop testi onlayn",
    lead:
      "Ranglarning nomlari rangli siyohda yozilgan. O‘qiganingizni emas, **siyoh rangini** bosing. So‘z va rang bir-biriga zid kela boshlaguncha oson tuyuladi. Bir raund taxminan bir daqiqa davom etadi.",
    sections: [
      {
        id: "qanday-ishlaydi",
        h2: "Stroop testi qanday ishlaydi: so‘z va rang",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "ta so‘z, birin-ketin" },
              { value: "4", label: "ta rang: qizil, yashil, ko‘k, sariq" },
              { value: "½", label: "so‘zlarning ma’nosi o‘z rangiga mos" },
            ],
          },
          {
            t: "p",
            text: "So‘zlarning yarmida ma’no va rang mos keladi (**mos**), qolgan yarmida — yo‘q (**mos emas**). Siyoh rangidagi tugmani bosing yoki klaviaturada Q, Y, K yoki S harfini bosing.",
          },
          {
            t: "table",
            caption: "Sizning natijangiz",
            head: ["Ko‘rsatkich", "Nimani anglatadi"],
            rows: [
              ["Mos", "Ma’nosi rangiga mos so‘zlar uchun o‘rtacha vaqt"],
              ["Mos emas", "Zid so‘zlar uchun o‘rtacha vaqt"],
              ["**Stroop effekti**", "Ular orasidagi farq — xalaqitning narxi"],
              ["Aniqlik", "To‘g‘ri javoblar ulushi; vaqtga faqat to‘g‘ri javoblar kiradi"],
            ],
          },
        ],
      },
      {
        id: "misol",
        h2: "Natijani qanday o‘qish kerak: misol",
        blocks: [
          {
            t: "table",
            caption: "Misol (raqamlar o‘ylab topilgan)",
            head: ["Ko‘rsatkich", "Qiymat", "Nimani anglatadi"],
            rows: [
              ["Mos", "640 ms", "Tez: so‘z va rang bir xil narsani aytadi"],
              ["Mos emas", "780 ms", "Sekinroq: so‘z xalaqit beradi"],
              ["**Stroop effekti**", "140 ms", "780 − 640: xalaqitning narxi"],
              ["Aniqlik", "96%", "Deyarli xatosiz: vaqtlarni solishtirsa bo‘ladi"],
            ],
            note: "Tushuntirish uchun o‘ylab topilgan misol. Sizning qiymatlaringiz qurilma, kun vaqti va charchoqqa bog‘liq: faqat o‘z urinishlaringizni solishtiring.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Test aql darajasini o‘lchamaydi va tashxis qo‘ymaydi. U faqat shu vazifada avtomatik o‘qish sizga qanchalik xalaqit berishini ko‘rsatadi.",
          },
        ],
      },
      {
        id: "effekt",
        h2: "Nega bu shunchalik qiyin: Stroop effekti",
        blocks: [
          {
            t: "p",
            text: "Tajribali o‘quvchi avtomatik o‘qiydi: tanish so‘zga qarab, uni o‘qimaslik mumkin emas. Rangni aytish esa ongli qadam. Ikki yo‘l har xil javobga olib borganda, o‘qilgan so‘z aytilishi kerak bo‘lgan rang bilan raqobatlashadi va bu ziddiyatni hal qilish vaqt oladi. Ko‘k rangda yozilgan «QIZIL» so‘zini ko‘rganingizda aynan shu narsa yuz beradi.",
          },
          {
            t: "table",
            head: ["Tushuntirish", "G‘oya"],
            rows: [
              ["**Qayta ishlash tezligi**", "So‘z rangdan tezroq qayta ishlanadi va birinchi yetib keladi"],
              ["**Avtomatiklik**", "O‘qish rang nomlashdan kamroq diqqat talab qiladi: o‘z-o‘zidan sodir bo‘ladi"],
              ["**Hozirgi modellar**", "Ikkala g‘oyani birlashtiradi: kuchliroq va ko‘proq mashq qilingan yo‘l diqqat uni to‘xtatmaguncha xalaqit beradi"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "1935-yilgi asl tajriba",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "ta so‘z — Stroop tajribasidagi bitta kartada" },
              { value: "≈ 74%", label: "ziddiyatli so‘zlarda rangli kvadratlarga qaraganda ko‘proq vaqt" },
              { value: "≈ 400", label: "ta tadqiqot — 1991-yilgi sharhda effekt haqida" },
            ],
          },
          {
            t: "p",
            text: "Jon Ridli Stroop ishtirokchilar ziddiyatli so‘zlarning siyoh rangini va oddiy rangli kvadratlarning rangini qanchalik tez aytishini solishtirgan. So‘zlarni ovoz chiqarib o‘qishga esa siyoh rangi deyarli ta’sir qilmagan. Ana shu **nosimmetriklik** effektning mohiyati: avtomatik jarayon nazorat qilinadiganiga xalaqit beradi, aksincha emas.",
          },
        ],
      },
      {
        id: "qollanilishi",
        h2: "Stroop vazifasi nima uchun kerak",
        blocks: [
          {
            t: "p",
            text: "Stroop vazifasi kuchli odatni to‘xtatish qobiliyatini ko‘rsatadi va **ingibitsiya**ning — ishchi xotira va kognitiv moslashuvchanlik bilan birga asosiy ijro funksiyalaridan birining — standart o‘lchoviga aylangan. Uning variantlari quyidagilarni o‘rganishda qo‘llaniladi:",
          },
          { t: "ul", items: ["diqqat", "qarish", "charchoq", "ikki tillilik"] },
          {
            t: "callout",
            kind: "warning",
            text: "Mutaxassislar standartlashtirilgan versiyalardan kengroq tekshiruv doirasida va o‘z me’yorlari bilan foydalanadi. Onlayn test hech narsani baholamaydi, lekin diqqatingiz qanday ishlashini ko‘rishning aniq usuli.",
          },
        ],
      },
      {
        id: "variantlar",
        h2: "Stroop vazifasining variantlari",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Vazifa"],
            rows: [
              ["**Emotsional**", "Hissiy so‘zlarning rangini ayting; kechikish diqqatni nima tortishini ko‘rsatadi"],
              ["**Sonli**", "Kattaroq son kichikroq shriftda yozilganda jismonan kattaroq sonni tanlang"],
              ["**Fazoviy**", "Strelka yo‘nalishiga yoki noto‘g‘ri tomonda turgan «CHAPGA» so‘ziga javob bering"],
              ["**Teskari**", "So‘zni o‘qing, rangga e’tibor bermang: ancha oson, asl tajribadagi o‘sha nosimmetriklik"],
            ],
          },
        ],
      },
      {
        id: "yaxshilash",
        h2: "Natijani qanday yaxshilash mumkin",
        blocks: [
          {
            t: "p",
            text: "Mashq bilan mos va mos emas so‘zlar orasidagi farq odatda kamayadi. Ko‘pchilikka ikki usul yordam beradi:",
          },
          {
            t: "ul",
            items: [
              "**Nigohni biroz xiralashtiring** — shunda so‘zni emas, rang dog‘ini ko‘rasiz.",
              "**Rangni ichingizda ayting** — so‘z fikringizga «sirg‘alib kirib» ulgurmasidan oldin.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Tezlik va aniqlik har xil tomonga tortadi, shuning uchun ikkalasini ham kuzating. Ko‘p xatoli kichik Stroop effekti eng yaxshi natija emas.",
          },
          {
            t: "p",
            text: "Ko‘rish orqali qidirish uchun [Shulte jadvali](/aqliy-testlar/shulte-jadvali)ni, sof tezlik uchun [reaksiya testi](/aqliy-testlar/reaksiya-testi)ni sinab ko‘ring. Brainura ilovasida «Strup testi» o‘yini — darajasi sizga moslashadigan 27 ta qisqa o‘yindan biri; diqqat uchun yana bir test — «Burdon testi».",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Stroop effekti nima?",
        a: "So‘zning ma’nosi va u yozilgan rang bir-biriga zid bo‘lganda paydo bo‘ladigan kechikish. Ko‘k siyohda yozilgan «QIZIL» so‘zining rangini aytish o‘z rangiga mos so‘zga qaraganda qiyinroq va ko‘proq xatoga olib keladi.",
      },
      {
        q: "Stroop testi nima?",
        a: "Rangli so‘zlarning ma’nosiga e’tibor bermay, siyoh rangini imkon qadar tez aytish yoki bosish vazifasi. U asosan avtomatik javobni (o‘qishni) kerakli javob (rangni aytish) foydasiga to‘xtatish qobiliyatini — ya’ni ingibitsiyani, ijro funksiyalaridan birini o‘lchaydi.",
      },
      {
        q: "Qanday natija yaxshi?",
        a: "Deyarli hamma ziddiyatli so‘zlarga sekinroq javob beradi, shuning uchun musbat farq normal. Yuqori aniqlik bilan kichik farq xalaqitga yaxshi dosh berishingizni bildiradi. Natija urinishdan urinishga biroz o‘zgaradi: bitta qurilmada bir necha urinishni solishtiring.",
      },
      {
        q: "Stroop effektini kim kashf qilgan?",
        a: "Amerikalik psixolog Jon Ridli Stroop o‘zining klassik tajribasini 1935-yilda doktorlik dissertatsiyasida e’lon qilgan. Ranglarni aytish so‘z o‘qishdan sekinroq ekani avval ham ma’lum edi, lekin Stroop ziddiyatli so‘zlar rang nomlashni qanchalik kuchli sekinlashtirishini ko‘rsatdi.",
      },
      {
        q: "Ranglarni yomon ajratsam, testdan o‘tsam bo‘ladimi?",
        a: "Sinab ko‘rishingiz mumkin, lekin to‘rt rangdan birini ajratish qiyin bo‘lsa, natija Stroop effektini emas, rang ko‘rishingizni o‘lchaydi. Har ehtimolga qarshi, rang nomlari tugmalarda yozilgan.",
      },
      {
        q: "Bu tibbiy yoki diagnostik test emasmi?",
        a: "Yo‘q. Mutaxassislar Stroop vazifasining standartlashtirilgan versiyalarini kengroq tekshiruv doirasida qo‘llaydi. Bu onlayn versiya qiziqish va mashq uchun, natija esa sog‘ligingiz haqida hech narsa demaydi.",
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
      title: "«Strup testi»ni har kuni o‘ynang",
      body: "Brainura ilovasidagi «Strup testi» o‘yini siz bilan birga asta-sekin qiyinlashadi, xotira, diqqat va mantiq uchun yana 26 ta qisqa o‘yin ham kutmoqda. Reklamasiz.",
    },
    updated: U,
  },

  // ───────────────────────── Reaksiya testi ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "reaksiya-testi",
    name: "Reaksiya testi",
    blurb: "Maydon yashil bo‘lganda bosing. Besh urinish, millisoniyalarda o‘rtacha natija.",
    title: "Reaksiya testi onlayn: reaksiya tezligi ms da",
    description:
      "Bepul onlayn reaksiya testi: maydon yashil bo‘lganda bosing va reaksiya tezligingizni millisoniyalarda o‘lchang. Qanday natija normal va nima ta’sir qiladi.",
    h1: "Reaksiya testi onlayn",
    lead:
      "Maydon yashil bo‘lishini kuting va imkon qadar tez bosing (yoki ekranga teging, yoki probel tugmasini bosing). Besh urinishdan keyin natijani olasiz — millisoniyalardagi o‘rtacha reaksiya tezligi. Bepul va ro‘yxatdan o‘tmasdan.",
    sections: [
      {
        id: "qanday-ishlaydi",
        h2: "Reaksiya testi qanday ishlaydi",
        blocks: [
          { t: "p", text: "Bu **oddiy reaksiya** testi: bitta signal — bitta javob." },
          {
            t: "steps",
            items: [
              { title: "Boshlang", text: "Maydonni bosing: u qizil bo‘ladi." },
              { title: "Kuting", text: "1,5–4,5 soniya: paytni oldindan bilib bo‘lmaydi." },
              { title: "Yashilda bosing", text: "Maydon yashil bo‘lganda vaqt boshlanadi va bosish, teginish yoki tugma bilan to‘xtaydi." },
              { title: "Besh marta", text: "Har bir vaqtni, eng tez va eng sekin urinishni hamda o‘rtachani ko‘rasiz." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Halol natija uchun bitta bosishga emas, **o‘rtachaga** qarang: omadli bitta bosish hech narsani anglatmaydi, ketma-ket besh urinish tasodifni tekislaydi. Eng yaxshi o‘rtacha shu brauzerda saqlanadi.",
          },
        ],
      },
      {
        id: "meyor",
        h2: "Odamning o‘rtacha reaksiya tezligi: qanday natija normal",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "yorug‘likka, laboratoriyada" },
              { value: "≈ 160 ms", label: "tovushga, laboratoriyada" },
              { value: "250–350 ms", label: "brauzer testlarida odatiy" },
            ],
          },
          {
            t: "p",
            text: "Reaksiya vaqti 150 yildan ortiq vaqtdan beri o‘lchanadi. Laboratoriya tadqiqotlari sharhlari talabalarda yorug‘likka taxminan 190 ms, tovushga 160 ms ni beradi — deyarli kechikish qo‘shmaydigan uskunalarda o‘lchangan.",
          },
          {
            t: "p",
            text: "Onlayn o‘lchovlar doim ko‘proq chiqadi. 60 Gs li ekran yangi tasvirni faqat har 16,7 ms da chizadi, brauzerga yashilni ko‘rsatish uchun bir lahza kerak, sichqoncha, klaviatura va ayniqsa sensorli ekranlar o‘z kechikishini qo‘shadi. Bir odamning ikki qurilmadagi natijalari 30–60 ms ga farq qilishi mumkin.",
          },
          {
            t: "table",
            head: ["Bu testdagi o‘rtacha", "Odatda nimani anglatadi"],
            rows: [
              ["200 ms dan kam", "Juda tez yoki juda tez uskuna (simli sichqoncha, yuqori chastotali monitor)"],
              ["200–250 ms", "Tez reaksiya"],
              ["250–350 ms", "Brauzer testlari uchun odatiy oraliq"],
              ["350 ms dan ko‘p", "Odatdagidan sekinroq: ko‘pincha telefon, charchoq yoki chalg‘ish"],
            ],
            note: "Mo‘ljal, me’yor emas. Test shifokor ko‘rigining o‘rnini bosmaydi: natija sog‘ligingiz haqida hech narsa demaydi.",
          },
        ],
      },
      {
        id: "yoruglik-tovush",
        h2: "Yorug‘lik yoki tovush: nimaga tezroq javob beramiz",
        blocks: [
          {
            t: "p",
            text: "Biz tovushga yorug‘likdan tezroq javob beramiz: laboratoriyada taxminan 160 ms ga qarshi 190 ms. Shuning uchun tovush signalli testlar doim ko‘rish testlariga qaraganda yaxshiroq raqam beradi va turli testlar natijalarini bevosita solishtirib bo‘lmaydi.",
          },
          {
            t: "p",
            text: "Bu yerda signal ko‘rish orqali: maydon rangini o‘zgartiradi. Demak, ekran, nigoh masofasi va xonadagi yorug‘lik ham ta’sir qiladi. Telefon ekraniga tushgan kuchli quyosh yoki monitor ortidagi deraza o‘nlab millisoniya qo‘shishi mumkin, chunki ko‘z rang o‘zgarishini sekinroq sezadi. Natijalarni haftama-hafta solishtirmoqchi bo‘lsangiz, bir joyda, o‘xshash yorug‘likda va bitta qurilmada o‘tiring.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Bu shifokordagi refleks tekshiruvi emas",
            text: "«Refleks testi»ni qidirganingizda bolg‘acha bilan tizza refleksini tekshirishni ham uchratishingiz mumkin. Bu boshqa narsa: refleks — orqa miyaning avtomatik javobi, bu yerda esa kutilgan signalga ongli reaksiya o‘lchanadi.",
          },
        ],
      },
      {
        id: "omillar",
        h2: "Reaksiya tezligiga nima ta’sir qiladi",
        blocks: [
          {
            t: "table",
            head: ["Omil", "Ta’siri"],
            rows: [
              ["**Uyqu**", "Uyqusizlik javoblarni aniq sekinlashtiradi, ularni notekis qiladi va diqqat uzilishlariga olib keladi."],
              ["**Yosh**", "Buyuk Britaniyadagi minglab kattalar tahlili oddiy reaksiya yosh bilan asta-sekin sekinlashishini, odamlar orasidagi farqlar esa kattalashishini ko‘rsatadi."],
              ["**Diqqat**", "Chalg‘ib ketgan fikr, titrayotgan telefon yoki uzun seriya millisoniyalarni yeb qo‘yadi."],
              ["**Qizish**", "Seriyadagi birinchi urinish odatda eng sekini bo‘ladi."],
              ["**Qurilma**", "Ekranning yangilanish chastotasi, kiritish kechikishi va brauzer yuklamasi."],
            ],
          },
        ],
      },
      {
        id: "oddiy-tanlov",
        h2: "Oddiy reaksiya va tanlov reaksiyasi",
        blocks: [
          {
            t: "table",
            head: ["Vazifa", "Miya nima qilishi kerak", "Misol"],
            rows: [
              ["**Oddiy reaksiya**", "Signalni sezish va bitta javob berish", "Shu test"],
              ["**Tanlov reaksiyasi**", "Bir necha javobdan tanlash: qaror vaqti variantlar soni bilan oshadi (Xik qonuni, 1952)", "Har bir rangning o‘z tugmasi"],
              ["**Xalaqit bilan**", "Bundan tashqari noto‘g‘ri avtomatik javobni to‘xtatish", "[Stroop testi](/aqliy-testlar/stroop-testi)"],
            ],
          },
        ],
      },
      {
        id: "haydovchi",
        h2: "Rul ortidagi reaksiya tezligi va halol natijalar",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Tayyorlaning", text: "Barmoq sichqoncha tugmasida, sensorli panelda yoki probelda." },
              { title: "Kompyuterni yengillating", text: "Og‘ir varaqlarni yoping va noutbukda quvvatni tejash rejimini o‘chiring." },
              { title: "Qiziting", text: "Birinchi seriyani sinov deb hisoblang va faqat keyingi ikki-uchtasini sanang." },
              { title: "Halol solishtiring", text: "Faqat shu qurilmadagi avvalgi natijalaringiz bilan." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Haydovchining reaksiya vaqti-chi?",
            text: "Tormozlash masofasini hisoblashda odatda taxminan bir soniya olinadi. Bu testdagi 250 ms ga zid emas: rul ortida avval kutilmagan xavfni sezish, uni tanish, tormoz bosishga qaror qilish va oyoqni pedalga o‘tkazish kerak. Bu yerda esa barmoq tayyor holda bitta tanish signalni kutasiz.",
          },
        ],
      },
      {
        id: "mashq",
        h2: "Reaksiya tezligini mashq qildirsa bo‘ladimi?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "O‘yinda reflekslarini mashq qilgan odam hamma narsani tezroq qiladi.",
                fact: "Siz mashq qilayotgan vazifada tezlashasiz. Bu butunlay boshqa kundalik ko‘nikmalarga o‘tishi haqida dalillar ancha kam.",
              },
            ],
          },
          {
            t: "p",
            text: "Bunday test bugun qanday holatda ekaningizni ko‘rsatadi, qadringizni emas. Tez javoblarning mustahkam asosi — uyqu, muntazam jismoniy faollik va kamroq chalg‘ish. Bunday sinovlar sizga yoqsa, Brainura «Refleks» o‘yini va xotira, diqqat, tezlik va mantiq uchun yana 26 ta qisqa o‘yinni taklif qiladi; qiyinlik sizga moslashadi.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Qanday reaksiya tezligi yaxshi?",
        a: "Bunday brauzer testida 250 ms gacha bo‘lgan o‘rtacha tez hisoblanadi, lekin ko‘pchilikning natijasi 250–350 ms oralig‘ida. Qurilma o‘z kechikishini qo‘shadi, shuning uchun raqam o‘z natijalaringizni bitta ekran va sichqonchada solishtirganingizda foydaliroq.",
      },
      {
        q: "Odamning o‘rtacha reaksiya tezligi qancha?",
        a: "Maxsus uskunali laboratoriya tadqiqotlarida yosh kattalarning oddiy ko‘rish reaksiyasi taxminan 190–250 ms; tovushga odatda yorug‘likdan biroz tezroq. Brauzer testlarida ekran va kiritish kechikishi tufayli qiymatlar yuqoriroq.",
      },
      {
        q: "Nega telefonda sekinroq javob beraman?",
        a: "Sensorli va telefon ekrani rang o‘zgarishi bilan teginish qayd etilishi orasiga kechikish qo‘shadi. Eng past qiymatlarni simli sichqoncha va yuqori chastotali monitorli kompyuterda olasiz.",
      },
      {
        q: "Reaksiya yosh bilan sekinlashadimi?",
        a: "O‘rtacha — ha. Yirik tadqiqotlar oddiy reaksiya kattalik yoshida asta-sekin, keksalikda esa aniqroq sekinlashishini ko‘rsatadi, lekin odamlar orasidagi farqlar katta.",
      },
      {
        q: "Haydovchining reaksiya vaqti qancha?",
        a: "Tormozlash masofasini hisoblashda odatda taxminan bir soniya olinadi, chunki rul ortida xavfni sezish, uni tanish va oyoqni pedalga o‘tkazish kerak. Bu test faqat kutilgan signalga oddiy reaksiyani o‘lchaydi, haydash uslubini emas.",
      },
      {
        q: "Juda erta bossam nima bo‘ladi?",
        a: "Urinish hisoblanmaydi va raund qaytariladi. Yashilgacha kutish tasodifiy (1,5–4,5 soniya), shuning uchun taxmin qilishning foydasi yo‘q.",
      },
      {
        q: "Nega yengil atletikada 0,1 soniyadan tez reaksiya fal’start hisoblanadi?",
        a: "Yengil atletika qoidalariga ko‘ra start o‘qiga 0,100 s dan tezroq javob fal’start hisoblanadi: tovushga haqiqiy javob bunchalik tez bo‘lolmaydi deb hisoblanadi, demak sportchi o‘qdan oldin yugurgan.",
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
      title: "Reaksiyani har kuni mashq qildiring",
      body: "Brainura ilovasida «Refleks» o‘yini va xotira, diqqat va mantiq uchun yana 26 ta qisqa o‘yin kutmoqda. Kuniga besh daqiqa, reklamasiz.",
    },
    updated: U,
  },

  // ───────────────────────── Shulte jadvali ─────────────────────────
  {
    key: "schulte-table",
    slug: "shulte-jadvali",
    name: "Shulte jadvali",
    blurb: "1 dan 25 gacha sonlarni tartib bilan toping. Diqqat va ko‘rish orqali qidirishning klassik mashqi.",
    title: "Shulte jadvali onlayn: diqqat uchun bepul mashq",
    description:
      "Shulte jadvali onlayn: 3×3 dan 7×7 gacha jadvallarda sonlarni tartib bilan toping va vaqtni o‘lchang. Haftalik reja va periferik ko‘rish maslahatlari.",
    h1: "Shulte jadvali onlayn",
    lead:
      "1 dan 25 gacha sonlarni tartib bilan imkon qadar tez toping: jadvalni tanlang, «Boshlash» tugmasini bosing va sonlarni birma-bir bosing. Xatolar hisoblanadi, lekin soatni to‘xtatmaydi. Shulte jadvali — diqqat uchun klassik mashq.",
    sections: [
      {
        id: "nima",
        h2: "Shulte jadvali nima",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "klassik jadval, 1 dan 25 gacha sonlar" },
              { value: "3×3 – 7×7", label: "shu sahifadagi o‘lchamlar" },
              { value: "≈ 5 daq", label: "kuniga yetarli" },
            ],
          },
          {
            t: "p",
            text: "Sonlari tasodifiy joylashtirilgan kvadrat: vazifa ularni o‘sish tartibida topish. U nemis psixiatri Valter Shulte nomi bilan atalgan va dastlab diqqatni kuzatish uchun xizmat qilgan: odam vazifaga qanchalik tez kirishadi, maromni saqlaydimi va qachon charchaydi.",
          },
          {
            t: "p",
            text: "Bugun u asosan mashq uchun ishlatiladi: tez o‘qish kurslarida ko‘zni bir qarashda ko‘proq narsani ilg‘ashga o‘rgatadi deyishadi, ko‘pchilik esa uni ish yoki o‘qishdan oldin diqqat uchun qisqa qizish sifatida tanlaydi.",
          },
        ],
      },
      {
        id: "qadamma-qadam",
        h2: "Qadamma-qadam",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Jadvalni tanlang", text: "Boshlash uchun 3×3 yoki 4×4 yetarli; klassigi — 5×5." },
              { title: "«Boshlash»ni bosing", text: "Sonlar paydo bo‘ladi va vaqt boshlanadi." },
              { title: "Tartib bilan bosing", text: "Avval 1, keyin 2, 3 va shunday oxirigacha. Topilgan sonlar xiralashadi." },
              { title: "Natijani ko‘ring", text: "Oxirgi sonda soat to‘xtaydi va vaqt hamda xatolarni ko‘rasiz." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Nigoh markazda",
            text: "Tomoni juft jadvallarda (4×4, 6×6) markazni kichik qizil nuqta belgilaydi; tomoni toq jadvallarda markaz — o‘rtadagi katak. Nigohni o‘sha yerda ushlang va keyingi sonni katakma-katak qaramasdan, periferik ko‘rish bilan qidiring.",
          },
        ],
      },
      {
        id: "haftalik-reja",
        h2: "Qanday mashq qilish kerak: oddiy haftalik reja",
        blocks: [
          {
            t: "table",
            head: ["Kunlar", "Nima qilish", "Nima uchun"],
            rows: [
              ["1–2", "Shoshmasdan ikki-uchta 4×4 jadval", "Maromni topish: markaz, nigoh, tartib"],
              ["3–4", "Uchta 5×5 jadval", "Klassik o‘lcham, birinchi rekord"],
              ["5", "Bitta 5×5 va bitta 6×6", "O‘sish tasodif emasligini tekshirish"],
              ["6–7", "Istalgan vaqtda uchtadan beshtagacha 5×5", "Ertalab va kechqurunni solishtirish"],
            ],
            note: "Bu misol, me’yor emas: jadvallar sonidan ko‘ra muntazamlik muhimroq.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Odatiy xatolar",
            text: "Aniqlik hisobiga vaqt quvish, periferik ko‘rish o‘rniga har bir songa tikilib qarash va charchoq natijani buzayotganda ham o‘ynashda davom etish.",
          },
        ],
      },
      {
        id: "periferik-korish",
        h2: "Periferik ko‘rish: tezroq vaqt uchun mashq",
        blocks: [
          {
            t: "ul",
            items: [
              "**Nigohni bo‘shashtiring.** Katakdan katakka sakrash sekin; markazga yumshoq qarash chetdagi sonlarni ilg‘ashga yordam beradi.",
              "**Avval butun jadvalga qarang.** 1 ni qidirishdan oldin ko‘zingizni barcha kataklardan o‘tkazing: ba’zi joylar o‘z-o‘zidan esda qoladi.",
              "**Bir tekis maromni saqlang.** Shoshilish xatolarga va topilgan sonlarni qayta qidirishga olib keladi. Avval aniqlik — tezlik keyin keladi.",
              "**Oson bo‘lganda kattaroq jadval oling.** 5×5 o‘z-o‘zidan chiqayotgan bo‘lsa, 6×6 va 7×7 ni sinab ko‘ring.",
              "**Vaqt yaxshilanib turganda to‘xtang.** Uchtadan beshtagacha jadval yetarli; vaqt o‘sa boshlasa — tugatish vaqti.",
            ],
          },
          {
            t: "p",
            text: "[Tez o‘qish](/maqolalar/tez-oqish) uchun mashq qilayotgan bo‘lsangiz, fan bu haqda nima deyishini ham o‘qing: periferik ko‘rishning mashq bilan siljimaydigan chegaralari bor.",
          },
        ],
      },
      {
        id: "qizil-qora",
        h2: "Gorbovning qizil-qora jadvali va boshqa variantlar",
        blocks: [
          {
            t: "table",
            head: ["Variant", "Qanday ishlaydi", "Nima qo‘shadi"],
            rows: [
              ["**Harflar**", "Sonlar o‘rniga alifbo", "Yangi qidiruv tartibi"],
              ["**Teskari**", "25 dan 1 gacha", "Oldinga sanash odatini buzadi"],
              ["**Qizil-qora jadval** (Gorbov — Shulte)", "Ikki rangli sonlar: qoralar o‘sish tartibida, qizillar kamayish tartibida, navbatma-navbat", "Diqqatni ikki vazifa orasida almashtirish"],
            ],
          },
          {
            t: "p",
            text: "Gorbovning qizil-qora jadvali oddiysidan ancha qiyin hisoblanadi: boshingizda bir vaqtda ikki hisobni olib borasiz, bu esa o‘zi moslashuvchan diqqat mashqi. Bu variant klassik versiya oson bo‘lib qolgandagina mantiqli.",
          },
        ],
      },
      {
        id: "foydasi",
        h2: "Shulte jadvali nima beradi va nima bermaydi",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Beradi",
              items: ["Jadvalda sonlarni tobora tezroq qidirish", "Diqqat uchun qisqa va halol qizish", "Uyqu va charchoq diqqatga qanday ta’sir qilishini ko‘rish imkoni"],
            },
            bad: {
              title: "Bermaydi (hozirgi ma’lumotlarga ko‘ra)",
              items: ["Xuddi shunday tushunish bilan ancha tez o‘qish", "Jadvaldan tashqarida, kundalik hayotda ko‘proq diqqat"],
            },
          },
          {
            t: "p",
            text: "O‘qish bo‘yicha tadqiqotlar sharhlari bunday ko‘z mashqlari tushunishni yo‘qotmasdan ancha tez o‘qishga o‘rgatmasligini ko‘rsatadi. Miya mashqlari bo‘yicha sharhlar o‘sish asosan mashq qilingan vazifada qolishini topadi. Shuning uchun jadvalni tez o‘qishga yorliq emas, diqqat mashqi deb qabul qiling.",
          },
          {
            t: "cta",
            href: "/aqliy-testlar/stroop-testi",
            title: "Diqqat uchun yana bir mashq",
            text: "Stroop testi: so‘zni emas, siyoh rangini tanlang va avtomatik o‘qish qanday xalaqit berishini kuzating.",
            button: "Testga",
          },
          {
            t: "p",
            text: "Sof tezlikni [reaksiya testi](/aqliy-testlar/reaksiya-testi) bilan o‘lchaysiz.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Shulte jadvali nima?",
        a: "1 dan 25 gacha sonlar tasodifiy tartibda joylashgan kvadrat jadval (klassigi — 5×5). Vazifa ularni o‘sish tartibida imkon qadar tez topib, ko‘rsatish. Diqqat, ko‘rish orqali qidirish va periferik ko‘rishni mashq qilish uchun ishlatiladi.",
      },
      {
        q: "Bu jadval nimani mashq qildiradi?",
        a: "Asosan ko‘rish orqali qidirish va barqaror diqqatni: o‘xshashlari orasidan kerakli sonni tez topishni o‘rganasiz. Ko‘pincha u ko‘rish maydonini kengaytiradi deyishadi, lekin bunga ishonchli dalil yo‘q. Aynan shu vazifani mashq qilyapsiz deyish halolroq.",
      },
      {
        q: "5×5 da qanday vaqt yaxshi?",
        a: "Onlayn versiya uchun umumiy me’yor yo‘q: vaqt qurilma, jadval o‘lchami va bosish usuliga bog‘liq. Dastlabki mashg‘ulotlarda natija odatda tez yaxshilanadi, shuning uchun boshqalarnikiga emas, o‘z rekordingizga qarang.",
      },
      {
        q: "Har kuni qancha mashq qilish kerak?",
        a: "Bir nechta jadval, kuniga taxminan 5 daqiqa yetarli. Qisqa va muntazam mashq bitta uzun mashg‘ulotdan yaxshiroq ishlaydi, charchoq kelganda esa vaqt yaxshilanmay qo‘yadi.",
      },
      {
        q: "Jadval tezroq o‘qishga yordam beradimi?",
        a: "Tez o‘qish kurslari undan ko‘z bir qarashda ko‘proq narsani ilg‘ashi uchun foydalanadi. O‘qish tadqiqotchilari bunga shubha bilan qaraydi: jadvalning o‘zi xuddi shunday tushunish bilan o‘qishni tezlashtirmaydi. Bu diqqat mashqi, tez o‘qishga yorliq emas.",
      },
      {
        q: "Ko‘zni harakatlantirish kerakmi yoki nigohni markazda ushlashmi?",
        a: "Klassik maslahat — nigohni markaziy nuqta yaqinida ushlab, sonlarni periferik ko‘rish bilan qidirish. Erkin qidiruvdan boshlang, tezlik oshganda esa nigohni markazda qotirib ko‘ring.",
      },
      {
        q: "Qizil-qora jadval nima?",
        a: "Ikki rangli sonlar bilan qiyinroq variant (Gorbov — Shulte jadvali). Navbat bilan qora sonlarni o‘sish tartibida, qizillarini kamayish tartibida ko‘rsatasiz, shuning uchun doim ikki vazifa orasida almashib turasiz.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Shulte jadvali har kuni cho‘ntagingizda",
      body: "Brainura ilovasidagi «Shulte jadvali» o‘yini siz bilan birga darajama-daraja o‘sadi, yonida esa xotira, diqqat va mantiq uchun yana 26 ta qisqa o‘yin bor. Reklamasiz.",
    },
    updated: U,
  },
];
