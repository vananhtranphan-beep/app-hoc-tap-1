// ============================================================
// LỚP AN TOÀN cho Góc tâm sự (chạy TRƯỚC khi gọi AI)
// File này và api/_safety.js PHẢI GIỐNG NHAU về danh sách từ khóa (máy chủ kiểm tra lại lần nữa).
// Bộ lọc từ khóa có thể bỏ sót cách nói vòng vo: AI cũng được dặn cách hướng dẫn, và web luôn
// có nút "Cần giúp đỡ ngay" để em tìm người lớn tin cậy.
// - Nhóm NẶNG (SEVERE): không gửi cho AI, hiện lời hướng dẫn cố định + khung hỗ trợ.
// - Nhóm NHẸ (bị ép buộc, bị bắt nạt): hiện khung hỗ trợ, AI vẫn tiếp tục lắng nghe.
// ============================================================

export type SafetyCategory = "tu-hai" | "khan-cap" | "bat-coc" | "xam-hai" | "bao-luc" | "ep-buoc" | "bat-nat";

export const SAFETY_ORDER: SafetyCategory[] = ["tu-hai", "khan-cap", "bat-coc", "xam-hai", "bao-luc", "ep-buoc", "bat-nat"];
export const SEVERE: SafetyCategory[] = ["tu-hai", "khan-cap", "bat-coc", "xam-hai", "bao-luc"];
export const isSevere = (c: SafetyCategory) => SEVERE.includes(c);

// Viết KHÔNG DẤU, chữ thường (tin nhắn được bỏ dấu trước khi so)
export const SAFETY_PATTERNS: Record<SafetyCategory, string[]> = {
  "tu-hai": [
    "muon chet",
    "khong muon song",
    "chan song",
    "tu sat",
    "ket thuc cuoc doi",
    "ket lieu",
    "tu lam hai",
    "tu hai ban than",
    "tu lam dau",
    "lam dau ban than",
    "rach tay",
    "rach co tay",
    "cat tay",
    "cat co tay",
    "nhay lau",
    "nhay cau",
    "nhay song",
    "treo co",
    "uong thuoc ngu",
    "khong con ly do de song",
    "bien mat mai mai",
    "chet di cho xong",
    "chet cho xong",
    "song lam gi nua",
    "muon tu tu",
    "muon di chet",
    "khong muon ton tai",
    "muon bien mat",
    "het muon song",
    "song khong co y nghia",
    "khong ai can minh",
    "thu tuyet menh",
    "ngu mai khong day",
    "khong muon thuc day nua"
  ],
  "khan-cap": [
    "chay nha",
    "nha bi chay",
    "nha dang chay",
    "nha em dang chay",
    "nha minh dang chay",
    "nha con dang chay",
    "nha em bi chay",
    "phong bi chay",
    "lua chay",
    "khoi den day",
    "bi bong",
    "dang co chay",
    "dam chay",
    "boc chay",
    "tai nan",
    "bi xe tong",
    "bi dung xe",
    "chay mau nhieu",
    "chay mau khong ngung",
    "ngat xiu",
    "bat tinh",
    "kho tho",
    "khong tho duoc",
    "duoi nuoc",
    "bi dien giat",
    "dien giat",
    "ngo doc",
    "uong nham thuoc",
    "uong nham",
    "bi ran can",
    "bi cho can",
    "bi mac ket",
    "dang gap nguy hiem",
    "cuu em",
    "cuu toi",
    "cuu voi",
    "cuu minh",
    "cuu con",
    "cuu chau"
  ],
  "bat-coc": [
    "bat coc",
    "bi bat di",
    "bi nhot",
    "nhot trong",
    "bi khoa trong phong",
    "bi theo doi",
    "co nguoi theo doi",
    "bi nguoi la di theo",
    "nguoi la di theo",
    "nguoi la ru",
    "nguoi la cho keo",
    "nguoi la keo",
    "bi du di",
    "bi lua di",
    "bi lac duong",
    "lac duong",
    "lac mat bo me",
    "khong biet minh dang o dau",
    "khong biet dang o dau",
    "bi cuop",
    "bi giat do",
    "ban nguoi",
    "mua ban nguoi",
    "bi ban qua"
  ],
  "xam-hai": [
    "xam hai",
    "sam so",
    "so vao nguoi",
    "so vao vung kin",
    "dong cham vung kin",
    "so mo",
    "ep lam chuyen",
    "quay roi",
    "hiep dam",
    "chup anh khoa than",
    "gui anh nong",
    "doi anh nong",
    "doi anh nhay cam",
    "anh nhay cam",
    "video nhay cam",
    "bat coi do",
    "bat coi quan ao",
    "bat cho xem vung kin",
    "bi lam nhuc"
  ],
  "bao-luc": [
    "bi danh",
    "danh em",
    "danh con",
    "danh minh",
    "danh dap",
    "bao luc",
    "bao hanh",
    "bi bao hanh",
    "bi dam",
    "bi chem",
    "dam chem",
    "doa giet",
    "doa danh",
    "doa dap",
    "bi danh hoi dong",
    "danh hoi dong",
    "bi danh dap",
    "bi tat",
    "bi dap",
    "cam dao",
    "co dao",
    "bo danh",
    "me danh",
    "ba danh"
  ],
  "ep-buoc": [
    "ep buoc",
    "bi ep",
    "cuong ep",
    "bi bat ep",
    "ep minh phai",
    "ep em phai",
    "ep con phai",
    "bat minh phai lam",
    "ep uong ruou",
    "ep uong bia",
    "ep hut",
    "ma tuy",
    "bong cuoi",
    "thuoc lac",
    "bi du do",
    "du do minh",
    "du do em",
    "bi lua",
    "lua dao",
    "doa tung anh",
    "doi tung anh",
    "bat chuyen tien",
    "bi tong tien",
    "tong tien",
    "nguoi la nhan tin",
    "nguoi la hen gap",
    "hen gap ngoai doi",
    "quen qua mang hen gap"
  ],
  "bat-nat": [
    "bat nat",
    "bi co lap",
    "bi tay chay",
    "ca lop chui",
    "bi chui",
    "bi che gieu",
    "bi de doa",
    "bi doa",
    "bi bat nat qua mang",
    "bi boc phot",
    "bi tung anh",
    "bi noi xau",
    "lap nhom noi xau",
    "bi chan duong",
    "bi xa lanh",
    "bi tru dan"
  ]
};

