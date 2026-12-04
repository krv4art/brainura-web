// Halaman ujian dalam Bahasa Melayu (ms.brainura.app, 04.12.2026): 4 ujian, tanpa ujian kelajuan membaca (tiada norma IReST untuk bahasa Melayu).
// Teras — docs/growth/seo/pages/tests/<key>.ms.md, status — STATUS_ms.md (repo aplikasi).
// Frasa carian: Google Keyword Planner, Malaysia, 01.12.2026 (semantics_ms.md).
// Fakta dan sumber sama seperti EN. Sapaan «anda» (seperti dalam aplikasi), petikan “…”.

import type { TestPageContent } from "./index";

const U = "2026-12-04";

const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};
const RAYNER_2016 = {
  text: "Rayner, K., Schotter, E. R., Masson, M. E. J., Potter, M. C., & Treiman, R. (2016). So much to read, so little time: How do we read, and can speed reading help? Psychological Science in the Public Interest, 17(1), 4–34.",
  url: "https://doi.org/10.1177/1529100615623267",
};

export const MS_TESTS: TestPageContent[] = [
  // ───────────────────────── Ujian ingatan ─────────────────────────
  {
    key: "memory-test",
    slug: "ujian-ingatan",
    name: "Ujian ingatan",
    blurb: "Ulang nombor mengikut urutan, secara terbalik atau urutan petak. Ketahui rentang ingatan anda.",
    title: "Ujian ingatan dalam talian: ingatan jangka pendek",
    description:
      "Ujian ingatan percuma dalam talian: ingat nombor mengikut urutan, secara terbalik atau petak dalam grid dan ketahui rentang ingatan jangka pendek anda.",
    h1: "Ujian ingatan dalam talian",
    lead:
      "Berapa banyak nombor yang boleh anda simpan dalam kepala? Ujian ingatan ini menunjukkan satu urutan, anda mengulanginya, dan urutan seterusnya lebih panjang satu aksara. Pilih nombor mengikut urutan, nombor terbalik (cubaan memori kerja) atau urutan petak dalam grid, iaitu ingatan visual.",
    sections: [
      {
        id: "apa-diukur",
        h2: "Apa yang diukur oleh ujian ingatan ini",
        blocks: [
          {
            t: "p",
            text: "Ujian ini mengukur **rentang ingatan** anda: urutan terpanjang yang anda ulang tanpa silap sejurus selepas melihatnya. Tugasan rentang antara yang tertua dalam psikologi: mengulang nombor termasuk dalam banyak ujian kognitif piawai, manakala versi grid berasal daripada idea blok Corsi.",
          },
          {
            t: "table",
            head: ["Mod", "Apa yang diuji", "Rentang biasa orang dewasa"],
            rows: [
              ["**Nombor**", "Ingatan jangka pendek: simpan dan ulang nombor", "kira-kira 6–8 nombor"],
              ["**Nombor terbalik**", "Memori kerja: simpan dan terbalikkan", "kira-kira 4–6 nombor"],
              ["**Urutan petak**", "Ingatan visual untuk lokasi dan urutannya", "kira-kira 5–7 petak"],
            ],
          },
        ],
      },
      {
        id: "langkah",
        h2: "Bagaimana ujian berjalan",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pilih mod", text: "Nombor, nombor terbalik atau grid, kemudian tekan “Mula”." },
              { title: "Perhati", text: "Nombor muncul satu demi satu; dalam grid, petak menyala berturut-turut." },
              { title: "Ulang", text: "Masukkan nombor (dalam mod terbalik, mula dari hujung) atau sentuh petak mengikut urutan yang sama." },
              { title: "Urutan lebih panjang", text: "Setiap jawapan betul menambah satu elemen. Tersilap? Anda dapat cubaan kedua dengan panjang yang sama." },
              { title: "Rentang anda", text: "Dua kesilapan berturut-turut menamatkan ujian. Keputusannya ialah urutan terpanjang yang diulang tanpa silap." },
            ],
          },
        ],
      },
      {
        id: "keputusan",
        h2: "Apa maksud keputusan anda",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "anggaran klasik Miller untuk nombor mengikut urutan" },
              { value: "3–5", label: "unit sekali gus menurut kajian terkemudian" },
              { value: "5–6", label: "blok dalam ujian Corsi bagi orang dewasa yang sihat" },
            ],
          },
          {
            t: "p",
            text: "Selama berdekad-dekad, ukurannya ialah “tujuh tambah tolak dua” George Miller, dan kebanyakan orang dewasa memang mengulang 6–8 nombor mengikut urutan. Kajian terkemudian menunjukkan had sebenar lebih dekat kepada **3–5 unit**: kita sampai ke tujuh kerana mengulang nombor dalam hati dan mengumpulkannya. Nombor telefon “012 345 6789” kita ingat dalam kumpulan.",
          },
          {
            t: "p",
            text: "Rentang terbalik biasanya lebih pendek satu hingga tiga elemen: membalikkan urutan memakan sebahagian kapasiti. Rentang visual dalam grid sedikit lebih kecil daripada nombor.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Dalam talian, keputusan berubah lebih banyak berbanding di makmal: gangguan, saiz skrin dan menaip turut memberi kesan. Yang paling berguna ialah corak anda sendiri, contohnya sama ada anda lebih baik pada waktu pagi atau selepas tidur yang cukup.",
          },
        ],
      },
      {
        id: "jangka-pendek",
        h2: "Ingatan jangka pendek: cara mengingat urutan panjang",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Kumpulkan", text: "Gabungkan nombor menjadi pasangan atau tiga-tiga sebaik ia muncul. Enam nombor menjadi tiga nombor dua digit, seperti nombor telefon." },
              { title: "Ulang dalam hati", text: "Mengulang secara berirama dalam kepala memastikan urutan kekal segar sehingga anda menjawab." },
              { title: "Dalam grid, lihat bentuk", text: "Daripada petak satu per satu, ikut laluan yang dibentuknya: garis, zigzag, sudut." },
              { title: "Mod terbalik, balikkan terus", text: "Letakkan setiap nombor baharu di hadapan nombor yang sedia ada: di akhir, urutan terbalik sudah siap." },
            ],
          },
          {
            t: "p",
            text: "Perbezaan antara ingatan jangka pendek dan [memori kerja](/artikel/memori-kerja) kami terangkan dalam artikel berasingan. Di sini cukup tahu bahawa mod “nombor mengikut urutan” menguji ingatan jangka pendek, manakala “terbalik” memerlukan pemprosesan juga.",
          },
        ],
      },
      {
        id: "latihan",
        h2: "Bolehkah keputusan dilatih?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "nombor: rentang seorang pelajar selepas lebih 200 jam latihan" },
              { value: "≈ 6", label: "huruf: rentangnya untuk huruf tidak berubah" },
            ],
          },
          {
            t: "p",
            text: "Dalam satu kajian terkenal, seorang pelajar menukar kumpulan nombor menjadi masa larian yang dikenalinya. Rentang nombornya meningkat dengan sangat banyak, tetapi untuk huruf ia kekal sama. Kajian latihan otak menunjukkan gambaran yang sama: kemajuan itu nyata, **tetapi kebanyakannya hanya dalam tugasan yang anda latih**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Ada ujian untuk ingatan fotografi.",
                fact: "Hampir tiada data meyakinkan tentang ingatan fotografi sebenar pada orang dewasa. Orang yang ingatannya luar biasa hampir selalu menggunakan teknik yang diasah.",
              },
            ],
          },
          {
            t: "p",
            text: "Untuk tumpuan, cuba [jadual Schulte](/ujian-kognitif/jadual-schulte); cara anda menangani gangguan ditunjukkan oleh [ujian Stroop](/ujian-kognitif/ujian-stroop). Apa yang benar-benar membantu ingatan, baca dalam artikel [cara meningkatkan daya ingatan](/artikel/cara-meningkatkan-daya-ingatan). Jika mahu menguji minda dengan lebih banyak tugasan, aplikasi Brainura ada 26 permainan pendek.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah keputusan ujian ingatan yang baik?",
        a: "Kebanyakan orang dewasa mengulang 6–8 nombor mengikut urutan dan 4–6 secara terbalik. Dalam grid biasanya 5–7 petak. Keputusan bergantung pada tidur, tekanan dan tumpuan: buat ujian beberapa kali dan perhatikan tahap biasa anda, bukan satu cubaan.",
      },
      {
        q: "Apa beza ingatan jangka pendek dan memori kerja?",
        a: "Ingatan jangka pendek menyimpan maklumat selama beberapa saat, contohnya nombor telefon yang baru disebut. Memori kerja membolehkan anda turut mengolahnya: membalikkan, menggabungkan, mengira. Mengulang nombor mengikut urutan ialah ingatan jangka pendek, secara terbalik pula memori kerja.",
      },
      {
        q: "Adakah ini ujian Alzheimer atau demensia?",
        a: "Tidak. Ini latihan pendek untuk rasa ingin tahu dan latihan, bukan ujian perubatan, dan keputusan lemah pada satu hari hampir tidak bermakna apa-apa. Jika perubahan ingatan anda atau orang tersayang merisaukan, berbincanglah dengan doktor: mereka ada alat yang telah disahkan untuk tujuan itu.",
      },
      {
        q: "Wujudkah ujian ingatan fotografi?",
        a: "Pada dasarnya tidak: hampir tiada bukti tentang ingatan fotografi sebenar pada orang dewasa. Imbasan bergambar yang sangat jelas (ingatan eidetik) pernah diterangkan pada sebilangan kecil kanak-kanak, tetapi hampir tidak wujud pada orang dewasa. Orang yang ingatannya luar biasa bergantung pada teknik yang diasah, bukan “kamera dalam kepala”.",
      },
      {
        q: "Bolehkah rentang ingatan ditingkatkan?",
        a: "Dengan latihan dan strategi, ya, tetapi kebanyakannya untuk bahan yang dilatih. Dalam satu kajian terkenal, seorang pelajar meningkatkan rentang nombornya daripada kira-kira 7 kepada 80 dalam lebih 200 jam kerana menggabungkan nombor menjadi masa larian, tetapi untuk huruf ingatannya kekal pada 6 yang biasa.",
      },
      {
        q: "Kenapa nombor lebih mudah diingat berbanding grid?",
        a: "Nombor mudah diulang dalam hati. Titik dalam grid sukar ditukar menjadi perkataan, jadi ia lebih bergantung pada ingatan visual-ruang. Ramai orang jauh lebih kuat dalam salah satu bidang ini.",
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
      title: "Latihan ingatan beberapa minit sehari",
      body: "Brainura menawarkan permainan ingatan seperti “Padan Kad” dan “Matriks Minda” yang berkembang bersama anda, serta 24 permainan pendek lain untuk tumpuan, kelajuan dan logik. Tanpa iklan.",
    },
    updated: U,
  },

  // ───────────────────────── Ujian Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "ujian-stroop",
    name: "Ujian Stroop",
    blurb: "Pilih warna dakwat, bukan perkataan. Ukur kesan Stroop anda.",
    title: "Ujian Stroop dalam talian: ukur kesan Stroop anda",
    description:
      "Ujian Stroop dalam talian: pilih warna dakwat, bukan perkataan. Kesan Stroop anda dalam milisaat dan kenapa membaca mengganggu di sini.",
    h1: "Ujian Stroop dalam talian",
    lead:
      "Nama warna ditulis dengan dakwat berwarna. Klik **warna dakwat**, bukan apa yang anda baca. Bunyinya mudah, sehingga perkataan dan warna mula bercanggah. Satu pusingan mengambil kira-kira seminit.",
    sections: [
      {
        id: "cara-berfungsi",
        h2: "Cara ujian Stroop berfungsi: perkataan dan warna",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "perkataan, satu demi satu" },
              { value: "4", label: "warna: merah, hijau, biru, kuning" },
              { value: "½", label: "daripada perkataan sepadan dengan warnanya" },
            ],
          },
          {
            t: "p",
            text: "Bagi separuh perkataan, makna dan warna sepadan (**sepadan**), separuh lagi tidak (**tidak sepadan**). Klik butang dengan warna dakwat atau tekan 1, 2, 3 atau 4 pada papan kekunci.",
          },
          {
            t: "table",
            caption: "Keputusan anda",
            head: ["Penunjuk", "Maksud"],
            rows: [
              ["Sepadan", "Masa purata untuk perkataan yang sepadan"],
              ["Tidak sepadan", "Masa purata untuk perkataan yang bercanggah"],
              ["**Kesan Stroop**", "Bezanya: harga gangguan"],
              ["Ketepatan", "Peratus jawapan betul; hanya jawapan betul dikira dalam masa"],
            ],
          },
        ],
      },
      {
        id: "contoh",
        h2: "Cara membaca keputusan: contoh",
        blocks: [
          {
            t: "table",
            caption: "Contoh (angka rekaan)",
            head: ["Penunjuk", "Angka", "Maksud"],
            rows: [
              ["Sepadan", "640 ms", "Pantas: perkataan dan warna menyatakan perkara sama"],
              ["Tidak sepadan", "780 ms", "Lebih perlahan: perkataan mengganggu"],
              ["**Kesan Stroop**", "140 ms", "780 − 640: harga gangguan"],
              ["Ketepatan", "96%", "Hampir tanpa silap: masa boleh dibandingkan"],
            ],
            note: "Contoh rekaan sebagai penjelasan. Nilai anda bergantung pada peranti, waktu dan keletihan: bandingkan hanya cubaan anda sendiri.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Ujian ini tidak mengukur kecerdasan dan tidak membuat diagnosis. Ia hanya menunjukkan sejauh mana bacaan automatik mengganggu anda dalam tugasan ini.",
          },
        ],
      },
      {
        id: "kesan",
        h2: "Kenapa ia begitu sukar: kesan Stroop",
        blocks: [
          {
            t: "p",
            text: "Pembaca yang mahir membaca secara automatik: anda tidak boleh melihat perkataan yang dikenali tanpa membacanya. Menamakan warna pula langkah yang disengajakan. Apabila dua laluan membawa kepada jawapan berbeza, perkataan yang dibaca bersaing dengan warna yang perlu dinamakan, dan menyelesaikan konflik itu mengambil masa. Itulah yang berlaku apabila anda melihat perkataan “MERAH” dalam tulisan biru.",
          },
          {
            t: "table",
            head: ["Penjelasan", "Idea"],
            rows: [
              ["**Kelajuan pemprosesan**", "Perkataan diproses lebih cepat daripada warna dan tiba dahulu"],
              ["**Automatik**", "Membaca memerlukan kurang perhatian berbanding menamakan warna, ia berlaku dengan sendirinya"],
              ["**Model moden**", "Menggabungkan kedua-dua idea: laluan yang lebih kuat dan lebih terlatih mengganggu sehingga perhatian menghentikannya"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Eksperimen asal tahun 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "perkataan pada kad dalam eksperimen Stroop" },
              { value: "≈ 74%", label: "lebih masa ketika konflik berbanding petak berwarna" },
              { value: "≈ 400", label: "kajian tentang kesan ini dalam tinjauan tahun 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop membandingkan seberapa cepat peserta menamakan warna dakwat pada perkataan yang bercanggah dan warna petak biasa. Membaca perkataan dengan kuat pula hampir tidak dipengaruhi warna dakwat. **Asimetri** inilah teras kesan tersebut: proses automatik mengganggu proses terkawal, tetapi tidak sebaliknya.",
          },
        ],
      },
      {
        id: "kegunaan",
        h2: "Untuk apa ujian Stroop digunakan",
        blocks: [
          {
            t: "p",
            text: "Tugasan Stroop menonjolkan keupayaan menghentikan tabiat yang kuat dan telah menjadi ukuran piawai bagi **inhibisi** – salah satu fungsi eksekutif utama, bersama memori kerja dan fleksibiliti kognitif. Variasinya digunakan apabila mengkaji:",
          },
          { t: "ul", items: ["perhatian", "penuaan", "keletihan", "kedwibahasaan"] },
          {
            t: "callout",
            kind: "warning",
            text: "Pakar menggunakan versi piawai sebagai sebahagian daripada penilaian yang lebih luas dan dengan norma mereka sendiri. Ujian dalam talian tidak menilai apa-apa, tetapi ia cara konkrit untuk melihat bagaimana perhatian anda berfungsi.",
          },
        ],
      },
      {
        id: "variasi",
        h2: "Variasi tugasan Stroop",
        blocks: [
          {
            t: "table",
            head: ["Variasi", "Tugasan"],
            rows: [
              ["**Emosi**", "Namakan warna perkataan yang sarat emosi; kelewatan menunjukkan apa yang menarik perhatian"],
              ["**Nombor**", "Pilih nombor yang secara fizikal terbesar apabila nombor yang lebih besar dicetak dalam tulisan lebih kecil"],
              ["**Ruang**", "Balas arah anak panah atau perkataan “KIRI” di sisi yang salah"],
              ["**Terbalik**", "Baca perkataan dan abaikan warna: jauh lebih mudah, asimetri yang sama seperti asal"],
            ],
          },
        ],
      },
      {
        id: "tingkatkan",
        h2: "Cara meningkatkan keputusan anda",
        blocks: [
          {
            t: "p",
            text: "Dengan latihan, beza antara perkataan sepadan dan tidak sepadan biasanya mengecil. Ramai orang terbantu dengan dua helah:",
          },
          {
            t: "ul",
            items: [
              "**Kaburkan pandangan sedikit**, supaya anda nampak tompok warna, bukan perkataan.",
              "**Sebut warna dalam hati** sebelum perkataan sempat “menyelit” ke dalam fikiran.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Kelajuan dan ketepatan menarik ke arah berbeza, jadi perhatikan kedua-duanya. Kesan Stroop yang kecil dengan banyak kesilapan bukan keputusan terbaik.",
          },
          {
            t: "p",
            text: "Untuk carian visual, cuba [jadual Schulte](/ujian-kognitif/jadual-schulte); untuk kelajuan semata-mata, [ujian masa tindak balas](/ujian-kognitif/ujian-masa-tindak-balas). Dalam aplikasi Brainura, permainan “Ujian Stroop” ialah salah satu daripada 26 permainan pendek dengan tahap yang menyesuaikan diri dengan anda; ujian tumpuan lain ialah “Ujian Bourdon”.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah kesan Stroop?",
        a: "Kelewatan yang berlaku apabila makna perkataan dan warna tulisannya bercanggah. Menamakan warna perkataan “MERAH” yang ditulis dengan dakwat biru mengambil masa lebih lama dan anda lebih kerap tersilap berbanding perkataan yang sepadan dengan warnanya.",
      },
      {
        q: "Apakah ujian Stroop?",
        a: "Tugasan di mana anda menamakan atau mengklik warna dakwat perkataan berwarna secepat mungkin dan mengabaikan maknanya. Ia terutamanya mengukur keupayaan menekan tindak balas automatik (membaca) demi tindak balas yang diminta (menamakan warna), iaitu inhibisi – salah satu fungsi eksekutif.",
      },
      {
        q: "Apakah keputusan yang baik?",
        a: "Hampir semua orang menjawab lebih perlahan untuk perkataan yang bercanggah, jadi beza positif adalah normal. Beza yang kecil dengan ketepatan tinggi bermakna anda menangani gangguan dengan baik. Keputusan agak berubah antara cubaan: bandingkan beberapa cubaan pada peranti yang sama.",
      },
      {
        q: "Siapa yang menemui kesan Stroop?",
        a: "Ahli psikologi Amerika John Ridley Stroop menerbitkan eksperimen klasiknya pada tahun 1935 dalam tesis kedoktorannya. Bahawa menamakan warna lebih perlahan daripada membaca perkataan sudah diketahui sebelum itu, tetapi Stroop menunjukkan betapa kuatnya perkataan yang bercanggah memperlahankan penamaan warna.",
      },
      {
        q: "Bolehkah saya buat ujian Stroop jika sukar membezakan warna?",
        a: "Anda boleh mencuba, tetapi jika salah satu daripada empat warna sukar dibezakan, keputusan mengukur penglihatan warna anda, bukan kesan Stroop. Untuk berjaga-jaga, nama warna tertulis pada butang.",
      },
      {
        q: "Adakah ini ujian perubatan atau diagnostik?",
        a: "Tidak. Pakar menggunakan versi piawai tugasan Stroop sebagai sebahagian daripada penilaian yang lebih luas. Versi dalam talian ini untuk rasa ingin tahu dan latihan, dan keputusannya tidak memberitahu apa-apa tentang kesihatan anda.",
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
      title: "Main Ujian Stroop setiap hari",
      body: "Permainan “Ujian Stroop” dalam aplikasi Brainura menjadi lebih sukar secara beransur-ansur bersama anda, dan menanti 25 permainan pendek lain untuk ingatan, tumpuan dan logik. Tanpa iklan.",
    },
    updated: U,
  },

  // ───────────────────────── Ujian masa tindak balas ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "ujian-masa-tindak-balas",
    name: "Ujian masa tindak balas",
    blurb: "Sentuh apabila ruang bertukar hijau. Lima cubaan, purata dalam milisaat.",
    title: "Ujian masa tindak balas dalam talian (milisaat)",
    description:
      "Ujian masa tindak balas dalam talian: klik apabila ruang bertukar hijau dan ukur diri anda dalam milisaat. Berapa purata normal dan apa yang mempengaruhinya.",
    h1: "Ujian masa tindak balas dalam talian",
    lead:
      "Tunggu sehingga ruang bertukar hijau dan klik secepat mungkin (atau sentuh skrin, atau tekan bar ruang). Selepas lima cubaan, anda mendapat keputusan – purata dalam milisaat. Percuma dan tanpa pendaftaran.",
    sections: [
      {
        id: "cara-berfungsi",
        h2: "Ujian masa tindak balas: cara ia berfungsi",
        blocks: [
          { t: "p", text: "Ini ujian **tindak balas mudah**: satu isyarat, satu jawapan." },
          {
            t: "steps",
            items: [
              { title: "Mula", text: "Klik pada ruang: ia bertukar merah." },
              { title: "Tunggu", text: "1.5–4.5 saat: detiknya tidak dapat diteka." },
              { title: "Klik pada hijau", text: "Masa mula berjalan apabila ruang bertukar hijau dan berhenti dengan klik, sentuhan atau kekunci." },
              { title: "Lima kali", text: "Anda nampak setiap masa, cubaan terpantas dan terlambat, serta purata." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Untuk keputusan yang jujur, perhatikan **purata**, bukan klik tunggal: satu klik bertuah tidak bermakna apa-apa, lima cubaan berturut-turut meratakan nasib. Purata terbaik disimpan dalam pelayar ini.",
          },
        ],
      },
      {
        id: "norma",
        h2: "Masa tindak balas purata manusia: apa yang normal",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "kepada cahaya, di makmal" },
              { value: "≈ 160 ms", label: "kepada bunyi, di makmal" },
              { value: "250–350 ms", label: "biasa dalam ujian pelayar" },
            ],
          },
          {
            t: "p",
            text: "Masa tindak balas telah diukur selama lebih 150 tahun. Tinjauan kajian makmal memberikan kira-kira 190 ms kepada cahaya dan 160 ms kepada bunyi bagi pelajar universiti, diukur dengan peralatan yang hampir tidak menambah kelewatan.",
          },
          {
            t: "p",
            text: "Pengukuran dalam talian sentiasa menunjukkan lebih. Skrin 60 Hz melukis gambar baharu hanya setiap 16.7 ms, pelayar memerlukan seketika untuk memaparkan hijau, dan tetikus, papan kekunci serta terutamanya skrin sentuh menambah kelewatan sendiri. Keputusan orang yang sama pada dua peranti boleh berbeza 30–60 ms.",
          },
          {
            t: "table",
            head: ["Purata dalam ujian ini", "Maksud biasanya"],
            rows: [
              ["Bawah 200 ms", "Sangat pantas atau peralatan sangat pantas (tetikus berwayar, monitor kadar segar semula tinggi)"],
              ["200–250 ms", "Tindak balas pantas"],
              ["250–350 ms", "Julat biasa dalam ujian pelayar"],
              ["Atas 350 ms", "Lebih perlahan daripada biasa: selalunya telefon, keletihan atau gangguan"],
            ],
            note: "Panduan, bukan norma. Ujian ini tidak menggantikan pemeriksaan doktor: keputusan tidak memberitahu apa-apa tentang kesihatan anda.",
          },
        ],
      },
      {
        id: "cahaya-bunyi",
        h2: "Cahaya atau bunyi: yang mana kita balas lebih cepat",
        blocks: [
          {
            t: "p",
            text: "Kita membalas bunyi lebih cepat daripada cahaya: di makmal kira-kira 160 ms berbanding 190 ms. Sebab itu ujian dengan isyarat bunyi sentiasa memberi angka lebih baik daripada ujian visual, dan keputusan ujian berbeza tidak boleh dibandingkan terus.",
          },
          {
            t: "p",
            text: "Di sini isyaratnya visual: ruang bertukar warna. Jadi skrin, jarak pandangan dan cahaya bilik juga penting. Matahari terang pada skrin telefon atau tingkap di belakang monitor boleh menambah puluhan milisaat kerana mata lambat menyedari perubahan warna. Jika mahu membandingkan keputusan dari minggu ke minggu, duduk di tempat yang sama, dalam cahaya serupa dan dengan peranti yang sama.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Bukan ujian refleks doktor",
            text: "Apabila mencari “ujian refleks”, anda mungkin menemui pemeriksaan refleks lutut dengan tukul kecil. Itu perkara lain: refleks ialah tindak balas automatik saraf tunjang, manakala di sini diukur tindak balas sedar kepada isyarat yang dijangka.",
          },
        ],
      },
      {
        id: "faktor",
        h2: "Apa yang mempengaruhi masa tindak balas",
        blocks: [
          {
            t: "table",
            head: ["Faktor", "Kesan"],
            rows: [
              ["**Tidur**", "Kurang tidur pasti memperlahankan jawapan, menjadikannya tidak sekata dan menyebabkan tumpuan terputus-putus."],
              ["**Umur**", "Analisis ribuan orang dewasa di United Kingdom menunjukkan tindak balas mudah menjadi perlahan secara beransur-ansur dengan usia, manakala perbezaan antara individu bertambah."],
              ["**Tumpuan**", "Fikiran melayang, telefon bergetar atau siri yang panjang memakan milisaat."],
              ["**Memanaskan badan**", "Cubaan pertama dalam siri biasanya paling perlahan."],
              ["**Peranti**", "Kadar segar semula skrin, kelewatan input dan beban pelayar."],
            ],
          },
        ],
      },
      {
        id: "mudah-pilihan",
        h2: "Tindak balas mudah dan tindak balas pilihan",
        blocks: [
          {
            t: "table",
            head: ["Tugasan", "Apa yang otak perlu buat", "Contoh"],
            rows: [
              ["**Tindak balas mudah**", "Kesan isyarat dan beri satu jawapan", "Ujian ini"],
              ["**Tindak balas pilihan**", "Pilih antara beberapa jawapan: masa membuat keputusan bertambah dengan bilangan pilihan (hukum Hick, 1952)", "Setiap warna ada kekuncinya"],
              ["**Dengan gangguan**", "Selain itu, tekan jawapan automatik yang salah", "[Ujian Stroop](/ujian-kognitif/ujian-stroop)"],
            ],
          },
        ],
      },
      {
        id: "pemandu",
        h2: "Masa tindak balas pemandu dan keputusan yang jujur",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Bersedia", text: "Jari pada butang tetikus, pad sentuh atau bar ruang." },
              { title: "Ringankan beban komputer", text: "Tutup tab yang berat dan matikan mod jimat tenaga komputer riba." },
              { title: "Panaskan badan", text: "Anggap siri pertama sebagai percubaan dan kira hanya dua atau tiga seterusnya." },
              { title: "Bandingkan dengan jujur", text: "Hanya dengan keputusan anda sendiri sebelum ini pada peranti yang sama." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Masa tindak balas pemandu?",
            text: "Dalam pengiraan jarak brek, selalunya diandaikan kira-kira satu saat. Ini tidak bercanggah dengan 250 ms dalam ujian ini: ketika memandu, bahaya yang tidak dijangka perlu disedari dahulu, dikenal pasti, keputusan untuk membrek dibuat, dan kaki dipindahkan ke pedal. Di sini anda menunggu satu isyarat yang diketahui dengan jari bersedia.",
          },
        ],
      },
      {
        id: "latihan",
        h2: "Bolehkah masa tindak balas dilatih?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Sesiapa yang melatih refleks dalam permainan akan melakukan segalanya lebih cepat.",
                fact: "Anda menjadi lebih pantas dalam tugasan yang dilatih. Bukti bahawa ia dipindahkan kepada kemahiran harian yang sama sekali berbeza jauh lebih sedikit.",
              },
            ],
          },
          {
            t: "p",
            text: "Ujian seperti ini menunjukkan keadaan anda hari ini, bukan nilai anda. Asas kukuh untuk jawapan pantas ialah tidur, senaman tetap dan kurang gangguan. Jika anda suka cabaran begini, Brainura menawarkan permainan “Refleks” dan 25 permainan pendek lain untuk ingatan, tumpuan, kelajuan dan logik; kesukarannya menyesuaikan diri dengan anda.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah masa tindak balas yang baik?",
        a: "Dalam ujian pelayar seperti ini, purata sehingga 250 ms dianggap pantas, tetapi keputusan ramai orang berada antara 250 dan 350 ms. Peranti menambah kelewatan sendiri, jadi angka itu paling berguna apabila anda membandingkan keputusan sendiri pada skrin dan tetikus yang sama.",
      },
      {
        q: "Berapakah masa tindak balas purata manusia?",
        a: "Dalam kajian makmal dengan peralatan khas, tindak balas visual mudah orang dewasa muda ialah kira-kira 190–250 ms; kepada bunyi biasanya sedikit lebih pantas daripada cahaya. Dalam ujian pelayar nilainya lebih tinggi kerana kelewatan skrin dan input.",
      },
      {
        q: "Kenapa tindak balas saya lebih perlahan di telefon?",
        a: "Skrin sentuh dan paparan telefon pintar menambah kelewatan antara perubahan warna dan pendaftaran sentuhan. Nilai terendah anda ukur di komputer dengan tetikus berwayar dan monitor kadar segar semula tinggi.",
      },
      {
        q: "Adakah tindak balas menjadi perlahan dengan usia?",
        a: "Secara purata, ya. Kajian besar menunjukkan tindak balas mudah menjadi perlahan secara beransur-ansur pada usia dewasa, lebih jelas pada usia tua, tetapi perbezaan antara individu adalah besar.",
      },
      {
        q: "Berapakah masa tindak balas pemandu?",
        a: "Dalam pengiraan jarak brek, biasanya diandaikan kira-kira satu saat kerana ketika memandu bahaya perlu disedari, dikenal pasti dan kaki dipindahkan ke pedal. Ujian ini hanya mengukur tindak balas mudah kepada isyarat yang dijangka, bukan kemahiran memandu.",
      },
      {
        q: "Apa berlaku jika saya klik terlalu awal?",
        a: "Cubaan itu tidak dikira dan pusingan diulang. Masa menunggu hijau adalah rawak (1.5–4.5 saat), jadi tidak berbaloi meneka.",
      },
      {
        q: "Kenapa dalam olahraga tindak balas bawah 0.1 saat dikira salah mula?",
        a: "Menurut peraturan olahraga, jawapan kepada tembakan permulaan yang lebih cepat daripada 0.100 s dikira salah mula: diandaikan jawapan sebenar kepada bunyi tidak boleh sepantas itu, jadi atlet itu bermula sebelum tembakan.",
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
      title: "Latih refleks setiap hari",
      body: "Dalam aplikasi Brainura menanti permainan “Refleks” dan 25 permainan pendek lain untuk ingatan, tumpuan dan logik. Lima minit sehari, tanpa iklan.",
    },
    updated: U,
  },

  // ───────────────────────── Jadual Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "jadual-schulte",
    name: "Jadual Schulte",
    blurb: "Cari nombor 1–25 mengikut urutan. Latihan klasik tumpuan dan carian visual.",
    title: "Jadual Schulte dalam talian: latihan tumpuan percuma",
    description:
      "Jadual Schulte (schulte table) dalam talian: cari nombor mengikut urutan dalam grid 3×3 hingga 7×7 dan ukur masa anda. Pelan mingguan dan petua penglihatan.",
    h1: "Jadual Schulte dalam talian",
    lead:
      "Cari nombor 1–25 mengikut urutan secepat mungkin: pilih grid, tekan “Mula” dan sentuh nombor satu demi satu. Kesilapan dikira, tetapi tidak menghentikan jam. Jadual Schulte (dalam bahasa Inggeris “schulte table”) ialah latihan tumpuan klasik.",
    sections: [
      {
        id: "apa-itu",
        h2: "Apakah jadual Schulte",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "grid klasik, nombor 1–25" },
              { value: "3×3 – 7×7", label: "saiz di halaman ini" },
              { value: "≈ 5 min", label: "sehari sudah memadai" },
            ],
          },
          {
            t: "p",
            text: "Petak dengan nombor yang disusun secara rawak: tugasnya ialah mencarinya mengikut tertib menaik. Grid ini dinamakan sempena pakar psikiatri Jerman Walter Schulte dan pada asalnya digunakan untuk memantau perhatian: seberapa cepat seseorang menumpukan pada tugasan, sama ada dia mengekalkan rentak dan bila keletihan tiba.",
          },
          {
            t: "p",
            text: "Kini ia digunakan terutamanya untuk latihan: dalam kursus membaca pantas, ia dikatakan melatih mata menangkap lebih banyak dalam satu pandangan, dan ramai memilihnya sebagai pemanas tumpuan yang singkat sebelum bekerja atau belajar.",
          },
        ],
      },
      {
        id: "langkah",
        h2: "Langkah demi langkah",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Pilih grid", text: "Untuk bermula, 3×3 atau 4×4 sudah cukup; yang klasik ialah 5×5." },
              { title: "Tekan “Mula”", text: "Nombor muncul dan masa berjalan." },
              { title: "Sentuh mengikut urutan", text: "Mula-mula 1, kemudian 2, 3 dan seterusnya hingga akhir. Nombor yang ditemui menjadi pudar." },
              { title: "Lihat keputusan", text: "Pada nombor terakhir, jam berhenti dan anda nampak masa serta kesilapan." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Pandangan di tengah",
            text: "Dalam grid bersisi genap (4×4, 6×6), titik merah kecil menandakan tengah; dalam grid bersisi ganjil, tengahnya ialah petak tengah. Kekalkan pandangan di situ dan cari nombor seterusnya dengan penglihatan periferi, bukan dengan melihat petak satu per satu.",
          },
        ],
      },
      {
        id: "pelan-mingguan",
        h2: "Cara berlatih: pelan mingguan yang mudah",
        blocks: [
          {
            t: "table",
            head: ["Hari", "Apa yang dibuat", "Kenapa"],
            rows: [
              ["1–2", "Dua atau tiga grid 4×4 dengan tenang", "Mencari rentak: tengah, pandangan, urutan"],
              ["3–4", "Tiga grid 5×5", "Saiz klasik, rekod pertama"],
              ["5", "Satu 5×5 dan satu 6×6", "Memastikan kemajuan bukan kebetulan"],
              ["6–7", "Tiga hingga lima grid 5×5 pada bila-bila masa", "Membandingkan pagi dan petang"],
            ],
            note: "Contoh, bukan peraturan: konsistensi lebih penting daripada bilangan grid.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Kesilapan biasa",
            text: "Mengejar masa dengan mengorbankan ketepatan, merenung setiap nombor dan bukannya menggunakan penglihatan periferi, serta terus bermain walaupun keletihan sudah merosakkan keputusan.",
          },
        ],
      },
      {
        id: "penglihatan-periferi",
        h2: "Penglihatan periferi: latihan untuk masa lebih pantas",
        blocks: [
          {
            t: "ul",
            items: [
              "**Longgarkan pandangan.** Melompat dari petak ke petak itu perlahan; pandangan lembut ke tengah membantu menangkap nombor di tepi.",
              "**Lihat seluruh grid dahulu.** Sebelum mencari 1, biarkan mata melintasi semua petak: sebahagian lokasi akan diingat dengan sendirinya.",
              "**Kekalkan rentak sekata.** Tergesa-gesa membawa kepada kesilapan dan mencari nombor yang sudah ditemui. Ketepatan dahulu, kelajuan akan datang sendiri.",
              "**Bila sudah mudah, ambil grid lebih besar.** Jika 5×5 lancar, cuba 6×6 dan 7×7.",
              "**Berhenti semasa masa masih bertambah baik.** Tiga hingga lima grid sudah memadai; apabila masa mula naik semula, itu tanda untuk berhenti.",
            ],
          },
          {
            t: "p",
            text: "Jika anda berlatih kerana [membaca pantas](/artikel/membaca-pantas), baca juga apa kata sains tentangnya: penglihatan periferi ada had yang tidak dapat dianjak oleh latihan.",
          },
        ],
      },
      {
        id: "merah-hitam",
        h2: "Jadual merah-hitam Gorbov dan variasi lain",
        blocks: [
          {
            t: "table",
            head: ["Variasi", "Cara berfungsi", "Apa yang ditambah"],
            rows: [
              ["**Huruf**", "Abjad menggantikan nombor", "Urutan carian baharu"],
              ["**Terbalik**", "Dari 25 hingga 1", "Memecahkan tabiat mengira ke hadapan"],
              ["**Jadual merah-hitam** (Gorbov-Schulte)", "Nombor dua warna: hitam menaik, merah menurun, berselang-seli", "Menukar perhatian antara dua tugasan"],
            ],
          },
          {
            t: "p",
            text: "Jadual merah-hitam Gorbov dianggap jauh lebih sukar daripada yang biasa: anda menyimpan dua kiraan sekali gus dalam kepala, dan itu sendiri sudah latihan perhatian yang fleksibel. Variasi ini hanya bermakna apabila versi klasik sudah menjadi mudah.",
          },
        ],
      },
      {
        id: "faedah",
        h2: "Apa yang diberi dan tidak diberi oleh jadual Schulte",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Memberi",
              items: ["Carian nombor dalam grid yang semakin pantas", "Pemanas tumpuan yang singkat dan jujur", "Peluang melihat kesan tidur dan keletihan pada tumpuan"],
            },
            bad: {
              title: "Tidak memberi (menurut data semasa)",
              items: ["Bacaan yang jauh lebih pantas dengan kefahaman yang sama", "Tumpuan yang lebih baik dalam kehidupan harian, di luar grid"],
            },
          },
          {
            t: "p",
            text: "Tinjauan kajian membaca menunjukkan latihan mata begini tidak mengajar membaca dengan jauh lebih pantas tanpa kehilangan kefahaman. Tinjauan kajian latihan otak pula mendapati kemajuan kebanyakannya kekal dalam tugasan yang dilatih. Sebab itu anggap grid ini sebagai latihan tumpuan, bukan jalan pintas ke membaca pantas.",
          },
          {
            t: "cta",
            href: "/ujian-kognitif/ujian-stroop",
            title: "Satu lagi latihan tumpuan",
            text: "Ujian Stroop: pilih warna dakwat, bukan perkataan, dan perhatikan bagaimana bacaan automatik mengganggu.",
            button: "Ke ujian",
          },
          {
            t: "p",
            text: "Kelajuan semata-mata anda ukur dengan [ujian masa tindak balas](/ujian-kognitif/ujian-masa-tindak-balas).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah jadual Schulte?",
        a: "Grid berbentuk segi empat (yang klasik – 5×5) dengan nombor 1–25 dalam susunan rawak. Tugasnya ialah mencari dan menunjukkannya secepat mungkin mengikut tertib menaik. Ia digunakan untuk membina perhatian, carian visual dan penglihatan periferi.",
      },
      {
        q: "Apa yang dilatih oleh grid ini?",
        a: "Terutamanya carian visual dan perhatian berterusan: anda belajar cepat menemui nombor yang dicari di antara yang serupa. Sering dikatakan grid ini meluaskan medan penglihatan, tetapi tiada bukti meyakinkan tentang itu. Lebih jujur untuk menyebutnya latihan tugasan ini sahaja.",
      },
      {
        q: "Berapakah masa yang baik untuk grid 5×5?",
        a: "Untuk versi dalam talian, tiada norma bersama: masa bergantung pada peranti, saiz grid dan cara anda menyentuh. Dalam latihan pertama, keputusan biasanya cepat bertambah baik, jadi perhatikan rekod anda, bukan rekod orang lain.",
      },
      {
        q: "Berapa banyak perlu berlatih sehari?",
        a: "Beberapa grid, kira-kira 5 minit sehari, sudah memadai. Latihan pendek yang tetap lebih berkesan daripada satu sesi panjang, dan apabila keletihan tiba, masa berhenti bertambah baik.",
      },
      {
        q: "Adakah grid ini membantu membaca pantas?",
        a: "Kursus membaca pantas menggunakannya supaya mata menangkap lebih banyak dalam satu pandangan. Penyelidik membaca ragu-ragu: grid itu sendiri tidak mempercepat bacaan dengan kefahaman yang sama. Ia latihan tumpuan, bukan jalan pintas ke membaca pantas.",
      },
      {
        q: "Perlukah gerakkan mata atau kekalkan pandangan di tengah?",
        a: "Nasihat klasiknya ialah kekalkan pandangan dekat titik tengah dan cari nombor dengan penglihatan periferi. Mulakan dengan carian bebas, tetapi apabila kelajuan meningkat, cuba tetapkan pandangan di tengah.",
      },
      {
        q: "Apakah jadual merah-hitam?",
        a: "Variasi lebih sukar (jadual Gorbov-Schulte) dengan nombor dua warna. Secara berselang-seli, anda menunjukkan nombor hitam mengikut tertib menaik dan merah mengikut tertib menurun, jadi anda sentiasa bertukar antara dua tugasan.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Jadual Schulte setiap hari dalam poket",
      body: "Permainan “Jadual Schulte” dalam aplikasi Brainura berkembang bersama anda tahap demi tahap, bersama 25 permainan pendek lain untuk ingatan, tumpuan dan logik. Tanpa iklan.",
    },
    updated: U,
  },
];
