// Halaman game berbahasa Indonesia (03.12.2026, set yang sama dengan EN/EL). Inti kata kunci — docs/growth/seo/pages/games/<key>.id.md.
// Mekanismenya seperti di halaman bahasa Inggris (sudah dicek dengan kode aplikasi). Nama game seperti di aplikasi
// (lib/models/brain_training/exercise_names/id.dart). Sapaan «Anda»; bahasa Indonesia tidak punya gender gramatikal.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-03";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Nama game sering menjadi kata kunci utama: jangan diulang di alt/keterangan, di halaman pendek itu jadi spam.
  alt: "Tangkapan layar game di aplikasi Brainura",
  caption: "Beginilah tampilan game di aplikasi Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять индонезийский интерфейс (capture_web.py --lang id).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Game Premium",
  text: "Game Premium termasuk dalam langganan Premium.",
};

/** Alamat tes berbahasa Indonesia (tes kecepatan membaca dalam bahasa Indonesia tidak ada). */
export const T = {
  memory: "/tes/tes-daya-ingat",
  reaction: "/tes/tes-refleks",
  schulte: "/tes/tabel-schulte",
  stroop: "/tes/tes-stroop",
};

export const ID_GAMES: LocalizedGame[] = [
  // ───────────────────────── 2048 (Gabung Angka) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-online",
    name: "Gabung Angka",
    blurb: "Geser ubin, gabungkan angka yang sama, dan capai setinggi mungkin.",
    page: {
      title: "2048 online: aturan, strategi, dan tips",
      description:
        "Main 2048 online: cara kerja game-nya, cara ubin bergabung, dan strategi sudut yang ampuh. Tanpa stopwatch dan tanpa iklan.",
      h1: "2048 online: aturan, strategi, rekor",
      cluster: "2048 online · game 2048 · strategi 2048",
      lead:
        "Dalam 2048 online Anda menggeser semua ubin sekaligus, angka yang sama bergabung, dan tujuannya membuat ubin sebesar mungkin sebelum papan penuh. Strategi dasarnya sederhana: simpan ubin terbesar di satu sudut.",
      howToPlay: [
        { title: "Geser", text: "Dengan tombol panah Anda mendorong semua ubin sekaligus ke satu arah." },
        { title: "Gabungkan", text: "Dua ubin yang sama, saat bertabrakan, menjadi satu dengan nilai dua kali lipat: 2 + 2 = 4, 4 + 4 = 8, dan seterusnya." },
        { title: "Ubin baru", text: "Setelah setiap langkah, ubin kecil baru muncul di tempat yang kosong." },
        { title: "Makin tinggi", text: "Permainan berakhir saat tidak ada langkah yang mengubah papan. Hasilnya adalah ubin terbesar." },
      ],
      sections: [
        {
          id: "poin",
          h2: "Game 2048 di Brainura: poin dan bintang",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "ubin untuk ★" },
                { value: "512", label: "ubin untuk ★★" },
                { value: "1024", label: "ubin untuk ★★★" },
              ],
            },
            {
              t: "p",
              text: "Di 2048 versi Brainura tidak ada level: setiap permainan adalah teka-teki yang sama dan tantangannya ada di papan. **Tidak ada stopwatch maupun batas langkah**, jadi «Gabung Angka» adalah game paling santai di Brainura. Game ini menghargai orang yang berpikir beberapa langkah ke depan, bukan refleks cepat.",
            },
            shot("Gabung Angka", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategi",
          h2: "Strategi 2048: cara menang",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Pilih sudut", text: "Di sanalah ubin terbesar disimpan. Hampir setiap permainan yang bagus dibangun di sekitar satu sudut, dengan angka besar di sepanjang satu sisi." },
                { title: "Main dengan dua atau tiga arah", text: "Kadang Anda terpaksa keluar dari sudut: saat itu ubin kecil bisa mengambil tempat ubin besar." },
                { title: "Jaga sisi tetap penuh", text: "Jika baris berisi ubin besar selalu penuh, geseran ke samping tidak merusak susunan." },
                { title: "Gabungkan yang kecil sejak awal", text: "Angka 2 dan 4 yang tersebar cepat memenuhi papan dan mengakhiri permainan." },
              ],
            },
            {
              t: "compare",
              good: { title: "Lakukan", items: ["Bangun urutan menurun di sepanjang satu sisi", "Sebelum menggeser, pikirkan satu langkah ke depan", "Bersihkan ubin kecil sejak awal"] },
              bad: { title: "Hindari", items: ["Geser ke empat arah", "Mengeluarkan ubin besar dari sudut", "Membiarkan ubin kecil menumpuk"] },
            },
          ],
        },
        {
          id: "contoh",
          h2: "Cara ubin bergabung: contoh satu langkah",
          blocks: [
            {
              t: "table",
              head: ["Langkah", "Baris di papan", "Yang terjadi"],
              rows: [
                ["Awal", "2 · 2 · 4 · 8", "Empat ubin dalam satu baris"],
                ["Kiri", "4 · 4 · 8 · —", "Dua angka 2 menjadi satu 4, sisanya bergeser"],
                ["Kiri lagi", "8 · 8 · — · —", "Dua angka 4 menjadi satu 8"],
                ["Kiri lagi", "16 · — · — · —", "Dari dua angka 8 jadilah 16"],
              ],
              note: "Satu ubin bergabung paling banyak sekali per langkah, karena itu rangkaiannya butuh tiga langkah.",
            },
          ],
        },
        {
          id: "sejarah",
          h2: "2048 online: asal-usul game ini",
          blocks: [
            {
              t: "p",
              text: "Game dengan ubin yang bergabung meledak pada tahun 2014, berkat sebuah game web sumber terbuka dengan target ubin 2048, yang terinspirasi dari game ponsel sebelumnya. Aturannya bisa dipelajari dalam hitungan detik, tetapi perencanaannya ternyata sangat dalam.",
            },
          ],
        },
      ],
      faq: [
        { q: "Apakah «Gabung Angka» sama dengan 2048?", a: "Aturannya sama: geser ubin, gabungkan angka yang sama, dan jangan biarkan papan penuh. Di Brainura Anda juga mendapat bintang untuk ubin 256, 512, dan 1024, bukan hanya untuk 2048." },
        { q: "Apakah ada stopwatch?", a: "Tidak. Tanpa stopwatch dan tanpa batas langkah: Anda bisa menimbang setiap langkah dengan tenang." },
        { q: "Bagaimana cara menang di game 2048 dan apa strategi terbaiknya?", a: "Simpan ubin terbesar di satu sudut, bangun urutan menurun di sepanjang sisi itu, dan hindari langkah yang mengeluarkan ubin besar dari sudut." },
        { q: "Apa yang dilatih 2048?", a: "Merencanakan beberapa langkah ke depan dan mengawasi papan. Seperti teka-teki lainnya, peningkatannya terutama tetap di dalam game: hampir tidak ada data bahwa ini membantu kemampuan sehari-hari." },
        { q: "Apakah game ini gratis?", a: "Ya, «Gabung Angka» gratis di Brainura dan tanpa iklan. Di halaman ini Anda bisa langsung main 2048 online." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagram ─────────────────────────
  {
    key: "anagrams",
    slug: "anagram",
    name: "Anagram",
    blurb: "Susun kata dari huruf acak sebelum waktunya habis.",
    page: {
      title: "Anagram online: susun kata dari huruf acak",
      description:
        "Game anagram untuk orang dewasa: susun kata dari huruf acak sementara waktu berjalan. Apa itu anagram, tingkat kesulitan, dan trik menebaknya.",
      h1: "Anagram: susun kata dari huruf acak",
      cluster: "anagram · susun kata · acak kata",
      lead:
        "Dalam game anagram Anda mendapat beberapa huruf acak dan mencari kata yang tersembunyi di dalamnya sebelum waktu habis. Satu putaran hanya sebentar, tetapi sulit untuk berhenti.",
      howToPlay: [
        { title: "Lihat", text: "Perhatikan huruf-huruf acaknya dan temukan kata yang dibentuknya." },
        { title: "Ketik", text: "Ketik jawabannya lalu konfirmasi." },
        { title: "Bantuan", text: "Di 50 level pertama Anda bisa meminta bantuan." },
        { title: "Cepat", text: "Setiap kata punya stopwatch sendiri. Selesaikan sebanyak mungkin." },
      ],
      sections: [
        {
          id: "level",
          h2: "Bagaimana anagram makin sulit",
          blocks: [
            {
              t: "table",
              head: ["Level", "Kata", "Yang berubah"],
              rows: [
                ["1–10", "Kata sederhana yang sering dipakai", "Sekitar satu menit per kata"],
                ["11–30", "Sedang", "Waktu lebih sedikit"],
                ["31–40", "Sulit", "Waktu makin sedikit"],
                ["41–50", "Sulit", "**Huruf tambahan** yang bukan bagian dari kata"],
                ["51+", "Sulit", "Huruf tambahan, **tanpa bantuan**, di puncak di bawah 20 detik"],
              ],
            },
            {
              t: "p",
              text: "Mulai level 41, tidak semua huruf yang terlihat dibutuhkan, dan mulai level 51 bantuan tidak ada lagi. Gabungan keduanya mengubah permainan kata yang santai menjadi uji kosakata sungguhan di bawah tekanan waktu.",
            },
            shot("Anagram", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "lebih-cepat",
          h2: "Susun kata: cara menemukannya lebih cepat",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Cari akhiran", text: "Bahasa Indonesia punya akhiran yang khas: -an, -kan, -nya, -wan. Sisihkan dulu, dan yang tersisa adalah kata dasar yang pendek." },
                { title: "Cari awalan", text: "Me-, ber-, ter-, pe-, di-: jika awalannya ketemu, sisa kata jauh lebih mudah ditebak." },
                { title: "Cari pasangan huruf", text: "Ng, ny, kh, dan sy biasanya tetap bersama, begitu juga ai dan au di akhir kata. Coba letakkan di awal atau di tengah." },
                { title: "Ucapkan keras-keras", text: "Huruf yang diucapkan dengan urutan baru lebih cepat memunculkan kata daripada terus menatapnya." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Contoh yang sudah dipecahkan",
              text: "**NGAWAB** → cari pasangan huruf yang dikenal: NG sering ada di akhir kata → tersisa B, A, W, A → coba suku kata: BA-WA-NG → **BAWANG**.",
            },
          ],
        },
        {
          id: "apa-itu",
          h2: "Apa itu anagram, dan mengapa otak menyukainya",
          blocks: [
            {
              t: "p",
              text: "Anagram adalah kata yang dibentuk dengan menukar urutan huruf kata lain. Saat mengacak huruf lalu menyusun kata darinya, Anda harus memanggil kata dari ingatan lewat jalan yang tidak biasa: bukan dari arti ke kata, tetapi dari beberapa huruf ke kata yang disembunyikannya. Pencarian inilah yang membuat momen menemukannya begitu memuaskan.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Bermain secara teratur mempercepat pencarian kelompok huruf dan kata. Kebiasaan yang baik, bukan terapi: menurut penelitian tentang latihan otak, peningkatannya terutama tetap pada tugas yang dilatih.",
            },
          ],
        },
      ],
      faq: [
        { q: "Apa itu anagram?", a: "Kata atau frasa yang dibentuk dengan mengubah urutan huruf kata lain, dengan setiap huruf dipakai sekali. «Istana» dan «santai» adalah anagram satu sama lain." },
        { q: "Apakah ada stopwatch?", a: "Ya. Setiap kata punya stopwatch sendiri: di level mudah sekitar satu menit, di level tinggi di bawah 20 detik." },
        { q: "Apakah ini alat pemecah acak kata?", a: "Bukan, ini game: kata disusun oleh Anda sendiri. Alat yang menyusun kata dari huruf untuk Anda adalah hal yang berbeda." },
        { q: "Bisakah langsung main?", a: "Bisa, di halaman ini ada versi 60 detik, tempat Anda menyusun kata sebanyak mungkin." },
        { q: "Apakah game anagram ini gratis?", a: "Ya, «Anagram» adalah salah satu game gratis di Brainura, tanpa iklan." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Cocokkan Kartu ─────────────────────────
  {
    key: "card-match",
    slug: "game-mencocokkan-kartu",
    name: "Cocokkan Kartu",
    blurb: "Buka kartu dan temukan semua pasangannya.",
    page: {
      title: "Game mencocokkan kartu online: cari pasangannya",
      description:
        "Game mencocokkan kartu online untuk orang dewasa: ingat kartunya, buka dua sekaligus, dan temukan semua pasangan. Dari papan 4×4 sampai 8×8, dengan tips.",
      h1: "Game mencocokkan kartu online untuk orang dewasa",
      cluster: "game mencocokkan kartu · permainan mencari pasangan · game daya ingat",
      lead:
        "«Cocokkan Kartu» adalah permainan mencari pasangan klasik untuk orang dewasa: Anda melihat kartu terbuka selama beberapa detik, lalu membukanya dua-dua dan mencari semua pasangan dengan kesalahan sesedikit mungkin. Di halaman ini Anda bisa langsung main.",
      howToPlay: [
        { title: "Ingat", text: "Di awal putaran, semua kartu terlihat terbuka sebentar. Ingat sebanyak mungkin." },
        { title: "Buka dua", text: "Kartu tertutup lagi. Ketuk dua untuk membukanya." },
        { title: "Pasangan atau petunjuk", text: "Jika sama, kartu tetap terbuka. Jika tidak, kartu tertutup lagi, tetapi sekarang Anda tahu dua posisi lagi." },
        { title: "Kosongkan papan", text: "Temukan semua pasangan dengan kesalahan sesedikit mungkin: makin sedikit salah, makin bagus hasilnya." },
      ],
      sections: [
        {
          id: "level",
          h2: "Bagaimana level bertambah",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "pasangan: dari papan 4×4 sampai 8×8" },
                { value: "3 dtk → 1 dtk", label: "untuk menghafal, sebelum kartu tertutup" },
                { value: "Gratis", label: "di aplikasi, tanpa iklan" },
              ],
            },
            {
              t: "table",
              head: ["Papan", "Pasangan", "Yang dibutuhkan"],
              rows: [
                ["**4×4**, level 1", "8", "Kartu mudah diingat."],
                ["Papan menengah", "bertambah bertahap", "Mengingat beberapa kartu dengan pasti, bukan semuanya samar-samar."],
                ["**8×8**, level tinggi", "32", "Metode: lihat per baris dan simpan setiap kartu yang sudah terlihat."],
              ],
            },
            {
              t: "p",
              text: "Level mengikuti hasil Anda: saat bermain bagus, level naik; di hari yang kurang baik, level turun sedikit. Di papan besar, jangan membuka kartu asal-asalan jika Anda sudah tahu satu pasangan yang pasti.",
            },
            shot("Cocokkan Kartu", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "tips",
          h2: "Permainan mencari pasangan: cara mengingat lebih banyak kartu",
          blocks: [
            {
              t: "ul",
              items: [
                "**Sedikit tapi pasti.** Saat pratinjau, ingat satu baris atau satu sudut. Yang mencoba menampung seluruh papan biasanya tidak ingat apa pun dengan pasti.",
                "**Beri nama pada yang Anda lihat.** «Kucing, kiri atas» yang diucapkan dalam hati lebih melekat daripada gambarnya saja.",
                "**Tepi dulu.** Sudut dan sisi lebih mudah diingat daripada kotak di tengah papan besar.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Trik «pasangan gratis»",
              text: "Belum tahu satu pasangan pun? Buka dulu kartu **baru** yang belum pernah terbuka. Jika cocok dengan kartu yang Anda ingat, pasangan itu milik Anda.",
            },
          ],
        },
        {
          id: "yang-dilatih",
          h2: "Apa yang dilatih game mencocokkan kartu ini",
          blocks: [
            {
              t: "p",
              text: "Game ini bertumpu pada **memori kerja visual**, gudang sementara yang menyimpan rupa sesuatu dan letaknya. Setiap kesalahan menambah satu kartu dan satu posisi yang harus diingat sampai pasangannya ditemukan. Karena itu permainan «cari pasangan» disukai segala usia.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Game daya ingat memperbaiki ingatan sehari-hari.",
                  fact: "Latihan jelas menaikkan skor di game; bukti bahwa manfaatnya berpindah ke ingatan sehari-hari hampir tidak ada.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Seberapa panjang rentang ingatan Anda?",
              text: "Kerjakan tes daya ingat online gratis: angka sesuai urutan dan terbalik, atau urutan di tabel.",
              button: "Ke tes",
            },
          ],
        },
      ],
      faq: [
        { q: "Bagaimana cara mainnya?", a: "Semua kartu tertutup. Di setiap giliran Anda membuka dua: jika sama, Anda mendapat pasangannya; jika tidak, kartu ditutup lagi dan Anda mengingat letaknya. Permainan selesai saat semua pasangan ditemukan." },
        { q: "Apakah cocok juga untuk orang dewasa?", a: "Ya: ini cara sederhana dan menyenangkan untuk menguji ingatan visual jangka pendek, dan papan besar menyulitkan pemain berpengalaman sekalipun. Harapkan kemajuan di dalam game; janji ingatan sehari-hari yang lebih baik tidak didukung penelitian." },
        { q: "Ada berapa kartu dalam game ini?", a: "Di Brainura game dimulai dengan 16 kartu (8 pasang) dan di level tertinggi mencapai 64 kartu (32 pasang)." },
        { q: "Apakah game ini gratis?", a: "Ya. «Cocokkan Kartu» adalah salah satu dari 13 game gratis di Brainura, tanpa iklan. Di halaman ini Anda bisa langsung memainkannya online." },
        { q: "Apa strategi terbaiknya?", a: "Saat pratinjau, ingat beberapa posisi dengan baik, buka kartu baru sebelum menebak, dan segera ambil pasangan yang sudah Anda ketahui. Di papan besar, metode mengalahkan keberuntungan." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "cara-bermain-sudoku",
    name: "Sudoku",
    blurb: "Sudoku klasik 9×9, diagonal, dan ganjil-genap, tanpa iklan.",
    page: {
      title: "Cara bermain sudoku: aturan dan 3 teknik penting",
      description:
        "Cara bermain sudoku: aturannya, tiga teknik paling berguna, dan tingkat kesulitannya. Sudoku tanpa iklan di Brainura: klasik, diagonal, dan ganjil-genap.",
      h1: "Cara bermain sudoku: aturan dan tiga teknik yang penting",
      cluster: "cara bermain sudoku · cara main sudoku · cara menyelesaikan sudoku · sudoku diagonal",
      lead:
        "Aturan sudoku itu sederhana: isi setiap baris, setiap kolom, dan setiap kotak 3×3 dengan angka 1 sampai 9, tanpa pengulangan. Dalam praktiknya, mulailah dari sel yang hanya bisa diisi satu angka, lalu cari angka yang hanya punya satu tempat di kotaknya: begitulah sebagian besar teka-teki terpecahkan.",
      howToPlay: [
        { title: "Isi kisi", text: "Setiap baris, kolom, dan kotak 3×3 berisi angka 1 sampai 9." },
        { title: "Tanpa pengulangan", text: "Satu angka tidak boleh muncul dua kali di baris, kolom, atau kotak yang sama." },
        { title: "Sesuai kebiasaan Anda", text: "Sel dulu lalu angka, atau angka dulu lalu sel-selnya. Tombol angka ada tepat di bawah kisi." },
        { title: "Catatan dan batal", text: "Catat kandidat dan batalkan langkah apa pun. Angka yang salah hilang dari kisi." },
      ],
      sections: [
        {
          id: "teknik",
          h2: "Cara menyelesaikan sudoku: tiga teknik yang perlu diketahui",
          blocks: [
            {
              t: "table",
              head: ["Teknik", "Cara kerjanya"],
              rows: [
                ["**Tunggal tersembunyi**", "Lihat satu angka setiap kali. Jika angka 7 di sebuah kotak hanya muat di satu sel, di situlah tempatnya, meskipun sel itu punya kandidat lain."],
                ["**Tunggal terbuka**", "Jika di sebuah sel hanya tersisa satu angka yang mungkin, tuliskan."],
                ["**Pasangan**", "Dua sel dalam satu baris yang hanya bisa diisi dua angka yang sama: coret kedua angka itu dari sel lain di baris tersebut."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Tips untuk variasinya",
              text: "Di sudoku diagonal, kedua diagonal adalah dua «baris» tambahan: periksa dengan cara yang sama. Di sudoku ganjil-genap, tanda «genap» atau «ganjil» sejak awal memangkas kandidat sebuah sel menjadi separuh.",
            },
          ],
        },
        {
          id: "variasi",
          h2: "Cara main sudoku dalam berbagai variasi: dari mudah sampai diagonal",
          blocks: [
            {
              t: "table",
              head: ["Level", "Teka-teki", "Yang berubah"],
              rows: [
                ["1–10", "Klasik", "46 angka sudah terisi, tanpa stopwatch: cukup teliti"],
                ["11–30", "Klasik", "Angka yang terisi lebih sedikit, stopwatch muncul"],
                ["31–50", "**Sudoku diagonal**", "Kedua diagonal utama juga berisi angka 1 sampai 9"],
                ["Mulai 51", "**Sudoku ganjil-genap**", "Setiap sel kosong ditandai genap atau ganjil"],
                ["Tertinggi", "Campuran", "Mode bergantian, dengan sedikit di atas dua puluh angka terisi"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "iklan, sama sekali" },
                { value: "1", label: "solusi per teka-teki, ditemukan dengan logika" },
                { value: "Gratis", label: "salah satu dari 13 game gratis" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "manfaat",
          h2: "Apa yang Anda dapat dari satu sudoku sehari",
          blocks: [
            {
              t: "p",
              text: "Sudoku tidak meminta hitungan, hanya logika: setiap angka yang Anda tulis adalah kesimpulan kecil. Ini cara yang tenang dan menyerap untuk berkonsentrasi beberapa menit. Seperti teka-teki lain, manfaatnya terutama ada di sudoku itu sendiri; perpindahan ke kemampuan lain belum terbukti. Dan jika Anda mencari aplikasi sudoku tanpa iklan dan dengan catatan, Brainura punya.",
            },
          ],
        },
      ],
      faq: [
        { q: "Apa aturan sudoku?", a: "Kisi 9×9 dibagi menjadi sembilan kotak 3×3. Di setiap baris, kolom, dan kotak, setiap angka 1 sampai 9 harus muncul tepat satu kali." },
        { q: "Bagaimana cara main sudoku dengan cepat?", a: "Isi dulu semua sel yang hanya punya satu kandidat, lalu cari tunggal tersembunyi, angka demi angka. Catatan membebaskan Anda dari menyimpan kandidat di kepala, dan tombol batal menghilangkan rasa takut salah." },
        { q: "Apakah ada aplikasi sudoku tanpa iklan?", a: "Brainura tidak punya iklan. Sudoku gratis, begitu juga 12 game lainnya; Premium membuka sisa dari 26 game." },
        { q: "Apa itu sudoku diagonal?", a: "Variasi di mana selain baris, kolom, dan kotak, kedua diagonal utama juga berisi setiap angka 1 sampai 9 tepat satu kali." },
        { q: "Apakah setiap sudoku punya satu solusi?", a: "Ya, setiap teka-teki punya tepat satu solusi, dan solusi itu bisa ditemukan dengan logika." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Silang Matematika ─────────────────────────
  {
    key: "math-cross",
    slug: "teka-teki-silang-matematika",
    name: "Silang Matematika",
    blurb: "Letakkan angka agar setiap hitungan benar, di baris maupun kolom.",
    page: {
      title: "Teka-teki silang matematika: aturan dan tips",
      description:
        "Teka-teki silang matematika untuk orang dewasa: letakkan angka dari bank agar setiap hitungan benar. Aturan, urutan operasi, tips, dan level.",
      h1: "Teka-teki silang matematika untuk orang dewasa",
      cluster: "teka-teki silang matematika · teka-teki matematika · TTS matematika",
      lead:
        "«Silang Matematika» adalah teka-teki silang matematika: setiap baris dan setiap kolom adalah satu hitungan, dan angka dari bank harus diletakkan di sel kosong sampai setiap persamaan benar. Setiap angka dari bank dipakai tepat satu kali.",
      howToPlay: [
        { title: "Lihat kisinya", text: "Setiap baris dan setiap kolom adalah satu hitungan." },
        { title: "Letakkan angka", text: "Ketuk angka di bank, lalu ketuk sel kosong." },
        { title: "Setiap angka sekali", text: "Ketuk angka yang sudah diletakkan untuk mengambilnya kembali. Angka yang salah kembali ke bank." },
        { title: "Dari kiri ke kanan", text: "Hitungan dibaca dari kiri ke kanan dan dari atas ke bawah, tanpa mendahulukan perkalian." },
      ],
      sections: [
        {
          id: "contoh",
          h2: "Silang Matematika: contoh yang dipecahkan langkah demi langkah",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Baris: □ + 4 = 9", text: "Hanya satu angka yang hilang dan langsung terlihat: 9 − 4 = **5**." },
                { title: "Kolom: 5 × □ = 15", text: "Di persilangan sudah ada angka 5, jadi sel kosong diisi **3**." },
                { title: "Lihat bank", text: "Jika di bank hanya ada satu angka 3, sel itu beres dan Anda lanjut ke angka lainnya." },
              ],
            },
            { t: "p", text: "Teka-teki ini tidak bisa dimainkan di situs: game-nya ada di aplikasi Brainura, di sini Anda menemukan aturan dan tips untuk menyelesaikannya." },
          ],
        },
        {
          id: "yang-dilatih",
          h2: "Teka-teki matematika untuk orang dewasa: apa yang dilatih",
          blocks: [
            {
              t: "p",
              text: "Sedikit hitungan, banyak pencocokan: setiap angka harus benar di dua hitungan sekaligus, di baris dan di kolom. Anda terus berganti antara menghitung dan memeriksa, sambil mengingat angka mana yang sudah habis dari bank. Berbeda dengan soal sekolah atau TTS matematika untuk anak SD, ini teka-teki logika untuk orang dewasa.",
            },
            {
              t: "compare",
              good: { title: "Yang membuatnya seru", items: ["Anda tidak hanya menghitung, tetapi memilih angka yang tepat", "Persilangan hitungan adalah petunjuk", "Kesalahan langsung terlihat: angkanya kembali"] },
              bad: { title: "Yang tidak perlu diharapkan", items: ["Hitungan di kertas, seperti di sekolah", "Menebak tidak membantu: banknya terbatas", "Kemenangan mudah di level tinggi"] },
            },
          ],
        },
        {
          id: "urutan",
          h2: "Aturan yang mengejutkan",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Tanpa urutan prioritas operasi",
              text: "Setiap hitungan dikerjakan persis sesuai urutan penulisannya: **3 + 4 × 2 = 14**, karena 3 + 4 = 7, lalu 7 × 2 = 14.",
            },
            shot("Silang Matematika", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "level",
          h2: "Bagaimana level bertambah",
          blocks: [
            {
              t: "table",
              head: ["Level", "Operasi"],
              rows: [
                ["1–4", "Penjumlahan"],
                ["5–12", "+ pengurangan"],
                ["13–24", "+ perkalian"],
                ["Mulai 25", "+ pembagian"],
              ],
            },
            { t: "p", text: "Kisinya membesar **dari 7 menjadi 14 hitungan**: lebih banyak sel kosong, angka lebih besar, dan rangkaian hitungan lebih panjang." },
          ],
        },
        {
          id: "cara-menyelesaikan",
          h2: "Cara menyelesaikan teka-teki silang matematika",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Mulai dari satu sel kosong", text: "Di hitungan yang hanya kehilangan satu angka, selnya bisa langsung dihitung." },
                { title: "Manfaatkan bank", text: "Setiap angka ada satu kali. Jika hanya satu angka dari bank yang cocok untuk sebuah sel, letakkan: dengan begitu angka itu keluar dari pilihan sel lain." },
                { title: "Persilangan adalah kuncinya", text: "Angka di persilangan dua hitungan harus benar di baris dan di kolom." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Teka-teki matematika seperti apa «Silang Matematika» itu?", a: "Kisi tempat baris dan kolom membentuk hitungan, bukan kata. Anda meletakkan angka yang hilang agar setiap persamaan benar." },
        { q: "Bagaimana cara menyelesaikan teka-teki matematika seperti ini?", a: "Mulailah dari hitungan yang hanya kehilangan satu angka, lalu bandingkan dengan bank: setiap angka dipakai sekali. Persilangan dua hitungan membantu menyingkirkan kandidat yang salah." },
        { q: "Mengapa di sini 3 + 4 × 2 hasilnya 14?", a: "Di kisi ini setiap hitungan berjalan persis dari kiri ke kanan, tanpa prioritas: pertama 3 + 4 = 7, lalu 7 × 2 = 14." },
        { q: "Apakah «Silang Matematika» gratis?", a: "Ini game Premium, bagian dari langganan Premium." },
      ],
      updated: U,
    },
  },
  // ───────────────────────── Kelompok kata (permainan asosiasi kata) ─────────────────────────
  {
    key: "word-groups",
    slug: "permainan-asosiasi-kata",
    name: "Kelompok kata",
    blurb: "Bagi kata-kata di papan ke dalam kelompok tersembunyi.",
    page: {
      title: "Permainan asosiasi kata: temukan kelompok tersembunyi",
      description:
        "«Kelompok kata» di Brainura: bagi kata-kata ke dalam kelompok tersembunyi. Kata jebakan cocok untuk dua kelompok. Aturan dan tips menyelesaikan papan.",
      h1: "Permainan asosiasi kata: temukan kelompok tersembunyi",
      cluster: "permainan asosiasi kata · game kelompok kata · permainan kata",
      lead:
        "Dalam «Kelompok kata», setiap kata di papan termasuk tepat satu kelompok tersembunyi, dan tugas Anda menemukan semuanya. Jebakannya: beberapa kata tampak cocok untuk dua kelompok sekaligus.",
      howToPlay: [
        { title: "Lihat papan", text: "Setiap kata termasuk satu kelompok tersembunyi." },
        { title: "Pilih kelompok", text: "Ketuk kata-kata satu kelompok. Kelompok terkunci saat kata terakhirnya dipilih." },
        { title: "Salah?", text: "Pilihan yang salah berkedip merah lalu dihapus." },
        { title: "Level tinggi", text: "Nanti muncul kata ekstra tanpa kelompok, kategori yang berdekatan, dan stopwatch." },
      ],
      sections: [
        {
          id: "kesulitan",
          h2: "Dari mana datangnya kesulitan: jebakan dan kategori yang mirip",
          blocks: [
            { t: "p", text: "Di «Kelompok kata», kesulitan tidak bertambah karena jumlah kata, tetapi karena **jebakan**:" },
            {
              t: "ul",
              items: [
                "**Kata dengan dua arti**, yang masuk akal di dua kategori di papan yang sama.",
                "**Kategori yang berdekatan**, yang artinya hampir sama.",
                "**Kata ekstra**, yang tidak termasuk kelompok mana pun.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Kelompok yang paling jelas sering kali jebakan",
              text: "Cari dulu kelompok tanpa kata yang meragukan, dan simpan kata-kata yang menggoda untuk terakhir.",
            },
            shot("Kelompok kata", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "contoh",
          h2: "Game kelompok kata: contoh jebakan",
          blocks: [
            {
              t: "table",
              head: ["Kata", "Bisa cocok dengan kelompok"],
              rows: [
                ["**BUNGA**", "Tanaman atau istilah bank (bunga pinjaman)"],
                ["**HATI**", "Organ tubuh atau perasaan"],
                ["**JARUM**", "Alat jahit atau bagian jam (jarum jam)"],
                ["**BUKU**", "Benda di rak atau bagian jari (buku jari)"],
              ],
              note: "Contoh kata, bukan bagian dari papan sungguhan: menunjukkan bagaimana arti ganda menjadi jebakan.",
            },
          ],
        },
        {
          id: "cara-menyelesaikan",
          h2: "Permainan asosiasi kata: cara menyelesaikan papan",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Temukan kata yang jelas", text: "Kata dengan satu arti saja pasti menunjukkan kategorinya." },
                { title: "Cari arti ganda", text: "Jebakannya adalah kata yang cocok untuk dua tema atau punya arti kiasan." },
                { title: "Hitung", text: "Jika sebuah kelompok tampak kelebihan satu kata, salah satu katanya milik kelompok lain." },
                { title: "Yang tersulit di akhir", text: "Saat yang lain sudah di tempatnya, sering kali terpecahkan sendiri." },
              ],
            },
          ],
        },
        {
          id: "bahasa",
          h2: "Setiap bahasa punya permainannya sendiri",
          blocks: [
            {
              t: "p",
              text: "Bank kata bukan terjemahan. Setiap bahasa punya kata dan kategorinya sendiri, ditulis khusus untuk bahasa itu, karena jebakan yang bagus hanya bekerja di dalam satu bahasa: permainan kata dan arti ganda jarang selamat dari terjemahan. Bank bahasa Indonesia dibangun dari kata-kata Indonesia yang punya banyak arti, agar asosiasinya terasa alami.",
            },
          ],
        },
      ],
      faq: [
        { q: "Apa itu permainan asosiasi kata?", a: "Permainan tempat kata-kata dihubungkan oleh artinya: sebuah kategori, tema, atau ciri bersama. Di «Kelompok kata» Anda membagi kata-kata di papan ke kelompok masing-masing." },
        { q: "Mengapa satu kata cocok untuk dua kelompok?", a: "Disengaja. Kata yang tampak termasuk dua kategori adalah sumber utama kesulitan. Namun hanya satu pembagian yang menempatkan setiap kata di kelompok yang benar." },
        { q: "Apakah «Kelompok kata» gratis?", a: "Ya, «Kelompok kata» gratis di Brainura dan tanpa iklan." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Matematika Cepat (hitung cepat) ─────────────────────────
  {
    key: "quick-math",
    slug: "hitung-cepat",
    name: "Matematika Cepat",
    blurb: "Berhitung di luar kepala dengan stopwatch: dari penjumlahan sederhana sampai hitungan beberapa langkah.",
    page: {
      title: "Hitung cepat: latihan berhitung untuk orang dewasa",
      description:
        "Latihan hitung cepat untuk orang dewasa: soal dengan stopwatch, dari penjumlahan sampai pembagian. Level dan trik agar berhitung di luar kepala lebih cepat.",
      h1: "Hitung cepat: latihan «Matematika Cepat»",
      cluster: "hitung cepat · game matematika · berhitung cepat",
      lead:
        "Di «Matematika Cepat», latihan hitung cepat berjalan begini: Anda mendapat satu soal, beberapa pilihan jawaban, dan stopwatch. Pilih jawaban yang benar secepat mungkin: kecepatan memberi poin bonus. Dari semua game matematika di Brainura, inilah yang paling cepat.",
      howToPlay: [
        { title: "Baca", text: "Soal muncul di bagian atas layar." },
        { title: "Pilih", text: "Ketuk jawaban yang benar di antara pilihan yang ada." },
        { title: "Jangan berlama-lama", text: "Kecepatan memberi poin bonus untuk setiap jawaban benar." },
        { title: "Rekap", text: "Di akhir putaran Anda melihat ketepatan dan poin." },
      ],
      sections: [
        {
          id: "level",
          h2: "Hitung cepat: bagaimana level bertambah",
          blocks: [
            {
              t: "table",
              head: ["Level", "Operasi", "Pilihan jawaban"],
              rows: [
                ["1–10", "Penjumlahan, angka kecil", "3–4"],
                ["11–30", "+ pengurangan", "bertambah seiring level"],
                ["31–40", "+ perkalian", "bertambah seiring level"],
                ["41+", "+ pembagian; di puncak angka sampai 200", "sampai 6"],
              ],
            },
            {
              t: "p",
              text: "Dengan enam pilihan, perkiraan saja tidak lagi cukup. Level mengikuti hasil Anda, jadi latihan ini menjaga Anda di titik yang menuntut konsentrasi, tetapi masih bisa dimenangkan.",
            },
            shot("Matematika Cepat", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "trik",
          h2: "Berhitung di luar kepala lebih cepat: triknya",
          blocks: [
            {
              t: "table",
              head: ["Trik", "Contoh"],
              rows: [
                ["**Bulatkan lalu koreksi**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Pecah angkanya**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Perkirakan dulu**", "Di pilihan ganda, perkiraan kasar sering langsung menyingkirkan sebagian besar jawaban"],
                ["**Hafalkan titik tumpu**", "Kuadrat sampai 15 serta kelipatan 25 dan 12 membuat banyak hitungan jadi instan"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Ketepatan dulu, baru kecepatan. Jawaban cepat tapi salah lebih mahal daripada jawaban benar yang sedikit lebih lambat.",
            },
          ],
        },
        {
          id: "manfaat",
          h2: "Game matematika: mengapa berlatih saat dewasa",
          blocks: [
            {
              t: "p",
              text: "Menghitung di kepala adalah keterampilan seperti yang lain: latihan singkat dan teratur membuatnya lebih cepat dan lebih ringan. Berguna saat membagi tagihan di warung makan, membandingkan harga di pasar, atau memeriksa angka di tempat kerja. Game matematika hanya membuatnya lebih mudah untuk dilanjutkan.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Anggap latihan ini sebagai praktik keterampilan yang berguna, bukan «doping otak»: penelitian tentang latihan otak menemukan peningkatan paling jelas justru pada tugas yang dilatih. Soal hitungan untuk anak SD adalah kategori lain; game ini untuk orang dewasa.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Seberapa cepat refleks Anda?",
              text: "Kerjakan tes refleks gratis: klik begitu kotak berubah hijau.",
              button: "Ke tes",
            },
          ],
        },
      ],
      faq: [
        { q: "Game matematika apa yang cocok untuk orang dewasa?", a: "Yang menyesuaikan diri dengan level Anda dan menambahkan sedikit tekanan waktu. «Matematika Cepat» di Brainura melakukan keduanya, dan «Silang Matematika» menambahkan teka-teki tempat setiap angka harus benar di dua hitungan." },
        { q: "Operasi apa saja yang ada?", a: "Mula-mula penjumlahan, lalu pengurangan (mulai level 11), perkalian (mulai 31), dan pembagian (mulai 41)." },
        { q: "Bagaimana cara belajar menghitung di luar kepala dengan cepat?", a: "Dengan latihan singkat setiap hari dan beberapa trik: bulatkan lalu koreksi, pecah angkanya, dan hafalkan titik tumpu seperti kuadrat sampai 15. Kejar ketepatan dulu, kecepatan datang kemudian." },
        { q: "Apakah «Matematika Cepat» gratis?", a: "Ya, ini salah satu game gratis di Brainura, tanpa iklan." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