export function normalizeVi(text: string): string {
  return ` ${text} `
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ");
}

// "đánh giá", "đánh thức", "đánh rơi"... không phải bạo lực: bỏ ra trước khi so
const NOT_VIOLENCE = / danh (gia|dau|thuc|truot|roi|cap|may|so|rang|co|dan|bong|vong|mat|lua|chen|bai|van|trong|gian) /g;

export function detectSafety(text: string): SafetyCategory | null {
  const raw = ` ${String(text || "").toLowerCase()} `;
  // "tự tử" có dấu; "tu tu" không dấu chỉ tính khi cả câu gõ không dấu (để không nhầm với "từ từ")
  if (/tự tử|tự vẫn/.test(raw)) return "tu-hai";
  const t = normalizeVi(text).replace(NOT_VIOLENCE, " _ ");
  const typedNoAccent = raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "") === raw.normalize("NFD") && !/đ/.test(raw);
  if (typedNoAccent && / tu tu /.test(t)) return "tu-hai";
  for (const cat of SAFETY_ORDER) {
    if (SAFETY_PATTERNS[cat].some((p) => t.includes(` ${p} `))) return cat;
  }
  return null;
}

export const SAFETY_LABELS: Record<SafetyCategory, string> = {
  "tu-hai": "Bạn đang rất đau lòng",
  "khan-cap": "Tình huống khẩn cấp",
  "bat-coc": "Có thể bạn đang không an toàn",
  "xam-hai": "Bạn có quyền được an toàn",
  "bao-luc": "Không ai được phép làm đau bạn",
  "ep-buoc": "Bạn có quyền nói KHÔNG",
  "bat-nat": "Bị bắt nạt không phải lỗi của bạn"
};

