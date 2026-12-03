// Halaman game berbahasa Indonesia, bagian kedua (03.12.2026). Inti kata kunci — docs/growth/seo/pages/games/<key>.id.md.
// Sapaan «Anda»; nama game seperti di aplikasi.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./id-games";

const U = "2026-12-03";

export const ID_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Blok Kota (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Blok Kota",
    blurb: "Teka-teki Jepang Shikaku: bagi kisi menjadi persegi panjang sesuai angkanya.",
    page: {
      title: "Shikaku: aturan teka-teki logika dari Jepang",
      description:
        "Shikaku adalah teka-teki logika dari Jepang: bagi kisi menjadi persegi panjang yang luasnya sama dengan angka di dalamnya. Aturan, tips, dan level.",
      h1: "Shikaku: teka-teki logika dengan persegi panjang",
      cluster: "Shikaku · teka-teki logika · puzzle Jepang",
      lead:
        "Shikaku adalah teka-teki logika dari Jepang: Anda membagi kisi menjadi persegi panjang sehingga masing-masing berisi tepat satu angka dan angka itu sama dengan luas persegi panjangnya. Yang dihitung hanya kotak, sisanya logika. Di Brainura game ini bernama «Blok Kota».",
      howToPlay: [
        { title: "Gambar", text: "Geser jari di kisi untuk menggambar persegi panjang." },
        { title: "Satu angka per potong", text: "Setiap persegi panjang berisi tepat satu angka." },
        { title: "Luas = angka", text: "Jumlah kotaknya sama dengan angka tersebut." },
        { title: "Tutup semuanya", text: "Tutup seluruh kisi tanpa celah dan tanpa tumpang tindih. Ketuk persegi panjang untuk menghapusnya." },
      ],
      sections: [
        {
          id: "bentuk",
          h2: "Persegi panjang apa saja yang mungkin untuk setiap angka",
          blocks: [
            {
              t: "table",
              head: ["Angka", "Persegi panjang yang mungkin", "Cara membantunya"],
              rows: [
                ["1", "1×1", "Selalu satu kotak: langsung gambar"],
                ["4", "1×4, 2×2, 4×1", "Tiga bentuk, sering hanya satu yang muat"],
                ["5, 7 (prima)", "1×5, 5×1 · 1×7, 7×1", "Hanya garis lurus: paling banyak dua arah"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Empat bentuk: tunggu sampai tetangganya jelas"],
              ],
            },
            shot("Blok Kota", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "cara-menyelesaikan",
          h2: "Cara menyelesaikan Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Mulai dari yang jelas", text: "Angka 1 dan angka di sudut atau yang terjepit di antara angka lain sering hanya punya satu bentuk yang mungkin." },
                { title: "Lihat kotak kosong", text: "Jika sebuah kotak hanya bisa dijangkau persegi panjang dari satu angka, kotak itu miliknya. Ini sering membuka teka-teki yang macet." },
                { title: "Manfaatkan bilangan prima", text: "Angka 5 atau 7 selalu berupa garis lurus: paling banyak dua arah yang perlu dicek." },
                { title: "Periksa setelah setiap langkah", text: "Setiap persegi panjang membatasi pilihan tetangganya. Lihat angka tetangga mana yang kini sudah jelas." },
              ],
            },
          ],
        },
        {
          id: "teka-teki-logika",
          h2: "Teka-teki logika dari Jepang: level dan asal-usul",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "kisi pertama, dengan banyak bantuan" },
                { value: "10×10", label: "kisi terbesar, dengan bantuan lebih sedikit" },
                { value: "1", label: "solusi per teka-teki, tanpa menebak" },
              ],
            },
            {
              t: "p",
              text: "Kisinya membesar melalui 6×6, 7×7, dan 8×8 sampai 9×9 dan 10×10. Teka-teki ini berasal dari Jepang, tempat majalah teka-teki membuatnya terkenal; seperti teka-teki logika lain dari aliran yang sama, ia diselesaikan tanpa menebak. Di dunia namanya **Shikaku** («membagi menjadi persegi»), di Brainura «Blok Kota». Berbeda dengan teka-teki logika jebakan atau tebak-tebakan lucu, di sini tidak ada pertanyaan menjebak: hanya angka, kotak, dan penalaran.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Apa aturan Shikaku?", a: "Bagi kisi menjadi persegi panjang sehingga masing-masing berisi tepat satu angka dan luasnya sama dengan angka itu. Setiap kotak hanya termasuk satu persegi panjang." },
        { q: "Apakah perlu menebak?", a: "Tidak. Setiap teka-teki di Brainura punya tepat satu solusi, yang ditemukan hanya dengan logika." },
        { q: "Teka-teki logika apa yang mirip Shikaku?", a: "Sudoku dan kakuro termasuk keluarga yang sama: teka-teki angka di atas kisi. Sudoku juga ada di Brainura." },
        { q: "Apakah «Blok Kota» gratis?", a: "Ini game Premium, bagian dari langganan Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Menggambar Cermin (menggambar simetris) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "menggambar-simetris",
    name: "Menggambar Cermin",
    blurb: "Gambar separuh lain dari gambar, simetris terhadap sumbunya.",
    page: {
      title: "Menggambar simetris: lengkapi separuh bayangan cermin",
      description:
        "Menggambar simetris sebagai game kemampuan spasial: lengkapi separuh bayangan cermin sebuah gambar, kotak demi kotak. Aturan, level, dan tips.",
      h1: "Menggambar simetris: lengkapi gambarnya",
      cluster: "menggambar simetris · menggambar cermin · kemampuan spasial",
      lead:
        "Separuh gambar ada di atas kisi. Gambarlah separuh lainnya: bayangan persis dari cermin yang diletakkan di sumbu bergaris putus-putus, dengan jari, kotak demi kotak.",
      howToPlay: [
        { title: "Mulai dari sumbu", text: "Ketuk titik awal di garis putus-putus." },
        { title: "Gambar", text: "Gerakkan jari. Garisnya tetap lurus, dan saat Anda berbelok, sebuah sudut tercatat." },
        { title: "Perbaiki dengan hati-hati", text: "Jika Anda kembali di atas garis sendiri, garis itu terhapus, tetapi setiap sudut yang terhapus mengurangi ketepatan." },
        { title: "Tujuan", text: "Capai lingkaran akhir dan lihat seberapa tepat separuh gambar Anda." },
      ],
      sections: [
        {
          id: "mengapa-sulit",
          h2: "Mengapa menggambar simetris lebih sulit dari kelihatannya",
          blocks: [
            {
              t: "p",
              text: "Cermin membalik kiri dan kanan, tetapi atas dan bawah tetap di tempatnya. Tangan ingin menyalin bentuk apa adanya, jadi setiap belokan adalah keputusan kecil: ke arah sumbu atau menjauh? Makin jauh garis dari sumbu, makin mudah jaraknya meleset: salah satu kotak di sudut pertama terbawa sampai akhir.",
            },
            {
              t: "table",
              head: ["Level", "Yang terlihat saat menggambar"],
              rows: [
                ["1–10", "Jalur yang benar, sebagai jejak samar"],
                ["11+", "Tidak ada: Anda menggambar tanpa petunjuk, solusinya muncul di akhir"],
                ["Lebih tinggi", "Lebih banyak sudut dan lebih banyak potongan gambar terpisah"],
              ],
            },
            shot("Menggambar Cermin", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "simetri",
          h2: "Menggambar cermin di atas kisi: aturannya dalam tiga baris",
          blocks: [
            {
              t: "p",
              text: "Simetri cermin ada di mana-mana: di sayap kupu-kupu, di banyak fasad bangunan, di sehelai daun, di wajah kita sendiri yang tidak pernah simetris sempurna. Karena terus melihatnya, simetri tampak mudah ditiru. Otak langsung mengenali bentuk simetris, tetapi membangunnya titik demi titik itu lain soal: otak harus mengukur jarak dan membalik arah di kepala. Karena itu menggambar simetris adalah latihan yang baik untuk kemampuan spasial, dan berbeda dari lembar latihan simetri lipat untuk anak sekolah.",
            },
            {
              t: "table",
              head: ["Di contoh", "Di separuh yang Anda gambar"],
              rows: [
                ["Dua kotak di kiri sumbu", "Dua kotak di kanan sumbu"],
                ["Garis ke kanan atas", "Garis ke kiri atas"],
                ["Sudut di atas", "Sudut di ketinggian yang sama"],
              ],
              note: "Jarak dari sumbu tetap sama, arah horizontal terbalik, tinggi tidak berubah.",
            },
          ],
        },
        {
          id: "tips",
          h2: "Cara menggambar separuh lainnya dengan tepat",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Ikuti dulu dengan mata", text: "Satu pandangan menyusuri contoh sebelum mulai menghemat banyak penghapusan." },
                { title: "Hitung kotak, jangan mengira-ngira", text: "Setiap sudut cerminan berjarak sama dari sumbu seperti sudut aslinya." },
                { title: "Dari sudut ke sudut", text: "Temukan sudut berikutnya di contoh, cerminkan posisinya, baru tarik garisnya." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Bukan tes menggambar cermin di laboratorium",
              text: "Dalam tugas laboratorium klasik Anda menelusuri bentuk sambil melihat tangan hanya lewat cermin. Di sini Anda melihat tangan seperti biasa, dan separuh cerminannya Anda gambar sendiri.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Apa yang dilatih menggambar simetris?", a: "Kemampuan spasial: menyimpan bentuk di kepala dan membaliknya. Latihan yang menyenangkan untuk kemampuan itu; janji manfaat besar bagi otak tidak didukung penelitian." },
        { q: "Apakah sama dengan menggambar dengan dua tangan sekaligus?", a: "Tidak. Menggambar dengan dua tangan sekaligus melatih koordinasi: untuk itu Brainura punya game «Menggambar Sinkron». Di sini satu tangan menggambar separuh cerminannya." },
        { q: "Apakah ini tes menggambar cermin?", a: "Bukan. Di tes klasik Anda menelusuri bentuk sambil melihat tangan di cermin. Di sini Anda melihat tangan seperti biasa dan menggambar sendiri separuh cerminannya." },
        { q: "Apakah game ini gratis?", a: "Ini game Premium, bagian dari langganan Premium." },
      ],
      updated: U,
    },
  },
  // ───────────────────────── Tebak Emosi (ekspresi wajah) ─────────────────────────
  {
    key: "read-the-face",
    slug: "ekspresi-wajah",
    name: "Tebak Emosi",
    blurb: "Sebutkan emosi di wajah, dari senyum lebar sampai kilasan rasa jijik yang meremehkan.",
    page: {
      title: "Ekspresi wajah: game mengenali emosi",
      description:
        "«Tebak Emosi»: kenali emosi dari ekspresi wajah, dari senyum sampai rasa meremehkan, dan bedakan ekspresi yang mirip. Tips dan cara kerja game-nya.",
      h1: "Ekspresi wajah: membaca emosi di wajah",
      cluster: "ekspresi wajah · mengenali emosi · ekspresi mikro",
      lead:
        "Ekspresi wajah adalah gerakan otot wajah yang menunjukkan emosi. Idenya sederhana: sebuah wajah muncul dan Anda menyebut emosi yang ditunjukkannya. Di level tinggi ekspresinya makin halus, hanya terlihat sekejap, atau hanya matanya yang tampak. Begitulah Anda berlatih membaca emosi di wajah dalam putaran singkat.",
      howToPlay: [
        { title: "Lihat", text: "Sebuah wajah muncul. Ketuk emosi yang ditunjukkannya." },
        { title: "Jawab cepat", text: "Makin cepat Anda menjawab, makin banyak poin per wajah." },
        { title: "Belajar dari kesalahan", text: "Salah? Wajah muncul dengan ekspresi penuh dan nama yang benar berkedip." },
        { title: "Lanjutkan", text: "Emosi makin halus, pilihan jawaban makin mirip. Nanti wajah hanya berkedip, kadang hanya matanya yang terlihat." },
      ],
      sections: [
        {
          id: "mengenali-emosi",
          h2: "Mengenali emosi: cara membedakan ekspresi wajah",
          blocks: [
            {
              t: "table",
              caption: "Yang perlu diperhatikan",
              head: ["Emosi", "Tandanya"],
              rows: [
                ["**Senang** (tulus)", "Pipi terangkat, muncul kerutan tawa di sekitar mata. Senyum sopan sering hanya di mulut."],
                ["**Terkejut**", "Alis terangkat melengkung, mata terbuka lebar, rahang turun."],
                ["**Takut**", "Mata juga terbuka lebar, tetapi alis saling mendekat, bibir tertarik ke samping."],
                ["**Marah**", "Alis turun dan bertaut, bibir terkatup rapat."],
                ["**Jijik**", "Hidung mengernyit, bibir atas terangkat."],
                ["**Meremehkan**", "Hanya di satu sisi: satu sudut mulut menegang dan terangkat."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Takut atau terkejut?",
              text: "Pada keduanya mata terbuka lebar. Lihat alisnya: melengkung berarti terkejut, bertaut berarti takut.",
            },
            shot("Tebak Emosi", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "wajah",
          h2: "Wajah yang digambar oleh kode: cara membuatnya",
          blocks: [
            {
              t: "p",
              text: "Wajah-wajah ini digambar oleh aplikasi sendiri, berangkat dari gerakan otot yang membentuk setiap ekspresi, sesuai **Facial Action Coding System (FACS)** yang dipakai para peneliti. Dengan begitu game bisa mengatur dengan tepat seberapa kuat sebuah ekspresi dan menunjukkan emosi yang sama di wajah dengan usia dan penampilan berbeda.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "emosi: enam yang klasik dan rasa meremehkan" },
                { value: "1", label: "di antaranya hanya tampak di satu sisi wajah" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Bagaimana dengan ekspresi mikro?",
              text: "Kilasan wajah yang singkat di level tinggi mengingatkan pada apa yang disebut ekspresi mikro. Tetapi ini latihan memperhatikan wajah, bukan «pendeteksi kebohongan»: dari ekspresi tidak bisa dipastikan apakah seseorang berbohong.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Apakah mengenali emosi bisa dipelajari?", a: "Dengan latihan, orang mengenali ekspresi wajah lebih cepat dan lebih tepat dalam tugas seperti ini. Dalam percakapan nyata, situasi, suara, dan sikap tubuh juga berpengaruh: anggap game ini latihan perhatian, bukan tes empati." },
        { q: "Emosi apa saja yang ada di game ini?", a: "Senang, sedih, marah, takut, terkejut, jijik, dan meremehkan, dalam berbagai intensitas." },
        { q: "Apakah ini tes kecerdasan emosional?", a: "Bukan. Tes kecerdasan emosional adalah kuesioner tentang perilaku dan hubungan. «Tebak Emosi» adalah game mengenali ekspresi wajah." },
        { q: "Apakah game ini gratis?", a: "Ini game Premium, bagian dari langganan Premium. Premium juga berisi «Baca Wajah», game yang lebih cepat dengan ekspresi menyenangkan dan tidak menyenangkan." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Menelusuri Garis ─────────────────────────
  {
    key: "line-tracing",
    slug: "menelusuri-garis",
    name: "Menelusuri Garis",
    blurb: "Ikuti satu garis dengan mata di tengah gumpalan garis dan temukan ujungnya.",
    page: {
      title: "Menelusuri garis: latihan persepsi visual",
      description:
        "«Menelusuri Garis»: ikuti satu garis di tengah gumpalan garis kusut hanya dengan mata dan temukan ujungnya. Latihan persepsi visual untuk orang dewasa.",
      h1: "Menelusuri garis dengan mata",
      cluster: "menelusuri garis · mengikuti garis · persepsi visual",
      lead:
        "Di kiri ada angka, di kanan ada huruf, di tengah ada gumpalan garis yang saling bersilangan. Ikuti satu garis hanya dengan mata dan ketuk huruf tempat garis itu berakhir. Ini bukan lembar kerja anak TK: puluhan persilangan dan sebuah stopwatch.",
      howToPlay: [
        { title: "Temukan awalnya", text: "Di bawah gumpalan muncul sebuah angka. Temukan garisnya di sebelah kiri." },
        { title: "Ikuti dengan mata", text: "Ikuti garis itu di setiap persilangan, tanpa jari." },
        { title: "Ketuk ujungnya", text: "Ketuk huruf tempat garis berakhir." },
        { title: "Lanjutkan", text: "Di level tinggi garis, persilangan, dan lilitan bertambah." },
      ],
      sections: [
        {
          id: "asal-usul",
          h2: "Dari mana idenya",
          blocks: [
            {
              t: "p",
              text: "Game ini didasarkan pada tugas dalam **Groffman Visual Tracing Test**, yang dikenal dari penelitian tentang penglihatan dan perhatian: Anda harus mengikuti satu garis dengan mata di dalam gumpalan, tanpa bantuan jari. Mata harus tetap di satu jalur sementara puluhan jalur lain berusaha menariknya.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Coba di kertas",
              text: "Gambar lima garis panjang yang berkelok dan sesering mungkin bersilangan, tulis angka di kiri dan huruf di kanan, lalu minta seseorang menyebut hanya dengan mata di mana garis 3 berakhir. Lalu tukar peran. Anda akan cepat melihat bahwa persilangan bersudut lancip paling sulit: di game pun kesalahan paling banyak terjadi di sana.",
            },
            shot("Menelusuri Garis", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "tips",
          h2: "Latihan mengikuti garis: cara agar tidak kehilangan jalur",
          blocks: [
            {
              t: "ul",
              items: [
                "**Pelan-pelan di persilangan.** Kesalahan paling banyak terjadi di tempat dua garis bertemu dengan sudut lancip. Sebelum lanjut, lihat ke mana garisnya pergi.",
                "**Tanpa tangan.** Dengan jari lebih mudah, dan justru karena itu game ini tentang mata.",
                "**Kehilangan garis? Mulai lagi.** Kembali ke awal alih-alih menebak di tengah gumpalan.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Satu latihan lagi khusus untuk mata",
              text: "Tabel Schulte: temukan angka 1 sampai 25 secara berurutan, dengan penglihatan tepi.",
              button: "Coba online",
            },
          ],
        },
      ],
      faq: [
        { q: "Apa yang dilatih game ini?", a: "Mengikuti satu garis di antara unsur yang mengganggu butuh gerakan mata yang mengikuti dan perhatian selektif. Seperti di setiap game latihan otak, Anda terutama makin baik di game itu sendiri." },
        { q: "Mengapa tidak boleh mengikuti garis dengan jari?", a: "Dengan jari jauh lebih mudah: jari menjaga posisi sementara pandangan melenceng. Tujuannya agar hanya pandangan yang menjaga jalur." },
        { q: "Apakah ini latihan persepsi visual untuk anak?", a: "Lembar latihan persepsi visual untuk anak prasekolah melatih hal lain. Game ini untuk orang dewasa: puluhan garis yang bersilangan, lilitan, dan stopwatch." },
        { q: "Apakah game ini gratis?", a: "Ya, ini salah satu game gratis di Brainura, tanpa iklan." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (teka-teki matematika gambar) ─────────────────────────
  {
    key: "mathmoji",
    slug: "teka-teki-matematika-gambar",
    name: "Mathmoji",
    blurb: "Hitungan dengan gambar: cari nilai setiap simbol dan selesaikan baris terakhir.",
    page: {
      title: "Teka-teki matematika gambar: teka-teki emoji",
      description:
        "Teka-teki matematika gambar untuk orang dewasa: cari angka di balik setiap simbol dan selesaikan hitungan terakhir. Contoh yang dipecahkan dan jebakannya.",
      h1: "Teka-teki matematika gambar: game «Mathmoji»",
      cluster: "teka-teki matematika gambar · teka-teki gambar logika · teka-teki emoji",
      lead:
        "Beberapa hitungan tempat simbol menggantikan angka. Cari nilai setiap gambar dan selesaikan baris terakhir. Teka-teki seperti ini beredar di media sosial; di Brainura game-nya bernama «Mathmoji».",
      howToPlay: [
        { title: "Lihat", text: "Setiap simbol berarti satu angka tertentu." },
        { title: "Langkah demi langkah", text: "Mulai dari hitungan dengan satu yang belum diketahui, lalu substitusikan." },
        { title: "Jawab", text: "Selesaikan baris terakhir dan pilih jawaban yang benar." },
      ],
      sections: [
        {
          id: "contoh",
          h2: "Teka-teki matematika gambar: contoh dengan jawaban",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Hanya ada satu jenis simbol, jadi satu apel bernilai **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + dua pisang = 18, jadi satu pisang bernilai **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "metode",
          h2: "Teka-teki gambar logika: metodenya dalam empat langkah",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Cari baris paling sederhana", text: "Yang hanya punya satu jenis simbol, atau dua, dan salah satunya sudah Anda ketahui." },
                { title: "Catat nilainya", text: "Di kepala atau di kertas: 🍎 = 10. Jangan mengandalkan kesan." },
                { title: "Substitusikan", text: "Masukkan nilai yang ditemukan ke baris lain: di setiap baris, yang belum diketahui berkurang satu." },
                { title: "Baca lagi baris terakhir", text: "Periksa simbolnya, jumlahnya, dan pertanyaannya sebelum memilih." },
              ],
            },
            {
              t: "p",
              text: "Ini metode yang sama dengan sistem persamaan di sekolah, hanya saja alih-alih x dan y ada buah dan hewan. Yang mengikutinya langkah demi langkah jauh lebih jarang salah daripada yang menebak sekilas.",
            },
          ],
        },
        {
          id: "jebakan",
          h2: "Cara menghindari jebakan",
          blocks: [
            {
              t: "p",
              text: "Jawaban yang salah tidak acak: semuanya berasal dari kesalahan yang khas. Jawaban yang terasa terlalu mudah layak diperiksa:",
            },
            {
              t: "ul",
              items: [
                "**tanda tertukar**: + terbaca sebagai −;",
                "**pengali terlupa**: simbol dihitung sekali, bukan dua kali;",
                "jawaban **lebih satu atau kurang satu**;",
                "**nilai dua simbol tertukar**.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Di beberapa teka-teki pertanyaannya terbalik: yang diminta adalah nilai sebuah simbol atau simbol yang hilang dari hitungan. Baca dulu apa yang ditanyakan, baru hitung.",
            },
          ],
        },
        {
          id: "media-sosial",
          h2: "Mengapa teka-teki ini begitu viral",
          blocks: [
            {
              t: "p",
              text: "Hitungan dengan gambar tampak seperti lelucon, padahal itu aljabar sungguhan: setiap simbol adalah variabel, dan penyelesaiannya adalah substitusi yang sama seperti di sekolah. Gambar sederhana dan baris terakhir yang licik: karena itu orang membagikannya dan memperdebatkan jawabannya. Ada satu rahasia lagi di balik keberhasilannya: pandangan pertama memberi jawaban yang tampak jelas, padahal yang benar butuh sepuluh detik perhatian. Selisih di antara keduanya itulah yang membuat permainan ini menarik: ia tidak menuntut bakat berhitung, tetapi kesabaran membaca setiap baris sampai habis dan memeriksa setiap simbol sebelum menjawab.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Apakah saya harus jago matematika?", a: "Tidak harus. Hitungannya sederhana, kesulitannya ada pada membaca dengan teliti dan berpikir langkah demi langkah." },
        { q: "Apakah ini teka-teki untuk anak-anak?", a: "Level pertama bisa diselesaikan siapa saja, tetapi setelah itu datang teka-teki yang lebih licik untuk orang dewasa: jebakan di antara jawaban dan pertanyaan terbalik." },
        { q: "Apakah «Mathmoji» gratis?", a: "Ini game Premium, bagian dari langganan Premium." },
      ],
      updated: U,
    },
  },
  // ───────────────────────── Ular Matematika ─────────────────────────
  {
    key: "math-snake",
    slug: "ular-matematika",
    name: "Ular Matematika",
    blurb: "Arahkan ular ke hasil yang benar: satu angka yang salah dan permainan selesai.",
    page: {
      title: "Ular Matematika: game ular dengan soal hitungan",
      description:
        "«Ular Matematika» adalah game ular dengan hitungan: arahkan ular ke hasil yang benar, satu angka salah dan permainan selesai. Aturan dan tips.",
      h1: "Ular Matematika: ular yang berhitung",
      cluster: "Ular Matematika · game ular · game matematika",
      lead:
        "Game ular klasik dengan satu kejutan: di atas arena muncul soal hitungan, dan ular harus memakan hasil yang benar. Kalau ular menggigit angka yang salah, permainan selesai.",
      howToPlay: [
        { title: "Hitung", text: "Selesaikan soal di dalam gelembung." },
        { title: "Arahkan", text: "Dengan tombol panah, arahkan ular ke hasil yang benar." },
        { title: "Tanpa salah", text: "Satu angka yang salah langsung mengakhiri permainan." },
        { title: "Tumbuh", text: "Setiap jawaban benar membawa soal baru dan ular yang lebih panjang. Dari tepi arena ular muncul di sisi seberang, tetapi ekornya sendiri tidak boleh digigit." },
      ],
      sections: [
        {
          id: "dua-tugas",
          h2: "Game ular: dua tugas sekaligus",
          blocks: [
            {
              t: "p",
              text: "Game ini memaksa Anda berhitung dan merencanakan rute pada saat yang sama. Tidak ada waktu untuk berhenti dan berpikir: ular terus bergerak, jadi jawabannya harus ketemu sambil mengemudi. Makin jauh, soalnya makin sulit dan ularnya makin cepat dan makin panjang.",
            },
            {
              t: "p",
              text: "Karena itu di sini yang lebih sering gagal adalah rutenya, bukan hitungannya: sambil mencari hasil, Anda harus tahu di mana kepala dan ekor, dan jalan mana yang masih bebas menuju angka yang benar. Berhitung di kepala dan merencanakan berebut perhatian yang sama. Di level awal soalnya penjumlahan sederhana dan ular bergerak pelan, jadi ada waktu melihat seluruh arena. Makin tinggi levelnya, muncul pengurangan dan perkalian, angka-angka jawaban berdekatan, dan tubuh ular memakan makin banyak tempat. Saat itulah yang menentukan adalah seberapa awal Anda melihat rutenya: yang merencanakan dua belokan ke depan jarang terjebak di pojok.",
            },
            {
              t: "compare",
              good: { title: "Masih bisa diperbaiki", items: ["Satu belokan yang salah", "Jalan memutar yang jauh", "Melewati tepi arena"] },
              bad: { title: "Permainan selesai", items: ["Memakan angka yang salah", "Menggigit ekor sendiri"] },
            },
            shot("Game ular dengan hitungan di Brainura", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "tips",
          h2: "Tips untuk skor lebih tinggi",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hitung dulu, baru arahkan", text: "Belokan yang salah bisa diperbaiki, angka yang salah tidak." },
                { title: "Manfaatkan tepi arena", text: "Keluar di satu sisi dan masuk dari sisi seberang sering jadi jalan terpendek." },
                { title: "Perhatikan ekornya", text: "Saat ular memanjang, belok sedemikian rupa sehingga masih ada ruang untuk soal berikutnya." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Game Premium",
              text: "Game Premium termasuk dalam langganan Premium. Awal yang baik adalah «Matematika Cepat», latihan berhitung di kepala yang gratis, salah satu game matematika di Brainura.",
            },
          ],
        },
      ],
      faq: [
        { q: "Hitungan apa saja yang ada?", a: "Hitungan cepat di kepala, yang makin sulit seiring berjalannya permainan." },
        { q: "Apa bedanya dengan game ular biasa?", a: "Kontrolnya sama, tetapi hanya ada satu «makanan» yang benar: hasil soal yang tepat. Angka lain mana pun mengakhiri permainan, jadi hitung dulu, baru arahkan." },
        { q: "Apakah game ini gratis?", a: "Ini game Premium, bagian dari langganan Premium. Alternatif gratisnya adalah «Matematika Cepat»." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Membaca Cermin (tulisan terbalik) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "tulisan-terbalik",
    name: "Membaca Cermin",
    blurb: "Baca teks dalam tulisan cermin dan jawab satu pertanyaan.",
    page: {
      title: "Tulisan terbalik: cara membaca tulisan cermin lebih cepat",
      description:
        "Teks pendek dalam tulisan terbalik seperti di cermin, lalu satu pertanyaan. Mengapa sulit dibaca, cara membacanya lebih cepat, dan Leonardo da Vinci.",
      h1: "Tulisan terbalik: membaca teks di cermin",
      cluster: "tulisan terbalik · tulisan cermin · membaca terbalik",
      lead:
        "Sebuah teks pendek ditulis terbalik, seolah Anda melihatnya di cermin. Baca sebelum waktu habis dan jawab satu pertanyaan. Game ini punya saudara, «Membaca Terbalik», tempat teksnya diputar atas-bawah.",
      howToPlay: [
        { title: "Baca", text: "Baca teks di cermin dengan saksama. Waktunya sesuai level." },
        { title: "Jawab", text: "Jawab satu pertanyaan tentang yang Anda baca." },
        { title: "Lanjutkan", text: "Di level tinggi beberapa kata memudar, huruf saling mendekat, teksnya miring." },
      ],
      sections: [
        {
          id: "mengapa-sulit",
          h2: "Mengapa tulisan terbalik sulit dibaca",
          blocks: [
            { t: "p", text: "Pembaca yang berpengalaman mengenali satu kata utuh dalam sekali lihat. Saat teksnya terbalik seperti di cermin, jalan pintas itu hilang:" },
            {
              t: "ul",
              items: [
                "huruf seperti **b**, **d**, **p**, dan **q** berubah menjadi huruf lain, sedangkan huruf simetris seperti **A**, **M**, dan **O** tetap sama dan membingungkan;",
                "bentuk kata yang sudah dikenal hilang;",
                "mata harus bergerak dari kanan ke kiri.",
              ],
            },
            {
              t: "p",
              text: "Karena itu membaca tulisan cermin awalnya lambat, sama seperti membaca terbalik: Anda membaca hampir huruf demi huruf dan makin cepat setelah bentuk cermin terasa akrab. Karena setelah teks ada pertanyaan, mengeja saja tidak cukup: Anda harus menangkap isinya sementara perhatian tertuju pada huruf.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Coba tanpa aplikasi",
              text: "Tulis nama Anda di selembar kertas, pegang dengan tulisan menghadap jendela atau di depan cermin, lalu baca bayangannya dengan suara keras. Lalu lakukan hal yang sama dengan kalimat yang lebih panjang. Kata pertama biasanya sulit; setelah beberapa detik mata mulai menangkap huruf cermin: itulah yang dilatih game ini, hanya saja di rumah.",
            },
            shot("Membaca Cermin", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Tulisan cermin: dari Leonardo da Vinci ke game ini",
          blocks: [
            {
              t: "p",
              text: "Ahli tulisan cermin paling terkenal adalah Leonardo da Vinci: ia mengisi buku catatannya dengan tulisan terbalik, dari kanan ke kiri.",
            },
            {
              t: "table",
              head: ["Game", "Bagaimana teksnya dibalik", "Akses"],
              rows: [
                ["**Membaca Terbalik**", "Diputar atas-bawah", "Gratis"],
                ["**Game ini**", "Seperti di cermin, kiri-kanan", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Pada anak yang sedang belajar menulis, huruf terbalik dan tulisan cermin sering muncul dan biasanya hilang sendiri. Kalau ada yang membuat Anda khawatir, bicarakan dengan ahlinya (guru, terapis wicara, atau dokter): game ini tidak bisa menilai hal itu.",
            },
          ],
        },
        {
          id: "tips",
          h2: "Cara membaca teks cermin lebih cepat",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Mulai dari kanan", text: "Temukan awal baris dan baca per kelompok dua atau tiga kata." },
                { title: "Andalkan makna", text: "Kalau topiknya sudah jelas, banyak kata bisa ditebak dari huruf-huruf pertamanya." },
                { title: "Jangan mundur", text: "Terus membaca: pertanyaannya tentang gagasan utama, bukan setiap kata." },
              ],
            },
            {
              t: "cta",
              href: "/artikel/membaca-cepat",
              title: "Bagaimana dengan membaca biasa?",
              text: "Apa kata penelitian tentang membaca cepat dan cara benar-benar membaca lebih cepat tanpa kehilangan isi.",
              button: "Ke artikel",
            },
          ],
        },
      ],
      faq: [
        { q: "Apakah latihan membaca cermin ada gunanya?", a: "Ini cara menyenangkan untuk membuat kemampuan yang sudah otomatis kembali sulit, dan dengan latihan Anda membaca lebih cepat. Bukti bahwa ini memperbaiki kemampuan membaca atau berpikir secara umum tidak ada: anggap saja tantangan." },
        { q: "Apa bedanya dengan menulis cermin?", a: "Itu dua sisi dari hal yang sama: saat menulis cermin Anda menulis huruf terbalik, seperti Leonardo; di sini Anda membaca teks seperti itu." },
        { q: "Apakah sama dengan membaca kata dari belakang?", a: "Hampir. Membaca dari belakang biasanya berarti kata ditulis dari huruf terakhir; di sini seluruh teks seperti di cermin, jadi hurufnya sendiri juga terbalik." },
        { q: "Apakah game membaca gratis?", a: "«Membaca Terbalik» gratis, game ini termasuk Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Tes Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "tes-bourdon",
    name: "Tes Bourdon",
    blurb: "Tes coret Bourdon sebagai game: temukan dan hitung semua target di tabel.",
    page: {
      title: "Tes Bourdon: tes ketelitian dalam bentuk game",
      description:
        "Tes Bourdon sebagai game ketelitian: hitung huruf, angka, titik dadu, atau rasi bintang. Asal-usulnya, tes coret, dan tips agar tidak salah hitung.",
      h1: "Tes Bourdon: tes konsentrasi klasik sebagai game",
      cluster: "tes Bourdon · tes ketelitian · tes konsentrasi",
      lead:
        "Tes Bourdon dalam bentuk game: di Brainura Anda mendapat tabel penuh simbol dan satu target. Periksa seluruh tabel dengan teliti, hitung setiap kemunculan target, dan pilih jumlah yang benar sebelum waktu habis.",
      howToPlay: [
        { title: "Lihat targetnya", text: "Di atas tabel muncul sebuah huruf, angka, sisi dadu, atau rasi bintang." },
        { title: "Cari dan hitung", text: "Hitung setiap kemunculan target di tabel." },
        { title: "Pilih jumlahnya", text: "Pilih total yang benar di antara pilihan jawaban." },
        { title: "Tepat waktu", text: "Jawab sebelum waktu habis. Di level tinggi tabelnya lebih padat dan simbolnya lebih mirip." },
      ],
      sections: [
        {
          id: "mode",
          h2: "Empat mode",
          blocks: [
            {
              t: "table",
              head: ["Mode", "Yang dihitung", "Letak kesulitannya"],
              rows: [
                ["**Huruf**", "Huruf target", "Huruf yang mirip satu sama lain"],
                ["**Angka**", "Angka target", "Angka yang mirip, seperti 6 dan 9"],
                ["**Dadu**", "Satu sisi dadu", "Membedakan lima dan enam titik dalam sekali lihat"],
                ["**Rasi bintang**", "Satu pola bintang", "Pola, bukan simbol"],
              ],
            },
            shot("Tes Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "apa-itu",
          h2: "Apa itu tes Bourdon",
          blocks: [
            {
              t: "p",
              text: "Latihan ini berasal dari psikolog Prancis **Benjamin Bourdon**, yang pada akhir abad ke-19 menggambarkan tugas mencoret huruf. Variannya, **tes coret** (cancellation test), masih dipakai dalam psikologi untuk melihat seberapa tahan dan selektif perhatian seseorang: seberapa merata ia memeriksa seluruh bahan tanpa melewatkan target atau menghitungnya dua kali.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Game, bukan penilaian",
              text: "Di tangan psikolog ini alat ukur dengan prosedur ketat dan norma. Di sini ini game latihan untuk orang dewasa: sebagai tes ketelitian hasilnya tidak berarti apa-apa, dan gangguan perhatian hanya bisa dinilai oleh tenaga ahli, misalnya psikolog atau dokter.",
            },
          ],
        },
        {
          id: "keluarga",
          h2: "Tes coret: satu keluarga latihan",
          blocks: [
            {
              t: "p",
              text: "Setelah Bourdon lahir banyak latihan serupa. Semuanya punya susunan yang sama: banyak bahan yang harus diperiksa, sedikit target di antara simbol yang mirip, dan waktu terus berjalan.",
            },
            {
              t: "table",
              head: ["Latihan", "Yang dicari"],
              rows: [
                ["**Mencoret huruf**", "Satu atau dua huruf di baris-baris huruf cetak"],
                ["**Tes d2**", "Huruf d dengan dua garis kecil, di antara d dan p dengan jumlah garis lain"],
                ["**Game ini**", "Huruf, angka, sisi dadu, atau rasi bintang, yang dihitung, bukan dicoret"],
              ],
              note: "Dalam psikologi latihan ini dilakukan dengan aturan ketat; di game ini hanya untuk latihan.",
            },
          ],
        },
        {
          id: "tanpa-salah",
          h2: "Cara mengerjakan tes konsentrasi tanpa salah",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Ikuti jalur tetap", text: "Baris demi baris, seperti membaca. Melompat-lompat di tabel adalah penyebab utama target terlewat dan terhitung dua kali." },
                { title: "Hitung sambil jalan", text: "Simpan hitungan sambil bergerak, jangan berharap melihat totalnya sekilas." },
                { title: "Periksa simbol yang mirip", text: "Lirikan kedua yang cepat lebih murah daripada jawaban yang salah." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Satu lagi latihan perhatian klasik",
              text: "Tes Stroop: pilih warnanya, bukan katanya, dan ukur efek gangguan.",
              button: "Coba online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Apa yang diukur tes coret?", a: "Perhatian yang bertahan dan selektif: kemampuan mencari satu target dengan lama dan teliti di antara simbol yang mengganggu. Versi game ini untuk latihan, bukan untuk pengukuran." },
        { q: "Apakah ini sama dengan tes yang dipakai psikolog?", a: "Tidak. Psikolog memakai versi baku dengan prosedur dan norma yang tepat. Game ini hanya meminjam idenya dan dibuat sebagai latihan untuk orang dewasa." },
        { q: "Apakah game ini gratis?", a: "Ini game Premium, bagian dari langganan Premium." },
      ],
      updated: U,
    },
  },
];
