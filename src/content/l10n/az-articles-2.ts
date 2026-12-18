// Azərbaycanca məqalələr, ikinci hissə (18.12.2026): işçi yaddaş, Danninq-Krüger effekti, Pomodoro texnikası.
// Nüvələr — docs/growth/seo/pages/learn/<key>.az.md. Faktlar və mənbələr EN ilə eynidir.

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

export const AZ_ARTICLES_2: Article[] = [
  // ───────────────────────── İşçi yaddaş ─────────────────────────
  {
    key: "working-memory",
    slug: "isci-yaddas",
    name: "İşçi yaddaş",
    blurb: "İşçi yaddaş nədir, Baddeli modeli onu necə izah edir və ona nə qədər sığır.",
    title: "İşçi yaddaş: nədir, necə işləyir, inkişaf etdirmək olarmı?",
    description:
      "İşçi yaddaş düşüncənin qaralama dəftəridir: bir neçə şeyi bir neçə saniyə saxlayıb onlarla işləyirsiniz. Baddeli modeli, həcm və qısamüddətli yaddaşdan fərqi.",
    h1: "İşçi yaddaş nədir və necə işləyir?",
    cluster: "işçi yaddaş · işçi yaddaş nədir · qısamüddətli yaddaş · işçi yaddaşı inkişaf etdirmək",
    lead:
      "İşçi yaddaş başınızdakı kiçik iş masasıdır. Məlumatı onunla nəsə edərkən bir neçə saniyə üstündə saxlayırsınız: ağılda hesablamaq, naviqatorun göstərişlərini izləmək, söhbətin ipini itirməmək. Ona az şey sığır, amma düşündüyünüz demək olar ki, hər şey oradan keçir.",
    takeaways: [
      "**İşçi yaddaş** az miqdarda məlumatı bir neçə saniyə saxlayır və onunla işləməyə imkan verir. Qısamüddətli yaddaş yalnız saxlayır; işçi yaddaş həm saxlayır, həm emal edir.",
      "Ən məşhur izah **Baddeli və Hiç modelidir**: «mərkəzi icraçı» diqqəti idarə edir, ayrı anbarlar səsləri və sözləri, təsvirləri və yerləri saxlayır, epizodik bufer isə hamısını birləşdirir.",
      "Həcm kiçikdir: klassik rəqəm **7 ± 2** elementdir, yeni tədqiqatlar isə **təxminən 4** mənalı vahid tapır.",
      "Belə tapşırıqlarla məşq məhz həmin tapşırıqlarda inkişaf etdirir. İntellekti və ya təhsil uğurunu artırdığına dair sübut demək olar ki, yoxdur.",
      "Özünüzünkünü yoxlamaq istəyirsiniz? [Yaddaş testindəki](/testler/yaddas-testi) «tərsinə rəqəmlər» rejimi bunun üçün klassik tapşırıqdır.",
    ],
    sections: [
      {
        id: "nedir",
        h2: "İşçi yaddaş nədir? Sadə dillə",
        blocks: [
          {
            t: "p",
            text: "Bu, yaddaşınızın düşünmək üçün istifadə etdiyiniz hissəsidir. Bu cümləni sonuna qədər oxuyub necə başladığını hələ də bilirsinizsə, bu, işləyən işçi yaddaşdır. Telefon nömrəsini eşidib yığana qədər yadda saxlamaq da belədir.",
          },
          {
            t: "p",
            text: "Anlayışı bugünkü mənada ingilis psixoloqları **Alan Baddeli və Qrem Hiç** 1974-cü ildə irəli sürdü. İdeyaları belə idi: beyin yalnız qısa müddət yadda saxlamır, mühakimə, anlama və öyrənmə üçün məlumatı «açıq» saxlayır. Ona görə də onu tez-tez **qaralama dəftərinə** və ya **iş masasına** bənzədirlər.",
          },
          { t: "h3", text: "Gündəlik həyatdan nümunələr" },
          {
            t: "ul",
            items: [
              "**Ağılda hesab:** 17-ni 4-ə vurmaq üçün 40-ı yadda saxlayıb 28 əlavə edirsiniz.",
              "**Resept:** əlləriniz məşğul olarkən «iki yumurta, çal, sonra un» cümləsini yadda saxlamaq.",
              "**Yol izahı:** «ikinci döngədən sola, apteki keçib sağa» və aptekə çatana qədər unutmamaq.",
              "**Söhbət:** həmsöhbətiniz cümləsini bitirənə qədər sualını yadda saxlamaq.",
              "**Oxu:** budaq cümlələrlə dolu uzun cümləni izləyib sonunu əvvəli ilə əlaqələndirmək.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Bütün nümunələrin ortaq cəhəti var: məlumat **saniyələr və ya dəqiqələr** ərzində lazımdır, sonra gedə bilər. Bir həftə sonra lazım olacaq məlumat uzunmüddətli yaddaşa keçməlidir.",
          },
        ],
      },
      {
        id: "baddeli-modeli",
        h2: "Necə qurulub: Baddeli və Hiç modeli",
        blocks: [
          {
            t: "p",
            text: "1974-cü il modeli sistemi idarə edən bir hissəyə və iki anbara bölür. Baddeli 2000-ci ildə dördüncü komponenti — epizodik buferi əlavə etdi. Psixologiya dərsliklərində bu, hələ də ən məşhur modeldir və həcmin niyə bu qədər məhdud olduğuna dair geniş yayılmış izah da buradan gəlir.",
          },
          {
            t: "table",
            caption: "Baddeli modelinin dörd komponenti",
            head: ["Komponent", "Nə edir", "Nümunə"],
            rows: [
              ["Mərkəzi icraçı", "Diqqəti idarə edir, tapşırıqlar arasında keçid edir, anbara nəyin düşəcəyinə qərar verir. Özü demək olar ki, heç nə saxlamır.", "Qalığı sayarkən radioya qulaq asmamağa qərar vermək"],
              ["Fonoloji dövrə", "Səsləri və sözləri bir neçə saniyə saxlayır və onları içinizdə təkrarlayaraq təzələyir (daxili səs).", "Telefon nömrəsini özünüzə pıçıldamaq"],
              ["Vizual-məkan bloknotu", "Təsvirləri, fiqurları və yerləri saxlayır: vizual və məkan yaddaşı.", "Maşını harada saxladığınızı göz önünə gətirmək və ya fiquru ağılda fırlatmaq"],
              ["Epizodik bufer (2000-dən)", "Səsi, təsviri və mənanı bir hadisədə birləşdirir və uzunmüddətli yaddaşa körpü salır.", "Qısa səhnəni xatırlamaq: kim, harada, nə dedi"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Baddeli modelinin sxemi: yuxarıda mərkəzi icraçı, altında fonoloji dövrə, epizodik bufer və vizual-məkan bloknotu, ən aşağıda uzunmüddətli yaddaş",
            caption: "Baddelinin çoxkomponentli modeli (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с азербайджанскими подписями: «Mərkəzi icraçı» сверху; «Fonoloji dövrə», «Epizodik bufer», «Vizual-məkan bloknotu» в ряд; полоса «Uzunmüddətli yaddaş» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Niyə belə bölgü? Çünki hissələr bir-birini fərqli şəkildə pozur. Bir sözü ucadan təkrarlayan insan söz siyahısını xeyli pis yadda saxlayır, naxışı isə demək olar ki, eyni dərəcədə yaxşı. Hərəkət edən nöqtəni gözlə izləmək isə məkan yaddaşını şifahi yaddaşdan çox pozur. Buradan belə nəticə çıxır ki, **şifahi** və **vizual-məkan** materialının hər birinin öz anbarı, onların üstündə isə ortaq idarəçi var.",
          },
        ],
      },
      {
        id: "qisamuddetli-yaddas",
        h2: "Qısamüddətli yaddaşdan fərqi nədir?",
        blocks: [
          {
            t: "p",
            text: "Bu yaddaş növləri tez-tez qarışdırılır. Onlar üst-üstə düşür, amma eyni deyil. Qısamüddətli yaddaş **saxlamaq**, işçi yaddaş **saxlamaq və emal etmək**, uzunmüddətli yaddaş isə **qorumaq** üçündür.",
          },
          {
            t: "table",
            head: ["", "Qısamüddətli yaddaş", "İşçi yaddaş", "Uzunmüddətli yaddaş"],
            rows: [
              ["Nə edir", "Qısa müddət saxlayır", "Saxlayır və emal edir", "Sonrası üçün qoruyur"],
              ["Nə qədər", "Saniyələr", "Saniyələr — məlumatı saxladığınız müddətcə", "Dəqiqələrdən bütün ömrə qədər"],
              ["Nə qədər sığır", "Az element", "Az element (təxminən 4 vahid)", "Praktiki hədd tapılmayıb"],
              ["Tipik tapşırıq", "7 rəqəmi eşitdiyiniz kimi təkrarlamaq", "7 rəqəmi tərsinə təkrarlamaq", "Dünən səhər nə yediyinizi xatırlamaq"],
            ],
            note: "Bir çox tədqiqatçı qısamüddətli yaddaşı ayrıca sistem deyil, işçi yaddaşın «anbar hissəsi» hesab edir.",
          },
          {
            t: "cta",
            href: "/testler/yaddas-testi",
            title: "Düz və ya tərsinə: hər iki rejimi sınayın",
            text: "Yaddaş testində rəqəmlər, tərsinə rəqəmlər (məhz həmin «qaralama dəftəri») və cədvəl (məkan) var. İki dəqiqə, qeydiyyatsız.",
            button: "Yaddaş testinə keçin",
          },
        ],
      },
      {
        id: "hecm",
        h2: "Həcm: masaya nə qədər sığır?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "element, Corc Millerin klassik qiyməti (1956)" },
              { value: "≈ 4", label: "vahid, Nelson Kouenin qiyməti (2001)" },
            ],
          },
          {
            t: "p",
            text: "1956-cı ildə Corc Miller insanların rəqəm, hərf və ya söz kimi təxminən **yeddi** elementi, üstəgəl-çıxı iki, saxladığını müşahidə etdi. «Sehrli yeddi rəqəmi» psixologiyanın ən çox istinad edilən ideyalarından birinə çevrildi.",
          },
          {
            t: "p",
            text: "Sonra məlum oldu ki, yeddi səxavətli rəqəmdir. Elementləri içinizdə təkrarlamaq və ya daha böyük hissələrə qruplaşdırmaq qadağan olunsa, hədd **üç-beş vahidə** yaxınlaşır; Nelson Kouenin yekunu: təxminən dörd. Vahid tanış olan hər şeydir: A-Z-E-R-T-V altı hərfdir, amma «AZƏR» və «TV» kimi oxusanız, cəmi iki vahiddir.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Qruplaşdırmaq niyə kömək edir?",
            text: "Telefon və kart nömrələrinin qruplarla yazılması təsadüfi deyil. Uzun ardıcıllığı tanış hissələrə bölmək eyni kiçik masaya daha çox şey sığdırmağın ən sadə yoludur.",
          },
          {
            t: "p",
            text: "Məlumat nə qədər qalır? Təkrarlamasanız, **bir neçə saniyə**: diqqət yayınan kimi məzmun solur və ya yenisi tərəfindən sıxışdırılır. Təkrarladığınız müddətcə qalır.",
          },
        ],
      },
      {
        id: "inkisaf",
        h2: "İşçi yaddaşı necə inkişaf etdirmək olar və olarmı?",
        blocks: [
          {
            t: "p",
            text: "Populyar məqalələrlə tədqiqatlar burada ayrılır. Belə tapşırıqları məşq edən insan **məhz həmin tapşırıqlarda** etibarlı şəkildə inkişaf edir. Faydanın başqa şeyə keçib-keçmədiyi isə açıq sualdır.",
          },
          {
            t: "compare",
            good: {
              title: "Məlumatların təsdiqlədikləri",
              items: [
                "Məşq məşq olunan tapşırıqda və çox oxşar tapşırıqlarda nəticəni artırır (yaxın köçürmə).",
                "Üsullar dərhal kömək edir: qruplaşdırmaq, içinizdə təkrarlamaq, qeyd etmək.",
                "Yükü azaltmaq kömək edir: diqqət uğrunda yarışan tapşırıq nə qədər az olsa, vacib olana bir o qədər çox yer qalır.",
              ],
            },
            bad: {
              title: "Təsdiqləmədikləri",
              items: [
                "Belə məşqin intellekti artırdığı.",
                "Oxunu, riyaziyyatı və ya qiymətləri etibarlı şəkildə yaxşılaşdırdığı (uzaq köçürmə).",
                "Məşqi dayandırdıqdan sonra effektin uzun müddət qaldığı.",
              ],
            },
          },
          {
            t: "p",
            text: "Monika Melbi-Lervoq və həmkarlarının iki meta-təhlili məşq üzrə onlarla tədqiqatı bir araya gətirdi. Oxşar tapşırıqlarda qısamüddətli irəliləyiş tapdılar, amma intellekt və digər «uzaq köçürmə» bacarıqları üçün inandırıcı fayda tapmadılar. Bu, [yaddaşı gücləndirmək və beyin oyunlarının faydası](/meqaleler/yaddasi-guclendirmek) haqqında daha geniş müzakirə ilə üst-üstə düşür.",
          },
          { t: "h3", text: "Kiçik «masa» ilə yaşamaq" },
          {
            t: "steps",
            items: [
              { title: "Yazın", text: "Siyahılar, qeydlər və cizgilər məlumatı başınızdan çıxarır və düşünməyə yer açır." },
              { title: "Qruplaşdırın", text: "Rəqəmləri, addımları və fikirləri çoxlu kiçik hissə əvəzinə bir neçə mənalı vahiddə birləşdirin." },
              { title: "Bir anda bir iş", text: "Hər keçiddə mərkəzi icraçı tapşırığı «yenidən yükləməli» olur. [Pomodoro texnikası](/meqaleler/pomodoro-texnikasi) kimi fokuslu iş blokları kömək edir." },
              { title: "İçinizdə təkrarlayın", text: "Ağılda təkrar etmək fonoloji dövrəni lazım olan saniyələr ərzində «təzə» saxlayır." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "İşçi yaddaş yaşla tədricən dəyişir; yorğunluq və stress onu müvəqqəti kiçildir. Yaddaş problemləri gündəlik həyatınızı çətinləşdirirsə, həkimə və ya mütəxəssisə müraciət edin: oyunlar və testlər bunu əvəz etmir.",
          },
        ],
      },
      {
        id: "mesqler",
        h2: "Tapşırıqlar: «masanın» sərhədlərini hiss edin",
        blocks: [
          {
            t: "p",
            text: "Məşqlər beyninizi yenidən qurmur, amma o masanın nə qədər kiçik olduğunu hiss etdirir və fokusu məşq etdirir. Hər biri bir neçə dəqiqə çəkir.",
          },
          {
            t: "ul",
            items: [
              "**Tərsinə rəqəmlər:** rəqəm ardıcıllığına baxın və tərsinə yazın. [Yaddaş testində](/testler/yaddas-testi) «tərsinə» rejimini seçin.",
              "**Cədvəldəki yerlər:** hansı xanaların hansı sıra ilə yandığını yadda saxlayın. Eyni testin cədvəl rejimi bunu edir; Brainura tətbiqindəki «Yaddaş matrisi» oyunu da eyni ideyaya əsaslanır.",
              "**Görünməz obyekt:** «Milçək» oyununda hərəkətləri görmədən, təsəvvürünüzdə izləyirsiniz.",
              "**İnterferensiyaya qarşı qaydanı saxlamaq:** [Stroop testində](/testler/stroop-testi) söz oxunmaq üçün mane olarkən rəngi deməlisiniz.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "İşçi yaddaş nədir, sadə dillə?",
        a: "Başınızdakı qaralama dəftəri: hazırda istifadə etmək üçün saxladığınız bir neçə şey — topladığınız ədəd və ya izlədiyiniz yol kimi.",
      },
      {
        q: "İşçi yaddaş ilə qısamüddətli yaddaş eynidir?",
        a: "Tam olaraq yox. Qısamüddətli yaddaş məlumatı qısa müddət saxlayır, işçi yaddaş isə onu saxlayır və onunla işləməyə imkan verir. Bir çox tədqiqatçı birincini ikincinin bir hissəsi hesab edir.",
      },
      {
        q: "Normal işçi yaddaş nə qədərdir?",
        a: "İçinizdə təkrarlamaq və qruplaşdırmaq qadağan olunanda böyüklərin çoxunda təxminən dörd mənalı vahid sığır. Köhnə «yeddi üstəgəl-çıxı iki» həddən artıq yüksəkdir. Tərsinə rəqəmlərdə böyüklərin çoxu 4–6-ya çatır.",
      },
      {
        q: "İşçi yaddaşı inkişaf etdirmək olarmı?",
        a: "Konkret tapşırıqlarda bəli: məşqlə nəticə yüksəlir. İntellekti və ya təhsil uğurunu artırdığını meta-təhlillər demək olar ki, tapmır. Gündəlik həyatda qeyd etmək, qruplaşdırmaq və bir anda bir iş görmək daha çox kömək edir.",
      },
      {
        q: "İşçi yaddaş (WMI) testlərdə nədir?",
        a: "Bəzi intellekt testlərində işçi yaddaş ayrıca göstərici kimi ölçülür (ingiliscə WMI). Bu, rəqəmlərin tərsinə təkrarlanması kimi tapşırıqlardan hesablanır və yalnız mütəxəssisin apardığı standart test çərçivəsində məna daşıyır.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/testler/yaddas-testi", title: "Yaddaş testi", body: "Rəqəmlər, tərsinə rəqəmlər və cədvəl: yaddaş həcminizi öyrənin." },
      { href: "/meqaleler/yaddasi-guclendirmek", title: "Yaddaşı gücləndirmək", body: "Beyin məşqləri üzrə tədqiqatlar əslində nə göstərir." },
      { href: "/meqaleler/pomodoro-texnikasi", title: "Pomodoro texnikası", body: "Taymer və fokuslu iş blokları: tapşırıqlar arasında daha az keçid." },
    ],
    published: "2026-12-18",
  },

  // ───────────────────────── Danninq-Krüger effekti ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "danninq-kruger-effekti",
    name: "Danninq-Krüger effekti",
    blurb: "Yeni başlayanlar niyə çox vaxt həddən artıq özünəinamlı olur və bəzi tədqiqatçılar effekti niyə statistik illüziya sayır.",
    title: "Danninq-Krüger effekti: izah, qrafik və tənqid",
    description:
      "Danninq-Krüger effekti sadə dillə: 1999-cu il tədqiqatı, real qrafik və «axmaqlıq zirvəsi», tənqid və özünüz sınaya biləcəyiniz mini test.",
    h1: "Danninq-Krüger effekti: nədir və həqiqətən varmı?",
    cluster: "Danninq-Krüger effekti · Dunning-Kruger sindromu · nümunələr · qrafik",
    lead:
      "Danninq-Krüger effekti bir tapşırıqda ən zəif nəticə göstərən insanların nəticələrini çox vaxt olduğundan yüksək, ən yaxşıların isə bir qədər aşağı qiymətləndirməsi müşahidəsidir. Devid Danninq və Castin Krüger bunu 1999-cu ildə tədqiqatda təsvir etdilər; effekt həm çox məşhur, həm də çox mübahisəlidir.",
    takeaways: [
      "Sadə dillə: **bir mövzuda nə qədər az bilsəniz, nə qədər az bildiyinizi görmək bir o qədər çətindir**, çünki nəticəni onu göstərdiyiniz bacarığın özü ilə qiymətləndirirsiniz.",
      "1999-cu il tədqiqatında ən zəif dörddəbir orta hesabla **12-ci persentil** ətrafında idi, amma özünü **62-ci** ətrafında qiymətləndirdi.",
      "«**Axmaqlıq zirvəsi**» və «ümidsizlik vadisi» olan məşhur əyri **tədqiqatdan gəlmir**. Real qrafik daha sadədir.",
      "Bəzi tədqiqatçılar effekti **əsasən statistik artefakt** sayır, bəziləri real, amma daha kiçik effekt tapır. Bir məsələdə həmfikirdirlər: adətən şişirdilir.",
      "[Aşağıdakı mini testi](#autotest) sınayın: əvvəl nəticənizi təxmin edin, sonra müqayisə edin.",
    ],
    sections: [
      {
        id: "nedir",
        h2: "Danninq-Krüger effekti nədir? Sadə dillə",
        blocks: [
          {
            t: "p",
            text: "Sadə desək, bu, **özünüqiymətləndirmə təhrifidir**; bəzən «Dunning-Kruger sindromu» da deyirlər, amma bu, xəstəlik deyil. Hansısa bacarığı olmayan insan öz nəticəsini çox vaxt ortadan yuxarı qiymətləndirir. Müəlliflər bunu «ikiqat yük» ilə izah etdilər: tapşırığı yaxşı yerinə yetirmək üçün lazım olan bilik onu pis etdiyinizi anlamaq üçün lazım olan biliyin özüdür.",
          },
          {
            t: "p",
            text: "Söhbət ümumiyyətlə intellektdən və ya «özünü ağıllı sanan axmaqlardan» getmir. Hər birimiz çox şeydə yeni başlayanıq. Effekt hər kəsin az təcrübəsi olan yerdə özü haqqında necə yanıla biləcəyini təsvir edir. Aşağıda buna qarşı nə edə biləcəyinizi də oxuyacaqsınız.",
          },
          {
            t: "quote",
            text: "Cəhalət biliyə nisbətən daha tez-tez özünəinam doğurur.",
            cite: "Çarlz Darvin, «İnsanın mənşəyi» (1871): Krüger və Danninqin məqaləsi bu cümlə ilə açılır",
          },
          { t: "h3", text: "Danninq-Krüger effektinin nümunələri" },
          {
            t: "ul",
            items: [
              "**Sürücülük vəsiqəsini yenicə almış sürücülər** bir neçə həftə sonra özlərini xeyli əmin hiss edir: əksini göstərəcək vəziyyətlərlə hələ qarşılaşmayıblar.",
              "**Şahmatı yenicə öyrənən insan** dostlarını udur və klubda da qalib gəlməyi gözləyir; orada nələri görmədiyi üzə çıxır.",
              "**Yeni işin ilk ayında** öz hesabatınız mükəmməl görünür; təcrübəli həmkar yeni gələnin hələ görə bilmədiyi boşluqları görür.",
              "**O biri tərəf:** mütəxəssisə tapşırıq hamı üçün asan görünür, ona görə də özünü ortadan cəmi bir az yuxarı qoyur.",
            ],
          },
        ],
      },
      {
        id: "tedqiqat",
        h2: "Haradan çıxıb: 1999-cu il tədqiqatı",
        blocks: [
          {
            t: "p",
            text: "1999-cu ildə Kornell Universitetindən Castin Krüger və Devid Danninq «Unskilled and Unaware of It» («Bacarıqsız və bundan xəbərsiz») məqaləsini dərc etdilər. Dörd tədqiqatda tələbələr **yumor, məntiq və ingilis qrammatikası** testlərini həll etdi, sonra başqalarına nisbətən nə qədər yaxşı etdiklərini təxmin etdilər.",
          },
          {
            t: "p",
            text: "Danninqin dediyinə görə ideya 1995-ci ildəki bir xəbərdən çıxıb: bank soyğunçusu üzünə limon suyu sürtsə, kameralara görünməyəcəyinə inanırdı. Hekayə təsirlidir, amma tədqiqat adi tələbələr və adi testlər haqqındadır.",
          },
          {
            t: "bars",
            title: "Krüger və Danninqdə (1999) ən zəif dörddəbir",
            unit: "persentil",
            items: [
              { label: "Real nəticəsi", value: 12 },
              { label: "Özünü qoyduğu yer", value: 62, highlight: true },
            ],
            note: "Məqalənin xülasəsindəki kimi tədqiqatların ortalaması. Ən yaxşılar isə öz yerlərini bir qədər aşağı qiymətləndirdi.",
          },
          {
            t: "p",
            text: "Təcrübələrdən birində qısa məntiq təlimi ən zəif iştirakçılarda həm nəticəni, həm də özünüqiymətləndirmənin dəqiqliyini yaxşılaşdırdı. Bu, müəlliflərin əsas arqumentidir: həddən artıq yüksək qiymət yaxşı görünmək istəyindən deyil, bacarıq çatışmazlığından gəlir.",
          },
        ],
      },
      {
        id: "qrafik",
        h2: "Danninq-Krüger qrafiki: realı və «axmaqlıq zirvəsi»",
        blocks: [
          {
            t: "p",
            text: "Danninq-Krüger effektinin qrafikini axtarsanız, təsirli əyri tapacaqsınız: özünəinam «axmaqlıq zirvəsinə» qalxır, «ümidsizlik vadisinə» çökür və yavaş-yavaş ustalığa dırmaşır. Öyrənmənin gözəl şəklidir, amma **tədqiqat başqa şey tapıb**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Tədqiqat özünəinamın əvvəl kəskin qalxıb sonra çökdüyünü göstərdi.",
                fact: "Hər kəs bir dəfə ölçülüb. Qrafik dörd bacarıq qrupu üzrə iki xətt göstərir: real nəticə kəskin, özünüqiymətləndirmə isə yastı qalxır. Xətlər kəsişir; nə dağ var, nə vadi.",
              },
              {
                myth: "Yeni başlayanlar mütəxəssislərdən yaxşı olduqlarını düşünür.",
                fact: "Ən zəiflər özlərini ortadan yuxarı qoydu, amma yenə də ən güclülərin özlərini qoyduğu yerdən aşağı.",
              },
              {
                myth: "Effekt özünəinamlı insanların bacarıqsız olduğunu sübut edir.",
                fact: "O, qruplardakı meyli təsvir edir, ayrı-ayrı insanlar üçün qayda deyil. Özünəinamlı insanların çoxu bacarıqlı, yeni başlayanların çoxu isə təvazökardır.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Dörd dörddəbir üzrə iki xətt: real persentil təxminən 12-dən 86-ya kəskin qalxır, özünüqiymətləndirmə təxminən 60-dan 75-ə yastı qalxır",
            caption: "Orijinal qrafikin forması: bacarıq dörddəbirlərinə görə real nəticə və özünüqiymətləndirmə.",
            brief: "Тот же график, что в EN, с азербайджанскими подписями: ось X — «Ən zəif dörddəbir», «2-ci», «3-cü», «Ən güclü dörddəbir»; линии «Real nəticə» и «Özünüqiymətləndirmə». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "dogrudanmi",
        h2: "Bu effekt həqiqətən varmı?",
        blocks: [
          {
            t: "p",
            text: "Ən vacib sual budur və dürüst cavab belədir: **qismən və adətən danışıldığından kiçik**.",
          },
          { t: "h3", text: "«Əsasən statistika» arqumenti" },
          {
            t: "p",
            text: "2016 və 2017-ci illərdə Edvard Nuhfer və həmkarları real özünüqiymətləndirmələr əvəzinə **təsadüfi ədədlərdən** istifadə etdilər. 1999-cu ildəki kimi çəkiləndə təmiz «səs-küy» çox oxşar şəkil verdi: zəif qrup «həddən artıq yüksək», güclü qrup «aşağı» qiymətləndirir. İki adi hadisə kifayətdir: ortaya reqressiya (ekstremal nəticələrin bir hissəsi təsadüfdür) və demək olar ki, hər kəsin özünü ortadan bir az yuxarı qoymaq vərdişi.",
          },
          {
            t: "p",
            text: "2020-ci ildə Jil Qinyak və Marçin Zayenkovski fərziyyəni bu tələdən qaçan üsullarla, intellekt testi məlumatları üzərində yoxladılar. Nəticə: effekt **əsasən** artefaktdır, real hissəsi isə ən çoxu kiçikdir.",
          },
          { t: "h3", text: "«Real nəsə qalır» arqumenti" },
          {
            t: "p",
            text: "2021-ci ildə Reyçel Yansen, Anna Rafferti və Tom Qriffits qrammatika və məntiq testlərindən yeni məlumatlar topladılar və səs-küyü və «mən ortadan yuxarıyam» vərdişini nəzərə alan model qurdular. Bu iki səbəb kifayət etmədi: ən zəiflər **bundan əlavə, necə etdikləri barədə ipuclarından daha az təsirləndilər**.",
          },
          {
            t: "compare",
            good: {
              title: "Təsdiqlənən",
              items: [
                "İnsanlar ümumiyyətlə öz nəticələrini qeyri-dəqiq qiymətləndirir.",
                "Ən zəiflərdə özünüqiymətləndirmə orta hesabla həddən artıq yüksəkdir.",
                "Əks əlaqə və öyrənmə özünüqiymətləndirməni dəqiqləşdirir.",
              ],
            },
            bad: {
              title: "Təsdiqlənməyən",
              items: [
                "«Axmaqlıq zirvəsi» olan təsirli əyri.",
                "Ən az bacarıqlıların ən özünəinamlı olduğu.",
                "Ayrı-ayrı insanlara etiket yapışdırmaq.",
              ],
            },
          },
        ],
      },
      {
        id: "autotest",
        h2: "Öz bacarığınızı qiymətləndirin: mini test",
        blocks: [
          {
            t: "p",
            text: "Qrup effektini bir insanda təkrarlamaq olmaz, amma ideyanı hiss edə bilərsiniz: «yaxşı alındı» təəssüratı nəticə ilə üst-üstə düşməyə bilər. Təxmininizi birinci sualı görməmiş edin.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "is-heyati",
        h2: "İşdə özünüqiymətləndirmə: tələyə düşməmək üçün",
        blocks: [
          {
            t: "p",
            text: "Özünəinamı bacarıqla necə qarışdırmamalı? Müsahibələrdə və iş yerində bu effekti başqalarında axtarmağı xoşlayırıq, amma onu özümüzdə axtarmaq daha faydalıdır. Namizədlərin və ya həmkarların özünüqiymətləndirməsini yaydıqları əminliklə deyil, praktik tapşırıqla müqayisə etmək daha yaxşıdır: əminlik və bacarıq düşündüyünüzdən zəif əlaqəlidir.",
          },
          {
            t: "steps",
            items: [
              { title: "Kənar bir şeylə müqayisə edin", text: "Rəqəmlər, son tarixlər, ikinci rəy. Əminlik hissi məlumatdır, sübut deyil." },
              { title: "Konkret əks əlaqə istəyin", text: "«Siz nəyi dəyişərdiniz?» sualı «Necə idi, yaxşı idi?» sualından çox şey verir." },
              { title: "Əvvəl əsaslar, sonra mühakimə", text: "1999-cu ildə hətta qısa məntiq təlimi iştirakçıların özünüqiymətləndirməsini daha dəqiq etdi." },
              { title: "Tərs tələni də yadda saxlayın", text: "Bacarıqlı insanlar çox vaxt özlərini kiçik görür. Yaxşı nəticələrə baxmayaraq özünü saxtakar hiss etmək «impostor sindromu»dur: başqa hadisə." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Bu, düşüncənin kor nöqtələrindən yalnız biridir. Digərini [Stroop testində](/testler/stroop-testi) hiss edirsiniz: fəndi bilmək sözün sizi yavaşlatmasına mane olmur.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Danninq-Krüger effekti sadə dillə nə deməkdir?",
        a: "Bir mövzuda hələ az bilən insan çox vaxt özünü həddən artıq yüksək qiymətləndirir — qismən ona görə ki, səhvləri yalnız onlardan qaçmağa imkan verən bacarığın özü ilə görmək olur.",
      },
      {
        q: "Dunning-Kruger sindromu xəstəlikdir?",
        a: "Xeyr. «Sindrom» sözü məşhur istifadədə yayılıb, amma bu, diaqnoz və ya pozuntu deyil — qruplarda müşahidə olunan özünüqiymətləndirmə meylidir. Adın yazılışı da fərqlənir: Danninq-Krüger, Dunning-Kruger — eyni şeydir.",
      },
      {
        q: "Danninq-Krüger effektinə nümunə nədir?",
        a: "Bir neçə həftə sonra sükan arxasında özünü usta hiss edən yeni sürücü; klubda qalib gələcəyinə əmin olan yeni şahmatçı; hələ görə bilmədiyi boşluqlarla dolu hesabatı ilə fəxr edən yeni işçi. Bu, qrup meylidir, diaqnoz deyil və etiket üçün səbəb də deyil.",
      },
      {
        q: "Effekt iqtisadiyyatda və işdə özünü göstərirmi?",
        a: "Özünüqiymətləndirmə səhvləri hər yerdə rol oynayır: investisiya, layihə müddətləri, işə qəbul. Amma tədqiqatların göstərdiyi qrup meylidir və onun ölçüsü mübahisəlidir. Faydalı nəticə ümumidir: qərarı əminlik hissinə deyil, yoxlanıla bilən rəqəmlərə əsaslandırın.",
      },
      {
        q: "«Axmaqlıq zirvəsi» varmı?",
        a: "Xeyr. Bu, məşhur illüstrasiyadır, 1999-cu il tədqiqatının nəticəsi deyil: hər kəs bir dəfə ölçülüb və qrafikdə nə dağ, nə vadi var.",
      },
      {
        q: "Effektə qarşı nə etmək olar?",
        a: "«Yaxşı alındı» hissini obyektiv nəticə ilə müqayisə etmək, konkret əks əlaqə istəmək və öz işinizi qiymətləndirməzdən əvvəl əsasları öyrənmək.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/testler/stroop-testi", title: "Stroop testi", body: "Avtomatik oxu niyyəti necə üstələyir." },
      { href: "/meqaleler/yaddasi-guclendirmek", title: "Yaddaşı gücləndirmək", body: "Daha bir məşhur iddia məlumatlarla müqayisədə." },
      { href: "/meqaleler/isci-yaddas", title: "İşçi yaddaş", body: "Hər düşüncənin keçdiyi kiçik qaralama dəftəri." },
    ],
    published: "2026-12-18",
  },

  // ───────────────────────── Pomodoro texnikası ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "pomodoro-texnikasi",
    name: "Pomodoro texnikası",
    blurb: "Pulsuz onlayn Pomodoro taymeri və texnikanın necə işlədiyi: addımlar, dərs oxumaq, fasilələr haqqında tədqiqatlar.",
    title: "Pomodoro texnikası: onlayn taymer və bələdçi",
    description:
      "Pulsuz Pomodoro taymeri: 25 dəqiqə iş, 5 dəqiqə fasilə, hər 4 dövrdən bir uzun fasilə. Pomodoro texnikası nədir, necə tətbiq olunur, dərs oxumaq üçün.",
    h1: "Pomodoro texnikası və Pomodoro taymeri",
    cluster: "Pomodoro texnikası · Pomodoro taymeri · pomidor üsulu · Pomodoro ilə dərs oxumaq",
    lead:
      "«Başla» düyməsini basın və 25 dəqiqə bir işə fokuslanın. Taymer səslənəndə 5 dəqiqə fasilə. Dörd dövrdən sonra fasilə uzanır. Pomodoro texnikası bundan ibarətdir; aşağıdakı taymer sizin əvəzinizə sayır — pulsuz və qeydiyyatsız.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Pomodoro texnikası** işi **25 dəqiqəlik bloklara** («pomodoro») bölür; aralarda **5 dəqiqəlik fasilələr**, hər dörd blokdan sonra isə **15–30 dəqiqəlik fasilə** var.",
      "Onu **Françesko Çirillo** 1980-ci illərin sonunda icad edib: tələbə ikən dərslərini pomidor şəklində mətbəx taymeri ilə ölçürdü.",
      "Əsasən belə kömək edir: başlamaq asanlaşır, diqqət yayındırıcılardan daha yaxşı qorunur, fasilələr isə tükənmədən gəlir.",
      "Texnikanın özü üzrə birbaşa tədqiqat azdır, amma fasilələr üzrə tədqiqatlar ideyanı dəstəkləyir: qısa, planlı fasilələr diqqəti saxlamağa və daha az yorulmağa kömək edir.",
      "25 dəqiqə başlanğıc nöqtəsidir, qayda deyil. Müddəti taymerin ayarlarında dəyişə bilərsiniz.",
    ],
    sections: [
      {
        id: "nedir",
        h2: "Pomodoro texnikası nədir?",
        blocks: [
          {
            t: "p",
            text: "Pomodoro — taymerlə qısa fokuslu iş bloklarına əsaslanan **vaxt idarəetməsi üsuludur**. «Bütün gün hesabat» kimi qeyri-müəyyən plan əvəzinə bir söz verirsiniz: 25 dəqiqə, yalnız bu iş.",
          },
          {
            t: "steps",
            items: [
              { title: "Tapşırıq seçin", text: "Bu pomodoronun nə üçün olduğuna qərar verin. Bir şey, dərhal başlamaq üçün kifayət qədər kiçik." },
              { title: "25 dəqiqə işləyin", text: "Taymeri başladın və səslənənə qədər diqqətinizi yayındırmayın. Ağlınıza başqa şey gəlsə, qeyd edin və işə qayıdın." },
              { title: "5 dəqiqə fasilə", text: "Qalxın, gərnəşin, pəncərədən baxın, bir stəkan su için. Yaxşısı ekrandan uzaqda." },
              { title: "Hər dörd pomodorodan bir uzun fasilə", text: "15–30 dəqiqə. Sonra yeni dövr." },
            ],
          },
          { t: "h3", text: "«Pomodoro» nə deməkdir?" },
          {
            t: "p",
            text: "Pomodoro italyanca **pomidor** deməkdir — ona görə Azərbaycan dilində «pomidor üsulu» da deyirlər. Françesko Çirillo üsulu 1980-ci illərin sonunda İtaliyada tələbə ikən icad edib. Özünü dərsə oturtmaq üçün pomidor şəklində mətbəx taymerini qurur və zəng çalınana qədər diqqətini yayındırmayacağına söz verirdi. Ad həm üsula, həm də hər 25 dəqiqəlik bloka yapışdı; ona görə də bütün dünya italyanca «pomodoro» deyir.",
          },
        ],
      },
      {
        id: "taymer",
        h2: "Pomodoro taymerindən necə istifadə etməli?",
        blocks: [
          {
            t: "ul",
            items: [
              "**Başla / Fasilə ver** cari bloku işə salır. Vaxt brauzer tabında da görünür, ona görə də iş pəncərənizə keçə bilərsiniz.",
              "**Keç** növbəti bloka keçir, **Sıfırla** cari bloku yenidən başladır.",
              "**Ayarlarda** iş, qısa və uzun fasilə müddətlərini və uzun fasilədən əvvəlki pomodoro sayını dəyişirsiniz (məsələn, 50/10).",
              "Blokun sonunda sakit səs çalınır. Saatın altındakı nöqtələr dövrün harasında olduğunuzu, sayğac isə bugünkü pomodoroları göstərir.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Tab arxa planda qala bilər: taymer addım-addım deyil, bitmə vaxtından hesablayır, yəni tab gizli olsa belə geri qalmır.",
          },
        ],
      },
      {
        id: "isleyirmi",
        h2: "Pomodoro texnikası həqiqətən işləyirmi?",
        blocks: [
          {
            t: "p",
            text: "Texnikanın özü üzrə tədqiqat təəccüblü dərəcədə azdır. Amma onun hər hissəsi diqqətin məlum bir problemini həll edir: ona görə də onu tez-tez işi sonraya saxlamağa qarşı sadə vasitə kimi görürlər.",
          },
          {
            t: "table",
            head: ["Problem", "Üsul nə edir"],
            rows: [
              ["Böyük işə başlamaq çətindir", "25 dəqiqə kiçik, konkret sözdür; başlamaq «hesabatı bitirmək»dən asandır."],
              ["Daim diqqətin yayınması", "Diqqəti yayındıranı dərhal etmək əvəzinə sonraya qeyd edirsiniz: diqqət bir işdə qalır."],
              ["Diqqət zamanla düşür", "Fasilələr tükənmədən əvvəl, plana görə gəlir."],
              ["Tapşırıqlar arasında keçid", "Bir pomodoroya bir iş: daha az bahalı keçid. Hər keçid [işçi yaddaşı](/meqaleler/isci-yaddas) tapşırığı yenidən yükləməyə məcbur edir."],
              ["Vaxt hiss olunmadan uçur", "Pomodoroların sayı işlərin əslində nə qədər çəkdiyini göstərir və planlaşdırma asanlaşır."],
            ],
          },
          { t: "h3", text: "Fasilələr haqqında tədqiqatlar nə deyir?" },
          {
            t: "p",
            text: "2011-ci il tədqiqatında Atsunori Ariqa və Alexandro Lleras bir qrupa davamlı diqqət tələb edən 50 dəqiqəlik yeknəsək tapşırıq verdilər. Adətən belə müddətdə nəticə düşür. Seans ərzində iki dəfə qısa müddətə başqa tapşırığa keçənlərdə **düşmədi**. Müəlliflərin izahı: qısa fasilə beynə məqsədi «yenidən başlatmağa» imkan verir və diqqət aşınmır.",
          },
          {
            t: "p",
            text: "2023-cü il tədqiqatında Felisitas Biver və həmkarları Pomodoro üsulundakı kimi **sabit fasilələri** tələbələrin istədikləri vaxt verdikləri fasilələrlə müqayisə etdilər. Sabit fasilələrlə tələbələr **daha az yorğunluq, daha çox fokus və daha çox motivasiya** bildirdilər və təxminən eyni miqdarda iş gördülər.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Yəni məlumatlar ümumi ideyanı — qısa və müntəzəm fasilələri — dəstəkləyir, dəqiq rəqəmləri yox. 25-ci dəqiqədə sehrli bir şey baş vermir.",
          },
        ],
      },
      {
        id: "ders-oxumaq",
        h2: "Pomodoro ilə dərs oxumaq",
        blocks: [
          {
            t: "p",
            text: "Pomodoro üsulu ilə necə dərs oxumalı? Onu ilk sınayanlar tələbələr idi və dərs oxumağa çox uyğundur: uzun müddət oturursunuz, hər şey diqqəti yayındırır, ən çətini isə başlamaqdır. «İki dəfə tez öyrənəcəksiniz» demirik: texnika anlamanı sürətləndirmir, amma daha tez-tez başlamağa və daha az yayınmağa kömək edir.",
          },
          {
            t: "ul",
            items: [
              "**Pomodoro vahidi ilə planlaşdırın:** «üçüncü mövzuya iki pomodoro, suallara bir pomodoro»nu davam etdirmək «biologiyanı təkrarlamaq»dan asandır.",
              "**Ən azı bir pomodoronu özünüyoxlamaya ayırın.** Suallara əzbərdən cavab vermək yaddaşa yenidən oxumaqdan çox kömək edir.",
              "**Fasilədə həqiqətən dincəlin.** Telefondakı lent də beyin üçün işdir; qısa gəzinti və ya bir stəkan su daha yaxşı «yenidən başladır».",
              "**Bir fənnin pomodorolarını bir neçə günə yayın**, bir axşama sıxışdırmayın.",
              "**O 25 dəqiqə ərzində telefon başqa otaqda.** Diqqətin yayınmasına qarşı işləyən ən sadə qayda.",
            ],
          },
          {
            t: "p",
            text: "Gündə neçə pomodoro? Sabit rəqəm yoxdur: zehni işdə çoxları gündə 6–10 pomodoro edir, amma bir neçəsi ilə başlayın və keyfiyyət düşmədən neçəsini edə bildiyinizə baxın.",
          },
        ],
      },
      {
        id: "is-yerinde",
        h2: "İş yerində Pomodoro texnikası",
        blocks: [
          {
            t: "p",
            text: "İş yerində əsas düşmən fasilələrdir: mesajlar, zənglər, «bir sualım var». Davam edən pomodoro bir az sonra cavab vermək üçün qanuni səbəbdir.",
          },
          {
            t: "compare",
            good: {
              title: "Uyğundur",
              items: [
                "Mətn, kod, təhlil, dizayn: bir iş üzərində dərin iş.",
                "Daim sonraya saxladığınız şeylər.",
                "Qruplaşdırılmış kiçik işlər: bütün məktublar üçün bir pomodoro.",
              ],
            },
            bad: {
              title: "Uyğun deyil",
              items: [
                "Kəsilmələrdən ibarət iş (müştəri xidməti, növbətçilik).",
                "Bir saat və ya daha uzun dərin iş: daha uzun blok daha uyğun ola bilər.",
                "Görüşlər və komanda işi.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro, yoxsa təqvimdə vaxt blokları? Biri digərini istisna etmir. Bloklar günün hansı hissəsində **nə** edəcəyinizi, pomodorolar isə blokun içində **necə** işləyəcəyinizi müəyyən edir.",
          },
        ],
      },
      {
        id: "sehvler",
        h2: "Tez-tez edilən səhvlər və texnikanı özünüzə uyğunlaşdırmaq",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Düz 25 dəqiqə olmalıdır.", fact: "25/5 Çirillonun standartıdır. Çoxlarına 50/10 və ya 15/3 daha yaxşı uyğun gəlir. Vacib olan sabit blok və həqiqi fasilədir." },
              { myth: "Fasiləni buraxmaq vaxta qənaət edir.", fact: "Fasilələr üsulun bir hissəsidir. Fasiləsiz diqqət hələ ikinci saatda bulanıqlaşır." },
              { myth: "Kəsilən pomodoro da sayılır.", fact: "Orijinal üsulda kəsilən pomodoro sayılmır: yenidən başlayırsınız. Sayğac real fokus vaxtınızı göstərir." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Bu yanaşmanın DEHB-yə kömək edib-etmədiyi bəzən soruşulur. Çoxları taymerli blokları faydalı hesab edir, amma DEHB ilə bağlı sualları mütəxəssislə müzakirə etmək ən yaxşısıdır.",
          },
          {
            t: "cta",
            href: "/testler/sulte-cedveli",
            title: "Diqqətinizi isindirin",
            text: "Şulte cədvəli ilə bir dəqiqə ilk pomodorodan əvvəl iş rejiminə girməyin yaxşı yoludur.",
            button: "Şulte cədvəlinə keçin",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Niyə məhz 25 dəqiqə?",
        a: "Françesko Çirillo belə müəyyən edib: irəliləmək üçün kifayət qədər uzun, başlamaq asan olacaq qədər qısa. 25 dəqiqənin ideal olduğunu sübut edən tədqiqat yoxdur: müddəti özünüzə uyğunlaşdırın.",
      },
      {
        q: "Gündə neçə pomodoro etməli?",
        a: "Sabit rəqəm yoxdur. Zehni işdə çoxları gündə 6–10 pomodoroya çatır; bir neçəsi ilə başlayın və keyfiyyət düşmədən neçəsini edə bildiyinizə baxın.",
      },
      {
        q: "1 pomodoro neçə dəqiqədir?",
        a: "Bir pomodoro 25 dəqiqə iş üstəgəl 5 dəqiqə fasilədir, yəni təxminən yarım saat. Dörd pomodoroluq dövr uzun fasilə ilə birlikdə təxminən iki saat çəkir.",
      },
      {
        q: "5 dəqiqəlik fasilədə nə etməli?",
        a: "Diqqəti bərpa edən şeylər: qalxmaq, gərnəşmək, bir az gəzmək, su içmək, uzağa baxmaq. Yeni işə başlamaq və ya mesajlara qərq olmaq yaxşı fikir deyil.",
      },
      {
        q: "Pomodoronun ortasında məni yayındırsalar?",
        a: "Gözləyə bilərsə, qeyd edin və işə qayıdın. Gözləyə bilmirsə, pomodoronu dayandırın, məsələni həll edin və yenisini başladın.",
      },
      {
        q: "Bu Pomodoro taymeri internetsiz işləyirmi?",
        a: "Bəli. Bir dəfə açılandan sonra səhifə brauzer tabında, hesabsız işləyir. Ayarlar və bugünkü sayğac yalnız brauzerinizdə qalır.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/testler/sulte-cedveli", title: "Şulte cədvəli", body: "Baxışı mərkəzdən ayırmadan rəqəmləri ardıcıl tapın." },
      { href: "/mentiq-oyunlari/burdon-testi", title: "Burdon testi", body: "Hədəf işarələri tapın və sayın: davamlı diqqətin klassikası." },
      { href: "/meqaleler/isci-yaddas", title: "İşçi yaddaş", body: "Tapşırıqlar arasında keçidlər niyə diqqəti yeyir." },
    ],
    published: "2026-12-18",
  },
];