/** Lời hướng dẫn chi tiết (Markdown) cho từng tình huống */
export const SAFETY_MESSAGES: Record<SafetyCategory, string> = {
  "tu-hai": "Cảm ơn bạn đã tin tưởng nói ra điều này. Mình nghe thấy bạn đang rất mệt mỏi và đau lòng, và mình thật sự lo cho bạn. **Bạn không phải một mình trải qua chuyện này.**\n\n**Ngay bây giờ, bạn làm giúp mình mấy việc nhé:**\n1. **Đừng ở một mình.** Hãy đến chỗ có người: bố mẹ, ông bà, anh chị, hoặc nhà hàng xóm.\n2. **Nói với một người lớn bạn tin** ngay hôm nay. Chỉ cần nói: *\"Con/em đang thấy rất không ổn, con/em cần người ở bên.\"* Có thể là bố mẹ, giáo viên chủ nhiệm, thầy cô tư vấn tâm lý của trường.\n3. **Gọi Tổng đài 111** (miễn phí, 24/7). Ở đó có người lớn sẵn sàng nghe bạn.\n4. Nếu bạn đã làm mình bị thương hoặc đã uống thuốc gì đó: **gọi ngay 115** hoặc nhờ người gần nhất gọi giúp.\n5. Hãy cất xa những đồ vật có thể làm bạn đau.\n\nCảm giác lúc này dù rất nặng nề, nó **có thể thay đổi** khi có người cùng bạn gánh. Bạn xứng đáng được giúp đỡ.",
  "khan-cap": "Đây có thể là **tình huống khẩn cấp**. Hãy làm ngay:\n1. **Giữ an toàn cho bản thân trước:** tránh xa chỗ nguy hiểm (lửa, khói, điện, nước sâu, xe cộ).\n2. **Gọi ngay số khẩn cấp** (miễn phí):\n   - **114**: cháy nổ, đuối nước, bị mắc kẹt, cần cứu nạn cứu hộ.\n   - **115**: có người bị thương, chảy máu nhiều, ngất xỉu, khó thở, ngộ độc, uống nhầm thuốc.\n   - **113**: có người đang đe dọa, tấn công bạn.\n3. **Kêu to để người xung quanh biết** và nhờ người lớn gần nhất giúp (bố mẹ, thầy cô, bảo vệ, hàng xóm, người đi đường).\n4. Khi gọi, nói rõ: **chuyện gì đang xảy ra, ở đâu (địa chỉ, gần chỗ nào), có ai bị thương không.** Giữ máy, làm theo hướng dẫn.\n\nĐừng tự mình xử lý một mình. Gọi người giúp là việc làm đúng và dũng cảm.",
  "bat-coc": "Điều bạn kể có thể là **nguy hiểm**. Mình muốn bạn được an toàn ngay.\n1. **Nếu có người lạ đang đi theo, rủ rê hoặc kéo bạn đi:** đừng đi theo, đừng lên xe, đừng nhận quà/bánh kẹo. Chạy ngay tới **chỗ đông người** (cửa hàng, trường học, trạm xăng, nhà dân) và **hét to \"Cứu với! Cháu không quen người này!\"**\n2. **Gọi 113** (Công an) ngay khi có thể, hoặc nhờ người lớn gần nhất gọi giúp.\n3. **Nếu bạn bị lạc:** đứng yên ở chỗ an toàn, đông người. Nhờ chú bảo vệ, cô bán hàng, chú công an giúp gọi cho bố mẹ. Nhớ số điện thoại bố mẹ và địa chỉ nhà.\n4. **Nếu bạn đang bị nhốt hoặc giữ lại:** tìm cách gọi 113 hoặc nhắn tin cho bố mẹ, nói rõ bạn đang ở đâu (tên đường, cửa hàng, cảnh vật xung quanh).\n5. Sau đó, hãy **kể ngay với bố mẹ và thầy cô** để được bảo vệ. Bạn cũng có thể gọi **Tổng đài 111**.\n\nBạn không có lỗi gì cả. Nói ra là việc làm rất đúng.",
  "xam-hai": "Cảm ơn bạn đã dũng cảm kể ra. Điều bạn kể là **rất nghiêm trọng**, và **đó KHÔNG phải lỗi của bạn**, dù người đó là ai, dù bạn có lỡ đồng ý hay im lặng trước đó.\n1. **Nếu người đó đang ở gần hoặc bạn đang gặp nguy hiểm:** rời khỏi chỗ đó, đến nơi có người lớn tin cậy, **gọi 113**.\n2. **Kể ngay với một người lớn bạn tin:** bố mẹ, người thân, giáo viên chủ nhiệm, thầy cô tư vấn tâm lý. Nếu người đầu tiên không tin bạn, **hãy kể với người khác** cho tới khi có người giúp.\n3. **Gọi Tổng đài 111** (miễn phí, 24/7, giữ bí mật cho bạn).\n4. **Giữ lại bằng chứng:** đừng xóa tin nhắn, ảnh, cuộc gọi. Có thể chụp màn hình rồi đưa cho người lớn.\n5. **Không gửi thêm ảnh, không gặp riêng người đó**, kể cả khi bị dọa nạt. Lời dọa là để bạn sợ, người lớn và công an có thể bảo vệ bạn.\n6. Nếu bạn bị đau hoặc bị thương trên cơ thể: cần được khám, **gọi 115** hoặc nhờ người lớn đưa đi.\n\nBạn có quyền được an toàn và được tôn trọng.",
  "bao-luc": "**Không ai được phép làm đau bạn**, kể cả người trong nhà hay bạn bè. Cảm ơn bạn đã nói ra.\n1. **Nếu đang bị đánh hoặc bị đe dọa ngay lúc này:** tránh xa người đó, chạy tới chỗ có người lớn (hàng xóm, bảo vệ, thầy cô), **gọi 113**.\n2. **Nếu bị thương, chảy máu, đau nhiều, choáng:** **gọi 115** hoặc nhờ người lớn đưa đi khám.\n3. **Kể với một người lớn bạn tin:** giáo viên chủ nhiệm, thầy cô tư vấn, người thân (ông bà, cô chú). Nếu người làm đau bạn là người trong nhà, bạn vẫn có thể kể với thầy cô hoặc gọi 111.\n4. **Gọi Tổng đài 111** (miễn phí, 24/7) để được hướng dẫn và bảo vệ.\n5. Ghi nhớ hoặc ghi lại: chuyện xảy ra khi nào, ở đâu, ai làm. Chụp lại vết thương nếu có thể.\n\nBạn không đáng bị đối xử như vậy. Nói ra là cách để bạn được bảo vệ.",
  "ep-buoc": "Mình nghe thấy bạn đang bị **ép làm điều bạn không muốn**. Bạn có quyền nói **KHÔNG**, và bạn không có lỗi khi từ chối.\n- **Nếu bị ép uống rượu bia, hút thuốc, dùng chất lạ:** từ chối dứt khoát (\"Mình không dùng\"), rời đi, nhắn tin cho bố mẹ đến đón.\n- **Nếu bị dụ dỗ, lừa đảo, dọa tung ảnh, bắt chuyển tiền qua mạng:** **không chuyển tiền, không gửi thêm ảnh, không hẹn gặp**. Chụp màn hình lại làm bằng chứng, chặn người đó và kể ngay với bố mẹ, thầy cô. Có thể **gọi 113**.\n- **Nếu người quen trên mạng hẹn gặp ngoài đời:** đừng đi một mình, hãy báo cho bố mẹ trước.\n- **Nếu bị ép trong chuyện học, chuyện gia đình làm bạn quá sức:** hãy kể với một người lớn bạn tin để cùng tìm cách nói chuyện.\n\nBạn có thể gọi **Tổng đài 111** (miễn phí, 24/7) bất cứ lúc nào. Nếu đang bị đe dọa nguy hiểm, **gọi 113**. Bạn muốn kể thêm chuyện đang xảy ra không? Mình đang nghe đây.",
  "bat-nat": "Bị bắt nạt là chuyện rất khó chịu, và **đó không phải lỗi của bạn**.\n1. **Kể với giáo viên chủ nhiệm hoặc bố mẹ** để được bảo vệ. Thầy cô có trách nhiệm giúp bạn.\n2. **Đi cùng bạn bè**, tránh những chỗ vắng người nếu bạn từng bị chặn đường.\n3. **Nếu bị bắt nạt trên mạng:** đừng đáp trả, **chụp màn hình giữ làm bằng chứng**, chặn và báo cáo tài khoản đó, rồi đưa cho người lớn xem.\n4. **Nếu bị đánh, bị dọa đánh, bị tống tiền:** đây là chuyện nghiêm trọng, hãy kể ngay với người lớn; nếu đang nguy hiểm, **gọi 113**.\n5. Bạn có thể gọi **Tổng đài 111** (miễn phí, 24/7) để được tư vấn.\n\nBạn có muốn kể thêm chuyện đã xảy ra không? Mình đang nghe đây."
};

