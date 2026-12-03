// Trang trò chơi tiếng Việt (03.12.2026, cùng bộ trang với EN/ID). Lõi từ khóa — docs/growth/seo/pages/games/<key>.vi.md.
// Cơ chế như trang tiếng Anh (đã đối chiếu với mã ứng dụng). Tên trò chơi như trong ứng dụng
// (lib/models/brain_training/exercise_names/vi.dart). Xưng “bạn”; tiếng Việt không có giống ngữ pháp.

import type { Block } from "@/components/seo/blocks";
import type { LocalizedGame } from "./index";

const U = "2026-12-03";

export const SIMONS_2016 = {
  text: "Simons, D. J., et al. (2016). Do “brain-training” programs work? Psychological Science in the Public Interest, 17(3), 103–186.",
  url: "https://doi.org/10.1177/1529100616661983",
};

export const shot = (game: string, what: string): Block => ({
  t: "figure",
  id: "screenshot",
  // Tên trò chơi thường là từ khóa chính: không lặp lại trong alt/chú thích, trên trang ngắn sẽ thành nhồi từ khóa.
  alt: "Ảnh chụp màn hình trò chơi trong ứng dụng Brainura",
  caption: "Trò chơi trông như thế này trong ứng dụng Brainura.",
  brief: `Скриншот игры «${game}» из приложения, вертикальный 3:4: ${what}. Снять вьетнамский интерфейс (capture_web.py --lang vi).`,
  aspect: "3/4",
});

export const PREMIUM: Block = {
  t: "callout",
  kind: "note",
  title: "Trò chơi Premium",
  text: "Trò chơi Premium nằm trong gói đăng ký Premium.",
};

/** Địa chỉ các bài test tiếng Việt (không có test tốc độ đọc tiếng Việt). */
export const T = {
  memory: "/test/test-tri-nho",
  reaction: "/test/test-phan-xa",
  schulte: "/test/bang-schulte",
  stroop: "/test/test-stroop",
};

