// O‘zbekcha o‘yin sahifalari (18.12.2026, EN bilan bir xil to‘plam). Yadro — docs/growth/seo/pages/games/<key>.uz.md.
// Mexanika ingliz sahifasidagidek (ilova kodida tekshirilgan). O‘yin nomlari ilovadagidek
// (lib/models/brain_training/exercise_names/uz.dart). Murojaat «siz», qo‘shtirnoq «…».

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-18";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // O‘yin nomi ko‘pincha asosiy kalit so‘z: alt va izohda takrorlanmaydi, qisqa sahifada ortiqcha bo‘lardi.
  alt: "Brainura ilovasidagi o‘yin skrinshoti",
  caption: "O‘yin Brainura ilovasida shunday ko‘rinadi.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять узбекский интерфейс (capture_web.py --lang uz).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Premium o‘yin",
  text: "Premium o‘yinlar Premium obunasiga kiradi.",
};

/** O‘zbekcha test manzillari. */
export const T = {
  memory: "/aqliy-testlar/xotira-testi",
  reaction: "/aqliy-testlar/reaksiya-testi",
  schulte: "/aqliy-testlar/shulte-jadvali",
  stroop: "/aqliy-testlar/stroop-testi",
};

export const UZ_GAMES: LocalizedGame[] = [
  // ───────────────────────── Juftini top ─────────────────────────
  {
    key: "card-match",
    slug: "juftini-top",
    name: "Juftini top",
    blurb: "Kartalarni oching va barcha bir xil juftlarni toping.",
    page: {
      title: "Juftini top o‘yini onlayn: kattalar uchun",
      description:
        "Kattalar uchun «Juftini top» o‘yini: kartalarni eslab qoling, ikkitadan oching va barcha juftlarni toping. 4×4 dan 8×8 gacha maydonlar va maslahatlar.",
      h1: "Juftini top o‘yini onlayn",
      cluster: "juftini top o‘yini · xotira o‘yinlari · kartalar juftligi",
      lead:
        "Hammaga tanish juft topish o‘yini, lekin kattalar uchun: bir necha soniya kartalar ochiq turadi, keyin ularni ikkitadan ochib, barcha juftlarni eng kam xato bilan topasiz. Eng mashhur xotira o‘yinlaridan biri bu sahifada darhol boshlanadi.",
      howToPlay: [
        { title: "Eslab qoling", text: "Raund boshida barcha kartalar bir lahza ko‘rinadi. Iloji boricha ko‘prog‘ini eslab qoling." },
        { title: "Ikkitasini oching", text: "Kartalar yana yopiladi. Bir teginish bilan ikkitasini ochasiz." },
        { title: "Juft yoki ishora", text: "Bir xil bo‘lsa, ochiq qoladi. Bo‘lmasa, yana yopiladi, lekin endi yana ikki joyni bilasiz." },
        { title: "Maydonni tozalang", text: "Barcha juftlarni eng kam xato bilan toping: behuda yurishlar qancha kam bo‘lsa, natija shuncha yaxshi." },
      ],
      sections: [
        {
          id: "darajalar",
          h2: "Juftini top o‘yini: daraja qanday oshadi",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "juft: 4×4 maydondan 8×8 gacha" },
                { value: "3 s → 1 s", label: "yopilishdan oldin eslab qolish uchun" },
                { value: "Bepul", label: "ilovada, reklamasiz" },
              ],
            },
            {
              t: "table",
              head: ["Maydon", "Juftlar", "Nima kerak"],
              rows: [
                ["**4×4**, 1-daraja", "8", "Kartalar oson eslab qolinadi."],
                ["O‘rta maydonlar", "asta-sekin ko‘payadi", "Hammasini noaniq emas, bir nechtasini aniq eslab qolish."],
                ["**8×8**, yuqori darajalar", "32", "Usul: qatorma-qator qarash va ko‘rilgan har bir kartani xotirada saqlash."],
              ],
            },
            {
              t: "p",
              text: "Daraja natijangizga qarab boradi: uddalasangiz — ko‘tariladi, omadsiz kunda — biroz pasayadi. Katta maydonlarda aniq juftni bilsangiz, kartalarni tavakkal ochmang.",
            },
            shot("Juftini top", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "maslahatlar",
          h2: "Kartalar juftligi: ko‘proq qanday eslab qolish mumkin",
          blocks: [
            {
              t: "ul",
              items: [
                "**Kam, lekin aniq.** Kartalar ko‘rinib turganda bitta qator yoki burchakni eslab qoling. Butun maydonni qamrab olmoqchi bo‘lgan odam ko‘pincha hech narsani aniq eslay olmaydi.",
                "**Ko‘rganingizni nomlang.** Ichingizda aytilgan «Mushuk, yuqorida chapda» rasmning o‘zidan ko‘ra yaxshiroq esda qoladi.",
                "**Avval chetlar.** Katta maydonda burchak va chetlar o‘rtadagi kataklardan yaxshiroq eslab qolinadi.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "«Bepul juft» usuli",
              text: "Birorta juftni bilmayapsizmi? Avval hali ko‘rmagan **yangi kartani** oching. U eslab qolgan kartangiz bilan juft bo‘lsa, juft sizniki.",
            },
          ],
        },
        {
          id: "nimani-mashq-qildiradi",
          h2: "Bu xotira o‘yini nimani mashq qildiradi",
          blocks: [
            {
              t: "p",
              text: "O‘yin **ko‘rish ishchi xotirasi**ga — narsa qanday ko‘rinishini va qayerdaligini bir lahza ushlab turishga tayanadi. Har bir behuda yurish juftni topguningizcha eslab qolish kerak bo‘lgan yana bitta karta va joyni qo‘shadi.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Bu o‘yin kundalik xotirani yaxshilaydi.",
                  fact: "Mashq o‘yindagi natijani albatta yaxshilaydi; bu kundalik xotiraga o‘tishiga dalil deyarli yo‘q.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Xotira hajmingiz qancha?",
              text: "Bepul onlayn xotira testini sinab ko‘ring: raqamlar to‘g‘ri va teskari tartibda yoki jadvaldagi ketma-ketlik.",
              button: "Testga",
            },
          ],
        },
      ],
      faq: [
        { q: "Juftini top o‘yini qanday o‘ynaladi?", a: "Barcha kartalar teskari yotadi. Har yurishda ikkitasini ochasiz: bir xil bo‘lsa, juft sizniki; bo‘lmasa, ularni yopib, qayerdaligini eslab qolasiz. Barcha juftlar topilganda o‘yin tugaydi." },
        { q: "Bu o‘yin kattalar va keksalar uchun mos keladimi?", a: "Ha: bu qisqa muddatli ko‘rish xotirasini sinashning oddiy va qiziqarli usuli, katta maydonlar esa tajribali o‘yinchilar uchun ham sinov. O‘yinda o‘sishni kuting; kundalik xotira yaxshilanishi haqidagi va’dalarni tadqiqotlar qo‘llab-quvvatlamaydi." },
        { q: "O‘yinda nechta karta bor?", a: "Brainura ilovasida o‘yin 16 ta karta (8 juft) bilan boshlanadi, eng yuqori darajada esa 64 ta (32 juft) bo‘ladi." },
        { q: "O‘yin bepulmi?", a: "Ha. «Juftini top» — Brainura ilovasidagi 13 ta bepul o‘yindan biri, reklamasiz. Bu sahifada uni to‘g‘ridan-to‘g‘ri onlayn ham o‘ynashingiz mumkin." },
        { q: "Eng yaxshi strategiya qaysi?", a: "Kartalar ko‘rinib turganda bir nechta joyni yaxshilab eslab qoling, taxmin qilishdan oldin yangi kartani oching va bilgan juftlaringizni darhol oling. Katta maydonlarda omaddan ko‘ra usul yutadi." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── 2048 (Sonlarni birlashtir) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-oyini",
    name: "Sonlarni birlashtir",
    blurb: "Plitkalarni suring, bir xil sonlarni qo‘shing va iloji boricha yuqoriga chiqing.",
    page: {
      title: "2048 o‘yini onlayn: qoidalar va strategiya",
      description:
        "2048 o‘yini onlayn: qanday ishlaydi, plitkalar qanday qo‘shiladi va yutish uchun burchak strategiyasi. Taymersiz va reklamasiz «Sonlarni birlashtir».",
      h1: "2048 o‘yini: qoidalar, strategiya, rekordlar",
      cluster: "2048 o‘yini · 2048 onlayn · 2048 strategiyasi",
      lead:
        "Barcha plitkalarni birga surasiz, bir xil sonlar yig‘indisiga qo‘shiladi, maqsad esa maydon to‘lguncha eng katta plitkani olish. 2048 o‘yinining asosiy strategiyasi oddiy: eng katta plitkani burchakda ushlang.",
      howToPlay: [
        { title: "Suring", text: "Strelkalar bilan barcha plitkalarni bir yo‘nalishga birga surasiz." },
        { title: "Qo‘shing", text: "Ikki bir xil plitka tegsa, ikki baravar qiymatli bitta plitkaga aylanadi: 2 + 2 = 4, 4 + 4 = 8 va hokazo." },
        { title: "Yangi plitka", text: "Har bir yurishdan keyin bo‘sh katakda yangi kichik plitka paydo bo‘ladi." },
        { title: "Tobora yuqoriga", text: "Hech bir yurish maydonni o‘zgartirmasa, o‘yin tugaydi. Natija — eng katta plitkangiz." },
      ],
      sections: [
        {
          id: "ballar",
          h2: "Brainura ilovasidagi 2048 o‘yini: ballar va yulduzlar",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "plitka — ★ uchun" },
                { value: "512", label: "plitka — ★★ uchun" },
                { value: "1024", label: "plitka — ★★★ uchun" },
              ],
            },
            {
              t: "p",
              text: "2048 onlayn versiyasi shu sahifada, Brainura ilovasida esa bu o‘yinda darajalar yo‘q: har bir partiya — o‘sha boshqotirma, qiyinlik esa maydonning o‘zida. **Taymer ham, yurishlar chegarasi ham yo‘q**, shuning uchun «Sonlarni birlashtir» — Brainura ilovasining sokin o‘yini. U tez reflekslarni emas, bir necha yurish oldinni o‘ylaydiganlarni taqdirlaydi.",
            },
            shot("Sonlarni birlashtir", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategiya",
          h2: "2048 strategiyasi: qanday yutish mumkin",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Burchak tanlang", text: "Eng katta plitkani o‘sha yerda ushlang. Deyarli barcha yaxshi partiyalar bitta burchak atrofida, katta sonlar bitta chet bo‘ylab quriladi." },
                { title: "Ikki-uch yo‘nalishda o‘ynang", text: "Ba’zan burchakdan chiqishga to‘g‘ri keladi: shu paytda kichik plitka kattasining o‘rnini egallab olishi mumkin." },
                { title: "Chetni to‘la saqlang", text: "Katta plitkalar qatori doim to‘la bo‘lsa, yon tomonga yurishlar tartibni buzmaydi." },
                { title: "Kichik plitkalarni erta qo‘shing", text: "Sochilib yotgan 2 va 4 lar maydonni tez to‘ldiradi va partiyani tugatadi." },
              ],
            },
            {
              t: "compare",
              good: { title: "Qiling", items: ["Chet bo‘ylab kamayib boruvchi qator quring", "Har yurishdan oldin bir qadam oldinni o‘ylang", "Kichik plitkalarni erta tartibga keltiring"] },
              bad: { title: "Qoching", items: ["To‘rt tomonga ham surish", "Katta plitkani burchakdan chiqarish", "Kichik plitkalar to‘planib qolishiga yo‘l qo‘yish"] },
            },
          ],
        },
        {
          id: "misol",
          h2: "Plitkalar qanday qo‘shiladi: misol",
          blocks: [
            {
              t: "table",
              head: ["Yurish", "Maydondagi qator", "Nima bo‘ladi"],
              rows: [
                ["Boshlanish", "2 · 2 · 4 · 8", "Bir qatorda to‘rtta plitka"],
                ["Chapga", "4 · 4 · 8 · —", "Ikkita 2 lik 4 bo‘ladi, qolganlari suriladi"],
                ["Yana chapga", "8 · 8 · — · —", "Ikkita 4 lik 8 bo‘ladi"],
                ["Yana chapga", "16 · — · — · —", "Ikkita 8 lik 16 bo‘ladi"],
              ],
              note: "Bir yurishda plitka faqat bir marta qo‘shiladi, shuning uchun bu zanjir uch yurish oladi.",
            },
          ],
        },
        {
          id: "tarix",
          h2: "2048 qayerdan paydo bo‘lgan",
          blocks: [
            {
              t: "p",
              text: "Plitka qo‘shish o‘yinlari 2014-yilda maqsadi 2048 plitkasi bo‘lgan va avvalgi mobil o‘yindan ilhomlangan ochiq kodli veb-o‘yin tufayli juda mashhur bo‘ldi. Qoidalarni bir necha soniyada o‘rganasiz, rejalashtirish esa kutilmaganda chuqur.",
            },
          ],
        },
      ],
      faq: [
        { q: "«Sonlarni birlashtir» 2048 bilan bir xilmi?", a: "Qoidalari bir xil: suring, bir xil sonlarni qo‘shing va maydon to‘lib qolishiga yo‘l qo‘ymang. Brainura ilovasida esa faqat 2048 uchun emas, 256, 512 va 1024 plitkalari uchun ham yulduz olasiz." },
        { q: "Taymer bormi?", a: "Yo‘q. Taymer ham, yurishlar chegarasi ham yo‘q: har bir yurishni shoshmasdan o‘ylashingiz mumkin." },
        { q: "2048 qanday o‘ynaladi va qanday yutiladi: eng yaxshi strategiya qaysi?", a: "Eng katta plitkani burchakda ushlang, uning cheti bo‘ylab kamayib boruvchi qator quring va uni burchakdan chiqaradigan yurishlardan qoching." },
        { q: "2048 nimani mashq qildiradi?", a: "Bir necha yurish oldinni rejalashtirish va butun maydonni ko‘rishni. Har qanday boshqotirma kabi, foyda asosan o‘yinning o‘zida qoladi: kundalik ko‘nikmalarga foydasi haqida ma’lumot deyarli yo‘q." },
        { q: "O‘yin bepulmi?", a: "Ha, «Sonlarni birlashtir» Brainura ilovasida bepul va reklamasiz. Bu sahifada 2048 ni darhol onlayn o‘ynashingiz mumkin." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagrammalar ─────────────────────────
  {
    key: "anagrams",
    slug: "anagramma",
    name: "Anagrammalar",
    blurb: "Vaqt tugashidan oldin aralash harflardan so‘z tuzing.",
    page: {
      title: "Anagramma o‘yini onlayn: harflardan so‘z tuzish",
      description:
        "Kattalar uchun anagramma o‘yini: vaqt tugashidan oldin aralash harflardan so‘z tuzing. Anagramma nima, o‘zbekcha misollar, darajalar va maslahatlar.",
      h1: "Anagramma: harflardan so‘z tuzing",
      cluster: "anagramma · harflardan so‘z tuzish · anagramma nima",
      lead:
        "Bu — boshqa so‘zning harflarida yashiringan so‘z, ya’ni anagramma. O‘yin oddiy: bir hovuch aralash harf olasiz va vaqt tugashidan oldin ulardan so‘zni topasiz. Raund qisqa, lekin to‘xtash qiyin.",
      howToPlay: [
        { title: "Qarang", text: "Aralash harflarga qarang va ular hosil qiladigan so‘zni qidiring." },
        { title: "Yozing", text: "Javobni kiriting va tasdiqlang." },
        { title: "Yordam", text: "Dastlabki 50 darajada ishora so‘rashingiz mumkin." },
        { title: "Tez", text: "Har bir so‘zning o‘z taymeri bor. Iloji boricha ko‘prog‘ini yeching." },
      ],
      sections: [
        {
          id: "darajalar",
          h2: "Anagramma: o‘yin qanday qiyinlashadi",
          blocks: [
            {
              t: "table",
              head: ["Daraja", "So‘zlar", "Nima o‘zgaradi"],
              rows: [
                ["1–10", "Oson, ko‘p ishlatiladigan", "Har bir so‘zga taxminan bir daqiqa"],
                ["11–30", "O‘rtacha", "Vaqt kamroq"],
                ["31–40", "Qiyin", "Vaqt yanada kamroq"],
                ["41–50", "Qiyin", "So‘zga kirmaydigan **ortiqcha harflar**"],
                ["51+", "Qiyin", "Ortiqcha harflar, **ishorasiz**, eng yuqorida 20 soniyadan kam"],
              ],
            },
            {
              t: "p",
              text: "41-darajadan boshlab ko‘rgan har bir harfingiz ham kerak emas; 51-darajadan boshlab yordam yo‘q. Bularning hammasi xotirjam so‘z o‘yinini vaqtga qarshi lug‘at boyligining haqiqiy sinoviga aylantiradi.",
            },
            shot("Anagrammalar", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "tezroq",
          h2: "Harflardan so‘z tuzish: qanday qilib tezroq",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Qo‘shimchalarni qidiring", text: "Ko‘p o‘zbekcha so‘zlar -lik, -chi, -kor, -zor bilan tugaydi. Ularni ajrating — qisqa o‘zak qoladi." },
                { title: "Birikmalarni birga qo‘ying", text: "SH, CH va NG ko‘pincha bitta tovushni beradi. Harflarini ko‘rsangiz, yonma-yon qo‘yib ko‘ring." },
                { title: "Bo‘g‘inlab o‘ylang", text: "Avval harflarni qisqa bo‘g‘inlarga terib ko‘ring: ka, pa, lak, ta." },
                { title: "Ovoz chiqarib ayting", text: "Yangi tartibda talaffuz qilingan harflar so‘zni ularga tikilib qarashdan tezroq ochadi." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Yechim misoli",
              text: "**LAKAPAK** → oxiriga -LAK ni qo‘yib ko‘ring: …LAK → K, A, P, A qoladi → KAPA- ni sinang → **KAPALAK**.",
            },
          ],
        },
        {
          id: "misollar",
          h2: "O‘zbekcha anagramma misollari",
          blocks: [
            {
              t: "table",
              head: ["So‘z", "Anagramma"],
              rows: [
                ["**ANOR**", "NORA"],
                ["**TOZA**", "AZOT"],
                ["**MOSH**", "SHOM"],
              ],
              note: "Har bir harf aynan bir marta ishlatiladi; faqat tartib o‘zgaradi. Shuning uchun bu so‘zlar o‘yinda yo‘q: ularda ikkita yechim bo‘lib qolardi.",
            },
          ],
        },
        {
          id: "nega",
          h2: "Nega so‘z o‘yinlari miyaga yoqadi",
          blocks: [
            {
              t: "p",
              text: "Bunday boshqotirmani yechish — ya’ni harflarni aralashtirib, yana so‘zga terish — xotiradan so‘zni g‘ayrioddiy yo‘l bilan qidirishga majbur qiladi: ma’nodan so‘zga emas, bir hovuch harfdan unda yashiringan so‘zga. «Topdim!» lahzasini shunchalik yoqimli qiladigan narsa ham shu qidiruv.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Tez-tez o‘ynash harf va so‘z birikmalarini qidirishni tezlashtiradi. Bu yaxshi odat, davolash emas: aqliy o‘yinlar bo‘yicha tadqiqotlarga ko‘ra, o‘sish asosan mashq qilingan vazifada qoladi.",
            },
          ],
        },
      ],
      faq: [
        { q: "Anagramma nima?", a: "Boshqa so‘z yoki iboraning harflarini qayta joylashtirib, har bir harfni bir marta ishlatib hosil qilingan so‘z yoki ibora. «Toza» va «azot», «mosh» va «shom» — anagrammalar." },
        { q: "Vaqt chegarasi bormi?", a: "Ha. Har bir so‘zning o‘z taymeri bor: oson darajalarda taxminan bir daqiqa, yuqorilarida 20 soniyadan kam." },
        { q: "Bu anagramma generatorimi?", a: "Yo‘q, bu o‘yin: so‘zlarni o‘zingiz tuzasiz. Harflardan so‘z tuzib beradigan generator — boshqa vosita." },
        { q: "Anagramma o‘yinini hozir qanday o‘ynasam bo‘ladi?", a: "Shu sahifada: iloji boricha ko‘p so‘z tuzadigan 60 soniyalik versiya." },
        { q: "Anagrammalar bepulmi?", a: "Ha, «Anagrammalar» — Brainura ilovasidagi bepul o‘yinlardan biri, reklamasiz." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "sudoku",
    name: "Sudoku",
    blurb: "Klassik 9×9, diagonal va juft-toq sudoku, reklamasiz.",
    page: {
      title: "Sudoku qanday yechiladi: qoidalar va 3 usul",
      description:
        "Sudoku qanday yechiladi: qoidalar, eng foydali uchta usul va yangi boshlovchilar hamda tajribali o‘yinchilar uchun darajalar. Reklamasiz.",
      h1: "Sudoku qanday yechiladi: qoidalar va uchta usul",
      cluster: "sudoku qoidalari · sudoku nima · sudoku onlayn",
      lead:
        "Qoidalar oddiy: har bir qator, ustun va 3×3 kvadratni 1 dan 9 gacha raqamlar bilan takrorlamasdan to‘ldiring. Tezroq tugatmoqchimisiz? Faqat bitta raqam sig‘adigan kataklardan boshlang, keyin o‘z kvadratida faqat bitta joyi bor raqamlarni qidiring: ko‘pchilik boshqotirmalar shunday yechiladi.",
      howToPlay: [
        { title: "Jadvalni to‘ldiring", text: "Har bir qator, ustun va 3×3 kvadratga — 1 dan 9 gacha raqamlar." },
        { title: "Takrorsiz", text: "Raqam qator, ustun yoki kvadratda takrorlanmasligi kerak." },
        { title: "Qulayingizcha", text: "Avval katak, keyin raqam yoki avval raqam, keyin katak. Raqamlar paneli jadvalning ostida." },
        { title: "Belgilar va bekor qilish", text: "Nomzodlarni belgilang va istalgan yurishni bekor qiling. Noto‘g‘ri raqamlar jadvaldan yo‘qoladi." },
      ],
      sections: [
        {
          id: "usullar",
          h2: "Sudoku qanday yechiladi: arziydigan uchta usul",
          blocks: [
            {
              t: "table",
              head: ["Usul", "Qanday ishlaydi"],
              rows: [
                ["**Yashirin yakka**", "Bitta raqamni kuzating. Agar 7 kvadratda faqat bitta katakka sig‘sa, u o‘sha katakniki, hatto boshqa nomzodlari bo‘lsa ham."],
                ["**Ochiq yakka**", "Katakda faqat bitta mumkin bo‘lgan raqam qolsa, uni yozing."],
                ["**Juftlar**", "Qatordagi ikki katakka faqat bir xil ikki raqam sig‘sa, bu raqamlar qatorning qolgan kataklaridan o‘chiriladi."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Variantlar uchun maslahat",
              text: "Diagonal variantda ikki diagonal — yana ikki «guruh»: ularni ham tekshiring. Juft-toq variantda «juft» yoki «toq» belgisi boshlashdan oldinoq katak nomzodlarini yarmiga qisqartiradi.",
            },
          ],
        },
        {
          id: "oson",
          h2: "Yangi boshlovchilar uchun sudoku qoidalari va darajalar",
          blocks: [
            {
              t: "table",
              head: ["Daraja", "Boshqotirma", "Nima o‘zgaradi"],
              rows: [
                ["1–10", "Klassik", "46 ta berilgan raqam, taymersiz: diqqat bilan qarash yetarli"],
                ["11–30", "Klassik", "Berilgan raqamlar kamroq, vaqt chegarasi paydo bo‘ladi"],
                ["31–50", "**Diagonal variant**", "Ikki asosiy diagonalda ham 1 dan 9 gacha raqamlar bo‘ladi"],
                ["51 dan", "**Juft-toq variant**", "Har bir bo‘sh katak juft yoki toq deb belgilangan"],
                ["Eng yuqorilari", "Aralash", "Rejimlar almashadi, berilgan raqamlar deyarli yigirmatadan oshmaydi"],
              ],
            },
            {
              t: "p",
              text: "Yangi boshlovchi uchun bitta qoida bor: taxmin qilmang. Yozgan har bir raqamingiz biror qoidadan kelib chiqishi kerak, qotib qolsangiz, nomzod belgilari keyingi aniq yurish qayerdaligini ko‘rsatadi. Dastlabki darajalarda usullarni shoshmasdan mashq qilishingiz uchun ataylab taymer yo‘q. Yashirin va ochiq yakkalar odatga aylanganda juftlarga o‘ting: ular bilan qiyin boshqotirmalar ham ochiladi va jadval birorta taxminsiz to‘ladi.",
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "reklama, birorta ham" },
                { value: "1", label: "boshqotirmaga bitta yechim, mantiq bilan topiladi" },
                { value: "Bepul", label: "13 ta bepul o‘yindan biri" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "nima-beradi",
          h2: "Sudoku nima: kundalik hayotda nima beradi",
          blocks: [
            {
              t: "p",
              text: "Bu boshqotirma hisob-kitob emas, faqat mantiq talab qiladi: yozgan har bir raqamingiz — kichik xulosa. Bir necha daqiqa diqqatni jamlashning sokin va o‘ziga tortadigan usuli. Har qanday boshqotirma kabi, foyda asosan o‘yinning o‘zida qoladi; boshqa ko‘nikmalarga o‘tishi isbotlanmagan. Lekin reklamasiz va belgilar bilan sudoku onlayn ilovasini izlasangiz, Brainura aynan shuni taklif qiladi.",
            },
          ],
        },
      ],
      faq: [
        { q: "Sudoku qoidalari qanday?", a: "To‘qqizta 3×3 kvadratga bo‘lingan 9×9 jadval. Har bir qator, ustun va kvadratda 1 dan 9 gacha har bir raqam aynan bir marta bo‘lishi kerak." },
        { q: "Sudokuni qanday tez yechish mumkin?", a: "Avval bitta nomzodli barcha kataklarni to‘ldiring, keyin raqamma-raqam yashirin yakkalarni qidiring. Belgilar nomzodlarni eslab yurishdan, bekor qilish tugmasi esa xato qilish qo‘rquvidan xalos qiladi." },
        { q: "Yangi boshlovchi sudokuni qanday o‘ynaydi?", a: "Ko‘p raqamlari berilgan oson sudokularni tanlang, raqamma-raqam oldinga yuring va taxmin qilmang. Brainura ilovasining dastlabki darajalarida taymer yo‘q, shuning uchun usullarni shoshmasdan o‘rganasiz." },
        { q: "Reklamasiz sudoku ilovasi bormi?", a: "Brainura ilovasida reklama yo‘q. Sudoku yana 12 ta o‘yin kabi bepul; Premium esa 27 ta o‘yinning qolganini ochadi." },
        { q: "Diagonal sudoku nima?", a: "Qator, ustun va kvadratlardan tashqari, 1 dan 9 gacha har bir raqam ikki asosiy diagonalda ham aynan bir marta bo‘lishi kerak bo‘lgan variant." },
        { q: "Har bir sudokuning faqat bitta yechimi bormi?", a: "Ha, har bir boshqotirmaning aynan bitta yechimi bor va u mantiq bilan topiladi." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matematik krossvord (Hisob krossvordi) ─────────────────────────
  {
    key: "math-cross",
    slug: "matematik-krossvord",
    name: "Hisob krossvordi",
    blurb: "Qator va ustunlardagi barcha amallar to‘g‘ri bo‘ladigan qilib sonlarni joylashtiring.",
    page: {
      title: "Matematik krossvord: qoidalar va maslahatlar",
      description:
        "Kattalar uchun matematik krossvord: bankdagi sonlarni barcha amallar to‘g‘ri chiqadigan qilib joylashtiring. Qoidalar, amallar tartibi va darajalar.",
      h1: "Matematik krossvord: qoidalar va maslahatlar",
      cluster: "matematik krossvord · matematik topishmoqlar · sonli boshqotirma",
      lead:
        "Bu krossvord ko‘rinishidagi boshqotirma: har bir qator va ustun — amal, siz esa bankdagi sonlarni bo‘sh kataklarga barcha tengliklar to‘g‘ri bo‘ladigan qilib joylashtirasiz. Bankdagi har bir son aynan bir marta ishlatiladi.",
      howToPlay: [
        { title: "Jadvalga qarang", text: "Har bir qator va ustun — amal." },
        { title: "Son qo‘ying", text: "Bankdagi songa, keyin bo‘sh katakka teging." },
        { title: "Har bir son bir marta", text: "Qo‘yilgan sonni qaytarib olish uchun unga teging. Noto‘g‘ri sonlar bankka qaytadi." },
        { title: "Chapdan o‘ngga", text: "Amallar chapdan o‘ngga va yuqoridan pastga o‘qiladi, ko‘paytirishning ustunligisiz." },
      ],
      sections: [
        {
          id: "misol",
          h2: "Qadamma-qadam yechilgan misol",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Qator: □ + 4 = 9", text: "Faqat bitta son yetishmaydi va u darhol ko‘rinadi: 9 − 4 = **5**." },
                { title: "Ustun: 5 × □ = 15", text: "Kesishmada allaqachon besh bor; bo‘sh katakka **3** tushadi." },
                { title: "Bankni tekshiring", text: "Bankda faqat bitta 3 bo‘lsa, o‘sha katak yechildi va boshqa sonlarga o‘tishingiz mumkin." },
              ],
            },
            { t: "p", text: "Bunday matematik topishmoqlarni jurnallardan bilasiz. Bu matematik krossvordni onlayn o‘ynab bo‘lmaydi: o‘yin Brainura ilovasida, bu yerda esa uni yechish qoidalari va maslahatlari." },
          ],
        },
        {
          id: "nimani-mashq-qildiradi",
          h2: "Kattalar uchun sonli boshqotirmalar: nimani mashq qildiradi",
          blocks: [
            {
              t: "p",
              text: "Hisob kam, kombinatsiya ko‘p: har bir son bir vaqtda ikki amalga — qator va ustunga — mos kelishi kerak. Doim hisoblashdan tekshirishga o‘tasiz va bankdagi qaysi sonlarni ishlatganingizni eslab turishingiz kerak. Maktab mashqlaridan farqli o‘laroq, bu yerdagi mantiq kattalar uchun.",
            },
            {
              t: "compare",
              good: { title: "Nimasi qiziqtiradi", items: ["Faqat hisoblash emas, to‘g‘ri sonni tanlash", "Kesishmalar — ishoralar", "Xato darhol ko‘rinadi: son qaytadi"] },
              bad: { title: "Nimani kutmaslik kerak", items: ["Maktabdagidek uzun hisob-kitob", "Taxmin yordam bermaydi: bank cheklangan", "Yuqori darajalarda oson g‘alaba"] },
            },
          ],
        },
        {
          id: "amallar-tartibi",
          h2: "Ajablantiradigan bitta qoida",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Amallar ustunligisiz",
              text: "Har bir amal aynan yozilgan tartibda hisoblanadi: **3 + 4 × 2 = 14**, chunki 3 + 4 = 7, keyin 7 × 2 = 14.",
            },
            shot("Hisob krossvordi", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "darajalar",
          h2: "Darajalar: qo‘shishdan bo‘lishgacha",
          blocks: [
            {
              t: "table",
              head: ["Daraja", "Amallar"],
              rows: [
                ["1–4", "Qo‘shish"],
                ["5–12", "+ ayirish"],
                ["13–24", "+ ko‘paytirish"],
                ["25 dan", "+ bo‘lish"],
              ],
            },
            { t: "p", text: "Jadval **7 tadan 14 tagacha amal**ga o‘sadi: bo‘sh kataklar ko‘payadi, sonlar kattalashadi va amallar zanjiri uzayadi." },
          ],
        },
        {
          id: "yechish",
          h2: "Matematik krossvordni qanday yechish kerak",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bitta bo‘sh katakdan boshlang", text: "Faqat bitta son yetishmaydigan amalda uni darhol hisoblaysiz." },
                { title: "Bankdan foydalaning", text: "Har bir son bir marta bor. Katakka bankdagi faqat bitta son mos kelsa, uni qo‘ying: endi u boshqa hech qayerga sig‘maydi." },
                { title: "Kesishmalar — kalit", text: "Kesishmadagi son ham qatorga, ham ustunga mos kelishi kerak." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Matematik krossvord nima?", a: "So‘zlar o‘rniga qator va ustunlar amallarni hosil qiladigan jadval. Barcha tengliklar to‘g‘ri bo‘lishi uchun yetishmayotgan sonlarni joylashtirasiz." },
        { q: "Bunday matematik topishmoqlar qanday yechiladi?", a: "Bitta son yetishmaydigan amaldan boshlang va uni bank bilan solishtiring: har bir son bir marta ishlatiladi. Ikki amal kesishmalari mos kelmaydigan nomzodlarni chiqarib tashlashga yordam beradi." },
        { q: "Nega bu yerda 3 + 4 × 2 = 14?", a: "Jadvaldagi har bir amal hech qanday ustunliksiz qat’iy chapdan o‘ngga hisoblanadi: avval 3 + 4 = 7, keyin 7 × 2 = 14." },
        { q: "«Hisob krossvordi» bepulmi?", a: "Bu Premium obunasiga kiradigan Premium o‘yin." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── So‘z guruhlari ─────────────────────────
  {
    key: "word-groups",
    slug: "soz-guruhlari",
    name: "So‘z guruhlari",
    blurb: "Taxtadagi so‘zlarni yashirin guruhlarga ajrating.",
    page: {
      title: "So‘z guruhlari: yashirin guruhlarni topish o‘yini",
      description:
        "Brainura ilovasidagi «So‘z guruhlari» o‘yini: so‘zlarni yashirin guruhlarga ajrating va ko‘p ma’noli so‘zlar tuzog‘idan qoching. Qoidalar va maslahatlar.",
      h1: "So‘z guruhlari: yashirin toifalarni toping",
      cluster: "so‘z guruhlari · so‘z o‘yini · so‘z assotsiatsiyalari",
      lead:
        "Bu so‘z o‘yinida taxtadagi har bir so‘z aynan bitta yashirin guruhga tegishli, sizning vazifangiz esa ularning hammasini topish. Tuzoq shundaki, ba’zi so‘zlar bir vaqtda ikki guruhga mos keladigandek tuyuladi.",
      howToPlay: [
        { title: "Taxtaga qarang", text: "Har bir so‘z bitta yashirin guruhga tegishli." },
        { title: "Guruhni tanlang", text: "Bitta guruhning so‘zlariga teging. Oxirgi so‘zni tanlaganingizda guruh qulflanadi." },
        { title: "Adashdingizmi?", text: "Noto‘g‘ri tanlov qizil yonib-o‘chadi va bekor bo‘ladi." },
        { title: "Yuqori darajalar", text: "Keyinroq guruhsiz so‘zlar, yaqinroq toifalar va taymer paydo bo‘ladi." },
      ],
      sections: [
        {
          id: "qiyinlik",
          h2: "So‘z guruhlari: qiyinlik qayerdan keladi",
          blocks: [
            { t: "p", text: "Bu yerda qiyinlik so‘zlar soni bilan emas, **tuzoqlar** bilan oshadi:" },
            {
              t: "ul",
              items: [
                "Bitta taxtadagi ikki toifaga ishonarli mos keladigan **ikki ma’noli so‘zlar**.",
                "Ma’nosi deyarli ustma-ust tushadigan **yaqin toifalar**.",
                "Hech bir guruhga tegishli bo‘lmagan **ortiqcha so‘zlar**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Ko‘zga tashlanadigan guruh ko‘pincha tuzoq",
              text: "Avval munozarali so‘zlari yo‘q guruhlarni qidiring, jozibalilarini keyinga qoldiring.",
            },
            {
              t: "p",
              text: "Shuning uchun taxtadagi so‘zlar soni darajadan darajaga kam o‘zgaradi, lekin qiyinlik hissi ancha oshadi. Dastlabki darajalarda toifalar aniq va ikki ma’noli so‘zlar deyarli yo‘q. Keyinroq ikki toifa yarim o‘nlab nomzodni bo‘lishishi mumkin va ulardan faqat bittasi haqiqatan mos keladi. Shunda keng lug‘at emas, har bir taxminni tasdiqlashdan oldin tekshirish muhim bo‘ladi.",
            },
            shot("So‘z guruhlari", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "misol",
          h2: "So‘z o‘yini tuzoqlari: misolda",
          blocks: [
            {
              t: "table",
              head: ["So‘z", "Mumkin bo‘lgan guruhlar"],
              rows: [
                ["**OT**", "Hayvon yoki kishi ismi («otingiz nima?»)"],
                ["**YUZ**", "Bet yoki son (100)"],
                ["**TIL**", "Og‘izdagi a’zo yoki o‘zbek, ingliz tili"],
                ["**KO‘K**", "Rang, osmon yoki ko‘kat"],
              ],
              note: "Misol so‘zlar, haqiqiy taxtadan emas: ikki ma’no qanday tuzoqqa aylanishini ko‘rsatadi.",
            },
          ],
        },
        {
          id: "yechish",
          h2: "Taxtani qanday yechish kerak",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bir ma’noli so‘zlarni qidiring", text: "Bitta ma’noli so‘z o‘z toifasini ishonchli ochib beradi." },
                { title: "Ikki ma’nolilarni qidiring", text: "Ikki mavzuga mos keladigan so‘z — tuzoq." },
                { title: "Sanang", text: "Guruhda bitta so‘z ortiqcha bo‘lsa, ulardan biri boshqa joydan." },
                { title: "Eng qiyini — oxirida", text: "Qolgan hamma narsa joyida bo‘lganda, ko‘pincha o‘z-o‘zidan yechiladi." },
              ],
            },
          ],
        },
        {
          id: "til",
          h2: "Har bir til uchun o‘z o‘yini",
          blocks: [
            {
              t: "p",
              text: "Bu o‘yinning yagona to‘g‘ri strategiyasi yo‘q, lekin tartib yordam beradi: avval butun taxtaga ko‘z yugurting, keyin ishonchli guruhlarni, oxirida munozarali so‘zlarni oling. Ko‘ziga birinchi tashlangan so‘zdan boshlagan odam ko‘pincha birinchi yurishdanoq chalkashib qoladi. So‘zlarni nima birlashtirishini ovoz chiqarib aytish ham yordam beradi: «hammasi hayvonlar» yoki «hammasini kalit bilan qulflash mumkin». Nomlangan toifani boshqa so‘zlar bilan tekshirish osonroq va u faqat tegishlidek ko‘rinadigan so‘zlarni fosh qiladi. Qotib qolsangiz, eng kam ko‘zga tashlanadigan guruhni qidiring: ko‘pincha bu maqsadga eng qisqa yo‘l.",
            },
            {
              t: "p",
              text: "So‘z to‘plamlari tarjima emas. Har bir tilning o‘z so‘zlari va toifalari bor, ular alohida tuzilgan, chunki yaxshi tuzoq faqat bitta tilda ishlaydi: so‘z o‘yinlari va ikki ma’nolilik kamdan-kam tarjimadan omon chiqadi. O‘zbekcha to‘plam ko‘p ma’noli o‘zbekcha so‘zlardan tuzilgan.",
            },
          ],
        },
      ],
      faq: [
        { q: "«So‘z guruhlari» qanday so‘z o‘yini?", a: "So‘zlar ma’no bo‘yicha — toifa, mavzu yoki umumiy xususiyat bo‘yicha birlashadigan boshqotirma. Bu yerda taxtadagi so‘zlarni to‘g‘ri guruhlarga ajratasiz." },
        { q: "Nega bitta so‘z ikki guruhga mos keladi?", a: "Bu ataylab qilingan. Ikki toifaga tegishlidek ko‘rinadigan so‘zlar — qiyinlikning asosiy manbai. Lekin faqat bitta taqsimot har bir so‘zni o‘z guruhiga qo‘yadi." },
        { q: "O‘yin bepulmi?", a: "Ha, Brainura ilovasida bepul va reklamasiz." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Og‘zaki hisob (Tezkor hisob) ─────────────────────────
  {
    key: "quick-math",
    slug: "ogzaki-hisob",
    name: "Tezkor hisob",
    blurb: "Vaqtga qarshi og‘zaki hisob: oddiy qo‘shishdan bir necha bosqichli amallargacha.",
    page: {
      title: "Og‘zaki hisob: kattalar uchun mashqlar",
      description:
        "Kattalar uchun og‘zaki hisob: vaqtga qarshi misollar, qo‘shishdan bo‘lishgacha. Darajalar va ichida tezroq hisoblashning usullari.",
      h1: "Og‘zaki hisob: tezkor hisob mashqi",
      cluster: "og‘zaki hisob · og‘zaki hisoblash usullari · tez hisoblash",
      lead:
        "Gap qog‘oz va kalkulyatorsiz, ichida hisoblash haqida. Misol, bir nechta mumkin bo‘lgan javob va taymer olasiz. To‘g‘risini imkon qadar tez tanlang: tezlik qo‘shimcha ball beradi. Og‘zaki hisobni shunday qisqa raundlarda mashq qilasiz.",
      howToPlay: [
        { title: "O‘qing", text: "Misol ekranning yuqorisida chiqadi." },
        { title: "Javobni tanlang", text: "Variantlar orasidan to‘g‘ri javobga teging." },
        { title: "Ikkilanmang", text: "Tezlik har bir to‘g‘ri javob uchun qo‘shimcha ball beradi." },
        { title: "Natija", text: "Raund oxirida aniqlik va ballarni ko‘rasiz." },
      ],
      sections: [
        {
          id: "darajalar",
          h2: "Darajalar: qo‘shishdan bo‘lishgacha",
          blocks: [
            {
              t: "table",
              head: ["Daraja", "Amallar", "Javob variantlari"],
              rows: [
                ["1–10", "Qo‘shish, kichik sonlar", "3–4"],
                ["11–30", "+ ayirish", "daraja bilan ko‘payadi"],
                ["31–40", "+ ko‘paytirish", "daraja bilan ko‘payadi"],
                ["41+", "+ bo‘lish; eng yuqorida 200 gacha sonlar", "6 tagacha"],
              ],
            },
            {
              t: "p",
              text: "Olti variantda taxminiy baho endi yetmaydi. Daraja natijangizga qarab boradi, shuning uchun mashg‘ulot sizni diqqat kerak bo‘ladigan, lekin hali yutish mumkin bo‘lgan nuqtada ushlab turadi.",
            },
            shot("Tezkor hisob", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "usullar",
          h2: "Og‘zaki hisoblash usullari",
          blocks: [
            {
              t: "table",
              head: ["Usul", "Misol"],
              rows: [
                ["**Yaxlitlang va tuzating**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Sonni bo‘laklang**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Avval chamalang**", "Javob tanlashda taxminiy baho ko‘pincha variantlarning ko‘pini birdan chiqarib tashlaydi"],
                ["**Tayanch nuqtalarni yodlang**", "15 gacha kvadratlar va 25 hamda 12 ga karralilar ko‘p misollarni bir zumda yechiladigan qiladi"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Avval aniqlik, keyin tezlik. Tez, lekin noto‘g‘ri javob biroz sekinroq to‘g‘ri javobdan qimmatroq tushadi.",
            },
          ],
        },
        {
          id: "nega",
          h2: "Kattalikda og‘zaki hisob: nega mashq qilish kerak",
          blocks: [
            {
              t: "p",
              text: "Ichida hisoblash — boshqa har qanday ko‘nikma kabi: qisqa va muntazam mashqlar uni tezroq va osonroq qiladi. Kafeda hisobni bo‘lish, do‘konda narxlarni solishtirish yoki ishda raqamlarni tekshirish uchun foydali. Onlayn matematik o‘yin esa mashqni tashlab qo‘ymaslikning qulay usuli, xolos.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Bu mashqni «miya kuchaytirgichi» emas, foydali ko‘nikmani shakllantirish deb qabul qiling: miya mashqlari bo‘yicha tadqiqotlar eng aniq o‘sishni mashq qilingan vazifada topadi. Maktab hisob varaqalari — alohida toifa; bu o‘yin kattalar uchun.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Reaksiyangiz qanchalik tez?",
              text: "Bepul reaksiya testini sinab ko‘ring: maydon yashil bo‘lganda bosing.",
              button: "Testga",
            },
          ],
        },
      ],
      faq: [
        { q: "Kattalar uchun qanday hisob mashqlari mos?", a: "Darajangizga moslashadigan va biroz vaqt bosimini qo‘shadigan mashqlar. Brainura ilovasidagi «Tezkor hisob» ikkalasini ham qiladi, «Hisob krossvordi» esa har bir son ikki amalga mos kelishi kerak bo‘lgan boshqotirmani qo‘shadi." },
        { q: "Qanday amallar bor?", a: "Avval qo‘shish, keyin ayirish (11-darajadan), ko‘paytirish (31-darajadan) va bo‘lish (41-darajadan)." },
        { q: "Og‘zaki hisobni qanday tez o‘rganish mumkin?", a: "Har kuni qisqa mashq va bir nechta usul: yaxlitlab tuzatish, sonlarni bo‘laklash va 15 gacha kvadratlar kabi tayanch nuqtalarni yodlash. Avval aniqlik; tezlik keyin keladi." },
        { q: "«Tezkor hisob» bepulmi?", a: "Ha, bu Brainura ilovasidagi bepul o‘yinlardan biri, reklamasiz." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