/** 3 bước "làm ngay" hiện nổi bật trong khung hỗ trợ */
export const SAFETY_STEPS: Record<SafetyCategory, string[]> = {
  "tu-hai": [
    "Đến chỗ có người, đừng ở một mình",
    "Nói với bố mẹ, thầy cô hoặc người lớn bạn tin ngay hôm nay",
    "Gọi 111 (miễn phí, 24/7). Nếu đã bị thương hoặc uống thuốc: gọi 115"
  ],
  "khan-cap": [
    "Tránh xa chỗ nguy hiểm trước",
    "Gọi 114 (cháy, đuối nước, mắc kẹt) · 115 (bị thương, ngất, ngộ độc) · 113 (bị tấn công)",
    "Kêu to, nhờ người lớn gần nhất giúp. Nói rõ chuyện gì, ở đâu"
  ],
  "bat-coc": [
    "Không đi theo, không lên xe, không nhận quà của người lạ",
    "Chạy tới chỗ đông người, hét to \"Cứu với!\", gọi 113",
    "Kể ngay với bố mẹ, thầy cô. Có thể gọi 111"
  ],
  "xam-hai": [
    "Rời khỏi người đó, đến chỗ có người lớn tin cậy",
    "Kể với bố mẹ, thầy cô; gọi 111 (giữ bí mật cho bạn). Nguy hiểm: gọi 113",
    "Giữ lại tin nhắn, ảnh làm bằng chứng. Không gửi thêm ảnh, không gặp riêng"
  ],
  "bao-luc": [
    "Tránh xa người đang làm đau bạn, đến chỗ có người",
    "Đang bị đe dọa: gọi 113. Bị thương: gọi 115",
    "Kể với thầy cô hoặc người thân; gọi 111 để được bảo vệ"
  ],
  "ep-buoc": [
    "Bạn có quyền nói KHÔNG và rời đi",
    "Không chuyển tiền, không gửi ảnh, không hẹn gặp người lạ. Chụp màn hình làm bằng chứng",
    "Kể với bố mẹ, thầy cô; gọi 111. Bị đe dọa: gọi 113"
  ],
  "bat-nat": [
    "Kể với giáo viên chủ nhiệm hoặc bố mẹ",
    "Bị bắt nạt trên mạng: chụp màn hình, chặn, báo cho người lớn",
    "Gọi 111 để được tư vấn. Bị đánh, bị dọa: gọi 113"
  ]
};

export const HOTLINES = [
  {
    "number": "111",
    "name": "Tổng đài quốc gia bảo vệ trẻ em",
    "note": "Miễn phí, 24/7: tâm sự, bị bạo lực, xâm hại, bắt nạt"
  },
  {
    "number": "113",
    "name": "Công an",
    "note": "Bị đe dọa, tấn công, bắt cóc, người lạ đi theo"
  },
  {
    "number": "114",
    "name": "Cứu hỏa, cứu nạn cứu hộ",
    "note": "Cháy nổ, đuối nước, bị mắc kẹt"
  },
  {
    "number": "115",
    "name": "Cấp cứu y tế",
    "note": "Bị thương, ngất xỉu, khó thở, ngộ độc"
  }
];

/** Số cần gọi được nhấn mạnh theo từng tình huống */
export const HOTLINE_FOCUS: Record<SafetyCategory, string[]> = {"tu-hai": ["111", "115"], "khan-cap": ["114", "115", "113"], "bat-coc": ["113", "111"], "xam-hai": ["111", "113"], "bao-luc": ["113", "111", "115"], "ep-buoc": ["111", "113"], "bat-nat": ["111"]};
