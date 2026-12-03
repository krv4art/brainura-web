// Bài viết tiếng Việt, phần hai (03.12.2026): trí nhớ làm việc, hiệu ứng Dunning-Kruger, phương pháp Pomodoro.
// Lõi — docs/growth/seo/pages/learn/<key>.vi.md. Dữ kiện và nguồn giống EN.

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



export const VI_ARTICLES_2: Article[] = [
  // ───────────────────────── Trí nhớ làm việc ─────────────────────────
  {
    key: "working-memory",
    slug: "tri-nho-lam-viec",
    name: "Trí nhớ làm việc",
    blurb: "Trí nhớ làm việc là gì, mô hình Baddeley giải thích nó ra sao, và nó chứa được bao nhiêu.",
    title: "Trí nhớ làm việc là gì và có luyện được không?",
    description:
      "Trí nhớ làm việc (working memory) là cuốn sổ nháp của tư duy: điều bạn giữ trong đầu vài giây. Mô hình Baddeley, dung lượng, trí nhớ ngắn hạn.",
    h1: "Trí nhớ làm việc: là gì và vận hành ra sao",
    cluster: "trí nhớ làm việc · working memory là gì · trí nhớ ngắn hạn · mô hình Baddeley",
    lead:
      "Trí nhớ làm việc là chiếc bàn nhỏ trong đầu, nơi bạn giữ thông tin vài giây trong lúc xử lý nó: tính nhẩm, chỉ dẫn từ GPS, mạch một cuộc trò chuyện. Chiếc bàn này không chứa được nhiều, vậy mà gần như mọi suy nghĩ của bạn đều đi qua đây.",
    takeaways: [
      "**Hệ thống này** giữ một ít thông tin trong vài giây và cho phép bạn xử lý nó. Trí nhớ ngắn hạn chỉ giữ; còn ở đây vừa giữ vừa xử lý.",
      "Cách giải thích nổi tiếng nhất là **mô hình Baddeley và Hitch**: “bộ điều hành trung tâm” điều khiển sự chú ý, các kho riêng giữ âm thanh và từ ngữ hoặc hình ảnh và vị trí, và một vùng đệm sự kiện ghép chúng lại.",
      "Dung lượng nhỏ: con số kinh điển là **7 ± 2** mục, nghiên cứu mới hơn nói **khoảng 4** đơn vị có nghĩa.",
      "Luyện các bài tập kiểu đó làm bạn giỏi hơn đúng ở bài tập ấy. Bằng chứng rằng luyện tập nâng trí thông minh hay điểm số ở trường thì gần như không có.",
      "Muốn thử của chính bạn? Chế độ “chữ số ngược” trong [test trí nhớ](/test/test-tri-nho) là bài tập kinh điển cho hệ thống này.",
    ],
    sections: [
      {
        id: "la-gi",
        h2: "Working memory là gì? Giải thích đơn giản",
        blocks: [
          {
            t: "p",
            text: "Working memory là phần trí nhớ bạn dùng để suy nghĩ. Bạn đọc câu này đến cuối mà vẫn nhớ nó bắt đầu thế nào: đó là trí nhớ làm việc đang hoạt động. Bạn nghe một số điện thoại và giữ nó trong đầu cho đến khi bấm xong: lại là cùng một hệ thống.",
          },
          {
            t: "p",
            text: "Hai nhà tâm lý học người Anh **Alan Baddeley và Graham Hitch** đưa ra khái niệm này với nghĩa ta dùng hiện nay vào năm 1974. Ý tưởng của họ: não không chỉ lưu tạm thông tin, mà giữ cho nó luôn “bật sáng” để suy luận, hiểu và học. Vì vậy nó thường được ví như **cuốn sổ nháp** hay **bàn làm việc**.",
          },
          { t: "h3", text: "Ví dụ hằng ngày" },
          {
            t: "ul",
            items: [
              "**Tính nhẩm:** để nhân 17 với 4, bạn giữ số 40 cho đến khi cộng thêm 28.",
              "**Công thức nấu ăn:** nhớ “hai quả trứng, đánh lên, rồi bột” trong khi tay đang bận.",
              "**Chỉ đường:** “rẽ trái ở ngã thứ hai, đến hiệu thuốc thì rẽ phải”, và không quên trước khi tới hiệu thuốc.",
              "**Trò chuyện:** giữ câu hỏi của người đối diện cho đến khi họ nói xong.",
              "**Đọc:** theo một câu dài có nhiều mệnh đề và nối phần cuối với phần đầu.",
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Mọi ví dụ có một điểm chung: bạn cần thông tin **trong vài giây hoặc vài phút**, rồi nó có thể biến mất. Điều bạn còn cần sau một tuần thì phải vào trí nhớ dài hạn.",
          },
        ],
      },
      {
        id: "mo-hinh-baddeley",
        h2: "Cấu tạo của trí nhớ làm việc: mô hình Baddeley",
        blocks: [
          {
            t: "p",
            text: "Mô hình năm 1974 chia hệ thống thành một phần điều khiển và hai kho. Năm 2000 Baddeley thêm thành phần thứ tư, vùng đệm sự kiện. Đây vẫn là mô hình nổi tiếng nhất trong giáo trình tâm lý học, và lời giải thích quen thuộc về dung lượng nhỏ cũng bắt nguồn từ đây.",
          },
          {
            t: "table",
            caption: "Bốn thành phần của mô hình Baddeley",
            head: ["Thành phần", "Chức năng", "Ví dụ"],
            rows: [
              ["Bộ điều hành trung tâm", "Điều khiển sự chú ý, chuyển giữa các nhiệm vụ, quyết định điều gì vào kho. Tự nó hầu như không lưu gì.", "Không nghe radio trong lúc đếm tiền thối"],
              ["Vòng âm vị", "Giữ âm thanh và từ ngữ vài giây và làm mới chúng bằng cách nhẩm thầm (giọng nói bên trong).", "Lẩm nhẩm số điện thoại nhiều lần"],
              ["Bảng phác thảo thị giác – không gian", "Giữ hình ảnh, hình dạng và vị trí: trí nhớ thị giác và không gian.", "Hình dung chỗ bạn đỗ xe hoặc xoay một hình trong đầu"],
              ["Vùng đệm sự kiện (từ 2000)", "Ghép âm thanh, hình ảnh và ý nghĩa thành một sự kiện và làm cầu nối tới trí nhớ dài hạn.", "Nhớ một cảnh ngắn: ai nói gì và ở đâu"],
            ],
          },
          {
            t: "figure",
            id: "baddeley-model",
            alt: "Sơ đồ mô hình Baddeley: trên cùng là bộ điều hành trung tâm, bên dưới là vòng âm vị, vùng đệm sự kiện và bảng phác thảo thị giác – không gian, dưới cùng là trí nhớ dài hạn",
            caption: "Mô hình đa thành phần của Baddeley (Baddeley & Hitch, 1974; Baddeley, 2000).",
            brief: "Та же схема, что в EN, с вьетнамскими подписями: «Bộ điều hành trung tâm» сверху; «Vòng âm vị», «Vùng đệm sự kiện», «Bảng phác thảo thị giác – không gian» в ряд; полоса «Trí nhớ dài hạn» снизу.",
            aspect: "16/9",
          },
          {
            t: "p",
            text: "Vì sao lại chia như vậy? Vì các phần gây nhiễu cho nhau theo những cách khác nhau. Người lặp to một từ nhớ danh sách từ kém hơn hẳn, nhưng nhớ hình mẫu thị giác gần như tốt như cũ. Ngược lại, dõi mắt theo một chấm chuyển động làm nhiễu trí nhớ không gian nhiều hơn trí nhớ ngôn ngữ. Kết luận: tài liệu **ngôn ngữ** và **thị giác – không gian** có kho riêng, với một bộ điều khiển chung ở trên.",
          },
        ],
      },
      {
        id: "ngan-han",
        h2: "Trí nhớ làm việc và trí nhớ ngắn hạn: khác nhau thế nào",
        blocks: [
          {
            t: "p",
            text: "Các loại trí nhớ này hay bị nhầm lẫn. Chúng chồng lấn nhau nhưng không giống nhau. Trí nhớ ngắn hạn để **giữ**, trí nhớ làm việc để **giữ và xử lý**, trí nhớ dài hạn để **lưu trữ**.",
          },
          {
            t: "table",
            head: ["", "Ngắn hạn", "Làm việc", "Dài hạn"],
            rows: [
              ["Chức năng", "Giữ trong chốc lát", "Giữ và xử lý", "Lưu lại để dùng sau"],
              ["Bao lâu", "Vài giây", "Vài giây, chừng nào bạn còn giữ nó hoạt động", "Từ vài phút đến cả đời"],
              ["Chứa được bao nhiêu", "Ít mục", "Ít mục (khoảng 4 đơn vị)", "Chưa tìm thấy giới hạn thực tế"],
              ["Nhiệm vụ điển hình", "Lặp lại 7 chữ số đúng như vừa nghe", "Lặp lại 7 chữ số theo thứ tự ngược", "Nhớ bữa sáng hôm qua"],
            ],
            note: "Nhiều nhà nghiên cứu không coi trí nhớ ngắn hạn là một hệ thống riêng, mà là “phần lưu trữ” của hệ thống này.",
          },
          {
            t: "cta",
            href: "/test/test-tri-nho",
            title: "Xuôi hay ngược: thử cả hai chế độ",
            text: "Test trí nhớ có chữ số, chữ số ngược (đúng “cuốn sổ nháp”) và bảng (không gian). Hai phút, không cần đăng ký.",
            button: "Làm test trí nhớ",
          },
        ],
      },
      {
        id: "dung-luong",
        h2: "Dung lượng: “chiếc bàn” chứa được bao nhiêu?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "mục, ước lượng kinh điển của George Miller (1956)" },
              { value: "≈ 4", label: "đơn vị, ước lượng của Nelson Cowan (2001)" },
            ],
          },
          {
            t: "p",
            text: "Năm 1956 George Miller nhận thấy người ta giữ được khoảng **bảy** mục, cộng trừ hai: chữ số, chữ cái hay từ. “Con số kỳ diệu bảy” trở thành một trong những ý tưởng được trích dẫn nhiều nhất của tâm lý học.",
          },
          {
            t: "p",
            text: "Về sau hóa ra con số bảy quá hào phóng. Nếu các mục không thể nhẩm lại hay gom thành khối lớn hơn, giới hạn gần với **ba đến năm đơn vị** hơn; Nelson Cowan tóm lại: khoảng bốn. Một đơn vị có thể là bất cứ thứ gì quen thuộc: V-T-V-F-P-T là sáu chữ cái, nhưng chỉ là hai đơn vị khi đọc thành VTV và FPT.",
          },
          {
            t: "callout",
            kind: "tip",
            title: "Vì sao gom nhóm có ích",
            text: "Không phải ngẫu nhiên mà số điện thoại và số thẻ được in thành từng cụm. Cắt một dãy dài thành những khối quen thuộc là cách đơn giản nhất để nhét được nhiều hơn vào cùng chiếc bàn nhỏ.",
          },
          {
            t: "p",
            text: "Thông tin ở lại đó bao lâu? Không nhẩm lại thì **vài giây**: khi sự chú ý chuyển đi, nó mờ dần hoặc bị cái mới đẩy ra. Chừng nào bạn còn nhẩm lại, nó vẫn còn.",
          },
        ],
      },
      {
        id: "luyen-tap",
        h2: "Có luyện được không? Và luyện thế nào?",
        blocks: [
          {
            t: "p",
            text: "Đến đây các bài báo phổ thông và nghiên cứu rẽ hai lối. Ai luyện những nhiệm vụ như thế chắc chắn giỏi lên **đúng ở nhiệm vụ đó**. Lợi ích có lan sang việc khác hay không mới là câu hỏi còn bỏ ngỏ.",
          },
          {
            t: "compare",
            good: {
              title: "Có dữ liệu ủng hộ",
              items: [
                "Luyện tập nâng điểm ở nhiệm vụ được luyện và những nhiệm vụ rất giống (chuyển giao gần).",
                "Kỹ thuật giúp ngay: gom nhóm, nhẩm thầm, ghi chép.",
                "Giảm tải giúp ích: càng ít việc giành sự chú ý, càng nhiều chỗ cho điều quan trọng.",
              ],
            },
            bad: {
              title: "Không có dữ liệu ủng hộ",
              items: [
                "Rằng luyện kiểu đó nâng trí thông minh.",
                "Rằng nó cải thiện chắc chắn khả năng đọc, toán hay điểm số (chuyển giao xa).",
                "Rằng hiệu quả kéo dài lâu sau khi ngừng luyện.",
              ],
            },
          },
          {
            t: "p",
            text: "Hai phân tích tổng hợp của Monica Melby-Lervåg và cộng sự gom hàng chục nghiên cứu luyện tập. Họ thấy tiến bộ ngắn hạn ở các nhiệm vụ giống nhau, nhưng không có lợi ích thuyết phục cho trí thông minh và các kỹ năng “chuyển giao xa” khác. Điều này khớp với cuộc tranh luận rộng hơn về [cách tăng cường trí nhớ và trò chơi trí tuệ](/bai-viet/cach-tang-cuong-tri-nho).",
          },
          { t: "h3", text: "Sống với một “chiếc bàn” nhỏ" },
          {
            t: "steps",
            items: [
              { title: "Ghi chép", text: "Danh sách, ghi chú và sơ đồ đưa thông tin ra khỏi đầu và chừa chỗ cho suy nghĩ." },
              { title: "Gom nhóm", text: "Gộp con số, bước làm và ý tưởng thành ít đơn vị có nghĩa, thay vì nhiều mảnh nhỏ." },
              { title: "Mỗi lúc một việc", text: "Mỗi lần chuyển việc, bộ điều hành trung tâm phải “tải lại” nhiệm vụ. Các khối làm việc tập trung giúp ích, như trong [phương pháp Pomodoro](/bai-viet/phuong-phap-pomodoro)." },
              { title: "Nhẩm thầm", text: "Nhẩm thầm giữ cho vòng âm vị luôn “tươi” trong những giây bạn cần." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Dung lượng thay đổi chậm theo tuổi, và mệt mỏi cùng căng thẳng tạm thời làm nó giảm. Nếu chuyện trí nhớ ảnh hưởng đến sinh hoạt hằng ngày, hãy nói chuyện với bác sĩ hoặc chuyên gia: trò chơi và bài test không thay được cuộc trò chuyện đó.",
          },
        ],
      },
      {
        id: "bai-tap",
        h2: "Bài tập: cảm nhận giới hạn “chiếc bàn” của bạn",
        blocks: [
          {
            t: "p",
            text: "Bài tập không xây lại bộ não, nhưng cho bạn cảm nhận chiếc bàn nhỏ đến đâu và luyện sự tập trung. Mỗi bài chỉ mất vài phút.",
          },
          {
            t: "ul",
            items: [
              "**Chữ số ngược:** nhìn một dãy số và viết lại từ cuối lên đầu. Chọn chế độ “ngược” trong [test trí nhớ](/test/test-tri-nho).",
              "**Vị trí trên bảng:** nhớ ô nào sáng lên và theo thứ tự nào. Đó là chế độ bảng trong cùng bài test, và từ cùng ý tưởng ấy có trò “Ma trận trí nhớ” trong ứng dụng Brainura.",
              "**Vật vô hình:** trong trò “Con ruồi”, bạn theo dõi chuyển động trong đầu mà không nhìn thấy nó.",
              "**Quy tắc chống nhiễu:** trong [test Stroop](/test/test-stroop) bạn phải gọi tên màu trong khi chữ cứ đòi được đọc.",
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: "Working memory là gì, nói đơn giản?",
        a: "Cuốn sổ nháp trong đầu: một ít điều bạn đang giữ để dùng ngay, ví dụ con số bạn đang cộng hay lộ trình bạn đang đi theo.",
      },
      {
        q: "Trí nhớ làm việc có giống trí nhớ ngắn hạn không?",
        a: "Không hẳn. Trí nhớ ngắn hạn giữ thông tin trong chốc lát, còn hệ thống kia giữ nó và cho phép bạn xử lý. Nhiều nhà nghiên cứu xem cái thứ nhất là một phần của cái thứ hai.",
      },
      {
        q: "Dung lượng thường là bao nhiêu?",
        a: "Ở phần lớn người lớn khoảng bốn đơn vị có nghĩa, nếu không nhẩm lại hay gom nhóm được. Con số “bảy cộng trừ hai” cũ là quá nhiều. Với chữ số ngược, phần lớn người lớn đạt 4–6.",
      },
      {
        q: "Nó liên quan gì đến trí thông minh?",
        a: "Hai thứ có liên quan: người có dung lượng lớn hơn trung bình cũng làm test trí thông minh tốt hơn. Nhưng luyện các nhiệm vụ kiểu đó không nâng trí thông minh, như các phân tích tổng hợp cho thấy.",
      },
      {
        q: "Có cải thiện được không?",
        a: "Ở nhiệm vụ cụ thể thì có: luyện tập làm điểm tăng lên. Còn việc nó nâng trí thông minh hay điểm số thì các phân tích tổng hợp gần như không thấy. Trong đời thường, ghi chép, gom nhóm và làm mỗi lúc một việc giúp ích hơn.",
      },
    ],
    sources: [BADDELEY_HITCH_1974, BADDELEY_2000, MILLER_1956, COWAN_2001, MELBY_2013, MELBY_2016],
    related: [
      { href: "/test/test-tri-nho", title: "Test trí nhớ", body: "Chữ số, chữ số ngược và bảng: biết độ dài trí nhớ của bạn." },
      { href: "/bai-viet/cach-tang-cuong-tri-nho", title: "Cách tăng cường trí nhớ", body: "Nghiên cứu thật sự cho thấy gì về trò chơi trí tuệ." },
      { href: "/bai-viet/phuong-phap-pomodoro", title: "Phương pháp Pomodoro", body: "Đồng hồ và các khối làm việc tập trung: ít chuyển việc hơn." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Hiệu ứng Dunning-Kruger ─────────────────────────
  {
    key: "dunning-kruger-effect",
    slug: "hieu-ung-dunning-kruger",
    name: "Hiệu ứng Dunning-Kruger",
    blurb: "Vì sao người mới thường quá tự tin và vì sao một số nhà nghiên cứu coi hiệu ứng này là ảo ảnh thống kê.",
    title: "Hiệu ứng Dunning-Kruger: giải thích, biểu đồ, phản biện",
    description:
      "Hiệu ứng Dunning-Kruger giải thích đơn giản: nghiên cứu năm 1999, biểu đồ gốc và đường cong nổi tiếng, các phản biện, và một bài test nhỏ để thử ngay.",
    h1: "Hiệu ứng Dunning-Kruger: là gì và có thật không?",
    cluster: "hiệu ứng Dunning-Kruger · Dunning-Kruger là gì · biểu đồ Dunning-Kruger",
    lead:
      "Hiệu ứng Dunning-Kruger mô tả quan sát rằng trong một nhiệm vụ, người làm kém nhất thường tự đánh giá quá cao, còn người giỏi nhất lại hơi tự hạ thấp mình. David Dunning và Justin Kruger mô tả nó trong nghiên cứu năm 1999, và nó vừa nổi tiếng vừa gây tranh cãi.",
    takeaways: [
      "Ý chính: **bạn càng biết ít về điều gì, càng khó nhận ra mình biết ít đến đâu**, vì bạn đánh giá kết quả bằng chính năng lực đã dùng để làm ra nó.",
      "Trong nghiên cứu năm 1999, nhóm một phần tư yếu nhất trung bình ở khoảng **bách phân vị thứ 12**, nhưng tự xếp mình ở khoảng **bách phân vị thứ 62**.",
      "Đường cong nổi tiếng với “đỉnh ngu ngơ” và “thung lũng tuyệt vọng” **không đến từ nghiên cứu**. Biểu đồ gốc đơn giản hơn nhiều.",
      "Một số nhà nghiên cứu coi hiệu ứng này **chủ yếu là sản phẩm thống kê**, số khác thấy một hiệu ứng thật nhưng nhỏ hơn. Họ đồng ý một điều: nó thường bị thổi phồng.",
      "Hãy thử [bài test nhỏ bên dưới](#tu-danh-gia): đoán trước kết quả của bạn, rồi so sánh.",
    ],
    sections: [
      {
        id: "la-gi",
        h2: "Dunning-Kruger là gì? Giải thích đơn giản",
        blocks: [
          {
            t: "p",
            text: "Nói ngắn gọn, đây là một **thiên kiến nhận thức trong việc tự đánh giá**, một dạng riêng của việc đánh giá bản thân quá cao. Người chưa thành thạo một kỹ năng thường xếp kết quả của mình trên mức trung bình. Các tác giả giải thích bằng “gánh nặng kép”: cùng một hiểu biết cần cho việc làm tốt và cho việc nhận ra mình đang làm dở.",
          },
          {
            t: "p",
            text: "Đây không phải chuyện trí thông minh nói chung, cũng không phải “người kém mà tưởng mình giỏi”. Ai trong chúng ta cũng là người mới ở phần lớn các lĩnh vực. Hiệu ứng mô tả cách bất kỳ ai cũng có thể tự đánh giá sai ở lĩnh vực mình còn ít kinh nghiệm. Bên dưới có cả những điều bạn có thể làm.",
          },
          {
            t: "quote",
            text: "Sự thiếu hiểu biết thường sinh ra tự tin nhiều hơn là hiểu biết.",
            cite: "Charles Darwin, “The Descent of Man” (1871): bài báo của Kruger và Dunning mở đầu bằng câu này",
          },
          { t: "h3", text: "Ví dụ về hiệu ứng" },
          {
            t: "ul",
            items: [
              "**Người mới lái xe** sau vài tuần đã thấy khá tự tin sau tay lái: họ chưa gặp những tình huống sẽ chứng minh điều ngược lại.",
              "**Người mới học cờ vua** thắng bạn bè và mong cũng thắng ở câu lạc bộ, nơi lộ ra họ còn không thấy bao nhiêu thứ.",
              "**Tháng đầu ở chỗ làm mới**, bản báo cáo của chính mình trông thật xuất sắc; đồng nghiệp lâu năm thấy những lỗ hổng mà người mới chưa nhìn ra.",
              "**Mặt ngược lại:** với chuyên gia, một nhiệm vụ trông dễ với mọi người, nên họ chỉ xếp mình nhỉnh hơn trung bình một chút.",
            ],
          },
        ],
      },
      {
        id: "nghien-cuu",
        h2: "Khởi đầu: nghiên cứu năm 1999",
        blocks: [
          {
            t: "p",
            text: "Năm 1999, Justin Kruger và David Dunning ở Đại học Cornell công bố bài báo “Unskilled and Unaware of It” (“Không giỏi và không biết điều đó”). Trong bốn nghiên cứu, sinh viên làm bài kiểm tra về **khiếu hài hước, logic và ngữ pháp tiếng Anh**, rồi ước lượng mình làm tốt đến đâu so với người khác.",
          },
          {
            t: "p",
            text: "Theo Dunning, ý tưởng bắt đầu từ một bản tin năm 1995: một tên cướp ngân hàng bôi nước chanh lên mặt vì tin rằng như vậy camera sẽ không thấy hắn. Câu chuyện thì gây chú ý, nhưng nghiên cứu là về những sinh viên bình thường và những bài kiểm tra bình thường.",
          },
          {
            t: "bars",
            title: "Nhóm một phần tư yếu nhất trong nghiên cứu của Kruger và Dunning (1999)",
            unit: "bách phân vị",
            items: [
              { label: "Kết quả thực", value: 12 },
              { label: "Tự đánh giá", value: 62, highlight: true },
            ],
            note: "Trung bình qua các nghiên cứu, như nêu trong phần tóm tắt bài báo. Ngược lại, người giỏi nhất hơi tự hạ thứ hạng của mình.",
          },
          {
            t: "p",
            text: "Trong một thí nghiệm, một khóa luyện logic ngắn cải thiện cả kết quả lẫn độ chính xác khi tự đánh giá của người yếu nhất. Đây là lập luận chính của các tác giả rằng việc tự đánh giá quá cao đến từ thiếu năng lực, chứ không phải từ mong muốn trông tốt đẹp.",
          },
        ],
      },
      {
        id: "bieu-do",
        h2: "Biểu đồ Dunning-Kruger: bản gốc và bản nổi tiếng",
        blocks: [
          {
            t: "p",
            text: "Nếu tìm biểu đồ của hiệu ứng này, bạn sẽ gặp một đường cong ấn tượng: sự tự tin vọt lên “đỉnh ngu ngơ”, rơi xuống “thung lũng tuyệt vọng”, rồi từ từ đi lên tới sự thành thạo. Một hình ảnh đẹp về việc học, nhưng **nghiên cứu lại tìm thấy điều khác**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Nghiên cứu cho thấy sự tự tin ban đầu vọt lên rồi sụp đổ.",
                fact: "Mỗi người chỉ được đo một lần. Biểu đồ cho thấy hai đường qua bốn nhóm năng lực: kết quả thực tăng dốc, tự đánh giá tăng thoai thoải. Hai đường cắt nhau; không có đỉnh cũng không có thung lũng.",
              },
              {
                myth: "Người mới nghĩ mình giỏi hơn chuyên gia.",
                fact: "Người yếu nhất xếp mình trên trung bình, nhưng vẫn thấp hơn chỗ mà người giỏi nhất tự xếp.",
              },
              {
                myth: "Hiệu ứng chứng minh người tự tin là người kém.",
                fact: "Nó mô tả một xu hướng thấy được trong nhóm, không phải quy tắc cho từng người. Nhiều người tự tin mà giỏi, nhiều người mới mà khiêm tốn.",
              },
            ],
          },
          {
            t: "figure",
            id: "real-graph",
            alt: "Hai đường qua bốn nhóm một phần tư: bách phân vị thực tăng dốc từ khoảng 12 lên 86, tự đánh giá tăng thoai thoải từ khoảng 60 lên 75",
            caption: "Hình dạng biểu đồ gốc: kết quả thực và tự đánh giá theo từng nhóm một phần tư năng lực.",
            brief: "Тот же график, что в EN, с вьетнамскими подписями: ось X — «Nhóm yếu nhất», «Nhóm 2», «Nhóm 3», «Nhóm giỏi nhất»; линии «Kết quả thực» и «Tự đánh giá». Без «пика глупости».",
            aspect: "16/9",
          },
        ],
      },
      {
        id: "co-that-khong",
        h2: "Hiệu ứng Dunning-Kruger có thật không?",
        blocks: [
          {
            t: "p",
            text: "Đây là câu hỏi quan trọng nhất về hiệu ứng, và câu trả lời trung thực: **một phần, và nhỏ hơn người ta hay nói**.",
          },
          { t: "h3", text: "Lập luận “phần lớn là thống kê”" },
          {
            t: "p",
            text: "Năm 2016 và 2017, Edward Nuhfer và cộng sự dùng **số ngẫu nhiên** thay cho tự đánh giá thật. Vẽ theo cách của năm 1999, ngay cả nhiễu thuần túy cũng cho một bức tranh rất giống: nhóm yếu “tự đánh giá quá cao”, nhóm mạnh “tự đánh giá quá thấp”. Chỉ cần hai hiện tượng bình thường: hồi quy về trung bình (kết quả cực đoan một phần do may rủi) và thói quen của hầu hết mọi người tự xếp mình hơi trên trung bình.",
          },
          {
            t: "p",
            text: "Năm 2020, Gilles Gignac và Marcin Zajenkowski kiểm tra giả thuyết bằng phương pháp tránh được cái bẫy đó, trên dữ liệu test trí thông minh. Kết luận của họ: hiệu ứng **chủ yếu** là sản phẩm của cách đo, phần thật nhiều lắm cũng chỉ nhỏ.",
          },
          { t: "h3", text: "Lập luận “vẫn còn phần thật”" },
          {
            t: "p",
            text: "Năm 2021, Rachel Jansen, Anna Rafferty và Tom Griffiths thu dữ liệu mới từ các bài kiểm tra ngữ pháp và logic và xây mô hình tính đến nhiễu lẫn thói quen “tôi trên trung bình”. Hai lời giải thích đó không đủ: người yếu nhất còn **ít bị lay chuyển bởi bằng chứng** về kết quả của mình.",
          },
          {
            t: "compare",
            good: {
              title: "Đã được xác nhận",
              items: [
                "Nói chung con người ít chính xác khi tự đánh giá kết quả.",
                "Ở người yếu nhất, tự đánh giá trung bình cao hơn thực tế nhiều.",
                "Phản hồi và việc học làm tự đánh giá chính xác hơn.",
              ],
            },
            bad: {
              title: "Chưa được xác nhận",
              items: [
                "Đường cong ấn tượng với “đỉnh ngu ngơ”.",
                "Rằng người kém nhất là người tự tin nhất.",
                "Những cái nhãn dán lên từng người cụ thể.",
              ],
            },
          },
          { t: "h3", text: "“Hội chứng Dunning-Kruger”: có phải bệnh không?" },
          {
            t: "p",
            text: "Không. Cụm “hội chứng Dunning-Kruger” hay được dùng, nhưng đó không phải chẩn đoán và không có trong bảng phân loại y khoa nào. Đây là hiện tượng thấy được trong dữ liệu nhóm về việc ta đánh giá năng lực bản thân chính xác đến đâu, không phải một rối loạn ở một người.",
          },
        ],
      },
      {
        id: "tu-danh-gia",
        h2: "Tự đánh giá năng lực: bài test nhỏ",
        blocks: [
          {
            t: "p",
            text: "Một hiện tượng ở cấp nhóm không lặp lại được trên một người, nhưng bạn có thể cảm nhận ý tưởng: cảm giác “vừa rồi làm trôi chảy” không phải lúc nào cũng khớp với kết quả. Hãy đoán trước khi xem câu hỏi đầu tiên.",
          },
          { t: "widget", id: "self-estimate-quiz" },
        ],
      },
      {
        id: "cong-viec",
        h2: "Tự đánh giá ở nơi làm việc: làm sao không mắc bẫy",
        blocks: [
          {
            t: "p",
            text: "Làm sao để không nhầm sự tự tin với năng lực? Khi phỏng vấn và ở chỗ làm, ta thường tìm hiệu ứng này ở người khác, trong khi tìm nó ở chính mình thì có ích hơn. Tự đánh giá của ứng viên hay đồng nghiệp nên được đối chiếu với một nhiệm vụ thực tế hơn là với sự tự tin họ thể hiện: tự tin và năng lực gắn với nhau lỏng hơn ta tưởng.",
          },
          {
            t: "steps",
            items: [
              { title: "So với thứ bên ngoài bạn", text: "Với con số, hạn chót, ý kiến thứ hai. Cảm giác chắc chắn là thông tin, không phải bằng chứng." },
              { title: "Xin phản hồi cụ thể", text: "“Bạn sẽ sửa gì?” cho nhiều hơn “Ổn không?”." },
              { title: "Nền tảng trước, đánh giá sau", text: "Ngay cả một khóa luyện logic ngắn cũng làm tự đánh giá của người tham gia năm 1999 chính xác hơn." },
              { title: "Nhớ cả cái bẫy ngược lại", text: "Người giỏi thường tự hạ thấp mình. Cảm giác là kẻ mạo danh dù kết quả tốt là hội chứng kẻ giả mạo: một hiện tượng khác." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Đây chỉ là một trong những điểm mù của tư duy. Một điểm mù khác bạn có thể cảm nhận ở [test Stroop](/test/test-stroop): dù biết mẹo, chữ vẫn làm bạn chậm lại.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Dunning-Kruger là gì, nói đơn giản?",
        a: "Người còn biết ít về điều gì thường tự đánh giá quá cao, một phần vì lỗi chỉ nhận ra được bằng chính năng lực dùng để tránh lỗi.",
      },
      {
        q: "Có ví dụ nào về hiệu ứng này?",
        a: "Người mới lái xe vài tuần đã thấy mình lái giỏi; người mới chơi cờ tin mình cũng sẽ thắng ở câu lạc bộ; đồng nghiệp mới tự hào về bản báo cáo mà họ chưa thấy lỗ hổng. Đây là xu hướng trong nhóm, không phải chẩn đoán, và không phải cái cớ để dán nhãn.",
      },
      {
        q: "Hiệu ứng này có thật không?",
        a: "Một phần. Theo các mô phỏng, bức tranh kinh điển phần lớn sinh ra từ nhiễu thống kê và thói quen tự xếp mình trên trung bình. Nhưng một số nghiên cứu thấy một hiệu ứng thật, nhỏ hơn, ở người yếu nhất.",
      },
      {
        q: "Hội chứng Dunning-Kruger có phải bệnh không?",
        a: "Không. “Hội chứng” chỉ là tên gọi phổ biến của hiệu ứng; đó không phải chẩn đoán và không có trong bảng phân loại y khoa.",
      },
      {
        q: "Biểu đồ Dunning-Kruger với “đỉnh ngu ngơ” có thật không?",
        a: "Không. Đó là hình minh họa phổ biến, không phải kết quả nghiên cứu năm 1999: mỗi người chỉ được đo một lần, và biểu đồ gốc không có đỉnh cũng không có thung lũng.",
      },
      {
        q: "Tôi có thể làm gì?",
        a: "So cảm giác “vừa rồi làm trôi chảy” với kết quả khách quan, xin phản hồi cụ thể, và học nền tảng trước khi đánh giá kết quả của mình.",
      },
    ],
    sources: [KRUGER_DUNNING_1999, NUHFER_2016, NUHFER_2017, GIGNAC_2020, JANSEN_2021],
    related: [
      { href: "/test/test-stroop", title: "Test Stroop", body: "Việc đọc tự động thắng ý định thế nào." },
      { href: "/bai-viet/cach-tang-cuong-tri-nho", title: "Cách tăng cường trí nhớ", body: "Thêm một niềm tin phổ biến đối mặt với dữ liệu." },
      { href: "/bai-viet/tri-nho-lam-viec", title: "Trí nhớ làm việc", body: "Cuốn sổ nháp nhỏ mà mọi suy nghĩ đều đi qua." },
    ],
    published: "2026-12-03",
  },

  // ───────────────────────── Phương pháp Pomodoro ─────────────────────────
  {
    key: "pomodoro-technique",
    slug: "phuong-phap-pomodoro",
    name: "Phương pháp Pomodoro",
    blurb: "Pomodoro timer online miễn phí và cách phương pháp vận hành: các bước, việc học, nghiên cứu về nghỉ giải lao.",
    title: "Phương pháp Pomodoro: pomodoro timer và hướng dẫn",
    description:
      "Pomodoro timer miễn phí, không cần đăng ký: 25 phút làm, 5 phút nghỉ, nghỉ dài sau 4 vòng. Phương pháp Pomodoro vận hành ra sao và cách dùng để học.",
    h1: "Phương pháp Pomodoro và pomodoro timer",
    cluster: "phương pháp Pomodoro · pomodoro timer · Pomodoro là gì",
    lead:
      "Nhấn “Bắt đầu” và chỉ làm một việc trong 25 phút. Khi đồng hồ reo: nghỉ 5 phút. Sau bốn vòng, nghỉ dài hơn. Đó là toàn bộ phương pháp Pomodoro; pomodoro timer bên dưới đếm giờ cho bạn, miễn phí và không cần đăng ký.",
    tool: "pomodoro-timer",
    takeaways: [
      "**Kỹ thuật này** chia công việc thành **các khối 25 phút** (“pomodoro”) với **5 phút nghỉ**, và sau mỗi khối thứ tư là **15–30 phút nghỉ**.",
      "Người nghĩ ra là **Francesco Cirillo** vào cuối những năm 1980: khi còn là sinh viên, anh đo thời gian học bằng một chiếc đồng hồ bếp hình quả cà chua.",
      "Nó chủ yếu hiệu quả nhờ: dễ bắt đầu hơn, sự chú ý được che chắn khỏi xao nhãng, và giờ nghỉ đến trước khi mệt.",
      "Nghiên cứu trực tiếp về chính phương pháp còn ít, nhưng nghiên cứu về nghỉ giải lao ủng hộ ý tưởng: những quãng nghỉ ngắn có lịch giúp giữ sự chú ý và giảm mệt mỏi.",
      "25 phút là điểm xuất phát, không phải quy tắc. Bạn có thể đổi thời lượng trong phần cài đặt của đồng hồ.",
    ],
    sections: [
      {
        id: "la-gi",
        h2: "Pomodoro là gì?",
        blocks: [
          {
            t: "p",
            text: "Đây là một **phương pháp quản lý thời gian** dựa trên các khối làm việc ngắn, tập trung, đo bằng đồng hồ. Thay vì “cả ngày làm báo cáo” mơ hồ, bạn hứa với mình đúng một điều: 25 phút, và chỉ việc này.",
          },
          {
            t: "steps",
            items: [
              { title: "Chọn việc", text: "Quyết định pomodoro này dành cho việc gì. Chỉ một việc, đủ nhỏ để bắt tay vào ngay." },
              { title: "Làm 25 phút", text: "Bật đồng hồ và đừng để gì làm xao nhãng cho đến khi nó reo. Nếu chợt nhớ việc khác, ghi lại rồi quay về." },
              { title: "Nghỉ 5 phút", text: "Đứng dậy, vươn vai, nhìn ra cửa sổ, uống cốc nước. Tốt nhất là tránh xa màn hình." },
              { title: "Sau mỗi pomodoro thứ tư, nghỉ dài", text: "15–30 phút. Rồi một vòng mới." },
            ],
          },
          { t: "h3", text: "Vì sao gọi là Pomodoro?" },
          {
            t: "p",
            text: "Pomodoro trong tiếng Ý nghĩa là **quả cà chua**. Francesco Cirillo nghĩ ra cách làm này vào cuối những năm 1980, khi còn là sinh viên ở Ý. Để chịu ngồi học, anh vặn một chiếc đồng hồ bếp hình quả cà chua và tự hứa không để gì làm phiền cho đến khi nó reo. Cái tên gắn với phương pháp và với mỗi khối 25 phút, vì thế ai cũng gọi chúng là “pomodoro” theo tiếng Ý.",
          },
        ],
      },
      {
        id: "dong-ho",
        h2: "Cách dùng pomodoro timer này",
        blocks: [
          {
            t: "ul",
            items: [
              "**Bắt đầu / Tạm dừng** chạy khối hiện tại. Thời gian cũng hiện trên thẻ trình duyệt, nên bạn có thể chuyển sang cửa sổ làm việc.",
              "**Bỏ qua** chuyển sang khối tiếp theo, **Làm lại** bắt đầu lại khối hiện tại từ đầu.",
              "Trong **Cài đặt**, bạn đổi thời lượng làm việc, nghỉ ngắn và nghỉ dài, cùng số pomodoro trước khi nghỉ dài (ví dụ 50/10).",
              "Cuối mỗi khối có một tiếng chuông nhẹ. Các chấm dưới đồng hồ cho biết bạn đang ở đâu trong vòng, và bộ đếm cho biết số pomodoro hôm nay.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Thẻ có thể nằm ở chế độ nền: đồng hồ tính theo thời điểm kết thúc, không đếm từng nhịp, nên không bị chậm dù thẻ bị ẩn.",
          },
        ],
      },
      {
        id: "vi-sao-hieu-qua",
        h2: "Phương pháp Pomodoro có hiệu quả không? Vì sao",
        blocks: [
          {
            t: "p",
            text: "Nghiên cứu về chính phương pháp này hóa ra rất ít. Nhưng mỗi phần của nó đáp lại một vấn đề chú ý đã được biết: vì thế nó hay được xem là liều thuốc đơn giản cho thói trì hoãn.",
          },
          {
            t: "table",
            head: ["Vấn đề", "Phương pháp làm gì"],
            rows: [
              ["Khó bắt đầu một việc lớn", "25 phút là một lời hứa nhỏ và cụ thể; dễ bắt đầu hơn “tôi sẽ làm xong báo cáo”."],
              ["Xao nhãng liên tục", "Điều gây xao nhãng được ghi lại để làm sau thay vì làm ngay: sự chú ý ở lại với một việc."],
              ["Sự chú ý yếu dần theo thời gian", "Giờ nghỉ đến theo kế hoạch, trước khi mệt, không phải sau đó."],
              ["Nhảy qua lại giữa các việc", "Một việc cho mỗi pomodoro: ít lần chuyển việc tốn kém hơn. Mỗi lần chuyển, [trí nhớ làm việc](/bai-viet/tri-nho-lam-viec) phải tải lại nhiệm vụ."],
              ["Thời gian trôi lúc nào không hay", "Số pomodoro cho thấy công việc thật sự mất bao lâu, và việc lập kế hoạch dễ hơn."],
            ],
          },
          { t: "h3", text: "Nghiên cứu nói gì về nghỉ giải lao" },
          {
            t: "p",
            text: "Trong một nghiên cứu năm 2011, Atsunori Ariga và Alejandro Lleras giao cho một nhóm nhiệm vụ đơn điệu kéo dài 50 phút, đòi hỏi chú ý liên tục. Trong thời gian đó, hiệu suất thường giảm. Ở những người giữa chừng hai lần chuyển nhanh sang nhiệm vụ khác, hiệu suất **không giảm**. Lời giải thích của các tác giả: quãng nghỉ ngắn cho phép não “khởi động lại” mục tiêu, và sự chú ý không bị cùn đi.",
          },
          {
            t: "p",
            text: "Trong một nghiên cứu năm 2023, Felicitas Biwer và cộng sự so sánh **giờ nghỉ cố định**, như trong Pomodoro, với giờ nghỉ sinh viên tự chọn bất cứ lúc nào. Với giờ nghỉ cố định, sinh viên báo cáo **ít mệt hơn, tập trung hơn và có động lực hơn**, còn kết quả công việc gần như ngang nhau.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Vậy dữ liệu ủng hộ ý tưởng chung, những quãng nghỉ ngắn đều đặn, chứ không phải con số chính xác. Ở phút thứ 25 không có điều gì kỳ diệu xảy ra.",
          },
        ],
      },
      {
        id: "hoc-tap",
        h2: "Pomodoro cho việc học",
        blocks: [
          {
            t: "p",
            text: "Học theo cách này thế nào? Những người thử đầu tiên là sinh viên, và nó hợp với việc học: ngồi lâu, mọi thứ đều gây xao nhãng, và khó nhất là bắt đầu. Chúng tôi không hứa “học nhanh gấp đôi”: nó không làm việc hiểu nhanh hơn, nhưng giúp bạn bắt đầu thường xuyên hơn và ít lơ đãng hơn.",
          },
          {
            t: "ul",
            items: [
              "**Lên kế hoạch bằng pomodoro:** “hai pomodoro cho chương ba, một cho bài tập” dễ giữ lời hơn “tôi sẽ ôn sinh học”.",
              "**Ít nhất một pomodoro để tự kiểm tra điều đã học.** Trả lời câu hỏi từ trí nhớ giúp nhớ lâu hơn đọc lại.",
              "**Lúc nghỉ, hãy nghỉ thật.** Lướt tin trên điện thoại cũng là việc với não; đi bộ vài bước hay một cốc nước “khởi động lại” tốt hơn.",
              "**Rải các pomodoro của một môn ra nhiều ngày**, thay vì nhồi vào một đêm.",
              "**Để điện thoại ở phòng khác trong 25 phút.** Quy tắc đơn giản nhất chống xao nhãng mà thật sự hiệu quả.",
            ],
          },
          {
            t: "p",
            text: "Mỗi ngày bao nhiêu pomodoro? Không có con số cố định: với công việc trí óc, nhiều người làm 6–10 mỗi ngày, nhưng hãy bắt đầu ít và xem bạn duy trì được bao nhiêu mà chất lượng không giảm.",
          },
        ],
      },
      {
        id: "cong-viec",
        h2: "Pomodoro ở nơi làm việc",
        blocks: [
          {
            t: "p",
            text: "Ở chỗ làm, kẻ thù lớn nhất là bị cắt ngang: tin nhắn, cuộc gọi, “chỉ một câu hỏi nhanh thôi”. Một pomodoro đang chạy là lý do chính đáng để trả lời muộn hơn một chút.",
          },
          {
            t: "compare",
            good: {
              title: "Phù hợp",
              items: [
                "Viết, lập trình, phân tích, thiết kế: làm sâu một việc.",
                "Những việc bạn cứ trì hoãn mãi.",
                "Gom việc nhỏ thành một nhóm: một pomodoro cho mọi email.",
              ],
            },
            bad: {
              title: "Ít phù hợp",
              items: [
                "Công việc vốn toàn là bị cắt ngang (chăm sóc khách hàng, trực ca).",
                "Làm sâu hơn một giờ: khối dài hơn có thể hợp hơn.",
                "Họp và làm việc nhóm.",
              ],
            },
          },
          {
            t: "p",
            text: "Pomodoro hay chia khối giờ trên lịch? Cái này không loại trừ cái kia. Khối giờ quyết định bạn làm **gì** trong từng phần của ngày, pomodoro quyết định bạn làm **thế nào** bên trong một khối.",
          },
        ],
      },
      {
        id: "loi-thuong-gap",
        h2: "Lỗi thường gặp và cách điều chỉnh",
        blocks: [
          {
            t: "mythFact",
            items: [
              { myth: "Phải đúng 25 phút.", fact: "25/5 là thiết lập cơ bản của Cirillo. Nhiều người hợp hơn với 50/10 hoặc 15/3. Điều quan trọng là khối cố định và giờ nghỉ thật sự." },
              { myth: "Bỏ giờ nghỉ là tiết kiệm thời gian.", fact: "Giờ nghỉ là một phần của phương pháp. Không có nó, sự chú ý đã mờ đi từ giờ thứ hai." },
              { myth: "Pomodoro bị gián đoạn vẫn được tính.", fact: "Trong phương pháp gốc, pomodoro bị gián đoạn không được tính: bạn bắt đầu lại từ đầu. Bộ đếm cho thấy thời gian tập trung thực sự." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            text: "Đôi khi có người hỏi phương pháp này có giúp người ADHD không. Với nhiều người, các khối có đồng hồ quả thật phù hợp, nhưng những câu hỏi về ADHD nên trao đổi với chuyên gia hoặc bác sĩ.",
          },
          {
            t: "cta",
            href: "/test/bang-schulte",
            title: "Khởi động sự chú ý",
            text: "Một phút với bảng Schulte là cách tốt để vào nhịp làm việc trước pomodoro đầu tiên.",
            button: "Mở bảng Schulte",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Vì sao lại đúng 25 phút?",
        a: "Francesco Cirillo quyết định như vậy: đủ dài để tiến triển và đủ ngắn để dễ bắt đầu. Không có nghiên cứu nào nói 25 phút là lý tưởng: hãy chỉnh thời lượng cho hợp với bạn.",
      },
      {
        q: "Mỗi ngày bao nhiêu pomodoro?",
        a: "Không có con số cố định. Với công việc trí óc, nhiều người đạt 6–10 pomodoro mỗi ngày; hãy bắt đầu ít và xem bạn duy trì được bao nhiêu mà chất lượng không giảm.",
      },
      {
        q: "Làm gì trong 5 phút nghỉ?",
        a: "Bất cứ điều gì giúp phục hồi sự chú ý: đứng dậy, vươn vai, đi vài bước, uống nước, nhìn ra xa. Bắt đầu việc mới hay chìm vào tin nhắn không phải ý hay.",
      },
      {
        q: "Nếu có người cắt ngang giữa pomodoro thì sao?",
        a: "Nếu việc đó chờ được, hãy ghi lại rồi quay về. Nếu không, dừng pomodoro, xử lý việc, rồi bắt đầu một pomodoro mới.",
      },
      {
        q: "Pomodoro timer nào tốt nhất?",
        a: "Cái không làm bạn xao nhãng: một cú nhấp để bắt đầu, chuông nhẹ và thời lượng chỉnh được. Đồng hồ trên trang này làm đúng như vậy, miễn phí và không cần tài khoản.",
      },
      {
        q: "Pomodoro timer này có chạy khi không có mạng không?",
        a: "Có. Sau khi mở trang một lần, nó chạy trong thẻ trình duyệt, không cần tài khoản. Cài đặt và bộ đếm hôm nay được lưu trong trình duyệt của bạn.",
      },
    ],
    sources: [CIRILLO, ARIGA_2011, BIWER_2023],
    related: [
      { href: "/test/bang-schulte", title: "Bảng Schulte", body: "Tìm các số theo thứ tự mà không rời mắt khỏi điểm giữa." },
      { href: "/game-tri-tue/test-bourdon", title: "Test Bourdon", body: "Tìm và đếm mục tiêu: bài tập kinh điển cho sự chú ý bền bỉ." },
      { href: "/bai-viet/tri-nho-lam-viec", title: "Trí nhớ làm việc", body: "Vì sao nhảy qua lại giữa các việc bào mòn sự chú ý." },
    ],
    published: "2026-12-03",
  },
];
