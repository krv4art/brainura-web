// Artikel bahasa Indonesia, bagian kedua (03.12.2026): memori kerja, efek Dunning-Kruger, teknik Pomodoro.
// Inti — docs/growth/seo/pages/learn/<key>.id.md. Fakta dan sumber sama seperti EN.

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


export const ID_ARTICLES_2: Article[] = [
  // ───────────────────────── Memori kerja ─────────────────────────
  {
    key: "working-memory",
    slug: "memori-kerja",
    name: "Memori kerja",
    blurb: "Apa itu memori kerja, bagaimana model Baddeley menjelaskannya, dan berapa banyak yang muat di dalamnya.",
    title: "Memori kerja: apa itu dan apakah bisa dilatih?",
    description:
      "Memori kerja (working memory) adalah papan catatan pikiran: hal yang Anda tahan di kepala beberapa detik. Model Baddeley, kapasitas, memori jangka pendek.",
    h1: "Memori kerja: apa itu dan bagaimana cara kerjanya",
    cluster: "memori kerja · working memory adalah · memori jangka pendek · model Baddeley",
    lead:
      "Memori kerja adalah meja kecil di dalam kepala, tempat Anda menahan informasi selama beberapa detik sambil mengolahnya: menghitung di kepala, petunjuk arah dari GPS, alur sebuah percakapan. Di meja ini tidak banyak yang muat, padahal hampir setiap pikiran Anda lewat di sini.",
    takeaways: [
      "**Sistem memori ini** menahan sedikit informasi selama beberapa detik dan memungkinkan Anda mengolahnya. Memori jangka pendek hanya menahan; memori kerja menahan sekaligus mengolah.",
      "Penjelasan paling terkenal adalah **model Baddeley dan Hitch**: «eksekutif pusat» mengarahkan perhatian, gudang terpisah menahan bunyi dan kata atau gambar dan posisi, dan sebuah penyangga episodik menyatukannya.",
      "Kapasitasnya kecil: angka klasiknya **7 ± 2** item, penelitian yang lebih baru menyebut **sekitar 4** satuan bermakna.",
      "Latihan semacam itu membuat Anda lebih baik tepat di latihan itu. Bukti bahwa latihan menaikkan kecerdasan atau nilai sekolah hampir tidak ada.",
      "Ingin mencoba milik Anda sendiri? Mode «angka mundur» di [tes daya ingat](/tes/tes-daya-ingat) adalah latihan klasik untuk memori kerja.",
    ],
    sections: [
      {
        id: "apa-itu",
        h2: "Working memory adalah apa? Penjelasan sederhana",
        blocks: [
          {
            t: "p",
            text: "Working memory adalah bagian memori yang Anda pakai untuk berpikir. Anda membaca kalimat ini sampai akhir dan masih ingat bagaimana awalnya: itulah memori kerja yang sedang bekerja. Anda mendengar nomor telepon dan menahannya di kepala sampai selesai menekan nomornya: lagi-lagi sistem yang sama.",
          },
          {
            t: "p",
            text: "Psikolog Inggris **Alan Baddeley dan Graham Hitch** memperkenalkan konsep ini dengan makna yang kita pakai sekarang pada 1974. Gagasan mereka: otak tidak sekadar menyimpan informasi sebentar, tetapi menjaganya tetap «menyala» untuk menalar, memahami, dan belajar. Karena itu ia sering diibaratkan **papan catatan** atau **ruang kerja**.",
          },
          { t: "h3", text: "Contoh sehari-hari" },
          {
            t: "ul",
            items: [
              "**Menghitung di kepala:** untuk mengalikan 17 dengan 4, Anda menahan angka 40 sampai menambahkan 28.",
              "**Resep:** mengingat «dua telur, kocok, lalu tepung» sementara tangan sibuk.",
              "**Petunjuk jalan:** «belokan kedua ke kiri, di apotek ke kanan», dan tidak lupa sebelum sampai di apotek.",
              "**Percakapan:** menahan pertanyaan lawan bicara sampai ia selesai berbicara.",
              "**Membaca:** mengikuti kalimat panjang dengan anak kalimat dan menyambungkan akhirnya dengan awalnya.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Semua contoh punya satu kesamaan: informasinya Anda butuhkan **selama beberapa detik atau menit**, lalu boleh hilang. Yang masih Anda perlukan seminggu lagi harus masuk ke memori jangka panjang.",
          },
        ],
      },
      {
        id: "model-baddeley",
        h2: "Susunan memori kerja: model Baddeley",
        blocks: [
          {
            t: "p",
            text: "Model tahun 1974 membagi sistem ini menjadi satu bagian pengendali dan dua gudang. Pada 2000 Baddeley menambahkan komponen keempat, penyangga episodik. Ini masih model paling terkenal di buku teks psikologi, dan dari sinilah penjelasan umum tentang kapasitas yang kecil berasal.",
          },
          {
            t: "table",
            caption: "Empat komponen model Baddeley",
            head: ["Komponen", "Fungsinya", "Contoh"],
            rows: [
              ["Eksekutif pusat", "Mengarahkan perhatian, berpindah antartugas, memutuskan apa yang masuk ke gudang. Ia sendiri hampir tidak menyimpan apa pun.", "Tidak mendengarkan radio sambil menghitung uang kembalian"],
              ["Lingkar fonologis", "Menahan bunyi dan kata selama beberapa detik dan menyegarkannya dengan pengulangan dalam hati (suara batin).", "Membisikkan nomor telepon berulang-ulang"],
              ["Papan sketsa visuospasial", "Menahan gambar, bentuk, dan posisi: memori visual dan spasial.", "Membayangkan di mana Anda parkir atau memutar sebuah bentuk dalam pikiran"],
              ["Penyangga episodik (sejak 2000)", "Menyatukan bunyi, gambar, dan makna menjadi satu episode dan menjembatani ke memori jangka panjang.", "Mengingat adegan singkat: siapa berkata apa dan di mana"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Skema model Baddeley: di atas eksekutif pusat, di bawahnya lingkar fonologis, penyangga episodik, dan papan sketsa visuospasial, paling bawah memori jangka panjang",
            caption: "Model multikomponen Baddeley (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с индонезийскими подписями: «Eksekutif pusat» сверху; «Lingkar fonologis», «Penyangga episodik», «Papan sketsa visuospasial» в ряд; полоса «Memori jangka panjang» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Mengapa dibagi begitu? Karena bagian-bagiannya saling mengganggu dengan cara berbeda. Orang yang mengulang satu kata keras-keras jauh lebih buruk mengingat daftar kata, tetapi pola visual hampir sama baiknya. Sebaliknya, mengikuti titik yang bergerak dengan mata lebih mengganggu memori spasial daripada verbal. Kesimpulannya: bahan **verbal** dan **visuospasial** punya gudang sendiri, dengan pengendali bersama di atasnya.",
          },
        ],
      },
      {
        id: "jangka-pendek",
        h2: "Memori kerja dan memori jangka pendek: bedanya",
        blocks: [
          {
            t: "p",
            text: "Jenis-jenis memori ini sering tertukar. Keduanya tumpang tindih, tetapi tidak sama. Memori jangka pendek berfungsi untuk **menahan**, memori kerja untuk **menahan dan mengolah**, memori jangka panjang untuk **menyimpan**.",
          },
          {
            t: "table",
            head: ["", "Jangka pendek", "Kerja", "Jangka panjang"],
            rows: [
              ["Fungsinya", "Menahan sebentar", "Menahan dan mengolah", "Menyimpan untuk nanti"],
              ["Berapa lama", "Detik", "Detik, selama tetap Anda aktifkan", "Dari menit sampai seumur hidup"],
              ["Berapa banyak yang muat", "Sedikit item", "Sedikit item (sekitar 4 satuan)", "Batas praktisnya belum ditemukan"],
              ["Tugas khas", "Mengulang 7 angka persis seperti yang didengar", "Mengulang 7 angka secara terbalik", "Mengingat sarapan kemarin"],
            ],
            note: "Banyak peneliti tidak menganggap memori jangka pendek sebagai sistem terpisah, melainkan «bagian penyimpanan» dari sistem ini.",
          },
          {
            t: "cta",
            href: "/tes/tes-daya-ingat",
            title: "Berurutan atau terbalik: coba kedua mode",
            text: "Di tes daya ingat ada angka, angka mundur (tepat si «papan catatan»), dan kisi (spasial). Dua menit, tanpa daftar.",
            button: "Ke tes daya ingat",
          },
        ],
      },
      {
        id: "kapasitas",
        h2: "Kapasitasnya: berapa banyak yang muat di «meja»?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "item, perkiraan klasik George Miller (1956)" },
              { value: "≈ 4", label: "satuan, perkiraan Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "Pada 1956 George Miller mengamati bahwa orang menahan sekitar **tujuh** item, plus minus dua: angka, huruf, atau kata. «Angka ajaib tujuh» menjadi salah satu gagasan psikologi yang paling sering dikutip.",
          },
          {
            t: "p",
            text: "Belakangan ternyata tujuh itu terlalu murah hati. Kalau item tidak bisa diulang dalam hati atau dikelompokkan menjadi potongan yang lebih besar, batasnya lebih dekat ke **tiga sampai lima satuan**; Nelson Cowan merangkumnya: sekitar empat. Satuan bisa apa saja yang sudah akrab: T-N-I-P-L-N adalah enam huruf, tetapi hanya dua satuan kalau dibaca sebagai TNI dan PLN.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Mengapa pengelompokan membantu",
            text: "Bukan kebetulan nomor telepon dan kartu dicetak berkelompok. Memotong deretan panjang menjadi potongan yang akrab adalah cara paling sederhana agar lebih banyak yang muat di meja kecil yang sama.",
          },
          {
            t: "p",
            text: "Berapa lama informasinya bertahan di sana? Tanpa pengulangan **beberapa detik**: begitu perhatian beralih, isinya memudar atau terdesak oleh yang baru. Selama terus Anda ulang, ia bertahan.",
          },
        ],
      },
      {
        id: "melatih",
        h2: "Apakah bisa dilatih? Dan bagaimana caranya?",
        blocks: [
          {
            t: "p",
            text: "Di sini artikel populer dan penelitian berpisah jalan. Yang berlatih tugas seperti ini pasti makin baik **tepat di tugas itu**. Apakah manfaatnya menular ke hal lain, itulah pertanyaan terbuka.",
          },
          {
            t: "compare",
            good: {
              title: "Yang didukung data",
              items: [
                "Latihan menaikkan skor pada tugas yang dilatih dan yang sangat mirip (transfer dekat).",
                "Teknik langsung membantu: kelompokkan, ulang dalam hati, buat catatan.",
                "Meringankan beban membantu: makin sedikit tugas yang berebut perhatian, makin banyak ruang untuk yang penting.",
              ],
            },
            bad: {
              title: "Yang tidak didukung",
              items: [
                "Bahwa latihan semacam itu menaikkan kecerdasan.",
                "Bahwa ia andal memperbaiki kemampuan membaca, matematika, atau nilai (transfer jauh).",
                "Bahwa efeknya bertahan lama setelah latihan berhenti.",
              ],
            },
          },
          {
            t: "p",
            text: "Dua meta-analisis oleh Monica Melby-Lervåg dan rekan-rekannya mengumpulkan puluhan studi latihan. Mereka menemukan peningkatan jangka pendek pada tugas yang mirip, tetapi tidak ada manfaat meyakinkan untuk kecerdasan dan kemampuan «transfer jauh» lainnya. Ini sejalan dengan perdebatan yang lebih luas tentang [cara meningkatkan daya ingat dan game asah otak](/artikel/cara-meningkatkan-daya-ingat).",
          },
          { t: "h3", text: "Cara hidup dengan «meja» yang kecil" },
          {
            t: "steps",
            items: [
              { title: "Buat catatan", text: "Daftar, catatan, dan skema mengeluarkan informasi dari kepala dan memberi ruang untuk berpikir." },
              { title: "Kelompokkan", text: "Kumpulkan angka, langkah, dan gagasan menjadi sedikit satuan bermakna, bukan banyak kepingan kecil." },
              { title: "Satu hal pada satu waktu", text: "Setiap kali berpindah, eksekutif pusat harus «memuat ulang» tugasnya. Blok kerja yang terfokus membantu, seperti pada [teknik Pomodoro](/artikel/teknik-pomodoro)." },
              { title: "Ulang dalam hati", text: "Pengulangan dalam hati menjaga lingkar fonologis tetap «segar» selama detik-detik yang Anda butuhkan." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Kapasitasnya berubah perlahan seiring usia, dan lelah serta stres menurunkannya untuk sementara. Kalau masalah daya ingat mengganggu keseharian Anda, bicarakan dengan dokter atau tenaga ahli: game dan tes tidak menggantikan pembicaraan itu.",
          },
        ],
      },
      {
        id: "latihan",
        h2: "Latihan: rasakan batas «meja» Anda",
        blocks: [
          {
            t: "p",
            text: "Latihan tidak membangun ulang otak, tetapi membuat Anda merasakan betapa kecilnya meja itu dan melatih konsentrasi. Masing-masing hanya butuh beberapa menit.",
          },
          {
            t: "ul",
            items: [
              "**Angka mundur:** lihat sederet angka dan tulis dari belakang ke depan. Pilih mode «mundur» di [tes daya ingat](/tes/tes-daya-ingat).",
              "**Posisi di kisi:** mengingat kotak mana yang menyala dan dalam urutan apa. Itulah mode kisi di tes yang sama, dan dari gagasan yang sama berangkat game «Matriks Pikiran» di aplikasi Brainura.",
              "**Benda tak terlihat:** di game «Lalat» Anda mengikuti gerakan dalam pikiran tanpa melihatnya.",
              "**Aturan melawan gangguan:** di [tes Stroop](/tes/tes-stroop) Anda harus menyebut warna sementara kata itu mendesak untuk dibaca.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Working memory adalah apa, dalam bahasa sederhana?",
        a: "Papan catatan di kepala: sedikit hal yang Anda tahan saat ini untuk dipakai, misalnya angka yang sedang Anda jumlahkan atau rute yang sedang Anda ikuti.",
      },
      {
        q: "Apakah memori kerja sama dengan memori jangka pendek?",
        a: "Tidak persis. Memori jangka pendek menahan informasi sebentar, memori kerja menahannya dan memungkinkan Anda mengolahnya. Banyak peneliti menganggap yang pertama bagian dari yang kedua.",
      },
      {
        q: "Seberapa besar memori kerja yang biasa?",
        a: "Pada kebanyakan orang dewasa muat sekitar empat satuan bermakna, kalau tidak bisa mengulang dalam hati atau mengelompokkan. «Tujuh plus minus dua» yang lama itu terlalu banyak. Pada angka mundur kebanyakan orang dewasa mencapai 4–6.",
      },
      {
        q: "Apa hubungan memori kerja dengan kecerdasan?",
        a: "Keduanya berkaitan: orang dengan memori kerja lebih besar rata-rata juga lebih baik di tes kecerdasan. Tetapi berlatih tugas semacam itu tidak menaikkan kecerdasan, seperti ditunjukkan meta-analisis.",
      },
      {
        q: "Apakah memori kerja bisa ditingkatkan?",
        a: "Pada tugas tertentu ya: dengan latihan skornya naik. Bahwa ia menaikkan kecerdasan atau nilai, meta-analisis hampir tidak menemukannya. Sehari-hari lebih membantu membuat catatan, mengelompokkan, dan mengerjakan satu hal pada satu waktu.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/tes/tes-daya-ingat", title: "Tes daya ingat", body: "Angka, angka mundur, dan kisi: ketahui rentang memori Anda." },
      { href: "/artikel/cara-meningkatkan-daya-ingat", title: "Cara meningkatkan daya ingat", body: "Apa yang sebenarnya ditunjukkan penelitian tentang game asah otak." },
      { href: "/artikel/teknik-pomodoro", title: "Teknik Pomodoro", body: "Pengatur waktu dan blok kerja terfokus: lebih sedikit berpindah tugas." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Efek Dunning-Kruger ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "efek-dunning-kruger",
    name: "Efek Dunning-Kruger",
    blurb: "Mengapa pemula sering terlalu percaya diri dan mengapa sebagian peneliti menganggap efek ini ilusi statistik.",
    title: "Efek Dunning-Kruger: penjelasan, kurva, dan kritik",
    description:
      "Efek Dunning-Kruger secara sederhana: studi 1999, grafik asli versus kurva yang terkenal, kritiknya, dan tes mini untuk mencobanya sekarang juga.",
    h1: "Efek Dunning-Kruger: apa itu dan apakah benar-benar ada?",
    cluster: "efek Dunning-Kruger · Dunning-Kruger effect adalah · kurva Dunning-Kruger",
    lead:
      "Efek Dunning-Kruger menggambarkan pengamatan bahwa dalam suatu tugas, mereka yang hasilnya paling lemah sering menilai diri terlalu tinggi, sedangkan yang terbaik sedikit merendahkan diri. David Dunning dan Justin Kruger menggambarkannya dalam studi tahun 1999, dan efek ini sama terkenalnya dengan kontroversialnya.",
    takeaways: [
      "Intinya: **makin sedikit yang Anda ketahui tentang sesuatu, makin sulit Anda menyadari betapa sedikitnya itu**, karena Anda menilai hasil kerja dengan kemampuan yang sama dengan yang dipakai untuk mengerjakannya.",
      "Dalam studi 1999, kuartil terlemah rata-rata berada di sekitar **persentil ke-12**, tetapi menempatkan diri di sekitar **persentil ke-62**.",
      "Kurva terkenal dengan «puncak kebodohan» dan «lembah keputusasaan» **tidak berasal dari penelitian**. Grafik aslinya lebih sederhana.",
      "Sebagian peneliti menganggap efek ini **terutama artefak statistik**, yang lain menemukan efek nyata tetapi lebih kecil. Satu hal mereka sepakati: efek ini biasanya dibesar-besarkan.",
      "Coba [tes mini di bawah](#penilaian-diri): tebak dulu hasil Anda, lalu bandingkan.",
    ],
    sections: [
      {
        id: "apa-itu",
        h2: "Dunning-Kruger effect adalah apa? Penjelasan sederhana",
        blocks: [
          {
            t: "p",
            text: "Singkatnya, Dunning-Kruger effect adalah **bias kognitif dalam menilai diri sendiri**, bentuk khusus dari menilai diri terlalu tinggi. Orang yang belum menguasai suatu keterampilan sering menilai hasilnya di atas rata-rata. Para penulisnya menjelaskan ini dengan «beban ganda»: pengetahuan yang sama dibutuhkan untuk mengerjakan sesuatu dengan baik dan untuk menyadari bahwa Anda mengerjakannya dengan buruk.",
          },
          {
            t: "p",
            text: "Ini bukan soal kecerdasan umum, dan bukan soal «orang bodoh yang merasa pintar». Kita semua pemula di sebagian besar bidang. Efek ini menggambarkan bagaimana siapa pun bisa keliru menilai diri di bidang yang masih sedikit pengalamannya. Di bawah ada juga apa yang bisa Anda lakukan.",
          },
          {
            t: "quote",
            text: "Ketidaktahuan lebih sering melahirkan rasa percaya diri daripada pengetahuan.",
            cite: "Charles Darwin, «The Descent of Man» (1871): dengan kalimat ini artikel Kruger dan Dunning dibuka",
          },
          { t: "h3", text: "Contoh efek Dunning-Kruger" },
          {
            t: "ul",
            items: [
              "**Pengemudi baru** setelah beberapa minggu merasa cukup yakin di balik kemudi: mereka belum menemui situasi yang akan menunjukkan sebaliknya.",
              "**Yang baru belajar catur** mengalahkan teman-temannya dan berharap menang juga di klub, tempat terlihat betapa banyak yang tidak ia lihat.",
              "**Di bulan pertama pekerjaan baru** laporan Anda sendiri tampak hebat; rekan yang berpengalaman melihat celah yang belum bisa dilihat pendatang baru.",
              "**Sisi sebaliknya:** bagi seorang ahli, suatu tugas tampak mudah bagi semua orang, jadi ia menempatkan dirinya hanya sedikit di atas rata-rata.",
            ],
          },
        ],
      },
      {
        id: "studi",
        h2: "Awal mulanya: studi tahun 1999",
        blocks: [
          {
            t: "p",
            text: "Pada 1999 Justin Kruger dan David Dunning dari Universitas Cornell menerbitkan artikel «Unskilled and Unaware of It» («Tidak terampil dan tidak menyadarinya»). Dalam empat studi, mahasiswa mengerjakan tes **humor, logika, dan tata bahasa Inggris**, lalu memperkirakan seberapa baik hasil mereka dibandingkan yang lain.",
          },
          {
            t: "p",
            text: "Menurut Dunning, gagasannya berawal dari berita tahun 1995: seorang perampok bank mengolesi wajahnya dengan air jeruk lemon karena yakin dengan begitu ia tak terlihat oleh kamera. Kisahnya mencolok, tetapi penelitiannya tentang mahasiswa biasa dan tes biasa.",
          },
          {
            t: "bars",
            title: "Kuartil terlemah dalam studi Kruger dan Dunning (1999)",
            unit: "persentil",
            items: [
              { label: "Hasil sebenarnya", value: 12 },
              { label: "Penilaian diri", value: 62, highlight: true },
            ],
            note: "Rata-rata dari studi-studi itu, seperti disebut dalam abstrak artikelnya. Sebaliknya, yang terbaik sedikit merendahkan posisi mereka.",
          },
          {
            t: "p",
            text: "Dalam salah satu eksperimen, pelatihan logika singkat memperbaiki hasil sekaligus ketepatan penilaian diri peserta terlemah. Inilah argumen utama para penulis bahwa penilaian berlebih itu berasal dari kurangnya kemampuan, bukan dari keinginan terlihat baik.",
          },
        ],
      },
      {
        id: "kurva",
        h2: "Kurva Dunning-Kruger: yang asli dan yang terkenal",
        blocks: [
          {
            t: "p",
            text: "Kalau Anda mencari grafik efek ini, Anda akan menemukan kurva yang mencolok: rasa percaya diri naik ke «puncak kebodohan», jatuh ke «lembah keputusasaan», lalu perlahan naik menuju keahlian. Gambaran belajar yang bagus, tetapi **penelitiannya menemukan hal lain**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Penelitian menunjukkan rasa percaya diri mula-mula melonjak lalu ambruk.",
                fact: "Semua orang diukur sekali. Grafiknya menunjukkan dua garis di empat kelompok kemampuan: hasil sebenarnya naik tajam, penilaian diri naik landai. Garis-garisnya bersilangan; tidak ada puncak maupun lembah.",
              },
              {
                myth: "Pemula menganggap dirinya lebih baik daripada ahli.",
                fact: "Yang terlemah menempatkan diri di atas rata-rata, tetapi tetap lebih rendah daripada tempat yang terbaik menempatkan diri.",
              },
              {
                myth: "Efek ini membuktikan bahwa orang yang percaya diri tidak kompeten.",
                fact: "Ini menggambarkan kecenderungan yang terlihat dalam kelompok, bukan aturan untuk perorangan. Banyak orang percaya diri yang kompeten, banyak pemula yang rendah hati.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dua garis di empat kuartil: persentil sebenarnya naik tajam dari sekitar 12 ke 86, penilaian diri naik landai dari sekitar 60 ke 75",
            caption: "Bentuk grafik aslinya: hasil sebenarnya dan penilaian diri per kuartil kemampuan.",
            brief: "Тот же график, что в EN, с индонезийскими подписями: ось X — «Kuartil terlemah», «ke-2», «ke-3», «Kuartil terbaik»; линии «Hasil sebenarnya» и «Penilaian diri». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "benarkah-ada",
        h2: "Apakah efek Dunning-Kruger benar-benar ada?",
        blocks: [
          {
            t: "p",
            text: "Inilah pertanyaan terpenting tentang efek Dunning-Kruger, dan jawaban jujurnya: **sebagian, dan lebih kecil daripada yang biasa dikatakan**.",
          },
          { t: "h3", text: "Argumen «kebanyakan statistik»" },
          {
            t: "p",
            text: "Pada 2016 dan 2017 Edward Nuhfer dan rekan-rekannya memakai **angka acak** alih-alih penilaian diri sungguhan. Digambar dengan cara tahun 1999, bahkan derau murni menghasilkan gambaran yang sangat mirip: kelompok lemah «menilai terlalu tinggi», kelompok kuat «menilai terlalu rendah». Cukup dua fenomena biasa: regresi ke rata-rata (hasil ekstrem sebagian karena kebetulan) dan kebiasaan hampir semua orang menempatkan diri sedikit di atas rata-rata.",
          },
          {
            t: "p",
            text: "Pada 2020 Gilles Gignac dan Marcin Zajenkowski menguji hipotesis ini dengan metode yang menghindari jebakan tersebut, pada data tes kecerdasan. Kesimpulan mereka: efek ini **terutama** artefak, bagian nyatanya paling banter kecil.",
          },
          { t: "h3", text: "Argumen «ada yang nyata tersisa»" },
          {
            t: "p",
            text: "Pada 2021 Rachel Jansen, Anna Rafferty, dan Tom Griffiths mengumpulkan data baru dari tes tata bahasa dan logika dan membuat model yang memperhitungkan derau dan kebiasaan «saya di atas rata-rata». Dua penjelasan itu tidak cukup: yang terlemah juga **kurang terpengaruh oleh petunjuk** tentang hasil mereka.",
          },
          {
            t: "compare",
            good: {
              title: "Yang terkonfirmasi",
              items: [
                "Orang umumnya kurang tepat menilai hasilnya sendiri.",
                "Pada yang terlemah, penilaian diri rata-rata jauh terlalu tinggi.",
                "Umpan balik dan belajar membuat penilaian diri lebih tepat.",
              ],
            },
            bad: {
              title: "Yang tidak terkonfirmasi",
              items: [
                "Kurva mencolok dengan «puncak kebodohan».",
                "Bahwa yang paling tidak mampu adalah yang paling percaya diri.",
                "Label yang ditempelkan pada orang tertentu.",
              ],
            },
          },
          { t: "h3", text: "«Sindrom Dunning-Kruger»: apakah itu penyakit?" },
          {
            t: "p",
            text: "Bukan. Istilah «sindrom Dunning-Kruger» sering dipakai, tetapi itu bukan diagnosis dan tidak ada dalam klasifikasi medis mana pun. Ini fenomena yang terlihat dalam data kelompok tentang seberapa tepat kita menilai kemampuan sendiri, bukan gangguan pada seseorang.",
          },
        ],
      },
      {
        id: "penilaian-diri",
        h2: "Nilai kemampuan Anda sendiri: tes mini",
        blocks: [
          {
            t: "p",
            text: "Fenomena tingkat kelompok tidak bisa diulang pada satu orang, tetapi gagasannya bisa Anda rasakan: kesan «tadi lancar» tidak selalu sama dengan hasilnya. Tebak sebelum melihat pertanyaan pertama.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "kerja",
        h2: "Menilai diri di tempat kerja: cara agar tidak terjebak",
        blocks: [
          {
            t: "p",
            text: "Bagaimana agar tidak menyamakan rasa percaya diri dengan kemampuan? Dalam wawancara dan di tempat kerja kita biasanya mencari efek ini pada orang lain, padahal lebih berguna mencarinya pada diri sendiri. Penilaian diri kandidat atau rekan kerja lebih baik dibandingkan dengan tugas praktik daripada dengan rasa percaya diri yang mereka tunjukkan: rasa percaya diri dan kemampuan berhubungan lebih longgar daripada yang kita kira.",
          },
          {
            t: "steps",
            items: [
              { title: "Bandingkan dengan sesuatu di luar diri", text: "Dengan angka, tenggat, pendapat kedua. Rasa yakin adalah informasi, bukan bukti." },
              { title: "Minta umpan balik yang konkret", text: "«Apa yang akan kamu ubah?» memberi lebih banyak daripada «Bagus, tidak?»." },
              { title: "Dasar dulu, baru menilai", text: "Bahkan pelatihan logika singkat membuat penilaian diri peserta tahun 1999 lebih tepat." },
              { title: "Ingat juga jebakan sebaliknya", text: "Orang yang kompeten sering merendahkan diri. Perasaan menjadi penipu meski hasilnya baik adalah sindrom impostor: fenomena lain." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Ini hanya salah satu titik buta pikiran. Yang lain bisa Anda rasakan di [tes Stroop](/tes/tes-stroop): meski tahu triknya, kata itu tetap memperlambat Anda.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Dunning-Kruger effect adalah apa, dalam bahasa sederhana?",
        a: "Orang yang masih sedikit tahu tentang sesuatu sering menilai diri terlalu tinggi, antara lain karena kesalahan hanya bisa disadari dengan kemampuan yang sama yang dipakai untuk menghindarinya.",
      },
      {
        q: "Apa contoh efek Dunning-Kruger?",
        a: "Pengemudi baru yang setelah beberapa minggu merasa jago menyetir; pemain catur pemula yang yakin akan menang juga di klub; rekan baru yang bangga dengan laporan yang celahnya belum ia lihat. Ini kecenderungan dalam kelompok, bukan diagnosis, dan bukan alasan untuk memberi label.",
      },
      {
        q: "Apakah efek ini benar-benar ada?",
        a: "Sebagian. Menurut simulasi, gambaran klasiknya sebagian besar muncul dari derau statistik dan kebiasaan menempatkan diri di atas rata-rata. Tetapi beberapa studi menemukan efek nyata yang lebih kecil pada yang terlemah.",
      },
      {
        q: "Apakah sindrom Dunning-Kruger itu penyakit?",
        a: "Bukan. «Sindrom» hanyalah nama populer efek ini; itu bukan diagnosis dan tidak ada dalam klasifikasi medis.",
      },
      {
        q: "Apakah kurva Dunning-Kruger dengan «puncak kebodohan» itu ada?",
        a: "Tidak. Itu ilustrasi populer, bukan hasil studi 1999: semua orang diukur sekali, dan di grafiknya tidak ada puncak maupun lembah.",
      },
      {
        q: "Apa yang bisa saya lakukan?",
        a: "Bandingkan kesan «tadi lancar» dengan hasil yang objektif, minta umpan balik yang konkret, dan pelajari dasarnya sebelum menilai hasil kerja Anda.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/tes/tes-stroop", title: "Tes Stroop", body: "Bagaimana membaca otomatis mengalahkan niat." },
      { href: "/artikel/cara-meningkatkan-daya-ingat", title: "Cara meningkatkan daya ingat", body: "Satu lagi keyakinan populer berhadapan dengan data." },
      { href: "/artikel/memori-kerja", title: "Memori kerja", body: "Papan catatan kecil yang dilewati setiap pikiran." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Teknik Pomodoro ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "teknik-pomodoro",
    name: "Teknik Pomodoro",
    blurb: "Pomodoro timer online gratis dan cara kerja metodenya: langkah-langkah, belajar, penelitian tentang jeda.",
    title: "Teknik Pomodoro: pomodoro timer online dan panduannya",
    description:
      "Pomodoro timer gratis tanpa daftar: 25 menit kerja, 5 menit istirahat, istirahat panjang setelah 4 putaran. Cara kerja teknik Pomodoro untuk belajar.",
    h1: "Teknik Pomodoro dan pomodoro timer",
    cluster: "teknik Pomodoro · pomodoro timer · metode Pomodoro",
    lead:
      "Tekan «Mulai» dan kerjakan satu hal saja selama 25 menit. Saat pengatur waktu berbunyi: istirahat 5 menit. Setelah empat putaran istirahatnya lebih panjang. Itulah seluruh teknik Pomodoro; pomodoro timer di bawah menghitung untuk Anda, gratis dan tanpa daftar.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Metode Pomodoro** membagi pekerjaan menjadi **blok 25 menit** («pomodoro») dengan **istirahat 5 menit**, dan setelah setiap blok keempat **istirahat 15–30 menit**.",
      "Penemunya **Francesco Cirillo** pada akhir 1980-an: sebagai mahasiswa ia mengukur waktu belajarnya dengan pengatur waktu dapur berbentuk tomat.",
      "Cara kerjanya terutama begini: lebih mudah memulai, perhatian lebih terlindung dari gangguan, dan istirahat datang sebelum kelelahan.",
      "Penelitian langsung tentang metodenya sendiri sedikit, tetapi penelitian tentang jeda mendukung gagasannya: istirahat singkat yang terjadwal membantu menjaga perhatian dan mengurangi lelah.",
      "25 menit itu titik awal, bukan aturan. Durasinya bisa Anda ubah di pengaturan pengatur waktu.",
    ],
    sections: [
      {
        id: "apa-itu",
        h2: "Apa itu teknik Pomodoro?",
        blocks: [
          {
            t: "p",
            text: "Ini **metode manajemen waktu** yang bertumpu pada blok kerja singkat dan terfokus yang diukur dengan pengatur waktu. Alih-alih «seharian mengerjakan laporan» yang samar, Anda memberi diri satu janji saja: 25 menit, dan hanya tugas ini.",
          },
          {
            t: "steps",
            items: [
              { title: "Pilih tugas", text: "Tentukan untuk apa pomodoro ini. Satu hal saja, cukup kecil agar bisa langsung dimulai." },
              { title: "Kerja 25 menit", text: "Nyalakan pengatur waktu dan jangan biarkan apa pun mengalihkan perhatian sampai berbunyi. Kalau teringat hal lain, catat lalu kembali ke tugas." },
              { title: "Istirahat 5 menit", text: "Berdiri, peregangan, lihat ke luar jendela, minum segelas air. Sebaiknya jauh dari layar." },
              { title: "Setelah setiap pomodoro keempat, istirahat panjang", text: "15–30 menit. Lalu putaran baru." },
            ],
          },
          { t: "h3", text: "Mengapa namanya teknik Pomodoro?" },
          {
            t: "p",
            text: "Pomodoro dalam bahasa Italia berarti **tomat**. Francesco Cirillo menemukan metode ini pada akhir 1980-an, saat masih mahasiswa di Italia. Agar mau belajar, ia memutar pengatur waktu dapur berbentuk tomat dan berjanji tidak membiarkan apa pun mengganggunya sampai berbunyi. Nama itu melekat pada metodenya dan pada setiap blok 25 menit, karena itu semua orang menyebutnya «pomodoro» dalam bahasa Italia.",
          },
        ],
      },
      {
        id: "timer",
        h2: "Cara memakai pomodoro timer ini",
        blocks: [
          {
            t: "ul",
            items: [
              "**Mulai / Jeda** menjalankan blok yang sedang berlangsung. Waktunya juga tampil di tab browser, jadi Anda bisa pindah ke jendela kerja.",
              "**Lewati** pindah ke blok berikutnya, **Ulang** memulai blok yang sekarang dari awal.",
              "Di **Pengaturan** Anda mengubah durasi kerja, istirahat pendek dan panjang, serta berapa pomodoro sebelum istirahat panjang (misalnya 50/10).",
              "Di akhir blok terdengar bunyi yang lembut. Titik-titik di bawah jam menunjukkan posisi Anda dalam putaran, dan penghitung menunjukkan pomodoro hari ini.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Tab boleh tetap di latar belakang: pomodoro timer menghitung dari waktu selesai, bukan langkah demi langkah, jadi tidak tertinggal meski tab tersembunyi.",
          },
        ],
      },
      {
        id: "mengapa-berhasil",
        h2: "Apakah metode Pomodoro efektif? Mengapa berhasil",
        blocks: [
          {
            t: "p",
            text: "Penelitian tentang metode ini sendiri ternyata sedikit sekali. Tetapi setiap bagiannya menjawab masalah perhatian yang sudah dikenal: karena itu ia sering dianggap penangkal sederhana untuk kebiasaan menunda-nunda.",
          },
          {
            t: "table",
            head: ["Masalah", "Yang dilakukan metodenya"],
            rows: [
              ["Sulit memulai tugas besar", "25 menit adalah janji kecil dan konkret; lebih mudah dimulai daripada «saya akan menyelesaikan laporan»."],
              ["Gangguan terus-menerus", "Yang mengganggu dicatat untuk nanti alih-alih langsung dikerjakan: perhatian tetap pada satu tugas."],
              ["Perhatian melemah seiring waktu", "Istirahat datang sesuai rencana, sebelum kelelahan, bukan sesudahnya."],
              ["Berpindah-pindah tugas", "Satu tugas per pomodoro: lebih sedikit perpindahan yang mahal. Setiap perpindahan memaksa [memori kerja](/artikel/memori-kerja) memuat ulang tugasnya."],
              ["Waktu berlalu tanpa terasa", "Jumlah pomodoro menunjukkan berapa lama pekerjaan sebenarnya, dan perencanaan jadi lebih mudah."],
            ],
          },
          { t: "h3", text: "Apa kata penelitian tentang jeda" },
          {
            t: "p",
            text: "Dalam studi tahun 2011, Atsunori Ariga dan Alejandro Lleras memberi satu kelompok tugas monoton selama 50 menit yang menuntut perhatian terus-menerus. Selama itu kinerja biasanya turun. Pada mereka yang di tengah jalan dua kali sebentar beralih ke tugas lain, kinerjanya **tidak turun**. Penjelasan para penulis: jeda singkat memungkinkan otak «menyalakan ulang» tujuannya, dan perhatian tidak menumpul.",
          },
          {
            t: "p",
            text: "Dalam studi tahun 2023, Felicitas Biwer dan rekan-rekannya membandingkan **jeda tetap**, seperti pada metode Pomodoro, dengan jeda yang diambil mahasiswa kapan saja mereka mau. Dengan jeda tetap, mahasiswa melaporkan **lebih sedikit lelah, lebih fokus, dan lebih termotivasi**, dan hasil kerjanya kurang lebih sama.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Jadi data mendukung gagasan umumnya, istirahat singkat yang teratur, bukan angka persisnya. Di menit ke-25 tidak terjadi apa-apa yang ajaib.",
          },
        ],
      },
      {
        id: "belajar",
        h2: "Teknik Pomodoro untuk belajar",
        blocks: [
          {
            t: "p",
            text: "Bagaimana belajar dengan metode ini? Yang pertama mencobanya adalah mahasiswa, dan metode ini cocok untuk belajar: lama duduk, semuanya mengganggu, dan yang tersulit adalah memulai. Kami tidak menjanjikan «belajar dua kali lebih cepat»: metode ini tidak mempercepat pemahaman, tetapi membantu Anda lebih sering mulai dan lebih jarang melamun.",
          },
          {
            t: "ul",
            items: [
              "**Rencanakan dalam pomodoro:** «dua pomodoro untuk bab tiga, satu untuk latihan soal» lebih mudah ditepati daripada «saya akan mengulang biologi».",
              "**Minimal satu pomodoro untuk menguji yang sudah Anda kuasai.** Menjawab pertanyaan dari ingatan membantu daya ingat lebih dari membaca ulang.",
              "**Saat istirahat, benar-benar istirahat.** Menggulir berita di ponsel juga kerja bagi otak; jalan sebentar atau segelas air «menyalakan ulang» lebih baik.",
              "**Sebar pomodoro satu mata pelajaran ke beberapa hari**, alih-alih menjejalkannya dalam satu malam.",
              "**Ponsel di ruangan lain selama 25 menit.** Aturan paling sederhana melawan gangguan yang benar-benar berhasil.",
            ],
          },
          {
            t: "p",
            text: "Berapa pomodoro sehari? Tidak ada angka pasti: dalam pekerjaan berpikir banyak orang melakukan 6–10 sehari, tetapi mulailah dengan sedikit dan lihat berapa yang sanggup Anda jalani tanpa kualitas menurun.",
          },
        ],
      },
      {
        id: "kerja",
        h2: "Metode Pomodoro di tempat kerja",
        blocks: [
          {
            t: "p",
            text: "Di tempat kerja musuh terbesar adalah interupsi: pesan, telepon, «cuma satu pertanyaan cepat». Pomodoro yang sedang berjalan adalah alasan yang sah untuk menjawab sedikit nanti.",
          },
          {
            t: "compare",
            good: {
              title: "Cocok",
              items: [
                "Tulisan, kode, analisis, desain: kerja mendalam pada satu tugas.",
                "Hal-hal yang terus Anda tunda.",
                "Pekerjaan kecil dalam satu kelompok: satu pomodoro untuk semua email.",
              ],
            },
            bad: {
              title: "Kurang cocok",
              items: [
                "Pekerjaan yang isinya interupsi (layanan pelanggan, jaga piket).",
                "Kerja mendalam lebih dari satu jam: blok yang lebih panjang mungkin lebih pas.",
                "Rapat dan kerja kelompok.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro atau blok waktu di kalender? Yang satu tidak meniadakan yang lain. Blok menentukan **apa** yang Anda kerjakan di tiap bagian hari, pomodoro menentukan **bagaimana** Anda bekerja di dalam satu blok.",
          },
        ],
      },
      {
        id: "kesalahan",
        h2: "Kesalahan umum dan cara menyesuaikan metodenya",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Harus tepat 25 menit.", fact: "25/5 adalah pengaturan dasar Cirillo. Banyak orang lebih cocok dengan 50/10 atau 15/3. Yang penting adalah blok yang tetap dan istirahat yang sungguhan." },
              { myth: "Melewatkan istirahat berarti menghemat waktu.", fact: "Istirahat adalah bagian dari metodenya. Tanpa itu perhatian sudah kabur sejak jam kedua." },
              { myth: "Pomodoro yang terputus tetap dihitung.", fact: "Dalam metode aslinya, pomodoro yang terputus tidak dihitung: Anda mulai lagi dari awal. Penghitung menunjukkan waktu fokus yang sebenarnya." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Kadang ditanyakan apakah metode ini membantu untuk ADHD. Bagi banyak orang blok dengan pengatur waktu memang cocok, tetapi pertanyaan tentang ADHD sebaiknya dibicarakan dengan tenaga ahli atau dokter.",
          },
          {
            t: "cta",
            href: "/tes/tabel-schulte",
            title: "Panaskan perhatian Anda",
            text: "Satu menit dengan tabel Schulte adalah cara yang baik untuk masuk ke ritme kerja sebelum pomodoro pertama.",
            button: "Ke tabel Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Mengapa tepat 25 menit?",
        a: "Begitulah keputusan Francesco Cirillo: cukup lama untuk membuat kemajuan dan cukup singkat agar mudah dimulai. Tidak ada penelitian yang mengatakan 25 menit itu ideal: sesuaikan durasinya dengan yang cocok untuk Anda.",
      },
      {
        q: "Berapa pomodoro sehari?",
        a: "Tidak ada angka pasti. Dalam pekerjaan berpikir banyak orang mencapai 6–10 pomodoro sehari; mulailah dengan sedikit dan lihat berapa yang sanggup Anda jalani tanpa kualitas menurun.",
      },
      {
        q: "Apa yang dilakukan saat istirahat 5 menit?",
        a: "Apa pun yang memulihkan perhatian: berdiri, peregangan, jalan sebentar, minum air, melihat ke kejauhan. Memulai tugas baru atau tenggelam dalam pesan bukan ide yang baik.",
      },
      {
        q: "Bagaimana kalau ada yang menyela di tengah pomodoro?",
        a: "Kalau bisa menunggu, catat lalu kembali ke tugas. Kalau tidak, hentikan pomodoro, selesaikan urusannya, dan mulai yang baru.",
      },
      {
        q: "Pomodoro timer mana yang terbaik?",
        a: "Yang tidak mengalihkan perhatian: satu klik untuk mulai, bunyi yang lembut, dan durasi yang bisa diatur. Pengatur waktu di halaman ini melakukan tepat itu, gratis dan tanpa akun.",
      },
      {
        q: "Apakah pomodoro timer ini bekerja tanpa internet?",
        a: "Ya. Setelah halamannya terbuka sekali, ia bekerja di tab browser, tanpa akun. Pengaturan dan penghitung hari ini tersimpan di browser Anda.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/tes/tabel-schulte", title: "Tabel Schulte", body: "Temukan angka secara berurutan tanpa memindahkan pandangan dari tengah." },
      { href: "/game-asah-otak/tes-bourdon", title: "Tes Bourdon", body: "Temukan dan hitung targetnya: latihan klasik perhatian yang bertahan." },
      { href: "/artikel/memori-kerja", title: "Memori kerja", body: "Mengapa berpindah-pindah tugas menggerus perhatian." },
    ],
    published: "2026-12-03",
  },
];
