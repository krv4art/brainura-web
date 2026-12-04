// Halaman permainan dalam Bahasa Melayu (04.12.2026, set yang sama seperti EN). Teras — docs/growth/seo/pages/games/<key>.ms.md.
// Mekanik seperti halaman bahasa Inggeris (disemak dalam kod aplikasi). Nama permainan seperti dalam aplikasi
// (lib/models/brain_training/exercise_names/ms.dart). Sapaan «anda», petikan “…”.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-04";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Nama permainan selalunya kata kunci utama: tidak diulang dalam teks alt dan kapsyen, pada halaman pendek ia berlebihan.
  alt: "Tangkapan skrin permainan dalam aplikasi Brainura",
  caption: "Beginilah rupa permainan ini dalam aplikasi Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять малайский интерфейс (capture_web.py --lang ms).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Permainan Premium",
  text: "Permainan Premium termasuk dalam langganan Premium.",
};

/** Alamat ujian dalam Bahasa Melayu. */
export const T = {
  memory: "/ujian-kognitif/ujian-ingatan",
  reaction: "/ujian-kognitif/ujian-masa-tindak-balas",
  schulte: "/ujian-kognitif/jadual-schulte",
  stroop: "/ujian-kognitif/ujian-stroop",
};

export const MS_GAMES: LocalizedGame[] = [
  // ───────────────────────── Permainan cari pasangan (Padan Kad) ─────────────────────────
  {
    key: "card-match",
    slug: "permainan-cari-pasangan",
    name: "Padan Kad",
    blurb: "Terbalikkan kad dan cari semua pasangan yang sama.",
    page: {
      title: "Permainan cari pasangan dalam talian untuk dewasa",
      description:
        "Permainan cari pasangan untuk dewasa: ingat kad, buka dua sekali gus dan cari semua pasangan. Papan 4×4 hingga 8×8 dan petua untuk mengingat lebih banyak.",
      h1: "Permainan cari pasangan dalam talian untuk dewasa",
      cluster: "permainan cari pasangan · padan kad · permainan ingatan",
      lead:
        "Permainan cari pasangan yang terkenal, tetapi untuk orang dewasa: selama beberapa saat anda melihat kad terbuka, kemudian membukanya dua demi dua dan mencari semua pasangan dengan kesilapan sesedikit mungkin. Di halaman ini permainan bermula serta-merta.",
      howToPlay: [
        { title: "Ingat", text: "Pada awal pusingan, semua kad terbuka seketika. Ingat sebanyak yang anda mampu." },
        { title: "Buka dua", text: "Kad tertutup semula. Dengan sentuhan, anda membuka dua." },
        { title: "Pasangan atau petunjuk", text: "Jika sama, ia kekal terbuka. Jika tidak, ia tertutup semula, tetapi anda kini tahu dua lokasi lagi." },
        { title: "Kosongkan papan", text: "Cari semua pasangan dengan kesilapan sesedikit mungkin: semakin kurang langkah yang tersasar, semakin baik keputusannya." },
      ],
      sections: [
        {
          id: "tahap",
          h2: "Permainan cari pasangan: bagaimana tahap meningkat",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "pasangan: dari papan 4×4 hingga 8×8" },
                { value: "3 s → 1 s", label: "untuk mengingat sebelum kad tertutup" },
                { value: "Percuma", label: "dalam aplikasi, tanpa iklan" },
              ],
            },
            {
              t: "table",
              head: ["Papan", "Pasangan", "Apa yang diperlukan"],
              rows: [
                ["**4×4**, tahap 1", "8", "Kad mudah diingat."],
                ["Papan sederhana", "bertambah secara beransur", "Ingat beberapa kad dengan pasti, bukan semua secara kabur."],
                ["**8×8**, tahap tinggi", "32", "Kaedah: lihat baris demi baris dan simpan setiap kad yang dilihat dalam ingatan."],
              ],
            },
            {
              t: "p",
              text: "Tahap mengikut keputusan anda: jika berjaya, ia naik; pada hari yang kurang baik, ia turun sedikit. Pada papan besar, jangan buka kad rawak jika anda sudah tahu pasangan yang pasti.",
            },
            shot("Padan Kad", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "petua",
          h2: "Padan kad: cara mengingat lebih banyak kad",
          blocks: [
            {
              t: "ul",
              items: [
                "**Sedikit tetapi pasti.** Semasa kad terbuka, ingat satu baris atau satu sudut. Sesiapa yang cuba menangkap seluruh papan biasanya tidak mengingat apa-apa dengan pasti.",
                "**Namakan apa yang dilihat.** “Kucing, atas kiri” yang disebut dalam hati kekal lebih lama dalam ingatan berbanding gambar sahaja.",
                "**Tepi dahulu.** Sudut dan tepi lebih mudah diingat berbanding petak di tengah papan besar.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Helah “pasangan percuma”",
              text: "Tidak tahu sebarang pasangan? Buka dahulu **kad baharu** yang belum pernah dibuka. Jika ia sepadan dengan kad yang diingat, pasangan itu milik anda.",
            },
          ],
        },
        {
          id: "apa-dilatih",
          h2: "Apa yang dilatih oleh permainan ingatan ini",
          blocks: [
            {
              t: "p",
              text: "Permainan ini bergantung pada **memori kerja visual** – menyimpan seketika rupa sesuatu dan di mana ia terletak. Setiap langkah yang tersasar menambah satu kad dan lokasi yang perlu diingat sehingga anda menemui pasangannya.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Permainan ini meningkatkan ingatan dalam kehidupan harian.",
                  fact: "Latihan pasti meningkatkan keputusan dalam permainan; bukti bahawa ia dipindahkan kepada ingatan harian hampir tiada.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Berapa rentang ingatan anda?",
              text: "Cuba ujian ingatan percuma dalam talian: nombor mengikut urutan dan terbalik, atau urutan dalam grid.",
              button: "Ke ujian",
            },
          ],
        },
      ],
      faq: [
        { q: "Bagaimana bermain permainan cari pasangan?", a: "Semua kad terletak dengan gambar ke bawah. Pada setiap giliran anda membuka dua: jika sama, pasangan itu milik anda; jika tidak, tutup semula dan ingat di mana ia terletak. Permainan tamat apabila semua pasangan ditemui." },
        { q: "Sesuaikah padan kad untuk dewasa dan warga emas?", a: "Ya: ia cara yang mudah dan menyeronokkan untuk menguji ingatan visual jangka pendek, manakala papan besar mencabar pemain berpengalaman juga. Harapkan kemajuan dalam permainan; janji tentang ingatan harian yang lebih baik tidak disokong kajian." },
        { q: "Berapa banyak kad dalam permainan ini?", a: "Dalam aplikasi Brainura permainan bermula dengan 16 kad (8 pasangan), pada tahap tertinggi ada 64 (32 pasangan)." },
        { q: "Adakah permainan ini percuma?", a: "Ya. “Padan Kad” ialah salah satu daripada 13 permainan percuma dalam aplikasi Brainura, tanpa iklan. Di halaman ini anda juga boleh terus bermain dalam talian." },
        { q: "Apakah strategi terbaik?", a: "Ingat beberapa lokasi dengan baik semasa kad terbuka, buka kad baharu sebelum meneka, tetapi ambil terus pasangan yang sudah diketahui. Pada papan besar, kaedah mengalahkan nasib." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Permainan 2048 (Gabung Nombor) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "permainan-2048",
    name: "Gabung Nombor",
    blurb: "Leret jubin, gabungkan nombor yang sama dan pergi sejauh mungkin.",
    page: {
      title: "Permainan 2048 dalam talian: peraturan dan strategi",
      description:
        "Permainan 2048 dalam talian: cara ia berfungsi, cara jubin bergabung dan strategi sudut untuk menang. “Gabung Nombor” tanpa pemasa dan tanpa iklan.",
      h1: "Permainan 2048: peraturan, strategi, rekod",
      cluster: "permainan 2048 · 2048 online · strategi 2048",
      lead:
        "Anda meleret semua jubin sekali gus, nombor yang sama bergabung menjadi jumlahnya, dan matlamatnya ialah jubin sebesar mungkin sebelum papan penuh. Strategi utama permainan 2048 mudah: simpan jubin terbesar di sudut.",
      howToPlay: [
        { title: "Leret", text: "Dengan anak panah, anda meleret semua jubin sekali gus ke satu arah." },
        { title: "Gabung", text: "Dua jubin yang sama menjadi satu dengan nilai berganda apabila bersentuhan: 2 + 2 = 4, 4 + 4 = 8 dan seterusnya." },
        { title: "Jubin baharu", text: "Selepas setiap langkah, jubin kecil baharu muncul pada petak kosong." },
        { title: "Semakin tinggi", text: "Permainan tamat apabila tiada langkah yang mengubah papan lagi. Keputusannya ialah jubin terbesar anda." },
      ],
      sections: [
        {
          id: "mata",
          h2: "Permainan 2048 dalam aplikasi Brainura: mata dan bintang",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "jubin untuk ★" },
                { value: "512", label: "jubin untuk ★★" },
                { value: "1024", label: "jubin untuk ★★★" },
              ],
            },
            {
              t: "p",
              text: "Dalam aplikasi Brainura permainan ini tiada tahap: setiap pusingan ialah teka-teki yang sama dan kesukarannya terletak pada papan itu sendiri. **Tiada pemasa dan tiada had langkah**, jadi “Gabung Nombor” ialah permainan Brainura yang tenang. Ia memberi ganjaran kepada mereka yang berfikir beberapa langkah ke depan, bukan refleks pantas.",
            },
            shot("Gabung Nombor", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "strategi",
          h2: "Strategi 2048: cara menang",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Pilih sudut", text: "Simpan jubin terbesar di situ. Hampir setiap pusingan yang baik dibina di sekitar sudut, dengan nombor besar di sepanjang satu tepi." },
                { title: "Main dalam dua atau tiga arah", text: "Kadang-kadang anda perlu meninggalkan sudut: ketika itu jubin kecil boleh mengambil tempat jubin besar." },
                { title: "Pastikan tepi penuh", text: "Jika baris jubin besar sentiasa penuh, langkah ke tepi tidak merosakkan susunan." },
                { title: "Gabungkan jubin kecil awal", text: "Dua dan empat yang bertaburan cepat memenuhkan papan dan menamatkan permainan." },
              ],
            },
            {
              t: "compare",
              good: { title: "Buat", items: ["Bina baris menurun di sepanjang tepi", "Fikir satu langkah ke depan sebelum setiap langkah", "Kemas jubin kecil awal"] },
              bad: { title: "Elak", items: ["Meleret ke keempat-empat arah", "Menarik jubin besar keluar dari sudut", "Membiarkan jubin kecil bertimbun"] },
            },
          ],
        },
        {
          id: "contoh",
          h2: "Cara jubin bergabung: contoh langkah",
          blocks: [
            {
              t: "table",
              head: ["Langkah", "Baris pada papan", "Apa yang berlaku"],
              rows: [
                ["Mula", "2 · 2 · 4 · 8", "Empat jubin dalam satu baris"],
                ["Ke kiri", "4 · 4 · 8 · —", "Dua angka 2 menjadi 4, yang lain beralih"],
                ["Ke kiri lagi", "8 · 8 · — · —", "Dua angka 4 menjadi 8"],
                ["Ke kiri lagi", "16 · — · — · —", "Dua angka 8 menjadi 16"],
              ],
              note: "Dalam satu langkah, jubin bergabung paling banyak sekali, jadi rantaian ini mengambil tiga langkah.",
            },
          ],
        },
        {
          id: "sejarah",
          h2: "Dari mana datangnya 2048",
          blocks: [
            {
              t: "p",
              text: "Permainan menggabungkan jubin menjadi sangat popular pada tahun 2014 selepas permainan web sumber terbuka yang matlamatnya jubin 2048 dan yang diilhamkan oleh permainan mudah alih terdahulu. Peraturannya dipelajari dalam beberapa saat, tetapi perancangannya mengejutkan dalamnya.",
            },
          ],
        },
      ],
      faq: [
        { q: "Adakah “Gabung Nombor” sama dengan 2048?", a: "Peraturannya sama: leret, gabungkan nombor yang sama dan jangan biarkan papan penuh. Dalam aplikasi Brainura, anda juga mendapat bintang untuk jubin 256, 512 dan 1024, bukan hanya 2048." },
        { q: "Ada pemasa?", a: "Tidak. Tiada pemasa dan tiada had langkah: anda boleh menimbang setiap langkah dengan tenang." },
        { q: "Cara main 2048 dan menang: apakah strategi terbaik?", a: "Simpan jubin terbesar di sudut, bina baris menurun di sepanjang tepinya dan elak langkah yang menarik jubin besar keluar dari sudut." },
        { q: "Apa yang dilatih oleh 2048?", a: "Merancang beberapa langkah ke depan dan melihat papan secara keseluruhan. Seperti mana-mana teka-teki, faedahnya kebanyakannya kekal dalam permainan itu sendiri: data tentang manfaat kepada kemahiran harian hampir tiada." },
        { q: "Adakah permainan ini percuma?", a: "Ya, “Gabung Nombor” percuma dalam aplikasi Brainura dan tanpa iklan. Di halaman ini anda boleh terus main 2048 online." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Anagram ─────────────────────────
  {
    key: "anagrams",
    slug: "anagram",
    name: "Anagram",
    blurb: "Susun huruf yang bercampur menjadi perkataan sebelum masa tamat.",
    page: {
      title: "Anagram dalam talian: susun huruf menjadi perkataan",
      description:
        "Anagram untuk dewasa: susun huruf yang bercampur menjadi perkataan sebelum masa tamat. Apa itu anagram, contoh bahasa Melayu, tahap dan petua.",
      h1: "Anagram: susun huruf menjadi perkataan",
      cluster: "anagram · susun huruf menjadi perkataan · apa itu anagram",
      lead:
        "Anagram ialah perkataan yang tersembunyi dalam huruf orang lain. Permainan ini mudah: anda mendapat segenggam huruf yang bercampur dan mencari perkataan di dalamnya sebelum masa tamat. Satu pusingan pendek, tetapi sukar untuk berhenti.",
      howToPlay: [
        { title: "Lihat", text: "Perhatikan huruf yang bercampur dan cari perkataan yang dibentuknya." },
        { title: "Taip", text: "Masukkan jawapan dan sahkan." },
        { title: "Bantuan", text: "Pada 50 tahap pertama anda boleh meminta petunjuk." },
        { title: "Pantas", text: "Setiap perkataan ada pemasanya sendiri. Selesaikan sebanyak yang anda mampu." },
      ],
      sections: [
        {
          id: "tahap",
          h2: "Anagram: bagaimana ia menjadi lebih sukar",
          blocks: [
            {
              t: "table",
              head: ["Tahap", "Perkataan", "Apa yang berubah"],
              rows: [
                ["1–10", "Mudah, kerap digunakan", "Kira-kira seminit setiap perkataan"],
                ["11–30", "Sederhana", "Kurang masa"],
                ["31–40", "Sukar", "Lebih kurang masa"],
                ["41–50", "Sukar", "**Huruf lebihan** yang bukan sebahagian daripada perkataan"],
                ["51+", "Sukar", "Huruf lebihan, **tanpa petunjuk**, di puncak bawah 20 saat"],
              ],
            },
            {
              t: "p",
              text: "Mulai tahap 41, tidak semua huruf yang kelihatan diperlukan; mulai tahap 51 tiada lagi bantuan. Bersama-sama, ini menjadikan permainan perkataan yang santai satu ujian perbendaharaan kata sebenar di bawah tekanan masa.",
            },
            shot("Anagram", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "lebih-pantas",
          h2: "Susun huruf menjadi perkataan: cara lebih pantas",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Cari imbuhan", text: "Banyak perkataan Melayu bermula dengan me-, ber-, pe- atau ke- dan berakhir dengan -an. Asingkan imbuhan dan yang tinggal ialah kata dasar yang pendek." },
                { title: "Cari diftong", text: "Gabungan seperti ai, au atau oi kerap muncul, terutamanya di hujung perkataan: pantai, pulau, amboi." },
                { title: "Cari suku kata", text: "Perkataan Melayu terbina daripada suku kata ringkas: ka, ta, ma, ng. Cuba susun huruf menjadi suku kata dahulu." },
                { title: "Sebut dengan kuat", text: "Huruf yang disebut dalam susunan baharu mendedahkan perkataan lebih cepat daripada merenungnya." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Contoh penyelesaian",
              text: "**PANAJAW** → asingkan akhiran -AN → tinggal J, A, W, A, P → cuba JAWAP- → **JAWAPAN**.",
            },
          ],
        },
        {
          id: "contoh",
          h2: "Contoh anagram dalam bahasa Melayu",
          blocks: [
            {
              t: "table",
              head: ["Perkataan", "Anagram"],
              rows: [
                ["**BATU**", "BUAT"],
                ["**LAGU**", "GULA"],
                ["**OTAK**", "KOTA"],
              ],
              note: "Setiap huruf digunakan tepat sekali, hanya susunannya berubah.",
            },
          ],
        },
        {
          id: "kenapa",
          h2: "Kenapa permainan perkataan menyeronokkan otak",
          blocks: [
            {
              t: "p",
              text: "Menyelesaikan anagram, iaitu mengacau huruf dan menyusunnya semula menjadi perkataan, memaksa anda mencari perkataan dalam ingatan melalui jalan luar biasa: bukan dari makna ke perkataan, tetapi dari segenggam huruf ke perkataan yang tersembunyi di dalamnya. Pencarian inilah yang menjadikan detik “aha” begitu menyeronokkan.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Bermain secara tetap mempercepat pencarian gabungan huruf dan perkataan. Tabiat yang baik, bukan terapi: menurut kajian permainan otak, kemajuan kebanyakannya kekal dalam tugasan yang dilatih.",
            },
          ],
        },
      ],
      faq: [
        { q: "Apa itu anagram?", a: "Perkataan atau ayat yang terhasil apabila huruf perkataan lain disusun semula, menggunakan setiap huruf sekali. “Batu” dan “buat” atau “lagu” dan “gula” ialah anagram." },
        { q: "Ada had masa?", a: "Ya. Setiap perkataan ada pemasanya sendiri: pada tahap mudah kira-kira seminit, pada tahap tertinggi bawah 20 saat." },
        { q: "Adakah ini penyelesai anagram?", a: "Tidak, ini permainan: anda sendiri yang menyusun perkataan. Penyelesai yang membentuk perkataan daripada huruf ialah alat yang berbeza." },
        { q: "Bagaimana main anagram sekarang juga?", a: "Di halaman ini: versi 60 saat di mana anda menyusun seberapa banyak perkataan yang mampu." },
        { q: "Adakah anagram percuma?", a: "Ya, “Anagram” ialah salah satu permainan percuma dalam aplikasi Brainura, tanpa iklan." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "cara-main-sudoku",
    name: "Sudoku",
    blurb: "Klasik 9×9, sudoku pepenjuru dan genap-ganjil, tanpa iklan.",
    page: {
      title: "Cara main sudoku: peraturan dan 3 teknik",
      description:
        "Cara main sudoku: peraturan, tiga teknik paling berguna dan tahap untuk pemula serta pemain berpengalaman. Sudoku tanpa iklan dalam aplikasi Brainura.",
      h1: "Cara main sudoku: peraturan dan tiga teknik",
      cluster: "cara main sudoku · sudoku online · cara selesaikan sudoku",
      lead:
        "Cara main sudoku mudah: isi setiap baris, setiap lajur dan setiap kotak 3×3 dengan nombor 1–9 tanpa ulangan. Mahu selesai lebih cepat? Mulakan dengan petak yang hanya muat satu nombor, kemudian cari nombor yang hanya ada satu tempat dalam kotaknya: begini anda menyelesaikan kebanyakan teka-teki.",
      howToPlay: [
        { title: "Isi grid", text: "Dalam setiap baris, lajur dan kotak 3×3 – nombor 1–9." },
        { title: "Tanpa ulangan", text: "Nombor tidak boleh berulang dalam baris, lajur atau kotak." },
        { title: "Ikut keselesaan anda", text: "Petak dahulu, kemudian nombor, atau nombor dahulu, kemudian petak. Panel nombor terletak terus di bawah grid." },
        { title: "Nota dan buat asal", text: "Catat calon dan buat asal setiap langkah. Nombor yang salah hilang dari grid." },
      ],
      sections: [
        {
          id: "teknik",
          h2: "Cara selesaikan sudoku: tiga teknik yang berbaloi",
          blocks: [
            {
              t: "table",
              head: ["Teknik", "Cara berfungsi"],
              rows: [
                ["**Tunggal tersembunyi**", "Sentiasa ikut satu nombor. Jika 7 hanya muat dalam satu petak dalam kotak, ia milik petak itu, walaupun petak itu ada calon lain."],
                ["**Tunggal jelas**", "Jika hanya tinggal satu nombor yang mungkin dalam petak, isikan."],
                ["**Pasangan**", "Dua petak dalam baris yang hanya muat dua nombor yang sama: nombor itu dipotong daripada petak lain dalam baris tersebut."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Petua untuk variasi",
              text: "Dalam sudoku pepenjuru, kedua-dua pepenjuru ialah dua “kumpulan” tambahan: semak juga yang itu. Dalam sudoku genap-ganjil, tanda “genap” atau “ganjil” mengurangkan calon petak separuh sebelum bermula.",
            },
          ],
        },
        {
          id: "pemula",
          h2: "Cara main sudoku untuk pemula: panduan dan tahap",
          blocks: [
            {
              t: "table",
              head: ["Tahap", "Teka-teki", "Apa yang berubah"],
              rows: [
                ["1–10", "Klasik", "46 nombor diberi, tanpa pemasa: cukup melihat dengan teliti"],
                ["11–30", "Klasik", "Kurang nombor diberi, had masa muncul"],
                ["31–50", "**Sudoku pepenjuru**", "Kedua-dua pepenjuru utama juga ada nombor 1–9"],
                ["mulai 51", "**Sudoku genap-ganjil**", "Setiap petak kosong ditanda genap atau ganjil"],
                ["Tertinggi", "Campuran", "Mod bertukar, hampir tidak lebih dua puluh nombor diberi"],
              ],
            },
            {
              t: "p",
              text: "Untuk pemula, ada satu peraturan: jangan meneka. Setiap nombor yang diisi mesti datang daripada peraturan, dan jika anda buntu, nota calon menunjukkan di mana langkah pasti seterusnya. Tahap awal sengaja tanpa pemasa supaya teknik dapat dilatih dengan tenang. Apabila tunggal tersembunyi dan jelas menjadi rutin, beralih ke pasangan: dengannya teka-teki yang lebih sukar juga terbuka dan grid penuh tanpa satu tekaan pun.",
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "iklan, tiada satu pun" },
                { value: "1", label: "penyelesaian setiap teka-teki, dicari dengan logik" },
                { value: "Percuma", label: "salah satu daripada 13 permainan percuma" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "kenapa",
          h2: "Apa yang sudoku beri dalam kehidupan harian",
          blocks: [
            {
              t: "p",
              text: "Sudoku tidak memerlukan pengiraan, hanya logik: setiap nombor yang diisi ialah kesimpulan kecil. Cara yang tenang dan mengasyikkan untuk fokus beberapa minit. Seperti mana-mana teka-teki, faedahnya kebanyakannya kekal dalam sudoku itu sendiri; bahawa ia dipindahkan kepada kemahiran lain belum dibuktikan. Tetapi jika anda mencari aplikasi sudoku online tanpa iklan dan dengan nota, Brainura menawarkan tepat itu.",
            },
          ],
        },
      ],
      faq: [
        { q: "Apakah peraturan sudoku?", a: "Grid 9×9 dibahagi kepada sembilan kotak 3×3. Dalam setiap baris, lajur dan kotak, setiap nombor 1–9 mesti muncul tepat sekali." },
        { q: "Bagaimana menyelesaikan sudoku dengan cepat?", a: "Isi dahulu semua petak yang hanya ada satu calon, kemudian cari tunggal tersembunyi nombor demi nombor. Nota membebaskan anda daripada mengingat calon, butang buat asal pula daripada takut tersilap." },
        { q: "Cara main sudoku untuk pemula?", a: "Pilih teka-teki mudah dengan banyak nombor diberi, bergerak nombor demi nombor dan jangan meneka. Tahap awal Brainura tiada pemasa, jadi anda belajar teknik tanpa tergesa-gesa." },
        { q: "Adakah aplikasi sudoku tanpa iklan?", a: "Brainura tiada iklan. Sudoku percuma, seperti 12 permainan lain; Premium membuka selebihnya daripada 26 permainan." },
        { q: "Apakah sudoku pepenjuru?", a: "Variasi di mana, selain baris, lajur dan kotak, setiap nombor 1–9 juga mesti muncul tepat sekali pada kedua-dua pepenjuru utama." },
        { q: "Adakah setiap sudoku ada satu penyelesaian?", a: "Ya, setiap teka-teki ada tepat satu penyelesaian dan anda menemuinya dengan logik." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Silang kata matematik (Silang Nombor) ─────────────────────────
  {
    key: "math-cross",
    slug: "silang-kata-matematik",
    name: "Silang Nombor",
    blurb: "Letakkan nombor supaya semua operasi dalam baris dan lajur betul.",
    page: {
      title: "Silang kata matematik: peraturan dan petua",
      description:
        "Silang kata matematik untuk dewasa: letakkan nombor dari bank supaya semua operasi betul. Peraturan, susunan operasi, petua dan tahap.",
      h1: "Silang kata matematik: peraturan dan petua",
      cluster: "silang kata matematik · teka teki matematik · teka silang kata matematik",
      lead:
        "Ini teka-teki berbentuk silang kata: setiap baris dan setiap lajur ialah operasi, dan nombor dari bank anda letakkan dalam petak kosong supaya semua persamaan betul. Setiap nombor dalam bank digunakan tepat sekali.",
      howToPlay: [
        { title: "Lihat grid", text: "Setiap baris dan setiap lajur ialah operasi." },
        { title: "Letak nombor", text: "Sentuh nombor dalam bank, kemudian petak kosong." },
        { title: "Setiap nombor sekali", text: "Sentuh nombor yang sudah diletak untuk mengambilnya semula. Nombor yang salah kembali ke bank." },
        { title: "Kiri ke kanan", text: "Operasi dibaca dari kiri ke kanan dan dari atas ke bawah, tanpa keutamaan darab." },
      ],
      sections: [
        {
          id: "contoh",
          h2: "Contoh, diselesaikan langkah demi langkah",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Baris: □ + 4 = 9", text: "Hanya satu nombor hilang dan ia terus kelihatan: 9 − 4 = **5**." },
                { title: "Lajur: 5 × □ = 15", text: "Di persilangan sudah ada lima, petak kosong muat **3**." },
                { title: "Semak bank", text: "Jika bank hanya ada satu angka 3, petak itu siap dan anda boleh teruskan dengan nombor lain." },
              ],
            },
            { t: "p", text: "Teka teki matematik seperti ini anda kenali daripada majalah. Silang kata ini tidak boleh dimainkan dalam talian: permainannya ada dalam aplikasi Brainura, di sini pula peraturan dan petua penyelesaian." },
          ],
        },
        {
          id: "apa-dilatih",
          h2: "Teka teki matematik untuk dewasa: apa yang dilatih",
          blocks: [
            {
              t: "p",
              text: "Sedikit mengira, banyak menyusun: setiap nombor mesti muat dalam dua operasi sekali gus, baris dan lajur. Anda sentiasa bertukar antara mengira dan menyemak, dan perlu ingat nombor bank yang sudah digunakan. Berbeza dengan teka silang kata matematik untuk murid sekolah, di sini logiknya untuk orang dewasa.",
            },
            {
              t: "compare",
              good: { title: "Apa yang menarik", items: ["Bukan sekadar mengira, tetapi memilih nombor yang betul", "Persilangan operasi ialah petunjuk", "Kesilapan terus kelihatan: nombor kembali"] },
              bad: { title: "Apa yang tidak perlu diharap", items: ["Pengiraan bertulis seperti di sekolah", "Meneka tidak membantu: bank terhad", "Kemenangan mudah pada tahap tinggi"] },
            },
          ],
        },
        {
          id: "susunan-operasi",
          h2: "Peraturan yang mengejutkan",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Tanpa keutamaan operasi",
              text: "Setiap operasi dikira tepat mengikut susunan bertulis: **3 + 4 × 2 = 14**, kerana 3 + 4 = 7 dan kemudian 7 × 2 = 14.",
            },
            shot("Silang Nombor", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "tahap",
          h2: "Tahap: dari tambah hingga bahagi",
          blocks: [
            {
              t: "table",
              head: ["Tahap", "Operasi"],
              rows: [
                ["1–4", "Tambah"],
                ["5–12", "+ tolak"],
                ["13–24", "+ darab"],
                ["mulai 25", "+ bahagi"],
              ],
            },
            { t: "p", text: "Grid berkembang **daripada 7 kepada 14 operasi**: lebih banyak petak kosong, nombor lebih besar dan rantaian operasi lebih panjang." },
          ],
        },
        {
          id: "penyelesaian",
          h2: "Cara menyelesaikan silang kata matematik",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Mula dengan satu petak kosong", text: "Dalam operasi yang kehilangan satu nombor, anda terus mengira petak itu." },
                { title: "Guna bank", text: "Setiap nombor ada sekali. Jika hanya satu nombor bank muat dalam petak, letakkan: ia tidak lagi muat di petak lain." },
                { title: "Persilangan ialah kunci", text: "Nombor di persilangan dua operasi mesti muat dalam baris dan lajur." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Apakah silang kata matematik?", a: "Grid di mana, menggantikan perkataan, baris dan lajur membentuk operasi. Anda meletakkan nombor yang hilang supaya setiap persamaan betul." },
        { q: "Bagaimana menyelesaikan teka teki matematik seperti ini?", a: "Mula dengan operasi yang kehilangan satu nombor dan bandingkan dengan bank: setiap nombor digunakan sekali. Persilangan dua operasi membantu menyingkirkan calon yang tidak sesuai." },
        { q: "Kenapa 3 + 4 × 2 sama dengan 14 di sini?", a: "Setiap operasi dalam grid dikira tegas dari kiri ke kanan, tanpa keutamaan: mula-mula 3 + 4 = 7, kemudian 7 × 2 = 14." },
        { q: "Adakah “Silang Nombor” percuma?", a: "Ia permainan Premium yang termasuk dalam langganan Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Permainan perkataan (Kumpulan Kata) ─────────────────────────
  {
    key: "word-groups",
    slug: "permainan-perkataan",
    name: "Kumpulan Kata",
    blurb: "Susun perkataan pada papan ke dalam kumpulan tersembunyi.",
    page: {
      title: "Permainan perkataan: cari kumpulan tersembunyi",
      description:
        "Permainan perkataan dalam aplikasi Brainura: susun perkataan ke dalam kumpulan tersembunyi, elak perangkap dua makna. Peraturan dan petua.",
      h1: "Permainan perkataan: cari kategori tersembunyi",
      cluster: "permainan perkataan · permainan kumpulan perkataan · teka teki perkataan",
      lead:
        "Dalam permainan perkataan ini, setiap perkataan pada papan milik tepat satu kumpulan tersembunyi dan tugas anda ialah mencari semuanya. Perangkapnya: ada perkataan yang kelihatan seperti milik dua kumpulan sekali gus.",
      howToPlay: [
        { title: "Lihat papan", text: "Setiap perkataan milik satu kumpulan tersembunyi." },
        { title: "Pilih kumpulan", text: "Sentuh perkataan satu kumpulan. Kumpulan dikunci apabila anda memilih perkataan terakhir." },
        { title: "Tersilap?", text: "Pilihan salah berkelip merah dan dibatalkan." },
        { title: "Tahap lebih tinggi", text: "Kemudian muncul perkataan tanpa kumpulan, kategori yang lebih rapat dan pemasa." },
      ],
      sections: [
        {
          id: "kesukaran",
          h2: "Permainan perkataan: dari mana datangnya kesukaran",
          blocks: [
            { t: "p", text: "Kesukaran di sini tidak bertambah dengan bilangan perkataan, tetapi dengan **perangkap**:" },
            {
              t: "ul",
              items: [
                "**Perkataan dua makna** yang meyakinkan muat dalam dua kategori pada papan yang sama.",
                "**Kategori rapat** yang maknanya hampir bertindih.",
                "**Perkataan lebihan** yang bukan milik mana-mana kumpulan.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Kumpulan yang jelas selalunya perangkap",
              text: "Cari dahulu kumpulan tanpa perkataan yang boleh dipertikai, tinggalkan yang menggoda untuk kemudian.",
            },
            shot("Kumpulan Kata", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "contoh",
          h2: "Permainan kumpulan perkataan: perangkap dalam contoh",
          blocks: [
            {
              t: "table",
              head: ["Perkataan", "Kumpulan yang mungkin"],
              rows: [
                ["**MATA**", "Anggota badan atau mata pelajaran / mata wang"],
                ["**BULAN**", "Benda di langit atau unit masa"],
                ["**KAKI**", "Anggota badan atau unit ukuran panjang"],
                ["**HATI**", "Organ dalaman atau perasaan"],
              ],
              note: "Contoh perkataan, bukan sebahagian papan sebenar: ia menunjukkan bagaimana dua makna menjadi perangkap.",
            },
          ],
        },
        {
          id: "penyelesaian",
          h2: "Cara menyelesaikan papan",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Cari perkataan satu makna", text: "Perkataan dengan satu makna mendedahkan kategorinya dengan pasti." },
                { title: "Cari dua makna", text: "Perkataan yang muat dua tema ialah perangkap." },
                { title: "Kira", text: "Jika kumpulan nampak lebih satu perkataan, salah satunya milik tempat lain." },
                { title: "Yang paling sukar di akhir", text: "Apabila semua yang lain sudah di tempatnya, ia selalunya selesai sendiri." },
              ],
            },
          ],
        },
        {
          id: "bahasa",
          h2: "Permainan sendiri untuk setiap bahasa",
          blocks: [
            {
              t: "p",
              text: "Permainan ini tiada satu strategi yang betul, tetapi tertib membantu: mula-mula seluruh papan dengan mata, kemudian kumpulan yang pasti, akhir sekali perkataan yang boleh dipertikai. Sesiapa yang bermula dengan perkataan pertama yang menarik perhatian selalunya terjerat sejak langkah pertama. Menyebut dengan kuat apa yang menghubungkan perkataan juga membantu: “semuanya haiwan” atau “semuanya boleh dikunci”. Kategori yang dinamakan lebih mudah disemak dengan perkataan lain dan mendedahkan perkataan yang hanya kelihatan seperti miliknya. Jika buntu, cari kumpulan yang paling kurang jelas: selalunya itu jalan terpendek ke sasaran.",
            },
            {
              t: "p",
              text: "Set perkataan bukan terjemahan. Setiap bahasa ada perkataan dan kategori sendiri yang disusun berasingan, kerana perangkap yang baik hanya berfungsi dalam satu bahasa: permainan kata dan makna berganda jarang bertahan selepas diterjemah. Set Bahasa Melayu disusun daripada perkataan Melayu yang banyak makna.",
            },
          ],
        },
      ],
      faq: [
        { q: "Apakah permainan perkataan ini?", a: "Teka teki perkataan di mana perkataan dihubungkan oleh makna: kategori, tema atau sifat bersama. Di sini anda menyusun perkataan pada papan ke dalam kumpulan yang betul." },
        { q: "Kenapa satu perkataan muat dua kumpulan?", a: "Memang sengaja. Perkataan yang seolah-olah milik dua kategori ialah sumber utama kesukaran. Tetapi hanya satu susunan meletakkan setiap perkataan dalam kumpulan yang betul." },
        { q: "Adakah permainan ini percuma?", a: "Ya, dalam aplikasi Brainura ia percuma dan tanpa iklan." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Congak (Kira Pantas) ─────────────────────────
  {
    key: "quick-math",
    slug: "congak",
    name: "Kira Pantas",
    blurb: "Congak ikut masa: dari tambah mudah hingga operasi berbilang langkah.",
    page: {
      title: "Congak: latihan kira dalam kepala untuk dewasa",
      description:
        "Congak untuk dewasa: operasi ikut masa, dari tambah hingga bahagi. Tahap dan petua congak matematik supaya anda mengira dalam kepala dengan lebih pantas.",
      h1: "Congak: latihan mengira pantas",
      cluster: "congak · congak matematik · latihan congak",
      lead:
        "Congak ialah mengira dalam kepala tanpa kertas atau kalkulator. Anda mendapat satu operasi, beberapa pilihan jawapan dan pemasa. Pilih yang betul secepat mungkin: kelajuan memberi mata tambahan. Begitulah anda berlatih dalam pusingan pendek.",
      howToPlay: [
        { title: "Baca", text: "Operasi muncul di bahagian atas skrin." },
        { title: "Pilih jawapan", text: "Sentuh jawapan yang betul antara pilihan yang ditawarkan." },
        { title: "Jangan ragu", text: "Kelajuan memberi mata tambahan untuk setiap jawapan betul." },
        { title: "Keputusan", text: "Di akhir pusingan anda nampak ketepatan dan mata." },
      ],
      sections: [
        {
          id: "tahap",
          h2: "Tahap: dari tambah hingga bahagi",
          blocks: [
            {
              t: "table",
              head: ["Tahap", "Operasi", "Pilihan jawapan"],
              rows: [
                ["1–10", "Tambah, nombor kecil", "3–4"],
                ["11–30", "+ tolak", "bertambah dengan tahap"],
                ["31–40", "+ darab", "bertambah dengan tahap"],
                ["41+", "+ bahagi; di puncak nombor hingga 200", "hingga 6"],
              ],
            },
            {
              t: "p",
              text: "Dengan enam pilihan, anggaran sahaja tidak lagi cukup. Tahap mengikut keputusan anda, jadi latihan ini mengekalkan anda di tempat yang memerlukan tumpuan tetapi kemenangan masih mungkin.",
            },
            shot("Kira Pantas", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "petua",
          h2: "Congak matematik: petua",
          blocks: [
            {
              t: "table",
              head: ["Petua", "Contoh"],
              rows: [
                ["**Bundarkan dan betulkan**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Pecahkan nombor**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Anggar dahulu**", "Ketika memilih jawapan, anggaran kasar selalunya terus menyingkirkan kebanyakan pilihan"],
                ["**Hafal titik rujukan**", "Kuasa dua hingga 15 serta gandaan 25 dan 12 menjadikan banyak operasi serta-merta"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Ketepatan dahulu, kemudian kelajuan. Jawapan salah yang pantas lebih mahal daripada jawapan betul yang sedikit lebih perlahan.",
            },
          ],
        },
        {
          id: "kenapa",
          h2: "Congak semasa dewasa: kenapa berlatih",
          blocks: [
            {
              t: "p",
              text: "Congak ialah kemahiran seperti yang lain: latihan congak yang pendek dan tetap menjadikannya lebih pantas dan mudah. Berguna ketika membahagi bil di restoran, membandingkan harga atau menyemak angka di tempat kerja. Permainan matematik dalam talian hanyalah cara mudah untuk tidak meninggalkan latihan.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Anggap latihan ini sebagai membina kemahiran berguna, bukan “penguat otak”: kajian latihan otak menemui kemajuan paling jelas dalam tugasan yang dilatih. Lembaran congak sekolah ialah kategori berasingan (dan “congkak” ialah permainan papan tradisional); permainan ini untuk orang dewasa.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Seberapa pantas refleks anda?",
              text: "Cuba ujian masa tindak balas percuma: klik apabila ruang bertukar hijau.",
              button: "Ke ujian",
            },
          ],
        },
      ],
      faq: [
        { q: "Latihan mengira apa yang sesuai untuk orang dewasa?", a: "Latihan yang menyesuaikan diri dengan tahap anda dan menambah sedikit tekanan masa. “Kira Pantas” dalam aplikasi Brainura melakukan kedua-duanya, manakala “Silang Nombor” menambah teka-teki di mana setiap nombor mesti muat dalam dua operasi." },
        { q: "Operasi apa yang ada?", a: "Mula-mula tambah, kemudian tolak (mulai tahap 11), darab (mulai 31) dan bahagi (mulai 41)." },
        { q: "Bagaimana belajar congak dengan cepat?", a: "Latihan harian yang pendek dan beberapa helah: bundarkan dan betulkan, pecahkan nombor dan hafal titik rujukan seperti kuasa dua hingga 15. Kejar ketepatan dahulu, kelajuan datang kemudian." },
        { q: "Adakah “Kira Pantas” percuma?", a: "Ya, ia salah satu permainan percuma dalam aplikasi Brainura, tanpa iklan." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
