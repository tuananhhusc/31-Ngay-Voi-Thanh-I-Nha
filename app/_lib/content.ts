import type { Section } from "./types";

export const sections: Section[] = [
  {
    id: "gioi-thieu",
    title: "Giới Thiệu Tổng Quan Và Nền Tảng Triết Lý",
    content: [
      {
        type: "paragraph",
        text: 'Chương trình "31 Ngày Với Thánh I-Nhã" (31 Days with St. Ignatius) là một sáng kiến thực hành thiêng liêng chuyên sâu và mang tính ứng dụng cao, được thiết kế để diễn ra trong suốt tháng 7 hàng năm nhằm hướng tới ngày lễ kính Thánh I-Nhã Loyola (Ignatius of Loyola) vào ngày 31 tháng 7. Được khởi xướng và phát triển bởi hệ thống trung tâm tâm linh IgnatianSpirituality.com thuộc Loyola Press, chương trình này thừa hưởng một di sản thần học và phương pháp luận kéo dài hơn bốn thế kỷ của Dòng Tên. Tại Việt Nam, hệ thống thực hành này đã được Ban Truyền Thông Dòng Tên (JESCOM) và trang thông tin dongten.net chuyển ngữ, kiến tạo thành một cấu trúc đồng hành chi tiết, giúp các cá nhân tiếp cận linh đạo I-Nhã một cách hệ thống ngay trong đời sống thường nhật.',
      },
      {
        type: "blockquote",
        text: 'Tiến trình này được thiết kế tinh vi nhằm đập tan lằn ranh giả tạo giữa "thế tục" và "thiêng liêng", minh chứng rằng đời sống trần tục bận rộn nhất cũng có thể là không gian tối ưu để mặc khải sự hiện diện của Thiên Chúa.',
      },
      {
        type: "paragraph",
        text: 'Mục đích cốt lõi của toàn bộ 31 ngày không chỉ dừng lại ở việc cung cấp một chuỗi các bài đọc thiêng liêng thuần túy. Thay vào đó, nó được cấu trúc như một "cuộc phiêu lưu" tâm linh (The Ignatian Adventure) mang tính thực hành cao độ, lấy cảm hứng trực tiếp từ cuốn sách cùng tên của tác giả Kevin O\'Brien, SJ. Động lực học thiêng liêng của chương trình dựa trên một nguyên tắc biến đổi nhận thức toàn diện: từ chỗ coi Thiên Chúa là một thực thể trừu tượng xa vời, chuyển sang việc phát triển một tình bạn mật thiết với Ngài, từ đó giải phóng con người khỏi những ràng buộc lệch lạc nội tâm để đưa ra những quyết định đúng đắn và "giúp đỡ các linh hồn".',
      },
      {
        type: "paragraph",
        text: 'Dưới góc độ cấu trúc, chương trình là sự thích ứng linh hoạt của mô hình "Ghi chú thứ 19" (19th Annotation) trong sách Linh Thao. Thay vì yêu cầu người thực hành phải rút lui hoàn toàn khỏi thế giới trong 30 ngày cô tịch, mô hình này cho phép thao viên thực hiện cuộc hành trình nội tâm ngay giữa lòng cuộc sống bận rộn.',
      },
      {
        type: "table",
        caption: "So sánh cấu trúc Linh Thao truyền thống và chương trình 31 Ngày",
        data: {
          headers: [
            "Tiêu chí phân tích",
            "Linh Thao cô tịch truyền thống",
            '"31 Ngày Với Thánh I-Nhã"',
            "Hệ quả chuyển đổi nhận thức",
          ],
          rows: [
            [
              "Bối cảnh không gian và thời gian",
              "30 ngày tĩnh tâm cô tịch, hoàn toàn tách biệt khỏi xã hội.",
              "31 ngày trải dài, đan xen trực tiếp vào các sinh hoạt thường nhật.",
              "Đưa thực hành linh thao vào môi trường sống thực tế, tạo tính khả thi cao.",
            ],
            [
              "Cường độ thực hành cầu nguyện",
              "Đòi hỏi sự tập trung cao độ, từ 4 đến 5 giờ cầu nguyện mỗi ngày.",
              "Vài phút đến nửa giờ mỗi ngày, kết hợp Phút Hồi Tâm (Examen).",
              "Xây dựng sự bền bỉ, giúp người thời nay không bị quá tải bởi áp lực thời gian.",
            ],
            [
              "Phương thức tiếp cận và mục tiêu",
              "Rút lui khỏi thế giới để thanh tẩy nội tâm và tìm kiếm ý Chúa.",
              "Khám phá Thiên Chúa đang hiện diện ngay trong công việc và các mối quan hệ.",
              'Biến đổi môi trường thế tục thành những "ranh giới thánh" liên lỉ.',
            ],
            [
              "Trọng tâm chuyển hóa sâu xa",
              "Hoán cải toàn diện, dứt bỏ tội lỗi để định hình lại toàn bộ định hướng cuộc đời.",
              "Nuôi dưỡng tình bạn mật thiết với Chúa, rèn luyện kỹ năng phân định hàng ngày.",
              "Xây dựng năng lực phân định liên tục như một phản xạ tự nhiên của tâm thức.",
            ],
          ],
        },
      },
    ],
  },
  {
    id: "phuong-phap",
    title: "Phương Pháp Luận Và Các Công Cụ Nền Tảng Trong Linh Thao I-Nhã",
    content: [
      {
        type: "paragraph",
        text: "Để hiểu được sức mạnh chuyển hóa của chuỗi 31 ngày, cần phải mổ xẻ các công cụ phương pháp luận được sử dụng như những động cơ cốt lõi dẫn dắt toàn bộ tiến trình. Các công cụ này không mang tính lý thuyết mà đòi hỏi sự can dự trực tiếp của lý trí, ý chí, trí tưởng tượng và cảm xúc.",
      },
      {
        type: "subheading",
        text: "1. Phút Hồi Tâm (Daily Examen)",
      },
      {
        type: "paragraph",
        text: "Đây không phải là một hình thức xét mình tìm kiếm tội lỗi theo nghĩa luân lý hình thức, mà là một cơ chế hẹp hóa tương lai thành ngày hôm nay, nhìn lại những sự kiện hỗn mang (pandemonium) của một danh sách công việc dày đặc để nhận ra cách Chúa Kitô đang hiện diện và hoạt động trong mọi sự gián đoạn đó. Việc thực hành Examen liên tục giúp tái cấu trúc hệ thần kinh, chuyển đổi tâm thế từ phản ứng thụ động trước hoàn cảnh sang sự chủ động cộng tác với ân sủng.",
      },
      {
        type: "subheading",
        text: "2. Chiêm Niệm I-Nhã (Ignatian Contemplation)",
      },
      {
        type: "paragraph",
        text: "Phương pháp này yêu cầu người thực hành sử dụng tối đa ngũ quan (thị giác, thính giác, khứu giác, vị giác, xúc giác) để hóa thân vào khung cảnh Thánh Kinh. Thể lý và tinh thần không còn bị đối lập; trải nghiệm thần học trở thành trải nghiệm cảm giác, khắc sâu chân lý vào trí nhớ của cơ thể, cho phép Thiên Chúa tự do khơi lên những cảm nghiệm mà tâm hồn cần đến nhất.",
      },
      {
        type: "subheading",
        text: "3. Phân Định Thần Khí (Discernment of Spirits)",
      },
      {
        type: "blockquote",
        text: "Trái tim con người là một chiến trường giằng co giữa các lực lượng ánh sáng và bóng tối. Phân định không đơn thuần là phân biệt đúng sai theo logic, mà là nhận diện nguồn gốc của những thôi thúc nội tâm thông qua việc đọc vị các trạng thái an ủi (consolation) và sầu khổ (desolation).",
      },
      {
        type: "table",
        caption: "Các Trạng Thái Nội Tâm và Phản Ứng Cần Thiết",
        data: {
          headers: [
            "Trạng thái",
            "Biểu hiện nhận thức và cảm xúc",
            "Nguồn gốc thần khí",
            "Phản ứng cần thiết",
          ],
          rows: [
            [
              "An ủi thiêng liêng (Spiritual Consolation)",
              "Gia tăng mạnh mẽ đức tin, đức cậy, đức mến; cảm giác bình an sâu thẳm, thấy Thiên Chúa trong mọi sự.",
              "Thần khí tốt (Thiên Chúa, Thiên thần) hướng dẫn và củng cố tâm hồn đang đi đúng hướng.",
              "Ghi nhận, tạ ơn, lưu giữ ký ức để làm sức mạnh cho những lúc khó khăn tiếp theo.",
            ],
            [
              "Sầu khổ thiêng liêng (Spiritual Desolation)",
              "Tối tăm nội tâm, bồn chồn, mất hy vọng, xa rời Đấng Tạo Hóa, nghi ngờ bản thân và ơn gọi.",
              "Thần khí xấu gieo rắc sự tuyệt vọng để lôi kéo linh hồn ra khỏi con đường thánh thiện.",
              "Không bao giờ thay đổi các quyết định đã đưa ra trong lúc an ủi; kiên nhẫn và tăng cường cầu nguyện.",
            ],
            [
              "An ủi giả tạo (Thiên thần ánh sáng)",
              "Sự hưng phấn đạo đức đột ngột, những tư tưởng tốt lành ban đầu nhưng dần dẫn đến sự kiêu ngạo hoặc xao nhãng.",
              "Thần dữ đội lốt thiên thần ánh sáng, lợi dụng lòng nhiệt thành để bẻ lái sang mục tiêu xấu.",
              "Cắt đứt ngay lập tức khi nhận ra sự tinh vi; dùng đức tin và hành động cụ thể để khẳng định lại cam kết.",
            ],
            [
              "Bối rối lành mạnh (Healthy Confusion)",
              "Sự đảo lộn các hệ thống niềm tin cứng nhắc, phá vỡ những hiểu biết thần học rập khuôn để mở ra chân trời mới.",
              "Thiên Chúa thách thức giới hạn nhận thức cũ để gieo mầm khao khát tìm kiếm ý Ngài ở mức độ trưởng thành hơn.",
              "Đón nhận sự bối rối, buông bỏ cái tôi kiểm soát để bước vào tiến trình tìm kiếm sự thật sâu xa hơn.",
            ],
          ],
        },
      },
    ],
  },
  {
    id: "phu-luc-phuong-phap",
    title: "Phụ Lục Phương Pháp: Examen, Chiêm Niệm Và Phân Định",
    content: [
      {
        type: "paragraph",
        text: "Phần phụ lục này nhằm làm rõ hơn ba trụ cột phương pháp của linh đạo I-Nhã - Phút Hồi Tâm (Examen), Chiêm niệm I-Nhã (Ignatian Contemplation) và Phân định thần khí (Discernment of Spirits) - dựa trên các trình bày kinh điển của IgnatianSpirituality.com và truyền thống chú giải Linh Thao. Mục tiêu là đưa ra một mô tả mang tính thao tác (procedural) để độc giả có thể hình dung rõ ràng hơn tiến trình nội tâm khi thực hành 31 ngày.",
      },
      {
        type: "subheading",
        text: "A. Phút Hồi Tâm (Daily Examen) - Cấu trúc năm bước",
      },
      {
        type: "paragraph",
        text: "Theo bản trình bày kinh điển của IgnatianSpirituality.com, Examen được đề nghị như một lời cầu nguyện năm bước, kéo dài từ vài phút đến khoảng mười lăm phút, thực hiện mỗi ngày một lần, lý tưởng là vào cuối ngày. Năm bước này không phải là công thức cứng nhắc, nhưng là một khung gợi ý mềm dẻo để tâm trí và trái tim được đặt lại trước nhan Chúa.",
      },
      {
        type: "table",
        caption: "Năm bước Examen theo truyền thống I-Nhã",
        data: {
          headers: ["Bước", "Mô tả thực hành", "Động lực nội tâm"],
          rows: [
            [
              "1. Xin ơn nhìn với đôi mắt Chúa",
              "Bắt đầu bằng một lời xin ơn thật cụ thể: xin Thánh Thần cho được nhìn lại ngày sống bằng ánh sáng của Chúa, chứ không chỉ bằng lăng kính thành công - thất bại cá nhân.",
              "Đặt nhãn quan của Thiên Chúa làm điểm xuất phát, thay vì bản ngã và thành tích.",
            ],
            [
              "2. Tạ ơn",
              "Ghi nhận những ân huệ cụ thể trong ngày: những con người đã gặp, những công việc hoàn thành, những an ủi nhỏ bé… và dừng lại đủ lâu để lòng biết ơn thực sự trỗi dậy.",
              "Huấn luyện não bộ tập trung vào ân sủng thay vì thiếu thốn, làm mềm lại các cơ chế phòng vệ.",
            ],
            [
              "3. Xem lại ngày sống",
              "Đi qua các khoảng thời gian chính trong ngày như trên một cuộn phim chậm, chú ý đến những chuyển động nội tâm: nơi nào bình an, nơi nào bối rối, nơi nào tránh né Chúa.",
              "Nhận diện những mô thức lặp lại trong lựa chọn và phản ứng, chuẩn bị chất liệu cho phân định.",
            ],
            [
              "4. Nhìn nhận lỗi lầm",
              "Thành thật nhìn vào những nơi đã đóng lại trước ơn Chúa: thiếu quảng đại, vô cảm, nóng nảy, dính bén… và dâng lên trong tâm tình con cái, không tự kết án.",
              "Chuyển từ tự trách tiêu cực sang sám hối tin tưởng, mở đường cho chữa lành.",
            ],
            [
              "5. Hướng tới ngày mai",
              "Nhìn về ngày sắp tới, xin ơn cụ thể cho những hoàn cảnh dự đoán trước: một cuộc họp khó, một quyết định quan trọng, một tương quan căng thẳng…",
              "Kết nối Examen với hành động, để phân định không dừng lại ở nội tâm mà dẫn tới chọn lựa cụ thể.",
            ],
          ],
        },
      },
      {
        type: "subheading",
        text: "B. Chiêm Niệm I-Nhã (Ignatian Contemplation) - Sử dụng ngũ quan",
      },
      {
        type: "paragraph",
        text: "Các bài viết về Ignatian Contemplation nhấn mạnh rằng đây không chỉ là “tưởng tượng một cảnh Thánh Kinh”, nhưng là để toàn bộ ngũ quan và trí tưởng tượng được quy hướng về việc gặp gỡ Đức Kitô thật sự. Người cầu nguyện không đứng ngoài quan sát, nhưng để mình bước vào trong bối cảnh Tin Mừng như một nhân vật đang sống.",
      },
      {
        type: "paragraph",
        text: "Một tiến trình chiêm niệm điển hình thường gồm: (1) chuẩn bị khung cảnh nội tâm bằng thinh lặng ngắn; (2) xin một ơn cụ thể phù hợp với đoạn Tin Mừng; (3) dùng thị giác, thính giác, khứu giác, vị giác và xúc giác để “nhập cảnh” - cảm nhận màu sắc, âm thanh, mùi vị, sức nặng của không khí; (4) đối thoại thân tình với Đức Kitô như một người bạn; (5) kết thúc bằng một cử chỉ đơn sơ của lòng biết ơn và phó thác. Trọng tâm không nằm ở việc tái tạo lịch sử một cách chính xác, mà ở việc cho phép Thánh Thần dùng trí tưởng tượng để ghi sâu kinh nghiệm Tin Mừng vào thân thể và ký ức.",
      },
      {
        type: "subheading",
        text: "C. Phân Định Thần Khí (Discernment of Spirits) - Đọc chuyển động nội tâm",
      },
      {
        type: "paragraph",
        text: "Các bài chuyên đề về phân định trên IgnatianSpirituality.com giải thích rằng “thần khí” ở đây không chỉ là các hữu thể thiêng liêng trừu tượng, mà còn là những lực đẩy nội tâm cụ thể, được nhận ra qua trạng thái an ủi (consolation) và sầu khổ (desolation). Phân định vì thế không dừng lại ở việc phân biệt đúng-sai ngoài hành vi, mà là đọc xem điều gì đang kéo tâm hồn lại gần hơn hay xa hơn khỏi tương quan sống động với Chúa.",
      },
      {
        type: "table",
        caption: "Một số tiêu chí thực hành phân định theo truyền thống I-Nhã",
        data: {
          headers: ["Khía cạnh", "Gợi ý thực hành", "Câu hỏi gợi mở"],
          rows: [
            [
              "An ủi thiêng liêng đích thực",
              "Đi kèm với sự gia tăng bền vững của đức tin, đức cậy, đức mến; dẫn tới hành động cụ thể và lòng quảng đại.",
              "Ý tưởng/ước muốn này có giúp tôi yêu mến Chúa và tha nhân hơn trong thực tế không?",
            ],
            [
              "An ủi giả tạo",
              "Khởi đầu rất sốt sắng nhưng dần kéo về cái tôi, nuôi dưỡng kiêu ngạo, phân tán khỏi ơn gọi chính.",
              "Sau một thời gian, hoa trái là khiêm nhường và phục vụ hay là tự đề cao và khép kín?",
            ],
            [
              "Sầu khổ thiêng liêng",
              "Cảm giác khô khan, nặng nề nhưng thúc đẩy người cầu nguyện trở lại với Chúa, kiên trì trong điều thiện đã nhận ra.",
              "Ngay giữa sầu khổ, tôi có còn muốn tìm kiếm ý Chúa không, hay tôi chỉ muốn buông bỏ mọi sự?",
            ],
            [
              "“Nhím ngủ đông” nội tâm",
              "Những ám ảnh, vết thương, tham vọng ẩn sâu, chỉ lộ diện khi có biến cố lớn hoặc một quyết định then chốt.",
              "Khi phải đưa ra một quyết định quan trọng, điều gì trong tôi “xù lông” mạnh nhất và sợ phải mất mát điều gì?",
            ],
          ],
        },
      },
      {
        type: "paragraph",
        text: "Trong bối cảnh chương trình “31 Ngày Với Thánh I-Nhã”, ba phương pháp này không tồn tại tách rời nhau: Examen cung cấp chất liệu sống động của ngày sống, chiêm niệm I-Nhã đào sâu tương quan cá vị với Đức Kitô trong cầu nguyện, và phân định thần khí cho phép đọc các chuyển động nội tâm qua thời gian dài. Khi được thực hành song hành, chúng tạo thành một cơ chế học hỏi liên tục, trong đó kinh nghiệm đời sống, Lời Chúa và các nguyên tắc phân định hội tụ để định hình nên những lựa chọn trưởng thành và tự do hơn.",
      },
    ],
  },
  {
    id: "ngay-1-10",
    title:
      "Phân Tích Chuyên Sâu Tiến Trình Chuyển Hóa: Phá Vỡ Nhận Thức Cũ (Ngày 1 - 10)",
    content: [
      {
        type: "paragraph",
        text: 'Hành trình 31 ngày được kiến tạo với một logic sư phạm sắc bén. Mười ngày đầu tiên không đưa người tham gia ngay vào những cuộc chiến nội tâm khốc liệt, mà tập trung vào việc thiết lập một "đôi mắt mới" để nhìn nhận thực tại, đồng thời điều chỉnh lại những kỳ vọng, tái lập cấu trúc thói quen và dọn dẹp những tiếng ồn cản trở sự thinh lặng của tâm hồn.',
      },
      {
        type: "subheading",
        text: "Ngày 1 - Sự táo bạo của lời Kinh Dâng Hiến (Suscipe)",
      },
      {
        type: "paragraph",
        text: 'Sự kiện toàn triệt để được đặt làm viên gạch nền tảng ngay trong Ngày 1. Đối với nhiều tín hữu, việc lặp lại lời cầu nguyện của Chúa Giêsu: "Ý Cha thể hiện dưới đất cũng như trên trời" là một lời mời gọi phó thác mang tính chất cực đoan. Trong một xã hội đề cao quyền tự quyết và khao khát kiểm soát tuyệt đối cuộc đời, việc dám dâng lại cho Thiên Chúa toàn bộ trí nhớ, trí hiểu và ý chí bị xem là một sự tự sát về mặt bản ngã.',
      },
      {
        type: "blockquote",
        text: "Về mặt tâm lý học thiêng liêng, Thánh I-Nhã chỉ ra rằng đây chính là bước đệm tối thượng để phá vỡ xiềng xích của cái tôi, mở ra không gian vô tận cho ân sủng hoạt động và đưa con người đến đỉnh cao của tự do đích thực.",
      },
      {
        type: "subheading",
        text: "Ngày 2 - Gặp Chúa nơi những điều bé nhỏ (God in the Details)",
      },
      {
        type: "paragraph",
        text: "Tiến trình tháo gỡ một quan niệm sai lầm mang tính lịch sử: ý nghĩ rằng Thiên Chúa chỉ ngự trị trong các biến cố kỳ vĩ hoặc trong những phép lạ siêu nhiên. Ngài vĩ đại đến mức có thể ôm trọn toàn bộ cấu trúc vũ trụ, nhưng lại tinh tế đến mức can dự và yêu thương từng tiểu tiết nhỏ nhất trong đời sống con người. Khám phá này chữa lành căn bệnh vô cảm tâm linh, nơi con người thường bỏ lỡ ân sủng vì mải mê tìm kiếm những dấu tay vĩ đại mà phớt lờ những phép lạ vi mô diễn ra liên tục mỗi ngày.",
      },
      {
        type: "subheading",
        text: "Ngày 3 - Cách cầu nguyện như thường lệ thông qua Phút Hồi Tâm",
      },
      {
        type: "paragraph",
        text: "Examen biến việc nhìn lại một ngày từ một chuỗi thống kê sự kiện thành một cuộc đối thoại sống động. Người thực hành học cách đối diện với danh sách công việc dài dằng dặc, những cuộc gọi bất ngờ, hay những phiền toái gia đình không phải như những tác nhân gây stress, mà như một môi trường thực tế nơi Chúa Kitô đang chờ đợi để cùng giải quyết.",
      },
      {
        type: "subheading",
        text: "Ngày 4 - Ranh giới thánh nơi thư viện (A Thin Place at the Library)",
      },
      {
        type: "paragraph",
        text: 'Khái niệm "thin place" có nguồn gốc từ tâm linh dòng Celtic, ám chỉ những khoảnh khắc hoặc địa điểm mà bức màn ngăn cách giữa Trời và Đất mỏng đến mức con người có thể cảm nhận rõ rệt sự hòa quyện của cả hai. Việc sử dụng thư viện như một ví dụ minh họa nhằm mục đích dân chủ hóa sự thánh thiện, khẳng định tính bí tích của mọi không gian vật lý và biến những nơi chốn làm việc tầm thường thành đền thánh của sự chiêm niệm.',
      },
      {
        type: "subheading",
        text: "Ngày 5 - Ba lý do khiến bạn khó tĩnh lặng",
      },
      {
        type: "paragraph",
        text: "Trong một thế giới lấy tiếng ồn và sự xao nhãng làm chuẩn mực, tĩnh lặng trở thành một hành vi phản văn hóa. Sự khó khăn không đến từ âm thanh vật lý bên ngoài, mà bắt nguồn từ nỗi sợ hãi tâm lý phải đối diện với sự trống rỗng, những bóng tối vô thức và tiếng gọi đòi hỏi sự thay đổi tận căn từ Thiên Chúa. Nhận diện ba rào cản này là bước phân tâm học thiêng liêng cần thiết để giải phóng ý chí khỏi nhu cầu bị xao nhãng liên tục.",
      },
      {
        type: "subheading",
        text: "Ngày 6 - Thực hành lòng biết ơn",
      },
      {
        type: "blockquote",
        text: "Linh đạo I-Nhã xác định lòng biết ơn không chỉ là phép lịch sự với Đấng Tạo Hóa mà là một lăng kính nhận thức nền tảng. Giữa nhịp sống hối hả, việc dừng lại để chiêm nghiệm những ơn lành nhỏ bé giúp tái thiết lập sự cân bằng sinh hóa trong não bộ, xóa bỏ khuynh hướng tập trung vào sự thiếu hụt và làm bừng sáng sự linh thiêng trong những khoảnh khắc tưởng chừng vô vị.",
      },
      {
        type: "subheading",
        text: "Ngày 7 - Lắng nghe tiếng Chúa (Tuning In to God's Voice)",
      },
      {
        type: "paragraph",
        text: 'Sự lắng nghe này đòi hỏi việc sử dụng các "xúc tu" của linh hồn, phân biệt âm sắc của thần khí qua sự bình an sâu thẳm hay một sự thôi thúc nội tâm rõ rệt.',
      },
      {
        type: "subheading",
        text: "Ngày 8 - Biến To-Do Thành Ta-Da!",
      },
      {
        type: "paragraph",
        text: "Đây là một sự chuyển đổi nhận thức đầy tính sáng tạo. Những danh sách công việc (To-Do list) vốn gây áp lực và mệt mỏi được định hình lại thành những khoảnh khắc bùng nổ của ân sủng (Ta-Da). Bằng cách mang ý thức về sự hiện diện của Chúa vào từng công việc lặp đi lặp lại, sự nhàm chán của lao động trần thế được nâng lên thành hành vi cộng tác vào công trình sáng tạo liên lỉ của Thiên Chúa.",
      },
      {
        type: "subheading",
        text: "Ngày 9 - Cầu nguyện với đôi mắt trẻ thơ",
      },
      {
        type: "paragraph",
        text: 'Người trưởng thành thường bị sự chai sạn của kinh nghiệm sống che khuất tầm nhìn, khiến họ coi mọi quy luật tự nhiên là hiển nhiên. Cầu nguyện với đôi mắt trẻ thơ là việc tước bỏ những định kiến để nhìn thực tại bằng sự trong trẻo nguyên thủy, từ đó mở ra vô số "tin nhắn chưa đọc" mà Thiên Chúa liên tục gửi đến qua vạn vật.',
      },
      {
        type: "subheading",
        text: "Ngày 10 - Hoa mao lương và Cầu nguyện (Buttercups and Prayer)",
      },
      {
        type: "paragraph",
        text: "Nhìn một bông hoa nhỏ bé không chỉ là quan sát thực vật học, mà là một hành động chiêm niệm sâu sắc, nhìn thấy sự chăm sóc quan phòng của Đấng Hóa Công trên mọi tạo vật, qua đó khẳng định giá trị vô giá của sinh thể con người trước mặt Ngài.",
      },
    ],
  },
  {
    id: "ngay-11-21",
    title:
      "Động Lực Học Phân Định Và Những Cạm Bẫy Của Nội Tâm (Ngày 11 - 21)",
    content: [
      {
        type: "paragraph",
        text: "Khi nền tảng nhận thức đã được tái lập, từ Ngày 11 đến Ngày 21, hành trình tiến sâu vào tầng lớp vô thức, nơi diễn ra các cuộc chiến thiêng liêng thực sự. Đây là giai đoạn cung cấp các nguyên tắc cốt lõi của việc đối diện với những cám dỗ tinh vi và tháo gỡ các sợi dây trói buộc tự do nội tâm.",
      },
      {
        type: "subheading",
        text: "Ngày 11 - Ba công cụ của người hành hương của hy vọng",
      },
      {
        type: "paragraph",
        text: "Bản sắc của người theo linh đạo I-Nhã là một lữ khách thiêng liêng, người nhận thức rằng thế giới này không phải là đích đến cuối cùng. Ba công cụ này không phải là hành lý vật lý, mà là sự nhạy bén thiêng liêng, khả năng chịu đựng sự bất định và lòng cậy trông sâu sắc, giúp linh hồn liên tục tiến bước dù không nhìn thấy toàn bộ lộ trình rõ ràng.",
      },
      {
        type: "subheading",
        text: "Ngày 12 - Sự táo bạo của lòng khao khát (The Audacity of Co-Laboring with God)",
      },
      {
        type: "blockquote",
        text: "Linh đạo I-Nhã không coi lòng khao khát (desire) là bản năng tội lỗi cần triệt tiêu, mà xem đó là động lực thánh thiêng. Những khát vọng sâu thẳm, mạnh mẽ và chân chính nhất của trái tim con người, khi được thanh lọc, chính là tiếng nói của Thiên Chúa định hướng họ đến sự trọn vẹn.",
      },
      {
        type: "subheading",
        text: "Ngày 13 - Làm sao để nhận ra Chúa? (How Do I Know It's God?)",
      },
      {
        type: "paragraph",
        text: "Chân lý thần học khẳng định rằng sự nhận ra Chúa không đến từ các hiện tượng siêu nhiên cường điệu, mà từ sự gia tăng vững chắc của đức tin, hy vọng và tình yêu, cũng như một sự an ủi thiêng liêng mang tính lâu dài, khác biệt hoàn toàn với sự hưng phấn cảm xúc nhất thời, bốc đồng.",
      },
      {
        type: "subheading",
        text: "Ngày 14 - Chiêm niệm I-Nhã: Hãy để Chúa hành động",
      },
      {
        type: "paragraph",
        text: "Khác với sự suy tưởng (meditation) chủ yếu dựa trên sức lực của trí năng, chiêm niệm (contemplation) liên quan đến việc đặt mình vào không gian tĩnh lặng, vận dụng trí tưởng tượng và cảm xúc để tương tác với Thiên Chúa. Cơ chế ở đây là sự thụ động mang tính chủ động: thao viên thiết lập khung cảnh cầu nguyện, nhưng hoàn toàn buông bỏ quyền kiểm soát để ân sủng Chúa tự do khơi lên những cảm nghiệm.",
      },
      {
        type: "subheading",
        text: "Ngày 15 - Khi mục tiêu trở thành quyến luyến lệch lạc",
      },
      {
        type: "blockquote",
        text: 'Một kế hoạch, một sự nghiệp, một chức vụ, hay thậm chí một dự phóng đạo đức vốn ban đầu rất tốt đẹp, có thể nhanh chóng biến tướng thành một ngẫu tượng. Khi con người dính bén vào mục tiêu đến mức đánh mất sự tự do nội tâm, mục tiêu đó đã trở thành một thứ "ách nô lệ tinh vi" che khuất tầm nhìn thiêng liêng.',
      },
      {
        type: "subheading",
        text: "Ngày 16 - Tinh thần táo bạo từ Linh Thao",
      },
      {
        type: "paragraph",
        text: "Sự táo bạo của các tu sĩ Dòng Tên và những người thực hành Linh Thao không xuất phát từ khí chất bẩm sinh, sự liều lĩnh hay sự kiêu ngạo, mà là hoa trái trực tiếp của tình bạn thiết thân với Đức Kitô. Khi nhận thức được mình được yêu thương vô điều kiện và đồng hành cùng một Đấng vĩ đại, con người được trang bị dũng khí vượt qua mọi giới hạn sợ hãi.",
      },
      {
        type: "subheading",
        text: "Ngày 17 - Năm bước dọn mình gặp Chúa",
      },
      {
        type: "paragraph",
        text: "Năm bước dọn mình này tạo ra một khung chuẩn bị tâm lý chuẩn mực, đòi hỏi sự quảng đại và thái độ mở lòng. Sự gặp gỡ thiêng liêng không phải là một tai nạn ngẫu nhiên, mà là kết quả tất yếu của một mảnh đất tâm hồn đã được xới cày cẩn thận.",
      },
      {
        type: "subheading",
        text: "Ngày 18 - Khi thần dữ đội lốt thiên thần ánh sáng",
      },
      {
        type: "paragraph",
        text: 'Phân tích này được rút ra trực tiếp từ kinh nghiệm cá nhân của Thánh I-Nhã tại Barcelona. Đối với những linh hồn đã tiến xa trên con đường trọn lành, ma quỷ không cám dỗ bằng những tội lỗi nhục dục hay sự ác hiển nhiên. Thay vào đó, thần dữ sử dụng các "ảo ảnh tâm linh" - giả dạng thành ánh sáng, đi cùng hướng với lòng nhiệt thành đạo đức ban đầu để giành sự tin tưởng, rồi từ từ bẻ lái linh hồn sang sự kiêu ngạo tâm linh hoặc sự bất tuân.',
      },
      {
        type: "blockquote",
        text: "Nhận thức rằng trái tim là một chiến trường không có vùng trung lập đòi hỏi con người phải dùng hành động cụ thể, quyết liệt để cắt đứt những mưu mô giấu kín này.",
      },
      {
        type: "subheading",
        text: "Ngày 19 - Vượt qua tổn thương với Kinh Mân Côi",
      },
      {
        type: "paragraph",
        text: 'Sự đau khổ không bị gạt ra bên lề như một sự ô uế, mà được tích hợp hoàn toàn vào tiến trình chữa lành. Kinh Mân Côi trở thành phương tiện mầu nhiệm để dâng lên Chúa những "đêm tối" vô vọng nhất. Thông qua việc chiêm ngắm các mầu nhiệm Vui, Thương, Sáng, Mừng, người chịu tổn thương tìm thấy sự đồng điệu sâu sắc với cuộc khổ nạn của Đức Kitô.',
      },
      {
        type: "subheading",
        text: "Ngày 20 - Dám sống tự do",
      },
      {
        type: "blockquote",
        text: "Tự do trong linh đạo I-Nhã không phải là sự phóng túng muốn làm gì thì làm theo bản năng, mà là sự tự do hoàn toàn khỏi mọi quyến luyến lệch lạc, một sự bình tâm tuyệt đối trước vạn vật để có thể chọn lựa điều vinh danh Chúa nhất. Con người, với tất cả sự mỏng giòn của mình, hoàn toàn có khả năng trở nên giống Đức Kitô và trở thành bạn hữu thực sự của Đấng Tối Cao.",
      },
      {
        type: "subheading",
        text: 'Ngày 21 - Lời cảnh tỉnh: "Nhím ngủ đông"',
      },
      {
        type: "paragraph",
        text: 'Đây là một ẩn dụ xuất sắc trong tâm lý học thiêng liêng, đại diện cho những mầm mống bất an, sự kiêu ngạo ngủ ngầm hay những khát vọng ích kỷ được bọc dưới một lớp vỏ đạo đức hoàn hảo. Trong môi trường bình yên, những "con nhím" này dường như vô hại, nhưng khi bị đánh thức bởi một quyết định quan trọng hay một nghịch cảnh bất ngờ, chúng sẽ xù lông, đâm những chiếc gai nhọn gây tổn thương tàn khốc. Quá trình phân định do đó đòi hỏi một sự đào xới liên tục, trung thực đến tàn nhẫn để lật tẩy những động cơ ẩn giấu tận đáy lòng.',
      },
    ],
  },
  {
    id: "ngay-22-31",
    title:
      "Tái Thiết Lập Sứ Mạng, Hành Động Và Đỉnh Cao Của Sự Chiêm Niệm (Ngày 22 - 31)",
    content: [
      {
        type: "paragraph",
        text: "Sau khi dọn dẹp nội tâm và vượt qua các cạm bẫy, giai đoạn cuối cùng của chuỗi 31 ngày tập trung vào việc tái vũ trang người thực hành bằng sự kiên định, khả năng đối diện với nghịch lý, và thôi thúc biến chiêm niệm thành hành động quyết liệt (Contemplation in Action).",
      },
      {
        type: "subheading",
        text: "Ngày 22 - Dám tách biệt: Dũng khí của người tĩnh tâm",
      },
      {
        type: "paragraph",
        text: 'Hành động tách biệt mình khỏi những thói quen thường nhật, dập tắt tiếng ồn kỹ thuật số và cô lập khỏi các mối quan hệ xã hội trong một thời gian ngắn đòi hỏi lòng dũng cảm to lớn. Dám bước vào không gian tĩnh tâm là dám đánh cược, dám phó thác hoàn toàn để đạt được sự tha thứ sâu sắc, thấu hiểu căn tính đích thực của mình và xây dựng tình bạn mật thiết với Jesus.',
      },
      {
        type: "subheading",
        text: "Ngày 23 - Những người hành hương của hy vọng",
      },
      {
        type: "paragraph",
        text: "Phân tích triết học và thần học về khái niệm hy vọng ở ngày này vạch rõ ranh giới giữa một sự lạc quan ngây thơ, mơ mộng và một đức cậy thiêng liêng bền bỉ. Trích dẫn tư tưởng uyên thâm của Thánh Thomas Aquinas và cái nhìn đầy chất thơ của thi hào Emily Dickinson, ngày này làm nổi bật rằng hy vọng là một loại sức mạnh nội tại siêu nhiên, giúp linh hồn neo đậu vững chắc vào lời hứa của Thiên Chúa.",
      },
      {
        type: "subheading",
        text: "Ngày 24 - Những bối rối lành mạnh",
      },
      {
        type: "paragraph",
        text: "Không phải mọi sự bối rối, nghi ngờ đều là kết quả của ma quỷ hay sự suy giảm đức tin. Đôi khi, chính Thiên Chúa trực tiếp can thiệp để đảo lộn những hệ thống niềm tin cứng nhắc, đập tan những điều con người tưởng mình đã biết chắc chắn về thần học. Sự đổ vỡ này tạo ra một sự \"bối rối lành mạnh\", là điều kiện tất yếu để đưa đức tin tiến lên một tầm mức trưởng thành cao hơn.",
      },
      {
        type: "subheading",
        text: "Ngày 25 - Dưới ánh sáng: Nhận thức rõ hơn về chính mình",
      },
      {
        type: "paragraph",
        text: "Tương tự như việc cần một nguồn sáng quang học đủ mạnh để nhìn rõ từng tì vết trên khuôn mặt trong gương, việc tự nhận thức tâm hồn đòi hỏi Ánh Sáng của Thiên Chúa chiếu rọi. Ánh sáng thiêng liêng không chiếu xuống nhằm mục đích lên án hay trừng phạt, mà đóng vai trò như một ánh sáng chẩn đoán y khoa, phơi bày chính xác tình trạng bệnh lý của linh hồn để mang lại sự chữa lành tận gốc.",
      },
      {
        type: "subheading",
        text: "Ngày 26 - Hãy đi và làm cho thế giới bừng cháy",
      },
      {
        type: "blockquote",
        text: "Sứ mạng loan báo Tin Mừng không bị giới hạn trong việc truyền bá các học thuyết khô khan hay tranh luận thần học, mà là lan tỏa ngọn lửa nhiệt huyết và tình yêu của Đức Kitô. Sức mạnh của nó lớn đến mức khiến người thực hành không thể giữ đặc ân đó cho riêng mình mà bị thôi thúc phải dấn thân, hành động để biến đổi thế giới.",
      },
      {
        type: "subheading",
        text: "Ngày 27 - Dám kiến tạo cái đẹp",
      },
      {
        type: "paragraph",
        text: "Thiên Chúa không chỉ mặc khải qua chân lý trí tuệ và sự thiện luân lý, mà còn qua cái đẹp hữu hình. Việc dám sáng tạo nghệ thuật, dấn thân vào thơ ca, hội họa hay âm nhạc, ngay cả khi tác phẩm không chứa đựng các biểu tượng tôn giáo trực tiếp, vẫn mang một nét táo bạo thiêng liêng sâu sắc. Bởi lẽ, cái đẹp đích thực luôn là một phản ảnh tự nhiên của Đấng Tạo Hóa.",
      },
      {
        type: "subheading",
        text: "Ngày 28 - Kinh Xin Ơn Quảng Đại (Ad Maiorem Dei Gloriam)",
      },
      {
        type: "paragraph",
        text: "Ngày thứ 28 đặt ra một đòi hỏi tột bậc về sự thuần khiết trong ý hướng: làm mọi sự không phải vì mong đợi phần thưởng, không phải vì sợ hãi sự trừng phạt, mà với khao khát duy nhất và cao cả nhất là thực thi Thánh ý. Việc từ bỏ triệt để các động cơ thứ cấp để đạt đến sự tự hiến hoàn toàn chính là biểu hiện rực rỡ nhất của nguyên lý trung tâm Ad Maiorem Dei Gloriam.",
      },
      {
        type: "subheading",
        text: "Ngày 29 - Dũng khí kết bạn cùng Thiên Chúa",
      },
      {
        type: "blockquote",
        text: "Vượt qua mọi hình ảnh mang tính đe dọa về một vị thẩm phán nghiêm khắc hay một quân vương xa xôi, linh đạo I-Nhã mời gọi sự táo bạo tột cùng để xem Thiên Chúa như một người bạn tri kỷ. Trong tình bạn này, có sự đối thoại cởi mở, có sự tổn thương, có sự sẻ chia nỗi đau và có sự tin tưởng tuyệt đối.",
      },
      {
        type: "subheading",
        text: "Ngày 30 - Áp dụng ngũ quan khi cầu nguyện",
      },
      {
        type: "paragraph",
        text: "Việc ngửi mùi bụi của con đường Jerusalem, nghe tiếng sóng vỗ ở hồ Galilee hay tưởng tượng cái chạm vào áo choàng của Đức Kitô giúp đập tan sự trì trệ của lý trí. Trí tưởng tượng, thay vì là nơi sản sinh ra ảo ảnh, được thánh hóa trở thành phương tiện chuyên chở ân sủng, kết nối trực tiếp con người hiện đại với các biến cố cứu độ trong quá khứ.",
      },
      {
        type: "subheading",
        text: "Ngày 31 - Thánh I-Nhã: Vị Thánh của đau khổ và biến động",
      },
      {
        type: "paragraph",
        text: 'I-Nhã Loyola, từ một hiệp sĩ đầy kiêu hãnh khao khát vinh quang trần thế, trở thành một cựu binh gãy chân, tan vỡ mọi hoài bão sau trận chiến Pamplona. Nhưng chính tại tận cùng của sự biến động, thất bại và mất mát tột độ đó, ngài đã tìm thấy Chúa. Thông điệp khép lại khẳng định rằng: sự đau khổ, những thay đổi không mong muốn và thất bại trong cuộc đời không còn là dấu chấm hết, mà chính là một chất xúc tác thiêng liêng mạnh mẽ nhất, một "ranh giới thánh" minh chứng cho sự sống lại và đổi mới liên lỉ.',
      },
    ],
  },
  {
    id: "tam-ly",
    title:
      "Tác Động Tâm Lý Học Và Hệ Quả Của Việc Thực Hành Phân Định Dài Hạn",
    content: [
      {
        type: "paragraph",
        text: "Việc phân tách và áp dụng 31 ngày Linh Thao vào cuộc sống không chỉ mang ý nghĩa siêu nhiên mà còn có tác động mạnh mẽ đến sức khỏe tâm lý và cấu trúc thần kinh não bộ của người thực hành. Các khái niệm thần học của Thánh I-Nhã thể hiện một sự tương đồng đáng kinh ngạc với các nguyên lý tâm lý trị liệu hiện đại [3].",
      },
      {
        type: "paragraph",
        text: "Theo ước tính gánh nặng bệnh tật toàn cầu, các rối loạn lo âu và trầm cảm đã ảnh hưởng đến khoảng 359 triệu và 332 triệu người trên toàn thế giới vào năm 2021, chiếm hơn 9% tổng gánh nặng bệnh tật và hơn 60% các rối loạn sức khỏe tâm thần [8]. Những con số này cho thấy nhu cầu cấp thiết về các thực hành thiêng liêng và tâm lý có khả năng tái cấu trúc nhận thức, giúp con người tái lập ý nghĩa và niềm hy vọng trong đời sống hằng ngày.",
      },
      {
        type: "paragraph",
        text: "Gần đây, một thử nghiệm lâm sàng ngẫu nhiên có đối chứng (RCT) thực hiện trên 115 sinh viên đại học đã cung cấp bằng chứng thực nghiệm rõ nét. Mặc dù thử nghiệm chỉ kéo dài hai tuần tập trung vào việc thực hành Phút Hồi Tâm (Examen) hàng ngày, kết quả đã báo cáo sự gia tăng đáng kể (có ý nghĩa thống kê) về mức độ ý nghĩa cuộc sống (life meaning), sự hài lòng với cuộc sống (satisfaction with life), và niềm hy vọng (hope) so với nhóm đối chứng [4]. Thử nghiệm cho kết luận rằng sự nhấn mạnh vào lòng biết ơn và việc lên kế hoạch định hướng cho ngày hôm sau (bước 2 và bước 5 của Examen) đóng vai trò then chốt trong việc thúc đẩy sức khỏe tâm lý [4].",
      },
      {
        type: "paragraph",
        text: 'Khái niệm về "quyến luyến lệch lạc" thực chất là mô tả sớm nhất về các dạng nghiện hành vi và sự phụ thuộc tâm lý [1][2]. Khi phân tích về chủ nghĩa hoàn hảo, bài học chỉ ra khuynh hướng con người đánh đồng giá trị bản thân với những thành tựu họ đạt được - đây là một "hệ thống niềm tin suy nhược" tạo ra áp lực khổng lồ. Việc thực hành Examen và dâng hiến (Suscipe) giải phóng cá nhân khỏi chủ nghĩa hoàn hảo này.',
      },
      {
        type: "blockquote",
        text: "Việc thực hành tĩnh lặng và biết ơn là các bài tập tái định hình thần kinh (neuroplasticity). Sự thinh lặng giúp giảm mức cortisol, trong khi việc ghi nhận các an ủi thiêng liêng kích thích sản sinh dopamine và serotonin, rèn luyện não bộ nhìn thấy các khía cạnh tích cực của thực tại.",
      },
      {
        type: "table",
        caption:
          "Thách Thức Tâm Lý Hiện Đại và Giải Pháp qua Chương Trình 31 Ngày",
        data: {
          headers: [
            "Thách thức tâm lý/tinh thần",
            "Phương pháp giải quyết",
            "Cơ chế phục hồi và chuyển hóa",
          ],
          rows: [
            [
              "Sự kiệt quệ và mất phương hướng do danh sách công việc quá tải.",
              'Biến "To-Do" thành "Ta-Da" và thực hành Phút Hồi Tâm (Examen) hàng ngày.',
              "Thay đổi lăng kính nhận thức: từ gánh nặng lao động sang việc đồng lao cộng khổ và tìm thấy Chúa trong mọi sự gián đoạn [4].",
            ],
            [
              "Ám ảnh chủ nghĩa hoàn hảo và dính bén vào các mục tiêu thế tục.",
              'Nhận diện "quyến luyến lệch lạc" và thực hành lời Kinh Dâng Hiến (Suscipe) để buông bỏ kiểm soát.',
              "Xóa bỏ ngẫu tượng hóa thành tựu; khẳng định giá trị vô điều kiện của bản thân trước Thiên Chúa [2].",
            ],
            [
              "Tổn thương tâm lý vô thức và sự lừa dối của nội tâm.",
              'Áp dụng quy tắc phân định thần khí, nhận diện "thiên thần ánh sáng" và "nhím ngủ đông".',
              "Buộc cá nhân phải trung thực đến tàn nhẫn với động cơ sâu xa, loại bỏ ảo tưởng đạo đức.",
            ],
            [
              "Chấn thương (Trauma), đau khổ và sự tuyệt vọng trước nghịch cảnh.",
              "Vượt qua tổn thương qua Kinh Mân Côi và tấm gương đời sống biến động của Thánh I-Nhã.",
              "Tích hợp đau khổ vào tiến trình cứu độ, biến vết thương thành nơi giao tiếp với sự thương khó của Đức Kitô [5][7].",
            ],
          ],
        },
      },
      {
        type: "paragraph",
        text: 'Thông qua sự kết hợp giữa các phương pháp chiêm niệm bằng ngũ quan và cơ chế lặp lại (Repetition), người thực hành không chỉ hiểu lý thuyết thần học bằng lý trí, mà thực sự "tiêu hóa" và thẩm thấu chúng vào hệ thống niềm tin cốt lõi. Cường độ nhận thức được phân bổ hợp lý trong 31 ngày giúp hệ thần kinh có thời gian điều chỉnh, biến những phản xạ thiêng liêng trở thành bản năng tự nhiên.',
      },
    ],
  },
  {
    id: "duc-ket",
    title: "Đúc Kết",
    content: [
      {
        type: "paragraph",
        text: 'Phân tích sâu rộng cấu trúc toàn bộ chương trình "31 Ngày Với Thánh I-Nhã" chứng minh rằng đây không phải là một chuỗi các bài tĩnh tâm rời rạc, mà là một hệ thống tái lập trình nhận thức, tâm lý và thần học toàn diện. Chương trình khởi đi từ việc phá vỡ các cấu trúc định kiến cũ về ranh giới giữa đời và đạo, đào sâu vào việc chẩn đoán các chuyển động vi tế của linh hồn qua sự phân định thần khí, và cuối cùng tái vũ trang người thực hành bằng sự tự do nội tâm, dũng khí, và một nhãn quan chiêm niệm nhạy bén.',
      },
      {
        type: "blockquote",
        text: 'Với tư cách là những "người hành hương của hy vọng", họ sống trọn vẹn lý tưởng chiêm niệm trong hành động, sẵn sàng vượt qua mọi giới hạn để thực thi thánh ý và "làm cho thế giới bừng cháy" bằng ngọn lửa của tình yêu và sự thật.',
      },
      {
        type: "paragraph",
        text: "Trong một thế giới đang bị kiệt sức bởi tốc độ, áp lực và sự phân mảnh, tiến trình 31 ngày cung cấp một giải pháp trị liệu và thăng tiến tâm linh vượt thời gian. Những cá nhân hoàn thành cuộc hành trình này không bị kêu gọi trốn chạy khỏi thế giới, mà ngược lại, họ được trang bị để thâm nhập sâu hơn vào lòng thực tại. Việc duy trì những kỹ năng được tôi luyện trong 31 ngày này, đặc biệt là sự thinh lặng và Phút Hồi Tâm, sẽ thiết lập một lá chắn vĩnh cửu bảo vệ sự bình an nội tâm giữa muôn vàn biến động.",
      },
    ],
  },
  {
    id: "nguon",
    title: "Nguồn Trích Dẫn",
    content: [
      {
        type: "paragraph",
        text: "IgnatianSpirituality.com. (n.d.). *31 Days with Saint Ignatius*. Loyola Press. Truy xuất vào ngày 26 tháng 2, 2026, từ https://www.ignatianspirituality.com/31-days-with-saint-ignatius/",
      },
      {
        type: "paragraph",
        text: "Domínguez-Morano, C. (n.d.). *Psychodynamics of the Ignatian Exercises*. Jesuit Sources. https://jesuitsources.bc.edu/psychodynamics-of-the-ignatian-exercises/",
      },
      {
        type: "paragraph",
        text: "Watson, W., S.J. (2018, August 6). The psychological insights of St. Ignatius Loyola. *America Magazine*. https://www.americamagazine.org/faith/2018/08/06/psychological-insights-st-ignatius-loyola/",
      },
      {
        type: "paragraph",
        text: "[Authors not specified in abstract]. (n.d.). A randomized controlled trial assessing the psychological effects of an Examen-based practice. *PMC*. https://pmc.ncbi.nlm.nih.gov/articles/PMC11950006/",
      },
      {
        type: "paragraph",
        text: "Jesuit Institute. (n.d.). *St. Ignatius of Loyola and Severe Depression*. https://www.jesuitinstitute.org/the-way/st-ignatius-of-loyola-and-severe-depression",
      },
      {
        type: "paragraph",
        text: "Croft, G. (n.d.). [Article on Ignatian Spirituality]. *The Way*. https://www.theway.org.uk/back/s001Croft.pdf",
      },
      {
        type: "paragraph",
        text: "Ignaziana. (n.d.). *Psychology and Ignatian Spirituality: Status Quaestionis*. https://ignaziana.org/rivista/37-2/psychology-and-ignatian-spirituality-status-questionis/",
      },
      {
        type: "paragraph",
        text: "World Health Organization. (2023). *World health statistics 2023: Monitoring health for the SDGs, sustainable development goals*. World Health Organization. https://www.who.int/data/gho/data/indicators/indicator-details/GHO/estimated-population-based-prevalence-of-depression",
      },
      {
        type: "paragraph",
        text: 'Ban Truyền Thông Dòng Tên Việt Nam (JESCOM). (n.d.). *"31 Ngày Với Thánh I-Nhã" - Khám phá linh đạo I-Nhã và làm mới đời sống thiêng liêng*. Truy xuất vào ngày 26 tháng 2, 2026, từ https://dongten.net/31-ngay-voi-thanh-i-nha-kham-pha-linh-dao-i-nha-va-lam-moi-doi-song-thieng-lieng/',
      },
    ],
  },
];

