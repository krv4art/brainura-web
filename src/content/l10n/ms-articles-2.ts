// Artikel dalam Bahasa Melayu, bahagian kedua (04.12.2026): memori kerja, kesan Dunning-Kruger, teknik pomodoro.
// Teras — docs/growth/seo/pages/learn/<key>.ms.md. Fakta dan sumber seperti EN. Sapaan «anda».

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

export const MS_ARTICLES_2: Article[] = [
  // ───────────────────────── Memori kerja ─────────────────────────
  {
    key: "working-memory",
    slug: "memori-kerja",
    name: "Memori kerja",
    blurb: "Apa itu memori kerja, bagaimana model Baddeley menerangkannya dan berapa banyak yang muat di dalamnya.",
    title: "Memori kerja: apa itu, cara berfungsi, boleh dilatih?",
    description:
      "Memori kerja ialah buku nota pemikiran: beberapa perkara disimpan dan diolah seketika. Model Baddeley, kapasitinya dan bezanya dengan ingatan jangka pendek.",
    h1: "Memori kerja: apa itu dan cara ia berfungsi",
    cluster: "memori kerja · ingatan jangka pendek · model Baddeley",
    lead:
      "Memori kerja ialah meja kecil dalam kepala tempat anda menyimpan maklumat selama beberapa saat sehingga anda melakukan sesuatu dengannya: mencongak, mengikut arahan navigasi, tidak kehilangan alur perbualan. Ruangnya kecil, tetapi hampir semua yang anda fikirkan melaluinya.",
    takeaways: [
      "**Sistem ini** menyimpan sedikit maklumat selama beberapa saat dan membolehkan anda mengolahnya. Ingatan jangka pendek hanya menyimpan; yang ini menyimpan dan memproses.",
      "Penjelasan paling terkenal ialah **model Baddeley dan Hitch**: “eksekutif pusat” mengawal perhatian, dua stor berasingan menyimpan bunyi dan perkataan serta gambar dan lokasi, penimbal episodik mengikat semuanya.",
      "Kapasitinya kecil: angka klasik ialah **7 ± 2** elemen, kajian lebih baharu menyebut **kira-kira 4** unit bermakna.",
      "Melatih tugasan seperti ini meningkatkan tugasan itu sendiri. Bukti bahawa ia menaikkan kecerdasan atau prestasi belajar hampir tiada.",
      "Mahu mencubanya sendiri? Mod “nombor terbalik” dalam [ujian ingatan](/ujian-kognitif/ujian-ingatan) ialah tugasan klasik untuk tujuan itu.",
    ],
    sections: [
      {
        id: "apa-itu",
        h2: "Apa itu memori kerja? Secara mudah",
        blocks: [
          {
            t: "p",
            text: "Ia bahagian ingatan yang anda gunakan untuk berfikir. Anda membaca ayat ini hingga habis dan masih tahu bagaimana ia bermula: itulah ingatan yang sedang bekerja. Anda mendengar nombor telefon dan menyimpannya dalam kepala sehingga mendailnya: itu juga dia.",
          },
          {
            t: "p",
            text: "Konsep dalam makna modennya diperkenalkan pada tahun 1974 oleh ahli psikologi British **Alan Baddeley dan Graham Hitch**. Idea mereka: otak bukan sekadar menyimpan perkara untuk sementara, tetapi juga mengekalkan maklumat “terpasang” supaya kita boleh membuat kesimpulan, memahami dan belajar. Sebab itu ia sering dibandingkan dengan **buku nota** atau **meja kerja**.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Bukan RAM komputer",
            text: "Apabila mencari istilah ini, RAM komputer selalu muncul. Perbandingan itu hanya sesuai sebagai kiasan: ingatan manusia bukan tempat dengan jumlah gigabait tetap dan tidak boleh “dibeli tambahan”.",
          },
          { t: "h3", text: "Contoh dalam kehidupan harian" },
          {
            t: "ul",
            items: [
              "**Mencongak:** untuk mendarab 17 dengan empat, anda simpan 40 dan tambah 28.",
              "**Resipi:** mengingat “dua biji telur, pukul, kemudian tepung” ketika tangan sibuk.",
              "**Jalan:** “simpang kedua ke kiri, di farmasi ke kanan” – dan tidak lupa sebelum sampai ke farmasi.",
              "**Perbualan:** mengingat soalan rakan bual sehingga dia menghabiskan ayat.",
              "**Membaca:** mengikut ayat panjang yang rumit dan menyambung hujung dengan permulaannya.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Persamaan semua contoh ini ialah maklumat diperlukan selama **beberapa saat atau minit**, kemudian boleh dilepaskan. Apa yang diperlukan seminggu lagi mesti masuk ke ingatan jangka panjang.",
          },
        ],
      },
      {
        id: "model-baddeley",
        h2: "Bagaimana ia dibina: model Baddeley",
        blocks: [
          {
            t: "p",
            text: "Model tahun 1974 membahagikan sistem kepada bahagian pengawal dan dua stor. Pada tahun 2000, Baddeley menambah komponen keempat – penimbal episodik. Hingga kini ia model paling terkenal dalam buku teks psikologi, dan daripadanya datang penjelasan biasa kenapa kapasitinya begitu terhad.",
          },
          {
            t: "table",
            caption: "Empat komponen model Baddeley",
            head: ["Komponen", "Apa yang dibuat", "Contoh"],
            rows: [
              ["Eksekutif pusat", "Mengawal perhatian, menukar tugasan, memutuskan apa yang masuk ke stor. Ia sendiri hampir tidak menyimpan apa-apa.", "Memutuskan untuk tidak mendengar radio semasa mengira baki"],
              ["Gelung fonologi", "Menyimpan bunyi dan perkataan selama beberapa saat dan menyegarkannya dengan ulangan dalam hati (suara dalam kepala).", "Membisikkan nombor telefon kepada diri sendiri"],
              ["Pad lakar visual-ruang", "Menyimpan gambar, bentuk dan lokasi: ingatan visual dan ruang.", "Membayangkan di mana kereta diletak, atau memutar bentuk dalam kepala"],
              ["Penimbal episodik (sejak 2000)", "Mengikat bunyi, gambar dan makna menjadi satu episod dan menjadi jambatan ke ingatan jangka panjang.", "Mengingat babak pendek: siapa, di mana dan apa yang dikatakan"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Rajah model Baddeley: di atas eksekutif pusat, di bawahnya gelung fonologi, penimbal episodik dan pad lakar visual-ruang, di bawah sekali ingatan jangka panjang",
            caption: "Model berbilang komponen Baddeley (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с малайскими подписями: «Eksekutif pusat» сверху; «Gelung fonologi», «Penimbal episodik», «Pad lakar visual-ruang» в ряд; полоса «Ingatan jangka panjang» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Kenapa dibahagikan begini? Kerana bahagiannya mengganggu satu sama lain secara berbeza. Sesiapa yang mengulang satu perkataan dengan kuat mengingat senarai perkataan jauh lebih teruk, tetapi corak hampir sama baik. Mengikut titik bergerak dengan mata pula lebih mengganggu ingatan ruang berbanding ingatan perkataan. Kesimpulannya: bahan **lisan** dan **visual-ruang** masing-masing ada stor sendiri, dengan satu “pengurus” bersama di atasnya.",
          },
        ],
      },
      {
        id: "jangka-pendek",
        h2: "Ingatan jangka pendek dan memori kerja: bezanya",
        blocks: [
          {
            t: "p",
            text: "Jenis ingatan ini sering dikelirukan. Ia bertindih, tetapi tidak sama. Ingatan jangka pendek untuk **menyimpan**, memori kerja untuk **menyimpan dan memproses**, ingatan jangka panjang untuk **mengekalkan**.",
          },
          {
            t: "table",
            head: ["", "Ingatan jangka pendek", "Memori kerja", "Ingatan jangka panjang"],
            rows: [
              ["Apa yang dibuat", "Menyimpan sebentar", "Menyimpan dan memproses", "Mengekalkan untuk kemudian"],
              ["Berapa lama", "Saat", "Saat, selagi anda memegang maklumat", "Dari minit hingga seumur hidup"],
              ["Berapa banyak muat", "Sedikit elemen", "Sedikit elemen (kira-kira 4 unit)", "Tiada had praktikal ditemui"],
              ["Tugasan biasa", "Ulang 7 nombor seperti yang disebut", "Ulang 7 nombor secara terbalik", "Ingat apa yang anda makan untuk sarapan semalam"],
            ],
            note: "Ramai penyelidik menganggap ingatan jangka pendek bukan sistem berasingan, tetapi “bahagian simpanan” sistem yang sama.",
          },
          {
            t: "cta",
            href: "/ujian-kognitif/ujian-ingatan",
            title: "Mengikut urutan atau terbalik: cuba kedua-dua mod",
            text: "Ujian ingatan ada nombor, nombor terbalik (tepat “buku nota” itu) dan grid (ruang). Dua minit, tanpa pendaftaran.",
            button: "Ke ujian ingatan",
          },
        ],
      },
      {
        id: "kapasiti",
        h2: "Kapasitinya: berapa banyak muat di atas meja",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "elemen – anggaran klasik George Miller (1956)" },
              { value: "≈ 4", label: "unit – anggaran Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "Pada tahun 1956, George Miller perasan bahawa orang menyimpan kira-kira **tujuh** elemen, tambah tolak dua: nombor, huruf atau perkataan. “Nombor ajaib tujuh” menjadi salah satu idea yang paling banyak dipetik dalam psikologi.",
          },
          {
            t: "p",
            text: "Kemudian ternyata tujuh itu murah hati. Jika elemen tidak boleh diulang dalam hati atau digabungkan menjadi keseluruhan yang lebih besar, hadnya lebih dekat kepada **tiga hingga lima unit**; Nelson Cowan merumuskannya: kira-kira empat. Satu unit ialah apa sahaja yang biasa: R-T-M-K-L-C-C ialah tujuh huruf, tetapi hanya dua unit jika anda membacanya sebagai RTM dan KLCC.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Kenapa mengumpulkan membantu",
            text: "Nombor telefon dan nombor kad bukan tanpa sebab dicetak dalam kumpulan. Membahagikan urutan panjang kepada potongan yang biasa ialah cara paling mudah untuk memuatkan lebih banyak di atas meja kecil yang sama.",
          },
          {
            t: "p",
            text: "Berapa lama maklumat bertahan? Tanpa ulangan, **beberapa saat**: sebaik perhatian beralih, kandungannya hilang atau ditolak keluar oleh yang baharu. Selagi anda mengulangnya, ia kekal.",
          },
        ],
      },
      {
        id: "latihan",
        h2: "Bolehkah memori kerja dilatih? Dan bagaimana?",
        blocks: [
          {
            t: "p",
            text: "Di sini artikel popular dan kajian berpisah jalan. Sesiapa yang melatih tugasan seperti ini pasti meningkatkan keputusan **dalam tugasan itu**. Sama ada manfaatnya dipindahkan kepada perkara lain masih persoalan terbuka.",
          },
          {
            t: "compare",
            good: {
              title: "Apa yang disahkan data",
              items: [
                "Latihan meningkatkan keputusan dalam tugasan yang dilatih dan sangat serupa (pemindahan dekat).",
                "Teknik membantu serta-merta: mengumpulkan, mengulang dalam hati, mencatat.",
                "Mengurangkan beban membantu: kurang tugasan berebut perhatian, lebih ruang untuk yang penting.",
              ],
            },
            bad: {
              title: "Apa yang tidak disahkan",
              items: [
                "Bahawa latihan seperti ini menaikkan kecerdasan.",
                "Bahawa ia pasti meningkatkan bacaan, matematik atau gred (pemindahan jauh).",
                "Bahawa kesannya bertahan lama selepas latihan tamat.",
              ],
            },
          },
          {
            t: "p",
            text: "Dua meta-analisis oleh Monica Melby-Lervåg dan rakan-rakan merumuskan berpuluh-puluh kajian latihan. Mereka menemui kemajuan jangka pendek dalam tugasan serupa, tetapi tiada manfaat meyakinkan kepada kecerdasan dan kemahiran “pemindahan jauh” lain. Ini selari dengan perbincangan lebih luas tentang [cara meningkatkan daya ingatan dan sama ada permainan otak membantu](/artikel/cara-meningkatkan-daya-ingatan).",
          },
          { t: "h3", text: "Cara hidup dengan “meja” yang kecil" },
          {
            t: "steps",
            items: [
              { title: "Catat", text: "Senarai, nota dan lakaran mengeluarkan maklumat dari kepala dan membebaskan ruang untuk berfikir." },
              { title: "Kumpulkan", text: "Gabungkan nombor, langkah dan idea menjadi beberapa unit bermakna, bukan banyak kepingan kecil." },
              { title: "Satu perkara pada satu masa", text: "Selepas setiap pertukaran, eksekutif pusat perlu “memuat” tugasan semula. Blok kerja fokus membantu, contohnya [teknik pomodoro](/artikel/teknik-pomodoro)." },
              { title: "Ulang dalam hati", text: "Mengulang dalam kepala mengekalkan gelung fonologi “segar” selama beberapa saat yang diperlukan." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Dengan usia ia berubah sedikit demi sedikit, manakala keletihan dan tekanan melemahkannya untuk sementara. Jika kesukaran ingatan mengganggu kehidupan harian, berbincanglah dengan doktor: permainan dan ujian tidak menggantikannya.",
          },
        ],
      },
      {
        id: "latihan-cuba",
        h2: "Latihan: uji had “meja” anda",
        blocks: [
          {
            t: "p",
            text: "Latihan tidak membina semula otak, tetapi membolehkan anda merasa betapa kecilnya meja itu dan melatih tumpuan. Setiap satu mengambil beberapa minit.",
          },
          {
            t: "ul",
            items: [
              "**Nombor terbalik:** lihat urutan nombor dan tulis dalam susunan terbalik. Dalam [ujian ingatan](/ujian-kognitif/ujian-ingatan), pilih mod “terbalik”.",
              "**Lokasi dalam grid:** ingat petak mana yang menyala dan dalam urutan apa. Itulah yang dilakukan mod grid ujian yang sama, dan permainan “Matriks Minda” dalam aplikasi Brainura berdasarkan idea yang sama.",
              "**Objek ghaib:** dalam permainan “Lalat Ghaib”, anda mengikut pergerakan dalam bayangan walaupun tidak melihatnya.",
              "**Pegang peraturan melawan gangguan:** dalam [ujian Stroop](/ujian-kognitif/ujian-stroop), anda perlu menamakan warna sementara perkataan memaksa diri untuk dibaca.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apa itu memori kerja dalam kata-kata mudah?",
        a: "Buku nota dalam kepala: beberapa perkara yang anda pegang sekarang untuk digunakan, seperti nombor yang sedang ditambah atau jalan yang sedang dilalui.",
      },
      {
        q: "Adakah ia sama dengan ingatan jangka pendek?",
        a: "Tidak sepenuhnya. Ingatan jangka pendek menyimpan maklumat sebentar, yang ini menyimpannya dan membolehkan anda mengolahnya. Ramai penyelidik menganggap yang pertama sebahagian daripada yang kedua.",
      },
      {
        q: "Berapakah kapasiti normal?",
        a: "Bagi kebanyakan orang dewasa, kira-kira empat unit bermakna muat jika tidak boleh mengulang dalam hati atau mengumpulkan. “Tujuh tambah tolak dua” yang lama terlalu banyak. Secara terbalik, kebanyakan orang dewasa mengulang 4–6 nombor.",
      },
      {
        q: "Apa kaitannya dengan kecerdasan?",
        a: "Ia berkaitan: orang dengan kapasiti lebih besar secara purata juga mendapat skor lebih tinggi dalam ujian kecerdasan. Namun menurut meta-analisis, melatih tugasan seperti ini tidak menaikkan kecerdasan.",
      },
      {
        q: "Bolehkah ia dilatih?",
        a: "Dalam tugasan tertentu, ya: keputusan meningkat dengan latihan. Bahawa ia menaikkan kecerdasan atau prestasi belajar hampir tidak ditemui oleh meta-analisis. Dalam kehidupan harian, lebih membantu untuk mencatat, mengumpulkan dan membuat satu perkara pada satu masa.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/ujian-kognitif/ujian-ingatan", title: "Ujian ingatan", body: "Nombor, nombor terbalik dan grid: ketahui rentang ingatan anda." },
      { href: "/artikel/cara-meningkatkan-daya-ingatan", title: "Cara meningkatkan daya ingatan", body: "Apa yang sebenarnya ditunjukkan kajian latihan otak." },
      { href: "/artikel/teknik-pomodoro", title: "Teknik pomodoro", body: "Pemasa dan blok kerja fokus: kurang bertukar tugasan." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Kesan Dunning-Kruger ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "kesan-dunning-kruger",
    name: "Kesan Dunning-Kruger",
    blurb: "Kenapa pemula selalunya terlalu yakin dan kenapa sesetengah penyelidik menganggap kesan ini helah statistik.",
    title: "Kesan Dunning-Kruger: maksud, graf dan kritikan",
    description:
      "Kesan Dunning-Kruger secara mudah: kajian tahun 1999, graf sebenar berbanding “puncak kebodohan”, kritikan dan ujian mini yang boleh anda buat sendiri.",
    h1: "Kesan Dunning-Kruger: apa itu dan adakah ia benar-benar wujud",
    cluster: "kesan Dunning-Kruger · dunning kruger · penilaian diri",
    lead:
      "Kesan Dunning-Kruger (dalam bahasa Inggeris Dunning-Kruger effect) menerangkan pemerhatian bahawa orang yang keputusannya paling lemah dalam sesuatu tugasan selalunya menilai keputusan itu terlalu tinggi, manakala yang terbaik menilai diri sedikit lebih rendah. David Dunning dan Justin Kruger menerangkannya dalam kajian tahun 1999; ia sekali gus sangat terkenal dan sangat dipertikaikan.",
    takeaways: [
      "Secara mudah: **semakin kurang anda tahu tentang sesuatu, semakin sukar anda nampak betapa sedikit yang anda tahu**, kerana anda menilai prestasi dengan kemahiran yang sama yang digunakan untuk melakukannya.",
      "Dalam kajian tahun 1999, suku paling lemah secara purata berada sekitar **persentil ke-12**, tetapi menilai diri sekitar persentil **ke-62**.",
      "Lengkung terkenal dengan “**puncak kebodohan**” dan “lembah putus asa” **bukan dari kajian itu**. Graf sebenar lebih ringkas.",
      "Sesetengah penyelidik menganggap fenomena ini **kebanyakannya artifak statistik**, yang lain menemui kesan sebenar tetapi lebih kecil. Satu perkara dipersetujui: ia biasanya diperbesar-besarkan.",
      "Cuba [ujian mini di bawah](#penilaian-diri): anggarkan keputusan dahulu, kemudian bandingkan.",
    ],
    sections: [
      {
        id: "apa-itu",
        h2: "Apakah kesan Dunning-Kruger? Secara mudah",
        blocks: [
          {
            t: "p",
            text: "Secara mudah, ia **penyimpangan penilaian diri**, satu bentuk khusus menilai diri terlalu tinggi. Sesiapa yang kurang kemahiran selalunya menilai keputusannya lebih tinggi daripada purata. Penulis menerangkannya sebagai “beban berganda”: pengetahuan yang diperlukan untuk melakukan tugasan dengan baik ialah pengetahuan yang sama yang diperlukan untuk menyedari anda melakukannya dengan teruk.",
          },
          {
            t: "p",
            text: "Ini bukan tentang kecerdasan secara umum atau tentang “orang bodoh yang rasa diri pandai”. Setiap daripada kita pemula dalam banyak bidang. Fenomena ini menerangkan bagaimana sesiapa sahaja boleh tersilap tentang diri sendiri di tempat yang kurang pengalaman. Seterusnya – juga tentang apa yang boleh dibuat mengenainya.",
          },
          {
            t: "quote",
            text: "Kejahilan lebih kerap melahirkan keyakinan berbanding pengetahuan.",
            cite: "Charles Darwin, “The Descent of Man” (1871): ayat ini membuka artikel Kruger dan Dunning",
          },
          { t: "h3", text: "Contoh dalam kehidupan" },
          {
            t: "ul",
            items: [
              "**Pemandu baharu** berasa cukup yakin selepas beberapa minggu: dia belum mengalami situasi yang menunjukkan sebaliknya.",
              "**Orang yang baru belajar catur** mengalahkan kawan dan mengharapkan kemenangan di kelab, di mana ternyata masih banyak yang belum dilihat.",
              "**Pada bulan pertama di tempat kerja baharu**, laporan sendiri nampak hebat; rakan sekerja berpengalaman nampak lubang yang belum mampu dilihat oleh orang baharu.",
              "**Sisi lain:** bagi pakar, tugasan nampak mudah untuk semua orang, jadi dia meletakkan diri hanya sedikit di atas purata.",
            ],
          },
        ],
      },
      {
        id: "kajian",
        h2: "Dari mana asalnya: kajian tahun 1999",
        blocks: [
          {
            t: "p",
            text: "Pada tahun 1999, Justin Kruger dan David Dunning dari Universiti Cornell menerbitkan artikel “Unskilled and Unaware of It” (“Tidak mahir dan tidak menyedarinya”). Dalam empat kajian, pelajar menjawab ujian **humor, logik dan tatabahasa Inggeris**, kemudian menilai prestasi mereka berbanding orang lain.",
          },
          {
            t: "p",
            text: "Menurut Dunning, ideanya timbul daripada berita tahun 1995: seorang perompak bank menyapu jus lemon pada mukanya, yakin kamera tidak akan nampak dia. Kisahnya berwarna-warni, tetapi kajian itu tentang pelajar biasa dan ujian biasa.",
          },
          {
            t: "bars",
            title: "Suku paling lemah dalam kajian Kruger dan Dunning (1999)",
            unit: "persentil",
            items: [
              { label: "Keputusan sebenar mereka", value: 12 },
              { label: "Di mana mereka meletakkan diri", value: 62, highlight: true },
            ],
            note: "Purata kajian, seperti dinyatakan dalam ringkasan artikel. Yang terbaik sebaliknya menilai kedudukan mereka sedikit lebih rendah.",
          },
          {
            t: "p",
            text: "Dalam satu eksperimen, latihan logik yang singkat meningkatkan keputusan serta ketepatan penilaian diri peserta paling lemah. Itulah hujah utama penulis bahawa penilaian terlalu tinggi datang daripada kekurangan kemahiran, bukan keinginan untuk kelihatan lebih baik.",
          },
        ],
      },
      {
        id: "graf",
        h2: "Graf kesan Dunning-Kruger: sebenar dan “puncak kebodohan”",
        blocks: [
          {
            t: "p",
            text: "Apabila mencari graf “dunning kruger”, anda menemui lengkung yang mengagumkan: keyakinan melonjak ke “puncak kebodohan”, jatuh ke “lembah putus asa” dan perlahan-lahan naik ke arah kemahiran. Ilustrasi pembelajaran yang cantik, tetapi **kajian itu menemui sesuatu yang lain**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Kajian menunjukkan keyakinan mula-mula naik mendadak kemudian runtuh.",
                fact: "Setiap orang diukur sekali. Graf ada dua garisan merentasi empat kumpulan kemahiran: keputusan sebenar naik curam, penilaian diri landai. Garisan bersilang; tiada puncak dan tiada lembah.",
              },
              {
                myth: "Pemula menganggap diri lebih baik daripada pakar.",
                fact: "Yang paling lemah meletakkan diri di atas purata, tetapi masih lebih rendah daripada yang paling kuat.",
              },
              {
                myth: "Fenomena ini membuktikan orang yang yakin tidak cekap.",
                fact: "Ia menerangkan kecenderungan dalam kumpulan, bukan peraturan tentang individu. Ramai orang yang yakin memang cekap dan ramai pemula yang merendah diri.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dua garisan merentasi empat kuartil: persentil sebenar naik curam dari kira-kira 12 hingga 86, penilaian diri landai dari kira-kira 60 hingga 75",
            caption: "Bentuk graf asal: keputusan sebenar dan penilaian diri mengikut suku kemahiran.",
            brief: "Тот же график, что в EN, с малайскими подписями: ось X — «Suku paling lemah», «Ke-2», «Ke-3», «Suku paling kuat»; линии «Keputusan sebenar» и «Penilaian diri». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "wujud",
        h2: "Adakah fenomena ini benar-benar wujud?",
        blocks: [
          {
            t: "p",
            text: "Ini soalan paling penting dan jawapan jujurnya: **sebahagiannya, dan ia lebih kecil daripada yang biasa didakwa**.",
          },
          { t: "h3", text: "Hujah “kebanyakannya statistik”" },
          {
            t: "p",
            text: "Pada tahun 2016 dan 2017, Edward Nuhfer dan rakan-rakan menggunakan **nombor rawak** menggantikan penilaian diri sebenar. Apabila dipaparkan seperti tahun 1999, hingar semata-mata memberi gambaran yang sangat serupa: kumpulan lemah “menilai terlalu tinggi”, kumpulan kuat “menilai terlalu rendah”. Dua fenomena biasa sudah cukup: regresi ke arah min (keputusan ekstrem sebahagiannya rawak) dan tabiat hampir semua orang meletakkan diri sedikit di atas purata.",
          },
          {
            t: "p",
            text: "Pada tahun 2020, Gilles Gignac dan Marcin Zajenkowski menguji hipotesis ini dengan kaedah yang mengelak perangkap tersebut, menggunakan data ujian kecerdasan. Kesimpulan mereka: kesan ini **sebahagian besarnya** artifak, bahagian sebenar paling baik pun kecil.",
          },
          { t: "h3", text: "Hujah “ada sesuatu yang sebenar”" },
          {
            t: "p",
            text: "Pada tahun 2021, Rachel Jansen, Anna Rafferty dan Tom Griffiths mengumpul data baharu daripada ujian tatabahasa dan logik serta membina model yang mengambil kira hingar dan tabiat “saya lebih baik daripada purata”. Dua sebab itu tidak cukup: yang paling lemah **juga kurang mengambil kira isyarat** tentang prestasi mereka. Jadi dunning kruger bukan sekadar hingar, tetapi juga bukan fenomena gergasi seperti dalam teks popular.",
          },
          {
            t: "compare",
            good: {
              title: "Apa yang disahkan",
              items: [
                "Orang secara umum menilai keputusan sendiri dengan tidak tepat.",
                "Penilaian diri yang paling lemah secara purata terlalu tinggi.",
                "Maklum balas dan pembelajaran menjadikan penilaian diri lebih tepat.",
              ],
            },
            bad: {
              title: "Apa yang tidak",
              items: [
                "Lengkung mengagumkan dengan “puncak kebodohan”.",
                "Bahawa yang paling kurang cekap ialah yang paling yakin.",
                "Melabel individu tertentu.",
              ],
            },
          },
        ],
      },
      {
        id: "penilaian-diri",
        h2: "Nilai kemampuan anda: ujian mini",
        blocks: [
          {
            t: "p",
            text: "Fenomena kumpulan tidak boleh diulang pada seorang individu, tetapi ideanya boleh dirasa: tanggapan “saya buat dengan baik” tidak selalu sepadan dengan keputusan. Buat anggaran sebelum soalan pertama.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "kerja",
        h2: "Penilaian diri di tempat kerja: cara mengelak perangkap",
        blocks: [
          {
            t: "p",
            text: "Bagaimana tidak mengelirukan keyakinan dengan kecekapan? Dalam temu duga dan di tempat kerja, kita gemar mencari fenomena ini pada orang lain, tetapi lebih berguna pada diri sendiri. Penilaian diri calon atau rakan sekerja lebih baik dibandingkan dengan tugasan praktikal berbanding keyakinan yang mereka pancarkan: keyakinan dan kecekapan lebih lemah hubungannya daripada yang disangka.",
          },
          {
            t: "steps",
            items: [
              { title: "Bandingkan dengan sesuatu yang luaran", text: "Angka, tarikh akhir, pendapat kedua. Rasa yakin ialah maklumat, bukan bukti." },
              { title: "Minta maklum balas yang khusus", text: "“Apa yang awak akan ubah?” memberi lebih banyak daripada “Okey kan?”." },
              { title: "Asas dahulu, kemudian penilaian", text: "Pada tahun 1999, latihan logik yang singkat pun menjadikan penilaian diri peserta lebih tepat." },
              { title: "Ingat juga perangkap sebaliknya", text: "Orang yang cekap sering menilai diri terlalu rendah. Rasa kejayaan tidak layak walaupun keputusan baik ialah sindrom penyamar: fenomena lain." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Ini hanya salah satu titik buta pemikiran. Yang lain boleh anda cuba dalam [ujian Stroop](/ujian-kognitif/ujian-stroop): tahu tentang helah itu tidak menghalang perkataan daripada memperlahankan anda.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Apakah maksud kesan Dunning-Kruger secara mudah?",
        a: "Sesiapa yang masih sedikit tahu tentang sesuatu selalunya menilai diri terlalu tinggi, sebahagiannya kerana anda hanya menyedari kesilapan dengan kemahiran yang sama yang digunakan untuk mengelaknya.",
      },
      {
        q: "Apakah contoh dalam kehidupan harian?",
        a: "Pemandu baharu yang rasa dirinya pakar selepas beberapa minggu; pemula catur yang yakin menang di kelab; rakan sekerja baharu yang bangga dengan laporan penuh lubang yang belum dia nampak. Ini kecenderungan dalam kumpulan, bukan diagnosis atau alasan untuk melabel.",
      },
      {
        q: "Adakah dunning kruger benar-benar wujud?",
        a: "Sebahagiannya. Simulasi menunjukkan gambaran klasik sebahagian besarnya datang daripada hingar statistik dan tabiat meletakkan diri di atas purata. Sesetengah kajian masih menemui kesan sebenar yang lebih kecil dalam kumpulan paling lemah.",
      },
      {
        q: "Adakah “puncak kebodohan” wujud?",
        a: "Tidak. Ia ilustrasi popular, bukan keputusan kajian tahun 1999: setiap orang diukur sekali dan graf tiada puncak atau lembah.",
      },
      {
        q: "Adakah sindrom Dunning-Kruger penyakit?",
        a: "Tidak. Perkataan “sindrom” digunakan dalam teks popular, tetapi ia bukan diagnosis atau gangguan: ia kecenderungan penilaian diri yang diperhatikan dalam kumpulan.",
      },
      {
        q: "Apa yang boleh dibuat?",
        a: "Bandingkan rasa “saya buat dengan baik” dengan keputusan objektif, minta maklum balas yang khusus, dan kuasai asas dahulu sebelum menilai kerja sendiri.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/ujian-kognitif/ujian-stroop", title: "Ujian Stroop", body: "Bagaimana bacaan automatik mengalahkan niat." },
      { href: "/artikel/cara-meningkatkan-daya-ingatan", title: "Cara meningkatkan daya ingatan", body: "Satu lagi dakwaan popular, dibandingkan dengan data." },
      { href: "/artikel/memori-kerja", title: "Memori kerja", body: "Buku nota kecil yang dilalui setiap fikiran." },
    ],
    published: "2026-12-04",
  },

  // ───────────────────────── Teknik pomodoro ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "teknik-pomodoro",
    name: "Teknik pomodoro",
    blurb: "Pomodoro timer percuma dalam talian dan cara teknik ini berfungsi: langkah, belajar, kajian tentang rehat.",
    title: "Teknik pomodoro: pomodoro timer dalam talian",
    description:
      "Pomodoro timer percuma tanpa pendaftaran: 25 minit kerja, 5 minit rehat, selepas 4 pusingan rehat panjang. Cara teknik pomodoro berfungsi.",
    h1: "Teknik pomodoro dan pomodoro timer",
    cluster: "teknik pomodoro · pomodoro timer · pengurusan masa",
    lead:
      "Tekan “Mula” dan berikan 25 minit kepada satu perkara. Apabila pemasa berbunyi – 5 minit rehat. Selepas empat pusingan, rehatnya lebih panjang. Itulah keseluruhan teknik pomodoro; pemasa di bawah mengira untuk anda, percuma dan tanpa pendaftaran.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Kaedah ini** membahagikan kerja kepada **blok 25 minit** (“tomato”) dengan **rehat lima minit**, dan selepas setiap empat blok datang **rehat 15–30 minit**.",
      "Ia dicipta oleh **Francesco Cirillo** pada akhir 1980-an: semasa belajar, dia mengukur masa belajar dengan pemasa dapur berbentuk tomato.",
      "Ia berkesan terutamanya begini: lebih mudah bermula, perhatian lebih terlindung daripada gangguan dan rehat datang sebelum keletihan.",
      "Kajian langsung tentang teknik ini sendiri sedikit, tetapi kajian tentang rehat menyokong ideanya: rehat pendek yang dirancang membantu mengekalkan perhatian dan kurang letih.",
      "25 minit ialah titik permulaan, bukan peraturan. Anda ubah tempohnya dalam tetapan pemasa.",
    ],
    sections: [
      {
        id: "apa-itu",
        h2: "Apakah teknik pomodoro",
        blocks: [
          {
            t: "p",
            text: "Ia **kaedah pengurusan masa** berdasarkan blok kerja fokus yang pendek dengan pemasa. Daripada “sepanjang hari untuk laporan” yang kabur, anda membuat satu janji: 25 minit dan hanya tugasan ini.",
          },
          {
            t: "steps",
            items: [
              { title: "Pilih tugasan", text: "Tentukan untuk apa tomato ini. Satu perkara, cukup kecil supaya anda boleh mula serta-merta." },
              { title: "Bekerja 25 minit", text: "Mulakan pemasa dan jangan biarkan diri diganggu sehingga ia berbunyi. Jika terfikir perkara lain, catat dan kembali kepada tugasan." },
              { title: "5 minit rehat", text: "Bangun, regangkan badan, lihat ke luar tingkap, minum air. Paling baik – jauh dari skrin." },
              { title: "Selepas setiap empat tomato – rehat panjang", text: "15–30 minit. Kemudian pusingan baharu." },
            ],
          },
          { t: "h3", text: "Apa maksud “pomodoro”?" },
          {
            t: "p",
            text: "Dalam bahasa Itali, pomodoro bermaksud **tomato**. Francesco Cirillo mencipta kaedah ini pada akhir 1980-an semasa belajar di Itali. Untuk memaksa diri belajar, dia memutar pemasa dapur berbentuk tomato dan berjanji tidak akan berputus asa sehingga ia berbunyi. Nama itu melekat pada kaedah dan pada setiap blok 25 minit, jadi seluruh dunia menyebut “pomodoro” dalam bahasa Itali.",
          },
        ],
      },
      {
        id: "pemasa",
        h2: "Cara menggunakan pomodoro timer",
        blocks: [
          {
            t: "ul",
            items: [
              "**Mula / Jeda** menjalankan blok semasa. Masa juga kelihatan pada tab pelayar, jadi anda boleh beralih ke tetingkap kerja.",
              "**Langkau** pergi ke blok seterusnya, **Mula semula** memulakan blok semasa dari awal.",
              "Dalam **Tetapan**, anda ubah tempoh kerja, rehat pendek dan panjang serta bilangan tomato sebelum rehat panjang (contohnya 50/10).",
              "Di akhir blok, isyarat tenang berbunyi. Titik di bawah jam menunjukkan kedudukan anda dalam pusingan, manakala pembilang menunjukkan tomato hari ini.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Tab boleh dibiarkan di latar belakang: pemasa mengira dari waktu tamat, bukan dengan lompatan, jadi ia tidak ketinggalan walaupun tab tersembunyi.",
          },
        ],
      },
      {
        id: "kenapa-berkesan",
        h2: "Adakah kaedah ini bagus? Kenapa ia berkesan",
        blocks: [
          {
            t: "p",
            text: "Kajian tentang teknik ini sendiri mengejutkan sedikitnya. Tetapi setiap bahagiannya menyelesaikan masalah perhatian yang diketahui: sebab itu ia sering dipilih sebagai ubat mudah untuk menangguhkan kerja.",
          },
          {
            t: "table",
            head: ["Masalah", "Apa yang dibuat kaedah ini"],
            rows: [
              ["Tugasan besar sukar dimulakan", "25 minit ialah janji kecil yang konkrit; lebih mudah dimulakan berbanding “siapkan laporan”."],
              ["Gangguan berterusan", "Apa yang mengalihkan perhatian, anda catat untuk kemudian, bukan buat terus: perhatian kekal pada satu tugasan."],
              ["Perhatian merosot dari masa ke masa", "Rehat datang mengikut rancangan, sebelum keletihan, bukan selepasnya."],
              ["Bertukar tugasan", "Satu tugasan bagi setiap tomato: kurang pertukaran yang mahal. Setiap pertukaran memaksa [memori kerja](/artikel/memori-kerja) memuat tugasan semula."],
              ["Masa berlalu tanpa disedari", "Bilangan tomato menunjukkan berapa lama sesuatu sebenarnya mengambil masa, jadi merancang lebih mudah."],
            ],
          },
          { t: "h3", text: "Apa kata kajian tentang rehat" },
          {
            t: "p",
            text: "Dalam kajian tahun 2011, Atsunori Ariga dan Alejandro Lleras memberi sekumpulan orang tugasan membosankan selama 50 minit yang memerlukan perhatian tanpa henti. Biasanya, keputusan merosot dalam tempoh sebegitu. Bagi mereka yang dua kali bertukar sebentar kepada tugasan lain semasa sesi, **keputusan tidak merosot**. Penjelasan penulis: rehat pendek membolehkan otak “memulakan semula” matlamat, jadi perhatian tidak lesu.",
          },
          {
            t: "p",
            text: "Dalam kajian tahun 2023, Felicitas Biwer dan rakan-rakan membandingkan **rehat tetap** seperti dalam kaedah pomodoro dengan rehat yang diambil pelajar bila-bila mereka mahu. Dengan rehat tetap, pelajar melaporkan **kurang letih, lebih fokus dan lebih bermotivasi**, manakala jumlah kerja kira-kira sama.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Jadi data menyokong idea umum – rehat pendek dan tetap –, bukan angka yang tepat. Tiada apa-apa ajaib berlaku pada minit ke-25.",
          },
        ],
      },
      {
        id: "belajar",
        h2: "Teknik pomodoro untuk belajar: cara belajar dalam blok",
        blocks: [
          {
            t: "p",
            text: "Bagaimana belajar dengan kaedah pomodoro? Pelajar yang pertama mencubanya, dan ia sesuai untuk belajar: perlu duduk lama, semuanya mengganggu dan yang paling sukar ialah bermula. Kami tidak menjanjikan “belajar dua kali lebih pantas”: teknik ini tidak mempercepat kefahaman, tetapi membantu lebih kerap bermula dan kurang melayang.",
          },
          {
            t: "ul",
            items: [
              "**Rancang dalam tomato:** “dua tomato untuk bab tiga, satu untuk latihan” lebih mudah dipegang berbanding “ulang kaji biologi”.",
              "**Sekurang-kurangnya satu tomato untuk menguji diri.** Menjawab soalan dari ingatan lebih membantu ingatan berbanding membaca semula.",
              "**Semasa rehat, berehatlah sebenar-benarnya.** Menatal telefon juga kerja untuk otak; berjalan sebentar atau segelas air lebih “mengecas”.",
              "**Bahagikan tomato satu subjek kepada beberapa hari**, jangan himpitkan dalam satu malam.",
              "**Selama 25 minit itu, telefon di bilik lain.** Peraturan paling mudah yang berkesan melawan gangguan.",
            ],
          },
          {
            t: "p",
            text: "Berapa tomato sehari? Tiada angka tetap: ramai yang melakukan kerja mental membuat 6–10 sehari, tetapi mulakan dengan beberapa dan perhatikan berapa banyak anda mampu tanpa kualiti jatuh.",
          },
        ],
      },
      {
        id: "kerja",
        h2: "Pomodoro di tempat kerja",
        blocks: [
          {
            t: "p",
            text: "Di tempat kerja, musuh terbesar ialah gangguan dari luar: mesej, panggilan, “cuma satu soalan pendek”. Tomato yang sedang berjalan ialah alasan yang sah untuk menjawab sedikit kemudian.",
          },
          {
            t: "compare",
            good: {
              title: "Sesuai",
              items: [
                "Untuk teks, kod, analisis, cadangan: kerja mendalam dengan satu tugasan.",
                "Untuk perkara yang anda asyik tangguhkan.",
                "Untuk perkara kecil yang dikumpulkan: satu tomato untuk semua e-mel.",
              ],
            },
            bad: {
              title: "Tidak sesuai",
              items: [
                "Untuk kerja yang terdiri daripada gangguan (khidmat pelanggan, kerja bertugas).",
                "Untuk kerja mendalam yang berlangsung sejam atau lebih: mungkin blok lebih panjang lebih sesuai.",
                "Untuk mesyuarat dan kerja berpasukan.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro atau blok masa dalam kalendar? Kedua-duanya tidak bercanggah. Blok menentukan **apa** yang anda buat pada bahagian hari tertentu, tomato pula **bagaimana** anda bekerja dalam blok itu. Kedua-duanya alat pengurusan masa yang saling melengkapi.",
          },
        ],
      },
      {
        id: "kesilapan",
        h2: "Kesilapan biasa dan cara menyesuaikan teknik",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Mesti tepat 25 minit.", fact: "25/5 ialah standard Cirillo. Ramai lebih sesuai dengan 50/10 atau 15/3. Yang penting blok yang tetap dan rehat sebenar." },
              { myth: "Melangkau rehat menjimatkan masa.", fact: "Rehat ialah sebahagian kaedah. Tanpanya, perhatian hilang pada jam kedua lagi." },
              { myth: "Tomato yang terganggu tetap dikira.", fact: "Dalam kaedah asal, tomato yang terganggu tidak dikira: anda mula semula. Pembilang menunjukkan masa fokus sebenar anda." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Kadang-kadang timbul soalan sama ada cara ini membantu ADHD. Ramai sesuai dengan blok berpemasa, tetapi soalan tentang ADHD paling baik dibincangkan dengan doktor atau pakar.",
          },
          {
            t: "cta",
            href: "/ujian-kognitif/jadual-schulte",
            title: "Panaskan tumpuan",
            text: "Seminit dengan jadual Schulte ialah cara yang baik untuk masuk ke mod kerja sebelum tomato pertama.",
            button: "Ke jadual Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kenapa tepat 25 minit?",
        a: "Begitulah keputusan Francesco Cirillo: cukup lama untuk maju, cukup pendek untuk mudah bermula. Tiada kajian yang membuktikan 25 minit ideal: sesuaikan tempohnya.",
      },
      {
        q: "Berapa tomato sehari?",
        a: "Tiada angka tetap. Ramai yang melakukan kerja mental mencapai 6–10 tomato sehari; mulakan dengan beberapa dan perhatikan berapa banyak anda mampu tanpa kualiti jatuh.",
      },
      {
        q: "Apa yang perlu dibuat semasa rehat 5 minit?",
        a: "Apa yang memulihkan perhatian: bangun, regangkan badan, berjalan, minum air, pandang jauh. Memulakan tugasan baharu atau tenggelam dalam mesej bukan idea terbaik.",
      },
      {
        q: "Bagaimana jika seseorang mengganggu di tengah tomato?",
        a: "Jika boleh tunggu, catat dan kembali kepada tugasan. Jika tidak, hentikan tomato, selesaikan perkara itu dan mulakan yang baharu.",
      },
      {
        q: "Pomodoro timer mana yang terbaik?",
        a: "Yang tidak mengganggu: satu klik untuk bermula, isyarat yang tenang dan masa yang boleh diubah. Pemasa di halaman ini melakukan tepat itu, percuma dan tanpa akaun.",
      },
      {
        q: "Adakah pemasa ini berfungsi tanpa internet?",
        a: "Ya. Selagi halaman terbuka, ia berfungsi dalam tab pelayar tanpa akaun. Tetapan dan pembilang hari ini kekal dalam pelayar anda sahaja.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/ujian-kognitif/jadual-schulte", title: "Jadual Schulte", body: "Cari nombor mengikut urutan dengan pandangan yang kekal di tengah." },
      { href: "/permainan-minda/ujian-bourdon", title: "Ujian Bourdon", body: "Cari dan kira sasaran: klasik perhatian berterusan." },
      { href: "/artikel/memori-kerja", title: "Memori kerja", body: "Kenapa bertukar tugasan menghabiskan perhatian." },
    ],
    published: "2026-12-04",
  },
];
