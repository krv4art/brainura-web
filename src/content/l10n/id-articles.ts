// Artikel bahasa Indonesia (03.12.2026): membaca cepat, cara meningkatkan daya ingat. Artikel kecepatan membaca rata-rata tidak ada:
// untuk bahasa Indonesia tidak ada norma IReST. Inti — docs/growth/seo/pages/learn/<key>.id.md.
// Fakta dan sumber sama seperti EN; angka tentang membaca diukur pada bahasa Inggris, dan itu kami sebutkan.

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

export const ID_ARTICLES: Article[] = [
  // ───────────────────────── Membaca cepat ─────────────────────────
  {
    key: "speed-reading",
    slug: "membaca-cepat",
    name: "Membaca cepat",
    blurb: "Apakah teknik membaca cepat berhasil? Apa kata penelitian dan cara benar-benar membaca lebih cepat.",
    title: "Membaca cepat: teknik, latihan, dan apa yang berhasil",
    description:
      "Membaca cepat menurut penelitian: apa yang bisa dicapai tekniknya dan cara membaca lebih cepat tanpa kurang paham. Dengan tabel teknik membaca cepat.",
    h1: "Membaca cepat: apa yang benar-benar berhasil",
    cluster: "membaca cepat · teknik membaca cepat · cara membaca cepat",
    lead:
      "Membaca cepat memberi hasil kecil: dengan latihan Anda membaca sedikit lebih cepat, tetapi kecepatan berlipat hanya tercapai dengan mengorbankan pemahaman. Singkatnya: mengapa begitu, teknik apa saja yang diteliti, dan apa yang benar-benar membantu.",
    takeaways: [
      "Mata tidak meluncur di sepanjang baris, tetapi **melompat dan berhenti**; kita membaca saat berhenti, dan setiap henti berlangsung sekitar seperempat detik.",
      "Yang terlihat jelas hanya jendela kecil: sekitar **14–15 huruf** di kanan titik pandang (diukur pada bahasa Inggris). Tidak ada latihan yang melebarkannya secara berarti.",
      "Pada kecepatan jauh di atas biasa, **pemahaman menurun**: itulah kesimpulan utama sebuah tinjauan besar tahun 2016.",
      "Yang benar-benar membantu kurang spektakuler: lebih banyak membaca, menambah kosakata dan pengetahuan, membaca sekilas dengan sadar, dan mengurangi gangguan.",
    ],
    sections: [
      {
        id: "cara-kerja",
        h2: "Bagaimana sebenarnya kita membaca",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ dtk", label: "satu henti pandangan biasa: saat itulah Anda membaca" },
              { value: "7–9", label: "huruf satu lompatan mata yang khas dalam bahasa Inggris" },
              { value: "14–15", label: "huruf terlihat jelas ke kanan (bahasa Inggris)" },
            ],
          },
          {
            t: "p",
            text: "Mata bergerak di sepanjang baris dengan lompatan cepat, **sakade**, dan berhenti pada **fiksasi**. Selama melompat kita hampir tidak melihat apa-apa; kita membaca saat berhenti. Pembaca berpengalaman melakukan beberapa fiksasi per detik.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Skema gerakan mata di satu baris: fiksasi sebagai titik, sakade sebagai panah, satu lompatan ke belakang",
            caption: "Fiksasi (titik) dan sakade (panah) di satu baris teks. Kadang pandangan kembali ke belakang: itulah regresi.",
            brief: "Схема 16:9: строка индонезийского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-индонезийски: fiksasi, sakade, regresi.",
          },
          {
            t: "p",
            text: "Pada setiap fiksasi hanya area kecil yang tajam: dalam pengukuran untuk bahasa Inggris sekitar 14–15 huruf di kanan titik pandang dan beberapa di kiri. Di luar itu kata-kata terlalu kabur untuk dikenali. Batas mata inilah alasan utama janji besar kursus semacam itu menabrak tembok.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Sekitar 10–15% gerakan mata saat membaca berjalan **ke belakang**. Regresi ini biasanya muncul saat ada yang belum kita pahami. Itu bagian dari kerja memahami, bukan kebiasaan buruk yang harus dihilangkan.",
          },
        ],
      },
      {
        id: "teknik",
        h2: "Teknik membaca cepat: apa kata penelitian",
        blocks: [
          {
            t: "p",
            text: "Pada 2016 sekelompok peneliti membaca terkemuka membandingkan secara rinci janji teknik dan kursus ini dengan hasil penelitian. Beginilah nasib teknik-teknik yang paling populer.",
          },
          {
            t: "table",
            head: ["Teknik", "Janjinya", "Kata penelitian"],
            rows: [
              ["**Membaca dengan jari atau penunjuk**", "Mata bergerak lebih mulus", "Membantu menjaga ritme dan perhatian. Tidak ada bukti bahwa Anda membaca berkali lipat lebih cepat dengan pemahaman penuh."],
              ["**Satu baris sekali lihat**", "Menangkap lebih banyak dengan penglihatan tepi", "Jendela yang tajam itu kecil. Kata di luarnya tidak Anda kenali: «melihat» tidak sama dengan «membaca»."],
              ["**Membungkam suara dalam hati**", "Subvokalisasi memperlambat", "Suara dalam hati tampaknya membantu pemahaman, terutama pada teks yang sulit."],
              ["**Aplikasi yang menampilkan satu kata sekaligus** (RSVP)", "Tanpa gerakan mata yang sia-sia", "Anda tidak bisa kembali ke belakang, dan pemahaman teks sulit menurun."],
              ["**Membaca sekilas (skimming)**", "Hanya membaca intinya", "Strategi yang sah, asal Anda sadar sedang menukar detail dengan kecepatan."],
            ],
          },
          {
            t: "compare",
            good: { title: "Masuk akal", items: ["Membaca sekilas saat yang penting hanya intinya", "Penunjuk yang menjaga perhatian di halaman", "Melihat judul-judul sebelum membaca"] },
            bad: { title: "Tidak terbukti", items: ["Tiga kali lebih cepat dengan pemahaman yang sama", "Latihan untuk «melihat» satu halaman sekaligus", "Membungkam suara dalam hati"] },
          },
        ],
      },
      {
        id: "lebih-cepat",
        h2: "Cara membaca cepat: apa yang benar-benar membantu",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Lebih banyak dan beragam membaca", text: "Pembaca berpengalaman cepat terutama karena langsung mengenali kata. Itu karena mereka sudah melihatnya berkali-kali." },
              { title: "Tambah kosakata", text: "Setiap kata asing adalah henti kecil. Lebih sedikit henti, bacaan lebih cepat." },
              { title: "Kumpulkan pengetahuan tentang topiknya", text: "Topik yang akrab dibaca lebih cepat dan dipahami lebih baik: lebih sedikit yang perlu diolah." },
              { title: "Lihat gambaran besarnya dulu", text: "Lihat judul, paragraf pertama, dan bagian akhir. Kalau tahu ke mana arah teksnya, Anda membaca lebih mudah." },
              { title: "Membaca sekilas dengan sadar", text: "Untuk banyak teks sehari-hari, itulah yang dibutuhkan. Yang penting, Anda jujur pada diri sendiri bahwa sekarang Anda sedang membaca sekilas." },
              { title: "Kurangi gangguan", text: "Membaca ulang karena perhatian melayang lebih mahal daripada keuntungan teknik mata mana pun." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Bandingkan «sebelum» dan «sesudah» dari segi kecepatan **dan** pemahaman: ambil teks dengan tingkat kesulitan serupa, pasang pengatur waktu, hitung kata per menit, dan tulis ringkasan isinya. Ulangi setelah sebulan rutin membaca.",
          },
        ],
      },
      {
        id: "latihan",
        h2: "Latihan untuk mata: tabel Schulte dan latihan lain",
        blocks: [
          {
            t: "p",
            text: "Tabel Schulte dan latihan online serupa menjadi bagian dari banyak kursus semacam ini. Ini pemanasan perhatian yang menyenangkan dan terukur, dan waktu Anda di tabel memang membaik. Tetapi data tidak menunjukkan bahwa dengan begitu kemampuan membaca dengan pemahaman penuh ikut membaik. Jadi berlatihlah demi keasyikan latihannya sendiri.",
          },
          {
            t: "cta",
            href: "/tes/tabel-schulte",
            title: "Tabel Schulte online",
            text: "Temukan angka 1 sampai 25 secara berurutan secepat mungkin. Tabel dari 3×3 sampai 7×7.",
            button: "Main",
          },
        ],
      },
      {
        id: "mitos",
        h2: "Mitos dan fakta: apa yang dijanjikan kursus",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Dengan teknik yang tepat Anda membaca 1000 kata per menit dan memahami semuanya.", fact: "Saat kecepatan naik jauh di atas biasa, pemahaman menurun. Pada kecepatan sangat tinggi itu sebenarnya membaca sekilas." },
              { myth: "Kembali ke belakang di baris adalah kebiasaan buruk.", fact: "Regresi adalah bagian dari membaca yang normal: membantu meluruskan salah paham." },
              { myth: "Aplikasi yang menampilkan satu kata sekaligus adalah jalan pintas untuk membaca lebih baik.", fact: "Anda tidak bisa kembali ke belakang, dan teks yang sulit jadi kurang dipahami." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Apa itu membaca cepat?", a: "Sekumpulan teknik yang menjanjikan kenaikan besar kecepatan membaca: penunjuk, membaca satu baris utuh, membungkam subvokalisasi, menampilkan kata satu per satu. Kursus menjanjikan kecepatan berlipat dari biasa." },
      { q: "Apakah membaca cepat berhasil?", a: "Membaca sedikit lebih cepat dengan latihan: ya. Berkali lipat lebih cepat dengan pemahaman yang sama: tidak. Menurut penelitian, pada kecepatan sangat tinggi orang sebenarnya membaca sekilas." },
      { q: "Apa saja teknik membaca cepat?", a: "Penunjuk, skimming dan membaca satu baris utuh, menekan suara dalam hati, penyajian kata demi kata (RSVP), dan melihat sekilas lebih dulu. Dari semua itu yang masuk akal hanya mengarahkan perhatian dengan sadar dan membaca sekilas saat yang penting hanya intinya." },
      { q: "Apakah kursus seperti itu layak diikuti?", a: "Kursus bisa memberi disiplin untuk membaca lebih banyak dan lebih sadar, dan itu membantu. Janji kecepatan berlipat dengan pemahaman yang sama tidak didukung penelitian." },
      { q: "Haruskah suara dalam hati dibungkam?", a: "Menurut penelitian, suara dalam hati membantu pemahaman, terutama pada teks sulit. Yang menekannya biasanya membayar dengan pemahaman." },
      { q: "Hasil apa yang realistis?", a: "Membaca dengan nyaman di batas atas kecepatan biasa, dengan pemahaman penuh. Rutin membaca dan kosakata yang kaya membawa kebanyakan orang ke sana seiring waktu." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/tes/tabel-schulte", title: "Tabel Schulte online", body: "Latihan perhatian favorit kursus membaca cepat." },
      { href: "/artikel/cara-meningkatkan-daya-ingat", title: "Cara meningkatkan daya ingat", body: "Apa yang berhasil dan apa yang tidak, menurut penelitian." },
      { href: "/game-asah-otak/tulisan-terbalik", title: "Tulisan terbalik", body: "Baca teks seperti di cermin dan jawab satu pertanyaan." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Cara meningkatkan daya ingat ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "cara-meningkatkan-daya-ingat",
    name: "Cara meningkatkan daya ingat",
    blurb: "Apa yang dibuktikan penelitian, apakah game asah otak membantu, dan kebiasaan mana yang paling berhasil.",
    title: "Cara meningkatkan daya ingat: yang berhasil dan yang tidak",
    description:
      "Cara meningkatkan daya ingat menurut penelitian: tidur, menguji diri, pengulangan berjarak, olahraga. Dan apakah game asah otak membantu daya ingat.",
    h1: "Cara meningkatkan daya ingat: yang berhasil dan yang tidak",
    cluster: "cara meningkatkan daya ingat · cara melatih daya ingat · latihan daya ingat",
    lead:
      "Cara meningkatkan daya ingat yang paling pasti adalah tidur, menguji diri alih-alih membaca ulang, pengulangan berjarak, dan rutin bergerak. Game asah otak membuat Anda makin jago di game itu, tetapi sedikit membantu daya ingat sehari-hari.",
    takeaways: [
      "**Tidur** memantapkan ingatan; kurang tidur jelas memperburuk perhatian dan belajar.",
      "**Menguji diri** (mengingat kembali tanpa melihat alih-alih membaca ulang) membantu daya ingat lebih dari membaca ulang.",
      "**Pengulangan berjarak** selama beberapa hari mengalahkan belajar semuanya sekaligus.",
      "**Olahraga aerobik** berkaitan dengan daya ingat yang lebih baik pada orang yang lebih tua.",
      "**Game asah otak** pasti menaikkan skor di game itu, tetapi sedikit membantu daya ingat sehari-hari: tiga sumber besar sepakat soal ini.",
    ],
    sections: [
      {
        id: "yang-terbukti",
        h2: "Cara meningkatkan daya ingat: yang sudah terbukti",
        blocks: [
          {
            t: "table",
            head: ["Kebiasaan", "Mengapa membantu", "Cara memulai"],
            rows: [
              ["**Tidur**", "Pemantapan ingatan sebagian besar terjadi saat tidur; kurang tidur memperburuk perhatian dan belajar", "Jam tidur yang teratur, terutama sebelum hari-hari belajar"],
              ["**Menguji diri**", "Mengingat kembali informasi tanpa melihat membantu lebih dari membaca ulang", "Setelah membaca, tutup buku dan tulis semua yang Anda ingat"],
              ["**Pengulangan berjarak**", "Mengulang selama beberapa hari lebih efektif daripada belajar semuanya dalam satu sesi", "Ulangi setelah satu hari, beberapa hari, dan satu minggu"],
              ["**Bergerak**", "Olahraga aerobik pada orang yang lebih tua berkaitan dengan daya ingat lebih baik dan hipokampus lebih besar", "Jalan cepat hampir setiap hari dalam seminggu"],
            ],
          },
          {
            t: "p",
            text: "Hubungan sosial dan mempelajari keterampilan yang benar-benar baru, seperti bahasa atau alat musik, juga berkaitan dengan kesehatan kognitif yang lebih baik dalam jangka panjang.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Meningkatkan atau memulihkan daya ingat?",
            text: "Penyebab lupa sering kali sehari-hari: kurang tidur, stres, terlalu banyak pekerjaan sekaligus, informasi yang hanya dibaca sekilas dan tidak benar-benar dipelajari. Yang tidak pernah benar-benar tersimpan juga tidak bisa kembali. Kalau Anda melihat daya ingat Anda jelas menurun, bicarakan dengan dokter.",
          },
        ],
      },
      {
        id: "game",
        h2: "Latihan daya ingat dengan game: apakah benar-benar membantu?",
        blocks: [
          { t: "p", text: "Para peneliti membedakan dua jenis peningkatan. Selisih di antara keduanya adalah inti seluruh cerita tentang latihan otak." },
          {
            t: "compare",
            good: { title: "Transfer dekat: pasti", items: ["Skor lebih tinggi di game yang dilatih", "Hasil lebih baik pada tugas yang sangat mirip", "Terlihat dalam beberapa hari atau minggu"] },
            bad: { title: "Transfer jauh: sedikit bukti", items: ["Mengingat nama dan janji", "Mengikuti percakapan panjang", "Kecerdasan dan kehidupan sehari-hari secara umum"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "orang dewasa berlatih online selama 6 minggu (2010)" },
              { value: "2.832", label: "orang lanjut usia diikuti selama 10 tahun (ACTIVE)" },
              { value: "2016", label: "tinjauan besar bukti tentang latihan otak" },
            ],
          },
          {
            t: "table",
            head: ["Studi", "Apa yang dilakukan", "Hasilnya"],
            rows: [
              ["**Owen dkk., 2010** (Nature)", "11.430 orang dewasa melatih daya ingat, penalaran, dan perhatian secara online selama enam minggu", "Membaik pada tugas yang dilatih; pada tes yang tidak dilatih, bahkan yang mirip, hampir tidak ada peningkatan"],
              ["**ACTIVE**, pemantauan 10 tahun (2014)", "2.832 orang berusia di atas 65 tahun berlatih daya ingat, penalaran, atau kecepatan pemrosesan", "Manfaat pada penalaran dan kecepatan bertahan; pada kelompok daya ingat hilang. Semua kelompok melaporkan lebih sedikit kesulitan sehari-hari (penilaian diri)"],
              ["**Simons dkk., 2016** (tinjauan)", "Para psikolog memeriksa studi yang dikutip perusahaan latihan otak", "Banyak bukti peningkatan pada tugas yang dilatih, lebih sedikit untuk tugas terkait, hampir tidak ada untuk kemampuan sehari-hari"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Pada 2016 FTC Amerika Serikat juga mencapai penyelesaian dengan sebuah perusahaan latihan otak atas janji iklan yang dinilainya tidak terbukti. Janji besar soal daya ingat, nilai sekolah, atau memperlambat penuaan adalah alasan untuk bersikap skeptis.",
          },
        ],
      },
      {
        id: "latihan",
        h2: "Latihan daya ingat: lima menit sehari",
        blocks: [
          { t: "p", text: "Lima menit sehari: gabungkan game asah otak dengan yang didukung data. Rencana harian yang sederhana:" },
          {
            t: "steps",
            items: [
              { title: "Pemanasan dengan satu game (2 menit)", text: "Pilih yang Anda suka: teka-teki, game mencocokkan kartu, atau tabel Schulte." },
              { title: "Ingat kembali sesuatu yang nyata (2 menit)", text: "Tanpa catatan, tulis tiga hal yang Anda pelajari kemarin. Itulah menguji diri." },
              { title: "Rencanakan pengulangan (1 menit)", text: "Catat apa yang akan Anda ulang beberapa hari lagi: begitulah cara kerja pengulangan berjarak." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Kalau Anda khawatir dengan daya ingat",
            text: "Game tidak menggantikan pemeriksaan medis. Kalau Anda khawatir dengan perubahan daya ingat Anda sendiri atau orang dekat, bicarakan dengan dokter: untuk itulah ada alat ukur yang tervalidasi. Waspadai juga pil, vitamin, dan suplemen «untuk daya ingat»: janjinya jauh mendahului buktinya.",
          },
        ],
      },
      {
        id: "mengapa-main",
        h2: "Lalu mengapa tetap bermain?",
        blocks: [
          { t: "p", text: "Game singkat setiap hari bisa menjadi kebiasaan yang baik dengan sendirinya. Hanya saja, pilihlah karena alasan yang tepat." },
          {
            t: "ul",
            items: [
              "**Lima menit perhatian yang sungguh-sungguh.** Tanpa notifikasi, hanya satu tugas.",
              "**Kemajuan yang terlihat.** Makin jago di yang Anda latih itu memuaskan dan merupakan kemajuan nyata dalam keterampilan itu.",
              "**Barometer harian.** Hasilnya berubah karena kurang tidur, stres, dan jam dalam sehari, dan itu memberi tahu sesuatu tentang diri Anda.",
              "**Kesenangan.** Teka-teki yang Anda sukai lebih baik daripada menggulir berita tanpa akhir.",
            ],
          },
          {
            t: "p",
            text: "Brainura adalah aplikasi latihan dan relaksasi: kami mengatakan game melatih tugas yang menjadi dasarnya, dan tidak menjanjikan bahwa game mendeteksi, menyembuhkan, atau mencegah apa pun.",
          },
        ],
      },
    ],
    faq: [
      { q: "Apakah game asah otak membantu meningkatkan daya ingat?", a: "Game itu pasti menaikkan skor di game itu sendiri dan pada tugas yang sangat mirip. Bukti bahwa daya ingat sehari-hari membaik hampir tidak ada." },
      { q: "Apakah daya ingat bisa dilatih?", a: "Ya, terutama cara Anda mempelajari dan mengingat kembali informasi: tidur yang cukup, menguji diri alih-alih membaca ulang, pengulangan berjarak, bergerak, dan kehidupan sosial lebih didukung bukti daripada game saja." },
      { q: "Cara melatih daya ingat mana yang berhasil sehari-hari?", a: "Gabungkan beberapa kebiasaan: tidur teratur, setiap hari mengingat kembali yang dipelajari tanpa bantuan, mengulang setelah beberapa hari, dan jalan kaki atau olahraga aerobik lain. Hasilnya bertambah dalam beberapa minggu." },
      { q: "Apakah pil untuk daya ingat membantu?", a: "Pada orang sehat tidak ada pil atau suplemen yang terbukti meningkatkan daya ingat, dan janjinya jauh mendahului buktinya. Kalau Anda mempertimbangkan obat atau suplemen, bicarakan dulu dengan dokter." },
      { q: "Berapa lama sehari sebaiknya bermain game asah otak?", a: "Beberapa menit sudah cukup. Sesi singkat dan rutin lebih mudah dipertahankan; sesi panjang lebih banyak membawa lelah daripada manfaat." },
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
      { href: "/tes/tes-daya-ingat", title: "Tes daya ingat online", body: "Rentang memori jangka pendek dan memori kerja dalam dua menit." },
      { href: "/artikel/memori-kerja", title: "Memori kerja", body: "Apa itu memori kerja dan apa yang benar-benar membantunya." },
      { href: "/game-asah-otak/game-mencocokkan-kartu", title: "Game mencocokkan kartu", body: "Pasangan kartu, langsung dimainkan." },
    ],
    published: "2026-12-03",
  },
];
