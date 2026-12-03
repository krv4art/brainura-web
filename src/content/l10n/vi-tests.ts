// Trang bài test tiếng Việt (vi.brainura.app, 03.12.2026, quyết định của chủ dự án: cùng bộ trang với en/…/id).
// Không có test tốc độ đọc: tiếng Việt không có chuẩn IReST (Trauzettel-Klosinski & Dietz 2012) và chúng tôi không tự đặt chuẩn.
// Lõi từ khóa — docs/growth/seo/pages/tests/<key>.vi.md, trạng thái — STATUS_vi.md (kho mã của ứng dụng).
// Lượng tìm kiếm: Google Keyword Planner, Việt Nam, 01.12.2026 (semantics_vi.md).
// Dữ kiện và nguồn giống EN. Xưng “bạn” (như trong ứng dụng), ngoặc kép “…”.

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

export const VI_TESTS: TestPageContent[] = [
  // ───────────────────────── Test trí nhớ ─────────────────────────
  {
    key: "memory-test",
    slug: "test-tri-nho",
    name: "Test trí nhớ",
    blurb: "Lặp lại dãy số theo thứ tự, ngược lại hoặc thứ tự các ô. Biết độ dài trí nhớ của bạn.",
    title: "Test trí nhớ online miễn phí: trí nhớ ngắn hạn",
    description:
      "Test trí nhớ online miễn phí: nhớ dãy số theo thứ tự, ngược lại hoặc các ô trong bảng, rồi biết độ dài trí nhớ ngắn hạn của bạn.",
    h1: "Test trí nhớ online",
    lead:
      "Bạn nhớ được bao nhiêu chữ số? Test trí nhớ này cho bạn xem một dãy, bạn lặp lại, rồi dãy tiếp theo dài thêm. Bạn có thể chọn chữ số theo thứ tự, chữ số ngược (thử trí nhớ làm việc) hoặc thứ tự các ô trong bảng.",
    sections: [
      {
        id: "do-gi",
        h2: "Test trí nhớ này đo gì",
        blocks: [
          {
            t: "p",
            text: "Bài test đo **độ dài trí nhớ** (tiếng Anh là *span*): dãy dài nhất bạn lặp lại được không sai ngay sau khi nhìn thấy. Bài tập độ dài trí nhớ thuộc loại lâu đời nhất của tâm lý học: lặp lại chữ số có mặt trong nhiều bài test nhận thức chuẩn hóa, còn phiên bản với bảng theo ý tưởng của bài test khối Corsi.",
          },
          {
            t: "table",
            head: ["Chế độ", "Kiểm tra điều gì", "Độ dài thường gặp ở người lớn"],
            rows: [
              ["**Chữ số**", "Trí nhớ ngắn hạn: giữ và lặp lại chữ số", "khoảng 6–8 chữ số"],
              ["**Chữ số ngược**", "Trí nhớ làm việc: vừa giữ vừa đảo ngược", "khoảng 4–6 chữ số"],
              ["**Ô vuông**", "Trí nhớ thị giác về vị trí và thứ tự", "khoảng 5–7 ô"],
            ],
          },
        ],
      },
      {
        id: "cach-lam",
        h2: "Cách làm bài kiểm tra trí nhớ",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Chọn chế độ", text: "Chữ số, chữ số ngược hoặc bảng, rồi chạm “Bắt đầu”." },
              { title: "Quan sát", text: "Các chữ số hiện ra lần lượt; trong bảng, các ô sáng lên theo thứ tự." },
              { title: "Lặp lại", text: "Gõ các chữ số (ở chế độ “ngược” thì từ cuối lên) hoặc chạm các ô theo đúng thứ tự." },
              { title: "Dãy dài hơn", text: "Sau mỗi câu trả lời đúng, dãy dài thêm một. Sai? Bạn còn một lần thử nữa ở cùng độ dài." },
              { title: "Độ dài của bạn", text: "Sai hai lần liên tiếp thì bài test kết thúc. Kết quả là dãy dài nhất bạn lặp lại không sai." },
            ],
          },
        ],
      },
      {
        id: "y-nghia",
        h2: "Kết quả của bạn nghĩa là gì",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "7 ± 2", label: "ước lượng kinh điển của Miller cho chữ số theo thứ tự" },
              { value: "3–5", label: "đơn vị cùng lúc, theo các nghiên cứu mới hơn" },
              { value: "5–6", label: "khối trong test Corsi ở người lớn khỏe mạnh" },
            ],
          },
          {
            t: "p",
            text: "Suốt nhiều thập kỷ, mốc tham chiếu là quy tắc “bảy cộng trừ hai” của George Miller, và phần lớn người lớn quả thật lặp lại được 6–8 chữ số theo thứ tự. Các nghiên cứu mới hơn cho thấy giới hạn thực gần với **3–5 đơn vị** hơn: ta đạt đến bảy là nhờ nhẩm lại và gom nhóm chữ số trong đầu. Số điện thoại như “0912 345 678” ta cũng nhớ theo từng cụm.",
          },
          {
            t: "p",
            text: "Độ dài khi đọc ngược thường ngắn hơn một đến ba phần tử: việc đảo thứ tự chiếm một phần dung lượng. Độ dài thị giác trong bảng ngắn hơn chữ số một chút.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Kết quả của một bài test online như thế này dao động nhiều hơn đo trong phòng thí nghiệm: tiếng ồn, kích thước màn hình và cách gõ đều ảnh hưởng. Hữu ích hơn là quy luật của chính bạn, chẳng hạn bạn làm tốt hơn vào buổi sáng hay sau một giấc ngủ ngon.",
          },
        ],
      },
      {
        id: "tri-nho-ngan-han",
        h2: "Trí nhớ ngắn hạn: cách nhớ dãy dài",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Gom nhóm", text: "Ghép chữ số thành từng cặp hoặc bộ ba khi chúng hiện ra. Sáu chữ số thành ba số có hai chữ số, như số điện thoại." },
              { title: "Nhẩm trong đầu", text: "Lặp lại thầm theo nhịp giúp dãy số còn “tươi” trong lúc bạn trả lời." },
              { title: "Trong bảng, nhìn hình dạng", text: "Thay vì từng ô một, hãy theo đường mà chúng tạo thành: đường thẳng, zíc zắc, góc." },
              { title: "Ngược: đảo ngay từ đầu", text: "Đặt mỗi chữ số mới lên trước chữ số trước đó: đến cuối, dãy ngược đã sẵn sàng." },
            ],
          },
          {
            t: "p",
            text: "Khác biệt giữa trí nhớ ngắn hạn và [trí nhớ làm việc](/bai-viet/tri-nho-lam-viec) được giải thích trong một bài viết riêng. Ai tìm bài kiểm tra trí nhớ với chữ số sẽ có hai kiểu ở đây: theo thứ tự và ngược lại.",
          },
        ],
      },
      {
        id: "luyen-duoc-khong",
        h2: "Độ dài trí nhớ có luyện được không?",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 7 → 80", label: "chữ số: độ dài của một sinh viên sau hơn 200 giờ luyện" },
              { value: "≈ 6", label: "chữ cái: độ dài với chữ cái không đổi" },
            ],
          },
          {
            t: "p",
            text: "Trong một nghiên cứu nổi tiếng, một sinh viên biến các cụm chữ số thành thành tích chạy bộ quen thuộc. Độ dài với chữ số tăng vọt, còn với chữ cái thì giữ nguyên. Nghiên cứu về luyện não cho thấy điều tương tự: tiến bộ là có thật, **nhưng chủ yếu ở đúng thứ bạn luyện**.",
          },
          {
            t: "mythFact",
            items: [
              {
                myth: "Có bài test cho trí nhớ hình ảnh chụp lại.",
                fact: "Ở người lớn hầu như không có dữ liệu thuyết phục về trí nhớ chụp ảnh thật sự. Người có trí nhớ phi thường hầu như luôn dùng kỹ thuật đã luyện.",
              },
            ],
          },
          {
            t: "p",
            text: "Để luyện sự chú ý, hãy thử [bảng Schulte](/test/bang-schulte); khả năng chống nhiễu của bạn thể hiện qua [test Stroop](/test/test-stroop). Điều gì thật sự giúp trí nhớ, bạn đọc trong bài [cách tăng cường trí nhớ](/bai-viet/cach-tang-cuong-tri-nho).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kết quả bao nhiêu là tốt trong test trí nhớ?",
        a: "Phần lớn người lớn lặp lại được 6–8 chữ số theo thứ tự và 4–6 chữ số ngược. Trong bảng thường là 5–7 ô. Kết quả phụ thuộc vào giấc ngủ, căng thẳng và sự chú ý: hãy làm vài lần và xem mức thường của mình, đừng chỉ dựa vào một lần.",
      },
      {
        q: "Trí nhớ ngắn hạn và trí nhớ làm việc khác nhau thế nào?",
        a: "Trí nhớ ngắn hạn giữ thông tin trong vài giây, ví dụ số điện thoại bạn vừa nghe. Trí nhớ làm việc còn cho phép bạn xử lý nó: đảo ngược, ghép lại, tính toán. Chữ số theo thứ tự kiểm tra trí nhớ ngắn hạn, chữ số ngược kiểm tra trí nhớ làm việc.",
      },
      {
        q: "Đây có phải bài test sa sút trí tuệ hay Alzheimer không?",
        a: "Không. Đây là bài tập ngắn để thỏa tò mò và luyện tập, không phải xét nghiệm y khoa, và kết quả thấp hơn vào một ngày hầu như không nói lên điều gì. Nếu bạn lo lắng về thay đổi trí nhớ của mình hay người thân, hãy nói chuyện với bác sĩ: có những công cụ đã được kiểm chứng cho việc đó.",
      },
      {
        q: "Có bài test cho trí nhớ chụp ảnh không?",
        a: "Thực tế là không: ở người lớn hầu như không có bằng chứng về trí nhớ chụp ảnh thật sự. Hình ảnh ghi nhớ rất sống động (trí nhớ eidetic) từng được mô tả ở một số ít trẻ em, còn ở người lớn hầu như không gặp. Người có trí nhớ phi thường dựa vào kỹ thuật đã luyện, không phải “máy ảnh trong đầu”.",
      },
      {
        q: "Độ dài trí nhớ có tăng được không?",
        a: "Với luyện tập và chiến lược thì được, nhưng chủ yếu với loại tài liệu được luyện. Trong một nghiên cứu nổi tiếng, một sinh viên sau hơn 200 giờ đã nâng độ dài chữ số từ khoảng 7 lên 80, nhờ gom chúng thành thành tích chạy bộ quen thuộc; trí nhớ với chữ cái vẫn ở mức thường là 6.",
      },
      {
        q: "Vì sao chữ số dễ nhớ hơn bảng?",
        a: "Chữ số dễ nhẩm lại trong đầu. Các điểm trong bảng khó chuyển thành lời, nên phụ thuộc nhiều hơn vào trí nhớ thị giác – không gian. Nhiều người giỏi hẳn ở một trong hai.",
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
      title: "Luyện trí nhớ vài phút mỗi ngày",
      body: "Brainura có các trò chơi trí nhớ như “Ghép thẻ” và “Ma trận trí nhớ”, khó dần theo tiến bộ của bạn, cùng 24 trò chơi ngắn khác cho sự chú ý, tốc độ và logic. Không quảng cáo.",
    },
    updated: U,
  },
  // ───────────────────────── Test Stroop ─────────────────────────
  {
    key: "stroop-test",
    slug: "test-stroop",
    name: "Test Stroop",
    blurb: "Chọn màu mực, không phải chữ. Đo hiệu ứng Stroop của bạn bằng mili giây.",
    title: "Test Stroop online: đo hiệu ứng Stroop của bạn",
    description:
      "Làm test Stroop online: chọn màu mực, không phải chữ. Hiệu ứng Stroop tính bằng mili giây và vì sao thói quen đọc lại cản trở chúng ta.",
    h1: "Test Stroop online",
    lead:
      "Tên một màu hiện ra, được viết bằng mực có màu. Hãy chọn **màu của mực**, không phải chữ bạn đọc được. Trông thì dễ, cho đến khi chữ và màu không khớp nhau.",
    sections: [
      {
        id: "cach-hoat-dong",
        h2: "Test Stroop hoạt động thế nào: chữ và màu",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "24", label: "từ, lần lượt từng từ" },
              { value: "4", label: "màu: đỏ, xanh lá, xanh dương, vàng" },
              { value: "½", label: "số từ khớp với màu mực" },
            ],
          },
          {
            t: "p",
            text: "Ở một nửa số từ, nghĩa và màu khớp nhau (**cùng màu**), ở nửa còn lại thì không (**khác màu**). Chạm nút có màu của mực hoặc bấm phím 1, 2, 3 hay 4 trên bàn phím.",
          },
          {
            t: "table",
            caption: "Kết quả của bạn",
            head: ["Chỉ số", "Ý nghĩa"],
            rows: [
              ["Cùng màu", "Thời gian trung bình với các từ khớp màu"],
              ["Khác màu", "Thời gian trung bình với các từ không khớp màu"],
              ["**Hiệu ứng Stroop**", "Hiệu số giữa hai thời gian: cái giá của nhiễu"],
              ["Độ chính xác", "Tỉ lệ câu trả lời đúng; thời gian chỉ tính câu trả lời đúng"],
            ],
          },
        ],
      },
      {
        id: "vi-du",
        h2: "Đọc kết quả thế nào: một ví dụ",
        blocks: [
          {
            t: "table",
            caption: "Ví dụ (số liệu giả định)",
            head: ["Chỉ số", "Giá trị", "Ý nghĩa"],
            rows: [
              ["Cùng màu", "640 ms", "Nhanh: chữ và màu nói cùng một điều"],
              ["Khác màu", "780 ms", "Chậm hơn: chữ gây cản trở"],
              ["**Hiệu ứng Stroop**", "140 ms", "780 − 640: cái giá của nhiễu"],
              ["Độ chính xác", "96%", "Gần như không sai: thời gian so sánh được"],
            ],
            note: "Ví dụ giả định để minh họa. Giá trị của bạn phụ thuộc vào thiết bị, thời điểm trong ngày và độ mệt: chỉ so với các lần thử của chính bạn.",
          },
          {
            t: "callout",
            kind: "note",
            text: "Bài test không đo trí thông minh và không phải chẩn đoán. Nó chỉ cho thấy thói quen đọc tự động cản trở bạn bao nhiêu trong bài tập này.",
          },
        ],
      },
      {
        id: "hieu-ung-stroop",
        h2: "Vì sao khó đến vậy: hiệu ứng Stroop",
        blocks: [
          {
            t: "p",
            text: "Người đọc thạo thì đọc một cách tự động: không thể nhìn một từ quen mà không đọc nó. Gọi tên màu thì ngược lại, là một bước có chủ ý. Khi hai con đường dẫn đến hai câu trả lời khác nhau, từ đọc được va chạm với màu cần gọi tên, và giải quyết xung đột đó cần thời gian. Đó là điều xảy ra khi bạn thấy chữ “ĐỎ” viết bằng mực xanh dương.",
          },
          {
            t: "table",
            head: ["Cách giải thích", "Ý chính"],
            rows: [
              ["**Tốc độ xử lý**", "Ta xử lý chữ nhanh hơn màu, nên chữ đến trước"],
              ["**Tự động hóa**", "Đọc cần ít chú ý hơn gọi tên màu và diễn ra tự nhiên"],
              ["**Mô hình hiện đại**", "Kết hợp cả hai: con đường mạnh hơn, được luyện nhiều hơn sẽ gây nhiễu cho đến khi sự chú ý kìm nó lại"],
            ],
          },
        ],
      },
      {
        id: "1935",
        h2: "Thí nghiệm gốc năm 1935",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "100", label: "từ trên mỗi tấm thẻ trong thí nghiệm của Stroop" },
              { value: "≈ 74%", label: "thời gian thêm với từ mâu thuẫn so với ô màu" },
              { value: "≈ 400", label: "nghiên cứu về hiệu ứng này trong bài tổng quan năm 1991" },
            ],
          },
          {
            t: "p",
            text: "John Ridley Stroop so sánh người tham gia gọi tên màu mực nhanh đến đâu ở các từ mâu thuẫn và ở những ô màu đơn giản. Ngược lại, đọc to các từ thì hầu như không bị màu mực ảnh hưởng. **Sự bất đối xứng** này là cốt lõi của hiệu ứng: quá trình tự động cản trở quá trình có chủ ý, không có chiều ngược lại.",
          },
        ],
      },
      {
        id: "ung-dung",
        h2: "Test Stroop được dùng ở đâu",
        blocks: [
          {
            t: "p",
            text: "Test Stroop tách riêng khả năng kìm một thói quen mạnh, vì vậy là công cụ tiêu chuẩn để đo **sự ức chế**; ức chế là một trong các chức năng điều hành, cùng với trí nhớ làm việc và sự linh hoạt nhận thức. Các biến thể của nó được dùng trong nghiên cứu về:",
          },
          { t: "ul", items: ["sự chú ý", "lão hóa", "mệt mỏi", "song ngữ"] },
          {
            t: "callout",
            kind: "warning",
            text: "Chuyên gia dùng các phiên bản đã chuẩn hóa của bài test, như một phần của đánh giá rộng hơn. Bài test online không đánh giá gì cả, nhưng cho thấy rõ sự chú ý của bạn vận hành ra sao.",
          },
        ],
      },
      {
        id: "bien-the",
        h2: "Các biến thể của test Stroop",
        blocks: [
          {
            t: "table",
            head: ["Biến thể", "Nhiệm vụ"],
            rows: [
              ["**Cảm xúc**", "Gọi tên màu của những từ mang cảm xúc; độ trễ cho thấy điều gì thu hút sự chú ý"],
              ["**Con số**", "Chọn số có giá trị lớn hơn, khi số lớn hơn lại được in nhỏ hơn"],
              ["**Không gian**", "Phản ứng theo hướng mũi tên hoặc chữ “TRÁI” đặt ở phía sai"],
              ["**Đảo ngược**", "Đọc chữ và bỏ qua màu: dễ hơn nhiều, cùng sự bất đối xứng như bản gốc"],
            ],
          },
        ],
      },
      {
        id: "cai-thien",
        h2: "Cách cải thiện kết quả",
        blocks: [
          {
            t: "p",
            text: "Khi luyện tập, khoảng cách giữa từ cùng màu và khác màu thường thu hẹp lại. Hai mẹo giúp được nhiều người:",
          },
          {
            t: "ul",
            items: [
              "**Thả lỏng ánh nhìn**, để bạn thấy mảng màu thay vì thấy chữ.",
              "**Gọi tên màu trong đầu**, trước khi chữ kịp “lọt” vào.",
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Tốc độ và độ chính xác cạnh tranh nhau, nên hãy để ý cả hai. Hiệu ứng nhỏ mà sai nhiều không phải kết quả tốt nhất.",
          },
          {
            t: "p",
            text: "Hãy thử cả [bảng Schulte](/test/bang-schulte) cho khả năng tìm kiếm bằng mắt hoặc [test phản xạ](/test/test-phan-xa) cho tốc độ thuần túy. Trong ứng dụng Brainura, “Trắc nghiệm Stroop” là một trong 26 trò chơi ngắn, với cấp độ tự điều chỉnh theo bạn.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Hiệu ứng Stroop là gì?",
        a: "Là độ trễ xuất hiện khi nghĩa của một từ mâu thuẫn với màu chữ. Gọi tên màu của chữ “ĐỎ” viết bằng mực xanh dương mất nhiều thời gian hơn và dễ sai hơn so với một từ khớp màu.",
      },
      {
        q: "Test Stroop đo điều gì?",
        a: "Chủ yếu là khả năng dừng một phản ứng tự động (đọc) để thực hiện phản ứng được yêu cầu (gọi tên màu): sự ức chế, một trong các chức năng điều hành. Trong bài tập này bạn phải gọi tên hoặc chọn thật nhanh màu mực của các tên màu, bỏ qua nghĩa của chúng.",
      },
      {
        q: "Kết quả bao nhiêu là tốt?",
        a: "Hầu như ai cũng chậm hơn với từ khác màu, nên hiệu số dương là bình thường. Hiệu số nhỏ với độ chính xác cao nghĩa là bạn xử lý nhiễu tốt. Kết quả thay đổi khá nhiều giữa các lần: hãy so sánh vài lần thử trên cùng một thiết bị.",
      },
      {
        q: "Ai phát hiện ra hiệu ứng Stroop?",
        a: "Nhà tâm lý học người Mỹ John Ridley Stroop công bố thí nghiệm kinh điển của mình năm 1935, trong luận án tiến sĩ. Việc gọi tên màu chậm hơn đọc chữ thì đã được biết từ trước, nhưng Stroop cho thấy từ mâu thuẫn làm chậm việc gọi tên màu đến mức nào.",
      },
      {
        q: "Tôi có làm được test Stroop nếu khó phân biệt màu không?",
        a: "Bạn có thể thử, nhưng nếu khó phân biệt một trong bốn màu, kết quả sẽ đo khả năng nhận biết màu chứ không phải hiệu ứng Stroop. Để hỗ trợ, tên màu được ghi trên các nút.",
      },
      {
        q: "Đây có phải bài test y khoa hay chẩn đoán không?",
        a: "Không. Chuyên gia dùng các phiên bản test Stroop đã chuẩn hóa, như một phần của đánh giá rộng hơn. Phiên bản online này để thỏa tò mò và luyện tập; kết quả không nói lên điều gì về sức khỏe của bạn.",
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
      title: "Chơi test Stroop mỗi ngày",
      body: "“Trắc nghiệm Stroop” trong Brainura khó dần theo nhịp của bạn, cùng 25 trò chơi ngắn khác cho trí nhớ, sự chú ý và logic. Không quảng cáo.",
    },
    updated: U,
  },
  // ───────────────────────── Test phản xạ ─────────────────────────
  {
    key: "reaction-time-test",
    slug: "test-phan-xa",
    name: "Test phản xạ",
    blurb: "Chạm ngay khi ô chuyển sang màu xanh. Năm lần thử, trung bình tính bằng mili giây.",
    title: "Test phản xạ online: đo thời gian phản ứng",
    description:
      "Test phản xạ online miễn phí: nhấp ngay khi ô chuyển xanh và đo thời gian phản ứng của bạn bằng ms. Bao nhiêu là bình thường và điều gì ảnh hưởng.",
    h1: "Test phản xạ online",
    lead:
      "Chờ đến khi ô chuyển sang màu xanh, rồi nhấp thật nhanh (hoặc chạm màn hình, hoặc bấm phím cách). Sau năm lần thử, bài test phản xạ này cho bạn biết thời gian phản ứng trung bình bằng mili giây. Miễn phí, không cần đăng ký.",
    sections: [
      {
        id: "cach-hoat-dong",
        h2: "Bài test phản xạ này hoạt động thế nào",
        blocks: [
          {
            t: "p",
            text: "Thứ được đo ở đây là **phản ứng đơn giản**: một tín hiệu, một câu trả lời. Đây không phải kiểm tra phản xạ ở phòng khám bằng búa phản xạ (phản xạ gân gối, phản xạ Babinski): đó là khám thần kinh, chỉ nhân viên y tế mới làm được. Bài test này đo bạn phản ứng có ý thức nhanh đến đâu với thứ bạn nhìn thấy.",
          },
          {
            t: "steps",
            items: [
              { title: "Bắt đầu", text: "Nhấp vào ô: ô chuyển sang màu đỏ." },
              { title: "Chờ", text: "Từ 1,5 đến 4,5 giây: không thể đoán trước thời điểm." },
              { title: "Nhấp khi xanh", text: "Đồng hồ chạy khi ô chuyển xanh và dừng khi bạn nhấp, chạm hoặc bấm phím." },
              { title: "Năm lần", text: "Bạn thấy từng thời gian, lần nhanh nhất và chậm nhất, cùng con số trung bình." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            text: "Để kiểm tra phản xạ công bằng, hãy nhìn **trung bình**, không phải từng cú nhấp: một cú nhấp may mắn không nói lên gì, năm lần liên tiếp cân bằng yếu tố may rủi. Trung bình tốt nhất được lưu trong trình duyệt này.",
          },
        ],
      },
      {
        id: "binh-thuong",
        h2: "Thời gian phản ứng trung bình: bao nhiêu là bình thường",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "≈ 190 ms", label: "với ánh sáng, trong phòng thí nghiệm" },
              { value: "≈ 160 ms", label: "với âm thanh, trong phòng thí nghiệm" },
              { value: "250–350 ms", label: "thường gặp khi test qua trình duyệt" },
            ],
          },
          {
            t: "p",
            text: "Thời gian phản ứng của con người đã được đo hơn 150 năm. Các bài tổng quan nghiên cứu trong phòng thí nghiệm ghi nhận khoảng 190 ms với ánh sáng và 160 ms với âm thanh ở sinh viên, đo bằng thiết bị hầu như không thêm độ trễ.",
          },
          {
            t: "p",
            text: "Test online luôn cho con số cao hơn. Màn hình 60 Hz chỉ vẽ hình mới mỗi 16,7 ms, trình duyệt cần thời gian để hiện màu xanh, còn chuột, bàn phím và nhất là màn hình cảm ứng thêm độ trễ riêng. Cùng một người, chênh lệch giữa hai thiết bị có thể lên tới 30–60 ms.",
          },
          {
            t: "table",
            head: ["Trung bình trong bài test này", "Thường có nghĩa là"],
            rows: [
              ["Dưới 200 ms", "Rất nhanh, hoặc thiết bị rất nhanh (chuột có dây, màn hình tần số quét cao)"],
              ["200–250 ms", "Phản xạ nhanh"],
              ["250–350 ms", "Khoảng thường gặp khi test qua trình duyệt"],
              ["Trên 350 ms", "Chậm hơn thường lệ: thường do điện thoại, mệt hoặc bị phân tâm"],
            ],
            note: "Mốc tham khảo thô, không phải chuẩn. Bài test không thay cho khám y tế: kết quả không nói lên điều gì về sức khỏe của bạn.",
          },
        ],
      },
      {
        id: "anh-sang-am-thanh",
        h2: "Ánh sáng hay âm thanh: ta phản ứng nhanh hơn với gì?",
        blocks: [
          {
            t: "p",
            text: "Ta phản ứng với âm thanh nhanh hơn ánh sáng: trong phòng thí nghiệm khoảng 160 ms so với 190 ms. Vì vậy test dùng tín hiệu âm thanh luôn cho số đẹp hơn test thị giác, và kết quả của các bài test khác nhau không thể so trực tiếp.",
          },
          {
            t: "p",
            text: "Ở đây thời gian phản ứng được đo bằng tín hiệu thị giác: ô đổi màu. Vì vậy màn hình, khoảng cách tới màn hình và ánh sáng trong phòng cũng có ảnh hưởng.",
          },
        ],
      },
      {
        id: "yeu-to",
        h2: "Điều gì ảnh hưởng đến thời gian phản ứng",
        blocks: [
          {
            t: "table",
            head: ["Yếu tố", "Ảnh hưởng"],
            rows: [
              ["**Giấc ngủ**", "Thiếu ngủ làm phản ứng chậm rõ rệt, kém ổn định và gây những quãng hụt chú ý."],
              ["**Tuổi**", "Theo phân tích hàng nghìn người trưởng thành ở Anh, phản ứng đơn giản chậm dần theo tuổi và khác biệt giữa người với người tăng lên."],
              ["**Sự chú ý**", "Mơ màng, điện thoại rung hay một loạt thử quá dài đều ngốn mili giây."],
              ["**Khởi động**", "Lần thử đầu tiên trong một loạt thường chậm nhất."],
              ["**Thiết bị**", "Tần số quét màn hình, độ trễ đầu vào và tải của trình duyệt."],
            ],
          },
        ],
      },
      {
        id: "don-gian-lua-chon",
        h2: "Phản ứng đơn giản và phản ứng lựa chọn",
        blocks: [
          {
            t: "table",
            head: ["Nhiệm vụ", "Não phải làm gì", "Ví dụ"],
            rows: [
              ["**Đơn giản**", "Nhận một tín hiệu và đưa ra một câu trả lời", "Bài test này"],
              ["**Lựa chọn**", "Chọn giữa nhiều câu trả lời: thời gian quyết định tăng theo số lựa chọn (định luật Hick, 1952)", "Mỗi màu một phím"],
              ["**Có nhiễu**", "Thêm việc kìm một phản ứng tự động sai", "[Test Stroop](/test/test-stroop)"],
            ],
          },
        ],
      },
      {
        id: "ket-qua-chinh-xac",
        h2: "Test phản xạ: cách có kết quả chính xác",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Đặt sẵn ngón tay", text: "Trên nút chuột, bàn rê hoặc phím cách." },
              { title: "Giảm tải cho máy", text: "Đóng các thẻ nặng và tắt chế độ tiết kiệm pin trên laptop." },
              { title: "Khởi động", text: "Làm một loạt thử, rồi chỉ tính hai hoặc ba loạt tiếp theo." },
              { title: "So sánh công bằng", text: "Chỉ với kết quả trước đó của chính bạn, trên cùng thiết bị." },
            ],
          },
          {
            t: "callout",
            kind: "note",
            title: "Còn thời gian phản ứng của tài xế?",
            text: "Khi tính quãng đường phanh, người ta thường dùng thời gian phản ứng của tài xế khoảng một giây. Điều này không mâu thuẫn với 250 ms trong bài test: khi lái xe, bạn phải nhận ra một mối nguy bất ngờ, hiểu nó là gì, quyết định phanh và chuyển chân sang bàn đạp. Ở đây bạn chờ một tín hiệu quen thuộc với ngón tay đã sẵn sàng.",
          },
        ],
      },
      {
        id: "luyen-duoc-khong",
        h2: "Phản xạ có luyện được không?",
        blocks: [
          {
            t: "mythFact",
            items: [
              {
                myth: "Ai luyện phản xạ trong một trò chơi sẽ nhanh hơn trong mọi việc.",
                fact: "Người đó giỏi hơn ở nhiệm vụ được luyện. Bằng chứng rằng tiến bộ chuyển sang những kỹ năng thường ngày hoàn toàn khác thì ít hơn nhiều.",
              },
            ],
          },
          {
            t: "p",
            text: "Nền tảng chắc chắn cho phản ứng nhanh là ngủ đủ, vận động đều đặn và ít bị phân tâm hơn. Nếu bạn thích thử thách kiểu này, Brainura có trò chơi “Phản xạ” và 25 trò chơi ngắn khác cho trí nhớ, sự chú ý, tốc độ và logic; độ khó tự điều chỉnh theo bạn.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Thời gian phản ứng bao nhiêu là tốt?",
        a: "Trong test qua trình duyệt như thế này, trung bình dưới 250 ms được xem là nhanh, và nhiều người nằm trong khoảng 250–350 ms. Thiết bị thêm độ trễ riêng, nên con số chủ yếu hữu ích để so sánh kết quả của bạn trên cùng màn hình và chuột.",
      },
      {
        q: "Thời gian phản ứng trung bình của con người là bao nhiêu?",
        a: "Trong nghiên cứu phòng thí nghiệm với thiết bị chuyên dụng, phản ứng thị giác đơn giản ở người trẻ trưởng thành khoảng 190–250 ms, và với âm thanh thường nhanh hơn một chút so với ánh sáng. Khi test qua trình duyệt, giá trị cao hơn vì độ trễ của màn hình và thiết bị nhập.",
      },
      {
        q: "Bài test này có giống kiểm tra phản xạ ở bác sĩ không?",
        a: "Không. Bác sĩ kiểm tra phản xạ thần kinh, ví dụ phản xạ gân gối hay phản xạ Babinski, bằng búa phản xạ; đó là một phần của khám thần kinh. Bài test online này đo thời gian phản ứng có ý thức với tín hiệu thị giác và không nói lên điều gì về sức khỏe của bạn. Nếu có triệu chứng, hãy đi khám bác sĩ.",
      },
      {
        q: "Vì sao phản xạ của tôi chậm hơn trên điện thoại?",
        a: "Màn hình cảm ứng và màn hình điện thoại thêm độ trễ giữa lúc đổi màu và lúc cú chạm được ghi nhận. Giá trị thấp nhất bạn sẽ có trên máy tính, với chuột có dây và màn hình tần số quét cao.",
      },
      {
        q: "Ta có chậm đi theo tuổi không?",
        a: "Tính trung bình thì có. Theo các nghiên cứu lớn, phản ứng đơn giản chậm dần trong suốt tuổi trưởng thành, rõ hơn ở tuổi cao, và khác biệt giữa từng người rất lớn.",
      },
      {
        q: "Nếu tôi nhấp quá sớm thì sao?",
        a: "Lần thử đó không được tính và lượt được làm lại. Khoảng chờ trước màu xanh là ngẫu nhiên (1,5–4,5 giây), nên đoán trước không có ích gì.",
      },
      {
        q: "Vì sao trong điền kinh phản ứng dưới 0,1 giây bị tính là xuất phát sớm?",
        a: "Theo luật điền kinh, phản ứng với tiếng súng xuất phát nhanh hơn 0,100 giây là xuất phát sớm: phản ứng thật với âm thanh được coi là không thể nhanh đến vậy, nên vận động viên bị xem là đã chạy trước tiếng súng.",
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
      title: "Luyện phản xạ mỗi ngày",
      body: "Brainura có trò chơi “Phản xạ” và 25 trò chơi ngắn khác cho trí nhớ, sự chú ý và logic. Năm phút mỗi ngày, không quảng cáo.",
    },
    updated: U,
  },

  // ───────────────────────── Bảng Schulte ─────────────────────────
  {
    key: "schulte-table",
    slug: "bang-schulte",
    name: "Bảng Schulte",
    blurb: "Tìm các số từ 1 đến 25 theo thứ tự. Bài tập kinh điển cho sự chú ý và khả năng tìm kiếm bằng mắt.",
    title: "Bảng Schulte online: luyện tập trung miễn phí",
    description:
      "Bảng Schulte online: tìm các số theo thứ tự, từ 3×3 đến 7×7, và đo thời gian của bạn. Kế hoạch luyện một tuần và bài tập thị giác ngoại vi.",
    h1: "Bảng Schulte online",
    lead:
      "Tìm các số từ 1 đến 25 theo thứ tự, càng nhanh càng tốt: chọn kích thước bảng, chạm “Bắt đầu”, rồi chạm lần lượt từng số. Lỗi được đếm nhưng không dừng đồng hồ.",
    sections: [
      {
        id: "la-gi",
        h2: "Bảng Schulte là gì",
        blocks: [
          {
            t: "stats",
            items: [
              { value: "5×5", label: "bảng kinh điển, từ 1 đến 25" },
              { value: "3×3 – 7×7", label: "kích thước trên trang này" },
              { value: "≈ 5 phút", label: "mỗi ngày là đủ" },
            ],
          },
          {
            t: "p",
            text: "Một lưới ô chứa các số xếp ngẫu nhiên: nhiệm vụ là tìm chúng theo thứ tự từ nhỏ đến lớn. Bảng mang tên bác sĩ tâm thần người Đức Walter Schulte và ban đầu được dùng để quan sát sự chú ý: một người bắt nhịp vào nhiệm vụ nhanh đến đâu, có giữ được nhịp không và khi nào thì mệt.",
          },
          {
            t: "p",
            text: "Ngày nay bảng chủ yếu được dùng để luyện tập: trong các khóa đọc nhanh, mục tiêu là để mắt bắt được nhiều hơn trong một lần nhìn, và nhiều người dùng nó đơn giản như bài khởi động tập trung ngắn trước khi làm việc hay học.",
          },
        ],
      },
      {
        id: "tung-buoc",
        h2: "Cách chơi bảng Schulte, từng bước",
        blocks: [
          {
            t: "steps",
            items: [
              { title: "Chọn kích thước bảng", text: "Để bắt đầu, 3×3 hoặc 4×4 là đủ; bảng kinh điển là 5×5." },
              { title: "Chạm “Bắt đầu”", text: "Các số hiện ra và thời gian bắt đầu chạy." },
              { title: "Chạm theo thứ tự", text: "Bắt đầu từ 1, rồi 2, 3 và cứ thế đến số cuối cùng. Số đã tìm thấy sẽ mờ đi." },
              { title: "Xem kết quả", text: "Ở số cuối cùng đồng hồ dừng và bạn thấy thời gian cùng số lỗi." },
            ],
          },
          {
            t: "callout",
            kind: "tip",
            title: "Ánh nhìn ở giữa",
            text: "Ở bảng có cạnh chẵn (4×4, 6×6), một chấm đỏ nhỏ đánh dấu điểm giữa; ở bảng cạnh lẻ, ô chính giữa là tâm. Giữ ánh nhìn ở đó và tìm số tiếp theo bằng thị giác ngoại vi, thay vì dò từng ô một.",
          },
        ],
      },
      {
        id: "ke-hoach",
        h2: "Luyện thế nào: kế hoạch một tuần đơn giản",
        blocks: [
          {
            t: "table",
            head: ["Ngày", "Làm gì", "Vì sao"],
            rows: [
              ["1–2", "Hai hoặc ba bảng 4×4, không vội", "Tìm nhịp: điểm giữa, ánh nhìn, thứ tự"],
              ["3–4", "Ba bảng 5×5", "Kích thước kinh điển, kỷ lục đầu tiên"],
              ["5", "Một bảng 5×5 và một bảng 6×6", "Kiểm tra tiến bộ không phải ngẫu nhiên"],
              ["6–7", "Ba đến năm bảng 5×5 vào lúc bất kỳ", "So sánh buổi sáng và buổi tối"],
            ],
            note: "Ví dụ, không phải quy tắc: đều đặn quan trọng hơn số bảng.",
          },
          {
            t: "callout",
            kind: "warning",
            title: "Lỗi thường gặp",
            text: "Chạy theo thời gian mà bỏ qua độ chính xác, dán mắt vào từng số thay vì dùng thị giác ngoại vi, và tiếp tục luyện khi mệt đã làm kết quả tệ đi.",
          },
        ],
      },
      {
        id: "thi-giac-ngoai-vi",
        h2: "Luyện tập trung và thị giác ngoại vi để có thời gian tốt hơn",
        blocks: [
          {
            t: "ul",
            items: [
              "**Thả lỏng ánh nhìn.** Nhảy từ ô này sang ô khác thì chậm; ánh nhìn thư thái ở giữa giúp bắt được các số ở rìa.",
              "**Nhìn toàn bộ bảng trước.** Trước khi tìm số 1, lướt mắt qua mọi ô: vài vị trí sẽ tự đọng lại trong đầu.",
              "**Giữ nhịp đều.** Vội vàng dẫn đến sai và đi tìm lại những số đã tìm thấy. Chính xác trước, tốc độ sẽ tự đến.",
              "**Lên bảng lớn hơn khi đã thấy dễ.** Nếu 5×5 đã trơn tru, hãy thử 6×6 và 7×7.",
              "**Dừng khi vẫn đang tiến bộ.** Ba đến năm bảng là đủ; khi thời gian bắt đầu tăng trở lại, đó là dấu hiệu nên dừng.",
            ],
          },
          {
            t: "p",
            text: "Nếu bạn luyện để [đọc nhanh](/bai-viet/doc-nhanh), hãy đọc thêm nghiên cứu nói gì: thị giác ngoại vi có giới hạn mà luyện tập không đẩy đi được.",
          },
        ],
      },
      {
        id: "do-den",
        h2: "Bảng đỏ – đen Gorbov và các biến thể khác",
        blocks: [
          {
            t: "table",
            head: ["Biến thể", "Cách chơi", "Thêm gì"],
            rows: [
              ["**Chữ cái**", "Bảng chữ cái thay cho số", "Một thứ tự mới để tìm"],
              ["**Đảo ngược**", "Từ 25 về 1", "Phá thói quen đếm xuôi"],
              ["**Bảng đỏ – đen** (Gorbov–Schulte)", "Số hai màu: số đen tăng dần, số đỏ giảm dần, xen kẽ nhau", "Chuyển sự chú ý giữa hai nhiệm vụ"],
            ],
          },
          {
            t: "p",
            text: "Bảng đỏ – đen Gorbov được xem là khó hơn nhiều so với bảng Schulte thường: bạn phải giữ hai dãy đếm cùng lúc trong đầu, và đó đã là bài tập cho sự chú ý linh hoạt. Biến thể này hữu ích khi bản kinh điển đã trở nên dễ.",
          },
        ],
      },
      {
        id: "loi-ich",
        h2: "Bài tập này mang lại gì, và không mang lại gì",
        blocks: [
          {
            t: "compare",
            good: {
              title: "Mang lại",
              items: ["Tìm số trong bảng ngày càng nhanh", "Một bài khởi động tập trung ngắn và trung thực", "Cơ hội thấy giấc ngủ và sự mệt mỏi ảnh hưởng đến sự tập trung của bạn ra sao"],
            },
            bad: {
              title: "Không mang lại (theo dữ liệu hiện có)",
              items: ["Đọc nhanh hơn hẳn mà hiểu như cũ", "Sự chú ý tốt hơn trong đời sống thường ngày, ngoài bảng"],
            },
          },
          {
            t: "p",
            text: "Theo tổng quan nghiên cứu về việc đọc, bài tập cho mắt không giúp ta đọc nhanh hơn hẳn mà không mất phần hiểu. Tổng quan về luyện não cũng cho thấy tiến bộ chủ yếu nằm lại ở nhiệm vụ được luyện. Vì vậy hãy xem bảng này là bài tập cho sự chú ý, không phải lối tắt tới đọc nhanh.",
          },
          {
            t: "cta",
            href: "/test/test-stroop",
            title: "Thêm một bài tập cho sự chú ý",
            text: "Test Stroop: chọn màu mực, không phải chữ, và xem thói quen đọc tự động cản trở bạn thế nào.",
            button: "Làm test",
          },
          {
            t: "p",
            text: "Tốc độ thuần túy bạn có thể đo bằng [test phản xạ](/test/test-phan-xa).",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Bảng Schulte là gì?",
        a: "Một bảng vuông (kinh điển là 5×5) chứa các số từ 1 đến 25 theo thứ tự ngẫu nhiên. Bạn phải tìm và chỉ ra chúng theo thứ tự từ nhỏ đến lớn, càng nhanh càng tốt. Bảng được dùng để luyện sự chú ý, khả năng tìm kiếm bằng mắt và thị giác ngoại vi.",
      },
      {
        q: "Bảng Schulte luyện được gì?",
        a: "Chủ yếu là khả năng tìm kiếm bằng mắt và sự chú ý bền bỉ: bạn học cách nhanh chóng tìm đúng số giữa những số giống nhau. Người ta hay nói bảng giúp mở rộng tầm nhìn, nhưng điều đó chưa có bằng chứng thuyết phục. Trung thực hơn là gọi nó là luyện tập cho chính nhiệm vụ này.",
      },
      {
        q: "Thời gian bao nhiêu là tốt với bảng 5×5?",
        a: "Với phiên bản online không có chuẩn chung: thời gian phụ thuộc vào thiết bị, kích thước bảng và cách bạn chạm. Ở những buổi đầu, kết quả thường tiến bộ nhanh, nên hãy nhìn kỷ lục của chính bạn, không phải của người khác.",
      },
      {
        q: "Mỗi ngày nên luyện bao lâu?",
        a: "Vài bảng, khoảng 5 phút mỗi ngày, là đủ. Các buổi ngắn đều đặn hiệu quả hơn một buổi dài, và khi đã mệt thì thời gian không cải thiện nữa.",
      },
      {
        q: "Bảng Schulte có giúp đọc nhanh không?",
        a: "Trong các khóa đọc nhanh, bảng được dùng để mắt bắt được nhiều hơn trong một lần nhìn. Các nhà nghiên cứu về việc đọc thì thận trọng: riêng bảng này không làm bạn đọc nhanh hơn mà vẫn hiểu như cũ. Đây là bài tập cho sự chú ý, không phải lối tắt tới đọc nhanh.",
      },
      {
        q: "Mắt nên di chuyển hay giữ ánh nhìn ở giữa?",
        a: "Lời khuyên kinh điển: giữ ánh nhìn gần điểm giữa và tìm số bằng thị giác ngoại vi. Hãy bắt đầu bằng cách tìm tự do, và khi thời gian của bạn bắt đầu giảm, thử giữ ánh nhìn cố định ở giữa.",
      },
      {
        q: "Bảng đỏ – đen là gì?",
        a: "Một biến thể khó hơn (bảng Gorbov–Schulte) với số hai màu. Bạn lần lượt chỉ các số đen theo thứ tự tăng dần và các số đỏ theo thứ tự giảm dần, nên liên tục chuyển giữa hai nhiệm vụ.",
      },
    ],
    sources: [RAYNER_2016, SIMONS_2016],
    download: {
      title: "Bảng Schulte mỗi ngày, ngay trong túi bạn",
      body: "“Bảng Schulte” trong Brainura khó dần theo từng cấp cùng bạn, thêm 25 trò chơi ngắn khác cho trí nhớ, sự chú ý và logic. Không quảng cáo.",
    },
    updated: U,
  },
];
