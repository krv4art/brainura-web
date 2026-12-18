// O‘zbekcha maqolalar (18.12.2026): tez o‘qish, xotirani kuchaytirish.
// Yadro — docs/growth/seo/pages/learn/<key>.uz.md. Faktlar va manbalar EN bilan bir xil; o‘zbek tili uchun IReST me’yori yo‘q,
// shuning uchun o‘qish tezligi testi va o‘rtacha tezlik haqidagi maqola yo‘q. Murojaat «siz».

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

export const UZ_ARTICLES: Article[] = [
  // ───────────────────────── Tez o‘qish ─────────────────────────
  {
    key: "speed-reading",
    slug: "tez-oqish",
    name: "Tez o‘qish",
    blurb: "Tez o‘qish ishlaydimi? Fan nima deydi va haqiqatan qanday tezroq o‘qish mumkin.",
    title: "Tez o‘qish: usullar, mashqlar va nima ishlaydi",
    description:
      "Tadqiqotlarga ko‘ra tez o‘qish usullari nima bera oladi va tushunishni yo‘qotmasdan qanday tezroq o‘qish mumkin. Usullar va mashqlar sharhi.",
    h1: "Tez o‘qish: haqiqatan nima ishlaydi",
    cluster: "tez o‘qish · tez o‘qish texnikasi · tez o‘qish sirlari",
    lead:
      "Tez o‘qish va’da qilinganidan kamroq beradi: mashq bilan biroz tezroq o‘qiysiz, lekin bir necha baravar tezroq — faqat tushunish hisobiga. Quyida qisqacha: nega shunday, tadqiqotchilar qaysi usullarni o‘rgangan va tezroq o‘qishga haqiqatan nima yordam beradi.",
    takeaways: [
      "Ko‘zlar satr bo‘ylab sirpanmaydi, balki **sakraydi va to‘xtaydi**; siz to‘xtashlar paytida o‘qiysiz, ular taxminan soniyaning to‘rtdan biri davom etadi.",
      "Faqat kichik oynani aniq ko‘rasiz: qarab turgan nuqtangizdan o‘ngda taxminan **14–15 harf** (ingliz tilida o‘lchangan). Hech qanday mashq uni sezilarli kengaytirmaydi.",
      "Tezlik odatdagidan ancha oshganda **tushunish pasayadi**: 2016-yilgi katta sharhning asosiy xulosasi shu.",
      "Haqiqatan yordam beradigan narsalar oddiy: ko‘p o‘qish, lug‘at va bilimni boyitish, ongli ravishda ko‘z yugurtirib o‘qish va chalg‘ituvchilarni olib tashlash.",
    ],
    sections: [
      {
        id: "qanday-oqiymiz",
        h2: "Biz aslida qanday o‘qiymiz",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ s", label: "nigoh to‘xtashining odatiy davomiyligi: aynan shunda o‘qiysiz" },
              { value: "7–9", label: "harf — ingliz tilida ko‘zning odatiy sakrashi" },
              { value: "14–15", label: "harf — ko‘z o‘ngda aniq ko‘radigan (ingliz tili)" },
            ],
          },
          {
            t: "p",
            text: "Ko‘zlar satr bo‘ylab tez sakrashlar — **sakkadalar** bilan harakatlanadi va **fiksatsiyalarda** to‘xtaydi. Sakrashlar paytida deyarli hech narsa ko‘rmaymiz; to‘xtashlar paytida o‘qiymiz. Tajribali o‘quvchi soniyasiga bir nechta fiksatsiya qiladi.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Ko‘zning satr bo‘ylab harakati sxemasi: fiksatsiyalar nuqta, sakkadalar strelka, bitta qaytish",
            caption: "Matn satridagi fiksatsiyalar (nuqtalar) va sakkadalar (strelkalar). Ba’zan nigoh orqaga qaytadi: bu regressiya.",
            brief: "Схема 16:9: строка узбекского текста (латиница), над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-узбекски: fiksatsiya, sakkada, regressiya.",
          },
          {
            t: "p",
            text: "Har bir fiksatsiyada faqat kichik bir hudud aniq: ingliz tilida o‘lchanganda nuqtadan o‘ngda taxminan 14–15 harf va chapda bir nechta harf. Undan narida so‘zlar tanib bo‘lmas darajada xira. Ko‘zning bu chegarasi kurslarning katta va’dalari devorga urilishining asosiy sababi.",
          },
          {
            t: "callout",
            kind: "note",
            text: "O‘qishdagi ko‘z harakatlarining taxminan 10–15% i **orqaga** qaratilgan. Bu regressiyalar odatda biror narsa tushunilmaganda yuz beradi. Ular tushunish ishining bir qismi; yo‘q qilinishi kerak bo‘lgan yomon odat emas.",
          },
        ],
      },
      {
        id: "usullar",
        h2: "Tez o‘qish texnikasi: fan nima deydi",
        blocks: [
          {
            t: "p",
            text: "2016-yilda o‘qish bo‘yicha yetakchi tadqiqotchilar guruhi kurslarning va’dalarini tadqiqotlar bilan sinchiklab solishtirgan. Eng mashhur usullar quyidagicha ko‘rinadi.",
          },
          {
            t: "table",
            head: ["Usul", "Nimani va’da qiladi", "Tadqiqotlar nima deydi"],
            rows: [
              ["**Barmoq yoki ko‘rsatkich bilan o‘qish**", "Ko‘zlar bir tekis harakatlanadi", "Maromni va diqqatni saqlashga yordam beradi. To‘liq tushunish bilan bir necha baravar tez o‘qishingizga dalil yo‘q."],
              ["**Butun satrni bir qarashda**", "Periferik ko‘rishdan foydalanib, ko‘proq ilg‘ash", "Aniq oyna kichik. Undan tashqaridagi so‘zlarni tanimaysiz: «ko‘rish» — o‘qish emas."],
              ["**Ichki ovozni o‘chirish**", "Subvokalizatsiya sekinlashtiradi", "Ichki ovoz aksincha tushunishga yordam beradi, ayniqsa qiyin matnlarda."],
              ["**So‘zma-so‘z ilovalar** (RSVP)", "Ortiqcha ko‘z harakatlarisiz", "Orqaga qaytish imkonini olib qo‘yadi va qiyin matnlarni tushunish pasayadi."],
              ["**Ko‘z yugurtirib o‘qish**", "Faqat muhimini o‘qish", "Tafsilotlarni tezlikka almashtirayotganingizni bilsangiz, to‘g‘ri strategiya."],
            ],
          },
          {
            t: "compare",
            good: { title: "To‘g‘ri", items: ["Faqat mazmun muhim bo‘lganda ko‘z yugurtirib o‘qish", "Diqqatni sahifada ushlaydigan ko‘rsatkich", "O‘qishdan oldin sarlavhalarga ko‘z tashlash"] },
            bad: { title: "Noto‘g‘ri", items: ["Xuddi shunday tushunish bilan uch baravar tez", "Butun sahifani birdan «ko‘rish»ga mashq qilish", "Ichki ovozni o‘chirish"] },
          },
        ],
      },
      {
        id: "nima-yordam-beradi",
        h2: "Tez o‘qish sirlari: haqiqatan nima yordam beradi",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Ko‘proq va xilma-xil o‘qing", text: "Tajribali o‘quvchilar asosan so‘zlarni bir zumda tanigani uchun tez. Buning sababi esa ular so‘zlarni ko‘p marta ko‘rgan." },
              { title: "Lug‘atingizni boyiting", text: "Har bir notanish so‘z — kichik to‘xtash. To‘xtashlar qancha kam bo‘lsa, o‘qish shuncha ravon." },
              { title: "Mavzu bo‘yicha bilim to‘plang", text: "Tanish mavzuni tezroq o‘qiysiz va yaxshiroq tushunasiz: qayta ishlanadigan yangi narsa kamroq." },
              { title: "Avval ko‘z tashlang", text: "Sarlavhalar, birinchi xatboshi va xulosaga qarang. Matn qayoqqa ketayotganini bilsangiz, u osonroq o‘qiladi." },
              { title: "Ongli ravishda ko‘z yugurtiring", text: "Ko‘p kundalik matnlar uchun ko‘z yugurtirib o‘qish aynan kerakli narsa. Muhimi — shunday qilayotganingizni o‘zingizga halol tan olish." },
              { title: "Chalg‘ituvchilarni olib tashlang", text: "Diqqat qochgani uchun qayta o‘qish har qanday ko‘z usuli bera oladigan foydadan qimmatroq tushadi." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "«Oldin» va «keyin»ni tezlik **va** tushunish bo‘yicha solishtiring: qiyinligi o‘xshash matnlarni oling, vaqtni o‘lchang, daqiqasiga so‘zlarni hisoblang va o‘qiganingizni qisqacha bayon qiling. Bir oylik muntazam o‘qishdan keyin takrorlang.",
          },
        ],
      },
      {
        id: "mashqlar",
        h2: "O‘qish mashqlari: Shulte jadvali va boshqalar",
        blocks: [
          {
            t: "p",
            text: "Shulte jadvali va shunga o‘xshash onlayn mashqlar tezkor o‘qishga oid ko‘plab kurslarda uchraydi. Ular diqqat uchun qiziqarli va o‘lchanadigan qizish, jadvaldagi vaqt esa haqiqatan yaxshilanadi. Lekin ma’lumotlar ular to‘liq tushunish bilan o‘qishni yaxshilashini ko‘rsatmaydi. Shuning uchun mashqning o‘zidan zavq olish uchun mashq qiling.",
          },
          {
            t: "cta",
            href: "/aqliy-testlar/shulte-jadvali",
            title: "Shulte jadvali onlayn",
            text: "1 dan 25 gacha sonlarni tartib bilan imkon qadar tez toping. 3×3 dan 7×7 gacha jadvallar.",
            button: "O‘ynash",
          },
        ],
      },
      {
        id: "afsonalar",
        h2: "Bunday usullar ishlaydimi? Afsonalar va faktlar",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "To‘g‘ri usul bilan daqiqasiga 1 000 so‘z o‘qiysiz va hammasini tushunasiz.", fact: "Tezlik odatdagidan ancha oshganda tushunish pasayadi. Juda yuqori tezlikda bu allaqachon ko‘z yugurtirib o‘qish." },
              { myth: "Satrda orqaga qaytish — yomon odat.", fact: "Regressiyalar odatdagi o‘qishning bir qismi: ular noto‘g‘ri tushunishni tuzatishga yordam beradi." },
              { myth: "So‘zlarni birma-bir ko‘rsatadigan ilova — yaxshiroq o‘qishga eng qisqa yo‘l.", fact: "U orqaga qaytish imkonini olib qo‘yadi va qiyin matnlar yomonroq tushuniladi." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Tez o‘qish nima?", a: "Ancha tez o‘qishni va’da qiladigan usullar to‘plami: ko‘rsatkich, butun satrni o‘qish, subvokalizatsiyani o‘chirish, so‘zlarni birma-bir ko‘rsatish. Kurslar odatdagidan bir necha baravar yuqori tezlikni va’da qiladi." },
      { q: "Tez o‘qish texnikasi ishlaydimi?", a: "Mashq bilan biroz tezroq o‘qish — ha. Xuddi shunday tushunish bilan bir necha baravar tezroq — yo‘q. Tadqiqotlar juda yuqori tezlikda aslida ko‘z yugurtirib o‘qilishini ko‘rsatadi." },
      { q: "Qanday qilib tezroq o‘qish mumkin?", a: "Ko‘proq o‘qing, lug‘at va bilimni boyiting, avval matn tuzilishiga qarang, faqat mazmun muhim bo‘lganda ongli ravishda ko‘z yugurtiring va chalg‘ituvchilarni olib tashlang. Ko‘z usullari kam qo‘shadi." },
      { q: "Tez o‘qish mashqlarining ma’nosi bormi?", a: "Ko‘z mashqlari va Shulte jadvali mashqning o‘zidagi natijani tezlashtiradi. To‘liq tushunish bilan o‘qishni sezilarli tezlashtirishiga ma’lumot yo‘q." },
      { q: "Ichki ovozni o‘chirish kerakmi?", a: "Tadqiqotlar ichki ovoz tushunishga yordam berishini ko‘rsatadi, ayniqsa qiyin matnlarda. Uni bostirgan odam odatda tushunish bilan to‘laydi." },
      { q: "O‘rtacha o‘qish tezligi qancha?", a: "Katta meta-tahlil ingliz tilida ichida o‘qiydigan kattalar uchun daqiqasiga taxminan 238 so‘zni beradi. O‘zbek tili uchun bunday standart me’yor yo‘q, so‘zlar uzunligi esa tillar orasida farq qiladi, shuning uchun natijalaringizni faqat bir xil turdagi matnda solishtiring." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/aqliy-testlar/shulte-jadvali", title: "Shulte jadvali", body: "Diqqat va ko‘rish orqali qidirish uchun onlayn mashq." },
      { href: "/mantiqiy-oyinlar/kozgu-yozuvi", title: "Ko‘zgu yozuvi", body: "Aylantirilgan matnni o‘qing va savolga javob bering." },
      { href: "/maqolalar/ishchi-xotira", title: "Ishchi xotira", body: "Nega uzun jumlalarni ikki marta o‘qishga to‘g‘ri keladi." },
    ],
    published: "2026-12-18",
  },

  // ───────────────────────── Xotirani kuchaytirish ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "xotirani-kuchaytirish",
    name: "Xotirani kuchaytirish",
    blurb: "Tadqiqotlar nimani tasdiqlaydi, aqliy o‘yinlar yordam beradimi va qaysi odatlar yaxshiroq ishlaydi.",
    title: "Xotirani kuchaytirish: haqiqatan nima ishlaydi",
    description:
      "Xotirani kuchaytirish usullari tadqiqotlarga ko‘ra: uyqu, o‘zini sinash, oraliqli takrorlash, harakat. Aqliy o‘yinlar yordam beradimi?",
    h1: "Xotirani kuchaytirish: nima ishlaydi va nima ishlamaydi",
    cluster: "xotirani kuchaytirish · xotirani yaxshilash · xotira mashqlari",
    lead:
      "Xotirani kuchaytirishga eng ko‘p yordam beradigan narsalar: uyqu, qayta o‘qish o‘rniga o‘zini sinash, oraliqli takrorlash va muntazam jismoniy faollik. Aqliy o‘yinlar o‘yinning o‘zidagi natijangizni yaxshilaydi, lekin kundalik xotiraga kam hissa qo‘shadi.",
    takeaways: [
      "**Uyqu** xotirani mustahkamlaydi; kam uxlash diqqat va o‘rganishni aniq yomonlashtiradi.",
      "**O‘zini sinash** (qayta o‘qish emas, eslash) xotiraga qayta-qayta o‘qishdan ko‘proq yordam beradi.",
      "Bir necha kunga taqsimlangan **oraliqli takrorlash** hammasini bir martada yodlashdan yutadi.",
      "**Aerob jismoniy faollik** keksalarda yaxshiroq xotira bilan bog‘liq.",
      "**Aqliy o‘yinlar** o‘yindagi natijani albatta yaxshilaydi, lekin kundalik xotiraga kam foyda beradi: uchta yirik manba bunga qo‘shiladi.",
    ],
    sections: [
      {
        id: "nima-ishlaydi",
        h2: "Xotirani kuchaytirish usullari: nima isbotlangan",
        blocks: [
          {
            t: "table",
            head: ["Odat", "Nega yordam beradi", "Qanday boshlash kerak"],
            rows: [
              ["**Uyqu**", "Xotiraning mustahkamlanishi asosan uxlayotganimizda sodir bo‘ladi; kam uyqu diqqat va o‘rganishni yomonlashtiradi", "Ayniqsa o‘qish kunlaridan oldin muntazam vaqtda uxlang"],
              ["**O‘zini sinash**", "Ma’lumotni xotiradan chiqarish uni qayta o‘qishdan ko‘ra ko‘proq yordam beradi", "O‘qigandan keyin kitobni yoping va eslaganingizni yozing"],
              ["**Oraliqli takrorlash**", "Bir necha kun davomida takrorlash hammasini bir martada qilishdan yaxshiroq ishlaydi", "Bir kundan, bir necha kundan va bir haftadan keyin takrorlang"],
              ["**Jismoniy faollik**", "Aerob faollik keksalarda yaxshiroq xotira va kattaroq gippokamp bilan bog‘liq", "Haftaning deyarli har kuni tez yurish"],
            ],
          },
          {
            t: "p",
            text: "Miyaning uzoq muddatli salomatligi ijtimoiy aloqalar va haqiqatan yangi ko‘nikmalarni — til yoki cholg‘u asbobini o‘rganish bilan ham bog‘liq.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Xotirani tiklasa bo‘ladimi?",
            text: "Unutishning odatda kundalik sabablari bor: kam uyqu, stress, bir vaqtda juda ko‘p ish, faqat ko‘z yugurtirilgan va o‘rganilmagan ma’lumot. Yaxshi yodlamagan narsangizni eslay olmaysiz. Xotirangiz aniq yomonlashganini sezsangiz, shifokor bilan gaplashing.",
          },
        ],
      },
      {
        id: "oyinlar",
        h2: "O‘yinli xotira mashqlari: haqiqatan yordam beradimi?",
        blocks: [
          { t: "p", text: "Xotirani yaxshilash uchun o‘yin o‘ynash kerakmi? Tadqiqotchilar o‘sishning ikki turini farqlaydi. Miya mashqlarining butun tarixi shu farqda." },
          {
            t: "compare",
            good: { title: "Yaqin o‘tkazish: aniq", items: ["Mashq qilingan o‘yinda yaxshiroq natija", "Juda o‘xshash vazifalarda yaxshiroq natija", "Kunlar yoki haftalarda seziladi"] },
            bad: { title: "Uzoq o‘tkazish: ma’lumot kam", items: ["Ismlar va uchrashuvlarni eslab qolish", "Uzun suhbat ipini kuzatish", "Umuman aql va kundalik hayot"] },
          },
          {
            t: "stats",
            items: [
              { value: "11 430", label: "kattalar 6 hafta onlayn mashq qilgan (2010)" },
              { value: "2 832", label: "keksa odam 10 yil kuzatilgan (ACTIVE)" },
              { value: "2016", label: "miya mashqlari ma’lumotlarining katta sharhi" },
            ],
          },
          {
            t: "table",
            head: ["Tadqiqot", "Nima qilingan", "Nima topilgan"],
            rows: [
              ["**Owen va boshq., 2010** (Nature)", "11 430 kattalar olti hafta davomida onlayn xotira, mulohaza va diqqatni mashq qilgan", "Mashq qilingan vazifalarda o‘sish; mashq qilinmagan, hatto o‘xshash testlarda deyarli yo‘q"],
              ["**ACTIVE**, 10 yillik kuzatuv (2014)", "65 yoshdan oshgan 2 832 kishi xotira, mulohaza yoki qayta ishlash tezligi bo‘yicha mashq qilgan", "Mulohaza va tezlikdagi foyda saqlangan; xotira guruhida yo‘qolgan. Barcha guruhlar kundalik hayotda kamroq qiyinchilik haqida xabar bergan (o‘zini baholash)"],
              ["**Simons va boshq., 2016** (sharh)", "Psixologlar miya mashqlari kompaniyalari tayanadigan tadqiqotlarni ko‘rib chiqqan", "Mashq qilingan vazifalarda o‘sish haqida ko‘p, bog‘liq vazifalarda kamroq, kundalik ko‘nikmalarda deyarli hech qanday ma’lumot yo‘q"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "2016-yilda AQSh Federal savdo komissiyasi (FTC) asossiz deb topilgan reklama va’dalari uchun bir miya mashqlari kompaniyasi bilan kelishuvga erishgan. Xotira, baholar yoki qarishni sekinlashtirish haqidagi katta va’dalar — shubha bilan qarash uchun sabab.",
          },
        ],
      },
      {
        id: "besh-daqiqa",
        h2: "Xotirani mashq qildirish: kuniga besh daqiqa",
        blocks: [
          { t: "p", text: "Xotira o‘yinlarini ma’lumotlar qo‘llab-quvvatlaydigan narsalar bilan birlashtiring. Kalit — ko‘p vaqt ajratish emas, muntazamlik: har kuni besh daqiqa dam olish kunidagi bir soatdan ko‘proq beradi, chunki miya mashg‘ulotlar orasida uxlayotganingizda ma’lumotni mustahkamlaydi. Qat’iy vaqtni tanlang, masalan ertalabki choydan keyin yoki uyga qaytishda avtobusda, va odatni allaqachon bor kun tartibiga bog‘lang. Biror kuni o‘tkazib yuborsangiz, ertasiga ikki baravar qilib to‘ldirishga urinmang; shunchaki odatdagidek davom eting. Oddiy kunlik tartib:" },
          {
            t: "steps",
            items: [
              { title: "O‘yin bilan qizish (2 daq)", text: "O‘zingizga yoqqanini tanlang: boshqotirma, «Juftini top» yoki Shulte jadvali." },
              { title: "Haqiqiy narsani eslang (2 daq)", text: "Yozuvlarsiz kechagi uchta fikrni yozing. Bu — o‘zini sinash." },
              { title: "Takrorlashni rejalashtiring (1 daq)", text: "Bir necha kundan keyin nimani takrorlashingizni yozib qo‘ying: oraliqli takrorlash shunday ishlaydi." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Xotirangiz sizni xavotirga solsa",
            text: "O‘yinlar shifokor qabulining o‘rnini bosmaydi. O‘zingiz yoki yaqiningizning xotirasidagi o‘zgarishlar sizni xavotirga solsa, shifokor bilan gaplashing: unda buning uchun tasdiqlangan vositalar bor. «Xotira uchun» dori, vitamin va qo‘shimchalarga ham ehtiyot bo‘ling: va’dalar dalillardan ancha oldinda.",
          },
        ],
      },
      {
        id: "nega-oynash",
        h2: "Unda nega o‘ynash kerak?",
        blocks: [
          { t: "p", text: "Kunlik qisqa o‘yin o‘z-o‘zidan yaxshi odat bo‘lishi mumkin. Faqat uni to‘g‘ri sabablarga ko‘ra tanlash kerak." },
          {
            t: "ul",
            items: [
              "**Besh daqiqa haqiqiy diqqat.** Bildirishnomalarsiz, bitta vazifa.",
              "**Ko‘rinadigan o‘sish.** Mashq qilayotgan narsangizda yaxshilanish quvontiradi va bu o‘sha ko‘nikmadagi haqiqiy o‘sish.",
              "**Kun barometri.** Natija uyqu, stress va kun vaqtiga qarab o‘zgaradi va bu biror narsani aytadi.",
              "**Zavq.** Qiziqarli boshqotirma ijtimoiy tarmoqlarni cheksiz varaqlashdan yaxshiroq.",
            ],
          },
          {
            t: "p",
            text: "Brainura — mashq va ko‘ngilochar ilova: biz o‘yinlar ular asoslangan vazifalarni mashq qildiradi deymiz va ular biror narsani aniqlaydi, davolaydi yoki undan himoya qiladi deb va’da qilmaymiz.",
          },
        ],
      },
    ],
    faq: [
      { q: "Aqliy o‘yinlar xotirani kuchaytirishga yordam beradimi?", a: "Ular o‘yinning o‘zidagi va juda o‘xshash vazifalardagi natijani albatta yaxshilaydi. Kundalik xotirani yaxshilashi haqida ma’lumot deyarli yo‘q." },
      { q: "Xotira va diqqatni qanday yaxshilash mumkin?", a: "Asosan qanday o‘rganib, qanday eslashingiz orqali: yetarlicha uxlang, qayta o‘qish o‘rniga o‘zingizni sinang, oraliq bilan takrorlang, harakat qiling va munosabatlarni asrang. Diqqatga chalg‘ituvchilarni olib tashlash ham yordam beradi. Bularning asosi yolg‘iz o‘yinlardan ancha mustahkam." },
      { q: "Xotirani kuchaytirish uchun nima qilish kerak?", a: "Bir nechta odatni birlashtiring: muntazam uyqu, kun davomida o‘rganganingizni yordamsiz eslash, uni bir necha kundan keyin takrorlash va yurish yoki boshqa aerob faollik. Samara haftama-hafta to‘planadi." },
      { q: "Qisqa muddatli xotirani mashq qildirsa bo‘ladimi?", a: "Kartalar juftini yoki narsalar joyini eslab qolish kabi aniq vazifalarni mashq qilish o‘sha vazifani yaxshilaydi. Kundalik hayotda yutish uchun ongli usullar kerak: ko‘rganingizni nomlash va tasvirlarni ko‘z oldingizga keltirish." },
      { q: "Aqliy o‘yinlarga kuniga qancha vaqt kerak?", a: "Bir necha daqiqa yetarli. Qisqa va muntazam mashg‘ulotni davom ettirish osonroq; uzun mashg‘ulotlar foydadan ko‘ra ko‘proq charchoq keltiradi." },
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
      { href: "/aqliy-testlar/xotira-testi", title: "Xotira testi onlayn", body: "Ikki daqiqada qisqa muddatli va ishchi xotira hajmi." },
      { href: "/maqolalar/ishchi-xotira", title: "Ishchi xotira", body: "Ishchi xotira nima va unga haqiqatan nima yordam beradi." },
      { href: "/mantiqiy-oyinlar/juftini-top", title: "Juftini top o‘yini", body: "Kartalar juftligi — darhol o‘ynash uchun." },
    ],
    published: "2026-12-18",
  },
];
