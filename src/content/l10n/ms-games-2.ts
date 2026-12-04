// Halaman permainan dalam Bahasa Melayu, bahagian kedua (04.12.2026). Teras — docs/growth/seo/pages/games/<key>.ms.md. Sapaan «anda».

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./ms-games";

const U = "2026-12-04";

export const MS_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Shikaku (Petak Kawasan) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Petak Kawasan",
    blurb: "Teka-teki Jepun Shikaku: bahagikan grid kepada segi empat mengikut nombor.",
    page: {
      title: "Shikaku: peraturan dan petua teka teki logik",
      description:
        "Shikaku ialah teka teki logik dari Jepun: bahagikan grid kepada segi empat yang luasnya sama dengan nombor di dalamnya. Peraturan, petua dan tahap.",
      h1: "Shikaku: teka teki logik dengan segi empat",
      cluster: "Shikaku · teka teki logik · teka teki Jepun",
      lead:
        "Shikaku ialah teka teki logik dari Jepun: anda membahagikan grid kepada segi empat supaya setiap satu mengandungi tepat satu nombor dan nombor itu sama dengan luas segi empat tersebut. Anda hanya mengira petak, selebihnya logik. Dalam aplikasi Brainura, nama permainan ini “Petak Kawasan”.",
      howToPlay: [
        { title: "Lukis", text: "Leret jari merentasi grid untuk melukis segi empat." },
        { title: "Satu nombor setiap bahagian", text: "Setiap segi empat mengandungi tepat satu nombor." },
        { title: "Luas = nombor", text: "Bilangan petak sama dengan nombor itu." },
        { title: "Penuhkan semua", text: "Tutup seluruh grid tanpa ruang kosong dan tanpa bertindih. Sentuh segi empat untuk memadamnya." },
      ],
      sections: [
        {
          id: "bentuk",
          h2: "Segi empat apa yang dibenarkan oleh setiap nombor",
          blocks: [
            {
              t: "table",
              head: ["Nombor", "Segi empat yang mungkin", "Bagaimana ia membantu"],
              rows: [
                ["1", "1×1", "Sentiasa satu petak: lukis terus"],
                ["4", "1×4, 2×2, 4×1", "Tiga bentuk, selalunya hanya satu yang muat"],
                ["5, 7 (nombor perdana)", "1×5, 5×1 · 1×7, 7×1", "Hanya jalur lurus: paling banyak dua arah"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Empat bentuk: tunggu sehingga jiran jelas"],
              ],
            },
            shot("Petak Kawasan", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "penyelesaian",
          h2: "Cara menyelesaikan Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Mula dengan yang jelas", text: "Angka 1, serta nombor di sudut atau yang terhimpit antara nombor lain, selalunya hanya ada satu bentuk yang mungkin." },
                { title: "Lihat petak kosong", text: "Jika hanya segi empat satu nombor boleh sampai ke petak itu, petak itu miliknya. Ini selalunya membuka teka-teki yang sukar." },
                { title: "Guna nombor perdana", text: "5 atau 7 sentiasa jalur lurus: anda menyemak paling banyak dua arah." },
                { title: "Semak selepas setiap langkah", text: "Setiap segi empat mengurangkan pilihan jirannya. Lihat nombor bersebelahan mana yang kini sudah pasti." },
              ],
            },
          ],
        },
        {
          id: "teka-teki-logik",
          h2: "Teka teki logik dari Jepun: tahap dan asal usul",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "grid pertama, banyak petunjuk" },
                { value: "10×10", label: "grid terbesar, kurang petunjuk" },
                { value: "1", label: "penyelesaian setiap teka-teki, tanpa meneka" },
              ],
            },
            {
              t: "p",
              text: "Grid berkembang melalui 6×6, 7×7 dan 8×8 hingga 9×9 dan 10×10. Teka-teki Jepun ini dipopularkan oleh majalah teka teki logik di sana; di seluruh dunia ia dikenali sebagai **Shikaku** (“bahagikan kepada petak”), dalam aplikasi Brainura – “Petak Kawasan”. Jika anda mencari Shikaku, berhati-hati: nama keluarga Shikaku Nara daripada siri anime tiada kaitan dengan teka-teki ini.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Apakah peraturan Shikaku?", a: "Bahagikan grid kepada segi empat supaya setiap satu mengandungi tepat satu nombor dan luasnya sama dengan nombor itu. Setiap petak milik satu segi empat." },
        { q: "Perlukah saya meneka?", a: "Tidak. Setiap teka-teki dalam aplikasi Brainura ada tepat satu penyelesaian dan anda menemuinya dengan logik sahaja." },
        { q: "Permainan logik apa yang serupa?", a: "Sudoku dan kakuro termasuk dalam keluarga teka-teki grid nombor yang sama. Sudoku juga ada dalam aplikasi Brainura." },
        { q: "Adakah “Petak Kawasan” percuma?", a: "Ia permainan Premium yang termasuk dalam langganan Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Lukisan cermin ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "lukisan-cermin",
    name: "Lukisan Cermin",
    blurb: "Lukis separuh lagi gambar secara simetri terhadap paksi.",
    page: {
      title: "Lukisan cermin: lukis separuh yang simetri",
      description:
        "Lukisan cermin sebagai permainan imaginasi ruang: lukis separuh gambar yang simetri petak demi petak. Simetri cermin, tahap dan petua.",
      h1: "Lukisan cermin: lengkapkan gambar simetri",
      cluster: "lukisan cermin · simetri cermin · lukisan simetri",
      lead:
        "Permainan bermula dengan separuh gambar pada grid. Lukis separuh lagi: pantulan tepat dalam cermin yang terletak pada paksi bertitik, dengan jari, petak demi petak.",
      howToPlay: [
        { title: "Mula dari paksi", text: "Sentuh titik permulaan pada garis bertitik." },
        { title: "Lukis", text: "Leret jari. Garisan kekal lurus, dan apabila anda menukar arah, sudut dikunci." },
        { title: "Betulkan dengan berhati-hati", text: "Kembali di sepanjang garisan sendiri untuk memadamnya, tetapi setiap sudut yang dipadam mengurangkan ketepatan." },
        { title: "Sasaran", text: "Sampai ke bulatan sasaran dan lihat setepat mana separuh anda." },
      ],
      sections: [
        {
          id: "kenapa-sukar",
          h2: "Kenapa lukisan cermin lebih sukar daripada yang disangka",
          blocks: [
            {
              t: "p",
              text: "Cermin menukar kiri dan kanan, tetapi atas dan bawah kekal. Tangan mahu sekadar menyalin bentuk, jadi setiap belokan ialah keputusan kecil: ke arah paksi atau menjauhinya? Semakin jauh garisan dari paksi, semakin mudah kehilangan jarak: silap satu petak pada sudut pertama anda bawa hingga ke sasaran.",
            },
            {
              t: "table",
              head: ["Tahap", "Apa yang anda nampak semasa melukis"],
              rows: [
                ["1–10", "Laluan betul sebagai jejak pudar"],
                ["11+", "Tiada apa-apa: anda melukis secara buta, penyelesaian ditunjukkan di sasaran"],
                ["Lebih tinggi", "Lebih banyak sudut dan lebih banyak bahagian gambar yang berasingan"],
              ],
            },
            shot("Lukisan Cermin", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simetri",
          h2: "Simetri cermin pada grid: peraturan dalam tiga baris",
          blocks: [
            {
              t: "p",
              text: "Simetri cermin ada di mana-mana: sayap rama-rama, fasad banyak bangunan, daun, wajah kita sendiri yang sebenarnya tidak pernah simetri sepenuhnya. Kerana kita melihatnya setiap masa, meniru simetri terasa mudah. Otak mengenal bentuk simetri serta-merta, tetapi membinanya titik demi titik ialah cerita lain: anda perlu mengukur jarak dan membalikkan arah dalam kepala. Sebab itu pelukis berpengalaman pun tersilap pada tahap awal dengan garisan condong, di mana arah dan jarak dari paksi berubah serentak.",
            },
            {
              t: "table",
              head: ["Dalam contoh", "Dalam separuh yang anda lukis"],
              rows: [
                ["Dua petak di kiri paksi", "Dua petak di kanan paksi"],
                ["Garisan ke atas dan ke kanan", "Garisan ke atas dan ke kiri"],
                ["Sudut di atas", "Sudut pada ketinggian yang sama"],
              ],
              note: "Jarak dari paksi kekal sama, arah mendatar terbalik, ketinggian tidak berubah.",
            },
          ],
        },
        {
          id: "petua",
          h2: "Lukisan simetri: cara melukis separuh lagi dengan tepat",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Dengan mata dahulu", text: "Sekilas pandang pada contoh sebelum bermula menjimatkan pemadaman kemudian." },
                { title: "Kira petak, jangan anggar", text: "Setiap sudut pantulan sama jauh dari paksi seperti yang asal." },
                { title: "Dari sudut ke sudut", text: "Cari sudut seterusnya dalam contoh, pantulkan kedudukannya dan barulah tarik garisan." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Ini bukan “ujian cermin” makmal",
              text: "Dalam tugasan makmal klasik, anda menyalin bentuk tetapi hanya melihat tangan anda dalam cermin. Di sini anda melihat tangan seperti biasa, dan anda sendiri yang melukis separuh pantulan. Hiasan yang dilukis pada cermin di rumah juga perkara lain.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Apa yang dilatih oleh lukisan cermin?", a: "Imaginasi ruang: menyimpan bentuk dalam kepala dan membalikkannya. Latihan yang menyeronokkan untuk kemahiran ini; janji tentang manfaat besar kepada otak tidak disokong kajian." },
        { q: "Adakah ini sama dengan melukis dengan dua tangan serentak?", a: "Tidak. Melukis dengan dua tangan serentak ialah koordinasi: untuk itu Brainura ada permainan “Lukisan Serentak”. Di sini satu tangan melukis separuh yang simetri." },
        { q: "Adakah ini ujian cermin?", a: "Tidak. Dalam ujian klasik, anda menyalin bentuk dan memerhati tangan dalam cermin. Di sini anda melihat tangan seperti biasa, dan anda sendiri yang melukis separuh pantulan." },
        { q: "Adakah permainan ini percuma?", a: "Ia permainan Premium yang termasuk dalam langganan Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ekspresi muka (Teka Emosi) ─────────────────────────
  {
    key: "read-the-face",
    slug: "ekspresi-muka",
    name: "Teka Emosi",
    blurb: "Namakan emosi pada wajah – dari senyuman lebar hingga kilasan jijik menghina.",
    page: {
      title: "Ekspresi muka: permainan mengenal emosi",
      description:
        "Permainan “Teka Emosi”: mengenal emosi melalui ekspresi muka – dari senyuman lebar hingga rasa menghina – dan cara membezakan yang serupa.",
      h1: "Ekspresi muka: namakan emosi pada wajah",
      cluster: "ekspresi muka · mengenal emosi · ekspresi mikro",
      lead:
        "Prinsipnya mudah: wajah muncul dan anda menamakan emosi yang diluahkan oleh ekspresi muka itu. Pada tahap tinggi, ekspresinya lebih halus, muncul hanya sepecah saat atau hanya mata yang kelihatan. Begini anda berlatih mengenal emosi dalam pusingan pendek.",
      howToPlay: [
        { title: "Lihat", text: "Wajah muncul. Sentuh emosi yang ditunjukkannya." },
        { title: "Jawab dengan pantas", text: "Semakin cepat jawapan, semakin banyak mata untuk wajah itu." },
        { title: "Belajar daripada kesilapan", text: "Tersilap? Wajah ditunjukkan dengan ekspresi penuh dan nama yang betul menyala." },
        { title: "Naik lebih tinggi", text: "Emosi lebih halus, jawapan lebih serupa. Kemudian wajah hanya muncul sekilas, kadang-kadang hanya mata yang kelihatan." },
      ],
      sections: [
        {
          id: "tanda",
          h2: "Ekspresi muka dan mengenal emosi: apa yang perlu dilihat",
          blocks: [
            {
              t: "table",
              caption: "Apa yang perlu dilihat",
              head: ["Emosi", "Tanda"],
              rows: [
                ["**Gembira** (ikhlas)", "Pipi naik, kedutan senyum muncul di sekitar mata. Senyuman sopan selalunya kekal pada bibir sahaja."],
                ["**Terkejut**", "Kening naik melengkung, mata terbuka luas, rahang jatuh."],
                ["**Takut**", "Mata juga luas, tetapi kening ditarik rapat, bibir ditarik ke tepi."],
                ["**Marah**", "Kening turun dan rapat, bibir dikatup kuat."],
                ["**Jijik**", "Hidung berkerut, bibir atas naik."],
                ["**Menghina**", "Sebelah sahaja: satu hujung mulut tegang dan naik."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Takut atau terkejut?",
              text: "Dalam kedua-duanya, mata terbuka luas. Lihat kening: naik melengkung bermaksud terkejut, ditarik rapat – takut.",
            },
            shot("Teka Emosi", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "wajah",
          h2: "Wajah yang dilukis oleh kod: cara ia dihasilkan",
          blocks: [
            {
              t: "p",
              text: "Aplikasi melukis wajah sendiri berdasarkan gerakan otot yang membentuk setiap ekspresi, menggunakan **Sistem Pengekodan Tindakan Muka (FACS)** yang digunakan penyelidik. Dengan itu permainan dapat menetapkan dengan tepat kekuatan ekspresi dan menunjukkan emosi yang sama pada wajah pelbagai usia dan rupa.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emosi: enam klasik dan menghina" },
                { value: "1", label: "daripadanya hanya kelihatan pada sebelah wajah" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Bagaimana dengan ekspresi mikro?",
              text: "Kilasan wajah yang singkat pada tahap tinggi menyerupai apa yang dipanggil ekspresi mikro. Tetapi ini latihan perhatian terhadap wajah, bukan “pengesan bohong”: daripada mimik muka, anda tidak dapat mengatakan dengan pasti sama ada seseorang berbohong.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Bolehkah mengenal emosi dipelajari?", a: "Dengan latihan, orang mengenal ekspresi muka dengan lebih cepat dan tepat dalam tugasan seperti ini. Dalam perbualan sebenar, konteks, suara dan bahasa badan juga penting: anggap permainan ini latihan perhatian, bukan ujian empati." },
        { q: "Emosi apa yang ada dalam permainan?", a: "Gembira, sedih, marah, takut, terkejut, jijik dan menghina, dengan pelbagai kekuatan." },
        { q: "Adakah ini ujian kecerdasan emosi?", a: "Tidak. Ujian kecerdasan emosi ialah soal selidik tentang tingkah laku dan hubungan. “Teka Emosi” ialah permainan mengenal ekspresi muka." },
        { q: "Adakah permainan ini percuma?", a: "Ia permainan Premium yang termasuk dalam langganan Premium. Premium juga merangkumi “Empati” – permainan yang lebih pantas tentang ekspresi menyenangkan dan tidak menyenangkan." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Garisan berselirat ─────────────────────────
  {
    key: "line-tracing",
    slug: "garisan-berselirat",
    name: "Garisan Berselirat",
    blurb: "Ikut satu garisan dengan mata melalui garisan berselirat dan cari di mana ia berakhir.",
    page: {
      title: "Garisan berselirat: latihan tumpuan untuk mata",
      description:
        "Ikut satu garisan melalui garisan berselirat dengan mata sahaja dan cari di mana ia berakhir. Latihan tumpuan dan persepsi visual untuk dewasa.",
      h1: "Garisan berselirat: ikut dengan mata sahaja",
      cluster: "garisan berselirat · latihan tumpuan · persepsi visual",
      lead:
        "Nombor di kiri, huruf di kanan, dan di tengah garisan berselirat yang bersilang. Semuanya dengan mata sahaja: anda mengikut satu garisan dan menyentuh huruf di hujungnya. Ini bukan lembaran latihan prasekolah, tetapi latihan tumpuan untuk dewasa: puluhan persilangan dan pemasa.",
      howToPlay: [
        { title: "Cari permulaan", text: "Satu nombor muncul di bawah gumpalan. Cari garisannya di sebelah kiri." },
        { title: "Ikut dengan mata", text: "Ikut garisan melalui semua persilangan, tanpa jari." },
        { title: "Sentuh hujungnya", text: "Sentuh huruf di mana garisan berakhir." },
        { title: "Naik lebih tinggi", text: "Pada tahap tinggi, lebih banyak garisan, persilangan dan gelung." },
      ],
      sections: [
        {
          id: "asal-usul",
          h2: "Dari mana datangnya idea ini",
          blocks: [
            {
              t: "p",
              text: "Permainan ini berdasarkan **ujian penjejakan visual Groffman** (Groffman Visual Tracing Test) – tugasan daripada kajian penglihatan dan perhatian: anda mengikut garisan dalam gumpalan dengan pandangan, tanpa bantuan jari. Mata mesti kekal pada satu laluan sementara puluhan yang lain menariknya menjauh.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Cuba di atas kertas",
              text: "Dengan pensel, lukis lima garisan panjang yang berliku dan bersilang sekerap mungkin, tulis nombor di kiri dan huruf di kanan, dan minta seseorang menyatakan dengan mata sahaja di mana garisan 3 berakhir. Kemudian bertukar peranan. Cepat jelas bahawa persilangan tajam paling sukar: di situlah juga paling banyak kesilapan dalam permainan.",
            },
            {
              t: "p",
              text: "Pada tahap tinggi, muncul gelung di mana garisan berpatah balik hampir ke tempat ia bermula, serta bahagian panjang yang berjalan rapat bersebelahan. Ketika itu membantu untuk mengingat arah terakhir garisan bergerak dan meneruskan arah yang sama pada setiap persilangan. Dalam permainan, garisan tidak pernah membelok tajam tanpa sebab.",
            },
            shot("Garisan Berselirat", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "petua",
          h2: "Latihan tumpuan: cara tidak kehilangan garisan",
          blocks: [
            {
              t: "ul",
              items: [
                "**Perlahan di persilangan.** Kebanyakan kesilapan berlaku di tempat dua garisan bertemu pada sudut tajam. Sebelum meneruskan, semak ke mana garisan anda pergi.",
                "**Tanpa tangan.** Dengan jari lebih mudah, dan sebab itulah permainan ini untuk mata.",
                "**Laluan hilang? Mula semula.** Kembali ke permulaan dan bukannya meneka di tengah gumpalan.",
              ],
            },
            {
              t: "p",
              text: "Kelajuan datang sendiri. Pusingan pertama perlahan kerana mata belajar mengenal arah yang betul pada setiap persilangan, tetapi selepas beberapa hari pandangan meluncur dengan lebih yakin. Untuk perbandingan yang adil, main pada waktu dan peranti yang sama: skrin telefon kecil lebih sukar daripada tablet kerana persilangannya lebih padat. Di akhir pusingan, lihat bilangan kesilapan, bukan masa sahaja: ketepatan lebih penting daripada kelajuan. Jika anda mencari “ikut garisan”, kebanyakan hasil ialah lembaran tulisan kanak-kanak; ini perkara lain.",
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Satu lagi latihan untuk mata sahaja",
              text: "Jadual Schulte: cari nombor 1–25 mengikut urutan dengan penglihatan periferi.",
              button: "Cuba dalam talian",
            },
          ],
        },
      ],
      faq: [
        { q: "Apa yang dilatih oleh latihan tumpuan ini?", a: "Mengikut laluan di antara unsur yang mengganggu memerlukan gerakan mata mengikut dan perhatian terpilih. Seperti dalam mana-mana permainan minda, kemajuan kebanyakannya kekal dalam permainan itu sendiri." },
        { q: "Kenapa tidak mengikut dengan jari?", a: "Dengan jari jauh lebih mudah: ia memegang tempat apabila mata melayang. Ideanya ialah hanya pandangan yang menjaga laluan." },
        { q: "Adakah ini latihan persepsi visual untuk kanak-kanak?", a: "Buku latihan prasekolah melatih perkara lain. Permainan ini untuk orang dewasa: puluhan garisan bersilang, gelung dan pemasa." },
        { q: "Adakah permainan ini percuma?", a: "Ya, ia salah satu permainan percuma dalam aplikasi Brainura, tanpa iklan." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (teka teki matematik bergambar) ─────────────────────────
  {
    key: "mathmoji",
    slug: "teka-teki-matematik-bergambar",
    name: "Mathmoji",
    blurb: "Operasi dengan gambar: cari nilai setiap simbol dan selesaikan baris terakhir.",
    page: {
      title: "Teka teki matematik bergambar dan teka teki emoji",
      description:
        "Teka teki matematik bergambar untuk dewasa: cari nombor di sebalik setiap simbol dan selesaikan operasi terakhir. Contoh dengan penyelesaian.",
      h1: "Teka teki matematik bergambar: permainan “Mathmoji”",
      cluster: "teka teki matematik bergambar · teka teki emoji · teka teki matematik",
      lead:
        "Rupanya begini: beberapa operasi di mana simbol menggantikan nombor. Cari nilai setiap gambar dan selesaikan baris terakhir. Teka teki matematik bergambar seperti ini tersebar di media sosial; dalam aplikasi Brainura nama permainannya “Mathmoji”.",
      howToPlay: [
        { title: "Lihat", text: "Setiap simbol bermaksud satu nombor tertentu." },
        { title: "Selesaikan langkah demi langkah", text: "Mula dengan operasi yang ada satu yang tidak diketahui, kemudian gantikan." },
        { title: "Jawab", text: "Selesaikan baris terakhir dan pilih jawapan yang betul." },
      ],
      sections: [
        {
          id: "contoh",
          h2: "Teka teki matematik bergambar: contoh dengan penyelesaian",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Hanya ada satu jenis simbol di sini, jadi epal bernilai **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + dua pisang = 18, jadi pisang bernilai **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            {
              t: "p",
              text: "Pada tahap lebih tinggi, operasinya lebih licik, tetapi prinsipnya sama: anda mencari baris dengan satu yang tidak diketahui, mencatat nilainya dan bergerak ke hadapan. Membantu juga untuk perlahan pada baris terakhir, kerana di situlah kebanyakan orang tersilap: pandangan terlepas tanda atau bilangan gambar, dan tangan sudah memilih jawapan yang dijangka. Semakan dua saat menyelamatkan seluruh pusingan.",
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "kaedah",
          h2: "Teka teki emoji: kaedah dalam empat langkah",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Cari baris paling mudah", text: "Baris dengan satu jenis simbol, atau dua yang salah satunya sudah anda tahu." },
                { title: "Catat nilainya", text: "Dalam kepala atau di atas kertas: 🍎 = 10. Jangan bergantung pada gerak hati." },
                { title: "Gantikan", text: "Masukkan nilai yang ditemui ke baris lain: setiap satu kini kurang satu yang tidak diketahui." },
                { title: "Baca baris terakhir sekali lagi", text: "Sebelum memilih jawapan, semak tanda, bilangan simbol dan apa sebenarnya yang ditanya." },
              ],
            },
            {
              t: "p",
              text: "Ini prosedur yang sama seperti sistem persamaan di sekolah, cuma buah-buahan dan haiwan menggantikan x dan y. Sesiapa yang bergerak langkah demi langkah jauh kurang tersilap berbanding yang meneka dengan pandangan.",
            },
          ],
        },
        {
          id: "perangkap",
          h2: "Cara mengelak perangkap",
          blocks: [
            {
              t: "p",
              text: "Jawapan salah bukan rawak: ia datang daripada kesilapan biasa. Jawapan yang terlalu mudah wajar disemak:",
            },
            {
              t: "ul",
              items: [
                "**tanda tertukar**: + dibaca sebagai −;",
                "**ulangan terlupa**: simbol dikira sekali, bukan dua kali;",
                "jawapan yang **lebih atau kurang satu**;",
                "**nilai dua simbol tertukar**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Dalam sesetengah teka-teki, soalannya diterbalikkan: anda mencari nilai simbol atau tanda yang hilang dalam operasi. Baca dahulu apa yang ditanya, kemudian kira.",
            },
          ],
        },
        {
          id: "dikongsi",
          h2: "Teka teki matematik untuk dewasa: kenapa ia banyak dikongsi",
          blocks: [
            {
              t: "p",
              text: "Operasi dengan emoji kelihatan seperti gurauan, tetapi ini algebra sebenar: setiap simbol ialah pemboleh ubah dan penyelesaiannya ialah penggantian yang sama seperti di sekolah. Gambar yang ringkas dan baris terakhir yang licik: sebab itu ia dikongsi semula dan keputusannya diperdebatkan.",
            },
            {
              t: "p",
              text: "Kalau anda mahu mencipta sendiri, mulakan dari belakang: pilih nilai untuk dua atau tiga simbol, kemudian bina baris yang masing-masing hanya menambah satu yang tidak diketahui. Baris pertama paling ringkas, baris terakhir menggabungkan semuanya. Uji pada rakan: jika mereka boleh selesaikan tanpa meneka dan masih tersilap sekali, teka-teki anda seimbang. Pilih gambar yang mudah dikira, kerana tiga pisang yang bertindih mudah dibaca sebagai dua. Dan sentiasa semak bahawa jawapannya hanya satu: dua penyelesaian yang betul merosakkan keseronokan dan mencetuskan pertengkaran di ruang komen. Akhir sekali, tulis jawapan di bawah gambar dalam tulisan kecil atau sembunyikannya di komen pertama, supaya pembaca sempat mencuba sendiri sebelum melihat penyelesaian. Teka-teki yang baik membuatkan orang berhenti seketika, mengira dua kali dan tersenyum apabila menemui helahnya.",
            },
            {
              t: "p",
              text: "Untuk menyelesaikan lebih pantas, tulis setiap nilai yang sudah ditemui di tepi, seperti dalam buku latihan algebra. Baca baris terakhir dua kali sebelum menjawab: di situlah perangkap biasanya bersembunyi, misalnya jam yang menunjukkan waktu lain, kasut yang kini sepasang atau buah yang dipotong separuh. Ingat juga tertib operasi: darab dan bahagi didahulukan sebelum tambah dan tolak. Ramai orang tersalah kerana mengira dari kiri ke kanan seperti di kalkulator lama.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Perlukah saya pandai mengira?", a: "Tidak. Operasinya mudah, kesukarannya terletak pada membaca dengan teliti dan logik langkah demi langkah." },
        { q: "Adakah ini teka-teki untuk kanak-kanak?", a: "Tahap awal boleh diselesaikan sesiapa sahaja, tetapi kemudian datang tugasan lebih licik untuk dewasa: perangkap dalam jawapan dan soalan terbalik." },
        { q: "Adakah “Mathmoji” percuma?", a: "Ia permainan Premium yang termasuk dalam langganan Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Permainan ular (Ular Matematik) ─────────────────────────
  {
    key: "math-snake",
    slug: "permainan-ular",
    name: "Ular Matematik",
    blurb: "Pandu ular ke jawapan yang betul: nombor salah menamatkan permainan.",
    page: {
      title: "Permainan ular dengan matematik: “Ular Matematik”",
      description:
        "Permainan ular dengan matematik: pandu ular ke jawapan yang betul, nombor salah menamatkan permainan. Peraturan dan petua.",
      h1: "Permainan ular dengan matematik: “Ular Matematik”",
      cluster: "permainan ular · permainan matematik online · ular matematik",
      lead:
        "Ular klasik dengan satu perubahan: di atas papan ada operasi dan ular mesti makan jawapan yang betul. Tergigit nombor salah – tamat.",
      howToPlay: [
        { title: "Kira", text: "Selesaikan operasi dalam gelembung." },
        { title: "Pandu", text: "Dengan anak panah, pandu ular ke jawapan yang betul." },
        { title: "Tanpa silap", text: "Nombor salah terus menamatkan permainan." },
        { title: "Membesar", text: "Setiap jawapan betul membawa operasi baharu dan ular yang lebih panjang. Melalui tepi anda sampai ke sisi lain, tetapi tidak boleh menggigit ekor sendiri." },
      ],
      sections: [
        {
          id: "dua-tugasan",
          h2: "Ular Matematik: dua tugasan serentak",
          blocks: [
            {
              t: "p",
              text: "Permainan ini memaksa anda mengira dan merancang laluan serentak. Anda tidak boleh berhenti untuk berfikir: ular sentiasa bergerak, jadi jawapan mesti datang sambil memandu. Kemudian operasi lebih sukar, manakala ular lebih pantas dan panjang.",
            },
            {
              t: "p",
              text: "Sebab itu di sini yang lebih kerap gagal ialah laluan, bukan operasi: ketika mencari jawapan, anda perlu tahu di mana kepala dan ekor serta laluan mana ke nombor yang betul masih kosong. Mengira dalam kepala dan merancang berebut perhatian yang sama. Permainan matematik online biasanya hanya meminta anda memilih jawapan, tetapi di sini tahu jawapan tidak cukup: anda juga perlu sampai ke situ.",
            },
            {
              t: "p",
              text: "Kelajuan permainan meningkat secara beransur-ansur. Pada tahap awal ada masa untuk mengira jawapan dahulu dan baru membelok, dan papan hampir kosong. Kemudian lebih banyak nombor yang kelihatan munasabah muncul, contohnya jawapan yang lebih satu atau hasil operasi yang salah, jadi anggaran kasar tidak lagi membantu. Ular yang panjang mengambil semakin banyak ruang dan setiap belokan perlu dirancang beberapa petak ke depan.",
            },
            {
              t: "compare",
              good: { title: "Boleh diperbaiki", items: ["Belokan yang buruk", "Pusingan panjang", "Melintas melalui tepi"] },
              bad: { title: "Tamat permainan", items: ["Memakan nombor yang salah", "Menggigit ekor sendiri"] },
            },
            shot("Ular Matematik", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "petua",
          h2: "Permainan ular: petua",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Kira dahulu, kemudian pandu", text: "Belokan buruk boleh diperbaiki, nombor salah tidak." },
                { title: "Guna tepi", text: "Keluar dari satu sisi dan masuk dari sisi lain selalunya laluan terpendek." },
                { title: "Jaga ekor", text: "Apabila ular membesar, belok supaya ada ruang untuk operasi seterusnya." },
              ],
            },
            {
              t: "p",
              text: "Tabiat yang baik ialah meninjau seluruh papan sebaik operasi baharu muncul: di mana nombor yang betul, di mana perangkap dan apakah laluan terpendek tanpa melalui nombor salah. Sesiapa yang merancang belokan pertama sebelum ular mula bergerak ke arahnya jarang terperangkap. Jika anda mencari permainan ular dan menemui ular tangga atau Snake klasik di telefon Nokia, ingat: di sini ular perlu mengira.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Permainan Premium",
              text: "Permainan Premium termasuk dalam langganan Premium. Permulaan yang baik ialah “Kira Pantas”, latihan congak percuma.",
            },
          ],
        },
      ],
      faq: [
        { q: "Pengiraan apa yang ada dalam permainan?", a: "Congak pantas yang menjadi lebih sukar sepanjang permainan." },
        { q: "Apa bezanya dengan ular biasa?", a: "Kawalannya sama, tetapi “makanan” sebenar hanya satu: jawapan betul kepada operasi. Setiap nombor lain menamatkan permainan, jadi kira dahulu, kemudian pandu." },
        { q: "Adakah “Ular Matematik” percuma?", a: "Ia permainan Premium yang termasuk dalam langganan Premium. Alternatif percuma ialah “Kira Pantas”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Tulisan cermin (Bacaan Cermin) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "tulisan-cermin",
    name: "Bacaan Cermin",
    blurb: "Baca teks dalam pantulan cermin dan jawab soalan.",
    page: {
      title: "Tulisan cermin: cara membaca teks terbalik",
      description:
        "Teks pendek yang diterbalikkan seperti dalam cermin, kemudian soalan. Kenapa ia sukar, cara membaca lebih pantas dan Leonardo da Vinci.",
      h1: "Tulisan cermin: teks yang anda baca seperti dalam cermin",
      cluster: "tulisan cermin · baca terbalik · bacaan cermin",
      lead:
        "Teks pendek diterbalikkan seperti yang anda lihat dalam cermin. Baca tulisan cermin ini sebelum masa tamat dan jawab soalan. Permainan ini ada adik-beradik – “Bacaan Terbalik”, di mana teks diterbalikkan atas ke bawah.",
      howToPlay: [
        { title: "Baca", text: "Baca teks terbalik dengan teliti. Masanya bergantung pada tahap." },
        { title: "Jawab", text: "Jawab soalan tentang apa yang dibaca." },
        { title: "Naik lebih tinggi", text: "Pada tahap tinggi, beberapa perkataan menjadi kabur, huruf lebih rapat dan teks condong." },
      ],
      sections: [
        {
          id: "kenapa-sukar",
          h2: "Kenapa tulisan cermin sukar dibaca",
          blocks: [
            { t: "p", text: "Pembaca yang mahir mengenal seluruh perkataan dengan sekali pandang. Apabila teks diterbalikkan dalam cermin, jalan pintas itu hilang:" },
            {
              t: "ul",
              items: [
                "huruf seperti **b** dan **d**, **p** dan **q** bertukar menjadi satu sama lain;",
                "bentuk perkataan yang biasa hilang;",
                "mata perlu bergerak dari kanan ke kiri.",
              ],
            },
            {
              t: "p",
              text: "Sebab itu membaca tulisan cermin pada mulanya perlahan, seperti baca terbalik: anda membaca hampir huruf demi huruf dan menjadi lebih pantas apabila bentuk terbalik menjadi biasa. Kerana soalan datang selepas teks, mentafsir sahaja tidak cukup: kandungan perlu diingat sementara perhatian tertumpu pada huruf.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Cuba tanpa aplikasi",
              text: "Tulis nama anda di atas kertas, tekan bahagian bertulis pada tingkap atau cermin dan baca dengan kuat apa yang kelihatan dalam cermin. Kemudian ulang dengan ayat yang lebih panjang. Biasanya perkataan pertama sukar, tetapi selepas beberapa saat mata mula menangkap huruf terbalik: itulah yang dilatih permainan ini, cuma di rumah.",
            },
            shot("Bacaan Cermin", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Dari Leonardo da Vinci hingga permainan ini",
          blocks: [
            {
              t: "p",
              text: "Pakar tulisan seperti ini yang paling terkenal ialah Leonardo da Vinci: dia memenuhi buku catatannya dengan tulisan terbalik dari kanan ke kiri.",
            },
            {
              t: "table",
              head: ["Permainan", "Cara teks diterbalikkan", "Akses"],
              rows: [
                ["**Bacaan Terbalik**", "Atas ke bawah", "Percuma"],
                ["**Permainan ini**", "Pantulan cermin dari kiri ke kanan", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Bagi kanak-kanak yang belajar menulis, menterbalikkan huruf dan menulis seperti dalam cermin adalah perkara biasa dan selalunya hilang dengan sendirinya. Jika ia merisaukan, berbincanglah dengan pakar (guru, ahli terapi pertuturan atau doktor kanak-kanak): permainan ini tidak memberitahu apa-apa tentangnya.",
            },
          ],
        },
        {
          id: "petua",
          h2: "Baca terbalik dan bacaan cermin: cara lebih pantas",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Mula dari kanan", text: "Cari permulaan baris dan baca dalam blok, dua atau tiga perkataan sekali gus." },
                { title: "Bergantung pada makna", text: "Apabila topik jelas, banyak perkataan anda teka daripada huruf pertama." },
                { title: "Jangan berpatah balik", text: "Teruskan membaca: soalannya tentang kandungan, bukan setiap perkataan." },
              ],
            },
            {
              t: "cta",
              href: "/artikel/membaca-pantas",
              title: "Bagaimana dengan bacaan biasa?",
              text: "Apa kata sains tentang membaca pantas dan cara benar-benar membaca lebih cepat tanpa kehilangan kandungan.",
              button: "Baca artikel",
            },
          ],
        },
      ],
      faq: [
        { q: "Apa itu tulisan cermin?", a: "Tulisan di mana huruf dan baris diterbalikkan, jadi teks hanya boleh dibaca dengan biasa dalam cermin. Begitulah Leonardo da Vinci menulis catatannya." },
        { q: "Berbaloikah melatih bacaan cermin?", a: "Ia cara yang menyeronokkan untuk menjadikan kemahiran automatik sukar semula, dan dengan latihan anda membaca lebih pantas. Tiada bukti bahawa ia meningkatkan bacaan atau pemikiran secara umum: anggap ia cabaran." },
        { q: "Adakah baca terbalik perkara yang sama?", a: "Hampir. Baca terbalik biasanya bermaksud membaca perkataan dari hujung atau teks yang diterbalikkan; di sini seluruh teks diterbalikkan seperti dalam cermin, jadi huruf sendiri juga terbalik." },
        { q: "Adakah permainan membaca percuma?", a: "“Bacaan Terbalik” percuma, manakala permainan ini dalam Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ujian Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "ujian-bourdon",
    name: "Ujian Bourdon",
    blurb: "Ujian pembatalan Bourdon sebagai permainan: cari dan kira semua sasaran dalam grid.",
    page: {
      title: "Ujian Bourdon dalam talian: ujian tumpuan sebagai permainan",
      description:
        "Ujian Bourdon sebagai permainan tumpuan: kira huruf, nombor, mata dadu atau buruj. Asal usul ujian dan cara mengelak kesilapan.",
      h1: "Ujian Bourdon: ujian tumpuan klasik sebagai permainan",
      cluster: "ujian Bourdon · ujian tumpuan · daya tumpuan",
      lead:
        "Tugasan tumpuan klasik sebagai permainan: dalam aplikasi Brainura, ia grid penuh simbol dan satu sasaran. Tinjau grid dengan teliti, kira setiap kali sasaran muncul dan pilih nombor yang betul sebelum masa tamat.",
      howToPlay: [
        { title: "Lihat sasaran", text: "Di atas grid ada huruf, nombor, muka dadu atau buruj." },
        { title: "Cari dan kira", text: "Kira setiap kali sasaran muncul dalam grid." },
        { title: "Pilih nombor", text: "Pilih jumlah yang betul antara jawapan." },
        { title: "Masa berjalan", text: "Jawab sebelum masa tamat. Pada tahap tinggi, grid lebih padat dan simbol lebih serupa." },
      ],
      sections: [
        {
          id: "mod",
          h2: "Empat mod",
          blocks: [
            {
              t: "table",
              head: ["Mod", "Apa yang dikira", "Di mana kesukarannya"],
              rows: [
                ["**Huruf**", "Huruf sasaran", "Huruf serupa, contohnya b dan d"],
                ["**Nombor**", "Nombor sasaran", "Nombor serupa, contohnya 6 dan 9"],
                ["**Dadu**", "Satu muka dadu", "Membezakan lima dan enam mata dengan sekali pandang"],
                ["**Buruj**", "Corak bintang", "Corak, bukan simbol"],
              ],
            },
            shot("Ujian Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "apa-itu",
          h2: "Apakah ujian Bourdon",
          blocks: [
            {
              t: "p",
              text: "Tugasan ini berasal daripada ahli psikologi Perancis **Benjamin Bourdon**, yang menerangkan eksperimen memotong huruf pada akhir abad ke-19. Variasinya, **ujian pembatalan**, masih digunakan dalam psikologi hingga kini untuk melihat sejauh mana perhatian berterusan dan terpilih: seberapa sekata seseorang meneliti bahan tanpa terlepas sasaran dan tanpa mengira dua kali.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Permainan, bukan pemeriksaan",
              text: "Di tangan ahli psikologi, ini alat pengukuran dengan prosedur dan norma yang ketat. Di sini ia permainan latihan untuk dewasa: keputusan tidak mendiagnosis apa-apa, gangguan perhatian hanya boleh dinilai oleh pakar.",
            },
          ],
        },
        {
          id: "keluarga",
          h2: "Ujian tumpuan dan saudaranya: dari huruf hingga d2",
          blocks: [
            {
              t: "p",
              text: "Selepas Bourdon, muncul banyak tugasan serupa. Semuanya ada struktur yang sama: banyak bahan untuk diteliti, sedikit sasaran di antara simbol yang serupa, dan masa yang berjalan.",
            },
            {
              t: "table",
              head: ["Tugasan", "Apa yang dicari"],
              rows: [
                ["**Memotong huruf**", "Satu atau dua huruf dalam baris huruf bercetak"],
                ["**Ujian d2**", "Huruf d dengan dua sengkang di antara huruf d dan p dengan bilangan sengkang lain"],
                ["**Permainan ini**", "Huruf, nombor, muka dadu atau buruj yang anda kira, bukan potong"],
              ],
              note: "Dalam psikologi, tugasan ini diberi mengikut peraturan ketat; dalam permainan, ia hanya untuk latihan.",
            },
          ],
        },
        {
          id: "tanpa-silap",
          h2: "Daya tumpuan: cara tanpa silap",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Ikut laluan tetap", text: "Baris demi baris, seperti membaca. Melompat-lompat dalam grid ialah sebab utama terlepas dan terkira dua kali." },
                { title: "Kira terus", text: "Simpan jumlah dalam kepala semasa meneliti, jangan cuba melihatnya dengan sekali pandang." },
                { title: "Semak simbol serupa", text: "Pandangan kedua yang pantas lebih murah daripada jawapan salah." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Satu lagi latihan tumpuan klasik",
              text: "Ujian Stroop: pilih warna, bukan perkataan, dan ukur kesan Stroop anda.",
              button: "Cuba dalam talian",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Apa yang diukur oleh ujian pembatalan?", a: "Perhatian berterusan dan terpilih: keupayaan mencari sasaran dengan lama dan tepat di antara simbol yang mengganggu. Permainan ini untuk latihan, bukan pengukuran." },
        { q: "Adakah ini ujian Bourdon yang dibuat ahli psikologi?", a: "Tidak. Ahli psikologi menggunakan versi piawai dengan prosedur dan norma yang tepat. Permainan ini hanya mengambil ideanya dan ditujukan untuk latihan orang dewasa." },
        { q: "Adakah permainan ini percuma?", a: "Ia permainan Premium yang termasuk dalam langganan Premium." },
      ],
      updated: U,
    },
  },
];
