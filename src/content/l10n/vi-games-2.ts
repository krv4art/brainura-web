// Trang trò chơi tiếng Việt, phần hai (03.12.2026). Lõi từ khóa — docs/growth/seo/pages/games/<key>.vi.md.
// Xưng “bạn”; tên trò chơi như trong ứng dụng.

import type { LocalizedGame } from "./index";
import { shot, PREMIUM, T } from "./vi-games";

const U = "2026-12-03";

export const VI_GAMES_2: LocalizedGame[] = [
  // ───────────────────────── Khu Phố (Shikaku) ─────────────────────────
  {
    key: "quarters",
    slug: "shikaku",
    name: "Khu Phố",
    blurb: "Câu đố Nhật Bản Shikaku: chia lưới thành các hình chữ nhật theo con số.",
    page: {
      title: "Shikaku: luật chơi câu đố logic Nhật Bản",
      description:
        "Shikaku là câu đố logic Nhật Bản: chia lưới thành các hình chữ nhật có diện tích bằng con số bên trong. Luật chơi, mẹo giải và các cấp độ.",
      h1: "Shikaku: câu đố logic với hình chữ nhật",
      cluster: "Shikaku · câu đố logic · câu đố Nhật Bản",
      lead:
        "Shikaku là câu đố logic Nhật Bản: bạn chia lưới thành các hình chữ nhật sao cho mỗi hình chứa đúng một con số và con số ấy bằng diện tích của hình. Chỉ cần đếm ô, phần còn lại là logic. Trong Brainura trò chơi có tên “Khu Phố”.",
      howToPlay: [
        { title: "Vẽ", text: "Kéo ngón tay trên lưới để vẽ một hình chữ nhật." },
        { title: "Một số mỗi mảnh", text: "Mỗi hình chữ nhật chứa đúng một con số." },
        { title: "Diện tích = con số", text: "Số ô bằng đúng con số đó." },
        { title: "Phủ kín", text: "Phủ kín cả lưới, không hở và không chồng lên nhau. Chạm vào hình chữ nhật để xóa." },
      ],
      sections: [
        {
          id: "hinh-dang",
          h2: "Mỗi con số có thể là những hình chữ nhật nào",
          blocks: [
            {
              t: "table",
              head: ["Con số", "Hình chữ nhật có thể", "Giúp gì"],
              rows: [
                ["1", "1×1", "Luôn là một ô: vẽ ngay"],
                ["4", "1×4, 2×2, 4×1", "Ba hình, thường chỉ một hình vừa"],
                ["5, 7 (số nguyên tố)", "1×5, 5×1 · 1×7, 7×1", "Chỉ là đường thẳng: nhiều nhất hai hướng"],
                ["6", "1×6, 2×3, 3×2, 6×1", "Bốn hình: chờ đến khi các ô bên cạnh rõ ràng"],
              ],
            },
            shot("Khu Phố", "сетка 6×6 с числами, часть прямоугольников уже нарисована"),
          ],
        },
        {
          id: "cach-giai",
          h2: "Cách giải Shikaku",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bắt đầu từ chỗ rõ ràng", text: "Số 1 và các số ở góc hoặc bị kẹp giữa những số khác thường chỉ có một hình khả dĩ." },
                { title: "Nhìn ô trống", text: "Nếu một ô chỉ có thể được phủ bởi hình chữ nhật của một con số, ô đó thuộc về số ấy. Cách này thường gỡ được câu đố bị kẹt." },
                { title: "Tận dụng số nguyên tố", text: "Số 5 hay 7 luôn là đường thẳng: chỉ cần xét nhiều nhất hai hướng." },
                { title: "Kiểm tra sau mỗi bước", text: "Mỗi hình chữ nhật thu hẹp lựa chọn của các hình bên cạnh. Xem số nào giờ đã rõ." },
              ],
            },
          ],
        },
        {
          id: "cau-do-logic",
          h2: "Câu đố logic Nhật Bản: cấp độ và nguồn gốc",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "5×5", label: "lưới đầu tiên, nhiều gợi ý" },
                { value: "10×10", label: "lưới lớn nhất, ít gợi ý hơn" },
                { value: "1", label: "lời giải cho mỗi câu đố, không cần đoán" },
              ],
            },
            {
              t: "p",
              text: "Lưới lớn dần qua 6×6, 7×7 và 8×8 đến 9×9 và 10×10. Câu đố đến từ Nhật Bản, nơi các tạp chí giải đố làm nó nổi tiếng; như các câu đố logic khác cùng dòng, nó được giải mà không cần đoán. Trên thế giới tên của nó là **Shikaku** (“chia thành hình vuông”), trong Brainura là “Khu Phố”. Khác với câu đố mẹo hay đố vui hại não, ở đây không có câu hỏi lừa: chỉ có con số, ô và suy luận.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Luật chơi Shikaku là gì?", a: "Chia lưới thành các hình chữ nhật sao cho mỗi hình chứa đúng một con số và có diện tích bằng con số đó. Mỗi ô chỉ thuộc một hình chữ nhật." },
        { q: "Có phải đoán không?", a: "Không. Mỗi câu đố trong Brainura có đúng một lời giải, tìm ra chỉ bằng logic." },
        { q: "Câu đố logic nào giống Shikaku?", a: "Sudoku và kakuro cùng một họ: câu đố số trên lưới. Sudoku cũng có trong Brainura." },
        { q: "“Khu Phố” có miễn phí không?", a: "Đây là trò chơi Premium, nằm trong gói đăng ký Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Vẽ gương (vẽ đối xứng) ─────────────────────────
  {
    key: "mirror-drawing",
    slug: "ve-doi-xung",
    name: "Vẽ gương",
    blurb: "Vẽ nửa còn lại của hình, đối xứng qua trục.",
    page: {
      title: "Vẽ đối xứng: hoàn thành nửa hình trong gương",
      description:
        "Vẽ đối xứng như một trò chơi tư duy không gian: vẽ nửa phản chiếu của hình, từng ô một. Luật chơi, cấp độ và mẹo vẽ chính xác.",
      h1: "Vẽ đối xứng: hoàn thành bức hình",
      cluster: "vẽ đối xứng · vẽ gương · tư duy không gian",
      lead:
        "Một nửa bức hình nằm trên lưới. Hãy vẽ nửa còn lại: ảnh phản chiếu chính xác qua tấm gương đặt ở trục nét đứt, bằng ngón tay, từng ô một.",
      howToPlay: [
        { title: "Bắt đầu từ trục", text: "Chạm điểm bắt đầu trên đường nét đứt." },
        { title: "Vẽ", text: "Di ngón tay. Đường vẫn thẳng, và khi bạn rẽ, một góc được ghi lại." },
        { title: "Sửa cẩn thận", text: "Nếu bạn đi ngược lên đường của mình, đường đó bị xóa, nhưng mỗi góc bị xóa làm giảm độ chính xác." },
        { title: "Đích", text: "Đến vòng tròn cuối và xem nửa hình của bạn chính xác đến đâu." },
      ],
      sections: [
        {
          id: "vi-sao-kho",
          h2: "Vì sao vẽ đối xứng khó hơn vẻ ngoài",
          blocks: [
            {
              t: "p",
              text: "Gương đảo trái và phải, còn trên và dưới vẫn giữ nguyên. Tay muốn chép hình y như cũ, nên mỗi lần rẽ là một quyết định nhỏ: về phía trục hay ra xa? Đường càng xa trục, khoảng cách càng dễ lệch: sai một ô ở góc đầu tiên sẽ kéo theo đến tận cuối.",
            },
            {
              t: "table",
              head: ["Cấp", "Thấy gì khi vẽ"],
              rows: [
                ["1–10", "Đường đúng, như một vệt mờ"],
                ["11+", "Không có gì: bạn vẽ không gợi ý, lời giải hiện ra ở cuối"],
                ["Cao hơn", "Nhiều góc hơn và nhiều mảnh hình tách rời hơn"],
              ],
            },
            shot("Vẽ gương", "половина картинки на сетке, пунктирная ось, частично нарисованная вторая половина"),
          ],
        },
        {
          id: "doi-xung",
          h2: "Vẽ gương trên lưới: luật trong ba dòng",
          blocks: [
            {
              t: "p",
              text: "Đối xứng gương có ở khắp nơi: trên cánh bướm, trên nhiều mặt tiền nhà, trên chiếc lá, trên chính khuôn mặt ta vốn không bao giờ đối xứng hoàn hảo. Vì thấy nó liên tục, ta tưởng bắt chước nó thật dễ. Não nhận ra hình đối xứng ngay lập tức, nhưng dựng nó từng điểm một lại là chuyện khác: não phải đo khoảng cách và đảo hướng trong đầu. Vì vậy đây là bài tập tốt cho tư duy không gian, và khác với phiếu bài tập gấp giấy cho học sinh.",
            },
            {
              t: "table",
              head: ["Ở hình mẫu", "Ở nửa bạn vẽ"],
              rows: [
                ["Hai ô bên trái trục", "Hai ô bên phải trục"],
                ["Đường lên phía trên bên phải", "Đường lên phía trên bên trái"],
                ["Góc ở phía trên", "Góc ở cùng độ cao"],
              ],
              note: "Khoảng cách tới trục giữ nguyên, hướng ngang đảo ngược, độ cao không đổi.",
            },
          ],
        },
        {
          id: "meo",
          h2: "Cách vẽ nửa còn lại thật chính xác",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Dò bằng mắt trước", text: "Một lần lướt mắt dọc hình mẫu trước khi bắt đầu tiết kiệm rất nhiều lần xóa." },
                { title: "Đếm ô, đừng ước chừng", text: "Mỗi góc phản chiếu cách trục đúng bằng góc gốc." },
                { title: "Từ góc đến góc", text: "Tìm góc tiếp theo ở hình mẫu, phản chiếu vị trí của nó, rồi mới kéo đường." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Không phải bài test vẽ gương trong phòng thí nghiệm",
              text: "Trong bài tập kinh điển ở phòng thí nghiệm, bạn đồ theo một hình trong khi chỉ thấy tay mình qua gương. Ở đây bạn thấy tay như bình thường, và tự vẽ nửa phản chiếu.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Vẽ đối xứng rèn luyện điều gì?", a: "Tư duy không gian: giữ một hình trong đầu và lật nó. Một bài tập thú vị cho khả năng đó; những lời hứa về lợi ích lớn cho não không được nghiên cứu ủng hộ." },
        { q: "Có giống vẽ bằng hai tay cùng lúc không?", a: "Không. Vẽ bằng hai tay cùng lúc luyện sự phối hợp: cho việc đó Brainura có trò “Vẽ đồng bộ”. Ở đây một tay vẽ nửa phản chiếu." },
        { q: "Đây có phải bài test vẽ gương không?", a: "Không. Trong bài test kinh điển, bạn đồ theo hình trong khi nhìn tay qua gương. Ở đây bạn thấy tay như bình thường và tự vẽ nửa phản chiếu." },
        { q: "Trò chơi có miễn phí không?", a: "Đây là trò chơi Premium, nằm trong gói đăng ký Premium." },
      ],
      updated: U,
    },
  },
  // ───────────────────────── Đoán cảm xúc (biểu cảm khuôn mặt) ─────────────────────────
  {
    key: "read-the-face",
    slug: "bieu-cam-khuon-mat",
    name: "Đoán cảm xúc",
    blurb: "Gọi tên cảm xúc trên khuôn mặt, từ nụ cười tươi đến thoáng khinh thường.",
    page: {
      title: "Biểu cảm khuôn mặt: trò chơi nhận diện cảm xúc",
      description:
        "“Đoán cảm xúc”: nhận ra cảm xúc qua biểu cảm khuôn mặt, từ nụ cười đến sự khinh thường, và phân biệt các nét giống nhau. Mẹo và cách trò chơi vận hành.",
      h1: "Biểu cảm khuôn mặt: đọc cảm xúc trên gương mặt",
      cluster: "biểu cảm khuôn mặt · nhận diện cảm xúc · vi biểu cảm",
      lead:
        "Biểu cảm khuôn mặt là chuyển động của các cơ mặt cho thấy cảm xúc. Ý tưởng rất đơn giản: một khuôn mặt hiện ra và bạn gọi tên cảm xúc trên đó. Ở cấp cao nét mặt tinh tế hơn, chỉ thoáng qua, hoặc chỉ thấy đôi mắt. Như vậy bạn luyện đọc cảm xúc trên gương mặt qua những lượt ngắn.",
      howToPlay: [
        { title: "Nhìn", text: "Một khuôn mặt hiện ra. Chạm vào cảm xúc mà nó thể hiện." },
        { title: "Trả lời nhanh", text: "Trả lời càng nhanh, mỗi khuôn mặt càng nhiều điểm." },
        { title: "Học từ lỗi sai", text: "Sai? Khuôn mặt hiện lại với nét đầy đủ và tên đúng nhấp nháy." },
        { title: "Tiếp tục", text: "Cảm xúc tinh tế hơn, các đáp án giống nhau hơn. Về sau khuôn mặt chỉ lóe lên, đôi khi chỉ thấy đôi mắt." },
      ],
      sections: [
        {
          id: "nhan-dien",
          h2: "Nhận diện cảm xúc: phân biệt biểu cảm khuôn mặt",
          blocks: [
            {
              t: "table",
              caption: "Cần chú ý điều gì",
              head: ["Cảm xúc", "Dấu hiệu"],
              rows: [
                ["**Vui** (thật lòng)", "Má nâng lên, xuất hiện nếp nhăn cười quanh mắt. Nụ cười xã giao thường chỉ ở miệng."],
                ["**Ngạc nhiên**", "Lông mày nhướng cong, mắt mở to, hàm hạ xuống."],
                ["**Sợ hãi**", "Mắt cũng mở to, nhưng lông mày nhíu lại gần nhau, môi kéo sang hai bên."],
                ["**Giận dữ**", "Lông mày hạ xuống và cau lại, môi mím chặt."],
                ["**Ghê tởm**", "Mũi nhăn lại, môi trên nhếch lên."],
                ["**Khinh thường**", "Chỉ ở một bên: một khóe miệng căng ra và nhếch lên."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Sợ hãi hay ngạc nhiên?",
              text: "Cả hai đều mở to mắt. Hãy nhìn lông mày: cong là ngạc nhiên, nhíu lại là sợ hãi.",
            },
            shot("Đoán cảm xúc", "нарисованное лицо сверху и кнопки с названиями эмоций снизу"),
          ],
        },
        {
          id: "khuon-mat",
          h2: "Khuôn mặt do mã vẽ ra: được tạo thế nào",
          blocks: [
            {
              t: "p",
              text: "Các khuôn mặt do chính ứng dụng vẽ, xuất phát từ chuyển động cơ tạo nên từng nét mặt, theo **Facial Action Coding System (FACS)** mà các nhà nghiên cứu sử dụng. Nhờ vậy trò chơi có thể điều chỉnh chính xác độ mạnh của một nét mặt và cho thấy cùng một cảm xúc trên những gương mặt khác tuổi, khác dáng vẻ.",
            },
            {
              t: "stats",
              items: [
                { value: "7", label: "cảm xúc: sáu cảm xúc kinh điển và sự khinh thường" },
                { value: "1", label: "trong số đó chỉ hiện ở một bên mặt" },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Còn vi biểu cảm thì sao?",
              text: "Những nét mặt lóe lên rất nhanh ở cấp cao gợi nhớ đến cái gọi là vi biểu cảm. Nhưng đây là bài tập quan sát khuôn mặt, không phải “máy phát hiện nói dối”: từ nét mặt không thể khẳng định ai đó đang nói dối.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Nhận diện cảm xúc có học được không?", a: "Khi luyện tập, người ta nhận ra nét mặt nhanh và chính xác hơn trong những nhiệm vụ như thế này. Trong cuộc trò chuyện thật, hoàn cảnh, giọng nói và dáng điệu cũng góp phần: hãy xem trò chơi là bài tập chú ý, không phải bài kiểm tra sự đồng cảm." },
        { q: "Trò chơi có những cảm xúc nào?", a: "Vui, buồn, giận dữ, sợ hãi, ngạc nhiên, ghê tởm và khinh thường, ở nhiều mức độ khác nhau." },
        { q: "Đây có phải bài test trí tuệ cảm xúc (EQ) không?", a: "Không. Bài test trí tuệ cảm xúc là bảng câu hỏi về hành vi và các mối quan hệ. “Đoán cảm xúc” là trò chơi nhận ra nét mặt." },
        { q: "Trò chơi có miễn phí không?", a: "Đây là trò chơi Premium, nằm trong gói đăng ký Premium. Premium còn có “Đọc cảm xúc”, một trò nhanh hơn với các nét mặt dễ chịu và khó chịu." },
      ],
      sources: [
        {
          text: "Ekman, P., & Friesen, W. V. (1978). Facial Action Coding System: A technique for the measurement of facial movement. Consulting Psychologists Press.",
        },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Dò theo đường ─────────────────────────
  {
    key: "line-tracing",
    slug: "do-theo-duong",
    name: "Dò theo đường",
    blurb: "Dõi theo một đường bằng mắt giữa mớ đường rối và tìm ra điểm cuối.",
    page: {
      title: "Dò theo đường: bài tập tri giác thị giác",
      description:
        "“Dò theo đường”: chỉ bằng mắt, dõi theo một đường giữa mớ đường rối và tìm điểm cuối của nó. Bài tập tri giác thị giác cho người lớn.",
      h1: "Dò theo đường bằng mắt",
      cluster: "dò theo đường · dõi theo đường · tri giác thị giác",
      lead:
        "Bên trái là các con số, bên phải là các chữ cái, ở giữa là một mớ đường cắt nhau. Hãy dõi theo một đường chỉ bằng mắt và chạm vào chữ cái nơi nó kết thúc. Đây không phải phiếu bài tập mẫu giáo: hàng chục chỗ giao nhau và một chiếc đồng hồ.",
      howToPlay: [
        { title: "Tìm điểm đầu", text: "Dưới mớ đường hiện ra một con số. Tìm đường của nó ở bên trái." },
        { title: "Dõi bằng mắt", text: "Theo đường đó qua từng chỗ giao, không dùng ngón tay." },
        { title: "Chạm điểm cuối", text: "Chạm vào chữ cái nơi đường kết thúc." },
        { title: "Tiếp tục", text: "Ở cấp cao, số đường, chỗ giao và vòng xoắn tăng lên." },
      ],
      sections: [
        {
          id: "nguon-goc",
          h2: "Ý tưởng từ đâu ra",
          blocks: [
            {
              t: "p",
              text: "Trò chơi dựa trên nhiệm vụ trong **Groffman Visual Tracing Test**, được biết đến từ nghiên cứu về tri giác thị giác và sự chú ý: bạn phải dõi theo một đường bằng mắt trong một mớ rối, không có ngón tay hỗ trợ. Mắt phải bám một lối trong khi hàng chục lối khác cố kéo nó đi.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Thử trên giấy",
              text: "Vẽ năm đường dài uốn lượn và cắt nhau càng nhiều càng tốt, ghi số bên trái và chữ bên phải, rồi nhờ ai đó chỉ bằng mắt nói đường 3 kết thúc ở đâu. Sau đó đổi vai. Bạn sẽ nhanh chóng thấy chỗ giao góc nhọn là khó nhất: trong trò chơi, lỗi cũng xảy ra nhiều nhất ở đó. Bạn cũng sẽ nhận ra rằng mắt thích “nhảy” sang đường thẳng hơn, mượt hơn, kể cả khi đường của bạn rẽ gắt. Não đoán trước hướng đi dựa trên đoạn vừa thấy, và đoán này thường đúng, nên ta ít khi để ý. Chỉ khi các đường đan dày, phỏng đoán ấy mới đưa ánh mắt lạc lối. Vì vậy ở cấp cao, các đường được vẽ với nhiều khúc quanh và chỗ giao gần nhau hơn: không còn đoán được, chỉ còn cách dõi theo thật chậm.",
            },
            shot("Dò theo đường", "клубок пересекающихся линий, цифры слева и буквы справа"),
          ],
        },
        {
          id: "meo",
          h2: "Dò theo đường: làm sao không lạc lối",
          blocks: [
            {
              t: "ul",
              items: [
                "**Chậm lại ở chỗ giao.** Lỗi xảy ra nhiều nhất ở nơi hai đường gặp nhau theo góc nhọn. Trước khi đi tiếp, xem đường đi về hướng nào.",
                "**Không dùng tay.** Với ngón tay thì dễ hơn, và chính vì thế trò chơi này là về đôi mắt.",
                "**Mất dấu? Làm lại từ đầu.** Quay về điểm xuất phát thay vì đoán giữa mớ rối.",
              ],
            },
            {
              t: "cta",
              href: T.schulte,
              title: "Thêm một bài tập dành cho mắt",
              text: "Bảng Schulte: tìm các số từ 1 đến 25 theo thứ tự, bằng thị giác ngoại vi.",
              button: "Thử online",
            },
          ],
        },
      ],
      faq: [
        { q: "Trò chơi rèn luyện điều gì?", a: "Dõi theo một đường giữa các yếu tố gây nhiễu cần chuyển động mắt bám theo và sự chú ý chọn lọc. Như mọi trò luyện não, bạn chủ yếu giỏi lên ở chính trò chơi." },
        { q: "Vì sao không được dò bằng ngón tay?", a: "Với ngón tay dễ hơn nhiều: ngón tay giữ vị trí trong khi ánh mắt lạc đi. Mục tiêu là chỉ ánh mắt giữ lối." },
        { q: "Đây có phải bài tập tri giác thị giác cho trẻ em không?", a: "Phiếu bài tập tri giác thị giác cho trẻ mẫu giáo luyện điều khác. Trò chơi này dành cho người lớn: hàng chục đường cắt nhau, vòng xoắn và đồng hồ." },
        { q: "Trò chơi có miễn phí không?", a: "Có, đây là một trong các trò chơi miễn phí của Brainura, không có quảng cáo." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Mathmoji (câu đố toán hình ảnh) ─────────────────────────
  {
    key: "mathmoji",
    slug: "cau-do-toan-hinh-anh",
    name: "Mathmoji",
    blurb: "Phép tính bằng hình: tìm giá trị của từng biểu tượng và giải dòng cuối.",
    page: {
      title: "Câu đố toán hình ảnh: đố vui với emoji",
      description:
        "Câu đố toán hình ảnh cho người lớn: tìm con số đằng sau mỗi biểu tượng và giải phép tính cuối. Ví dụ có lời giải và những cái bẫy.",
      h1: "Câu đố toán hình ảnh: trò chơi “Mathmoji”",
      cluster: "câu đố toán hình ảnh · câu đố tính toán bằng hình ảnh · đố vui toán học",
      lead:
        "Vài phép tính mà biểu tượng thay cho con số. Tìm giá trị của từng hình và giải dòng cuối cùng. Những câu đố bằng hình như thế lan truyền trên mạng xã hội; trong Brainura trò chơi có tên “Mathmoji”.",
      howToPlay: [
        { title: "Nhìn", text: "Mỗi biểu tượng tương ứng một con số nhất định." },
        { title: "Từng bước", text: "Bắt đầu từ phép tính chỉ có một ẩn, rồi thế vào." },
        { title: "Trả lời", text: "Giải dòng cuối và chọn đáp án đúng." },
      ],
      sections: [
        {
          id: "vi-du",
          h2: "Câu đố tính toán bằng hình ảnh: ví dụ có đáp án",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "🍎 + 🍎 + 🍎 = 30", text: "Chỉ có một loại biểu tượng, nên một quả táo bằng **10**." },
                { title: "🍎 + 🍌 + 🍌 = 18", text: "10 + hai quả chuối = 18, vậy một quả chuối bằng **4**." },
                { title: "🍌 × 🍎 = ?", text: "4 × 10 = **40**." },
              ],
            },
            shot("Mathmoji", "три строки уравнений из иконок и варианты ответа"),
          ],
        },
        {
          id: "phuong-phap",
          h2: "Giải câu đố toán hình ảnh trong bốn bước",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Tìm dòng đơn giản nhất", text: "Dòng chỉ có một loại biểu tượng, hoặc hai mà một loại bạn đã biết." },
                { title: "Ghi lại giá trị", text: "Trong đầu hoặc trên giấy: 🍎 = 10. Đừng dựa vào cảm giác." },
                { title: "Thế vào", text: "Đưa giá trị tìm được vào các dòng khác: mỗi dòng bớt đi một ẩn." },
                { title: "Đọc lại dòng cuối", text: "Kiểm tra biểu tượng, số lượng và câu hỏi trước khi chọn." },
              ],
            },
            {
              t: "p",
              text: "Đây chính là phương pháp giải hệ phương trình ở trường, chỉ khác là thay cho x và y là trái cây và con vật. Ai đi từng bước sẽ ít sai hơn hẳn người đoán chỉ sau một cái liếc.",
            },
          ],
        },
        {
          id: "bay",
          h2: "Cách tránh bẫy",
          blocks: [
            {
              t: "p",
              text: "Các đáp án sai không ngẫu nhiên: chúng đến từ những lỗi điển hình. Đáp án nào trông quá dễ thì đáng kiểm tra lại:",
            },
            {
              t: "ul",
              items: [
                "**nhầm dấu**: đọc + thành −;",
                "**quên thừa số**: một biểu tượng được tính một lần thay vì hai;",
                "đáp án **hơn một hoặc kém một**;",
                "**đổi chỗ giá trị** của hai biểu tượng.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              text: "Ở một số câu đố, câu hỏi bị đảo: cần tìm giá trị của một biểu tượng hoặc biểu tượng còn thiếu trong phép tính. Hãy đọc kỹ đề hỏi gì rồi hãy tính.",
            },
          ],
        },
        {
          id: "mang-xa-hoi",
          h2: "Vì sao những câu đố này lan truyền mạnh",
          blocks: [
            {
              t: "p",
              text: "Phép tính bằng hình trông như trò đùa, nhưng thật ra là đại số: mỗi biểu tượng là một biến, và cách giải là phép thế quen thuộc ở trường. Hình đơn giản và dòng cuối hiểm hóc: vì thế người ta chia sẻ và tranh cãi về đáp án. Thành công của chúng còn một bí mật nữa: cái nhìn đầu tiên cho một đáp án tưởng hiển nhiên, trong khi đáp án đúng cần mười giây chú ý. Khoảng cách giữa hai điều đó làm trò đố vui toán học này hấp dẫn: nó không đòi hỏi năng khiếu tính toán, mà cần kiên nhẫn đọc hết từng dòng và kiểm tra từng biểu tượng trước khi trả lời.",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Tôi có cần giỏi toán không?", a: "Không cần. Phép tính đơn giản, cái khó nằm ở việc đọc cẩn thận và suy nghĩ từng bước." },
        { q: "Đây có phải câu đố cho trẻ em không?", a: "Các cấp đầu ai cũng giải được, nhưng sau đó là những câu hiểm hơn cho người lớn: bẫy giữa các đáp án và câu hỏi đảo ngược." },
        { q: "“Mathmoji” có miễn phí không?", a: "Đây là trò chơi Premium, nằm trong gói đăng ký Premium." },
      ],
      updated: U,
    },
  },
  // ───────────────────────── Rắn săn số ─────────────────────────
  {
    key: "math-snake",
    slug: "ran-san-so",
    name: "Rắn săn số",
    blurb: "Lái rắn tới kết quả đúng: ăn nhầm một số là thua.",
    page: {
      title: "Rắn săn số: game rắn săn mồi kèm phép tính",
      description:
        "“Rắn săn số” là game con rắn có phép tính: lái rắn tới kết quả đúng, ăn nhầm một số là hết ván. Luật chơi và mẹo đạt điểm cao.",
      h1: "Rắn săn số: chú rắn biết làm toán",
      cluster: "Rắn săn số · rắn săn mồi · game con rắn",
      lead:
        "Đây là trò chơi rắn kinh điển với một điểm mới: phía trên sân hiện ra một phép tính, và rắn phải ăn đúng kết quả. Nếu rắn cắn nhầm số, ván chơi kết thúc.",
      howToPlay: [
        { title: "Tính", text: "Giải phép tính trong bong bóng." },
        { title: "Lái", text: "Bằng các phím mũi tên, lái rắn tới kết quả đúng." },
        { title: "Không được sai", text: "Một số sai kết thúc ván chơi ngay lập tức." },
        { title: "Lớn lên", text: "Mỗi câu trả lời đúng mang đến phép tính mới và một chú rắn dài hơn. Ra khỏi mép sân, rắn hiện ra ở phía đối diện, nhưng không được cắn vào đuôi mình." },
      ],
      sections: [
        {
          id: "hai-nhiem-vu",
          h2: "Rắn săn mồi: hai nhiệm vụ cùng lúc",
          blocks: [
            {
              t: "p",
              text: "Trò chơi buộc bạn vừa tính vừa lên lộ trình cùng một lúc. Không có thời gian dừng lại suy nghĩ: rắn luôn di chuyển, nên phải tìm ra đáp án trong khi đang lái. Càng về sau, phép tính càng khó, rắn càng nhanh và càng dài.",
            },
            {
              t: "p",
              text: "Vì vậy ở đây thứ hay hỏng hơn là lộ trình, không phải phép tính: trong lúc tìm kết quả, bạn phải biết đầu và đuôi ở đâu, và lối nào còn trống dẫn tới con số đúng. Tính nhẩm và lập kế hoạch giành nhau cùng một sự chú ý. Ở cấp đầu, phép tính là phép cộng đơn giản và rắn đi chậm, nên còn thời gian nhìn toàn sân. Cấp càng cao, phép trừ và phép nhân xuất hiện, các số đáp án gần nhau hơn, và thân rắn chiếm ngày càng nhiều chỗ. Lúc đó điều quyết định là bạn thấy lộ trình sớm đến đâu: ai tính trước hai khúc rẽ hiếm khi bị kẹt ở góc.",
            },
            {
              t: "compare",
              good: { title: "Vẫn sửa được", items: ["Một khúc rẽ sai", "Một đường vòng xa", "Đi xuyên qua mép sân"] },
              bad: { title: "Hết ván", items: ["Ăn nhầm số sai", "Cắn vào đuôi mình"] },
            },
            shot("Game con rắn có phép tính trong Brainura", "змейка на поле, пример в облачке и несколько чисел-ответов"),
          ],
        },
        {
          id: "meo",
          h2: "Mẹo để đạt điểm cao hơn",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Tính trước, lái sau", text: "Một khúc rẽ sai còn sửa được, một con số sai thì không." },
                { title: "Tận dụng mép sân", text: "Ra ở một phía và vào lại từ phía đối diện thường là đường ngắn nhất." },
                { title: "Để ý cái đuôi", text: "Khi rắn dài ra, hãy rẽ sao cho vẫn còn chỗ cho phép tính tiếp theo." },
              ],
            },
            {
              t: "callout",
              kind: "note",
              title: "Trò chơi Premium",
              text: "Trò chơi Premium nằm trong gói đăng ký Premium. Một khởi đầu tốt là “Toán nhanh”, bài luyện tính nhẩm miễn phí, một trong các trò chơi toán học của Brainura.",
            },
          ],
        },
      ],
      faq: [
        { q: "Có những phép tính nào?", a: "Các phép tính nhẩm nhanh, khó dần theo diễn biến ván chơi." },
        { q: "Khác gì game con rắn thông thường?", a: "Cách điều khiển giống nhau, nhưng chỉ có một “mồi” đúng: kết quả chính xác của phép tính. Bất kỳ số nào khác cũng kết thúc ván, nên hãy tính trước rồi mới lái." },
        { q: "Trò chơi có miễn phí không?", a: "Đây là trò chơi Premium, nằm trong gói đăng ký Premium. Lựa chọn miễn phí là “Toán nhanh”." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Đọc gương (chữ ngược) ─────────────────────────
  {
    key: "mirror-reading",
    slug: "chu-nguoc",
    name: "Đọc gương",
    blurb: "Đọc một đoạn văn viết ngược như trong gương và trả lời một câu hỏi.",
    page: {
      title: "Chữ ngược: cách đọc chữ trong gương nhanh hơn",
      description:
        "Đoạn văn ngắn viết bằng chữ ngược như trong gương, rồi một câu hỏi. Vì sao khó đọc, cách đọc nhanh hơn và câu chuyện về Leonardo da Vinci.",
      h1: "Chữ ngược: đọc văn bản trong gương",
      cluster: "chữ ngược · chữ ngược trong gương · đọc chữ ngược",
      lead:
        "Một đoạn văn ngắn được viết bằng chữ ngược, như thể bạn nhìn nó trong gương. Đọc trước khi hết giờ và trả lời một câu hỏi. Trò chơi có một người anh em, “Đọc ngược”, nơi văn bản bị lật trên xuống dưới.",
      howToPlay: [
        { title: "Đọc", text: "Đọc kỹ đoạn văn trong gương. Thời gian tùy theo cấp." },
        { title: "Trả lời", text: "Trả lời một câu hỏi về điều bạn vừa đọc." },
        { title: "Tiếp tục", text: "Ở cấp cao, vài từ mờ đi, các chữ sát vào nhau, văn bản bị nghiêng." },
      ],
      sections: [
        {
          id: "vi-sao-kho",
          h2: "Vì sao chữ ngược khó đọc",
          blocks: [
            { t: "p", text: "Người đọc thạo nhận ra cả một từ chỉ trong một cái nhìn. Khi văn bản bị lật như trong gương, lối tắt đó biến mất:" },
            {
              t: "ul",
              items: [
                "những chữ như **b**, **d**, **p** và **q** biến thành chữ khác, còn chữ đối xứng như **A**, **M**, **O** giữ nguyên và gây nhầm lẫn;",
                "dấu thanh và dấu phụ cũng bị lật: dấu sắc trông như dấu huyền;",
                "hình dạng quen thuộc của từ biến mất, và mắt phải đi từ phải sang trái.",
              ],
            },
            {
              t: "p",
              text: "Vì thế lúc đầu đọc chữ trong gương rất chậm, cũng như đọc lộn ngược: bạn đọc gần như từng chữ cái và nhanh dần khi hình dạng phản chiếu trở nên quen mắt. Vì sau đoạn văn có câu hỏi, đánh vần thôi không đủ: bạn phải nắm được nội dung trong khi sự chú ý dồn vào từng chữ.",
            },
            {
              t: "callout",
              kind: "tip",
              title: "Thử không cần ứng dụng",
              text: "Viết tên bạn lên tờ giấy, giơ lên với mặt chữ hướng ra cửa sổ hoặc trước gương, rồi đọc to hình phản chiếu. Sau đó làm tương tự với một câu dài hơn. Từ đầu tiên thường khó; sau vài giây mắt bắt đầu nhận ra chữ lật: đó chính là điều trò chơi luyện, chỉ là ở nhà.",
            },
            shot("Đọc gương", "абзац зеркального текста на экране"),
          ],
        },
        {
          id: "leonardo",
          h2: "Chữ ngược trong gương: từ Leonardo da Vinci đến trò chơi này",
          blocks: [
            {
              t: "p",
              text: "Bậc thầy viết chữ ngược nổi tiếng nhất là Leonardo da Vinci: ông viết kín các cuốn sổ tay bằng lối chữ phản chiếu, từ phải sang trái.",
            },
            {
              t: "table",
              head: ["Trò chơi", "Văn bản bị lật thế nào", "Truy cập"],
              rows: [
                ["**Đọc ngược**", "Lật trên xuống dưới", "Miễn phí"],
                ["**Trò chơi này**", "Như trong gương, trái – phải", "Premium"],
              ],
            },
            {
              t: "callout",
              kind: "note",
              text: "Ở trẻ đang tập viết, chữ bị ngược và viết kiểu gương thường gặp và thường tự hết. Nếu có điều gì khiến bạn lo, hãy trao đổi với chuyên gia (giáo viên, chuyên gia ngôn ngữ trị liệu hoặc bác sĩ): trò chơi này không đánh giá được việc đó.",
            },
          ],
        },
        {
          id: "meo",
          h2: "Cách đọc văn bản trong gương nhanh hơn",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bắt đầu từ bên phải", text: "Tìm đầu dòng và đọc theo cụm hai, ba từ." },
                { title: "Dựa vào ý nghĩa", text: "Khi chủ đề đã rõ, nhiều từ có thể đoán từ vài chữ cái đầu." },
                { title: "Đừng quay lại", text: "Cứ đọc tiếp: câu hỏi hỏi về ý chính, không phải từng từ." },
              ],
            },
            {
              t: "cta",
              href: "/bai-viet/doc-nhanh",
              title: "Còn đọc bình thường thì sao?",
              text: "Nghiên cứu nói gì về đọc nhanh và cách thật sự đọc nhanh hơn mà không mất nội dung.",
              button: "Đọc bài viết",
            },
          ],
        },
      ],
      faq: [
        { q: "Luyện đọc chữ ngược có ích gì không?", a: "Đây là cách thú vị để làm một kỹ năng đã tự động trở nên khó trở lại, và khi luyện tập bạn đọc nhanh hơn. Không có bằng chứng rằng nó cải thiện khả năng đọc hay tư duy nói chung: hãy xem nó là một thử thách." },
        { q: "Khác gì viết chữ ngược?", a: "Đó là hai mặt của cùng một điều: khi viết chữ ngược, bạn viết chữ bị lật, như Leonardo; ở đây bạn đọc văn bản như thế." },
        { q: "Có giống đọc từ từ cuối lên không?", a: "Gần giống. Đọc từ cuối lên thường nghĩa là từ được viết bắt đầu từ chữ cái cuối; ở đây cả văn bản như trong gương, nên chính các chữ cái cũng bị lật." },
        { q: "Các trò chơi đọc có miễn phí không?", a: "“Đọc ngược” miễn phí, trò chơi này thuộc Premium." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Trắc nghiệm Bourdon ─────────────────────────
  {
    key: "bourdon-test",
    slug: "test-bourdon",
    name: "Trắc nghiệm Bourdon",
    blurb: "Bài test gạch xóa Bourdon dưới dạng trò chơi: tìm và đếm mọi mục tiêu trong bảng.",
    page: {
      title: "Test Bourdon: kiểm tra khả năng tập trung",
      description:
        "Test Bourdon dưới dạng trò chơi: đếm chữ cái, chữ số, mặt xúc xắc hay chòm sao. Nguồn gốc, bài test gạch xóa và mẹo để không đếm sai.",
      h1: "Test Bourdon: bài test chú ý kinh điển thành trò chơi",
      cluster: "test Bourdon · kiểm tra khả năng tập trung · bài test chú ý",
      lead:
        "Test Bourdon dưới dạng trò chơi: trong Brainura bạn nhận một bảng đầy ký hiệu và một mục tiêu. Rà soát cả bảng thật kỹ, đếm mọi lần mục tiêu xuất hiện và chọn con số đúng trước khi hết giờ.",
      howToPlay: [
        { title: "Xem mục tiêu", text: "Phía trên bảng hiện một chữ cái, chữ số, mặt xúc xắc hoặc chòm sao." },
        { title: "Tìm và đếm", text: "Đếm mọi lần mục tiêu xuất hiện trong bảng." },
        { title: "Chọn con số", text: "Chọn tổng đúng trong các đáp án." },
        { title: "Kịp giờ", text: "Trả lời trước khi hết giờ. Ở cấp cao bảng dày hơn và ký hiệu giống nhau hơn." },
      ],
      sections: [
        {
          id: "che-do",
          h2: "Bốn chế độ",
          blocks: [
            {
              t: "table",
              head: ["Chế độ", "Đếm gì", "Khó ở đâu"],
              rows: [
                ["**Chữ cái**", "Chữ cái mục tiêu", "Các chữ cái giống nhau"],
                ["**Chữ số**", "Chữ số mục tiêu", "Các chữ số giống nhau, như 6 và 9"],
                ["**Xúc xắc**", "Một mặt xúc xắc", "Phân biệt năm và sáu chấm chỉ trong một cái nhìn"],
                ["**Chòm sao**", "Một kiểu sắp xếp sao", "Hình mẫu, không phải ký hiệu"],
              ],
            },
            shot("Trắc nghiệm Bourdon", "сетка символов, цель сверху и варианты ответа"),
          ],
        },
        {
          id: "la-gi",
          h2: "Test Bourdon là gì",
          blocks: [
            {
              t: "p",
              text: "Bài tập này bắt nguồn từ nhà tâm lý học người Pháp **Benjamin Bourdon**, người cuối thế kỷ 19 đã mô tả nhiệm vụ gạch xóa chữ cái. Biến thể của nó, **bài test gạch xóa** (cancellation test), vẫn được dùng trong tâm lý học để xem sự chú ý của một người bền bỉ và chọn lọc đến đâu: rà soát toàn bộ tài liệu đều đặn ra sao mà không bỏ sót mục tiêu hay đếm trùng.",
            },
            {
              t: "callout",
              kind: "note",
              title: "Trò chơi, không phải đánh giá",
              text: "Trong tay nhà tâm lý học, đây là công cụ đo với quy trình chặt chẽ và chuẩn mực. Ở đây là trò chơi luyện tập cho người lớn: là một bài kiểm tra, kết quả không có ý nghĩa gì, và rối loạn chú ý chỉ chuyên gia như nhà tâm lý học hoặc bác sĩ mới đánh giá được.",
            },
          ],
        },
        {
          id: "ho-bai-tap",
          h2: "Bài test gạch xóa: một họ bài tập",
          blocks: [
            {
              t: "p",
              text: "Sau Bourdon ra đời nhiều bài tập tương tự. Tất cả có cùng cấu trúc: nhiều tài liệu phải rà soát, ít mục tiêu giữa các ký hiệu giống nhau, và thời gian vẫn chạy.",
            },
            {
              t: "table",
              head: ["Bài tập", "Tìm gì"],
              rows: [
                ["**Gạch xóa chữ cái**", "Một hoặc hai chữ cái trong các dòng chữ in"],
                ["**Test d2**", "Chữ d có hai gạch nhỏ, giữa những chữ d và p có số gạch khác"],
                ["**Trò chơi này**", "Chữ cái, chữ số, mặt xúc xắc hoặc chòm sao, được đếm chứ không gạch"],
              ],
              note: "Trong tâm lý học, các bài tập này làm theo quy tắc nghiêm ngặt; trong trò chơi chỉ để luyện tập.",
            },
          ],
        },
        {
          id: "khong-sai",
          h2: "Kiểm tra khả năng tập trung: cách làm không sai",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Đi theo lộ trình cố định", text: "Từng dòng một, như khi đọc. Nhảy lung tung trong bảng là nguyên nhân chính gây bỏ sót và đếm trùng." },
                { title: "Đếm trong lúc đi", text: "Giữ số đếm khi di chuyển, đừng mong thấy tổng chỉ bằng một cái liếc." },
                { title: "Kiểm tra ký hiệu giống nhau", text: "Liếc lại nhanh lần nữa rẻ hơn một câu trả lời sai." },
              ],
            },
            {
              t: "cta",
              href: T.stroop,
              title: "Thêm một bài tập chú ý kinh điển",
              text: "Test Stroop: chọn màu, không phải chữ, và đo hiệu ứng nhiễu.",
              button: "Thử online",
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Bài test gạch xóa đo điều gì?", a: "Sự chú ý bền bỉ và chọn lọc: khả năng tìm một mục tiêu lâu và cẩn thận giữa các ký hiệu gây nhiễu. Phiên bản trò chơi để luyện tập, không phải để đo lường." },
        { q: "Có giống bài test nhà tâm lý học dùng không?", a: "Không. Nhà tâm lý học dùng phiên bản chuẩn hóa với quy trình và chuẩn mực chính xác. Trò chơi chỉ mượn ý tưởng và được làm như bài luyện tập cho người lớn." },
        { q: "Trò chơi có miễn phí không?", a: "Đây là trò chơi Premium, nằm trong gói đăng ký Premium." },
      ],
      updated: U,
    },
  },
];
