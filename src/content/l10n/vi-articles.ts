// Bài viết tiếng Việt (03.12.2026): đọc nhanh, cách tăng cường trí nhớ. Không có bài tốc độ đọc trung bình:
// tiếng Việt không có chuẩn IReST. Lõi — docs/growth/seo/pages/learn/<key>.vi.md.
// Dữ kiện và nguồn giống EN; các con số về việc đọc được đo trên tiếng Anh, và chúng tôi nói rõ điều đó.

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

export const VI_ARTICLES: Article[] = [
  // ───────────────────────── Đọc nhanh ─────────────────────────
  {
    key: "speed-reading",
    slug: "doc-nhanh",
    name: "Đọc nhanh",
    blurb: "Các kỹ thuật đọc nhanh có hiệu quả không? Nghiên cứu nói gì và cách thật sự đọc nhanh hơn.",
    title: "Đọc nhanh: kỹ thuật, bài luyện và điều gì hiệu quả",
    description:
      "Đọc nhanh theo nghiên cứu: các kỹ thuật làm được gì và cách đọc nhanh hơn mà không hiểu kém đi. Kèm bảng so sánh các kỹ thuật phổ biến.",
    h1: "Đọc nhanh: điều gì thật sự hiệu quả",
    cluster: "đọc nhanh · cách đọc nhanh · luyện đọc nhanh · kỹ thuật đọc nhanh",
    lead:
      "Đọc nhanh mang lại kết quả khiêm tốn: luyện tập giúp bạn đọc nhanh hơn một chút, nhưng tốc độ gấp nhiều lần chỉ đạt được khi hy sinh phần hiểu. Tóm lại: vì sao lại thế, những kỹ thuật nào đã được nghiên cứu, và điều gì thật sự có ích.",
    takeaways: [
      "Mắt không lướt đều dọc dòng chữ mà **nhảy và dừng**; ta đọc trong lúc dừng, mỗi lần dừng khoảng một phần tư giây.",
      "Chỉ một ô cửa nhỏ được nhìn rõ: khoảng **14–15 chữ cái** bên phải điểm nhìn (đo trên tiếng Anh). Không bài luyện nào mở rộng nó đáng kể.",
      "Ở tốc độ cao hơn hẳn bình thường, **phần hiểu giảm xuống**: đó là kết luận chính của một bài tổng quan lớn năm 2016.",
      "Điều thật sự giúp ích thì kém hào nhoáng hơn: đọc nhiều hơn, mở rộng vốn từ và hiểu biết, đọc lướt có ý thức và bớt bị phân tâm.",
    ],
    sections: [
      {
        id: "cach-ta-doc",
        h2: "Thật ra chúng ta đọc thế nào",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ ¼ giây", label: "một lần dừng mắt thông thường: lúc đó bạn đọc" },
              { value: "7–9", label: "chữ cái cho một bước nhảy mắt điển hình trong tiếng Anh" },
              { value: "14–15", label: "chữ cái nhìn rõ về bên phải (tiếng Anh)" },
            ],
          },
          {
            t: "p",
            text: "Mắt di chuyển dọc dòng chữ bằng những bước nhảy nhanh, gọi là **saccade**, và dừng lại ở các **điểm định thị** (fixation). Trong lúc nhảy ta gần như không thấy gì; ta đọc trong lúc dừng. Người đọc thạo dừng vài lần mỗi giây.",
          },
          {
            t: "figure",
            id: "saccades-fixations",
            alt: "Sơ đồ chuyển động mắt trên một dòng chữ: điểm định thị là các chấm, saccade là các mũi tên, một bước nhảy lùi",
            caption: "Điểm định thị (chấm) và saccade (mũi tên) trên một dòng chữ. Đôi khi ánh mắt quay lại: đó là hồi quy.",
            brief: "Схема 16:9: строка вьетнамского текста, над ней точки-фиксации разного размера и дуги-саккады между ними; одна дуга назад (регрессия) другим цветом. Подписи по-вьетнамски: điểm định thị, saccade, hồi quy.",
          },
          {
            t: "p",
            text: "Ở mỗi điểm định thị, chỉ một vùng nhỏ là sắc nét: theo các phép đo với tiếng Anh, khoảng 14–15 chữ cái bên phải điểm nhìn và vài chữ bên trái. Ngoài vùng đó, chữ quá mờ để nhận ra. Giới hạn của mắt chính là lý do những lời hứa lớn của các khóa học kiểu này đụng phải bức tường.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Khoảng 10–15% chuyển động mắt khi đọc đi **ngược lại**. Những lần hồi quy này thường xuất hiện khi ta chưa hiểu điều gì đó. Chúng là một phần của việc hiểu, không phải thói quen xấu cần bỏ.",
          },
        ],
      },
      {
        id: "ky-thuat",
        h2: "Kỹ thuật đọc nhanh: nghiên cứu nói gì",
        blocks: [
          {
            t: "p",
            text: "Năm 2016, một nhóm nhà nghiên cứu hàng đầu về việc đọc đã đối chiếu chi tiết lời hứa của các kỹ thuật và khóa học này với kết quả nghiên cứu. Đây là số phận của những kỹ thuật phổ biến nhất.",
          },
          {
            t: "table",
            head: ["Kỹ thuật", "Lời hứa", "Nghiên cứu nói gì"],
            rows: [
              ["**Đọc theo ngón tay hoặc bút chỉ**", "Mắt di chuyển mượt hơn", "Giúp giữ nhịp và sự chú ý. Không có bằng chứng rằng bạn đọc gấp nhiều lần mà vẫn hiểu trọn vẹn."],
              ["**Cả dòng trong một cái nhìn**", "Bắt được nhiều hơn bằng thị giác ngoại vi", "Ô cửa sắc nét rất nhỏ. Từ nằm ngoài đó bạn không nhận ra: “nhìn thấy” không phải là “đọc”."],
              ["**Tắt giọng đọc thầm**", "Đọc thầm làm chậm", "Giọng đọc thầm dường như giúp hiểu, nhất là với văn bản khó."],
              ["**Ứng dụng hiện từng từ một** (RSVP)", "Không có chuyển động mắt thừa", "Bạn không thể quay lại, và phần hiểu văn bản khó giảm xuống."],
              ["**Đọc lướt (skimming)**", "Chỉ đọc ý chính", "Một chiến lược hợp lý, miễn là bạn biết mình đang đổi chi tiết lấy tốc độ."],
            ],
          },
          {
            t: "compare",
            good: { title: "Hợp lý", items: ["Đọc lướt khi chỉ cần ý chính", "Bút chỉ giúp giữ sự chú ý trên trang", "Xem các tiêu đề trước khi đọc"] },
            bad: { title: "Chưa được chứng minh", items: ["Nhanh gấp ba mà hiểu như cũ", "Bài luyện để “thấy” cả trang một lúc", "Tắt giọng đọc thầm"] },
          },
        ],
      },
      {
        id: "dieu-giup-ich",
        h2: "Cách đọc nhanh hơn: điều gì thật sự giúp ích",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Đọc nhiều và đa dạng hơn", text: "Người đọc thạo nhanh chủ yếu vì nhận ra từ ngay lập tức. Đó là vì họ đã gặp những từ ấy rất nhiều lần." },
              { title: "Mở rộng vốn từ", text: "Mỗi từ lạ là một lần dừng nhỏ. Ít dừng hơn, đọc trôi chảy hơn." },
              { title: "Tích lũy hiểu biết về chủ đề", text: "Chủ đề quen thuộc được đọc nhẹ nhàng hơn và hiểu sâu hơn: ít điều phải xử lý hơn." },
              { title: "Nhìn bức tranh tổng thể trước", text: "Xem các tiêu đề, đoạn đầu và phần kết. Biết văn bản đi về đâu, bạn đọc dễ hơn." },
              { title: "Đọc lướt có ý thức", text: "Với nhiều văn bản thường ngày, đó là thứ cần thiết. Quan trọng là bạn thành thật với chính mình rằng mình đang đọc lướt." },
              { title: "Bớt phân tâm", text: "Đọc lại vì đầu óc lơ đãng tốn kém hơn mọi lợi ích của bất kỳ kỹ thuật mắt nào." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "So sánh “trước” và “sau” về cả tốc độ **lẫn** phần hiểu: chọn những văn bản có độ khó tương đương, bấm giờ, đếm số từ mỗi phút và viết tóm tắt nội dung. Lặp lại sau một tháng đọc đều đặn.",
          },
        ],
      },
      {
        id: "luyen-mat",
        h2: "Luyện đọc nhanh bằng bài tập cho mắt: bảng Schulte và các bài khác",
        blocks: [
          {
            t: "p",
            text: "Bảng Schulte và các bài tập online tương tự có mặt trong nhiều khóa học kiểu này. Đó là bài khởi động chú ý vui và đo được, và thời gian của bạn trên bảng quả thật cải thiện. Nhưng dữ liệu không cho thấy nhờ vậy khả năng đọc hiểu trọn vẹn cũng tốt lên. Vì vậy hãy luyện vì niềm vui của chính bài tập.",
          },
          {
            t: "cta",
            href: "/test/bang-schulte",
            title: "Bảng Schulte online",
            text: "Tìm các số từ 1 đến 25 theo thứ tự càng nhanh càng tốt. Bảng từ 3×3 đến 7×7.",
            button: "Chơi",
          },
        ],
      },
      {
        id: "lam-tuong",
        h2: "Lầm tưởng và sự thật: các khóa học hứa gì",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Với kỹ thuật đúng, bạn đọc 1000 từ mỗi phút và hiểu hết.", fact: "Khi tốc độ tăng cao hơn hẳn bình thường, phần hiểu giảm xuống. Ở tốc độ rất cao, thực chất đó là đọc lướt." },
              { myth: "Quay lại trên dòng là thói quen xấu.", fact: "Hồi quy là một phần của việc đọc bình thường: nó giúp sửa những chỗ hiểu sai." },
              { myth: "Ứng dụng hiện từng từ một là lối tắt để đọc tốt hơn.", fact: "Bạn không thể quay lại, và văn bản khó trở nên khó hiểu hơn." },
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Đọc nhanh là gì?", a: "Một tập hợp kỹ thuật hứa hẹn tăng mạnh tốc độ đọc: bút chỉ, đọc cả dòng, tắt giọng đọc thầm, hiện từng từ một. Các khóa học hứa tốc độ gấp nhiều lần bình thường." },
      { q: "Các kỹ thuật này có hiệu quả không?", a: "Nhanh hơn một chút nhờ luyện tập: có. Nhanh gấp nhiều lần mà hiểu như cũ: không. Theo nghiên cứu, ở tốc độ rất cao người ta thực chất đang đọc lướt." },
      { q: "Có những kỹ thuật nào?", a: "Bút chỉ, đọc lướt và đọc cả dòng, kìm giọng đọc thầm, trình bày từng từ (RSVP) và xem lướt trước. Trong số đó, chỉ việc chủ động định hướng sự chú ý và đọc lướt khi chỉ cần ý chính là hợp lý." },
      { q: "Có nên học một khóa như vậy không?", a: "Khóa học có thể giúp bạn có kỷ luật để đọc nhiều hơn và có ý thức hơn, và điều đó có ích. Lời hứa về tốc độ gấp nhiều lần mà vẫn hiểu như cũ không được nghiên cứu ủng hộ." },
      { q: "Có nên tắt giọng đọc thầm không?", a: "Theo nghiên cứu, giọng đọc thầm giúp hiểu, nhất là với văn bản khó. Ai kìm nó lại thường phải trả giá bằng phần hiểu." },
      { q: "Kết quả nào là thực tế?", a: "Đọc thoải mái ở mức trên của tốc độ bình thường, với phần hiểu trọn vẹn. Thói quen đọc đều đặn và vốn từ phong phú đưa phần lớn mọi người đến đó theo thời gian." },
    ],
    sources: [RAYNER_2016, RAYNER_1998, BRYSBAERT_2019],
    related: [
      { href: "/test/bang-schulte", title: "Bảng Schulte online", body: "Bài tập chú ý được các khóa học về tốc độ đọc ưa chuộng." },
      { href: "/bai-viet/cach-tang-cuong-tri-nho", title: "Cách tăng cường trí nhớ", body: "Điều gì hiệu quả và điều gì không, theo nghiên cứu." },
      { href: "/game-tri-tue/chu-nguoc", title: "Chữ ngược", body: "Đọc văn bản như trong gương và trả lời một câu hỏi." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Cách tăng cường trí nhớ ─────────────────────────
  {
    key: "do-brain-games-improve-memory",
    slug: "cach-tang-cuong-tri-nho",
    name: "Cách tăng cường trí nhớ",
    blurb: "Nghiên cứu chứng minh điều gì, trò chơi trí tuệ có giúp không, và thói quen nào hiệu quả nhất.",
    title: "Cách tăng cường trí nhớ: điều gì hiệu quả, điều gì không",
    description:
      "Cách tăng cường trí nhớ theo nghiên cứu: giấc ngủ, tự kiểm tra, ôn tập giãn cách, vận động. Và trò chơi trí tuệ có giúp trí nhớ hay không.",
    h1: "Cách tăng cường trí nhớ: điều gì hiệu quả và điều gì không",
    cluster: "cách tăng cường trí nhớ · cách tăng trí nhớ · rèn luyện trí nhớ · bài tập trí nhớ",
    lead:
      "Cách tăng cường trí nhớ chắc chắn nhất là ngủ đủ, tự kiểm tra thay vì đọc lại, ôn tập giãn cách và vận động đều đặn. Trò chơi trí tuệ làm bạn giỏi hơn ở chính trò chơi đó, nhưng ít giúp trí nhớ hằng ngày.",
    takeaways: [
      "**Giấc ngủ** củng cố ký ức; thiếu ngủ làm sự chú ý và việc học kém đi rõ rệt.",
      "**Tự kiểm tra** (nhớ lại mà không nhìn thay vì đọc lại) giúp trí nhớ nhiều hơn đọc lại.",
      "**Ôn tập giãn cách** trong vài ngày hiệu quả hơn học dồn một lần.",
      "**Vận động aerobic** gắn với trí nhớ tốt hơn ở người lớn tuổi.",
      "**Trò chơi trí tuệ** chắc chắn nâng điểm trong trò chơi, nhưng ít giúp trí nhớ hằng ngày: ba nguồn lớn đồng ý về điều này.",
    ],
    sections: [
      {
        id: "da-chung-minh",
        h2: "Cách tăng cường trí nhớ: điều đã được chứng minh",
        blocks: [
          {
            t: "table",
            head: ["Thói quen", "Vì sao giúp ích", "Bắt đầu thế nào"],
            rows: [
              ["**Giấc ngủ**", "Phần lớn việc củng cố ký ức diễn ra khi ngủ; thiếu ngủ làm sự chú ý và việc học kém đi", "Giờ ngủ đều đặn, nhất là trước những ngày học"],
              ["**Tự kiểm tra**", "Nhớ lại thông tin mà không nhìn giúp nhiều hơn đọc lại", "Sau khi đọc, gấp sách và viết ra mọi điều bạn nhớ"],
              ["**Ôn tập giãn cách**", "Ôn trong vài ngày hiệu quả hơn học hết trong một buổi", "Ôn lại sau một ngày, vài ngày và một tuần"],
              ["**Vận động**", "Vận động aerobic ở người lớn tuổi gắn với trí nhớ tốt hơn và hồi hải mã lớn hơn", "Đi bộ nhanh hầu hết các ngày trong tuần"],
            ],
          },
          {
            t: "p",
            text: "Các mối quan hệ xã hội và việc học một kỹ năng thật sự mới, như một ngôn ngữ hay một nhạc cụ, cũng gắn với sức khỏe nhận thức tốt hơn về lâu dài.",
          },
          {
            t: "callout",
            kind: "note",
            title: "Tăng cường hay phục hồi trí nhớ?",
            text: "Nguyên nhân hay quên thường rất đời thường: thiếu ngủ, căng thẳng, làm quá nhiều việc một lúc, thông tin chỉ lướt qua chứ chưa thật sự học. Điều chưa bao giờ thật sự được lưu lại thì cũng không thể quay về. Nếu bạn thấy trí nhớ của mình giảm rõ rệt, hãy nói chuyện với bác sĩ.",
          },
        ],
      },
      {
        id: "tro-choi",
        h2: "Rèn luyện trí nhớ bằng trò chơi: có thật sự giúp?",
        blocks: [
          { t: "p", text: "Các nhà nghiên cứu phân biệt hai loại tiến bộ. Khoảng cách giữa chúng là cốt lõi của toàn bộ câu chuyện về luyện não." },
          {
            t: "compare",
            good: { title: "Chuyển giao gần: chắc chắn", items: ["Điểm cao hơn trong trò chơi được luyện", "Kết quả tốt hơn ở những nhiệm vụ rất giống", "Thấy được sau vài ngày hoặc vài tuần"] },
            bad: { title: "Chuyển giao xa: ít bằng chứng", items: ["Nhớ tên người và lịch hẹn", "Theo kịp một cuộc trò chuyện dài", "Trí thông minh và đời sống hằng ngày nói chung"] },
          },
          {
            t: "stats",
            items: [
              { value: "11.430", label: "người lớn luyện online trong 6 tuần (2010)" },
              { value: "2.832", label: "người cao tuổi được theo dõi suốt 10 năm (ACTIVE)" },
              { value: "2016", label: "bài tổng quan lớn về bằng chứng luyện não" },
            ],
          },
          {
            t: "table",
            head: ["Nghiên cứu", "Đã làm gì", "Kết quả"],
            rows: [
              ["**Owen và cộng sự, 2010** (Nature)", "11.430 người lớn luyện trí nhớ, suy luận và sự chú ý online trong sáu tuần", "Tiến bộ ở nhiệm vụ được luyện; ở các bài test không luyện, kể cả bài giống, hầu như không cải thiện"],
              ["**ACTIVE**, theo dõi 10 năm (2014)", "2.832 người trên 65 tuổi luyện trí nhớ, suy luận hoặc tốc độ xử lý", "Lợi ích về suy luận và tốc độ còn giữ; ở nhóm trí nhớ thì mất. Mọi nhóm đều báo ít khó khăn thường ngày hơn (tự đánh giá)"],
              ["**Simons và cộng sự, 2016** (tổng quan)", "Các nhà tâm lý học xem xét những nghiên cứu mà các công ty luyện não trích dẫn", "Nhiều bằng chứng về tiến bộ ở nhiệm vụ được luyện, ít hơn cho nhiệm vụ liên quan, gần như không có cho kỹ năng thường ngày"],
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Năm 2016, FTC Hoa Kỳ cũng đạt thỏa thuận với một công ty luyện não về những lời quảng cáo mà cơ quan này cho là chưa được chứng minh. Những lời hứa lớn về trí nhớ, điểm số ở trường hay làm chậm lão hóa là lý do để hoài nghi.",
          },
        ],
      },
      {
        id: "bai-tap",
        h2: "Bài tập trí nhớ: năm phút mỗi ngày",
        blocks: [
          { t: "p", text: "Năm phút mỗi ngày: kết hợp trò chơi trí tuệ với những điều có dữ liệu ủng hộ. Một kế hoạch đơn giản cho mỗi ngày:" },
          {
            t: "steps",
            items: [
              { title: "Khởi động bằng một trò chơi (2 phút)", text: "Chọn trò bạn thích: một câu đố, trò lật hình hay bảng Schulte." },
              { title: "Nhớ lại một điều thật (2 phút)", text: "Không nhìn ghi chú, viết ra ba điều bạn học được hôm qua. Đó chính là tự kiểm tra." },
              { title: "Lên lịch ôn (1 phút)", text: "Ghi lại điều bạn sẽ ôn sau vài ngày: ôn tập giãn cách vận hành như thế." },
            ],
          },
          {
            t: "callout",
            kind: "warning",
            title: "Nếu bạn lo lắng về trí nhớ",
            text: "Trò chơi không thay thế việc khám bệnh. Nếu bạn lo về thay đổi trí nhớ của mình hay người thân, hãy nói chuyện với bác sĩ: có những công cụ đã được kiểm chứng cho việc đó. Hãy cẩn trọng với thuốc, vitamin và thực phẩm chức năng “bổ não”: lời hứa đi trước bằng chứng rất xa.",
          },
        ],
      },
      {
        id: "vi-sao-van-choi",
        h2: "Vậy vì sao vẫn nên chơi?",
        blocks: [
          { t: "p", text: "Một trò chơi ngắn mỗi ngày tự nó có thể là một thói quen tốt. Chỉ cần chọn nó vì đúng lý do." },
          {
            t: "ul",
            items: [
              "**Năm phút chú ý thật sự.** Không thông báo, chỉ một việc.",
              "**Tiến bộ thấy được.** Giỏi lên ở điều bạn luyện là điều dễ chịu và là tiến bộ thật ở kỹ năng đó.",
              "**Phong vũ biểu hằng ngày.** Kết quả thay đổi theo giấc ngủ, căng thẳng và giờ trong ngày, và điều đó nói lên điều gì đó về bạn.",
              "**Niềm vui.** Một câu đố bạn thích tốt hơn lướt tin tức không hồi kết.",
            ],
          },
          {
            t: "p",
            text: "Brainura là ứng dụng luyện tập và thư giãn: chúng tôi nói rằng trò chơi luyện chính nhiệm vụ làm nên nó, và không hứa rằng trò chơi phát hiện, chữa trị hay phòng ngừa bất cứ điều gì.",
          },
        ],
      },
    ],
    faq: [
      { q: "Trò chơi trí tuệ có giúp tăng cường trí nhớ không?", a: "Chúng chắc chắn nâng điểm trong chính trò chơi và ở những nhiệm vụ rất giống. Bằng chứng rằng trí nhớ hằng ngày tốt lên thì gần như không có." },
      { q: "Trí nhớ có rèn luyện được không?", a: "Được, nhất là cách bạn học và gợi lại thông tin: ngủ đủ, tự kiểm tra thay vì đọc lại, ôn tập giãn cách, vận động và đời sống xã hội được bằng chứng ủng hộ hơn so với chỉ chơi trò chơi." },
      { q: "Cách rèn luyện trí nhớ nào hiệu quả trong đời thường?", a: "Kết hợp vài thói quen: ngủ đều đặn, mỗi ngày tự nhớ lại điều đã học mà không cần trợ giúp, ôn lại sau vài ngày, và đi bộ hoặc vận động aerobic khác. Kết quả cộng dồn trong vài tuần." },
      { q: "Thuốc bổ não có giúp không?", a: "Ở người khỏe mạnh, chưa có thuốc hay thực phẩm chức năng nào được chứng minh cải thiện trí nhớ, và lời hứa đi trước bằng chứng rất xa. Nếu bạn cân nhắc dùng thuốc hay thực phẩm chức năng, hãy hỏi bác sĩ trước." },
      { q: "Mỗi ngày nên chơi trò chơi trí tuệ bao lâu?", a: "Vài phút là đủ. Buổi ngắn, đều đặn dễ duy trì hơn; buổi dài mang lại mệt mỏi nhiều hơn lợi ích." },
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
      { href: "/test/test-tri-nho", title: "Test trí nhớ online", body: "Độ dài trí nhớ ngắn hạn và trí nhớ làm việc trong hai phút." },
      { href: "/bai-viet/tri-nho-lam-viec", title: "Trí nhớ làm việc", body: "Trí nhớ làm việc là gì và điều gì thật sự giúp nó." },
      { href: "/game-tri-tue/tro-choi-lat-hinh", title: "Trò chơi lật hình", body: "Các cặp thẻ, chơi ngay." },
    ],
    published: "2026-12-03",
  },
];
