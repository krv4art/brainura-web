// O‘zbekcha o‘yin sahifalari, ikkinchi qism (18.12.2026). Yadro — docs/growth/seo/pages/games/<key>.uz.md. Murojaat «siz».

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./uz-games";

const U = "2026-12-18";

export const UZ_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Shikaku (To‘rtburchaklar) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "To‘rtburchaklar",
    blurb: "Yapon boshqotirmasi Shikaku: jadvalni sonlarga qarab to‘rtburchaklarga bo‘ling.",
    page: {
      title: "Shikaku: boshqotirma qoidalari va maslahatlar",
      description:
        "Shikaku — yapon mantiqiy boshqotirmasi: jadvalni yuzi ichidagi songa teng to‘rtburchaklarga bo‘ling. Qoidalar, maslahatlar va darajalar.",
      h1: "Shikaku: to‘rtburchaklar haqidagi mantiqiy boshqotirma",
      cluster: "shikaku · mantiqiy boshqotirmalar · yapon boshqotirmalari",
      lead:
        "Shikaku — yapon mantiqiy boshqotirmasi: jadvalni shunday to‘rtburchaklarga bo‘lasizki, har birida aynan bitta son bo‘lsin va u to‘rtburchakning yuziga teng bo‘lsin. Faqat kataklarni sanaysiz, qolgani — mantiq. Brainura ilovasida bu o‘yin «To‘rtburchaklar» deb ataladi.",
      howToPlay: [
        { title: "Chizing", text: "To‘rtburchak chizish uchun barmog‘ingizni jadval bo‘ylab suring." },
        { title: "Har bo‘lakka bitta son", text: "Har bir to‘rtburchakda aynan bitta son bo‘ladi." },
        { title: "Yuz = son", text: "Kataklar soni songa teng." },
        { title: "Hammasini to‘ldiring", text: "Butun jadvalni bo‘shliq va ustma-ust tushishlarsiz qoplang. O‘chirish uchun to‘rtburchakka teging." },
      ],
      sections: [
        {
          id: "shakllar",
          h2: "Har bir son qanday to‘rtburchaklarga imkon beradi",
          blocks: [
            {
              t: "table",
              head: ["Son", "Mumkin bo‘lgan to‘rtburchaklar", "Qanday yordam beradi"],
              rows: [
                ["1", "1×1", "Doim bitta katak: darhol chizing"],
                ["4", "1×4, 2×2, 4×1", "Uchta shakl, ko‘pincha faqat bittasi sig‘adi"],
                ["5, 7 (tub)", "1×5, 5×1 · 1×7, 7×1", "Faqat to‘g‘ri yo‘laklar: ko‘pi bilan ikki yo‘nalish"],
                ["6", "1×6, 2×3, 3×2, 6×1", "To‘rtta shakl: qo‘shnilari aniq bo‘lishini kuting"],
              ],
            },
            shot("To‘rtburchaklar", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "yechish",
          h2: "Shikaku qanday yechiladi",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Ko‘rinib turganidan boshlang", text: "1 lar, burchakdagi yoki boshqa sonlar orasiga qisilgan sonlarning ko‘pincha faqat bitta mumkin shakli bor." },
                { title: "Bo‘sh kataklarga qarang", text: "Agar katakka faqat bitta sonning to‘rtburchagi yeta olsa, o‘sha katak uniki. Bu ko‘pincha qiyin boshqotirmalarni ochib yuboradi." },
                { title: "Tub sonlardan foydalaning", text: "5 yoki 7 doim to‘g‘ri yo‘lak: faqat ikki yo‘nalishni tekshirasiz." },
                { title: "Har qadamdan keyin tekshiring", text: "Har bir to‘rtburchak qo‘shnilarining imkoniyatlarini kamaytiradi. Yonidagi qaysi sonlar endi aniq ekanini ko‘ring." },
              ],
            },
          ],
        },
        {
          id: "mantiqiy-boshqotirmalar",
          h2: "Yapon mantiqiy boshqotirmalari: darajalar va kelib chiqishi",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "dastlabki jadvallar, ishoralar ko‘p" },
                { value: "10×10", label: "eng katta jadvallar, ishoralar kam" },
                { value: "1", label: "boshqotirmaga bitta yechim, taxminsiz" },
              ],
            },
            {
              t: "p",
              text: "Jadval 6×6, 7×7 va 8×8 orqali 9×9 va 10×10 gacha o‘sadi. Bu yapon boshqotirmasini o‘sha yerdagi mantiqiy boshqotirmalar jurnallari mashhur qilgan; butun dunyoda u **Shikaku** («kvadratlarga bo‘lish») nomi bilan, Brainura ilovasida esa «To‘rtburchaklar» nomi bilan tanilgan. Shikaku qidirayotgan bo‘lsangiz, ehtiyot bo‘ling: «Naruto» animesidagi Shikaku Nara qahramonining bu boshqotirmaga hech qanday aloqasi yo‘q.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Shikaku qoidalari qanday?", a: "Jadvalni shunday to‘rtburchaklarga bo‘lingki, har birida aynan bitta son bo‘lsin va yuzi shu songa teng bo‘lsin. Har bir katak faqat bitta to‘rtburchakka tegishli." },
        { q: "Taxmin qilishim kerakmi?", a: "Yo‘q. Brainura ilovasidagi har bir boshqotirmaning aynan bitta yechimi bor va u faqat mantiq bilan topiladi." },
        { q: "Qaysi mantiqiy boshqotirmalar unga o‘xshaydi?", a: "Sudoku va kakuro sonli jadval boshqotirmalarining o‘sha oilasidan. Sudoku ham Brainura ilovasida bor." },
        { q: "«To‘rtburchaklar» bepulmi?", a: "Bu Premium obunasiga kiradigan Premium o‘yin." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ko‘zguda chizish ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "kozguda-chizish",
    name: "Ko‘zguda chizish",
    blurb: "Rasmning ikkinchi yarmini o‘qqa nisbatan simmetrik qilib chizing.",
    page: {
      title: "Ko‘zguda chizish: simmetrik yarmini chizing",
      description:
        "Fazoviy tasavvur o‘yini sifatida ko‘zguda chizish: rasmning simmetrik yarmini katakma-katak chizing. Ko‘zgu simmetriyasi, darajalar va maslahatlar.",
      h1: "Ko‘zguda chizish: simmetrik rasmni to‘ldiring",
      cluster: "ko‘zguda chizish · ko‘zgu simmetriyasi · simmetrik rasm",
      lead:
        "O‘yin katakli maydondagi yarim rasm bilan boshlanadi. Ikkinchi yarmini chizing: punktir o‘qqa qo‘yilgan ko‘zgudagi aniq aksini, barmoq bilan, katakma-katak. Bu oson tuyuladi — birinchi burilishgacha.",
      howToPlay: [
        { title: "O‘qdan boshlang", text: "Punktir chiziqdagi boshlang‘ich nuqtaga teging." },
        { title: "Chizing", text: "Barmog‘ingizni suring. Chiziq to‘g‘ri qoladi, yo‘nalishni o‘zgartirganingizda burchak qayd etiladi." },
        { title: "Ehtiyotkorlik bilan tuzating", text: "O‘chirish uchun chizig‘ingiz bo‘ylab orqaga qayting, lekin o‘chirilgan har bir burchak aniqlikni kamaytiradi." },
        { title: "Maqsad", text: "Maqsad doirasiga yeting va yarmingiz qanchalik aniq chiqqanini ko‘ring." },
      ],
      sections: [
        {
          id: "nega-qiyin",
          h2: "Nega ko‘zguda chizish ko‘ringanidan qiyinroq",
          blocks: [
            {
              t: "p",
              text: "Ko‘zgu chap va o‘ngni almashtiradi, yuqori va past esa joyida qoladi. Qo‘l shaklni shunchaki ko‘chirmoqchi bo‘ladi, shuning uchun har bir burilish — kichik qaror: o‘q tomongami yoki teskarisigami? Chiziq o‘qdan qancha uzoqlashsa, masofani yo‘qotish shuncha oson: birinchi burchakdagi bir katak xato maqsadgacha sudralib boradi.",
            },
            {
              t: "table",
              head: ["Daraja", "Chizayotganda nimani ko‘rasiz"],
              rows: [
                ["1–10", "To‘g‘ri yo‘l xira iz sifatida"],
                ["11+", "Hech narsa: ko‘r-ko‘rona chizasiz, yechim maqsadda paydo bo‘ladi"],
                ["Yuqoriroq", "Ko‘proq burchaklar va rasmning alohida qismlari"],
              ],
            },
            shot("Ko‘zguda chizish", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simmetriya",
          h2: "Katakli maydonda ko‘zgu simmetriyasi: qoida uch qatorda",
          blocks: [
            {
              t: "p",
              text: "Ko‘zgu simmetriyasi hamma joyda: kapalak qanotlari, ko‘plab binolarning old tomoni, barglar, o‘z yuzimiz — aslida u hech qachon to‘liq simmetrik emas. Biz uni doim ko‘rganimiz uchun taqlid qilish oson tuyuladi. Miya simmetrik shaklni bir zumda taniydi, lekin uni nuqtama-nuqta qurish — boshqa gap: masofalarni o‘lchab, yo‘nalishlarni xayolan aylantirishingiz kerak. Shuning uchun tajribali rassomlar ham dastlabki darajalarda yo‘nalish va o‘qqacha masofa bir vaqtda o‘zgaradigan diagonal chiziqlarda adashadi.",
            },
            {
              t: "table",
              head: ["Namunada", "Siz chizayotgan yarmida"],
              rows: [
                ["O‘qdan ikki katak chapda", "O‘qdan ikki katak o‘ngda"],
                ["Chiziq yuqoriga va o‘ngga", "Chiziq yuqoriga va chapga"],
                ["Burchak yuqorida", "Burchak o‘sha balandlikda"],
              ],
              note: "O‘qqacha masofa saqlanadi, gorizontal yo‘nalish teskari aylanadi, balandlik o‘zgarmaydi.",
            },
          ],
        },
        {
          id: "maslahatlar",
          h2: "Simmetrik rasm: ikkinchi yarmini qanday aniq chizish mumkin",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Avval ko‘z bilan", text: "Boshlashdan oldin namunaga bir qarash keyin o‘chirishdan qutqaradi." },
                { title: "Chamalamang, kataklarni sanang", text: "Aksning har bir burchagi o‘qdan aslidagidek uzoqlikda." },
                { title: "Burchakdan burchakka", text: "Namunada keyingi burchakni toping, uning joyini aks ettiring va shundan keyingina chiziqni torting." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Bu laboratoriyadagi «ko‘zgu testi» emas",
              text: "Klassik laboratoriya vazifasida shaklni ko‘chirasiz, lekin qo‘lingizni faqat ko‘zguda ko‘rasiz. Bu yerda qo‘lingizni odatdagidek ko‘rasiz va aks etgan yarmini o‘zingiz chizasiz. Uydagi ko‘zgularni bezashga ham aloqasi yo‘q.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Ko‘zguda chizish nimani mashq qildiradi?", a: "Fazoviy tasavvurni: shaklni boshda ushlab, uni aylantirishni. Bu ko‘nikma uchun qiziqarli mashq; miyaga katta foyda haqidagi va’dalarni tadqiqotlar qo‘llab-quvvatlamaydi." },
        { q: "Bu ikki qo‘l bilan bir vaqtda chizish bilan bir xilmi?", a: "Yo‘q. Ikki qo‘l bilan bir vaqtda chizish — muvofiqlashtirish: buning uchun Brainura ilovasida «Sinxron chizish» o‘yini bor. Bu yerda bitta qo‘l simmetrik yarmini chizadi." },
        { q: "Bu ko‘zgu testimi?", a: "Yo‘q. Klassik testda shaklni qo‘lingizga ko‘zgu orqali qarab ko‘chirasiz. Bu yerda qo‘lingizni odatdagidek ko‘rasiz va aks etgan yarmini o‘zingiz chizasiz." },
        { q: "O‘yin bepulmi?", a: "Bu Premium obunasiga kiradigan Premium o‘yin." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Hissiyotlarni tanish (Hissiyotni top) ─────────────────────────
  {
    key: "read-the-face",
    slug: "hissiyotlarni-tanish",
    name: "Hissiyotni top",
    blurb: "Yuzdagi hissiyotni ayting — keng tabassumdan bir lahzalik nafrat ifodasigacha.",
    page: {
      title: "Hissiyotlarni tanish: yuz ifodalari o‘yini",
      description:
        "«Hissiyotni top» o‘yini: yuz ifodalaridan hissiyotlarni tanish — keng tabassumdan nafratgacha — va bir-biriga o‘xshashlarini qanday farqlash.",
      h1: "Hissiyotlarni tanish: yuzdagi hissiyotni ayting",
      cluster: "hissiyotlarni tanish · yuz ifodalari · mikroifodalar",
      lead:
        "Tamoyil oddiy: yuz paydo bo‘ladi va siz u ifodalayotgan hissiyotni aytasiz. Yuqori darajalarda ifoda nozikroq bo‘ladi, soniyaning bir ulushigagina ko‘rinadi yoki faqat ko‘zlar ko‘rinadi. Hissiyotlarni tanishni shunday qisqa raundlarda mashq qilasiz.",
      howToPlay: [
        { title: "Qarang", text: "Yuz paydo bo‘ladi. U ko‘rsatayotgan hissiyotga teging." },
        { title: "Tez javob bering", text: "Javob qancha tez bo‘lsa, o‘sha yuz uchun shuncha ko‘p ball." },
        { title: "Xatodan o‘rganing", text: "Adashdingizmi? Yuz to‘liq ifoda bilan ko‘rsatiladi va to‘g‘ri nom yonadi." },
        { title: "Darajani oshiring", text: "Nozikroq hissiyotlar, o‘xshashroq javoblar. Keyin yuz bir lahzagina chiqadi, ba’zan faqat ko‘zlari ko‘rinadi." },
      ],
      sections: [
        {
          id: "belgilar",
          h2: "Yuz ifodalari va hissiyotlarni tanish: nimaga qarash kerak",
          blocks: [
            {
              t: "table",
              caption: "Nimaga qarash kerak",
              head: ["Hissiyot", "Belgilar"],
              rows: [
                ["**Quvonch** (samimiy)", "Yonoqlar ko‘tariladi, ko‘z atrofida tabassum ajinlari paydo bo‘ladi. Majburiy tabassum ko‘pincha faqat lablarda qoladi."],
                ["**Hayrat**", "Qoshlar yuqoriga ko‘tariladi, ko‘zlar katta ochiladi, jag‘ tushadi."],
                ["**Qo‘rquv**", "Ko‘zlar ham katta ochiq, lekin qoshlar bir-biriga yaqinlashadi va lablar yon tomonga cho‘ziladi."],
                ["**G‘azab**", "Qoshlar pastga tushib, birlashadi, lablar qattiq qisiladi."],
                ["**Jirkanish**", "Burun burishadi, ustki lab ko‘tariladi."],
                ["**Nafrat**", "Faqat bir tomonda: og‘izning bir burchagi taranglashib, ko‘tariladi."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Qo‘rquvmi yoki hayratmi?",
              text: "Ikkalasida ham ko‘zlar katta ochiq. Qoshlarga qarang: yuqoriga ko‘tarilgan — hayrat; chimirilib, birlashgan — qo‘rquv.",
            },
            shot("Hissiyotni top", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "yuzlar",
          h2: "Kod chizgan yuzlar: qanday yaratiladi",
          blocks: [
            {
              t: "p",
              text: "Ilova yuzlarni har bir ifodani hosil qiladigan mushak harakatlaridan o‘zi chizadi — tadqiqotchilar foydalanadigan **Facial Action Coding System (FACS)** asosida. Shu tufayli o‘yin ifoda kuchini aniq belgilay oladi va bitta hissiyotni turli yosh va ko‘rinishdagi yuzlarda ko‘rsata oladi.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "hissiyot: oltita klassik va nafrat" },
                { value: "1", label: "ulardan biri yuzning faqat bir tomonida ko‘rinadi" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Mikroifodalar-chi?",
              text: "Yuqori darajalardagi qisqa yuz harakatlari mikroifodalar deb ataladiganlarga o‘xshaydi. Lekin bu yuzga diqqat mashqi, «yolg‘on detektori» emas: mimikaga qarab kimdir yolg‘on gapirayotganini ishonch bilan ayta olmaysiz.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hissiyotlarni tanishni o‘rgansa bo‘ladimi?", a: "Mashq bilan odamlar bunday vazifalarda yuz ifodalarini tezroq va aniqroq taniydi. Haqiqiy suhbatda kontekst, ovoz va tana tili ham muhim: o‘yinni hamdardlik testi emas, diqqat mashqi deb qabul qiling." },
        { q: "O‘yinda qanday hissiyotlar bor?", a: "Quvonch, qayg‘u, g‘azab, qo‘rquv, hayrat, jirkanish va nafrat — turli kuchda." },
        { q: "Bu emotsional intellekt testimi?", a: "Yo‘q. Emotsional intellekt testlari xulq va munosabatlar haqidagi so‘rovnomalar. «Hissiyotni top» — yuz ifodalarini tanish o‘yini." },
        { q: "O‘yin bepulmi?", a: "Bu Premium obunasiga kiradigan Premium o‘yin. Premium obunasiga yoqimli va yoqimsiz ifodalar haqidagi tezroq o‘yin — «Empat» ham kiradi." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Chiziqni kuzatish (Chiziq bo‘ylab) ─────────────────────────
  {
    key: "line-tracing",
    slug: "chiziq-boylab",
    name: "Chiziq bo‘ylab",
    blurb: "Chigal chiziqlar orasida bitta chiziqni ko‘z bilan kuzatib, u qayerda tugashini toping.",
    page: {
      title: "Chiziqni kuzatish: ko‘z uchun diqqat mashqi",
      description:
        "Chigal chiziqlar orasidan bitta chiziqni faqat ko‘z bilan kuzating va u qayerda tugashini toping. Kattalar uchun diqqat va ko‘rish idroki mashqi.",
      h1: "Chiziqni kuzatish: faqat ko‘z bilan",
      cluster: "chiziqni kuzatish · diqqat mashqlari · ko‘rish idroki",
      lead:
        "Chapda raqamlar, o‘ngda harflar, o‘rtada esa bir-birini kesib o‘tadigan chiziqlar chigali. Hammasi faqat ko‘z bilan: chiziqni kuzatasiz va u tugagan harfga tegasiz. Bu bolalar uchun yozuv mashqi varag‘i emas, kattalar uchun diqqat mashqi: o‘nlab kesishmalar va taymer.",
      howToPlay: [
        { title: "Boshini toping", text: "Chigal ostida raqam paydo bo‘ladi. Uning chizig‘ini chapdan toping." },
        { title: "Ko‘z bilan kuzating", text: "Chiziqni barcha kesishmalar orqali barmoqsiz kuzating." },
        { title: "Oxiriga teging", text: "Chiziq tugagan harfga teging." },
        { title: "Darajani oshiring", text: "Yuqori darajalarda chiziqlar, kesishmalar va halqalar ko‘proq." },
      ],
      sections: [
        {
          id: "kelib-chiqishi",
          h2: "Chiziqni kuzatish: g‘oya qayerdan kelgan",
          blocks: [
            {
              t: "p",
              text: "O‘yin **Groffman Visual Tracing Test**ga — ko‘rish va diqqat tadqiqotlaridagi vazifaga asoslangan: chiziqni chigal orasida barmoq yordamisiz, nigoh bilan kuzatasiz. O‘nlab boshqa chiziqlar ko‘zni tashqariga tortayotganda u bitta yo‘lda qolishi kerak.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Qog‘ozda sinab ko‘ring",
              text: "Qalam bilan iloji boricha ko‘p kesishadigan beshta uzun egri-bugri chiziq chizing, chapga raqamlar, o‘ngga harflar yozing va kimdandir faqat ko‘z bilan 3-chiziq qayerda tugashini aytishini so‘rang. Keyin rollarni almashing. Tez orada o‘tkir burchakli kesishmalar eng qiyini ekani ma’lum bo‘ladi: o‘yinda ham xatolar ko‘pincha aynan o‘sha yerda.",
            },
            {
              t: "p",
              text: "Yuqori darajalarda chiziq deyarli boshlang‘ich nuqtaga qaytadigan halqalar va bir-biriga juda yaqin yuradigan uzun bo‘laklar paydo bo‘ladi. Shunda chiziqning oxirgi yo‘nalishini eslab, har bir kesishmada uni davom ettirish yordam beradi. O‘yinda chiziq hech qachon sababsiz keskin burilmaydi.",
            },
            shot("Chiziq bo‘ylab", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "maslahatlar",
          h2: "Diqqat mashqlari: chiziqni qanday yo‘qotmaslik kerak",
          blocks: [
            {
              t: "ul",
              items: [
                "**Kesishmalarda sekinlang.** Ko‘p xatolar ikki chiziq o‘tkir burchak ostida uchrashgan joyda bo‘ladi. Davom etishdan oldin chizig‘ingiz qayoqqa ketayotganini tekshiring.",
                "**Qo‘lsiz.** Barmoq bilan osonroq, aynan shuning uchun bu o‘yin ko‘z uchun.",
                "**Yo‘lni yo‘qotdingizmi? Qaytadan boshlang.** Chigal o‘rtasida taxmin qilish o‘rniga boshiga qayting.",
              ],
            },
            {
              t: "p",
              text: "Tezlik o‘zi keladi. Dastlabki raundlar sekin, chunki ko‘z har bir kesishmada to‘g‘ri yo‘nalishni tanishni o‘rganadi, lekin bir necha kundan keyin nigoh ishonchliroq siljiydi. Adolatli solishtirish uchun bir vaqtda va bitta qurilmada o‘ynang: kichik telefon ekrani planshetdan qiyinroq, chunki kesishmalar zichroq. Raund oxirida faqat vaqtga emas, xatolar soniga ham qarang: aniqlik tezlikdan muhimroq. «Chiziqni kuzatish»ni qidirsangiz, natijalarning ko‘pi bolalar uchun yozuv mashqlari; bu boshqa narsa.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Faqat ko‘z uchun yana bir mashq",
              text: "Shulte jadvali: 1 dan 25 gacha sonlarni periferik ko‘rish bilan tartib bilan toping.",
              button: "Onlayn sinab ko‘ring",
            },
          ],
        },
      ],
      faq: [
        { q: "Bu diqqat mashqi nimani mashq qildiradi?", a: "Chalg‘ituvchi elementlar orasida yo‘lni kuzatish ko‘zning kuzatuv harakatlari va tanlab diqqatni talab qiladi. Har qanday aqliy o‘yindagidek, o‘sish asosan o‘yinning o‘zida qoladi." },
        { q: "Nega barmoq bilan kuzatmaslik kerak?", a: "Barmoq bilan ancha oson: nigoh chalg‘iganda u joyni saqlab turadi. G‘oya shundaki, yo‘lni faqat nigoh kuzatishi kerak." },
        { q: "Bu bolalar uchun ko‘rish idroki varag‘imi?", a: "Maktabgacha daftarlar boshqa narsani mashq qildiradi. Bu o‘yin kattalar uchun: o‘nlab kesishuvchi chiziqlar, halqalar va taymer." },
        { q: "O‘yin bepulmi?", a: "Ha, bu Brainura ilovasidagi bepul o‘yinlardan biri, reklamasiz." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Rasmli matematik topishmoqlar (Mathmoji) ─────────────────────────
  {
    key: "mathmoji",
    slug: "rasmli-matematik-topishmoqlar",
    name: "Mathmoji",
    blurb: "Rasmli amallar: har bir belgining qiymatini toping va oxirgi qatorni yeching.",
    page: {
      title: "Rasmli matematik topishmoqlar va emoji misollar",
      description:
        "Kattalar uchun rasmli matematik topishmoqlar: har bir belgi yashirgan sonni toping va oxirgi amalni yeching. Javobli misollar.",
      h1: "Rasmli matematik topishmoqlar: «Mathmoji» o‘yini",
      cluster: "rasmli matematik topishmoqlar · emoji topishmoqlar · matematik masalalar",
      lead:
        "Ular shunday ko‘rinadi: sonlar o‘rnida belgilar turgan bir nechta amal. Har bir rasmning qiymatini toping va oxirgi qatorni yeching. Bunday rasmli matematik topishmoqlar ijtimoiy tarmoqlarda tarqaladi; Brainura ilovasida bu o‘yin «Mathmoji» deb ataladi.",
      howToPlay: [
        { title: "Qarang", text: "Har bir belgi aniq bir sonni bildiradi." },
        { title: "Qadamma-qadam yeching", text: "Bitta noma’lumli amaldan boshlang, keyin o‘rniga qo‘ying." },
        { title: "Javob bering", text: "Oxirgi qatorni yechib, to‘g‘ri javobni tanlang." },
      ],
      sections: [
        {
          id: "misol",
          h2: "Rasmli matematik topishmoqlar: yechilgan misol",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Bu yerda faqat bir turdagi belgi bor, demak olma **10** ga teng." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + ikkita banan = 18, demak banan **4** ga teng." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            {
              t: "p",
              text: "Yuqori darajalarda amallar ayyorroq bo‘ladi, lekin tamoyil o‘sha: bitta noma’lumli qatorni topasiz, qiymatini yozib qo‘yasiz va oldinga yurasiz. Oxirgi qatorda sekinlash ham yordam beradi, chunki ko‘pchilik aynan shu yerda adashadi: nigoh belgi yoki rasmlar sonini o‘tkazib yuboradi, qo‘l esa kutilgan javobni allaqachon tanlab bo‘lgan. Ikki soniyalik tekshiruv butun raundni saqlab qoladi.",
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "usul",
          h2: "Emoji topishmoqlar: to‘rt qadamli usul",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Eng oson qatorni toping", text: "Faqat bir turdagi belgi bor yoki ikkitasidan biri allaqachon ma’lum bo‘lgan qator." },
                { title: "Qiymatni yozib qo‘ying", text: "Boshda yoki qog‘ozda: 🍎 = 10. Sezgiga ishonmang." },
                { title: "O‘rniga qo‘ying", text: "Topilgan qiymatni boshqa qatorlarga qo‘ying: endi har birida bitta noma’lum kam." },
                { title: "Oxirgi qatorni qayta o‘qing", text: "Javob tanlashdan oldin belgilarni, rasmlar sonini va aynan nima so‘ralayotganini tekshiring." },
              ],
            },
            {
              t: "p",
              text: "Bu maktabdagi tenglamalar sistemasi bilan bir xil usul, faqat x va y o‘rnida mevalar va hayvonlar turadi. Qadamma-qadam yurgan odam ko‘z bilan chamalaganga qaraganda ancha kam adashadi.",
            },
          ],
        },
        {
          id: "tuzoqlar",
          h2: "Tuzoqlardan qanday qochish kerak",
          blocks: [
            {
              t: "p",
              text: "Noto‘g‘ri javoblar tasodifiy emas: ular odatiy xatolardan kelib chiqadi. Juda oson javobni qayta tekshirishga arziydi:",
            },
            {
              t: "ul",
              items: [
                "**almashgan belgi**: + o‘rnida − ni o‘qish;",
                "**unutilgan takror**: belgini ikki marta o‘rniga bir marta sanash;",
                "**bittaga ko‘p yoki kam** javob;",
                "**ikki belgining almashgan qiymatlari**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Ba’zi boshqotirmalarda savol teskari bo‘ladi: belgining qiymatini yoki amaldagi yetishmayotgan belgini qidirasiz. Avval nima so‘ralayotganini o‘qing, keyin hisoblang.",
            },
          ],
        },
        {
          id: "tarmoqlar",
          h2: "Kattalar uchun matematik masalalar: nega ular bunchalik ko‘p ulashiladi",
          blocks: [
            {
              t: "p",
              text: "Emojili amal hazilga o‘xshaydi, lekin bu haqiqiy algebra: har bir belgi — o‘zgaruvchi, yechim esa maktabdagi o‘sha o‘rniga qo‘yish. Oddiy rasmlar va ayyor oxirgi qator: shuning uchun ular ulashiladi va natijasi muhokama qilinadi.",
            },
            {
              t: "p",
              text: "O‘zingiz tuzmoqchi bo‘lsangiz, oxiridan boshlang: ikki-uch belgining qiymatini tanlang, keyin har biri faqat bitta yangi noma’lum qo‘shadigan qatorlar tuzing. Birinchi qator — eng oddiy; oxirgisi hammasini birlashtiradi. Do‘stlaringizda sinab ko‘ring: ular taxminsiz yecha olsa-yu, baribir bir marta adashsa, topishmog‘ingiz muvozanatli. Sanash oson rasmlarni tanlang, chunki ustma-ust tushgan uchta banan ikkita bo‘lib o‘qilishi mumkin. Va doim faqat bitta javob borligini tekshiring: ikkita to‘g‘ri yechim butun qiziqishni buzadi va izohlarda bahs boshlaydi. Nihoyat, javobni rasm ostiga mayda harf bilan yozing yoki birinchi izohga yashiring, shunda o‘quvchi yechimni ko‘rishdan oldin o‘zi sinab ko‘ra oladi. Yaxshi topishmoq odamni bir lahza to‘xtatadi, ikki marta hisoblatadi va hiylani topganda jilmaytiradi.",
            },
            {
              t: "p",
              text: "Tezroq yechish uchun algebra daftaridagidek har bir topilgan qiymatni hoshiyaga yozib qo‘ying. Javob berishdan oldin oxirgi qatorni ikki marta o‘qing: tuzoq odatda o‘sha yerda yashirinadi — masalan, boshqa vaqtni ko‘rsatayotgan soat, endi juft bo‘lgan poyabzal yoki yarmi kesilgan meva. Amallar tartibini ham unutmang: ko‘paytirish va bo‘lish qo‘shish va ayirishdan oldin bajariladi. Ko‘pchilik eski kalkulyatordagidek chapdan o‘ngga hisoblagani uchun adashadi.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Hisoblashda kuchli bo‘lishim kerakmi?", a: "Yo‘q. Amallar oddiy; qiyinlik diqqat bilan o‘qish va qadamma-qadam mulohaza yuritishda." },
        { q: "Bular bolalar uchun topishmoqlarmi?", a: "Dastlabki darajalarni har kim yecha oladi, lekin keyin kattalar uchun ayyorroq vazifalar keladi: javoblardagi tuzoqlar va teskari savollar." },
        { q: "«Mathmoji» bepulmi?", a: "Bu Premium obunasiga kiradigan Premium o‘yin." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ilon o‘yini (Hisob iloni) ─────────────────────────
  {
    key: "math-snake",
    slug: "ilon-oyini",
    name: "Hisob iloni",
    blurb: "Ilonni to‘g‘ri javobga olib boring: noto‘g‘ri son partiyani tugatadi.",
    page: {
      title: "Matematik ilon o‘yini: «Hisob iloni»",
      description:
        "Matematik ilon o‘yini: ilonni to‘g‘ri javobga olib boring, noto‘g‘ri son partiyani tugatadi. Qoidalar va maslahatlar.",
      h1: "Matematik ilon o‘yini: «Hisob iloni»",
      cluster: "ilon o‘yini · onlayn matematik o‘yinlar · hisob iloni",
      lead:
        "Bir o‘zgarishli klassik ilon o‘yini: maydonda misol bor va ilon to‘g‘ri javobni yeyishi kerak. Noto‘g‘ri sonni tishladingizmi — tamom.",
      howToPlay: [
        { title: "Hisoblang", text: "Bulutchadagi misolni yeching." },
        { title: "Boshqaring", text: "Strelkalar bilan ilonni to‘g‘ri javob tomon olib boring." },
        { title: "Xatosiz", text: "Noto‘g‘ri son partiyani darhol tugatadi." },
        { title: "O‘sing", text: "Har bir to‘g‘ri javob yangi misol va uzunroq ilon olib keladi. Chetlardan narigi tomonga o‘tasiz, lekin o‘z dumingizni tishlay olmaysiz." },
      ],
      sections: [
        {
          id: "ikki-vazifa",
          h2: "Hisob iloni: bir vaqtda ikki vazifa",
          blocks: [
            {
              t: "p",
              text: "Bu o‘yin sizni bir vaqtda hisoblashga va yo‘lni rejalashtirishga majbur qiladi. O‘ylash uchun to‘xtay olmaysiz: ilon tinmay harakatlanadi, shuning uchun javob uni boshqarayotganingizda kelishi kerak. Keyin misollar qiyinlashadi, ilon esa tezlashadi va uzayadi.",
            },
            {
              t: "p",
              text: "Shuning uchun bu yerda ko‘pincha misol emas, yo‘l xato bo‘ladi: javobni qidirayotganda bosh va dum qayerdaligini hamda to‘g‘ri songa qaysi yo‘l hali bo‘shligini bilishingiz kerak. Ichida hisoblash va rejalashtirish bitta diqqat uchun kurashadi. Onlayn matematik o‘yinlar odatda faqat javob tanlashni so‘raydi; bu yerda uni bilish yetarli emas — unga yetib borish ham kerak.",
            },
            {
              t: "p",
              text: "O‘yin sur’ati asta-sekin oshadi. Dastlabki darajalarda avval javobni hisoblab, keyin burilishga vaqt bor, maydon esa deyarli bo‘sh. Keyinroq ishonarli ko‘rinadigan sonlar ko‘payadi, masalan bittaga ko‘p javob yoki noto‘g‘ri amal natijasi, shuning uchun taxminiy baho endi yordam bermaydi. Uzun ilon tobora ko‘p joy egallaydi va har bir burilishni bir necha katak oldindan rejalashtirish kerak.",
            },
            {
              t: "compare",
              good: { title: "Tuzatsa bo‘ladi", items: ["Yomon burilish", "Uzun aylanma yo‘l", "Chetdan o‘tish"] },
              bad: { title: "Partiya tugadi", items: ["Noto‘g‘ri sonni yeyish", "O‘z dumini tishlash"] },
            },
            shot("Hisob iloni", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "maslahatlar",
          h2: "Ilon o‘yini: maslahatlar",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Avval hisoblang, keyin boshqaring", text: "Yomon burilishni tuzatsa bo‘ladi; noto‘g‘ri sonni — yo‘q." },
                { title: "Chetlardan foydalaning", text: "Bir tomondan chiqib, ikkinchisidan kirish ko‘pincha eng qisqa yo‘l." },
                { title: "Dumga qarang", text: "Ilon o‘sganda keyingi misol uchun joy qoladigan qilib buriling." },
              ],
            },
            {
              t: "p",
              text: "Yangi misol paydo bo‘lishi bilan butun maydonni ko‘zdan kechirish yaxshi odat: to‘g‘ri son qayerda, tuzoqlar qayerda va noto‘g‘ri sonlar ustidan o‘tmaydigan eng qisqa yo‘l qaysi. Ilon u tomon yo‘nalmasidan oldin birinchi burilishni rejalashtirgan odam kamdan-kam qamalib qoladi. Ilon o‘yinini qidirib, Google yoki eski Nokia telefonlaridagi «Snake»ni topsangiz, yodda tuting: bu yerda ilon hisoblashi kerak.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Premium o‘yin",
              text: "Premium o‘yinlar Premium obunasiga kiradi. Boshlash uchun yaxshi nuqta — og‘zaki hisob bo‘yicha bepul mashg‘ulot «Tezkor hisob».",
            },
          ],
        },
      ],
      faq: [
        { q: "O‘yinda qanday hisoblar bor?", a: "Partiya davomida qiyinlashib boradigan tez og‘zaki hisob." },
        { q: "Odatdagi ilon o‘yinidan nimasi bilan farq qiladi?", a: "Boshqaruv bir xil, lekin haqiqiy «ovqat» faqat bitta — misolning to‘g‘ri javobi. Boshqa har qanday son partiyani tugatadi, shuning uchun avval hisoblang, keyin boshqaring." },
        { q: "«Hisob iloni» bepulmi?", a: "Bu Premium obunasiga kiradigan Premium o‘yin. Bepul muqobili — «Tezkor hisob»." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ko‘zgu yozuvi (Ko‘zgu o‘qish) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "kozgu-yozuvi",
    name: "Ko‘zgu o‘qish",
    blurb: "Ko‘zguda aks etgan matnni o‘qing va savolga javob bering.",
    page: {
      title: "Ko‘zgu yozuvi: teskari matnni qanday o‘qish kerak",
      description:
        "Ko‘zgudagidek aylantirilgan qisqa matn, keyin savol. Nega bu qiyin, qanday qilib tezroq o‘qish mumkin va Leonardo da Vinchi.",
      h1: "Ko‘zgu yozuvi: ko‘zgudagidek o‘qiladigan matn",
      cluster: "ko‘zgu yozuvi · teskari o‘qish · ko‘zgu o‘qish",
      lead:
        "Ko‘zguda ko‘rgandek aylantirilgan qisqa matn. Bu ko‘zgu yozuvini vaqt tugashidan oldin o‘qing va savolga javob bering. O‘yinning «egizagi» bor — «Teskari o‘qish», unda matn yuqoridan pastga aylantirilgan.",
      howToPlay: [
        { title: "O‘qing", text: "Aylantirilgan matnni diqqat bilan o‘qing. Vaqt darajaga bog‘liq." },
        { title: "Javob bering", text: "O‘qiganingiz haqidagi savolga javob bering." },
        { title: "Darajani oshiring", text: "Yuqori darajalarda ba’zi so‘zlar xiralashadi, harflar yaqinlashadi va matn qiyshayadi." },
      ],
      sections: [
        {
          id: "nega-qiyin",
          h2: "Nega ko‘zgu yozuvini o‘qish qiyin",
          blocks: [
            { t: "p", text: "Tajribali o‘quvchi so‘zlarni bir qarashda butunligicha taniydi. Matn ko‘zgudagidek aylantirilganda bu yorliq yo‘qoladi:" },
            {
              t: "ul",
              items: [
                "**b** va **d**, yoki **p** va **q** kabi harflar bir-biriga aylanadi;",
                "so‘zlarning tanish shakli yo‘qoladi;",
                "ko‘zlar o‘ngdan chapga harakatlanishi kerak.",
              ],
            },
            {
              t: "p",
              text: "Shuning uchun ko‘zgu o‘qish dastlab sekin, teskari o‘qishdagidek: deyarli harfma-harf o‘qiysiz va aylantirilgan shakllar tanish bo‘lgani sari tezlashasiz. Savol matndan keyin kelgani uchun shunchaki ochib o‘qish yetmaydi: diqqat harflarda bo‘lganda mazmunni ham eslab qolish kerak.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Ilovasiz sinab ko‘ring",
              text: "Ismingizni qog‘ozga yozing, yozilgan tomonini deraza yoki ko‘zguga qo‘ying va ko‘zguda ko‘ringanini ovoz chiqarib o‘qing. Keyin uzunroq jumla bilan takrorlang. Odatda birinchi so‘z qiyin bo‘ladi, lekin bir necha soniyadan keyin ko‘z aylantirilgan harflarni ilg‘ay boshlaydi: bu o‘yin aynan shuni mashq qildiradi, faqat uyda.",
            },
            shot("Ko‘zgu o‘qish", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Leonardo da Vinchidan bu o‘yingacha",
          blocks: [
            {
              t: "p",
              text: "Bunday yozuvning eng mashhur ustasi — Leonardo da Vinchi: u daftarlarini o‘ngdan chapga aylantirilgan xat bilan to‘ldirgan.",
            },
            {
              t: "table",
              head: ["O‘yin", "Matn qanday aylantirilgan", "Kirish"],
              rows: [
                ["**Teskari o‘qish**", "Yuqoridan pastga", "Bepul"],
                ["**Shu o‘yin**", "Chapdan o‘ngga ko‘zgu aksi", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Yozishni o‘rganayotgan bolalarda harflarni aylantirish va ko‘zgudagidek yozish normal holat va odatda o‘z-o‘zidan o‘tib ketadi. Xavotirda bo‘lsangiz, mutaxassis (o‘qituvchi, logoped yoki pediatr) bilan gaplashing: bu o‘yin bu haqda hech narsa demaydi.",
            },
          ],
        },
        {
          id: "maslahatlar",
          h2: "Teskari o‘qish va ko‘zgu o‘qish: qanday qilib tezroq",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "O‘ngdan boshlang", text: "Satr boshini toping va ikki-uch so‘zdan iborat bo‘laklab o‘qing." },
                { title: "Ma’noga tayaning", text: "Mavzu aniq bo‘lganda ko‘p so‘zlarni birinchi harfidan taxmin qilasiz." },
                { title: "Orqaga qaytmang", text: "O‘qishda davom eting: savol har bir so‘z haqida emas, mazmun haqida." },
              ],
            },
            {
              t: "cta",
              href: "/maqolalar/tez-oqish",
              title: "Oddiy o‘qish-chi?",
              text: "Fan tez o‘qish haqida nima deydi va mazmunni yo‘qotmasdan haqiqatan qanday tezroq o‘qish mumkin.",
              button: "Maqolani o‘qish",
            },
          ],
        },
      ],
      faq: [
        { q: "Ko‘zgu yozuvi nima?", a: "Harflar va satrlari aylantirilgan yozuv, shuning uchun matn faqat ko‘zguda odatdagidek o‘qiladi. Leonardo da Vinchi o‘z yozuvlarini shunday yozgan." },
        { q: "Ko‘zgu o‘qishni mashq qilishga arziydimi?", a: "Bu avtomatik ko‘nikmani qiyinlashtirishning qiziqarli usuli va mashq bilan tezroq o‘qiysiz. Bu umuman o‘qish yoki fikrlashni yaxshilashiga dalil yo‘q: buni sinov deb qabul qiling." },
        { q: "Bu teskari o‘qish bilan bir xilmi?", a: "Deyarli. Teskari o‘qish odatda so‘zlarni oxiridan o‘qish yoki teskari aylantirilgan matnni anglatadi; bu yerda butun matn ko‘zgudagidek aylantirilgan, shuning uchun harflarning o‘zi ham aylantirilgan." },
        { q: "O‘qish o‘yinlari bepulmi?", a: "«Teskari o‘qish» bepul; bu o‘yin Premium tarifida." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Burdon testi ─────────────────────────
  {
    key: "bourdon-test",
    slug: "burdon-testi",
    name: "Burdon testi",
    blurb: "Burdonning o‘chirish sinovi o‘yin sifatida: jadvaldagi barcha nishonlarni toping va sanang.",
    page: {
      title: "Burdon testi onlayn: diqqat testi o‘yin sifatida",
      description:
        "Diqqat o‘yini sifatida Burdon testi: harflar, raqamlar, zar nuqtalari yoki yulduz turkumlarini sanang. Test kelib chiqishi va xatolardan qochish.",
      h1: "Burdon testi: klassik diqqat testi o‘yin sifatida",
      cluster: "burdon testi · diqqat testi · jamlanish testi",
      lead:
        "O‘yinga aylangan klassik vazifa: Brainura ilovasida bu nishonli, belgilarga to‘la jadval. Jadvalni diqqat bilan ko‘zdan kechiring, nishonning har bir paydo bo‘lishini sanang va vaqt tugashidan oldin to‘g‘ri sonni tanlang.",
      howToPlay: [
        { title: "Nishonga qarang", text: "Jadval tepasida harf, raqam, zar tomoni yoki yulduz turkumi turadi." },
        { title: "Qidiring va sanang", text: "Nishonning jadvaldagi har bir paydo bo‘lishini sanang." },
        { title: "Sonni tanlang", text: "Javoblar orasidan to‘g‘ri jamini tanlang." },
        { title: "Vaqt ketyapti", text: "Vaqt tugashidan oldin javob bering. Yuqori darajalarda jadval zichroq, belgilar o‘xshashroq." },
      ],
      sections: [
        {
          id: "rejimlar",
          h2: "To‘rtta rejim",
          blocks: [
            {
              t: "table",
              head: ["Rejim", "Nimani sanaysiz", "Qiyinlik qayerda"],
              rows: [
                ["**Harflar**", "Bitta nishon harf", "O‘xshash harflar, masalan b va d"],
                ["**Raqamlar**", "Bitta nishon raqam", "O‘xshash raqamlar, masalan 6 va 9"],
                ["**Zarlar**", "Zarning bitta tomoni", "Besh va olti nuqtani bir qarashda ajratish"],
                ["**Yulduz turkumlari**", "Yulduzlar naqshi", "Belgi emas, naqsh"],
              ],
            },
            {
              t: "p",
              text: "Rejimlar tanlanmaydi: ko‘z bitta shaklga o‘rganib qolmasligi uchun darajaga qarab almashadi. Harflar va raqamlar mayda tafsilotlarni ajratishni sinaydi; zarlar va yulduz turkumlari esa naqshni elementlarini birma-bir sanamasdan butunligicha tanish qobiliyatini. Bir rejim boshqalaridan qiyinroq bo‘lsa, bu normal: har kimning o‘z zaif joylari bor.",
            },
            shot("Burdon testi", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "nima",
          h2: "Burdon testi nima",
          blocks: [
            {
              t: "p",
              text: "Bu vazifa XIX asr oxirida harflarni o‘chirish tajribasini tasvirlagan fransuz psixologi **Benjamin Burdon**dan kelib chiqqan. Uning varianti — **o‘chirish testi** — bugun ham psixologiyada barqaror va tanlab diqqat qanchalik mustahkamligini ko‘rish uchun qo‘llaniladi: kishi materialni nishonlarni o‘tkazib yubormasdan va ikki marta sanamasdan qanchalik bir tekis ko‘rib chiqadi.",
            },
            {
              t: "callout",
              kind: "note",
              title: "O‘yin, tekshiruv emas",
              text: "Psixolog qo‘lida bu qat’iy tartib va me’yorlarga ega o‘lchov vositasi. Bu yerda esa kattalar uchun mashq o‘yini: natija hech narsani aniqlamaydi; diqqat muammolarini faqat mutaxassis baholay oladi.",
            },
          ],
        },
        {
          id: "oila",
          h2: "Diqqat testi va uning qarindoshlari: harflardan d2 gacha",
          blocks: [
            {
              t: "p",
              text: "Burdondan keyin ko‘plab o‘xshash vazifalar paydo bo‘ldi. Ularning tuzilishi bir xil: ko‘rib chiqiladigan ko‘p material, o‘xshash belgilar orasida kam nishon va ketayotgan vaqt.",
            },
            {
              t: "table",
              head: ["Vazifa", "Nima qidiriladi"],
              rows: [
                ["**Harflarni o‘chirish**", "Bosilgan harflar qatorlarida bitta yoki ikkita harf"],
                ["**d2 testi**", "Boshqa sondagi chiziqchali d va p lar orasida ikki chiziqchali d harfi"],
                ["**Shu o‘yin**", "O‘chirish o‘rniga sanaladigan harflar, raqamlar, zar tomonlari yoki yulduz turkumlari"],
              ],
              note: "Psixologiyada bu vazifalar qat’iy me’yorlar bilan o‘tkaziladi; o‘yinda — faqat mashq uchun.",
            },
          ],
        },
        {
          id: "xatosiz",
          h2: "Jamlanish testi: xatosiz qanday o‘tish mumkin",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Qat’iy yo‘nalishga amal qiling", text: "O‘qishdagidek qatorma-qator. Jadval bo‘ylab sakrash o‘tkazib yuborilgan va ikki marta sanalgan nishonlarning asosiy sababi." },
                { title: "Yo‘l-yo‘lakay sanang", text: "Ko‘rib chiqayotganda jamini boshda olib boring; uni bir qarashda ko‘rishga urinmang." },
                { title: "O‘xshash belgilarni tekshiring", text: "Ikkinchi tez qarash noto‘g‘ri javobdan arzonroq." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Yana bir klassik diqqat mashqi",
              text: "Stroop testi: so‘zni emas, rangni tanlang va Stroop effektingizni o‘lchang.",
              button: "Onlayn sinab ko‘ring",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "O‘chirish testi nimani o‘lchaydi?", a: "Barqaror va tanlab diqqatni: chalg‘ituvchi belgilar orasida uzoq vaqt va aniq nishonlarni topish qobiliyatini. Bu o‘yin o‘lchash uchun emas, mashq uchun." },
        { q: "Bu psixologlar o‘tkazadigan Burdon testimi?", a: "Yo‘q. Psixologlar aniq tartib va me’yorlarga ega standartlashtirilgan versiyalardan foydalanadi. Bu o‘yin faqat g‘oyasini oladi va kattalar mashqi uchun mo‘ljallangan." },
        { q: "O‘yin bepulmi?", a: "Bu Premium obunasiga kiradigan Premium o‘yin." },
      ],
      updated: U,
    },
  },
];