export const VI_GAMES: LocalizedGame[] = [
  // ───────────────────────── 2048 (Ghép số) ─────────────────────────
  {
    key: "merge-numbers",
    slug: "2048-online",
    name: "Ghép số",
    blurb: "Trượt các ô, ghép số giống nhau và lên càng cao càng tốt.",
    page: {
      title: "2048 online: luật chơi, chiến thuật và mẹo",
      description:
        "Chơi 2048 online: trò chơi hoạt động thế nào, các ô ghép lại ra sao và chiến thuật góc hiệu quả. Không đồng hồ, không quảng cáo.",
      h1: "2048 online: luật chơi, chiến thuật, kỷ lục",
      cluster: "2048 online · game 2048 · chiến thuật 2048",
      lead:
        "Trong 2048 online, bạn trượt tất cả các ô cùng lúc, các số giống nhau ghép lại, và mục tiêu là tạo ô lớn nhất có thể trước khi bàn đầy. Chiến thuật cơ bản rất đơn giản: giữ ô lớn nhất ở một góc.",
      howToPlay: [
        { title: "Trượt", text: "Bằng các phím mũi tên, bạn đẩy tất cả các ô cùng lúc về một hướng." },
        { title: "Ghép", text: "Hai ô giống nhau khi va vào nhau thành một ô có giá trị gấp đôi: 2 + 2 = 4, 4 + 4 = 8 và cứ thế." },
        { title: "Ô mới", text: "Sau mỗi nước đi, một ô nhỏ mới xuất hiện ở chỗ trống." },
        { title: "Lên cao hơn", text: "Ván chơi kết thúc khi không còn nước đi nào làm thay đổi bàn. Kết quả là ô lớn nhất." },
      ],
      sections: [
        {
          id: "diem",
          h2: "Game 2048 trong Brainura: điểm và sao",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "256", label: "ô để được ★" },
                { value: "512", label: "ô để được ★★" },
                { value: "1024", label: "ô để được ★★★" },
              ],
            },
            {
              t: "p",
              text: "Trong phiên bản 2048 của Brainura không có cấp độ: mỗi ván là cùng một câu đố và thử thách nằm ở bàn chơi. **Không có đồng hồ, không giới hạn nước đi**, nên “Ghép số” là trò thư thái nhất trong Brainura. Trò chơi thưởng cho người nghĩ trước vài nước, không phải cho phản xạ nhanh.",
            },
            shot("Ghép số", "поле 4×4 с плитками, крупная плитка в углу"),
          ],
        },
        {
          id: "chien-thuat",
          h2: "Chiến thuật 2048: cách để thắng",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Chọn một góc", text: "Đó là nơi giữ ô lớn nhất. Gần như mọi ván hay đều được xây quanh một góc, với các số lớn dọc theo một cạnh." },
                { title: "Chơi với hai hoặc ba hướng", text: "Đôi khi bạn buộc phải rời góc: khi đó một ô nhỏ có thể chiếm chỗ của ô lớn." },
                { title: "Giữ một cạnh luôn đầy", text: "Nếu hàng chứa các ô lớn luôn đầy, trượt sang ngang sẽ không phá thế cờ." },
                { title: "Ghép ô nhỏ từ sớm", text: "Những số 2 và 4 rải rác nhanh chóng lấp đầy bàn và kết thúc ván chơi." },
              ],
            },
            {
              t: "compare",
              good: { title: "Nên làm", items: ["Xây dãy giảm dần dọc một cạnh", "Trước khi trượt, nghĩ trước một nước", "Dọn ô nhỏ từ sớm"] },
              bad: { title: "Tránh", items: ["Trượt cả bốn hướng", "Kéo ô lớn ra khỏi góc", "Để ô nhỏ chất đống"] },
            },
          ],
        },
        {
          id: "vi-du",
          h2: "Các ô ghép lại thế nào: ví dụ một nước đi",
          blocks: [
            {
              t: "table",
              head: ["Nước đi", "Hàng trên bàn", "Điều xảy ra"],
              rows: [
                ["Ban đầu", "2 · 2 · 4 · 8", "Bốn ô trong một hàng"],
                ["Trái", "4 · 4 · 8 · —", "Hai số 2 thành một số 4, phần còn lại dịch sang"],
                ["Trái lần nữa", "8 · 8 · — · —", "Hai số 4 thành một số 8"],
                ["Trái lần nữa", "16 · — · — · —", "Từ hai số 8 ra 16"],
              ],
              note: "Mỗi ô chỉ ghép tối đa một lần trong một nước đi, vì vậy chuỗi này cần ba nước.",
            },
          ],
        },
        {
          id: "lich-su",
          h2: "2048 online: nguồn gốc trò chơi",
          blocks: [
            {
              t: "p",
              text: "Trò chơi với các ô ghép lại bùng nổ năm 2014, nhờ một game web mã nguồn mở với mục tiêu là ô 2048, lấy cảm hứng từ một game điện thoại trước đó. Luật chơi học được trong vài giây, nhưng việc tính toán thì sâu đến bất ngờ.",
            },
          ],
        },
      ],
      faq: [
        { q: "“Ghép số” có giống 2048 không?", a: "Luật chơi giống nhau: trượt các ô, ghép số giống nhau và đừng để bàn đầy. Trong Brainura bạn còn được sao cho các ô 256, 512 và 1024, không chỉ cho 2048." },
        { q: "Có đồng hồ không?", a: "Không. Không đồng hồ và không giới hạn nước đi: bạn có thể cân nhắc từng nước thật thong thả." },
        { q: "Làm sao thắng game 2048 và chiến thuật tốt nhất là gì?", a: "Giữ ô lớn nhất ở một góc, xây dãy giảm dần dọc cạnh đó, và tránh những nước kéo ô lớn ra khỏi góc." },
        { q: "2048 rèn luyện điều gì?", a: "Lập kế hoạch trước vài nước và quan sát bàn chơi. Như các câu đố khác, tiến bộ chủ yếu ở lại trong trò chơi: hầu như không có dữ liệu cho thấy nó giúp các kỹ năng thường ngày." },
        { q: "Trò chơi có miễn phí không?", a: "Có, “Ghép số” miễn phí trong Brainura và không có quảng cáo. Ngay trên trang này bạn có thể chơi 2048 online." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Đảo chữ ─────────────────────────
  {
    key: "anagrams",
    slug: "dao-chu",
    name: "Đảo chữ",
    blurb: "Xếp các chữ cái bị đảo thành từ có nghĩa trước khi hết giờ.",
    page: {
      title: "Đảo chữ online: xếp chữ cái thành từ có nghĩa",
      description:
        "Trò chơi đảo chữ cho người lớn: sắp xếp chữ cái thành từ có nghĩa trong lúc đồng hồ chạy. Cấp độ khó, mẹo đoán nhanh và chơi thử ngay.",
      h1: "Đảo chữ: xếp chữ cái thành từ có nghĩa",
      cluster: "đảo chữ · xếp chữ · sắp xếp chữ cái thành từ có nghĩa",
      lead:
        "Trong trò đảo chữ, bạn nhận một nhóm chữ cái bị xáo trộn và tìm từ ẩn trong đó trước khi hết giờ. Mỗi lượt chỉ ngắn thôi, nhưng rất khó dừng lại.",
      howToPlay: [
        { title: "Nhìn", text: "Quan sát các chữ cái bị xáo trộn và tìm từ mà chúng tạo thành." },
        { title: "Nhập", text: "Nhập câu trả lời rồi xác nhận." },
        { title: "Gợi ý", text: "Ở 50 cấp đầu, bạn có thể xin gợi ý." },
        { title: "Nhanh lên", text: "Mỗi từ có đồng hồ riêng. Giải được càng nhiều càng tốt." },
      ],
      sections: [
        {
          id: "cap-do",
          h2: "Trò chơi khó dần thế nào",
          blocks: [
            {
              t: "table",
              head: ["Cấp", "Từ", "Điều thay đổi"],
              rows: [
                ["1–10", "Từ đơn giản, thông dụng", "Khoảng một phút cho mỗi từ"],
                ["11–30", "Trung bình", "Ít thời gian hơn"],
                ["31–40", "Khó", "Thời gian càng ít"],
                ["41–50", "Khó", "**Chữ cái thừa** không thuộc về từ"],
                ["51+", "Khó", "Chữ cái thừa, **không gợi ý**, ở đỉnh dưới 20 giây"],
              ],
            },
            {
              t: "p",
              text: "Từ cấp 41, không phải chữ cái nào hiện ra cũng cần dùng, và từ cấp 51 không còn gợi ý. Kết hợp hai điều đó biến một trò chơi chữ thư thái thành bài kiểm tra vốn từ thật sự dưới áp lực thời gian.",
            },
            shot("Đảo chữ", "перемешанные буквы и поле ввода, таймер сверху"),
          ],
        },
        {
          id: "nhanh-hon",
          h2: "Xếp chữ: cách tìm ra từ nhanh hơn",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Tìm phụ âm đầu ghép", text: "Tiếng Việt có những cụm cố định: ngh, ng, nh, ch, tr, th, kh, ph. Gom chúng lại trước, phần còn lại ngắn hơn hẳn." },
                { title: "Tìm vần cuối", text: "Các từ thường kết thúc bằng -ng, -nh, -ch, -n, -t. Đặt cụm cuối vào chỗ, phần giữa dễ đoán hơn." },
                { title: "Nhìn chữ có dấu", text: "Chữ có dấu (á, ờ, ư…) gần như luôn là nguyên âm chính của từ: đặt nó vào giữa." },
                { title: "Đọc thành tiếng", text: "Đọc các chữ cái theo một thứ tự mới giúp từ hiện ra nhanh hơn là chỉ nhìn chằm chằm." },
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Ví dụ đã giải",
              text: "**N · G · S · Á** → tìm vần cuối quen thuộc: NG → còn S và Á → chữ có dấu ở giữa: S-Á-NG → **SÁNG**.",
            },
          ],
        },
        {
          id: "la-gi",
          h2: "Đảo chữ là gì, và vì sao não thích nó",
          blocks: [
            {
              t: "p",
              text: "Anagram là từ được tạo ra bằng cách đổi thứ tự các chữ cái của một từ khác. Khi sắp xếp chữ cái thành từ có nghĩa, bạn phải gọi từ ra khỏi trí nhớ theo một con đường khác thường: không phải từ ý nghĩa đến từ, mà từ vài chữ cái đến từ ẩn sau chúng. Chính cuộc tìm kiếm đó làm khoảnh khắc tìm ra trở nên thú vị.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Chơi thường xuyên giúp bạn tìm cụm chữ và từ nhanh hơn. Một thói quen tốt, không phải liệu pháp: theo nghiên cứu về luyện não, tiến bộ chủ yếu ở lại với nhiệm vụ được luyện.",
            },
          ],
        },
      ],
      faq: [
        { q: "Anagram là gì?", a: "Một từ hoặc cụm từ được tạo ra bằng cách đổi thứ tự chữ cái của một từ khác, mỗi chữ cái dùng đúng một lần. Ví dụ, “tím” và “mít” là anagram của nhau." },
        { q: "Có đồng hồ không?", a: "Có. Mỗi từ có đồng hồ riêng: ở cấp dễ khoảng một phút, ở cấp cao dưới 20 giây." },
        { q: "Đây có phải công cụ giải xếp chữ không?", a: "Không, đây là trò chơi: chính bạn ghép từ. Công cụ tự sắp xếp chữ cái thành từ cho bạn là chuyện khác." },
        { q: "Có chơi ngay được không?", a: "Được, trên trang này có phiên bản 60 giây, bạn ghép được càng nhiều từ càng tốt. Mỗi chữ có dấu là một ô riêng." },
        { q: "Trò chơi có miễn phí không?", a: "Có, “Đảo chữ” là một trong các trò chơi miễn phí của Brainura, không có quảng cáo." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Ghép thẻ ─────────────────────────
  {
    key: "card-match",
    slug: "tro-choi-lat-hinh",
    name: "Ghép thẻ",
    blurb: "Lật thẻ và tìm tất cả các cặp giống nhau.",
    page: {
      title: "Trò chơi lật hình online: tìm các cặp giống nhau",
      description:
        "Trò chơi lật hình online cho người lớn: nhớ vị trí thẻ, lật hai thẻ một lần và tìm hết các cặp. Từ bàn 4×4 đến 8×8, kèm mẹo chơi.",
      h1: "Trò chơi lật hình online cho người lớn",
      cluster: "trò chơi lật hình · game lật thẻ · trò chơi trí nhớ",
      lead:
        "“Ghép thẻ” là trò chơi lật hình kinh điển cho người lớn: bạn nhìn các thẻ mở trong vài giây, rồi lật từng cặp và tìm hết các cặp với càng ít lỗi càng tốt. Ngay trên trang này bạn có thể chơi thử.",
      howToPlay: [
        { title: "Ghi nhớ", text: "Đầu lượt, tất cả thẻ được mở ra trong chốc lát. Nhớ càng nhiều càng tốt." },
        { title: "Lật hai thẻ", text: "Các thẻ úp lại. Chạm hai thẻ để lật chúng." },
        { title: "Một cặp hay một manh mối", text: "Nếu giống nhau, thẻ giữ nguyên mở. Nếu không, thẻ úp lại, nhưng giờ bạn đã biết thêm hai vị trí." },
        { title: "Dọn sạch bàn", text: "Tìm hết các cặp với càng ít lỗi càng tốt: sai càng ít, kết quả càng cao." },
      ],
      sections: [
        {
          id: "cap-do",
          h2: "Cấp độ tăng dần thế nào",
          blocks: [
            {
              t: "stats",
              items: [
                { value: "8 → 32", label: "cặp: từ bàn 4×4 đến 8×8" },
                { value: "3 giây → 1 giây", label: "để ghi nhớ, trước khi thẻ úp lại" },
                { value: "Miễn phí", label: "trong ứng dụng, không quảng cáo" },
              ],
            },
            {
              t: "table",
              head: ["Bàn", "Số cặp", "Cần gì"],
              rows: [
                ["**4×4**, cấp 1", "8", "Thẻ dễ nhớ."],
                ["Bàn trung bình", "tăng dần", "Nhớ chắc vài thẻ, thay vì nhớ lờ mờ tất cả."],
                ["**8×8**, cấp cao", "32", "Phương pháp: nhìn theo từng hàng và giữ lại mọi thẻ đã thấy."],
              ],
            },
            {
              t: "p",
              text: "Cấp độ đi theo kết quả của bạn: chơi tốt thì lên cấp; vào ngày kém hơn, cấp hạ xuống một chút. Ở bàn lớn, đừng lật bừa khi bạn đã biết chắc một cặp.",
            },
            shot("Ghép thẻ", "середина партии на поле 6×6, часть пар уже открыта"),
          ],
        },
        {
          id: "meo",
          h2: "Game lật thẻ: cách nhớ được nhiều thẻ hơn",
          blocks: [
            {
              t: "ul",
              items: [
                "**Ít nhưng chắc.** Lúc xem trước, hãy nhớ một hàng hoặc một góc. Ai cố ôm cả bàn thường chẳng nhớ chắc điều gì.",
                "**Gọi tên thứ bạn thấy.** “Con mèo, góc trên bên trái” nói thầm trong đầu sẽ bám lâu hơn chỉ hình ảnh.",
                "**Mép trước.** Góc và cạnh dễ nhớ hơn các ô ở giữa bàn lớn.",
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Mẹo “cặp miễn phí”",
              text: "Chưa biết cặp nào? Hãy lật trước một thẻ **mới**, chưa từng mở. Nếu nó khớp với một thẻ bạn đã nhớ, cặp đó là của bạn.",
            },
          ],
        },
        {
          id: "ren-luyen",
          h2: "Trò chơi lật hình rèn luyện điều gì",
          blocks: [
            {
              t: "p",
              text: "Trò chơi dựa vào **trí nhớ làm việc thị giác**, kho tạm giữ hình dạng của vật và vị trí của nó. Mỗi lần sai lại thêm một thẻ và một vị trí cần nhớ cho đến khi tìm ra cặp. Vì vậy kiểu chơi “tìm cặp” được mọi lứa tuổi yêu thích.",
            },
            {
              t: "mythFact",
              items: [
                {
                  myth: "Trò chơi trí nhớ cải thiện trí nhớ hằng ngày.",
                  fact: "Luyện tập rõ ràng nâng điểm trong trò chơi; bằng chứng rằng lợi ích chuyển sang trí nhớ hằng ngày thì gần như không có.",
                },
              ],
            },
            {
              t: "cta",
              href: T.memory,
              title: "Độ dài trí nhớ của bạn là bao nhiêu?",
              text: "Làm test trí nhớ online miễn phí: chữ số theo thứ tự và ngược lại, hoặc thứ tự trong bảng.",
              button: "Làm test",
            },
          ],
        },
      ],
      faq: [
        { q: "Chơi thế nào?", a: "Tất cả thẻ úp xuống. Mỗi lượt bạn lật hai thẻ: nếu giống nhau, bạn được cặp đó; nếu không, thẻ úp lại và bạn nhớ vị trí. Ván kết thúc khi tìm hết các cặp." },
        { q: "Người lớn chơi có hợp không?", a: "Có: đây là cách đơn giản và vui để thử trí nhớ thị giác ngắn hạn, còn bàn lớn làm khó cả người chơi lâu năm. Hãy chờ đợi tiến bộ trong trò chơi; lời hứa về trí nhớ hằng ngày tốt hơn không được nghiên cứu ủng hộ." },
        { q: "Trò chơi có bao nhiêu thẻ?", a: "Trong Brainura, trò chơi bắt đầu với 16 thẻ (8 cặp) và ở cấp cao nhất lên tới 64 thẻ (32 cặp)." },
        { q: "Trò chơi có miễn phí không?", a: "Có. “Ghép thẻ” là một trong 13 trò chơi miễn phí của Brainura, không có quảng cáo. Ngay trên trang này bạn có thể chơi online." },
        { q: "Chiến thuật tốt nhất là gì?", a: "Lúc xem trước, nhớ chắc vài vị trí, lật thẻ mới trước khi đoán, và lấy ngay những cặp bạn đã biết. Ở bàn lớn, phương pháp thắng may mắn." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },

  // ───────────────────────── Sudoku ─────────────────────────
  {
    key: "sudoku",
    slug: "cach-choi-sudoku",
    name: "Sudoku",
    blurb: "Sudoku cổ điển 9×9, đường chéo và chẵn – lẻ, không quảng cáo.",
    page: {
      title: "Cách chơi sudoku: luật và 3 kỹ thuật cần biết",
      description:
        "Cách chơi sudoku: luật chơi, ba kỹ thuật hữu ích nhất và các mức độ khó. Sudoku không quảng cáo trong Brainura: cổ điển, đường chéo và chẵn – lẻ.",
      h1: "Cách chơi sudoku: luật và ba kỹ thuật quan trọng",
      cluster: "cách chơi sudoku · cách giải sudoku · luật chơi sudoku · sudoku đường chéo",
      lead:
        "Luật rất đơn giản: điền vào mỗi hàng, mỗi cột và mỗi khối 3×3 các số từ 1 đến 9, không lặp lại. Trong thực tế, hãy bắt đầu từ ô chỉ điền được một số, rồi tìm số chỉ có một chỗ trong khối của nó: phần lớn câu đố được giải như vậy.",
      howToPlay: [
        { title: "Điền lưới", text: "Mỗi hàng, cột và khối 3×3 chứa các số từ 1 đến 9." },
        { title: "Không lặp lại", text: "Một số không được xuất hiện hai lần trong cùng hàng, cột hay khối." },
        { title: "Theo thói quen của bạn", text: "Chọn ô trước rồi số, hoặc số trước rồi các ô. Bàn phím số nằm ngay dưới lưới." },
        { title: "Ghi chú và hoàn tác", text: "Ghi các số ứng viên và hoàn tác bất kỳ nước nào. Số sai sẽ biến khỏi lưới." },
      ],
      sections: [
        {
          id: "ky-thuat",
          h2: "Cách giải sudoku: ba kỹ thuật cần biết",
          blocks: [
            {
              t: "table",
              head: ["Kỹ thuật", "Cách làm"],
              rows: [
                ["**Số đơn ẩn**", "Mỗi lần xét một số. Nếu số 7 trong một khối chỉ vừa một ô, đó là chỗ của nó, dù ô ấy còn ứng viên khác."],
                ["**Số đơn lộ**", "Nếu một ô chỉ còn một số khả dĩ, hãy điền vào."],
                ["**Cặp**", "Hai ô trong một hàng chỉ điền được cùng hai số: gạch hai số ấy khỏi các ô khác của hàng."],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              title: "Mẹo cho các biến thể",
              text: "Ở sudoku đường chéo, hai đường chéo là hai “hàng” thêm: kiểm tra theo cùng cách. Ở sudoku chẵn – lẻ, dấu “chẵn” hay “lẻ” ngay từ đầu cắt một nửa số ứng viên của ô.",
            },
          ],
        },
        {
          id: "bien-the",
          h2: "Cách chơi sudoku ở các biến thể: từ dễ đến đường chéo",
          blocks: [
            {
              t: "table",
              head: ["Cấp", "Câu đố", "Điều thay đổi"],
              rows: [
                ["1–10", "Cổ điển", "46 số đã điền sẵn, không đồng hồ: chỉ cần cẩn thận"],
                ["11–30", "Cổ điển", "Ít số gợi ý hơn, đồng hồ xuất hiện"],
                ["31–50", "**Sudoku đường chéo**", "Hai đường chéo chính cũng chứa các số từ 1 đến 9"],
                ["Từ 51", "**Sudoku chẵn – lẻ**", "Mỗi ô trống được đánh dấu chẵn hoặc lẻ"],
                ["Cao nhất", "Hỗn hợp", "Các chế độ luân phiên, với hơn hai mươi số gợi ý một chút"],
              ],
            },
            {
              t: "stats",
              items: [
                { value: "0", label: "quảng cáo, hoàn toàn không" },
                { value: "1", label: "lời giải cho mỗi câu đố, tìm được bằng logic" },
                { value: "Miễn phí", label: "một trong 13 trò chơi miễn phí" },
              ],
            },
            shot("Sudoku", "поле 9×9 с заметками в нескольких клетках и панель цифр под ним"),
          ],
        },
        {
          id: "loi-ich",
          h2: "Một ô sudoku mỗi ngày mang lại gì",
          blocks: [
            {
              t: "p",
              text: "Sudoku không đòi hỏi tính toán, chỉ cần logic: mỗi số bạn điền là một suy luận nhỏ. Đó là cách yên tĩnh và cuốn hút để tập trung vài phút. Như các câu đố khác, lợi ích chủ yếu nằm ở chính sudoku; việc chuyển sang kỹ năng khác chưa được chứng minh. Và nếu bạn tìm ứng dụng sudoku không quảng cáo, có ghi chú, Brainura có.",
            },
          ],
        },
      ],
      faq: [
        { q: "Luật chơi sudoku là gì?", a: "Lưới 9×9 được chia thành chín khối 3×3. Trong mỗi hàng, cột và khối, mỗi số từ 1 đến 9 phải xuất hiện đúng một lần." },
        { q: "Làm sao giải sudoku nhanh?", a: "Điền trước mọi ô chỉ có một ứng viên, rồi tìm số đơn ẩn, từng số một. Ghi chú giúp bạn không phải giữ ứng viên trong đầu, còn nút hoàn tác xóa nỗi sợ sai." },
        { q: "Có ứng dụng sudoku không quảng cáo không?", a: "Brainura không có quảng cáo. Sudoku miễn phí, cũng như 12 trò chơi khác; Premium mở phần còn lại trong 26 trò chơi." },
        { q: "Sudoku đường chéo là gì?", a: "Biến thể mà ngoài hàng, cột và khối, hai đường chéo chính cũng chứa mỗi số từ 1 đến 9 đúng một lần." },
        { q: "Mỗi câu đố có đúng một lời giải không?", a: "Có, mỗi câu đố có đúng một lời giải, và có thể tìm ra bằng logic." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Ô chữ toán học ─────────────────────────
  {
    key: "math-cross",
    slug: "o-chu-toan-hoc",
    name: "Ô chữ toán học",
    blurb: "Đặt số sao cho mọi phép tính đều đúng, theo hàng lẫn theo cột.",
    page: {
      title: "Ô chữ toán học: luật chơi và mẹo giải",
      description:
        "Ô chữ toán học cho người lớn: đặt số từ kho số sao cho mọi phép tính đều đúng. Luật chơi, thứ tự phép tính, mẹo giải và các cấp độ.",
      h1: "Ô chữ toán học cho người lớn",
      cluster: "ô chữ toán học · câu đố toán học · trò chơi ô chữ số",
      lead:
        "Đây là ô chữ làm bằng phép tính: mỗi hàng và mỗi cột là một phép tính, và các số trong kho phải được đặt vào ô trống cho đến khi mọi đẳng thức đều đúng. Mỗi số trong kho dùng đúng một lần.",
      howToPlay: [
        { title: "Nhìn lưới", text: "Mỗi hàng và mỗi cột là một phép tính." },
        { title: "Đặt số", text: "Chạm một số trong kho, rồi chạm ô trống." },
        { title: "Mỗi số một lần", text: "Chạm số đã đặt để lấy lại. Số sai sẽ quay về kho." },
        { title: "Từ trái sang phải", text: "Phép tính đọc từ trái sang phải và từ trên xuống dưới, không ưu tiên phép nhân." },
      ],
      sections: [
        {
          id: "vi-du",
          h2: "Ví dụ giải từng bước",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Hàng: □ + 4 = 9", text: "Chỉ thiếu một số và thấy ngay: 9 − 4 = **5**." },
                { title: "Cột: 5 × □ = 15", text: "Ở chỗ giao đã có số 5, vậy ô trống là **3**." },
                { title: "Nhìn kho số", text: "Nếu trong kho chỉ có một số 3, ô đó xong và bạn chuyển sang số khác." },
              ],
            },
            { t: "p", text: "Câu đố này không chơi được trên trang web: trò chơi nằm trong ứng dụng Brainura, ở đây bạn có luật chơi và mẹo giải." },
          ],
        },
        {
          id: "ren-luyen",
          h2: "Câu đố toán học cho người lớn: rèn luyện điều gì",
          blocks: [
            {
              t: "p",
              text: "Ít tính toán, nhiều đối chiếu: mỗi số phải đúng ở hai phép tính cùng lúc, theo hàng và theo cột. Bạn liên tục chuyển giữa tính và kiểm tra, đồng thời nhớ số nào trong kho đã hết. Khác với bài tập ở trường hay câu đố toán cho học sinh tiểu học, đây là câu đố logic cho người lớn.",
            },
            {
              t: "compare",
              good: { title: "Điều làm nó hấp dẫn", items: ["Bạn không chỉ tính mà còn chọn đúng số", "Chỗ giao của các phép tính là manh mối", "Sai là thấy ngay: số quay về kho"] },
              bad: { title: "Đừng mong đợi", items: ["Phép tính trên giấy như ở trường", "Đoán mò không giúp gì: kho số có hạn", "Thắng dễ ở cấp cao"] },
            },
          ],
        },
        {
          id: "thu-tu",
          h2: "Một luật gây bất ngờ",
          blocks: [
            {
              t: "callout",
              kind: "warning",
              title: "Không có thứ tự ưu tiên phép tính",
              text: "Mỗi phép tính được làm đúng theo thứ tự viết: **3 + 4 × 2 = 14**, vì 3 + 4 = 7, rồi 7 × 2 = 14.",
            },
            shot("Ô chữ toán học", "сетка с уравнениями по строкам и столбцам, банк чисел снизу"),
          ],
        },
        {
          id: "cap-do",
          h2: "Cấp độ tăng dần thế nào",
          blocks: [
            {
              t: "table",
              head: ["Cấp", "Phép tính"],
              rows: [
                ["1–4", "Phép cộng"],
                ["5–12", "+ phép trừ"],
                ["13–24", "+ phép nhân"],
                ["Từ 25", "+ phép chia"],
              ],
            },
            { t: "p", text: "Lưới lớn dần **từ 7 lên 14 phép tính**: nhiều ô trống hơn, số lớn hơn và chuỗi phép tính dài hơn." },
          ],
        },
        {
          id: "cach-giai",
          h2: "Cách giải: ba bước",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Bắt đầu từ ô trống duy nhất", text: "Ở phép tính chỉ thiếu một số, ô đó tính được ngay." },
                { title: "Tận dụng kho số", text: "Mỗi số chỉ có một lần. Nếu chỉ một số trong kho hợp với một ô, hãy đặt nó: như vậy số đó bị loại khỏi lựa chọn của các ô khác." },
                { title: "Chỗ giao là chìa khóa", text: "Số ở chỗ giao của hai phép tính phải đúng cả theo hàng lẫn theo cột." },
              ],
            },
            PREMIUM,
          ],
        },
      ],
      faq: [
        { q: "Đây là câu đố toán học kiểu gì?", a: "Một lưới mà hàng và cột tạo thành phép tính thay vì chữ. Bạn đặt các số còn thiếu để mọi đẳng thức đều đúng." },
        { q: "Giải câu đố toán học kiểu này thế nào?", a: "Bắt đầu từ phép tính chỉ thiếu một số, rồi đối chiếu với kho: mỗi số dùng một lần. Chỗ giao của hai phép tính giúp loại bỏ ứng viên sai." },
        { q: "Vì sao ở đây 3 + 4 × 2 bằng 14?", a: "Trong lưới này mỗi phép tính đi đúng từ trái sang phải, không ưu tiên: trước 3 + 4 = 7, rồi 7 × 2 = 14." },
        { q: "Trò chơi có miễn phí không?", a: "Đây là trò chơi Premium, nằm trong gói đăng ký Premium." },
      ],
      updated: U,
    },
  },
  // ───────────────────────── Nhóm từ ─────────────────────────
  {
    key: "word-groups",
    slug: "tro-choi-nhom-tu",
    name: "Nhóm từ",
    blurb: "Chia các từ trên bàn vào những nhóm ẩn.",
    page: {
      title: "Trò chơi nhóm từ: tìm các nhóm ẩn",
      description:
        "“Nhóm từ” trong Brainura: chia các từ trên bàn vào những nhóm ẩn. Từ bẫy hợp với hai nhóm. Luật chơi và mẹo giải trò chơi liên tưởng từ.",
      h1: "Trò chơi nhóm từ: tìm các nhóm ẩn",
      cluster: "trò chơi nhóm từ · trò chơi liên tưởng từ · trò chơi chữ",
      lead:
        "Trong “Nhóm từ”, mỗi từ trên bàn thuộc đúng một nhóm ẩn, và nhiệm vụ của bạn là tìm ra tất cả. Cái bẫy: vài từ trông như hợp với hai nhóm cùng lúc.",
      howToPlay: [
        { title: "Nhìn bàn", text: "Mỗi từ thuộc một nhóm ẩn." },
        { title: "Chọn một nhóm", text: "Chạm các từ cùng nhóm. Nhóm được khóa khi chọn từ cuối cùng." },
        { title: "Sai?", text: "Lựa chọn sai nháy đỏ rồi bị xóa." },
        { title: "Cấp cao", text: "Về sau có thêm từ thừa không thuộc nhóm nào, các nhóm gần nghĩa và đồng hồ." },
      ],
      sections: [
        {
          id: "do-kho",
          h2: "Trò chơi nhóm từ: độ khó đến từ đâu",
          blocks: [
            { t: "p", text: "Ở đây độ khó không tăng theo số từ, mà theo **bẫy**:" },
            {
              t: "ul",
              items: [
                "**Từ nhiều nghĩa**, hợp lý ở hai nhóm trên cùng một bàn.",
                "**Các nhóm gần nhau**, nghĩa gần như trùng.",
                "**Từ thừa**, không thuộc nhóm nào.",
              ],
            },
            {
              t: "callout",
              kind: "warning",
              title: "Nhóm rõ nhất thường là bẫy",
              text: "Tìm trước nhóm không có từ đáng ngờ, và để những từ dễ gây nhầm lại sau cùng.",
            },
            shot("Nhóm từ", "доска из слов, одна группа уже собрана и подсвечена"),
          ],
        },
        {
          id: "vi-du",
          h2: "Ví dụ về từ bẫy",
          blocks: [
            {
              t: "table",
              head: ["Từ", "Có thể hợp với nhóm"],
              rows: [
                ["**ĐƯỜNG**", "Đồ ngọt trong bếp hoặc lối đi (con đường)"],
                ["**ĐÁ**", "Hòn đá, đá bóng hoặc nước đá"],
                ["**CỜ**", "Lá cờ hoặc trò chơi trên bàn (chơi cờ)"],
                ["**BAY**", "Chim bay hoặc dụng cụ của thợ xây (cái bay)"],
              ],
              note: "Ví dụ từ, không phải bàn chơi thật: cho thấy từ nhiều nghĩa trở thành bẫy thế nào.",
            },
          ],
        },
        {
          id: "cach-giai",
          h2: "Trò chơi liên tưởng từ: cách giải một bàn",
          blocks: [
            {
              t: "steps",
              items: [
                { title: "Tìm từ rõ nghĩa", text: "Từ chỉ có một nghĩa chắc chắn chỉ ra nhóm của nó." },
                { title: "Tìm từ nhiều nghĩa", text: "Bẫy là những từ hợp với hai chủ đề hoặc có nghĩa bóng." },
                { title: "Đếm", text: "Nếu một nhóm dường như thừa một từ, một trong các từ đó thuộc nhóm khác." },
                { title: "Khó nhất để cuối", text: "Khi các từ khác đã vào chỗ, nhóm cuối thường tự lộ ra." },
              ],
            },
          ],
        },
        {
          id: "ngon-ngu",
          h2: "Mỗi ngôn ngữ có trò chơi riêng",
          blocks: [
            {
              t: "p",
              text: "Kho từ không phải bản dịch. Mỗi ngôn ngữ có từ và nhóm riêng, viết riêng cho ngôn ngữ đó, vì một cái bẫy hay chỉ hoạt động trong một ngôn ngữ: chơi chữ và từ nhiều nghĩa hiếm khi sống sót qua bản dịch. Kho tiếng Việt được xây từ những từ tiếng Việt nhiều nghĩa, để các liên tưởng tự nhiên. Tiếng Việt đặc biệt giàu từ đồng âm khác nghĩa: cùng một âm tiết có thể là đồ vật, hành động và tính chất, tùy câu. Người Việt quen chơi chữ từ ca dao, câu đố dân gian đến những câu nói lái, nên kiểu bẫy này vừa quen vừa khó. Mỗi bàn được soạn sao cho có ít nhất một từ như thế, và chỉ khi nhìn cả bàn bạn mới biết nó thuộc nhóm nào.",
            },
          ],
        },
      ],
      faq: [
        { q: "Trò chơi liên tưởng từ là gì?", a: "Trò chơi mà các từ được nối với nhau bằng ý nghĩa: một nhóm, một chủ đề hay một đặc điểm chung. Trong “Nhóm từ”, bạn chia các từ trên bàn vào đúng nhóm của chúng." },
        { q: "Có giống trò “nối từ” không?", a: "Không. Trong trò nối từ, bạn tiếp nối từ của người trước bằng một từ ghép. Ở đây bạn không tạo từ mới, mà phân loại các từ có sẵn vào nhóm ẩn." },
        { q: "Vì sao một từ lại hợp với hai nhóm?", a: "Cố ý đấy. Từ trông như thuộc hai nhóm là nguồn độ khó chính. Tuy vậy chỉ có một cách chia đặt mọi từ vào đúng nhóm." },
        { q: "“Nhóm từ” có miễn phí không?", a: "Có, “Nhóm từ” miễn phí trong Brainura và không có quảng cáo." },
      ],
      updated: U,
    },
  },

  // ───────────────────────── Toán nhanh (tính nhẩm nhanh) ─────────────────────────
  {
    key: "quick-math",
    slug: "tinh-nham-nhanh",
    name: "Toán nhanh",
    blurb: "Tính nhẩm có đồng hồ: từ phép cộng đơn giản đến phép tính nhiều bước.",
    page: {
      title: "Tính nhẩm nhanh: luyện tính toán cho người lớn",
      description:
        "Luyện tính nhẩm nhanh cho người lớn: phép tính có đồng hồ, từ cộng đến chia. Các cấp độ và mẹo để tính trong đầu nhanh hơn.",
      h1: "Tính nhẩm nhanh với “Toán nhanh”",
      cluster: "tính nhẩm nhanh · cách tính nhẩm nhanh · trò chơi toán học",
      lead:
        "Trong “Toán nhanh”, luyện tính nhẩm nhanh diễn ra thế này: bạn nhận một phép tính, vài đáp án và một đồng hồ. Chọn đáp án đúng thật nhanh: tốc độ mang lại điểm thưởng. Trong các trò chơi toán học của Brainura, đây là trò nhanh nhất.",
      howToPlay: [
        { title: "Đọc", text: "Phép tính hiện ở phía trên màn hình." },
        { title: "Chọn", text: "Chạm đáp án đúng trong các lựa chọn." },
        { title: "Đừng chần chừ", text: "Tốc độ mang lại điểm thưởng cho mỗi câu trả lời đúng." },
        { title: "Tổng kết", text: "Cuối lượt bạn thấy độ chính xác và số điểm." },
      ],
      sections: [
        {
          id: "cap-do",
          h2: "Cấp độ tăng dần thế nào",
          blocks: [
            {
              t: "table",
              head: ["Cấp", "Phép tính", "Số đáp án"],
              rows: [
                ["1–10", "Phép cộng, số nhỏ", "3–4"],
                ["11–30", "+ phép trừ", "tăng theo cấp"],
                ["31–40", "+ phép nhân", "tăng theo cấp"],
                ["41+", "+ phép chia; ở đỉnh số đến 200", "đến 6"],
              ],
            },
            {
              t: "p",
              text: "Với sáu đáp án, ước lượng thôi không còn đủ. Cấp độ đi theo kết quả của bạn, nên bài tập giữ bạn ở điểm đòi hỏi tập trung nhưng vẫn thắng được.",
            },
            shot("Toán nhanh", "пример сверху, варианты ответа снизу"),
          ],
        },
        {
          id: "meo",
          h2: "Cách tính nhẩm nhanh hơn: các mẹo",
          blocks: [
            {
              t: "table",
              head: ["Mẹo", "Ví dụ"],
              rows: [
                ["**Làm tròn rồi bù trừ**", "49 + 37 = 50 + 37 − 1 = 86"],
                ["**Tách số**", "8 × 27 = 8 × 25 + 8 × 2 = 200 + 16 = 216"],
                ["**Ước lượng trước**", "Với nhiều lựa chọn, một ước lượng thô thường loại ngay phần lớn đáp án"],
                ["**Thuộc các điểm tựa**", "Bình phương đến 15 và bội của 25 và 12 làm nhiều phép tính thành tức thì"],
              ],
            },
            {
              t: "callout",
              kind: "tip",
              text: "Chính xác trước, nhanh sau. Một câu trả lời nhanh mà sai đắt hơn một câu đúng chậm hơn chút.",
            },
          ],
        },
        {
          id: "loi-ich",
          h2: "Trò chơi toán học: vì sao nên luyện khi đã lớn",
          blocks: [
            {
              t: "p",
              text: "Tính trong đầu là một kỹ năng như mọi kỹ năng khác: luyện ngắn và đều đặn giúp nó nhanh và nhẹ nhàng hơn. Có ích khi chia tiền sau bữa ăn ở quán, so giá ở chợ hay kiểm tra con số ở chỗ làm. Trò chơi toán học chỉ giúp bạn dễ duy trì hơn.",
            },
            {
              t: "callout",
              kind: "note",
              text: "Hãy xem đây là luyện một kỹ năng hữu ích, không phải “doping cho não”: nghiên cứu về luyện não thấy tiến bộ rõ nhất chính ở nhiệm vụ được luyện. Phép tính cho học sinh tiểu học là chuyện khác; trò chơi này dành cho người lớn.",
            },
            {
              t: "cta",
              href: T.reaction,
              title: "Phản xạ của bạn nhanh đến đâu?",
              text: "Làm test phản xạ miễn phí: nhấp ngay khi ô chuyển xanh.",
              button: "Làm test",
            },
          ],
        },
      ],
      faq: [
        { q: "Trò chơi toán học nào hợp với người lớn?", a: "Trò tự điều chỉnh theo trình độ của bạn và thêm chút áp lực thời gian. “Toán nhanh” trong Brainura làm được cả hai, còn “Ô chữ toán học” thêm một câu đố mà mỗi số phải đúng ở hai phép tính." },
        { q: "Có những phép tính nào?", a: "Đầu tiên là phép cộng, sau đó phép trừ (từ cấp 11), phép nhân (từ 31) và phép chia (từ 41)." },
        { q: "Làm sao học tính trong đầu cho nhanh?", a: "Bằng cách luyện ngắn mỗi ngày và vài mẹo: làm tròn rồi bù trừ, tách số, và thuộc các điểm tựa như bình phương đến 15. Theo đuổi độ chính xác trước, tốc độ sẽ đến sau." },
        { q: "“Toán nhanh” có miễn phí không?", a: "Có, đây là một trong các trò chơi miễn phí của Brainura, không có quảng cáo." },
      ],
      sources: [SIMONS_2016],
      updated: U,
    },
  },
];
