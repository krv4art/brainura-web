// Halaman tes berbahasa Indonesia (id.brainura.app, 03.12.2026, keputusan pemilik: set yang sama dengan en/…/el).
// Tanpa tes kecepatan membaca: untuk bahasa Indonesia tidak ada norma IReST (Trauzettel-Klosinski & Dietz 2012) dan kami tidak membuat norma sendiri.
// Inti kata kunci — docs/growth/seo/pages/tests/<key>.id.md, status — STATUS_id.md (repositori aplikasi).
// Volume pencarian: Google Keyword Planner, Indonesia, 01.12.2026 (semantics_id.md).
// Fakta dan sumber sama dengan EN. Sapaan «Anda» (seperti di aplikasi), tanda kutip «…».

import type { TestPageContent } from "./index";

const U = "2026-12-03";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const ID_TESTS: TestPageContent[] = [
  // ───────────────────────── Tes daya ingat ─────────────────────────
  {
    key: "memory-test",
    slug: "tes-daya-ingat",
    name: "Tes daya ingat",
    blurb: "Ulangi angka sesuai urutan, terbalik, atau urutan kotak. Ketahui rentang ingatan Anda.",
    title: "Tes daya ingat online gratis: memori jangka pendek",
    description:
      "Tes daya ingat online gratis: ingat angka sesuai urutan, terbalik, atau kotak di tabel, lalu ketahui rentang memori jangka pendek Anda.",
    h1: "Tes daya ingat online",
    lead:
      "Berapa banyak angka yang bisa Anda ingat? Tes daya ingat ini menampilkan sebuah urutan, Anda mengulanginya, lalu urutan berikutnya makin panjang. Anda bisa memilih angka sesuai urutan, angka terbalik (uji memori kerja), atau urutan kotak di tabel.",
    sections: [
      {
        id: "apa-yang-diukur",
        h2: "Apa yang diukur tes daya ingat ini",
        blocks: [
          {
            t: "p",
            text: "Tes ini mengukur **rentang ingatan** (dalam bahasa Inggris *span*): urutan terpanjang yang bisa Anda ulangi tanpa salah sesaat setelah melihatnya. Latihan rentang termasuk yang tertua dalam psikologi: mengulang angka menjadi bagian dari banyak tes kognitif terstandar, dan versi dengan tabel mengikuti gagasan tes balok Corsi.",
          },
          {
            t: "table",
            head: ["Mode", "Yang diuji", "Rentang umum pada orang dewasa"],
            rows: [
              ["**Angka**", "Memori jangka pendek: menyimpan dan mengulang angka", "sekitar 6–8 angka"],
              ["**Angka terbalik**", "Memori kerja: menyimpan sekaligus membalik", "sekitar 4–6 angka"],
              ["**Kotak**", "Ingatan visual untuk posisi dan urutannya", "sekitar 5–7 kotak"],
            ],
          },
        ],
      },
      {
        id: "cara-tes",
        h2: "Cara mengerjakan tes",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pilih mode", text: "Angka, angka terbalik, atau tabel, lalu ketuk «Mulai»." },
              { title: "Perhatikan", text: "Angka muncul satu per satu; di tabel, kotak menyala berurutan." },
              { title: "Ulangi", text: "Ketik angkanya (di mode «terbalik» mulai dari belakang) atau ketuk kotak dengan urutan yang sama." },
              { title: "Urutan lebih panjang", text: "Setelah setiap jawaban benar, urutan bertambah satu. Salah? Ada percobaan kedua di panjang yang sama." },
              { title: "Rentang Anda", text: "Dua kesalahan berturut-turut mengakhiri tes. Hasilnya adalah urutan terpanjang yang Anda ulangi tanpa salah." },
            ],
          },
        ],
      },
      {
        id: "arti-hasil",
        h2: "Arti hasil Anda",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "perkiraan klasik Miller untuk angka sesuai urutan" },
              { value: "3–5", label: "unit sekaligus, menurut penelitian yang lebih baru" },
              { value: "5–6", label: "balok di tes Corsi pada orang dewasa sehat" },
            ],
          },
          {
            t: "p",
            text: "Selama puluhan tahun patokannya adalah aturan George Miller «tujuh plus minus dua», dan sebagian besar orang dewasa memang bisa mengulang 6–8 angka sesuai urutan. Penelitian yang lebih baru menunjukkan batas sebenarnya lebih dekat ke **3–5 unit**: kita sampai di angka tujuh karena mengulang dan mengelompokkan angka di kepala. Nomor telepon seperti «0812 3456 7890» pun kita ingat per kelompok.",
          },
          {
            t: "p",
            text: "Rentang terbalik biasanya satu sampai tiga unsur lebih pendek: membalik urutan memakan sebagian kapasitas. Rentang visual di tabel sedikit lebih pendek daripada rentang angka.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Hasil tes memori online seperti ini lebih bervariasi daripada pengukuran di laboratorium: gangguan, ukuran layar, dan cara mengetik ikut berpengaruh. Yang lebih berguna adalah pola Anda sendiri, misalnya apakah Anda lebih baik di pagi hari atau setelah tidur nyenyak.",
          },
        ],
      },
      {
        id: "memori-jangka-pendek",
        h2: "Memori jangka pendek: cara mengingat urutan panjang",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Kelompokkan", text: "Gabungkan angka per dua atau per tiga saat muncul. Enam angka pun menjadi tiga angka dua digit, seperti nomor telepon." },
              { title: "Ulangi dalam hati", text: "Pengulangan batin yang berirama menjaga urutan tetap segar selama Anda menjawab." },
              { title: "Di tabel, lihat bentuknya", text: "Alih-alih kotak satu per satu, ikuti jalur yang dibentuknya: garis lurus, zig-zag, sudut." },
              { title: "Terbalik: balik sejak awal", text: "Letakkan setiap angka baru di depan angka sebelumnya: di akhir, urutan terbaliknya sudah siap." },
            ],
          },
          {
            t: "p",
            text: "Perbedaan memori jangka pendek dan [memori kerja](/artikel/memori-kerja) kami jelaskan di artikel tersendiri. Yang mencari tes dengan angka mendapat dua di sini: sesuai urutan dan terbalik.",
          },
        ],
      },
      {
        id: "bisa-dilatih",
        h2: "Bisakah rentang ingatan dilatih?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "angka: rentang seorang mahasiswa setelah lebih dari 200 jam latihan" },
              { value: "≈ 6", label: "huruf: rentangnya untuk huruf tidak berubah" },
            ],
          },
          {
            t: "p",
            text: "Dalam sebuah studi terkenal, seorang mahasiswa mengubah kelompok angka menjadi catatan waktu lari yang ia kenal. Rentangnya untuk angka melonjak, sementara untuk huruf tetap sama. Penelitian tentang latihan otak menunjukkan hal yang sama: peningkatannya nyata, **tetapi terutama pada hal yang Anda latih**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Ada tes untuk ingatan fotografis.",
                fact: "Pada orang dewasa hampir tidak ada data meyakinkan tentang ingatan fotografis yang sebenarnya. Orang dengan ingatan luar biasa hampir selalu memakai teknik yang sudah mereka latih.",
              },
            ],
          },
          {
            t: "p",
            text: "Untuk perhatian, coba [tabel Schulte](/tes/tabel-schulte); seberapa tahan Anda terhadap gangguan ditunjukkan oleh [tes Stroop](/tes/tes-stroop). Apa yang benar-benar membantu ingatan bisa dibaca di artikel [cara meningkatkan daya ingat](/artikel/cara-meningkatkan-daya-ingat).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hasil berapa yang dianggap baik di tes daya ingat?",
        a: "Sebagian besar orang dewasa mengulang 6–8 angka sesuai urutan dan 4–6 angka terbalik. Di tabel biasanya 5–7 kotak. Hasilnya bergantung pada tidur, stres, dan perhatian: kerjakan beberapa kali dan lihat level Anda yang biasa, bukan satu percobaan saja.",
      },
      {
        q: "Apa beda memori jangka pendek dan memori kerja?",
        a: "Memori jangka pendek menyimpan informasi selama beberapa detik, misalnya nomor telepon yang baru saja Anda dengar. Memori kerja juga memungkinkan Anda mengolahnya: membalik, menggabungkan, menghitung. Angka sesuai urutan menguji memori jangka pendek, angka terbalik menguji memori kerja.",
      },
      {
        q: "Apakah ini tes untuk demensia atau Alzheimer?",
        a: "Bukan. Ini latihan singkat untuk rasa ingin tahu dan berlatih, bukan tes medis, dan hasil yang lebih rendah pada satu hari hampir tidak berarti apa-apa. Jika Anda khawatir tentang perubahan ingatan Anda atau orang terdekat, bicarakan dengan dokter: untuk itu ada alat yang sudah divalidasi.",
      },
      {
        q: "Apakah ada tes untuk ingatan fotografis?",
        a: "Praktis tidak: pada orang dewasa hampir tidak ada bukti ingatan fotografis yang sebenarnya. Ingatan visual yang sangat hidup (memori eidetik) pernah dideskripsikan pada sedikit anak, sementara pada orang dewasa hampir tidak muncul. Orang dengan ingatan luar biasa mengandalkan teknik yang sudah dilatih, bukan «kamera di kepala».",
      },
      {
        q: "Bisakah rentang ingatan bertambah?",
        a: "Dengan latihan dan strategi, bisa, tetapi terutama untuk materi yang dilatih. Dalam sebuah studi terkenal, seorang mahasiswa dalam lebih dari 200 jam menaikkan rentang angkanya dari sekitar 7 menjadi 80, karena mengelompokkannya menjadi catatan waktu lari yang ia kenal; ingatannya untuk huruf tetap di angka biasa, 6.",
      },
      {
        q: "Mengapa angka lebih mudah diingat daripada tabel?",
        a: "Angka mudah diulang dalam hati. Titik-titik di tabel sulit diubah menjadi kata, jadi lebih bergantung pada memori visual-spasial. Banyak orang jelas lebih baik di salah satunya.",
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
      title: "Latih daya ingat Anda beberapa menit sehari",
      body: "Di Brainura ada game daya ingat seperti «Cocokkan Kartu» dan «Matriks Pikiran» yang makin sulit seiring kemajuan Anda, plus 24 game singkat lain untuk perhatian, kecepatan, dan logika. Tanpa iklan.",
    },
    updated: U,
  },

  // ───────────────────────── Tes Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "tes-stroop",
    name: "Tes Stroop",
    blurb: "Pilih warna tinta, bukan katanya. Ukur efek Stroop Anda.",
    title: "Tes Stroop online: ukur efek Stroop Anda",
    description:
      "Kerjakan tes Stroop online: pilih warna tinta, bukan katanya. Efek Stroop dalam milidetik dan mengapa kebiasaan membaca justru menghambat kita.",
    h1: "Tes Stroop online",
    lead:
      "Nama sebuah warna muncul, ditulis dengan tinta berwarna. Klik **warna tintanya**, bukan yang Anda baca. Kelihatannya mudah, sampai kata dan warnanya tidak cocok.",
    sections: [
      {
        id: "cara-kerja",
        h2: "Cara kerja tes Stroop: kata dan warna",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "kata, satu demi satu" },
              { value: "4", label: "warna: merah, hijau, biru, kuning" },
              { value: "½", label: "dari kata-kata cocok dengan warnanya" },
            ],
          },
          {
            t: "p",
            text: "Pada separuh kata, arti dan warnanya cocok (**warna sama**), pada separuh lainnya tidak (**warna beda**). Klik tombol warna tinta atau tekan tombol M, H, B, atau K di keyboard.",
          },
          {
            t: "table",
            caption: "Hasil Anda",
            head: ["Nilai", "Artinya"],
            rows: [
              ["Warna sama", "Waktu rata-rata pada kata yang cocok"],
              ["Warna beda", "Waktu rata-rata pada kata yang tidak cocok"],
              ["**Efek Stroop**", "Selisihnya: biaya interferensi"],
              ["Ketepatan", "Persentase jawaban benar; dalam waktu hanya jawaban benar yang dihitung"],
            ],
          },
        ],
      },
      {
        id: "contoh",
        h2: "Cara membaca hasil: sebuah contoh",
        blocks: [
          {
            t: "table",
            caption: "Contoh (angka rekaan)",
            head: ["Nilai", "Angka", "Artinya"],
            rows: [
              ["Warna sama", "640 ms", "Cepat: kata dan warna mengatakan hal yang sama"],
              ["Warna beda", "780 ms", "Lebih lambat: katanya mengganggu"],
              ["**Efek Stroop**", "140 ms", "780 − 640: biaya interferensi"],
              ["Ketepatan", "96%", "Hampir tanpa salah: waktunya bisa dibandingkan"],
            ],
            note: "Contoh rekaan untuk penjelasan. Nilai Anda bergantung pada perangkat, waktu, dan kelelahan: bandingkan hanya dengan percobaan Anda sendiri.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Tes ini tidak mengukur kecerdasan dan bukan diagnosis. Tes ini hanya menunjukkan seberapa besar kebiasaan membaca otomatis mengganggu Anda dalam latihan ini.",
          },
        ],
      },
      {
        id: "efek-stroop",
        h2: "Mengapa begitu sulit: efek Stroop",
        blocks: [
          {
            t: "p",
            text: "Orang yang lancar membaca, membaca secara otomatis: kata yang dikenal tidak bisa dilihat tanpa terbaca. Menyebut warna, sebaliknya, adalah langkah yang disadari. Ketika kedua jalur mengarah ke jawaban yang berbeda, kata yang terbaca bertabrakan dengan warna yang harus disebut, dan menyelesaikan konflik itu butuh waktu. Itulah yang terjadi saat Anda melihat kata «MERAH» ditulis dengan tinta biru.",
          },
          {
            t: "table",
            head: ["Penjelasan", "Intinya"],
            rows: [
              ["**Kecepatan pemrosesan**", "Kita memproses kata lebih cepat daripada warna, jadi kata tiba lebih dulu"],
              ["**Otomatisasi**", "Membaca butuh lebih sedikit perhatian daripada menyebut warna dan terjadi dengan sendirinya"],
              ["**Model modern**", "Menggabungkan keduanya: jalur yang lebih kuat dan lebih terlatih mengganggu sampai perhatian mengeremnya"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Eksperimen asli tahun 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "kata per kartu dalam eksperimen Stroop" },
              { value: "≈ 74%", label: "waktu tambahan pada kata yang bertentangan dibanding kotak berwarna" },
              { value: "≈ 400", label: "studi tentang efek ini dalam tinjauan tahun 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop membandingkan seberapa cepat peserta menyebut warna tinta pada kata yang bertentangan dan pada kotak berwarna biasa. Sebaliknya, membaca kata dengan suara keras hampir tidak terpengaruh oleh warna tinta. **Asimetri** inilah inti efeknya: proses otomatis mengganggu proses yang disengaja, bukan sebaliknya.",
          },
        ],
      },
      {
        id: "penggunaan",
        h2: "Di mana uji Stroop dipakai",
        blocks: [
          {
            t: "p",
            text: "Uji Stroop memisahkan kemampuan mengerem kebiasaan yang kuat, sehingga menjadi alat standar untuk mengukur **inhibisi**; inhibisi adalah salah satu fungsi eksekutif, bersama memori kerja dan fleksibilitas kognitif. Variasinya dipakai dalam penelitian tentang:",
          },
          { t: "ul", items: ["perhatian", "penuaan", "kelelahan", "kedwibahasaan"] },
          {
            t: "callout",
            kind: "warning",
            text: "Tenaga ahli memakai versi tes yang terstandar, sebagai bagian dari penilaian yang lebih luas. Tes online tidak menilai apa pun, tetapi menunjukkan secara nyata cara kerja perhatian Anda.",
          },
        ],
      },
      {
        id: "variasi",
        h2: "Variasi uji Stroop",
        blocks: [
          {
            t: "table",
            head: ["Variasi", "Tugas"],
            rows: [
              ["**Emosional**", "Menyebut warna kata yang bermuatan emosi; keterlambatan menunjukkan apa yang menarik perhatian"],
              ["**Angka**", "Memilih angka yang nilainya lebih besar, ketika angka yang lebih besar dicetak lebih kecil"],
              ["**Spasial**", "Bereaksi pada arah panah atau kata «KIRI» yang diletakkan di sisi yang salah"],
              ["**Terbalik**", "Membaca katanya dan mengabaikan warna: jauh lebih mudah, asimetri yang sama dengan aslinya"],
            ],
          },
        ],
      },
      {
        id: "meningkatkan",
        h2: "Cara meningkatkan hasil Anda",
        blocks: [
          {
            t: "p",
            text: "Dengan latihan, selisih antara kata berwarna sama dan berwarna beda biasanya mengecil. Dua trik membantu banyak orang:",
          },
          {
            t: "ul",
            items: [
              "**Kendurkan pandangan**, agar Anda melihat bercak warnanya, bukan katanya.",
              "**Sebut warnanya dalam hati**, sebelum kata «menyelinap» ke kepala.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Kecepatan dan ketepatan saling bersaing, jadi perhatikan keduanya. Efek kecil dengan banyak kesalahan bukanlah hasil terbaik.",
          },
          {
            t: "p",
            text: "Coba juga [tabel Schulte](/tes/tabel-schulte) untuk pencarian visual atau [tes refleks](/tes/tes-refleks) untuk kecepatan murni. Di aplikasi Brainura, «Tes Stroop» adalah salah satu dari 26 game singkat, dengan level yang menyesuaikan diri dengan Anda.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apa itu efek Stroop?",
        a: "Keterlambatan yang muncul ketika arti sebuah kata bertentangan dengan warna tulisannya. Menyebut warna kata «MERAH» yang ditulis dengan tinta biru butuh waktu lebih lama dan menimbulkan lebih banyak kesalahan daripada kata yang cocok dengan warnanya.",
      },
      {
        q: "Apa yang diukur tes Stroop?",
        a: "Terutama kemampuan menghentikan reaksi otomatis (membaca) demi reaksi yang diminta (menyebut warna): inhibisi, salah satu fungsi eksekutif. Dalam latihan ini Anda harus menyebut atau memilih secepat mungkin warna tinta dari nama-nama warna, sambil mengabaikan artinya.",
      },
      {
        q: "Hasil berapa yang dianggap baik?",
        a: "Hampir semua orang lebih lambat pada kata berwarna beda, jadi selisih positif itu normal. Selisih kecil dengan ketepatan tinggi berarti Anda mengelola interferensi dengan baik. Hasilnya cukup berubah dari percobaan ke percobaan: bandingkan beberapa percobaan di perangkat yang sama.",
      },
      {
        q: "Siapa yang menemukan efek Stroop?",
        a: "Psikolog Amerika John Ridley Stroop menerbitkan eksperimen klasiknya pada tahun 1935, dalam disertasi doktoralnya. Bahwa menyebut warna lebih lambat daripada membaca kata sudah diketahui, tetapi Stroop menunjukkan seberapa besar kata yang bertentangan memperlambat penyebutan warna.",
      },
      {
        q: "Bisakah saya mengerjakan tes Stroop jika sulit membedakan warna?",
        a: "Anda bisa mencobanya, tetapi jika sulit membedakan salah satu dari empat warna, hasilnya akan mengukur persepsi warna, bukan efek Stroop. Sebagai bantuan, nama warna tertulis di tombol.",
      },
      {
        q: "Apakah ini tes medis atau diagnostik?",
        a: "Bukan. Tenaga ahli memakai versi uji Stroop yang terstandar, sebagai bagian dari penilaian yang lebih luas. Versi online ini untuk rasa ingin tahu dan latihan; hasilnya tidak mengatakan apa pun tentang kesehatan Anda.",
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
      title: "Mainkan tes Stroop setiap hari",
      body: "«Tes Stroop» di Brainura makin sulit sesuai ritme Anda, dan 25 game singkat lain menunggu untuk daya ingat, perhatian, dan logika. Tanpa iklan.",
    },
    updated: U,
  },
  // ───────────────────────── Tes refleks ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "tes-refleks",
    name: "Tes refleks",
    blurb: "Ketuk begitu kotak berubah hijau. Lima percobaan, rata-rata dalam milidetik.",
    title: "Tes refleks online: ukur waktu reaksi Anda",
    description:
      "Tes refleks online gratis: klik begitu kotak berubah hijau dan ukur waktu reaksi Anda dalam ms. Berapa yang normal dan apa saja yang memengaruhinya.",
    h1: "Tes refleks online",
    lead:
      "Tunggu sampai kotak berubah hijau, lalu klik secepat mungkin (atau ketuk layar, atau tekan spasi). Setelah lima percobaan, tes refleks ini menunjukkan waktu reaksi rata-rata Anda dalam milidetik. Gratis, tanpa pendaftaran.",
    sections: [
      {
        id: "cara-kerja",
        h2: "Cara kerja tes refleks ini",
        blocks: [
          {
            t: "p",
            text: "Yang diukur di sini adalah **reaksi sederhana**: satu sinyal, satu jawaban. Ini bukan pemeriksaan refleks oleh dokter dengan palu refleks (refleks lutut, refleks Babinski): itu pemeriksaan saraf yang hanya bisa dilakukan tenaga medis. Tes ini mengukur seberapa cepat Anda bereaksi secara sadar terhadap sesuatu yang Anda lihat.",
          },
          {
            t: "steps",
            items: [
              { title: "Mulai", text: "Klik kotaknya: warnanya berubah merah." },
              { title: "Tunggu", text: "Antara 1,5 dan 4,5 detik: momennya tidak bisa ditebak." },
              { title: "Klik saat hijau", text: "Waktu mulai berjalan saat kotak berubah hijau dan berhenti dengan klik, ketukan, atau tombol." },
              { title: "Lima kali", text: "Anda melihat setiap waktu, percobaan tercepat dan terlambat, serta rata-ratanya." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Agar tes reaksi ini adil, lihat **rata-ratanya**, bukan klik satu per satu: satu klik yang beruntung tidak berarti apa-apa, lima percobaan berturut-turut menyeimbangkan keberuntungan. Rata-rata terbaik tersimpan di browser ini.",
          },
        ],
      },
      {
        id: "normal",
        h2: "Waktu reaksi rata-rata: berapa yang normal",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "terhadap cahaya, di laboratorium" },
              { value: "≈ 160 ms", label: "terhadap suara, di laboratorium" },
              { value: "250–350 ms", label: "umum pada tes lewat browser" },
            ],
          },
          {
            t: "p",
            text: "Waktu reaksi manusia sudah diukur selama lebih dari 150 tahun. Tinjauan studi laboratorium mencatat sekitar 190 ms terhadap cahaya dan 160 ms terhadap suara pada mahasiswa, diukur dengan alat yang hampir tidak menambah jeda.",
          },
          {
            t: "p",
            text: "Tes online selalu menunjukkan angka lebih tinggi. Layar 60 Hz hanya menggambar gambar baru setiap 16,7 ms, browser butuh waktu untuk menampilkan warna hijau, dan mouse, keyboard, terutama layar sentuh, menambah jedanya sendiri. Pada orang yang sama, selisih antara dua perangkat bisa mencapai 30–60 ms.",
          },
          {
            t: "table",
            head: ["Rata-rata di tes ini", "Biasanya berarti"],
            rows: [
              ["Di bawah 200 ms", "Sangat cepat, atau perangkat yang sangat cepat (mouse berkabel, layar dengan refresh rate tinggi)"],
              ["200–250 ms", "Reaksi cepat"],
              ["250–350 ms", "Rentang umum pada tes lewat browser"],
              ["Di atas 350 ms", "Lebih lambat dari biasanya: sering karena ponsel, lelah, atau terganggu"],
            ],
            note: "Patokan kasar, bukan norma. Tes ini tidak menggantikan pemeriksaan medis: hasilnya tidak mengatakan apa pun tentang kesehatan Anda.",
          },
        ],
      },
      {
        id: "cahaya-suara",
        h2: "Cahaya atau suara: mana yang lebih cepat kita tanggapi?",
        blocks: [
          {
            t: "p",
            text: "Kita bereaksi lebih cepat terhadap suara daripada cahaya: di laboratorium sekitar 160 ms dibanding 190 ms. Karena itu tes dengan sinyal suara selalu memberi angka lebih baik daripada tes visual, dan hasil tes yang berbeda tidak bisa langsung dibandingkan.",
          },
          {
            t: "p",
            text: "Di tes ini waktu reaksi diukur dengan sinyal visual: warna kotak berubah. Jadi layar, jarak ke layar, dan pencahayaan ruangan ikut berpengaruh.",
          },
        ],
      },
      {
        id: "faktor",
        h2: "Apa yang memengaruhi waktu reaksi",
        blocks: [
          {
            t: "table",
            head: ["Faktor", "Pengaruhnya"],
            rows: [
              ["**Tidur**", "Kurang tidur jelas memperlambat reaksi, membuatnya tidak stabil, dan menimbulkan jeda perhatian."],
              ["**Usia**", "Menurut analisis ribuan orang dewasa di Inggris, reaksi sederhana melambat perlahan seiring usia dan perbedaan antarindividu makin besar."],
              ["**Perhatian**", "Melamun, ponsel yang bergetar, atau rangkaian yang panjang memakan milidetik."],
              ["**Pemanasan**", "Percobaan pertama dalam satu rangkaian biasanya yang paling lambat."],
              ["**Perangkat**", "Refresh rate layar, jeda input, dan beban browser."],
            ],
          },
        ],
      },
      {
        id: "sederhana-pilihan",
        h2: "Reaksi sederhana dan reaksi pilihan",
        blocks: [
          {
            t: "table",
            head: ["Tugas", "Yang harus dilakukan otak", "Contoh"],
            rows: [
              ["**Sederhana**", "Menangkap satu sinyal dan memberi satu jawaban", "Tes ini"],
              ["**Pilihan**", "Memilih di antara beberapa jawaban: waktu keputusan bertambah seiring jumlah pilihan (hukum Hick, 1952)", "Satu tombol untuk tiap warna"],
              ["**Dengan interferensi**", "Ditambah mengerem reaksi otomatis yang salah", "[Tes Stroop](/tes/tes-stroop)"],
            ],
          },
        ],
      },
      {
        id: "hasil-akurat",
        h2: "Tes refleks: cara mendapat hasil yang akurat",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Siapkan jari", text: "Di tombol mouse, touchpad, atau tombol spasi." },
              { title: "Ringankan komputer", text: "Tutup tab yang berat dan matikan mode hemat daya di laptop." },
              { title: "Pemanasan", text: "Lakukan satu rangkaian percobaan, lalu hitung hanya dua atau tiga rangkaian berikutnya." },
              { title: "Bandingkan dengan adil", text: "Hanya dengan hasil Anda sendiri sebelumnya, di perangkat yang sama." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Bagaimana dengan waktu reaksi pengemudi?",
            text: "Dalam menghitung jarak pengereman sering dipakai waktu reaksi pengemudi sekitar satu detik. Ini tidak bertentangan dengan 250 ms di tes: saat berkendara Anda harus lebih dulu menyadari bahaya yang tak terduga, mengenalinya, memutuskan untuk mengerem, dan memindahkan kaki ke pedal. Di sini Anda menunggu satu sinyal yang sudah dikenal, dengan jari yang siap.",
          },
        ],
      },
      {
        id: "bisa-dilatih",
        h2: "Bisakah refleks dilatih?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Siapa yang melatih refleks di sebuah game akan lebih cepat dalam segala hal.",
                fact: "Ia makin baik di tugas yang dilatih. Bukti bahwa peningkatan itu berpindah ke keterampilan sehari-hari yang sama sekali lain jauh lebih sedikit.",
              },
            ],
          },
          {
            t: "p",
            text: "Dasar yang pasti untuk reaksi cepat adalah tidur, gerak badan teratur, dan lebih sedikit gangguan. Jika Anda suka tantangan seperti ini, Brainura punya game «Refleks» dan 25 game singkat lain untuk daya ingat, perhatian, kecepatan, dan logika; tingkat kesulitannya menyesuaikan diri dengan Anda.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Berapa waktu reaksi yang dianggap baik?",
        a: "Di tes lewat browser seperti ini, rata-rata di bawah 250 ms dianggap cepat, dan banyak orang berada di antara 250 dan 350 ms. Perangkat menambahkan jedanya sendiri, jadi angkanya terutama berguna untuk membandingkan hasil Anda di layar dan mouse yang sama.",
      },
      {
        q: "Berapa waktu reaksi rata-rata manusia?",
        a: "Dalam studi laboratorium dengan alat khusus, reaksi visual sederhana pada orang dewasa muda sekitar 190–250 ms, dan terhadap suara biasanya sedikit lebih cepat daripada terhadap cahaya. Pada tes lewat browser nilainya lebih tinggi karena jeda layar dan input.",
      },
      {
        q: "Apakah tes ini sama dengan pemeriksaan refleks di dokter?",
        a: "Tidak. Dokter memeriksa refleks saraf, misalnya refleks lutut atau refleks Babinski, dengan palu refleks; itu bagian dari pemeriksaan neurologis. Tes online ini mengukur waktu reaksi sadar terhadap sinyal visual dan tidak mengatakan apa pun tentang kesehatan Anda. Jika ada keluhan, temui dokter.",
      },
      {
        q: "Mengapa reaksi saya lebih lambat di ponsel?",
        a: "Layar sentuh dan layar ponsel menambah jeda antara perubahan warna dan terdeteksinya sentuhan. Nilai terendah akan Anda dapat di komputer, dengan mouse berkabel dan layar dengan refresh rate tinggi.",
      },
      {
        q: "Apakah kita makin lambat seiring usia?",
        a: "Rata-rata, ya. Menurut studi besar, reaksi sederhana melambat perlahan sepanjang masa dewasa, lebih terasa di usia lanjut, dan perbedaan antarindividu besar.",
      },
      {
        q: "Bagaimana jika saya mengklik terlalu cepat?",
        a: "Percobaan itu tidak dihitung dan putaran diulang. Jeda sebelum hijau acak (1,5–4,5 detik), jadi menebak tidak ada gunanya.",
      },
      {
        q: "Mengapa di atletik reaksi di bawah 0,1 detik dianggap start curi?",
        a: "Menurut aturan atletik, reaksi terhadap pistol start yang lebih cepat dari 0,100 detik adalah start curi: reaksi sungguhan terhadap suara dianggap tidak mungkin secepat itu, jadi atlet dianggap sudah bergerak sebelum tembakan.",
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
      title: "Latih refleks Anda setiap hari",
      body: "Brainura punya game «Refleks» dan 25 game singkat lain untuk daya ingat, perhatian, dan logika. Lima menit sehari, tanpa iklan.",
    },
    updated: U,
  },

  // ───────────────────────── Tabel Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "tabel-schulte",
    name: "Tabel Schulte",
    blurb: "Temukan angka 1 sampai 25 secara berurutan. Latihan klasik untuk perhatian dan pencarian visual.",
    title: "Tabel Schulte online: latihan fokus gratis",
    description:
      "Tabel Schulte online: temukan angka secara berurutan, dari 3×3 sampai 7×7, dan ukur waktu Anda. Rencana latihan seminggu dan latihan penglihatan tepi.",
    h1: "Tabel Schulte online",
    lead:
      "Temukan angka 1 sampai 25 secara berurutan, secepat mungkin: pilih ukuran tabel, ketuk «Mulai», lalu sentuh angkanya satu per satu. Kesalahan dihitung, tetapi tidak menghentikan stopwatch.",
    sections: [
      {
        id: "apa-itu",
        h2: "Apa itu tabel Schulte",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "tabel klasik, dari 1 sampai 25" },
              { value: "3×3 – 7×7", label: "ukuran di halaman ini" },
              { value: "≈ 5 menit", label: "sehari sudah cukup" },
            ],
          },
          {
            t: "p",
            text: "Sebuah kotak berisi angka yang tersebar acak: tugasnya menemukan angka-angka itu secara berurutan dari yang terkecil. Tabel ini dinamai menurut psikiater Jerman Walter Schulte dan awalnya dipakai untuk mengamati perhatian: seberapa cepat seseorang masuk ke tugas, apakah ia bisa menjaga ritme, dan kapan kelelahan muncul.",
          },
          {
            t: "p",
            text: "Sekarang tabel ini terutama dipakai untuk berlatih: di kursus membaca cepat, tujuannya agar mata menangkap lebih banyak dalam sekali lihat, dan banyak orang memakainya sekadar sebagai pemanasan fokus singkat sebelum bekerja atau belajar.",
          },
        ],
      },
      {
        id: "langkah",
        h2: "Cara main tabel Schulte, langkah demi langkah",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pilih ukuran tabel", text: "Untuk mulai, 3×3 atau 4×4 sudah cukup; yang klasik adalah 5×5." },
              { title: "Ketuk «Mulai»", text: "Angka muncul dan waktu mulai berjalan." },
              { title: "Sentuh secara berurutan", text: "Mulai dari 1, lalu 2, 3, dan seterusnya sampai angka terakhir. Angka yang sudah ditemukan memudar." },
              { title: "Lihat hasilnya", text: "Pada angka terakhir stopwatch berhenti dan Anda melihat waktu serta jumlah kesalahan." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Pandangan di tengah",
            text: "Pada tabel bersisi genap (4×4, 6×6), titik merah kecil menandai tengah; pada tabel bersisi ganjil, kotak tengahlah pusatnya. Tahan pandangan di sana dan cari angka berikutnya dengan penglihatan tepi, alih-alih memindai kotak satu per satu.",
          },
        ],
      },
      {
        id: "rencana",
        h2: "Cara berlatih: rencana seminggu yang sederhana",
        blocks: [
          {
            t: "table",
            head: ["Hari", "Yang dilakukan", "Alasannya"],
            rows: [
              ["1–2", "Dua atau tiga tabel 4×4, tanpa terburu-buru", "Menemukan ritme: tengah, pandangan, urutan"],
              ["3–4", "Tiga tabel 5×5", "Ukuran klasik, rekor pertama"],
              ["5", "Satu 5×5 dan satu 6×6", "Memastikan kemajuan bukan kebetulan"],
              ["6–7", "Tiga sampai lima tabel 5×5 kapan saja", "Membandingkan pagi dan malam"],
            ],
            note: "Contoh, bukan aturan: keteraturan lebih penting daripada jumlah tabel.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Kesalahan umum",
            text: "Mengejar waktu dengan mengorbankan ketepatan, memaku pandangan pada setiap angka alih-alih memakai penglihatan tepi, dan terus berlatih saat kelelahan sudah merusak hasil.",
          },
        ],
      },
      {
        id: "penglihatan-tepi",
        h2: "Latihan fokus dan penglihatan tepi untuk waktu yang lebih baik",
        blocks: [
          {
            t: "ul",
            items: [
              "**Kendurkan pandangan.** Melompat dari kotak ke kotak itu lambat; pandangan santai di tengah membantu menangkap angka di tepi.",
              "**Lihat seluruh tabel dulu.** Sebelum mencari angka 1, sapukan pandangan ke semua kotak: beberapa posisi akan teringat dengan sendirinya.",
              "**Jaga ritme yang stabil.** Terburu-buru membawa kesalahan dan pencarian angka yang sudah ditemukan. Ketepatan dulu, kecepatan datang sendiri.",
              "**Naik ke tabel yang lebih besar saat sudah mudah.** Jika 5×5 terasa lancar, coba 6×6 dan 7×7.",
              "**Berhenti selagi masih membaik.** Tiga sampai lima tabel sudah cukup; ketika waktu mulai naik lagi, itu tanda untuk berhenti.",
            ],
          },
          {
            t: "p",
            text: "Jika Anda berlatih untuk [membaca cepat](/artikel/membaca-cepat), baca juga apa kata penelitian: penglihatan tepi punya batas yang tidak bisa digeser oleh latihan.",
          },
        ],
      },
      {
        id: "merah-hitam",
        h2: "Tabel merah-hitam Gorbov dan variasi lainnya",
        blocks: [
          {
            t: "table",
            head: ["Variasi", "Cara kerjanya", "Yang ditambahkan"],
            rows: [
              ["**Huruf**", "Alfabet sebagai ganti angka", "Urutan baru untuk dicari"],
              ["**Terbalik**", "Dari 25 sampai 1", "Mematahkan kebiasaan menghitung maju"],
              ["**Tabel merah-hitam** (Gorbov–Schulte)", "Angka dalam dua warna: yang hitam naik, yang merah turun, bergantian", "Perpindahan perhatian di antara dua tugas"],
            ],
          },
          {
            t: "p",
            text: "Tabel merah-hitam Gorbov dianggap jauh lebih sulit daripada tabel Schulte biasa: Anda harus menyimpan dua hitungan sekaligus di kepala, dan itu sudah merupakan latihan perhatian yang lentur. Variasi ini berguna ketika versi klasik sudah terasa mudah.",
          },
        ],
      },
      {
        id: "manfaat",
        h2: "Apa yang didapat dari latihan ini, dan apa yang tidak",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Yang didapat",
              items: ["Pencarian angka di tabel yang makin cepat", "Pemanasan fokus yang singkat dan jujur", "Kesempatan melihat bagaimana tidur dan kelelahan memengaruhi konsentrasi Anda"],
            },
            bad: {
              title: "Yang tidak didapat (menurut data saat ini)",
              items: ["Membaca jauh lebih cepat dengan pemahaman yang sama", "Perhatian yang lebih baik dalam keseharian, di luar tabel"],
            },
          },
          {
            t: "p",
            text: "Menurut tinjauan penelitian tentang membaca, latihan mata tidak membuat kita membaca jauh lebih cepat tanpa kehilangan pemahaman. Tinjauan penelitian tentang latihan otak juga menemukan bahwa peningkatannya terutama tetap pada tugas yang dilatih. Jadi anggap tabel ini sebagai latihan perhatian, bukan jalan pintas menuju membaca cepat.",
          },
          {
            t: "cta",
            href: "/tes/tes-stroop",
            title: "Satu latihan perhatian lagi",
            text: "Tes Stroop: pilih warna tinta, bukan katanya, dan lihat bagaimana kebiasaan membaca otomatis mengganggu.",
            button: "Ke tes",
          },
          {
            t: "p",
            text: "Kecepatan murni bisa Anda ukur dengan [tes refleks](/tes/tes-refleks).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apa itu tabel Schulte?",
        a: "Tabel persegi (klasiknya 5×5) berisi angka 1 sampai 25 dalam urutan acak. Anda harus menemukan dan menunjuknya secara berurutan dari yang terkecil, secepat mungkin. Tabel ini dipakai untuk melatih perhatian, pencarian visual, dan penglihatan tepi.",
      },
      {
        q: "Apa yang dilatih tabel Schulte?",
        a: "Terutama pencarian visual dan perhatian berkelanjutan: Anda belajar cepat menemukan angka yang tepat di antara angka-angka yang mirip. Sering dikatakan tabel ini memperluas bidang pandang, tetapi untuk itu tidak ada bukti yang meyakinkan. Lebih jujur menyebutnya latihan pada tugas ini saja.",
      },
      {
        q: "Berapa waktu yang dianggap baik untuk tabel 5×5?",
        a: "Untuk versi online tidak ada norma bersama: waktunya bergantung pada perangkat, ukuran tabel, dan cara Anda mengetuk. Pada latihan-latihan pertama hasil biasanya cepat membaik, jadi lihat rekor Anda sendiri, bukan rekor orang lain.",
      },
      {
        q: "Berapa lama sebaiknya berlatih setiap hari?",
        a: "Beberapa tabel, sekitar 5 menit sehari, sudah cukup. Sesi singkat yang teratur bekerja lebih baik daripada satu sesi panjang, dan saat lelah datang waktunya tidak membaik lagi.",
      },
      {
        q: "Apakah tabel Schulte membantu membaca cepat?",
        a: "Di kursus membaca cepat, tabel ini dipakai agar mata menangkap lebih banyak dalam sekali lihat. Para peneliti membaca bersikap hati-hati: tabel ini sendiri tidak mempercepat membaca dengan pemahaman yang sama. Ini latihan perhatian, bukan jalan pintas menuju membaca cepat.",
      },
      {
        q: "Apakah mata harus bergerak atau pandangan tetap di tengah?",
        a: "Saran klasiknya: tahan pandangan dekat bagian tengah dan cari angka dengan penglihatan tepi. Mulailah dengan pencarian bebas, dan ketika waktu Anda mulai turun, coba tahan pandangan tetap di tengah.",
      },
      {
        q: "Apa itu tabel merah-hitam?",
        a: "Variasi yang lebih sulit (tabel Gorbov–Schulte) dengan angka dalam dua warna. Anda bergantian menunjuk angka hitam secara naik dan angka merah secara turun, jadi terus berpindah di antara dua tugas.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Tabel Schulte setiap hari, di saku Anda",
      body: "«Tabel Schulte» di Brainura makin sulit level demi level bersama Anda, ditambah 25 game singkat lain untuk daya ingat, perhatian, dan logika. Tanpa iklan.",
    },
    updated: U,
  },
];
