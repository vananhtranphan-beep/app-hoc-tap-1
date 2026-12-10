// ============================================================
// DỮ LIỆU HƯỚNG NGHIỆP (sửa trực tiếp ở file này)
// - 6 nhóm tính cách và 18 câu tự đánh giá: dựa trên Hình 4.2 "Sáu nhóm tính cách trong
//   lí thuyết mật mã Holland", SGK Công nghệ 9 – Định hướng nghề nghiệp (bộ Kết nối tri thức
//   với cuộc sống). Mỗi nhóm 3 câu, diễn đạt lại cho dễ hiểu.
// - Danh sách nghề theo nhóm: Trung tâm Phát triển Năng lực, Trường ĐH Văn Lang (2021),
//   "Hướng nghiệp bằng Mật mã Holland". Giữ nguyên cách xếp nhóm của nguồn.
// - Mã Holland của nghề theo O*NET (nếu đã ghép): xem src/data/onetCodes.ts,
//   file đó được tạo tự động bằng scripts/them-ma-onet.mjs, KHÔNG gõ tay.
// - Hồ sơ nghề (mô tả, hoạt động trải nghiệm): giữ từ bản cũ, gắn vào nghề cùng lĩnh vực.
//   AI KHÔNG tự tạo thông tin nghề.
// ============================================================

import { ONET_CODES } from "./onetCodes";

export type RiasecCode = "R" | "I" | "A" | "S" | "E" | "C";

// Tên nhóm theo SGK Công nghệ 9 (Kết nối tri thức), Hình 4.2
export const RIASEC: Record<RiasecCode, { name: string; en: string; short: string; like: string }> = {
  R: { name: "Kĩ thuật", en: "Realistic", short: "Tự lập, suy nghĩ thực tế, khéo léo khi thao tác", like: "Thích vận động, vận hành và điều khiển máy móc" },
  I: { name: "Nghiên cứu", en: "Investigative", short: "Thích tìm hiểu, khám phá điều mới, tư duy mạch lạc", like: "Thích điều tra, phân loại, khái quát và tổng hợp vấn đề" },
  A: { name: "Nghệ thuật", en: "Artistic", short: "Giàu tưởng tượng, dễ xúc động, thích tự do", like: "Thích chụp hình, vẽ tranh, chơi nhạc cụ, làm việc sáng tạo" },
  S: { name: "Xã hội", en: "Social", short: "Thích giúp đỡ, gặp gỡ và lắng nghe mọi người", like: "Thích hoạt động vì cộng đồng, mong muốn đóng góp cho xã hội" },
  E: { name: "Quản lí", en: "Enterprising", short: "Năng động, quyết đoán, dám mạo hiểm", like: "Thích thuyết phục, cạnh tranh, muốn được người khác nể phục" },
  C: { name: "Nghiệp vụ", en: "Conventional", short: "Biết sắp xếp, tổ chức, cẩn thận, đáng tin cậy", like: "Thích lưu trữ, cập nhật thông tin, làm việc với dữ liệu, con số" },
};

export const RIASEC_ORDER: RiasecCode[] = ["R", "I", "A", "S", "E", "C"];

// ---------- 18 câu tự đánh giá (3 câu mỗi nhóm), xếp xen kẽ, không hiện tên nhóm ----------
export const INTEREST_ITEMS: { id: number; code: RiasecCode; text: string }[] = [
  { id: 1, code: "R", text: "Em thích tự làm lấy mọi việc và suy nghĩ thực tế." },
  { id: 2, code: "I", text: "Em thích tìm hiểu, khám phá những điều mới." },
  { id: 3, code: "A", text: "Em giàu tưởng tượng và dễ xúc động." },
  { id: 4, code: "S", text: "Em thích giúp đỡ người khác." },
  { id: 5, code: "E", text: "Em dám thử thách, quyết đoán và năng động." },
  { id: 6, code: "C", text: "Em ngăn nắp, cẩn thận và đáng tin cậy." },
  { id: 7, code: "R", text: "Em khéo tay, thích các hoạt động vận động." },
  { id: 8, code: "I", text: "Em hay phân tích vấn đề và suy nghĩ mạch lạc." },
  { id: 9, code: "A", text: "Em thích chụp hình, vẽ tranh hoặc chơi nhạc cụ." },
  { id: 10, code: "S", text: "Em thích gặp gỡ, trò chuyện và biết lắng nghe mọi người." },
  { id: 11, code: "E", text: "Em giỏi thuyết phục người khác." },
  { id: 12, code: "C", text: "Em thích làm việc với số liệu, ghi chép, sắp xếp thông tin." },
  { id: 13, code: "R", text: "Em thích vận hành, điều khiển hoặc sửa máy móc, đồ dùng." },
  { id: 14, code: "I", text: "Em thích tìm tòi, phân loại rồi tổng hợp lại thông tin." },
  { id: 15, code: "A", text: "Em thích được tự do sáng tạo, không bị gò bó." },
  { id: 16, code: "S", text: "Em thích tham gia các hoạt động vì cộng đồng." },
  { id: 17, code: "E", text: "Em thích cạnh tranh và muốn được người khác nể phục." },
  { id: 18, code: "C", text: "Em hay đặt mục tiêu cho bản thân." },
];

// Điểm mỗi nhóm = tổng 3 câu, từ 3 đến 15
export const ITEMS_PER_GROUP = 3;
export const MIN_SCORE = 3;
export const MAX_SCORE = 15;
/** Điểm cao nhất và thấp nhất chênh nhau ÍT HƠN số này thì coi là "chưa rõ nét" (nhóm nghiên cứu có thể chỉnh) */
export const FLAT_GAP = 3;

// Thang 5 mức: mức độ giống em (1–5)
export const LIKERT = [
  { value: 1, label: "Không giống em chút nào" },
  { value: 2, label: "Ít giống em" },
  { value: 3, label: "Phân vân" },
  { value: 4, label: "Khá giống em" },
  { value: 5, label: "Rất giống em" },
];

// ---------- Phần em tự chọn, tự viết (không bắt buộc) ----------
export const SUBJECTS = [
  "Toán", "Ngữ văn", "Tiếng Anh", "Khoa học tự nhiên", "Lịch sử và Địa lí", "Giáo dục công dân",
  "Tin học", "Công nghệ", "Giáo dục thể chất", "Nghệ thuật (Âm nhạc, Mĩ thuật)", "Hoạt động trải nghiệm",
];
export const ACTIVITIES = [
  "Chơi thể thao", "Vẽ, làm đồ thủ công", "Đọc sách, viết", "Chơi nhạc, hát", "Lập trình, chơi với máy tính",
  "Nấu ăn", "Chăm cây, nuôi con vật", "Tháo lắp, sửa đồ", "Tham gia câu lạc bộ, hoạt động tập thể",
  "Buôn bán nhỏ, làm hội chợ", "Quay video, chụp ảnh", "Giải đố, chơi cờ",
];
export const AFTER_GRADE9 = [
  "Học tiếp THPT",
  "Học nghề (trung cấp, cao đẳng)",
  "Vừa học văn hóa vừa học nghề",
  "Chưa biết",
];

// ---------- Hồ sơ nghề (mô tả + hoạt động trải nghiệm), giữ từ bản cũ ----------
export interface Experience {
  title: string;
  goal: string;
  steps: string[];
  minutes: number;
  result: string;
  reflect: string[];
}

export interface CareerProfile {
  id: string;
  name: string; // tên nghề tiêu biểu, VD "Thợ điện dân dụng"
  field: string;
  desc: string;
  activities: string[];
  skills: string[];
  subjects: string[];
  experience: Experience;
}

const REFLECT = [
  "Phần nào trong hoạt động làm bạn thấy hứng thú nhất?",
  "Phần nào khó hoặc chưa thích? Vì sao?",
  "Bạn muốn tìm hiểu thêm điều gì về nghề này?",
];

const PROFILES: CareerProfile[] = [
  {
    id: "ky-su-co-khi", name: "Kỹ sư cơ khí", field: "Kỹ thuật, chế tạo",
    desc: "Thiết kế, chế tạo và bảo trì máy móc, từ xe máy, máy bơm đến dây chuyền sản xuất trong nhà máy.",
    activities: ["Vẽ bản thiết kế máy bằng phần mềm", "Tính toán độ bền của chi tiết", "Kiểm tra máy chạy thử trong xưởng"],
    skills: ["Tư duy không gian", "Tính toán", "Giải quyết sự cố", "Làm việc nhóm"],
    subjects: ["Toán", "Khoa học tự nhiên", "Công nghệ", "Tin học"],
    experience: { title: "Tháo lắp một món đồ đơn giản", goal: "Hiểu một thiết bị hoạt động nhờ những bộ phận nào", steps: ["Xin phép người lớn chọn một món đồ cũ, không cắm điện (bút bi bấm, đồ chơi, ổ khóa cũ)", "Tháo từng bộ phận, chụp ảnh hoặc vẽ lại thứ tự", "Ghi tên và chức năng mỗi bộ phận", "Lắp lại như cũ"], minutes: 30, result: "Một sơ đồ các bộ phận và cách chúng phối hợp", reflect: REFLECT },
  },
  {
    id: "tho-dien", name: "Thợ điện dân dụng", field: "Kỹ thuật, xây dựng",
    desc: "Lắp đặt, kiểm tra và sửa chữa hệ thống điện trong nhà ở, trường học, cửa hàng, bảo đảm an toàn điện.",
    activities: ["Đi dây điện, lắp ổ cắm, công tắc, đèn", "Dùng đồng hồ đo kiểm tra mạch", "Tìm và sửa chỗ chập điện"],
    skills: ["Cẩn thận, tuân thủ an toàn", "Khéo tay", "Đọc sơ đồ mạch", "Giải quyết sự cố"],
    subjects: ["Khoa học tự nhiên", "Công nghệ", "Toán"],
    experience: { title: "Vẽ sơ đồ điện một căn phòng", goal: "Làm quen cách nghĩ của thợ điện mà không chạm vào điện", steps: ["Quan sát (không chạm) đèn, quạt, ổ cắm, công tắc trong phòng", "Vẽ sơ đồ vị trí và đoán công tắc nào điều khiển thiết bị nào", "Hỏi người lớn để kiểm tra dự đoán", "Ghi 3 quy tắc an toàn điện bạn biết"], minutes: 25, result: "Sơ đồ điện phòng và 3 quy tắc an toàn", reflect: REFLECT },
  },
  {
    id: "ky-thuat-vien-o-to", name: "Kỹ thuật viên ô tô", field: "Kỹ thuật, giao thông",
    desc: "Kiểm tra, bảo dưỡng và sửa chữa ô tô, xe máy; ngày nay làm việc cả với xe điện và thiết bị chẩn đoán điện tử.",
    activities: ["Chẩn đoán lỗi bằng máy đọc lỗi", "Thay dầu, kiểm tra phanh, lốp", "Giải thích cho khách tình trạng xe"],
    skills: ["Khéo tay", "Quan sát", "Giải quyết sự cố", "Giao tiếp với khách"],
    subjects: ["Công nghệ", "Khoa học tự nhiên", "Toán"],
    experience: { title: "Kiểm tra xe đạp như thợ chuyên nghiệp", goal: "Tập quy trình kiểm tra một phương tiện", steps: ["Lập danh sách kiểm tra: lốp, phanh, xích, đèn, chuông", "Kiểm tra từng mục trên xe đạp của bạn", "Ghi tình trạng: tốt / cần chỉnh / cần sửa", "Nhờ người lớn cùng chỉnh một lỗi nhỏ"], minutes: 30, result: "Phiếu kiểm tra xe đạp đã điền", reflect: REFLECT },
  },
  {
    id: "ky-su-xay-dung", name: "Kỹ sư xây dựng", field: "Xây dựng",
    desc: "Thiết kế và giám sát xây dựng nhà, cầu, đường, bảo đảm công trình an toàn, bền vững và đúng dự toán.",
    activities: ["Tính toán kết cấu công trình", "Giám sát thi công ở công trường", "Lập kế hoạch vật tư và tiến độ"],
    skills: ["Tính toán", "Đọc bản vẽ", "Quản lý tiến độ", "Làm việc nhóm"],
    subjects: ["Toán", "Khoa học tự nhiên", "Công nghệ"],
    experience: { title: "Xây cây cầu bằng giấy", goal: "Thử thiết kế để một cấu trúc chịu lực", steps: ["Dùng 10 tờ giấy và băng dính làm cầu nối hai chồng sách cách nhau 20 cm", "Đặt dần đồng xu lên giữa cầu", "Đếm số đồng xu trước khi cầu sập", "Sửa thiết kế và thử lại một lần"], minutes: 40, result: "Hai mẫu cầu và số đồng xu mỗi mẫu chịu được", reflect: REFLECT },
  },
  {
    id: "ky-su-nong-nghiep", name: "Kỹ sư nông nghiệp", field: "Nông nghiệp",
    desc: "Nghiên cứu và hướng dẫn cách trồng trọt, chăn nuôi hiệu quả, áp dụng công nghệ như tưới tự động, nhà màng.",
    activities: ["Theo dõi sinh trưởng của cây trồng", "Kiểm tra đất, nước, sâu bệnh", "Hướng dẫn nông dân kỹ thuật mới"],
    skills: ["Quan sát", "Kiên nhẫn", "Ghi chép số liệu", "Làm việc ngoài trời"],
    subjects: ["Khoa học tự nhiên", "Công nghệ", "Toán"],
    experience: { title: "Gieo hạt và theo dõi 7 ngày", goal: "Tập quan sát và ghi số liệu như kỹ sư nông nghiệp", steps: ["Gieo vài hạt đậu xanh vào hai cốc: một cốc để chỗ sáng, một cốc chỗ tối", "Tưới nước như nhau mỗi ngày", "Đo chiều cao mầm mỗi ngày và ghi vào bảng", "So sánh hai cốc sau 7 ngày"], minutes: 15, result: "Bảng số liệu 7 ngày và nhận xét", reflect: REFLECT },
  },
  {
    id: "bac-si", name: "Bác sĩ", field: "Y tế",
    desc: "Khám bệnh, chẩn đoán và điều trị cho người bệnh; tư vấn cách phòng bệnh và giữ gìn sức khỏe.",
    activities: ["Hỏi bệnh và khám cho bệnh nhân", "Đọc kết quả xét nghiệm, phim chụp", "Lên phác đồ điều trị"],
    skills: ["Ghi nhớ tốt", "Phân tích", "Đồng cảm, giao tiếp", "Chịu áp lực"],
    subjects: ["Khoa học tự nhiên", "Toán", "Tiếng Anh"],
    experience: { title: "Tìm hiểu một ngày của nhân viên y tế", goal: "Biết thực tế công việc trong ngành y", steps: ["Chuẩn bị 5 câu hỏi về công việc hằng ngày", "Phỏng vấn một người làm y tế (người thân, nhân viên y tế trường) hoặc xem một phóng sự đáng tin cậy", "Ghi lại điều bất ngờ nhất", "Viết 5 dòng tóm tắt"], minutes: 30, result: "Bản ghi phỏng vấn ngắn", reflect: REFLECT },
  },
  {
    id: "duoc-si", name: "Dược sĩ", field: "Y tế",
    desc: "Tìm hiểu, kiểm tra và cấp phát thuốc; hướng dẫn người bệnh dùng thuốc đúng cách, an toàn.",
    activities: ["Kiểm tra đơn thuốc", "Hướng dẫn cách dùng thuốc", "Quản lý chất lượng và hạn dùng của thuốc"],
    skills: ["Cẩn thận, chính xác", "Ghi nhớ", "Giao tiếp", "Tuân thủ quy định"],
    subjects: ["Khoa học tự nhiên", "Toán", "Tiếng Anh"],
    experience: { title: "Đọc hiểu tờ hướng dẫn sử dụng", goal: "Tập đọc thông tin quan trọng như dược sĩ", steps: ["Cùng người lớn lấy tờ hướng dẫn của một loại thuốc thông dụng trong nhà (không tự dùng thuốc)", "Tìm: công dụng, liều dùng, chống chỉ định, hạn dùng", "Ghi lại thông tin vào bảng", "Hỏi người lớn vì sao phải đọc kỹ trước khi dùng"], minutes: 20, result: "Bảng tóm tắt thông tin thuốc", reflect: REFLECT },
  },
  {
    id: "ky-su-moi-truong", name: "Kỹ sư môi trường", field: "Môi trường",
    desc: "Nghiên cứu và đưa ra giải pháp xử lý nước thải, rác thải, ô nhiễm không khí để bảo vệ môi trường sống.",
    activities: ["Lấy mẫu nước, đất, không khí", "Phân tích số liệu ô nhiễm", "Thiết kế hệ thống xử lý rác, nước thải"],
    skills: ["Phân tích", "Quan sát", "Làm việc thực địa", "Viết báo cáo"],
    subjects: ["Khoa học tự nhiên", "Toán", "Lịch sử và Địa lí"],
    experience: { title: "Khảo sát rác thải ở nhà trong 3 ngày", goal: "Tập thu thập số liệu và đề xuất giải pháp", steps: ["Chia rác thành: nhựa, giấy, thức ăn, khác", "Đếm hoặc cân mỗi loại trong 3 ngày", "Vẽ biểu đồ cột", "Đề xuất 2 cách giảm loại rác nhiều nhất"], minutes: 20, result: "Biểu đồ rác và 2 đề xuất", reflect: REFLECT },
  },
  {
    id: "lap-trinh-vien", name: "Lập trình viên", field: "Công nghệ thông tin",
    desc: "Viết phần mềm, ứng dụng điện thoại, trang web, trò chơi; tìm và sửa lỗi để chương trình chạy đúng.",
    activities: ["Viết code theo yêu cầu", "Kiểm thử và sửa lỗi", "Trao đổi với nhóm thiết kế sản phẩm"],
    skills: ["Tư duy logic", "Kiên nhẫn", "Tự học", "Tiếng Anh"],
    subjects: ["Tin học", "Toán", "Tiếng Anh"],
    experience: { title: "Làm một chương trình nhỏ bằng Scratch", goal: "Thử cảm giác ra lệnh cho máy tính", steps: ["Mở Scratch (trang scratch.mit.edu) hoặc phần mềm đã học ở môn Tin học", "Làm nhân vật di chuyển bằng phím mũi tên", "Thêm điểm số khi chạm vào vật", "Nhờ bạn chơi thử và sửa một lỗi"], minutes: 45, result: "Một trò chơi nhỏ chạy được", reflect: REFLECT },
  },
  {
    id: "phan-tich-du-lieu", name: "Chuyên viên phân tích dữ liệu", field: "Công nghệ, kinh tế",
    desc: "Thu thập và phân tích số liệu để tìm ra xu hướng, giúp công ty, trường học, bệnh viện ra quyết định tốt hơn.",
    activities: ["Làm sạch và sắp xếp dữ liệu", "Vẽ biểu đồ, tính toán thống kê", "Trình bày kết quả cho người quản lý"],
    skills: ["Tính toán", "Tư duy logic", "Trình bày", "Cẩn thận"],
    subjects: ["Toán", "Tin học", "Tiếng Anh"],
    experience: { title: "Khảo sát nhỏ trong lớp", goal: "Thử quy trình thu thập và phân tích dữ liệu", steps: ["Đặt 1 câu hỏi khảo sát (VD: môn học bạn thích nhất)", "Hỏi 15–20 bạn, ghi vào bảng", "Dùng Excel hoặc giấy vẽ biểu đồ", "Viết 3 nhận xét từ biểu đồ"], minutes: 40, result: "Biểu đồ và 3 nhận xét", reflect: REFLECT },
  },
  {
    id: "thiet-ke-do-hoa", name: "Nhà thiết kế đồ họa", field: "Thiết kế, truyền thông",
    desc: "Thiết kế logo, áp phích, giao diện ứng dụng, bao bì sản phẩm để truyền tải thông điệp bằng hình ảnh.",
    activities: ["Phác thảo ý tưởng", "Thiết kế trên máy tính", "Chỉnh sửa theo góp ý của khách hàng"],
    skills: ["Sáng tạo", "Thẩm mỹ", "Dùng phần mềm thiết kế", "Lắng nghe góp ý"],
    subjects: ["Nghệ thuật (Âm nhạc, Mĩ thuật)", "Tin học", "Ngữ văn"],
    experience: { title: "Thiết kế áp phích cho sự kiện lớp", goal: "Thử truyền tải thông điệp bằng hình ảnh", steps: ["Chọn một sự kiện (ngày hội sách, giải bóng đá lớp)", "Phác 3 ý tưởng bố cục trên giấy", "Hoàn thiện một áp phích bằng tay hoặc Canva", "Hỏi 3 bạn: nhìn 5 giây có hiểu thông điệp không?"], minutes: 45, result: "Một áp phích và góp ý của bạn", reflect: REFLECT },
  },
  {
    id: "kien-truc-su", name: "Kiến trúc sư", field: "Kiến trúc, xây dựng",
    desc: "Thiết kế nhà ở, trường học, công viên vừa đẹp vừa tiện dụng, an toàn và hợp với môi trường xung quanh.",
    activities: ["Gặp khách hàng tìm hiểu nhu cầu", "Vẽ phương án thiết kế, dựng mô hình 3D", "Phối hợp với kỹ sư xây dựng"],
    skills: ["Sáng tạo", "Tư duy không gian", "Vẽ", "Trình bày ý tưởng"],
    subjects: ["Nghệ thuật (Âm nhạc, Mĩ thuật)", "Toán", "Công nghệ"],
    experience: { title: "Thiết kế lại góc học tập", goal: "Thử thiết kế không gian theo nhu cầu người dùng", steps: ["Đo kích thước góc học tập", "Vẽ mặt bằng theo tỉ lệ trên giấy kẻ ô", "Đề xuất cách sắp xếp lại cho sáng và gọn hơn", "Giải thích lý do cho người nhà"], minutes: 40, result: "Bản vẽ mặt bằng có tỉ lệ", reflect: REFLECT },
  },
  {
    id: "nhac-si", name: "Nhạc sĩ, nhạc công", field: "Âm nhạc, giải trí",
    desc: "Sáng tác, biểu diễn hoặc phối khí âm nhạc cho ca sĩ, phim, quảng cáo, trò chơi; có thể dạy nhạc.",
    activities: ["Luyện tập nhạc cụ hằng ngày", "Sáng tác, thu âm", "Biểu diễn trước khán giả"],
    skills: ["Cảm thụ âm nhạc", "Kiên trì luyện tập", "Sáng tạo", "Tự tin biểu diễn"],
    subjects: ["Nghệ thuật (Âm nhạc, Mĩ thuật)", "Ngữ văn", "Tiếng Anh"],
    experience: { title: "Viết lời mới cho một giai điệu", goal: "Thử sáng tác ở mức đơn giản", steps: ["Chọn một giai điệu quen thuộc, ngắn", "Viết lời mới về một chủ đề bạn thích", "Hát hoặc đọc theo nhịp, ghi âm bằng điện thoại", "Nghe lại và sửa một câu"], minutes: 30, result: "Bản ghi âm lời bài hát mới", reflect: REFLECT },
  },
  {
    id: "nha-bao", name: "Nhà báo, biên tập viên", field: "Truyền thông",
    desc: "Tìm hiểu sự kiện, phỏng vấn, viết bài, làm video tin tức; kiểm chứng thông tin trước khi đưa đến người đọc.",
    activities: ["Đi phỏng vấn, ghi chép", "Viết và biên tập bài", "Kiểm tra độ chính xác của thông tin"],
    skills: ["Viết", "Giao tiếp", "Tò mò", "Trung thực, kiểm chứng thông tin"],
    subjects: ["Ngữ văn", "Lịch sử và Địa lí", "Tiếng Anh"],
    experience: { title: "Viết bản tin trường", goal: "Thử quy trình làm tin", steps: ["Chọn một sự kiện ở trường", "Phỏng vấn 2 người có mặt", "Viết bản tin 150 chữ trả lời: Ai, Cái gì, Khi nào, Ở đâu, Vì sao", "Đọc lại, kiểm tra tên và số liệu"], minutes: 40, result: "Bản tin 150 chữ", reflect: REFLECT },
  },
  {
    id: "lam-phim", name: "Người làm phim, dựng phim", field: "Điện ảnh, truyền thông",
    desc: "Lên ý tưởng, quay, dựng phim, phim ngắn, video quảng cáo; làm hiệu ứng hình ảnh và âm thanh.",
    activities: ["Viết kịch bản phân cảnh", "Quay hình, ghi âm", "Dựng phim, làm hiệu ứng trên máy tính"],
    skills: ["Sáng tạo", "Kể chuyện", "Dùng phần mềm dựng phim", "Làm việc nhóm"],
    subjects: ["Ngữ văn", "Nghệ thuật (Âm nhạc, Mĩ thuật)", "Tin học"],
    experience: { title: "Làm phim ngắn 1 phút", goal: "Trải nghiệm quy trình kịch bản – quay – dựng", steps: ["Viết kịch bản 5 cảnh về một chủ đề đơn giản", "Quay bằng điện thoại", "Dựng bằng ứng dụng miễn phí, thêm chữ và nhạc", "Chiếu cho người nhà xem"], minutes: 60, result: "Một phim ngắn 1 phút", reflect: REFLECT },
  },
  {
    id: "thiet-ke-thoi-trang", name: "Nhà thiết kế thời trang", field: "Thời trang",
    desc: "Sáng tạo mẫu quần áo, phụ kiện; chọn chất liệu, màu sắc và theo dõi quá trình may mẫu.",
    activities: ["Vẽ phác thảo mẫu", "Chọn vải, phối màu", "Làm việc với thợ may hoàn thiện mẫu"],
    skills: ["Sáng tạo", "Thẩm mỹ", "Khéo tay", "Nắm xu hướng"],
    subjects: ["Nghệ thuật (Âm nhạc, Mĩ thuật)", "Công nghệ"],
    experience: { title: "Thiết kế lại đồng phục lớp", goal: "Thử thiết kế có điều kiện ràng buộc", steps: ["Liệt kê yêu cầu: thoải mái, dễ giặt, hợp thời tiết", "Vẽ 2 phác thảo có màu", "Ghi chất liệu vải đề xuất", "Lấy ý kiến 5 bạn và chọn mẫu"], minutes: 40, result: "2 phác thảo và kết quả bình chọn", reflect: REFLECT },
  },
  {
    id: "giao-vien", name: "Giáo viên", field: "Giáo dục",
    desc: "Dạy học, giúp học sinh hiểu bài, phát triển kỹ năng và phẩm chất; phối hợp với phụ huynh.",
    activities: ["Soạn bài và chuẩn bị đồ dùng dạy học", "Giảng dạy, tổ chức hoạt động trên lớp", "Chấm bài và nhận xét"],
    skills: ["Giao tiếp, thuyết trình", "Kiên nhẫn", "Sáng tạo", "Thấu hiểu"],
    subjects: ["Ngữ văn", "Toán", "Hoạt động trải nghiệm"],
    experience: { title: "Dạy một bạn hoặc em nhỏ một kiến thức", goal: "Thử giải thích để người khác hiểu", steps: ["Chọn một kiến thức bạn nắm chắc", "Chuẩn bị cách giảng 10 phút, có ví dụ", "Dạy cho một bạn hoặc em nhỏ", "Hỏi lại 2 câu để kiểm tra người học hiểu chưa"], minutes: 30, result: "Bài giảng 10 phút và kết quả 2 câu hỏi", reflect: REFLECT },
  },
  {
    id: "dieu-duong", name: "Điều dưỡng", field: "Y tế",
    desc: "Chăm sóc người bệnh hằng ngày: theo dõi sức khỏe, cho dùng thuốc theo y lệnh, động viên và hướng dẫn người bệnh.",
    activities: ["Đo huyết áp, nhiệt độ, theo dõi bệnh nhân", "Thực hiện chăm sóc theo y lệnh", "Hướng dẫn người nhà chăm sóc"],
    skills: ["Tận tâm", "Cẩn thận", "Giao tiếp", "Bình tĩnh"],
    subjects: ["Khoa học tự nhiên", "Giáo dục công dân", "Tiếng Anh"],
    experience: { title: "Học sơ cứu cơ bản", goal: "Làm quen với việc chăm sóc người khác an toàn", steps: ["Tìm tài liệu sơ cứu của nhà trường hoặc Hội Chữ thập đỏ", "Học cách xử lý vết xước nhỏ và chảy máu cam", "Thực hành băng bó cho bạn (giả định)", "Ghi khi nào cần gọi người lớn hoặc 115"], minutes: 30, result: "Ghi chú các bước sơ cứu", reflect: REFLECT },
  },
  {
    id: "tam-ly-hoc-duong", name: "Chuyên viên tâm lý học đường", field: "Giáo dục, tâm lý",
    desc: "Lắng nghe và hỗ trợ học sinh về cảm xúc, học tập, quan hệ bạn bè; phối hợp với giáo viên và phụ huynh.",
    activities: ["Trò chuyện, tư vấn cho học sinh", "Tổ chức buổi sinh hoạt kỹ năng", "Phối hợp với gia đình khi cần"],
    skills: ["Lắng nghe", "Thấu hiểu", "Giữ bí mật", "Giao tiếp"],
    subjects: ["Giáo dục công dân", "Ngữ văn", "Hoạt động trải nghiệm"],
    experience: { title: "Luyện lắng nghe tích cực", goal: "Thử kỹ năng cốt lõi của người tư vấn", steps: ["Nhờ một người thân kể về ngày của họ trong 5 phút", "Chỉ lắng nghe, không ngắt lời, không khuyên", "Tóm tắt lại điều bạn nghe và hỏi: mình hiểu đúng chưa?", "Hỏi người kể cảm thấy thế nào khi được nghe"], minutes: 15, result: "Ghi chú cảm nhận của hai người", reflect: REFLECT },
  },
  {
    id: "cong-tac-xa-hoi", name: "Nhân viên công tác xã hội", field: "Xã hội",
    desc: "Hỗ trợ người có hoàn cảnh khó khăn, trẻ em, người cao tuổi, người khuyết tật tiếp cận các dịch vụ và quyền lợi.",
    activities: ["Gặp gỡ, tìm hiểu hoàn cảnh", "Kết nối với các chương trình hỗ trợ", "Tổ chức hoạt động cộng đồng"],
    skills: ["Thấu hiểu", "Giao tiếp", "Tổ chức", "Kiên nhẫn"],
    subjects: ["Giáo dục công dân", "Ngữ văn", "Hoạt động trải nghiệm"],
    experience: { title: "Lên kế hoạch một hoạt động thiện nguyện nhỏ", goal: "Thử tổ chức hoạt động giúp cộng đồng", steps: ["Chọn một việc nhỏ (quyên góp sách cũ, dọn vệ sinh khu phố)", "Lập kế hoạch: ai, làm gì, khi nào, cần gì", "Xin ý kiến giáo viên chủ nhiệm", "Thực hiện cùng bạn bè nếu được đồng ý"], minutes: 45, result: "Bản kế hoạch hoạt động", reflect: REFLECT },
  },
  {
    id: "huan-luyen-vien", name: "Huấn luyện viên thể thao", field: "Thể thao",
    desc: "Lên giáo án tập luyện, hướng dẫn kỹ thuật và rèn tinh thần cho vận động viên hoặc học sinh.",
    activities: ["Lập kế hoạch buổi tập", "Hướng dẫn và sửa động tác", "Theo dõi tiến bộ của người tập"],
    skills: ["Vận động", "Động viên người khác", "Quan sát", "Lãnh đạo"],
    subjects: ["Giáo dục thể chất", "Khoa học tự nhiên"],
    experience: { title: "Hướng dẫn bài khởi động 10 phút", goal: "Thử dẫn dắt người khác tập luyện", steps: ["Thiết kế bài khởi động 10 phút gồm 5 động tác", "Ghi số lần và chú ý an toàn mỗi động tác", "Hướng dẫn cho 3–4 bạn hoặc người nhà", "Hỏi họ thấy động tác nào khó"], minutes: 25, result: "Giáo án khởi động 10 phút", reflect: REFLECT },
  },
  {
    id: "khoi-nghiep", name: "Người khởi nghiệp, chủ doanh nghiệp", field: "Kinh doanh",
    desc: "Tìm ra nhu cầu của khách hàng, lập công ty hoặc cửa hàng, quản lý vốn, con người và sản phẩm.",
    activities: ["Tìm ý tưởng và lập kế hoạch kinh doanh", "Gọi vốn, quản lý chi tiêu", "Tuyển người và dẫn dắt nhóm"],
    skills: ["Lãnh đạo", "Dám thử, chịu được thất bại", "Tính toán", "Thuyết phục"],
    subjects: ["Toán", "Giáo dục công dân", "Tiếng Anh"],
    experience: { title: "Lập kế hoạch bán hàng ở hội chợ trường", goal: "Thử nghĩ như người kinh doanh", steps: ["Chọn một sản phẩm nhỏ (đồ thủ công, bánh)", "Ước tính chi phí, giá bán và số lượng", "Tính lãi hoặc lỗ dự kiến", "Trình bày kế hoạch cho người lớn góp ý"], minutes: 40, result: "Bảng kế hoạch chi phí – giá bán", reflect: REFLECT },
  },
  {
    id: "marketing", name: "Chuyên viên marketing", field: "Kinh doanh, truyền thông",
    desc: "Tìm hiểu khách hàng và lên kế hoạch quảng bá sản phẩm qua mạng xã hội, sự kiện, quảng cáo.",
    activities: ["Khảo sát nhu cầu khách hàng", "Lên ý tưởng chiến dịch quảng bá", "Theo dõi hiệu quả bằng số liệu"],
    skills: ["Sáng tạo", "Thuyết phục", "Phân tích số liệu", "Viết nội dung"],
    subjects: ["Ngữ văn", "Toán", "Tiếng Anh", "Tin học"],
    experience: { title: "Viết quảng cáo cho một cuốn sách", goal: "Thử thuyết phục người khác bằng nội dung", steps: ["Chọn một cuốn sách bạn thích", "Xác định ai nên đọc nó", "Viết một khẩu hiệu và 3 dòng giới thiệu", "Hỏi 3 người: đọc xong có muốn mượn sách không?"], minutes: 30, result: "Mẫu quảng cáo và phản hồi", reflect: REFLECT },
  },
  {
    id: "luat-su", name: "Luật sư", field: "Pháp luật",
    desc: "Tư vấn pháp luật, bảo vệ quyền lợi hợp pháp của người dân và doanh nghiệp, tham gia tranh tụng tại tòa.",
    activities: ["Nghiên cứu hồ sơ, văn bản luật", "Gặp và tư vấn cho thân chủ", "Tranh luận tại phiên tòa"],
    skills: ["Lập luận", "Đọc hiểu", "Thuyết trình", "Trung thực"],
    subjects: ["Ngữ văn", "Giáo dục công dân", "Lịch sử và Địa lí"],
    experience: { title: "Tranh biện một chủ đề", goal: "Thử lập luận có bằng chứng", steps: ["Chọn chủ đề (VD: học sinh có nên mang điện thoại đến trường?)", "Tìm 3 lý lẽ ủng hộ và 3 lý lẽ phản đối", "Chọn một phía, trình bày 2 phút", "Nghe bạn phản biện và trả lời"], minutes: 40, result: "Dàn ý tranh biện hai phía", reflect: REFLECT },
  },
  {
    id: "ban-hang", name: "Nhân viên kinh doanh", field: "Kinh doanh",
    desc: "Giới thiệu và bán sản phẩm, dịch vụ cho khách hàng; chăm sóc khách hàng sau bán.",
    activities: ["Tìm và gặp khách hàng", "Giới thiệu, tư vấn sản phẩm", "Theo dõi đơn hàng và chăm sóc khách"],
    skills: ["Giao tiếp", "Thuyết phục", "Kiên trì", "Lắng nghe"],
    subjects: ["Ngữ văn", "Toán", "Tiếng Anh"],
    experience: { title: "Tập giới thiệu sản phẩm 1 phút", goal: "Thử thuyết phục khách hàng", steps: ["Chọn một đồ vật trong nhà", "Liệt kê 3 điểm mạnh và người phù hợp dùng nó", "Giới thiệu trong 1 phút cho người nhà", "Hỏi họ có muốn 'mua' không và vì sao"], minutes: 20, result: "Bài giới thiệu 1 phút", reflect: REFLECT },
  },
  {
    id: "huong-dan-vien", name: "Hướng dẫn viên du lịch", field: "Du lịch",
    desc: "Dẫn đoàn khách tham quan, giới thiệu lịch sử, văn hóa địa phương và bảo đảm chuyến đi an toàn, vui vẻ.",
    activities: ["Chuẩn bị lịch trình và thuyết minh", "Dẫn đoàn, giới thiệu điểm tham quan", "Xử lý tình huống phát sinh"],
    skills: ["Giao tiếp", "Ngoại ngữ", "Hiểu biết văn hóa, lịch sử", "Linh hoạt"],
    subjects: ["Lịch sử và Địa lí", "Tiếng Anh", "Ngữ văn"],
    experience: { title: "Thuyết minh một địa điểm ở quê bạn", goal: "Thử vai trò người giới thiệu văn hóa", steps: ["Chọn một địa điểm (đình, chợ, di tích)", "Tìm 5 thông tin thú vị về nơi đó", "Viết bài thuyết minh 2 phút", "Thuyết minh cho người nhà nghe, có thể bằng tiếng Anh"], minutes: 40, result: "Bài thuyết minh 2 phút", reflect: REFLECT },
  },
  {
    id: "ke-toan", name: "Kế toán", field: "Tài chính",
    desc: "Ghi chép, theo dõi thu chi, lập báo cáo tài chính và tính thuế cho công ty, cơ quan.",
    activities: ["Nhập và kiểm tra chứng từ", "Lập báo cáo thu chi", "Dùng phần mềm kế toán"],
    skills: ["Cẩn thận, chính xác", "Tính toán", "Trung thực", "Sắp xếp"],
    subjects: ["Toán", "Tin học", "Giáo dục công dân"],
    experience: { title: "Sổ thu chi cá nhân 1 tuần", goal: "Thử ghi chép tài chính đều đặn", steps: ["Kẻ bảng: ngày, nội dung, thu, chi, còn lại", "Ghi mọi khoản tiền tiêu vặt trong 7 ngày", "Cộng tổng thu, tổng chi", "Nhận xét khoản nào có thể tiết kiệm"], minutes: 10, result: "Sổ thu chi 7 ngày", reflect: REFLECT },
  },
  {
    id: "ngan-hang", name: "Nhân viên ngân hàng", field: "Tài chính, ngân hàng",
    desc: "Phục vụ khách mở tài khoản, gửi tiền, vay vốn; tư vấn sản phẩm tài chính và kiểm tra hồ sơ cẩn thận.",
    activities: ["Giao dịch với khách tại quầy", "Kiểm tra giấy tờ, hồ sơ", "Tư vấn sản phẩm tiết kiệm, thẻ"],
    skills: ["Chính xác", "Giao tiếp lịch sự", "Tuân thủ quy định", "Tính toán"],
    subjects: ["Toán", "Tin học", "Tiếng Anh"],
    experience: { title: "Tính lãi tiết kiệm", goal: "Làm quen với khái niệm tài chính cơ bản", steps: ["Giả sử gửi 1.000.000 đồng với lãi suất 5% mỗi năm", "Tính số tiền sau 1, 2, 3 năm (lãi nhập gốc)", "Vẽ bảng so sánh", "Hỏi người lớn về một lần họ đi giao dịch ngân hàng"], minutes: 25, result: "Bảng tính lãi 3 năm", reflect: REFLECT },
  },
  {
    id: "quan-tri-mang", name: "Quản trị mạng máy tính", field: "Công nghệ thông tin",
    desc: "Lắp đặt, cài đặt và bảo vệ hệ thống máy tính, mạng internet của trường học, công ty.",
    activities: ["Cài đặt phần mềm, cấp tài khoản", "Theo dõi mạng, khắc phục sự cố", "Bảo vệ dữ liệu khỏi tấn công"],
    skills: ["Tư duy logic", "Cẩn thận", "Xử lý sự cố", "Tự học"],
    subjects: ["Tin học", "Toán", "Tiếng Anh", "Công nghệ"],
    experience: { title: "Kiểm tra an toàn tài khoản của bạn", goal: "Làm quen tư duy bảo mật", steps: ["Liệt kê các tài khoản bạn đang dùng (không ghi mật khẩu)", "Kiểm tra: mật khẩu có đủ mạnh, có dùng chung không", "Đọc 5 nguyên tắc an toàn khi dùng mạng", "Cùng người lớn bật xác thực 2 bước cho một tài khoản"], minutes: 30, result: "Danh sách việc cần làm để tài khoản an toàn hơn", reflect: REFLECT },
  },
  {
    id: "logistics", name: "Nhân viên kho vận (logistics)", field: "Thương mại, vận tải",
    desc: "Quản lý hàng hóa trong kho, sắp xếp vận chuyển để hàng đến tay khách đúng lúc, đúng nơi.",
    activities: ["Kiểm kê hàng hóa", "Lập kế hoạch giao hàng", "Theo dõi đơn hàng trên phần mềm"],
    skills: ["Sắp xếp", "Lập kế hoạch", "Cẩn thận", "Phối hợp"],
    subjects: ["Toán", "Tin học", "Lịch sử và Địa lí"],
    experience: { title: "Lên lộ trình giao hàng", goal: "Thử sắp xếp công việc hiệu quả", steps: ["Chọn 5 địa điểm quen thuộc gần nhà", "Vẽ bản đồ đơn giản", "Tìm thứ tự đi qua cả 5 nơi với đường ngắn nhất", "So sánh với một bạn xem ai tối ưu hơn"], minutes: 30, result: "Bản đồ lộ trình", reflect: REFLECT },
  },
  {
    id: "hanh-chinh", name: "Nhân viên hành chính văn phòng", field: "Văn phòng",
    desc: "Soạn thảo văn bản, quản lý hồ sơ, sắp xếp lịch họp và hỗ trợ hoạt động hằng ngày của cơ quan.",
    activities: ["Soạn thảo, lưu trữ văn bản", "Sắp xếp lịch làm việc", "Tiếp khách, nghe điện thoại"],
    skills: ["Ngăn nắp", "Tin học văn phòng", "Giao tiếp", "Cẩn thận"],
    subjects: ["Tin học", "Ngữ văn", "Tiếng Anh"],
    experience: { title: "Làm thư ký cho một buổi họp lớp", goal: "Thử ghi chép và tổng hợp thông tin", steps: ["Xin làm thư ký cho buổi sinh hoạt lớp", "Ghi: nội dung, ý kiến chính, quyết định", "Soạn biên bản gọn trên máy tính", "Nhờ giáo viên chủ nhiệm nhận xét"], minutes: 45, result: "Biên bản họp lớp", reflect: REFLECT },
  },
  {
    id: "doi-ngoai", name: "Chuyên viên đối ngoại, quan hệ quốc tế", field: "Ngoại giao, hợp tác quốc tế",
    desc: "Làm cầu nối giữa cơ quan, trường học hay doanh nghiệp Việt Nam với đối tác nước ngoài: tổ chức gặp gỡ, đàm phán hợp tác, chuẩn bị văn bản và sự kiện.",
    activities: ["Liên lạc, viết thư cho đối tác nước ngoài", "Chuẩn bị và tham dự các buổi gặp gỡ, hội nghị", "Tìm hiểu văn hóa, phong tục của nước bạn"],
    skills: ["Giao tiếp tự tin", "Ngoại ngữ", "Thuyết phục", "Hiểu biết văn hóa"],
    subjects: ["Tiếng Anh", "Lịch sử và Địa lý", "Ngữ văn", "Giáo dục công dân"],
    experience: { title: "Giới thiệu quê hương cho bạn nước ngoài", goal: "Thử vai người làm cầu nối văn hóa", steps: ["Chọn 3 điều đặc sắc về quê bạn (món ăn, lễ hội, địa danh)", "Viết một đoạn giới thiệu ngắn bằng tiếng Việt", "Thử dịch đoạn đó sang tiếng Anh (có thể nhờ thầy cô xem lại)", "Đọc to như đang giới thiệu cho khách nước ngoài"], minutes: 30, result: "Một đoạn giới thiệu song ngữ về quê hương", reflect: REFLECT },
  },
  // ===== Hồ sơ bổ sung: mỗi nghề trong danh mục đều có mô tả và hoạt động trải nghiệm riêng =====
  {
    id: "p-cong-nghiep-dan-dung", name: "Kỹ sư xây dựng dân dụng và công nghiệp", field: "Xây dựng – kiến trúc",
    desc: "Thiết kế, thi công và giám sát nhà ở, trường học, bệnh viện, nhà xưởng, bảo đảm công trình chắc chắn, an toàn và đúng bản vẽ.",
    activities: ["Đọc bản vẽ và bóc tách khối lượng vật liệu", "Giám sát thợ thi công móng, cột, sàn", "Kiểm tra chất lượng bê tông, cốt thép"],
    skills: ["Tính toán", "Đọc bản vẽ kỹ thuật", "Quản lý thời gian", "Làm việc nhóm"],
    subjects: ["Toán", "Khoa học tự nhiên", "Công nghệ"],
    experience: { title: "Dựng cây cầu bằng que và giấy", goal: "Thử nghĩ như kỹ sư: làm sao để kết cấu chịu được lực", steps: ["Dùng que kem (hoặc ống hút, giấy cuộn) và băng dính dựng một cây cầu dài khoảng 30 cm", "Đặt cầu giữa hai chồng sách", "Đặt dần vở hoặc đồng xu lên giữa cầu để thử sức chịu", "Ghi lại cầu chịu được bao nhiêu và chỗ nào yếu nhất, rồi sửa lại"], minutes: 40, result: "Một cây cầu mô hình và bảng ghi sức chịu tải", reflect: REFLECT },
  },
  {
    id: "p-ky-thuat", name: "Kỹ thuật viên", field: "Kỹ thuật",
    desc: "Lắp đặt, vận hành, kiểm tra và bảo trì máy móc, thiết bị trong nhà máy, tòa nhà hoặc công trình, giúp mọi thứ chạy ổn định và an toàn.",
    activities: ["Vận hành và theo dõi máy móc", "Kiểm tra định kỳ, thay linh kiện hỏng", "Ghi nhật ký kỹ thuật và báo cáo sự cố"],
    skills: ["Khéo tay", "Cẩn thận, tuân thủ an toàn", "Giải quyết sự cố", "Đọc hướng dẫn kỹ thuật"],
    subjects: ["Công nghệ", "Khoa học tự nhiên", "Toán"],
    experience: { title: "Viết quy trình kiểm tra một đồ dùng", goal: "Tập cách làm việc có quy trình như kỹ thuật viên", steps: ["Chọn một đồ dùng quen thuộc không cắm điện (xe đạp, cây dù, ghế xếp)", "Liệt kê các bộ phận cần kiểm tra", "Kiểm tra từng bộ phận và ghi tình trạng: tốt / cần sửa", "Viết 3 bước bảo quản để đồ dùng bền hơn"], minutes: 25, result: "Phiếu kiểm tra và quy trình bảo quản một đồ dùng", reflect: REFLECT },
  },
  {
    id: "p-lai-xe", name: "Tài xế chuyên nghiệp", field: "Vận tải",
    desc: "Lái xe chở người hoặc hàng hóa (xe khách, xe tải, xe buýt, xe công nghệ), bảo đảm đúng giờ, an toàn và chấp hành luật giao thông.",
    activities: ["Kiểm tra xe trước mỗi chuyến đi", "Lên lộ trình phù hợp, tránh kẹt xe", "Giao nhận hàng hoặc đón trả khách đúng điểm"],
    skills: ["Tập trung cao", "Bình tĩnh", "Hiểu luật giao thông", "Giao tiếp lịch sự"],
    subjects: ["Giáo dục công dân", "Lịch sử và Địa lí", "Công nghệ"],
    experience: { title: "Lập lộ trình an toàn từ nhà đến trường", goal: "Thử cách tài xế tính toán đường đi và an toàn", steps: ["Vẽ sơ đồ đường từ nhà đến trường, đánh dấu ngã tư, đèn tín hiệu, chỗ đông xe", "Tìm 2 đường đi khác nhau và so sánh độ dài, độ an toàn", "Ghi 5 biển báo giao thông bạn gặp trên đường và ý nghĩa", "Chọn lộ trình tốt nhất và giải thích lý do"], minutes: 30, result: "Sơ đồ lộ trình và bảng biển báo", reflect: REFLECT },
  },
  {
    id: "p-nghe-moc", name: "Thợ mộc", field: "Thủ công",
    desc: "Làm và sửa đồ gỗ như bàn ghế, tủ, cửa, đồ trang trí; từ chọn gỗ, đo cắt, lắp ráp đến chà nhám và sơn hoàn thiện.",
    activities: ["Đo đạc và vẽ kích thước sản phẩm", "Cưa, bào, khoan, ghép các chi tiết gỗ", "Chà nhám, sơn phủ hoàn thiện"],
    skills: ["Khéo tay", "Tính toán kích thước", "Kiên nhẫn", "Óc thẩm mỹ"],
    subjects: ["Công nghệ", "Toán", "Nghệ thuật (Âm nhạc, Mĩ thuật)"],
    experience: { title: "Thiết kế một kệ sách mini", goal: "Thử nghĩ như thợ mộc: đo, vẽ, tính vật liệu", steps: ["Đo góc học tập để chọn kích thước kệ phù hợp", "Vẽ kệ nhìn từ phía trước và bên cạnh, ghi kích thước từng tấm", "Tính tổng chiều dài ván cần dùng", "Nếu có bìa cứng, làm thử mô hình thu nhỏ (nhờ người lớn hỗ trợ khi dùng kéo, dao rọc giấy)"], minutes: 40, result: "Bản vẽ kệ sách có kích thước và mô hình bìa cứng", reflect: REFLECT },
  },
  {
    id: "p-quan-ly-trang-trai", name: "Chủ trang trại, quản lý trang trại", field: "Nông – lâm nghiệp",
    desc: "Lên kế hoạch trồng trọt, chăn nuôi, chăm sóc cây và vật nuôi, quản lý nhân công, chi phí và bán sản phẩm của trang trại.",
    activities: ["Lập lịch gieo trồng, bón phân, thu hoạch", "Theo dõi sức khỏe vật nuôi, cây trồng", "Tính chi phí, lợi nhuận và tìm nơi bán"],
    skills: ["Lập kế hoạch", "Quan sát", "Tính toán chi phí", "Chịu khó"],
    subjects: ["Công nghệ", "Khoa học tự nhiên", "Toán"],
    experience: { title: "Lập kế hoạch cho một luống rau nhỏ", goal: "Thử làm người quản lý: từ gieo hạt đến thu hoạch", steps: ["Chọn một loại rau dễ trồng (rau muống, cải, húng quế)", "Tìm hiểu thời gian từ gieo đến thu hoạch và cách chăm sóc", "Lập lịch tưới, bón phân theo tuần", "Ước tính chi phí hạt giống, đất, chậu và số rau thu được"], minutes: 30, result: "Bảng kế hoạch trồng rau và dự toán chi phí", reflect: REFLECT },
  },
  {
    id: "p-nhan-giong-ca", name: "Kỹ thuật viên nuôi trồng thủy sản", field: "Nông – lâm nghiệp",
    desc: "Chọn cá bố mẹ, cho cá sinh sản, ương cá con và chăm sóc ao nuôi; theo dõi chất lượng nước để cá khỏe và lớn nhanh.",
    activities: ["Đo nhiệt độ, độ pH, oxy trong nước", "Cho cá ăn đúng lượng và đúng giờ", "Theo dõi cá bệnh và xử lý sớm"],
    skills: ["Quan sát", "Cẩn thận", "Ghi chép số liệu", "Chịu khó"],
    subjects: ["Khoa học tự nhiên", "Công nghệ", "Toán"],
    experience: { title: "Nhật ký quan sát bể cá", goal: "Tập quan sát và ghi chép như người nuôi cá", steps: ["Quan sát một bể cá ở nhà, ở trường hoặc cửa hàng (xin phép trước)", "Ghi lại số con, màu sắc, cách bơi, giờ cho ăn", "Tìm hiểu loại cá đó cần nước như thế nào để sống khỏe", "Viết 3 điều cần làm để chăm bể cá đúng cách"], minutes: 25, result: "Nhật ký quan sát và hướng dẫn chăm bể cá", reflect: REFLECT },
  },
  {
    id: "p-lam-nghiep", name: "Kỹ sư lâm nghiệp", field: "Nông – lâm nghiệp",
    desc: "Trồng, chăm sóc, bảo vệ rừng và khai thác gỗ bền vững; phòng chống cháy rừng và bảo tồn động thực vật.",
    activities: ["Khảo sát, đo đếm cây trong rừng", "Lập kế hoạch trồng rừng mới", "Tuần tra phòng cháy, chống chặt phá rừng"],
    skills: ["Sức khỏe tốt", "Quan sát thiên nhiên", "Ghi chép số liệu", "Làm việc nhóm"],
    subjects: ["Khoa học tự nhiên", "Lịch sử và Địa lí", "Công nghệ"],
    experience: { title: "Điều tra cây xanh ở trường", goal: "Thử làm việc như người khảo sát rừng", steps: ["Đi quanh sân trường đếm số cây và ghi tên các loại cây", "Ôm vòng thân hoặc dùng dây đo chu vi 3 cây lớn nhất", "Ghi cây nào khỏe, cây nào sâu bệnh", "Đề xuất chỗ có thể trồng thêm cây"], minutes: 30, result: "Bảng thống kê cây xanh trong trường", reflect: REFLECT },
  },
  {
    id: "p-che-tao-may", name: "Kỹ sư chế tạo máy", field: "Cơ khí",
    desc: "Thiết kế và chế tạo máy móc, chi tiết máy, dây chuyền sản xuất; dùng máy tiện, phay, máy CNC và phần mềm thiết kế.",
    activities: ["Vẽ chi tiết máy trên phần mềm CAD", "Lập trình máy CNC gia công chi tiết", "Lắp ráp và chạy thử máy"],
    skills: ["Tư duy không gian", "Tính toán chính xác", "Sáng tạo", "Giải quyết sự cố"],
    subjects: ["Toán", "Khoa học tự nhiên", "Công nghệ", "Tin học"],
    experience: { title: "Thiết kế một chiếc máy đơn giản", goal: "Thử nghĩ cách biến chuyển động thành công việc có ích", steps: ["Tìm hiểu đòn bẩy, ròng rọc, bánh xe là gì", "Chọn một việc cần làm (nâng vật nhẹ, kéo hộp)", "Vẽ thiết kế máy đơn giản giúp làm việc đó", "Làm mô hình bằng bìa, chỉ, ống hút và thử hoạt động"], minutes: 45, result: "Bản vẽ và mô hình máy đơn giản", reflect: REFLECT },
  },
  {
    id: "p-luyen-kim", name: "Kỹ sư luyện kim", field: "Cơ khí",
    desc: "Tách kim loại từ quặng, nấu luyện và tạo ra thép, nhôm, đồng, hợp kim; kiểm tra chất lượng kim loại trước khi đưa vào sản xuất.",
    activities: ["Theo dõi lò nấu luyện kim loại", "Lấy mẫu phân tích thành phần kim loại", "Kiểm tra độ cứng, độ bền của sản phẩm"],
    skills: ["Hiểu hóa học, vật lý", "Tuân thủ an toàn", "Quan sát", "Ghi chép"],
    subjects: ["Khoa học tự nhiên", "Toán", "Công nghệ"],
    experience: { title: "Tìm hiểu kim loại quanh nhà", goal: "Nhận biết kim loại và tính chất của chúng", steps: ["Tìm 6 đồ vật làm bằng kim loại trong nhà (nồi, muỗng, dây điện đã cắt nguồn, chìa khóa...)", "Đoán mỗi đồ làm bằng kim loại gì", "Thử nam châm hút đồ nào, đồ nào không", "Tìm hiểu vì sao người ta chọn kim loại đó cho đồ vật đó"], minutes: 25, result: "Bảng phân loại đồ vật kim loại và tính chất", reflect: REFLECT },
  },
  {
    id: "p-do-dac", name: "Kỹ sư trắc địa (đo đạc)", field: "Địa lý – địa chất",
    desc: "Đo đạc mặt đất bằng máy toàn đạc, GPS, flycam để xác định vị trí, diện tích, độ cao, phục vụ xây dựng, làm đường, cấp sổ đất.",
    activities: ["Đặt máy đo ngoài thực địa", "Xử lý số liệu đo trên máy tính", "Vẽ bản đồ, mặt bằng công trình"],
    skills: ["Tính toán chính xác", "Cẩn thận", "Làm việc ngoài trời", "Dùng phần mềm"],
    subjects: ["Toán", "Lịch sử và Địa lí", "Tin học"],
    experience: { title: "Đo và vẽ sơ đồ lớp học", goal: "Thử đo đạc và vẽ theo tỉ lệ như kỹ sư trắc địa", steps: ["Dùng thước dây đo chiều dài, chiều rộng lớp học", "Đo vị trí cửa, bảng, bàn giáo viên", "Vẽ sơ đồ lớp theo tỉ lệ (VD 1 cm ứng với 1 m)", "Tính diện tích lớp học"], minutes: 35, result: "Sơ đồ lớp học theo tỉ lệ và diện tích", reflect: REFLECT },
  },
  {
    id: "p-ban-do-dia-chinh", name: "Chuyên viên bản đồ địa chính", field: "Địa lý – địa chất",
    desc: "Vẽ và cập nhật bản đồ ranh giới các thửa đất, quản lý hồ sơ đất đai, phục vụ cấp giấy chứng nhận quyền sử dụng đất.",
    activities: ["Vẽ bản đồ thửa đất trên phần mềm", "Đối chiếu số liệu đo với hồ sơ", "Cập nhật biến động đất đai"],
    skills: ["Cẩn thận, chính xác", "Đọc bản đồ", "Dùng máy tính", "Trung thực"],
    subjects: ["Lịch sử và Địa lí", "Toán", "Tin học"],
    experience: { title: "Vẽ bản đồ khu phố em ở", goal: "Làm quen cách thể hiện đất đai trên bản đồ", steps: ["Đi quanh khu nhà cùng người lớn, ghi tên đường, các nhà, cửa hàng", "Vẽ bản đồ khu phố, có hướng Bắc", "Dùng kí hiệu cho nhà ở, trường học, chợ, công viên", "Ghi chú giải kí hiệu ở góc bản đồ"], minutes: 40, result: "Bản đồ khu phố có chú giải", reflect: REFLECT },
  },
  {
    id: "p-dau-khi", name: "Kỹ sư dầu khí", field: "Dầu khí",
    desc: "Tìm kiếm, khoan và khai thác dầu mỏ, khí đốt trên đất liền hoặc ngoài biển; vận hành giàn khoan và nhà máy lọc dầu an toàn.",
    activities: ["Phân tích số liệu địa chất để tìm mỏ", "Giám sát khoan giếng dầu", "Vận hành thiết bị trên giàn khoan"],
    skills: ["Hiểu khoa học tự nhiên", "Chịu áp lực", "Tuân thủ an toàn", "Tiếng Anh chuyên ngành"],
    subjects: ["Khoa học tự nhiên", "Toán", "Tiếng Anh"],
    experience: { title: "Tìm hiểu dầu mỏ đi từ đâu đến đâu", goal: "Hiểu chuỗi công việc của ngành dầu khí", steps: ["Tìm hiểu dầu mỏ hình thành như thế nào", "Vẽ sơ đồ: tìm mỏ, khoan, khai thác, lọc dầu, đến cây xăng", "Liệt kê 5 sản phẩm làm từ dầu mỏ trong nhà", "Viết 2 cách tiết kiệm xăng dầu"], minutes: 30, result: "Sơ đồ chuỗi dầu khí và danh sách sản phẩm", reflect: REFLECT },
  },
  {
    id: "p-hai-duong-hoc", name: "Nhà hải dương học", field: "Hải dương học",
    desc: "Nghiên cứu biển và đại dương: dòng chảy, sóng, nhiệt độ nước, sinh vật biển, giúp dự báo thời tiết, bảo vệ môi trường biển.",
    activities: ["Đi tàu khảo sát, lấy mẫu nước biển", "Phân tích số liệu từ phao, vệ tinh", "Viết báo cáo về môi trường biển"],
    skills: ["Tò mò khoa học", "Phân tích số liệu", "Bơi tốt, sức khỏe tốt", "Tiếng Anh"],
    subjects: ["Khoa học tự nhiên", "Lịch sử và Địa lí", "Toán", "Tiếng Anh"],
    experience: { title: "Thí nghiệm nước mặn và nước ngọt", goal: "Thử làm nhà khoa học nghiên cứu nước biển", steps: ["Chuẩn bị 2 cốc nước: 1 cốc nước thường, 1 cốc pha nhiều muối", "Thả một quả trứng sống vào từng cốc và quan sát", "Ghi lại điều xảy ra và giải thích", "Tìm hiểu vì sao người ta dễ nổi khi bơi ở biển"], minutes: 20, result: "Kết quả thí nghiệm và lời giải thích", reflect: REFLECT },
  },
  {
    id: "p-quan-ly-cong-nghiep", name: "Kỹ sư quản lý công nghiệp", field: "Quản lý công nghiệp",
    desc: "Sắp xếp quy trình sản xuất trong nhà máy sao cho nhanh, ít lãng phí, đúng chất lượng; quản lý con người, máy móc và nguyên liệu.",
    activities: ["Đo thời gian từng công đoạn sản xuất", "Tìm chỗ lãng phí và đề xuất cải tiến", "Lập kế hoạch sản xuất theo đơn hàng"],
    skills: ["Tư duy hệ thống", "Tính toán", "Lãnh đạo nhóm", "Giao tiếp"],
    subjects: ["Toán", "Tin học", "Công nghệ"],
    experience: { title: "Cải tiến quy trình buổi sáng", goal: "Thử tìm cách làm việc nhanh và gọn hơn", steps: ["Ghi lại các việc bạn làm từ lúc thức dậy đến lúc đi học và thời gian mỗi việc", "Tìm việc nào tốn thời gian nhất, việc nào có thể làm song song", "Sắp xếp lại thứ tự cho hợp lý", "Thử làm theo cách mới 3 ngày và so sánh thời gian"], minutes: 30, result: "Quy trình buổi sáng trước và sau cải tiến", reflect: REFLECT },
  },
  {
    id: "p-vat-ly-ky-thuat", name: "Kỹ sư vật lý kỹ thuật", field: "Khoa học công nghệ",
    desc: "Ứng dụng vật lý vào công nghệ: cảm biến, laser, vật liệu mới, thiết bị y tế, năng lượng tái tạo.",
    activities: ["Thiết kế và thử nghiệm cảm biến", "Đo đạc trong phòng thí nghiệm", "Phát triển thiết bị dùng laser, điện tử"],
    skills: ["Tư duy logic", "Tính toán", "Kiên nhẫn làm thí nghiệm", "Dùng máy tính"],
    subjects: ["Khoa học tự nhiên", "Toán", "Tin học", "Công nghệ"],
    experience: { title: "Làm kính tiềm vọng", goal: "Thử ứng dụng hiện tượng phản xạ ánh sáng", steps: ["Chuẩn bị hộp giấy dài và 2 gương nhỏ (nhờ người lớn hỗ trợ)", "Gắn 2 gương nghiêng 45 độ ở hai đầu hộp", "Khoét lỗ nhìn ở hai đầu, thử nhìn qua tường hoặc bàn", "Vẽ đường đi của tia sáng trong kính"], minutes: 40, result: "Một kính tiềm vọng và hình vẽ đường đi tia sáng", reflect: REFLECT },
  },
  {
    id: "p-thu-y", name: "Bác sĩ thú y", field: "Nông lâm",
    desc: "Khám, chữa bệnh và tiêm phòng cho vật nuôi (chó, mèo, gia súc, gia cầm); tư vấn cách chăm sóc và kiểm dịch để phòng dịch bệnh.",
    activities: ["Khám và chẩn đoán bệnh cho thú cưng", "Tiêm phòng, phẫu thuật nhỏ", "Hướng dẫn chủ nuôi cách chăm sóc"],
    skills: ["Yêu động vật", "Bình tĩnh", "Quan sát", "Giao tiếp với chủ nuôi"],
    subjects: ["Khoa học tự nhiên", "Công nghệ", "Ngữ văn"],
    experience: { title: "Lập sổ chăm sóc thú cưng", goal: "Thử nghĩ như bác sĩ thú y về sức khỏe vật nuôi", steps: ["Chọn một con vật nuôi trong nhà hoặc nhà người quen", "Ghi lại thức ăn, giờ ăn, giờ chơi, cân nặng nếu có", "Tìm hiểu lịch tiêm phòng cần thiết cho loài đó", "Viết 3 dấu hiệu cho thấy con vật bị ốm cần đưa đi khám"], minutes: 25, result: "Sổ chăm sóc và lịch tiêm phòng cho vật nuôi", reflect: REFLECT },
  },
  {
    id: "p-nghien-cuu-toan", name: "Nhà nghiên cứu toán học", field: "Khoa học tự nhiên",
    desc: "Tìm ra định lý, phương pháp toán học mới và ứng dụng toán vào tin học, kinh tế, kỹ thuật; thường làm ở viện nghiên cứu, trường đại học.",
    activities: ["Chứng minh các bài toán, định lý", "Xây dựng mô hình toán cho vấn đề thực tế", "Viết bài báo khoa học, giảng dạy"],
    skills: ["Tư duy logic", "Kiên trì", "Tập trung lâu", "Trình bày chặt chẽ"],
    subjects: ["Toán", "Tin học", "Tiếng Anh"],
    experience: { title: "Khám phá một quy luật số", goal: "Thử tìm quy luật và chứng minh như nhà toán học", steps: ["Tính tổng các số lẻ đầu tiên: 1; 1+3; 1+3+5; 1+3+5+7...", "Ghi kết quả và tìm quy luật", "Dự đoán tổng 10 số lẻ đầu tiên rồi kiểm tra", "Thử giải thích vì sao quy luật đúng bằng hình vẽ các ô vuông"], minutes: 30, result: "Quy luật tìm được và lời giải thích", reflect: REFLECT },
  },
  {
    id: "p-nghien-cuu-vat-ly", name: "Nhà vật lý", field: "Khoa học tự nhiên",
    desc: "Nghiên cứu các hiện tượng tự nhiên như ánh sáng, điện, từ, chuyển động, nguyên tử, vũ trụ, làm nền tảng cho công nghệ mới.",
    activities: ["Thiết kế và tiến hành thí nghiệm", "Xây dựng mô hình, công thức", "Phân tích số liệu bằng máy tính"],
    skills: ["Tò mò khoa học", "Tư duy logic", "Toán tốt", "Kiên nhẫn"],
    subjects: ["Khoa học tự nhiên", "Toán", "Tin học"],
    experience: { title: "Thí nghiệm con lắc", goal: "Thử làm thí nghiệm có kiểm soát như nhà vật lý", steps: ["Buộc một vật nhỏ (cục tẩy) vào sợi chỉ dài 50 cm, treo lên", "Đếm số lần dao động trong 20 giây", "Đổi chiều dài dây thành 25 cm rồi đếm lại", "Rút ra kết luận: chiều dài dây ảnh hưởng thế nào"], minutes: 25, result: "Bảng số liệu và kết luận thí nghiệm", reflect: REFLECT },
  },
  {
    id: "p-nghien-cuu-hoa-hoc", name: "Nhà hóa học", field: "Khoa học tự nhiên",
    desc: "Nghiên cứu chất và phản ứng hóa học để tạo ra thuốc, vật liệu, phân bón, mỹ phẩm, chất tẩy rửa an toàn hơn.",
    activities: ["Làm thí nghiệm trong phòng thí nghiệm", "Phân tích thành phần mẫu bằng máy", "Ghi chép, viết báo cáo kết quả"],
    skills: ["Cẩn thận, tuân thủ an toàn", "Quan sát", "Ghi chép chính xác", "Kiên nhẫn"],
    subjects: ["Khoa học tự nhiên", "Toán"],
    experience: { title: "Làm chất chỉ thị từ bắp cải tím", goal: "Thử khám phá axit, bazơ như nhà hóa học", steps: ["Nhờ người lớn luộc vài lá bắp cải tím và lấy nước màu tím", "Rót nước tím ra 4 cốc", "Thêm lần lượt: nước chanh, giấm, nước xà phòng, nước baking soda", "Ghi màu thay đổi và đoán chất nào là axit, chất nào là bazơ"], minutes: 30, result: "Bảng màu và phân loại axit, bazơ", reflect: REFLECT },
  },
  {
    id: "p-nghien-cuu-sinh-hoc", name: "Nhà sinh học", field: "Khoa học tự nhiên",
    desc: "Nghiên cứu sự sống: tế bào, cây cối, động vật, vi sinh vật, gen; ứng dụng vào y học, nông nghiệp và bảo vệ môi trường.",
    activities: ["Quan sát mẫu dưới kính hiển vi", "Nuôi cấy, theo dõi sinh vật", "Thu thập mẫu ngoài thiên nhiên"],
    skills: ["Quan sát tỉ mỉ", "Kiên nhẫn", "Ghi chép", "Yêu thiên nhiên"],
    subjects: ["Khoa học tự nhiên", "Toán", "Tiếng Anh"],
    experience: { title: "Theo dõi hạt đậu nảy mầm", goal: "Thử quan sát và ghi nhật ký như nhà sinh học", steps: ["Đặt vài hạt đậu xanh lên bông ẩm trong 2 cái cốc", "Để 1 cốc chỗ sáng, 1 cốc trong tủ tối", "Mỗi ngày đo chiều cao mầm và ghi lại trong 5 ngày", "So sánh và rút ra kết luận về vai trò của ánh sáng"], minutes: 15, result: "Nhật ký nảy mầm 5 ngày và kết luận", reflect: REFLECT },
  },
  {
    id: "p-dia-ly", name: "Nhà địa lý", field: "Khoa học tự nhiên, khoa học xã hội",
    desc: "Nghiên cứu Trái Đất, khí hậu, sông núi, dân cư, đô thị; hỗ trợ quy hoạch vùng, du lịch, phòng chống thiên tai.",
    activities: ["Đọc và phân tích bản đồ, ảnh vệ tinh", "Khảo sát thực địa", "Viết báo cáo về vùng đất, dân cư"],
    skills: ["Đọc bản đồ", "Quan sát", "Phân tích số liệu", "Viết báo cáo"],
    subjects: ["Lịch sử và Địa lí", "Toán", "Tin học"],
    experience: { title: "Theo dõi thời tiết một tuần", goal: "Thử thu thập và phân tích số liệu khí hậu", steps: ["Mỗi ngày ghi nhiệt độ (xem dự báo hoặc nhiệt kế), trời nắng hay mưa", "Ghi trong 7 ngày", "Vẽ biểu đồ nhiệt độ theo ngày", "Nhận xét thời tiết tuần qua và ảnh hưởng đến sinh hoạt"], minutes: 15, result: "Biểu đồ thời tiết một tuần và nhận xét", reflect: REFLECT },
  },
  {
    id: "p-nhan-hoc", name: "Nhà nhân học", field: "Khoa học xã hội",
    desc: "Tìm hiểu đời sống, phong tục, văn hóa của các cộng đồng người, giúp hiểu và tôn trọng sự đa dạng văn hóa.",
    activities: ["Đến sống và quan sát đời sống một cộng đồng", "Phỏng vấn người dân", "Viết bài nghiên cứu về phong tục, văn hóa"],
    skills: ["Lắng nghe", "Tôn trọng khác biệt", "Ghi chép", "Viết tốt"],
    subjects: ["Lịch sử và Địa lí", "Ngữ văn", "Giáo dục công dân"],
    experience: { title: "Phỏng vấn ông bà về ngày xưa", goal: "Thử thu thập câu chuyện văn hóa như nhà nhân học", steps: ["Chuẩn bị 5 câu hỏi về Tết, trò chơi, món ăn ngày xưa", "Phỏng vấn ông bà hoặc người lớn tuổi trong nhà", "Ghi lại câu trả lời", "So sánh ngày xưa và bây giờ: điều gì thay đổi, điều gì còn giữ"], minutes: 30, result: "Bài ghi chép phỏng vấn và bảng so sánh", reflect: REFLECT },
  },
  {
    id: "p-tam-ly-hoc", name: "Nhà tâm lý học", field: "Khoa học xã hội",
    desc: "Nghiên cứu suy nghĩ, cảm xúc, hành vi con người; làm tư vấn, nghiên cứu, hỗ trợ trường học, doanh nghiệp, bệnh viện.",
    activities: ["Thiết kế khảo sát, thí nghiệm về hành vi", "Lắng nghe và tư vấn", "Phân tích kết quả, viết báo cáo"],
    skills: ["Lắng nghe", "Thấu cảm", "Giữ bí mật", "Phân tích"],
    subjects: ["Giáo dục công dân", "Ngữ văn", "Toán"],
    experience: { title: "Khảo sát thói quen ngủ của bạn bè", goal: "Thử nghiên cứu hành vi con người bằng khảo sát", steps: ["Soạn 4 câu hỏi: mấy giờ ngủ, ngủ bao lâu, có dùng điện thoại trước khi ngủ không, sáng có mệt không", "Hỏi 10 bạn (không ghi tên để giữ riêng tư)", "Tổng hợp kết quả bằng bảng", "Nhận xét: thói quen nào giúp ngủ ngon hơn"], minutes: 35, result: "Bảng kết quả khảo sát và nhận xét", reflect: REFLECT },
  },
  {
    id: "p-phap-luat", name: "Chuyên viên pháp lý", field: "Khoa học xã hội",
    desc: "Nghiên cứu, giải thích và áp dụng pháp luật; tư vấn cho người dân, doanh nghiệp; soạn hợp đồng, văn bản đúng quy định.",
    activities: ["Đọc, tra cứu văn bản pháp luật", "Soạn thảo hợp đồng, văn bản", "Tư vấn quyền và nghĩa vụ cho người dân"],
    skills: ["Đọc hiểu tốt", "Lập luận chặt chẽ", "Trung thực", "Viết rõ ràng"],
    subjects: ["Giáo dục công dân", "Ngữ văn", "Lịch sử và Địa lí"],
    experience: { title: "Viết nội quy lớp học công bằng", goal: "Thử soạn quy định như người làm luật", steps: ["Đọc nội quy hiện tại của lớp hoặc trường", "Tìm 1 vấn đề lớp hay gặp (ồn ào, trễ giờ, xả rác)", "Viết 1 điều quy định mới: rõ ràng, công bằng, có cách xử lý", "Hỏi ý kiến 3 bạn xem điều đó có hợp lý không và sửa lại"], minutes: 30, result: "Một điều nội quy mới được góp ý", reflect: REFLECT },
  },
  {
    id: "p-su-hoc", name: "Nhà sử học", field: "Khoa học xã hội",
    desc: "Nghiên cứu các sự kiện, nhân vật lịch sử qua tư liệu, hiện vật; viết sách, làm bảo tàng, giảng dạy lịch sử.",
    activities: ["Đọc, đối chiếu tư liệu cổ", "Đi khảo sát di tích, hiện vật", "Viết sách, bài nghiên cứu lịch sử"],
    skills: ["Đọc nhiều", "Phân tích nguồn tư liệu", "Ghi nhớ", "Viết tốt"],
    subjects: ["Lịch sử và Địa lí", "Ngữ văn", "Giáo dục công dân"],
    experience: { title: "Làm dòng thời gian về quê hương", goal: "Thử sắp xếp sự kiện lịch sử như nhà sử học", steps: ["Tìm hiểu 5 sự kiện quan trọng của địa phương em (thành lập, đổi tên, công trình lớn...)", "Ghi năm và nguồn thông tin cho mỗi sự kiện", "Vẽ dòng thời gian theo thứ tự", "Chọn 1 sự kiện và viết 3 câu giải thích vì sao nó quan trọng"], minutes: 35, result: "Dòng thời gian lịch sử địa phương", reflect: REFLECT },
  },
  {
    id: "p-y-si", name: "Y sĩ", field: "Y – dược",
    desc: "Khám chữa bệnh thông thường, sơ cứu, tiêm chủng và chăm sóc sức khỏe ban đầu, thường làm ở trạm y tế, phòng khám, trường học.",
    activities: ["Đo huyết áp, khám bệnh thông thường", "Sơ cứu vết thương, cấp phát thuốc", "Tuyên truyền phòng bệnh cho người dân"],
    skills: ["Tận tâm", "Bình tĩnh", "Cẩn thận", "Giao tiếp"],
    subjects: ["Khoa học tự nhiên", "Giáo dục công dân"],
    experience: { title: "Làm tờ hướng dẫn sơ cứu", goal: "Thử truyền đạt kiến thức y tế như y sĩ", steps: ["Tìm hiểu cách sơ cứu khi bị đứt tay nhẹ và khi bị bỏng nhẹ (từ SGK hoặc nguồn y tế tin cậy)", "Viết các bước ngắn gọn, dễ hiểu", "Thêm hình vẽ minh họa", "Ghi rõ khi nào phải đi khám hoặc gọi 115"], minutes: 30, result: "Tờ hướng dẫn sơ cứu có hình minh họa", reflect: REFLECT },
  },
  {
    id: "p-nha-si", name: "Bác sĩ răng hàm mặt (nha sĩ)", field: "Y – dược",
    desc: "Khám, chữa răng, nhổ răng, trám răng, niềng răng và hướng dẫn mọi người chăm sóc răng miệng.",
    activities: ["Khám răng, chụp phim X-quang", "Trám, lấy cao răng, điều trị tủy", "Hướng dẫn cách đánh răng đúng"],
    skills: ["Khéo tay, tỉ mỉ", "Nhẹ nhàng với bệnh nhân", "Tập trung", "Hiểu sinh học"],
    subjects: ["Khoa học tự nhiên", "Nghệ thuật (Âm nhạc, Mĩ thuật)"],
    experience: { title: "Theo dõi chăm sóc răng một tuần", goal: "Tìm hiểu cách nha sĩ giữ cho răng khỏe", steps: ["Tìm hiểu cách đánh răng đúng (thời gian, cách chải)", "Ghi lại mỗi ngày: đánh răng mấy lần, bao lâu, ăn đồ ngọt không", "Theo dõi trong 7 ngày", "Tự đánh giá và đặt 2 mục tiêu chăm sóc răng tốt hơn"], minutes: 15, result: "Bảng theo dõi chăm sóc răng 7 ngày", reflect: REFLECT },
  },
  {
    id: "p-ky-thuat-lam-sang", name: "Kỹ thuật viên xét nghiệm y học", field: "Y – dược",
    desc: "Làm xét nghiệm máu, nước tiểu, vi sinh trong bệnh viện để giúp bác sĩ chẩn đoán bệnh chính xác.",
    activities: ["Lấy và bảo quản mẫu xét nghiệm", "Vận hành máy xét nghiệm", "Đọc, kiểm tra và trả kết quả"],
    skills: ["Cẩn thận, chính xác", "Tuân thủ quy trình", "Dùng máy móc", "Trung thực"],
    subjects: ["Khoa học tự nhiên", "Toán", "Tin học"],
    experience: { title: "Tìm hiểu một tờ kết quả xét nghiệm", goal: "Làm quen cách đọc chỉ số như kỹ thuật viên", steps: ["Tìm một mẫu phiếu xét nghiệm máu trên sách báo hoặc nhờ người lớn cho xem (che tên)", "Ghi tên 3 chỉ số và đơn vị đo", "Tìm hiểu mỗi chỉ số cho biết điều gì", "Nhận xét: vì sao kết quả xét nghiệm cần chính xác tuyệt đối"], minutes: 25, result: "Bảng giải thích 3 chỉ số xét nghiệm", reflect: REFLECT },
  },
  {
    id: "p-van-hoc", name: "Nhà văn, biên tập viên văn học", field: "Văn học",
    desc: "Sáng tác truyện, thơ, kịch bản hoặc biên tập sách; giúp tác phẩm đến với bạn đọc hay hơn, đúng chính tả và trình bày đẹp.",
    activities: ["Lên ý tưởng, viết truyện, thơ", "Đọc và biên tập bản thảo", "Tham gia giới thiệu sách với bạn đọc"],
    skills: ["Viết hay", "Đọc nhiều", "Tưởng tượng phong phú", "Kiên trì sửa bài"],
    subjects: ["Ngữ văn", "Lịch sử và Địa lí", "Tiếng Anh"],
    experience: { title: "Viết một truyện ngắn 1 trang", goal: "Thử làm nhà văn: từ ý tưởng đến trang viết", steps: ["Chọn nhân vật, nơi chốn và một vấn đề nhân vật gặp phải", "Viết mở đầu, diễn biến, kết thúc trong khoảng 1 trang", "Đọc lại, sửa câu và chính tả", "Đưa một người đọc thử và nghe góp ý"], minutes: 40, result: "Một truyện ngắn đã chỉnh sửa", reflect: REFLECT },
  },
  {
    id: "p-binh-luan-vien", name: "Bình luận viên", field: "Báo chí",
    desc: "Bình luận trực tiếp các trận thể thao, sự kiện hoặc chương trình; giúp khán giả hiểu và hào hứng theo dõi.",
    activities: ["Tìm hiểu thông tin đội, cầu thủ trước trận", "Bình luận trực tiếp trên truyền hình, mạng", "Phân tích diễn biến sau trận"],
    skills: ["Nói lưu loát", "Phản xạ nhanh", "Hiểu biết sâu", "Giọng nói truyền cảm"],
    subjects: ["Ngữ văn", "Giáo dục thể chất", "Tiếng Anh"],
    experience: { title: "Bình luận một đoạn video thể thao", goal: "Thử nói như bình luận viên", steps: ["Chọn một đoạn video bóng đá hoặc cầu lông khoảng 2 phút", "Tắt tiếng, xem trước một lần và ghi tên đội, cầu thủ", "Vừa xem vừa bình luận to, ghi âm lại", "Nghe lại và tự nhận xét giọng, tốc độ, cảm xúc"], minutes: 25, result: "Một bản ghi âm bình luận và tự nhận xét", reflect: REFLECT },
  },
  {
    id: "p-dan-chuong-trinh", name: "Người dẫn chương trình (MC)", field: "Báo chí",
    desc: "Dẫn dắt chương trình truyền hình, sự kiện, lễ hội, tiệc cưới; kết nối khán giả, khách mời và giữ không khí chương trình.",
    activities: ["Chuẩn bị kịch bản dẫn", "Dẫn trực tiếp trên sân khấu", "Xử lý tình huống bất ngờ"],
    skills: ["Nói trước đám đông", "Tự tin", "Ứng biến nhanh", "Ngoại hình, phong thái chỉn chu"],
    subjects: ["Ngữ văn", "Tiếng Anh", "Nghệ thuật (Âm nhạc, Mĩ thuật)"],
    experience: { title: "Dẫn một tiết sinh hoạt lớp", goal: "Thử vai MC chuẩn bị và dẫn dắt", steps: ["Viết kịch bản dẫn ngắn: lời chào, giới thiệu các phần, lời kết", "Tập nói trước gương 2 lần", "Xin cô chủ nhiệm cho dẫn một phần sinh hoạt lớp hoặc tập dẫn trước gia đình", "Nhờ người nghe góp ý 1 điểm tốt, 1 điểm cần sửa"], minutes: 30, result: "Kịch bản dẫn và lời góp ý", reflect: REFLECT },
  },
  {
    id: "p-truyen-thong-xa-hoi", name: "Chuyên viên truyền thông phát triển xã hội", field: "Truyền thông",
    desc: "Làm các chiến dịch truyền thông vì cộng đồng như bảo vệ môi trường, an toàn giao thông, phòng chống bạo lực học đường.",
    activities: ["Lên ý tưởng chiến dịch cộng đồng", "Làm áp phích, video, bài đăng", "Tổ chức hoạt động tuyên truyền"],
    skills: ["Sáng tạo", "Viết thông điệp ngắn gọn", "Làm việc nhóm", "Quan tâm xã hội"],
    subjects: ["Ngữ văn", "Giáo dục công dân", "Nghệ thuật (Âm nhạc, Mĩ thuật)", "Tin học"],
    experience: { title: "Làm áp phích tuyên truyền", goal: "Thử truyền một thông điệp tốt đến cộng đồng", steps: ["Chọn một vấn đề: bỏ rác đúng chỗ, đội mũ bảo hiểm, nói không với bắt nạt", "Viết một khẩu hiệu ngắn dưới 10 chữ", "Vẽ áp phích khổ giấy A4 với hình ảnh dễ hiểu", "Dán ở góc lớp hoặc chia sẻ với gia đình và hỏi cảm nhận"], minutes: 40, result: "Một áp phích tuyên truyền", reflect: REFLECT },
  },
  {
    id: "p-to-chuc-su-kien", name: "Chuyên viên tổ chức sự kiện", field: "Truyền thông",
    desc: "Lên kế hoạch và tổ chức hội nghị, lễ hội, buổi ra mắt sản phẩm, tiệc; lo từ địa điểm, chương trình, âm thanh đến khách mời.",
    activities: ["Lập kịch bản và tiến độ sự kiện", "Liên hệ địa điểm, âm thanh, trang trí", "Điều phối nhân sự trong ngày diễn ra"],
    skills: ["Lập kế hoạch", "Tỉ mỉ", "Giao tiếp", "Xử lý tình huống"],
    subjects: ["Ngữ văn", "Toán", "Nghệ thuật (Âm nhạc, Mĩ thuật)"],
    experience: { title: "Lên kế hoạch tiệc sinh nhật lớp", goal: "Thử làm người tổ chức sự kiện", steps: ["Chọn ngày, địa điểm (lớp học), số người", "Lập chương trình theo giờ: khai mạc, trò chơi, chúc mừng", "Lập danh sách việc cần làm và phân công", "Dự trù chi phí trang trí, bánh kẹo"], minutes: 35, result: "Bản kế hoạch sự kiện có phân công và chi phí", reflect: REFLECT },
  },
  {
    id: "p-quan-he-cong-chung", name: "Chuyên viên quan hệ công chúng (PR)", field: "Truyền thông",
    desc: "Xây dựng hình ảnh tốt cho công ty, tổ chức; viết thông cáo báo chí, làm việc với báo chí và xử lý khi có tin không hay.",
    activities: ["Viết thông cáo báo chí", "Tổ chức họp báo, sự kiện truyền thông", "Theo dõi và phản hồi ý kiến công chúng"],
    skills: ["Viết tốt", "Giao tiếp khéo léo", "Bình tĩnh", "Hiểu tâm lý người đọc"],
    subjects: ["Ngữ văn", "Tiếng Anh", "Giáo dục công dân"],
    experience: { title: "Viết bản tin giới thiệu trường", goal: "Thử xây dựng hình ảnh tốt cho một tổ chức", steps: ["Tìm 3 điểm nổi bật của trường em (thành tích, hoạt động, cơ sở vật chất)", "Viết bản tin khoảng 150 chữ, có tiêu đề hấp dẫn", "Thêm một câu trích lời một thầy cô hoặc bạn học (có xin phép)", "Đọc lại xem đã trung thực, rõ ràng chưa"], minutes: 35, result: "Một bản tin giới thiệu trường", reflect: REFLECT },
  },
  {
    id: "p-quang-cao", name: "Chuyên viên sáng tạo quảng cáo", field: "Truyền thông",
    desc: "Nghĩ ý tưởng, viết lời, thiết kế hình ảnh, video quảng cáo giúp sản phẩm được nhiều người biết và nhớ.",
    activities: ["Tìm hiểu sản phẩm và khách hàng", "Viết khẩu hiệu, kịch bản quảng cáo", "Phối hợp làm hình ảnh, video"],
    skills: ["Sáng tạo", "Viết ngắn gọn, ấn tượng", "Hiểu tâm lý khách hàng", "Làm việc nhóm"],
    subjects: ["Ngữ văn", "Nghệ thuật (Âm nhạc, Mĩ thuật)", "Tin học"],
    experience: { title: "Làm quảng cáo cho món đồ dùng học tập", goal: "Thử nghĩ ý tưởng quảng cáo trung thực, hấp dẫn", steps: ["Chọn một món đồ dùng học tập bạn thích", "Liệt kê 3 điểm tốt thật sự của nó", "Viết khẩu hiệu và vẽ một tờ quảng cáo", "Kiểm tra lại: quảng cáo có nói quá sự thật không?"], minutes: 30, result: "Một tờ quảng cáo có khẩu hiệu", reflect: REFLECT },
  },
  {
    id: "p-dien-vien", name: "Diễn viên", field: "Sân khấu – điện ảnh",
    desc: "Hóa thân vào nhân vật trong phim, kịch, chương trình truyền hình; luyện giọng, cử chỉ, cảm xúc để truyền tải câu chuyện.",
    activities: ["Đọc và phân tích kịch bản", "Tập luyện cùng đạo diễn, bạn diễn", "Biểu diễn trên sân khấu, trước máy quay"],
    skills: ["Biểu cảm", "Ghi nhớ lời thoại", "Tự tin", "Kiên trì luyện tập"],
    subjects: ["Ngữ văn", "Nghệ thuật (Âm nhạc, Mĩ thuật)", "Giáo dục thể chất"],
    experience: { title: "Diễn một đoạn đối thoại ngắn", goal: "Thử hóa thân vào nhân vật", steps: ["Chọn một đoạn hội thoại ngắn trong bài học Ngữ văn hoặc tự viết", "Phân tích nhân vật đang cảm thấy gì", "Tập diễn với một bạn hoặc người nhà, chú ý giọng nói và nét mặt", "Quay video và xem lại để tự nhận xét"], minutes: 30, result: "Video diễn thử và tự nhận xét", reflect: REFLECT },
  },
  {
    id: "p-dao-dien", name: "Đạo diễn", field: "Sân khấu – điện ảnh",
    desc: "Chỉ đạo toàn bộ quá trình làm phim, kịch: chọn diễn viên, hướng dẫn diễn xuất, quyết định góc quay, nhịp phim.",
    activities: ["Phân cảnh kịch bản", "Chỉ đạo diễn viên và ê-kíp quay", "Duyệt dựng phim, âm thanh"],
    skills: ["Tầm nhìn sáng tạo", "Lãnh đạo nhóm", "Kể chuyện bằng hình ảnh", "Quyết đoán"],
    subjects: ["Ngữ văn", "Nghệ thuật (Âm nhạc, Mĩ thuật)", "Tin học"],
    experience: { title: "Vẽ kịch bản phân cảnh", goal: "Thử làm đạo diễn lên kế hoạch cho một đoạn phim", steps: ["Nghĩ một câu chuyện rất ngắn (khoảng 1 phút)", "Chia thành 6 cảnh, mỗi cảnh vẽ một khung hình", "Ghi dưới mỗi khung: góc quay, lời thoại, âm thanh", "Nếu được, dùng điện thoại quay thử theo phân cảnh"], minutes: 40, result: "Bảng phân cảnh 6 khung hình", reflect: REFLECT },
  },
  {
    id: "p-nghe-si-mua", name: "Nghệ sĩ múa", field: "Sân khấu – điện ảnh",
    desc: "Biểu diễn múa dân gian, đương đại, ba lê trên sân khấu; tập luyện thể lực và kỹ thuật hằng ngày, có thể làm biên đạo múa.",
    activities: ["Tập luyện kỹ thuật và thể lực", "Dàn dựng, tập bài múa", "Biểu diễn trên sân khấu"],
    skills: ["Cảm thụ âm nhạc", "Dẻo dai", "Kỷ luật luyện tập", "Biểu cảm"],
    subjects: ["Nghệ thuật (Âm nhạc, Mĩ thuật)", "Giáo dục thể chất"],
    experience: { title: "Sáng tác một đoạn múa 30 giây", goal: "Thử dùng cơ thể kể lại cảm xúc", steps: ["Chọn một đoạn nhạc bạn thích", "Nghĩ 4 động tác thể hiện cảm xúc của bài (vui, buồn, mạnh mẽ...)", "Ghép thành đoạn múa 30 giây, tập cho thuộc", "Biểu diễn cho gia đình xem hoặc quay lại"], minutes: 30, result: "Một đoạn múa 30 giây", reflect: REFLECT },
  },
  {
    id: "p-my-thuat", name: "Họa sĩ thiết kế mỹ thuật", field: "Mỹ thuật",
    desc: "Sáng tạo hình ảnh, minh họa sách, trang trí không gian, thiết kế bối cảnh cho phim và sân khấu.",
    activities: ["Vẽ phác thảo, minh họa", "Phối màu, thiết kế bố cục", "Trang trí không gian, sân khấu"],
    skills: ["Óc thẩm mỹ", "Khéo tay", "Sáng tạo", "Kiên nhẫn"],
    subjects: ["Nghệ thuật (Âm nhạc, Mĩ thuật)", "Ngữ văn", "Tin học"],
    experience: { title: "Minh họa cho một bài thơ", goal: "Thử làm họa sĩ minh họa sách", steps: ["Chọn một bài thơ trong sách Ngữ văn", "Đọc kỹ, gạch chân hình ảnh nổi bật", "Phác thảo bằng bút chì rồi tô màu", "Viết 2 câu giải thích vì sao chọn hình ảnh, màu sắc đó"], minutes: 40, result: "Một tranh minh họa và lời giải thích", reflect: REFLECT },
  },
  {
    id: "p-hoi-hoa", name: "Họa sĩ", field: "Mỹ thuật",
    desc: "Sáng tác tranh sơn dầu, màu nước, sơn mài, tranh số; triển lãm, bán tranh hoặc dạy vẽ.",
    activities: ["Ký họa, phác thảo ý tưởng", "Vẽ và hoàn thiện tác phẩm", "Tham gia triển lãm"],
    skills: ["Cảm nhận màu sắc", "Quan sát", "Sáng tạo", "Kiên trì"],
    subjects: ["Nghệ thuật (Âm nhạc, Mĩ thuật)", "Ngữ văn"],
    experience: { title: "Ký họa cảnh vật quanh nhà", goal: "Thử quan sát và vẽ như họa sĩ", steps: ["Chọn một góc nhà, góc phố hoặc cây cối", "Ngồi quan sát 5 phút: hình dáng, ánh sáng, bóng đổ", "Ký họa bằng bút chì trong 20 phút", "Thêm màu hoặc đậm nhạt để bức tranh có chiều sâu"], minutes: 35, result: "Một bức ký họa", reflect: REFLECT },
  },
  {
    id: "p-gv-lich-su-anh-van", name: "Giáo viên Lịch sử, Tiếng Anh", field: "Giáo dục",
    desc: "Dạy Lịch sử hoặc Tiếng Anh ở trường phổ thông, trung tâm; soạn bài giảng sinh động, kể chuyện, tổ chức hoạt động cho học sinh.",
    activities: ["Soạn giáo án, chuẩn bị tư liệu", "Giảng dạy và tổ chức hoạt động trên lớp", "Ra đề, chấm bài, nhận xét học sinh"],
    skills: ["Kể chuyện hấp dẫn", "Kiên nhẫn", "Nói lưu loát", "Yêu thích học sinh"],
    subjects: ["Lịch sử và Địa lí", "Tiếng Anh", "Ngữ văn"],
    experience: { title: "Dạy lại một nội dung trong 5 phút", goal: "Thử làm giáo viên Lịch sử hoặc Tiếng Anh", steps: ["Chọn một sự kiện lịch sử hoặc 5 từ vựng tiếng Anh bạn thích", "Chuẩn bị cách giảng: hình ảnh, câu chuyện, trò chơi nhỏ", "Dạy lại cho em nhỏ, bạn bè hoặc người nhà trong 5 phút", "Hỏi lại người học 2 câu để xem họ hiểu chưa"], minutes: 30, result: "Một bài giảng ngắn và kết quả hỏi lại", reflect: REFLECT },
  },
  {
    id: "p-tri-lieu-tam-ly", name: "Nhà trị liệu tâm lý", field: "Tâm lý – tư vấn",
    desc: "Gặp gỡ, lắng nghe và giúp người đang gặp khó khăn về cảm xúc, lo âu, căng thẳng tìm cách vượt qua; làm ở bệnh viện, phòng tư vấn.",
    activities: ["Lắng nghe và trò chuyện với thân chủ", "Lập kế hoạch hỗ trợ", "Phối hợp với bác sĩ, gia đình"],
    skills: ["Lắng nghe", "Thấu cảm", "Giữ bí mật", "Kiên nhẫn"],
    subjects: ["Giáo dục công dân", "Khoa học tự nhiên", "Ngữ văn"],
    experience: { title: "Luyện kỹ năng lắng nghe tích cực", goal: "Thử lắng nghe như nhà trị liệu", steps: ["Nhờ một người nhà kể về một ngày của họ trong 3 phút", "Lắng nghe, không ngắt lời, nhìn vào người nói", "Nhắc lại ý chính bằng lời của mình: \"Vậy là hôm nay bạn thấy...\"", "Hỏi người kể xem họ có cảm thấy được lắng nghe không"], minutes: 20, result: "Ghi chú về buổi luyện lắng nghe", reflect: REFLECT },
  },
  {
    id: "p-tu-van-huong-nghiep", name: "Chuyên viên tư vấn hướng nghiệp", field: "Tâm lý – tư vấn",
    desc: "Giúp học sinh, sinh viên hiểu sở thích, năng lực của mình và chọn ngành học, nghề nghiệp phù hợp.",
    activities: ["Tổ chức buổi tư vấn, trắc nghiệm sở thích", "Tìm hiểu thông tin ngành nghề, trường học", "Gặp riêng học sinh để trao đổi"],
    skills: ["Lắng nghe", "Hiểu biết nhiều nghề", "Giao tiếp", "Tôn trọng lựa chọn"],
    subjects: ["Giáo dục công dân", "Hoạt động trải nghiệm", "Ngữ văn"],
    experience: { title: "Phỏng vấn người thân về nghề của họ", goal: "Thử thu thập thông tin nghề nghiệp như chuyên viên tư vấn", steps: ["Chuẩn bị 5 câu hỏi: công việc hằng ngày, cần học gì, điều thích và khó của nghề", "Phỏng vấn một người thân", "Ghi lại câu trả lời", "Viết lời khuyên ngắn cho một bạn muốn theo nghề này"], minutes: 30, result: "Phiếu thông tin nghề và lời khuyên", reflect: REFLECT },
  },
  {
    id: "p-nv-xa-hoi-hoc", name: "Nhà xã hội học", field: "Công tác xã hội",
    desc: "Nghiên cứu các vấn đề xã hội như gia đình, việc làm, đô thị hóa, giáo dục bằng khảo sát và phỏng vấn để đề xuất chính sách.",
    activities: ["Thiết kế bảng hỏi khảo sát", "Phỏng vấn người dân", "Phân tích số liệu, viết báo cáo"],
    skills: ["Đặt câu hỏi", "Phân tích số liệu", "Khách quan", "Viết báo cáo"],
    subjects: ["Giáo dục công dân", "Toán", "Lịch sử và Địa lí"],
    experience: { title: "Khảo sát cách các bạn đến trường", goal: "Thử nghiên cứu một vấn đề xã hội nhỏ", steps: ["Soạn 3 câu hỏi: đi bằng gì, mất bao lâu, có thấy an toàn không", "Hỏi 15 bạn trong trường", "Lập bảng và vẽ biểu đồ cột kết quả", "Đề xuất 1 ý giúp các bạn đến trường an toàn hơn"], minutes: 35, result: "Biểu đồ khảo sát và đề xuất", reflect: REFLECT },
  },
  {
    id: "p-tinh-nguyen-vien", name: "Điều phối viên tình nguyện", field: "Công tác xã hội",
    desc: "Tổ chức và tham gia hoạt động giúp đỡ cộng đồng: hỗ trợ người già, trẻ em khó khăn, bảo vệ môi trường, cứu trợ thiên tai.",
    activities: ["Tìm hiểu nhu cầu của cộng đồng", "Kêu gọi và phân công tình nguyện viên", "Tổ chức hoạt động và tổng kết"],
    skills: ["Tinh thần giúp đỡ", "Tổ chức", "Làm việc nhóm", "Giao tiếp"],
    subjects: ["Giáo dục công dân", "Hoạt động trải nghiệm", "Lịch sử và Địa lí"],
    experience: { title: "Lên kế hoạch một việc tốt cho trường", goal: "Thử tổ chức hoạt động tình nguyện nhỏ", steps: ["Chọn một việc: nhặt rác sân trường, quyên góp sách cũ, tưới cây", "Lập kế hoạch: thời gian, số người, dụng cụ, phân công", "Xin phép thầy cô và thực hiện cùng bạn bè", "Ghi lại kết quả và cảm nhận của nhóm"], minutes: 45, result: "Kế hoạch và báo cáo hoạt động tình nguyện", reflect: REFLECT },
  },
  {
    id: "p-suc-khoe-cong-dong", name: "Cán bộ y tế công cộng", field: "Y tế",
    desc: "Phòng bệnh cho cả cộng đồng: tiêm chủng, vệ sinh an toàn thực phẩm, phòng dịch, tuyên truyền lối sống lành mạnh.",
    activities: ["Theo dõi tình hình dịch bệnh", "Tổ chức tiêm chủng, khám sàng lọc", "Tuyên truyền vệ sinh, dinh dưỡng"],
    skills: ["Quan tâm cộng đồng", "Giao tiếp", "Phân tích số liệu", "Tổ chức"],
    subjects: ["Khoa học tự nhiên", "Giáo dục công dân", "Toán"],
    experience: { title: "Làm chiến dịch rửa tay đúng cách", goal: "Thử tuyên truyền phòng bệnh cho cộng đồng nhỏ", steps: ["Tìm hiểu 6 bước rửa tay đúng của Bộ Y tế", "Làm tờ hướng dẫn có hình vẽ", "Dán ở khu vệ sinh trường (xin phép) hoặc ở nhà", "Hỏi 5 người xem họ đã rửa tay đủ 6 bước chưa"], minutes: 30, result: "Tờ hướng dẫn rửa tay và kết quả hỏi", reflect: REFLECT },
  },
  {
    id: "p-bac-si-chuyen-khoa", name: "Bác sĩ chuyên khoa", field: "Y tế",
    desc: "Bác sĩ học sâu một chuyên ngành như tim mạch, nhi, mắt, tai mũi họng; khám, chẩn đoán và điều trị bệnh thuộc chuyên khoa đó.",
    activities: ["Khám và hỏi bệnh", "Đọc kết quả xét nghiệm, chẩn đoán hình ảnh", "Lập phác đồ điều trị, theo dõi bệnh nhân"],
    skills: ["Học tập lâu dài", "Bình tĩnh", "Tận tâm", "Ra quyết định"],
    subjects: ["Khoa học tự nhiên", "Toán", "Tiếng Anh"],
    experience: { title: "Tìm hiểu một chuyên khoa", goal: "Khám phá công việc của bác sĩ chuyên khoa", steps: ["Chọn một chuyên khoa: nhi, mắt, tim mạch, răng hàm mặt...", "Tìm hiểu chuyên khoa đó chữa những bệnh gì (từ nguồn tin cậy)", "Ghi 3 cách phòng bệnh liên quan", "Tìm hiểu phải học bao nhiêu năm để làm bác sĩ chuyên khoa"], minutes: 30, result: "Tờ giới thiệu một chuyên khoa", reflect: REFLECT },
  },
  {
    id: "p-chuyen-gia-dinh-duong", name: "Chuyên gia dinh dưỡng", field: "Y tế",
    desc: "Tư vấn chế độ ăn hợp lý cho từng người, xây dựng thực đơn cho trường học, bệnh viện, vận động viên.",
    activities: ["Đánh giá tình trạng dinh dưỡng", "Xây dựng thực đơn cân đối", "Tư vấn thói quen ăn uống lành mạnh"],
    skills: ["Hiểu sinh học, hóa học", "Tính toán", "Giao tiếp", "Kiên nhẫn"],
    subjects: ["Khoa học tự nhiên", "Công nghệ", "Toán"],
    experience: { title: "Thiết kế bữa ăn cân đối", goal: "Thử xây dựng thực đơn như chuyên gia dinh dưỡng", steps: ["Tìm hiểu tháp dinh dưỡng: tinh bột, đạm, chất béo, rau quả", "Ghi lại bữa tối hôm qua của gia đình và phân loại món theo nhóm", "Thiết kế một bữa tối cân đối đủ các nhóm", "Bàn với người nấu ăn trong nhà để thử nấu"], minutes: 30, result: "Thực đơn một bữa ăn cân đối", reflect: REFLECT },
  },
  {
    id: "p-tham-dinh-gia", name: "Thẩm định viên về giá", field: "Tài chính",
    desc: "Xác định giá trị của nhà đất, xe cộ, máy móc, doanh nghiệp một cách khách quan để mua bán, vay ngân hàng, bảo hiểm.",
    activities: ["Khảo sát tài sản thực tế", "Thu thập giá thị trường để so sánh", "Viết báo cáo thẩm định giá"],
    skills: ["Tính toán", "Khách quan, trung thực", "Phân tích thông tin", "Giao tiếp"],
    subjects: ["Toán", "Giáo dục công dân", "Tin học"],
    experience: { title: "Định giá một món đồ cũ", goal: "Thử xác định giá trị khách quan", steps: ["Chọn một món đồ cũ trong nhà (xe đạp, sách, đồ chơi)", "Tìm giá món tương tự còn mới và đã cũ (hỏi người lớn hoặc xem trên mạng)", "Ghi các yếu tố làm tăng, giảm giá: độ mới, hư hỏng, nhãn hiệu", "Đưa ra mức giá hợp lý và giải thích"], minutes: 30, result: "Phiếu định giá có lý do", reflect: REFLECT },
  },
  {
    id: "p-nhan-su", name: "Chuyên viên nhân sự", field: "Nhân sự",
    desc: "Tuyển dụng, đào tạo, chăm lo lương thưởng và quyền lợi cho nhân viên; xây dựng môi trường làm việc tốt trong công ty.",
    activities: ["Đăng tin, lọc hồ sơ, phỏng vấn ứng viên", "Tổ chức đào tạo nhân viên mới", "Giải quyết thắc mắc về chế độ, quyền lợi"],
    skills: ["Giao tiếp", "Đánh giá con người", "Giữ bí mật", "Tổ chức"],
    subjects: ["Giáo dục công dân", "Ngữ văn", "Tin học"],
    experience: { title: "Tuyển người cho một vị trí trong lớp", goal: "Thử làm người tuyển dụng công bằng", steps: ["Chọn một vị trí: lớp phó học tập, thủ quỹ, phụ trách văn nghệ", "Viết mô tả công việc và 3 phẩm chất cần có", "Soạn 4 câu hỏi phỏng vấn", "Phỏng vấn thử 2 bạn và nhận xét công bằng"], minutes: 35, result: "Mô tả công việc và bộ câu hỏi phỏng vấn", reflect: REFLECT },
  },
  {
    id: "p-canh-sat", name: "Cảnh sát", field: "An ninh",
    desc: "Giữ gìn an ninh trật tự, phòng chống tội phạm, điều khiển giao thông, bảo vệ người dân và tài sản.",
    activities: ["Tuần tra, giữ trật tự", "Điều tra vụ việc", "Hướng dẫn giao thông, tuyên truyền pháp luật"],
    skills: ["Sức khỏe tốt", "Dũng cảm", "Kỷ luật", "Hiểu pháp luật"],
    subjects: ["Giáo dục công dân", "Giáo dục thể chất", "Lịch sử và Địa lí"],
    experience: { title: "Làm bản đồ an toàn quanh trường", goal: "Thử nghĩ cách bảo vệ mọi người như cảnh sát", steps: ["Vẽ sơ đồ đường quanh trường", "Đánh dấu chỗ an toàn (có người lớn, cửa hàng, đồn công an) và chỗ cần cẩn thận (đường vắng, ngã tư đông)", "Ghi số khẩn cấp 113, 114, 115 và 111", "Viết 3 lời khuyên an toàn khi đi học"], minutes: 30, result: "Bản đồ an toàn quanh trường", reflect: REFLECT },
  },
  {
    id: "p-thuong-mai", name: "Nhân viên thương mại", field: "Kinh doanh",
    desc: "Mua bán, phân phối hàng hóa giữa nhà sản xuất, cửa hàng và người tiêu dùng; đàm phán giá, quản lý đơn hàng.",
    activities: ["Tìm nguồn hàng, đàm phán giá", "Chăm sóc khách hàng, chốt đơn", "Theo dõi hàng tồn và doanh số"],
    skills: ["Giao tiếp, thuyết phục", "Tính toán", "Nhanh nhạy", "Trung thực"],
    subjects: ["Toán", "Ngữ văn", "Tiếng Anh"],
    experience: { title: "Mở gian hàng mô phỏng", goal: "Thử làm người kinh doanh nhỏ", steps: ["Chọn một sản phẩm tự làm (thiệp, bookmark, đồ thủ công)", "Tính giá vốn và đặt giá bán hợp lý", "Viết lời giới thiệu sản phẩm", "Giả lập bán cho người nhà, ghi lại số lượng và lãi"], minutes: 40, result: "Bảng tính giá và kết quả bán thử", reflect: REFLECT },
  },
  {
    id: "p-kinh-doanh-quoc-te", name: "Chuyên viên kinh doanh quốc tế", field: "Kinh doanh",
    desc: "Mua bán hàng hóa với nước ngoài: xuất khẩu nông sản, nhập khẩu máy móc; làm hợp đồng, thủ tục hải quan, vận chuyển quốc tế.",
    activities: ["Tìm đối tác nước ngoài", "Đàm phán và soạn hợp đồng bằng tiếng Anh", "Theo dõi vận chuyển, thủ tục hải quan"],
    skills: ["Tiếng Anh tốt", "Đàm phán", "Hiểu văn hóa các nước", "Tính toán"],
    subjects: ["Tiếng Anh", "Lịch sử và Địa lí", "Toán"],
    experience: { title: "Tìm hiểu một mặt hàng xuất khẩu", goal: "Thử nghĩ như người làm kinh doanh quốc tế", steps: ["Chọn một nông sản Việt Nam xuất khẩu (gạo, cà phê, cá tra, trái cây)", "Tìm hiểu nước nào mua nhiều mặt hàng này", "Vẽ đường đi của hàng từ ruộng vườn đến nước ngoài", "Viết 3 câu giới thiệu sản phẩm bằng tiếng Anh"], minutes: 35, result: "Sơ đồ xuất khẩu và lời giới thiệu song ngữ", reflect: REFLECT },
  },
  {
    id: "p-ke-toan-tai-chinh", name: "Chuyên viên tài chính", field: "Tài chính",
    desc: "Lập kế hoạch thu chi, phân tích tình hình tài chính, đầu tư và quản lý dòng tiền giúp công ty phát triển bền vững.",
    activities: ["Lập ngân sách, dự toán chi phí", "Phân tích báo cáo tài chính", "Tư vấn quyết định đầu tư"],
    skills: ["Tính toán giỏi", "Phân tích", "Cẩn thận", "Trung thực"],
    subjects: ["Toán", "Tin học", "Giáo dục công dân"],
    experience: { title: "Lập ngân sách chi tiêu một tháng", goal: "Thử quản lý tiền như chuyên viên tài chính", steps: ["Giả sử bạn có 200.000 đồng tiêu trong 1 tháng", "Chia các khoản: ăn sáng, đồ dùng học tập, tiết kiệm, dự phòng", "Lập bảng tính trên giấy hoặc Excel", "Ghi lại chi tiêu thật trong 1 tuần và so với kế hoạch"], minutes: 30, result: "Bảng ngân sách và so sánh thực tế", reflect: REFLECT },
  },
  {
    id: "p-dich-vu-khach-hang", name: "Nhân viên chăm sóc khách hàng", field: "Dịch vụ",
    desc: "Giải đáp thắc mắc, hỗ trợ và xử lý khiếu nại của khách qua điện thoại, tin nhắn hoặc trực tiếp, giúp khách hài lòng.",
    activities: ["Trả lời điện thoại, tin nhắn của khách", "Hướng dẫn sử dụng sản phẩm, dịch vụ", "Ghi nhận và xử lý khiếu nại"],
    skills: ["Kiên nhẫn", "Nói năng lịch sự", "Lắng nghe", "Giải quyết vấn đề"],
    subjects: ["Ngữ văn", "Tiếng Anh", "Giáo dục công dân"],
    experience: { title: "Đóng vai xử lý khiếu nại", goal: "Thử giữ bình tĩnh và giúp khách hài lòng", steps: ["Nhờ người nhà đóng vai khách không hài lòng (VD: mua bút bị hỏng)", "Lắng nghe hết, không cắt lời, xin lỗi lịch sự", "Đưa ra 2 cách giải quyết để khách chọn", "Đổi vai và cùng nhận xét"], minutes: 20, result: "Ghi chú tình huống và cách giải quyết", reflect: REFLECT },
  },
  {
    id: "p-tiep-vien-hang-khong", name: "Tiếp viên hàng không", field: "Dịch vụ",
    desc: "Phục vụ hành khách trên máy bay, hướng dẫn an toàn bay, xử lý tình huống khẩn cấp và sơ cứu khi cần.",
    activities: ["Hướng dẫn an toàn trước khi cất cánh", "Phục vụ đồ ăn, nước uống", "Hỗ trợ hành khách cần giúp đỡ"],
    skills: ["Tiếng Anh tốt", "Phong thái chuyên nghiệp", "Bình tĩnh khi khẩn cấp", "Sức khỏe tốt"],
    subjects: ["Tiếng Anh", "Giáo dục công dân", "Giáo dục thể chất"],
    experience: { title: "Hướng dẫn an toàn như tiếp viên", goal: "Thử nói rõ ràng, tự tin trước mọi người", steps: ["Xem một video hướng dẫn an toàn bay của hãng hàng không", "Viết lời hướng dẫn thoát hiểm khi có cháy cho lớp học em", "Tập nói bằng tiếng Việt và thử một đoạn bằng tiếng Anh", "Trình bày cho gia đình và nhờ góp ý"], minutes: 30, result: "Bài hướng dẫn thoát hiểm song ngữ", reflect: REFLECT },
  },
  {
    id: "p-pha-che", name: "Nhân viên pha chế (bartender, barista)", field: "Dịch vụ",
    desc: "Pha chế đồ uống như cà phê, trà, sinh tố, nước ép và cocktail cho khách; sáng tạo công thức mới và giữ quầy sạch sẽ.",
    activities: ["Pha cà phê, trà, sinh tố theo công thức", "Sáng tạo đồ uống mới, trang trí ly", "Giao tiếp, giới thiệu đồ uống cho khách"],
    skills: ["Khéo tay", "Sáng tạo", "Giao tiếp", "Vệ sinh an toàn thực phẩm"],
    subjects: ["Công nghệ", "Khoa học tự nhiên", "Tiếng Anh"],
    experience: { title: "Sáng tạo một ly nước trái cây", goal: "Thử pha chế và đặt tên món như barista (không dùng rượu bia)", steps: ["Chọn 2–3 loại trái cây có sẵn trong nhà", "Nhờ người lớn hỗ trợ khi dùng dao, máy xay", "Pha thử, ghi lại công thức và tỉ lệ", "Đặt tên cho món, trang trí ly và mời người nhà nhận xét"], minutes: 30, result: "Công thức đồ uống và lời nhận xét", reflect: REFLECT },
  },
  {
    id: "p-quy-hoach-do-thi", name: "Kiến trúc sư quy hoạch đô thị", field: "Quy hoạch",
    desc: "Thiết kế bố trí cả một khu đô thị: đường sá, nhà ở, trường học, công viên, chợ sao cho thuận tiện, xanh và an toàn.",
    activities: ["Khảo sát dân cư, giao thông", "Vẽ bản đồ quy hoạch khu vực", "Lấy ý kiến người dân và chính quyền"],
    skills: ["Tư duy tổng thể", "Vẽ bản đồ", "Hiểu nhu cầu người dân", "Thuyết trình"],
    subjects: ["Lịch sử và Địa lí", "Toán", "Nghệ thuật (Âm nhạc, Mĩ thuật)"],
    experience: { title: "Thiết kế khu phố mơ ước", goal: "Thử làm người quy hoạch đô thị", steps: ["Vẽ một khu đất hình vuông trên giấy A4", "Bố trí nhà ở, trường học, công viên, chợ, đường đi", "Bảo đảm trẻ em đi bộ đến trường an toàn và có nhiều cây xanh", "Giải thích lý do bố trí cho người nhà nghe"], minutes: 40, result: "Bản vẽ quy hoạch khu phố", reflect: REFLECT },
  },
  {
    id: "p-kiem-duyet", name: "Biên tập viên kiểm duyệt nội dung", field: "Hành chính",
    desc: "Đọc, xem và kiểm tra nội dung sách báo, chương trình, bài đăng trên mạng để bảo đảm đúng sự thật, đúng pháp luật, phù hợp người xem.",
    activities: ["Đọc, xem nội dung trước khi phát hành", "Phát hiện thông tin sai, không phù hợp", "Đề nghị chỉnh sửa hoặc gỡ bỏ"],
    skills: ["Đọc kỹ, tỉ mỉ", "Hiểu pháp luật", "Khách quan", "Tập trung"],
    subjects: ["Ngữ văn", "Giáo dục công dân", "Tin học"],
    experience: { title: "Kiểm tra một tin trên mạng", goal: "Thử phân biệt tin thật, tin giả như người kiểm duyệt", steps: ["Chọn một tin tức hoặc bài đăng (nhờ người lớn cùng chọn)", "Kiểm tra: ai đăng, đăng khi nào, có nguồn chính thống không", "Tìm xem báo chính thống có đưa tin này không", "Kết luận: đáng tin, chưa chắc hay tin giả, và giải thích"], minutes: 25, result: "Phiếu kiểm tra tin tức", reflect: REFLECT },
  },
  {
    id: "p-thanh-tra-nganh", name: "Thanh tra viên", field: "Quản lý nhà nước",
    desc: "Kiểm tra việc chấp hành quy định trong một ngành như giáo dục, xây dựng, y tế, giao thông; phát hiện sai phạm và kiến nghị xử lý.",
    activities: ["Đọc hồ sơ, sổ sách", "Kiểm tra thực tế tại cơ sở", "Lập biên bản, viết kết luận thanh tra"],
    skills: ["Trung thực, khách quan", "Hiểu pháp luật", "Cẩn thận", "Viết văn bản"],
    subjects: ["Giáo dục công dân", "Ngữ văn", "Toán"],
    experience: { title: "Kiểm tra vệ sinh lớp học", goal: "Thử làm việc theo tiêu chí như thanh tra", steps: ["Lập bảng tiêu chí: sàn sạch, bàn ghế ngay ngắn, thùng rác, bảng sạch", "Chấm điểm lớp em theo từng tiêu chí", "Ghi điều tốt và điều cần khắc phục", "Đề xuất cách cải thiện với tổ trực nhật"], minutes: 25, result: "Biên bản kiểm tra vệ sinh lớp", reflect: REFLECT },
  },
  {
    id: "p-kiem-toan", name: "Kiểm toán viên", field: "Tài chính – kế toán",
    desc: "Kiểm tra sổ sách, báo cáo tài chính của công ty, cơ quan để xác nhận số liệu trung thực, đúng quy định.",
    activities: ["Đối chiếu chứng từ, sổ sách", "Kiểm tra số liệu bằng phần mềm", "Viết báo cáo kiểm toán"],
    skills: ["Cẩn thận, tỉ mỉ", "Trung thực", "Tính toán", "Phân tích"],
    subjects: ["Toán", "Tin học", "Giáo dục công dân"],
    experience: { title: "Kiểm tra sổ quỹ lớp", goal: "Thử đối chiếu số liệu như kiểm toán viên", steps: ["Xin xem sổ thu chi quỹ lớp (hoặc tự lập một sổ thu chi mẫu)", "Cộng lại các khoản thu, chi", "Đối chiếu với số tiền còn lại thực tế", "Ghi nhận xét: có khớp không, ghi chép đã rõ ràng chưa"], minutes: 25, result: "Bảng đối chiếu thu chi và nhận xét", reflect: REFLECT },
  },
  {
    id: "p-y-duoc", name: "Dược sĩ, kiểm nghiệm dược", field: "Y – dược",
    desc: "Quản lý, kiểm nghiệm và cấp phát thuốc; bảo đảm thuốc đúng chất lượng, đúng hạn dùng, hướng dẫn người bệnh dùng thuốc an toàn.",
    activities: ["Kiểm tra chất lượng thuốc", "Quản lý kho thuốc, hạn sử dụng", "Hướng dẫn cách dùng thuốc"],
    skills: ["Cẩn thận, chính xác", "Hiểu hóa học, sinh học", "Ghi chép", "Có trách nhiệm"],
    subjects: ["Khoa học tự nhiên", "Toán"],
    experience: { title: "Đọc hiểu nhãn thuốc", goal: "Thử kiểm tra thông tin thuốc như dược sĩ (không uống thử thuốc)", steps: ["Nhờ người lớn đưa một hộp thuốc thông thường trong nhà", "Tìm trên hộp: tên thuốc, hạn dùng, cách dùng, cách bảo quản", "Kiểm tra tủ thuốc gia đình xem có thuốc hết hạn không (cùng người lớn)", "Ghi 3 quy tắc dùng thuốc an toàn"], minutes: 20, result: "Phiếu đọc nhãn thuốc và 3 quy tắc an toàn", reflect: REFLECT },
  },
];

const profileById = (id?: string) => (id ? PROFILES.find((p) => p.id === id) : undefined);

// ---------- Danh sách nghề theo nhóm (nguồn: Trường ĐH Văn Lang, 2021) ----------
// vlu: nhóm mà Văn Lang xếp nghề vào (có nghề được xếp ở 2 nhóm).
// field: lĩnh vực, lấy theo cách Văn Lang gom trong ngoặc; chỗ không có thì nhóm nghiên cứu tự gom để dễ tra.
// profile: hồ sơ nghề tiêu biểu cùng lĩnh vực (nếu có) để xem mô tả và làm hoạt động trải nghiệm.
interface NgheVL {
  id: string;
  name: string;
  vlu: RiasecCode[];
  field: string;
  profile?: string;
}

const NGHE: NgheVL[] = [
  // ===== Nhóm Kĩ thuật =====
  { id: "kien-truc", name: "Kiến trúc", vlu: ["R", "A"], field: "Xây dựng – kiến trúc", profile: "kien-truc-su" },
  { id: "xay-dung", name: "Xây dựng", vlu: ["R"], field: "Xây dựng – kiến trúc", profile: "ky-su-xay-dung" },
  { id: "cong-nghiep-dan-dung", name: "Công nghiệp dân dụng", vlu: ["R"], field: "Xây dựng – kiến trúc", profile: "p-cong-nghiep-dan-dung" },
  { id: "ky-thuat", name: "Kỹ thuật", vlu: ["R"], field: "Kỹ thuật", profile: "p-ky-thuat" },
  { id: "lai-xe", name: "Lái xe", vlu: ["R"], field: "Vận tải", profile: "p-lai-xe" },
  { id: "huan-luyen-vien", name: "Huấn luyện viên", vlu: ["R"], field: "Thể thao", profile: "huan-luyen-vien" },
  { id: "nghe-moc", name: "Nghề mộc", vlu: ["R"], field: "Thủ công", profile: "p-nghe-moc" },
  { id: "quan-ly-trang-trai", name: "Quản lý trang trại", vlu: ["R"], field: "Nông – lâm nghiệp", profile: "p-quan-ly-trang-trai" },
  { id: "nhan-giong-ca", name: "Nhân giống cá", vlu: ["R"], field: "Nông – lâm nghiệp", profile: "p-nhan-giong-ca" },
  { id: "lam-nghiep", name: "Lâm nghiệp", vlu: ["R"], field: "Nông – lâm nghiệp", profile: "p-lam-nghiep" },
  { id: "che-tao-may", name: "Chế tạo máy móc", vlu: ["R"], field: "Cơ khí", profile: "p-che-tao-may" },
  { id: "luyen-kim", name: "Luyện kim", vlu: ["R"], field: "Cơ khí", profile: "p-luyen-kim" },
  { id: "co-khi-ung-dung", name: "Cơ khí ứng dụng", vlu: ["R"], field: "Cơ khí", profile: "ky-su-co-khi" },
  { id: "bao-tri-sua-chua", name: "Bảo trì và sửa chữa thiết bị", vlu: ["R"], field: "Cơ khí", profile: "ky-thuat-vien-o-to" },
  { id: "do-dac", name: "Đo đạc", vlu: ["R"], field: "Địa lý – địa chất", profile: "p-do-dac" },
  { id: "ban-do-dia-chinh", name: "Vẽ bản đồ địa chính", vlu: ["R"], field: "Địa lý – địa chất", profile: "p-ban-do-dia-chinh" },
  { id: "dau-khi", name: "Dầu khí", vlu: ["R"], field: "Dầu khí", profile: "p-dau-khi" },
  { id: "hai-duong-hoc", name: "Hải dương học", vlu: ["R"], field: "Hải dương học", profile: "p-hai-duong-hoc" },
  { id: "dien-dien-tu", name: "Điện – điện tử", vlu: ["R"], field: "Điện – điện tử", profile: "tho-dien" },
  { id: "quan-ly-cong-nghiep", name: "Quản lý công nghiệp", vlu: ["R"], field: "Quản lý công nghiệp", profile: "p-quan-ly-cong-nghiep" },

  // ===== Nhóm Nghiên cứu =====
  { id: "cong-nghe-thong-tin", name: "Công nghệ thông tin", vlu: ["I"], field: "Khoa học công nghệ", profile: "lap-trinh-vien" },
  { id: "quan-tri-mang", name: "Quản trị mạng máy tính", vlu: ["I"], field: "Khoa học công nghệ", profile: "quan-tri-mang" },
  { id: "moi-truong", name: "Môi trường", vlu: ["I"], field: "Khoa học công nghệ", profile: "ky-su-moi-truong" },
  { id: "vat-ly-ky-thuat", name: "Vật lý kỹ thuật", vlu: ["I"], field: "Khoa học công nghệ", profile: "p-vat-ly-ky-thuat" },
  { id: "nong-hoc", name: "Nông học", vlu: ["I"], field: "Nông lâm", profile: "ky-su-nong-nghiep" },
  { id: "thu-y", name: "Thú y", vlu: ["I"], field: "Nông lâm", profile: "p-thu-y" },
  { id: "nghien-cuu-toan", name: "Nghiên cứu toán học", vlu: ["I"], field: "Khoa học tự nhiên", profile: "p-nghien-cuu-toan" },
  { id: "nghien-cuu-vat-ly", name: "Nghiên cứu vật lý", vlu: ["I"], field: "Khoa học tự nhiên", profile: "p-nghien-cuu-vat-ly" },
  { id: "nghien-cuu-hoa-hoc", name: "Nghiên cứu hóa học", vlu: ["I"], field: "Khoa học tự nhiên", profile: "p-nghien-cuu-hoa-hoc" },
  { id: "nghien-cuu-sinh-hoc", name: "Nghiên cứu sinh học", vlu: ["I"], field: "Khoa học tự nhiên", profile: "p-nghien-cuu-sinh-hoc" },
  { id: "dia-ly", name: "Địa lý", vlu: ["I"], field: "Khoa học tự nhiên, khoa học xã hội", profile: "p-dia-ly" },
  { id: "thong-ke", name: "Thống kê", vlu: ["I", "C"], field: "Khoa học tự nhiên", profile: "phan-tich-du-lieu" },
  { id: "nhan-hoc", name: "Nhân học", vlu: ["I"], field: "Khoa học xã hội", profile: "p-nhan-hoc" },
  { id: "tam-ly-hoc", name: "Tâm lý học", vlu: ["I"], field: "Khoa học xã hội", profile: "p-tam-ly-hoc" },
  { id: "phap-luat", name: "Pháp luật", vlu: ["I"], field: "Khoa học xã hội", profile: "p-phap-luat" },
  { id: "su-hoc", name: "Sử học", vlu: ["I"], field: "Khoa học xã hội", profile: "p-su-hoc" },
  { id: "bac-si", name: "Bác sĩ", vlu: ["I"], field: "Y – dược", profile: "bac-si" },
  { id: "y-si", name: "Y sĩ", vlu: ["I"], field: "Y – dược", profile: "p-y-si" },
  { id: "dieu-duong", name: "Điều dưỡng", vlu: ["I", "S"], field: "Y – dược", profile: "dieu-duong" },
  { id: "nha-si", name: "Nha sĩ", vlu: ["I"], field: "Y – dược", profile: "p-nha-si" },
  { id: "duoc-si", name: "Dược sĩ", vlu: ["I"], field: "Y – dược", profile: "duoc-si" },
  { id: "ky-thuat-lam-sang", name: "Kỹ thuật lâm sàng", vlu: ["I"], field: "Y – dược", profile: "p-ky-thuat-lam-sang" },

  // ===== Nhóm Nghệ thuật =====
  { id: "van-hoc", name: "Văn học", vlu: ["A"], field: "Văn học", profile: "p-van-hoc" },
  { id: "binh-luan-vien", name: "Bình luận viên", vlu: ["A"], field: "Báo chí", profile: "p-binh-luan-vien" },
  { id: "dan-chuong-trinh", name: "Dẫn chương trình", vlu: ["A"], field: "Báo chí", profile: "p-dan-chuong-trinh" },
  { id: "bien-tap-vien", name: "Biên tập viên", vlu: ["A"], field: "Báo chí", profile: "nha-bao" },
  { id: "truyen-thong-xa-hoi", name: "Truyền thông phát triển xã hội", vlu: ["A"], field: "Truyền thông", profile: "p-truyen-thong-xa-hoi" },
  { id: "to-chuc-su-kien", name: "Tổ chức sự kiện", vlu: ["A"], field: "Truyền thông", profile: "p-to-chuc-su-kien" },
  { id: "quan-he-cong-chung", name: "Quan hệ công chúng", vlu: ["A"], field: "Truyền thông", profile: "p-quan-he-cong-chung" },
  { id: "quang-cao", name: "Quảng cáo", vlu: ["A"], field: "Truyền thông", profile: "p-quang-cao" },
  { id: "dien-vien", name: "Diễn viên", vlu: ["A"], field: "Sân khấu – điện ảnh", profile: "p-dien-vien" },
  { id: "dao-dien", name: "Đạo diễn", vlu: ["A"], field: "Sân khấu – điện ảnh", profile: "p-dao-dien" },
  { id: "dung-phim", name: "Dựng phim", vlu: ["A"], field: "Sân khấu – điện ảnh", profile: "lam-phim" },
  { id: "ca-si", name: "Ca sĩ", vlu: ["A"], field: "Sân khấu – điện ảnh", profile: "nhac-si" },
  { id: "nghe-si-mua", name: "Nghệ sĩ múa", vlu: ["A"], field: "Sân khấu – điện ảnh", profile: "p-nghe-si-mua" },
  { id: "my-thuat", name: "Mỹ thuật", vlu: ["A"], field: "Mỹ thuật", profile: "p-my-thuat" },
  { id: "hoi-hoa", name: "Hội họa", vlu: ["A"], field: "Mỹ thuật", profile: "p-hoi-hoa" },
  { id: "thiet-ke", name: "Thiết kế", vlu: ["A"], field: "Thiết kế", profile: "thiet-ke-do-hoa" },
  { id: "thoi-trang", name: "Thời trang", vlu: ["A"], field: "Thiết kế", profile: "thiet-ke-thoi-trang" },
  { id: "gv-lich-su-anh-van", name: "Giáo viên dạy Lịch sử / Anh văn", vlu: ["A"], field: "Giáo dục", profile: "p-gv-lich-su-anh-van" },

  // ===== Nhóm Xã hội =====
  { id: "giao-vien", name: "Giáo viên", vlu: ["S"], field: "Giáo dục", profile: "giao-vien" },
  { id: "huong-dan-vien", name: "Hướng dẫn viên du lịch", vlu: ["S"], field: "Du lịch", profile: "huong-dan-vien" },
  { id: "tu-van-tam-ly", name: "Tư vấn tâm lý", vlu: ["S"], field: "Tâm lý – tư vấn", profile: "tam-ly-hoc-duong" },
  { id: "tri-lieu-tam-ly", name: "Nhà trị liệu tâm lý", vlu: ["S"], field: "Tâm lý – tư vấn", profile: "p-tri-lieu-tam-ly" },
  { id: "tu-van-huong-nghiep", name: "Tư vấn – hướng nghiệp", vlu: ["S"], field: "Tâm lý – tư vấn", profile: "p-tu-van-huong-nghiep" },
  { id: "cong-tac-xa-hoi", name: "Công tác xã hội", vlu: ["S"], field: "Công tác xã hội", profile: "cong-tac-xa-hoi" },
  { id: "nv-xa-hoi-hoc", name: "Nhân viên xã hội học", vlu: ["S"], field: "Công tác xã hội", profile: "p-nv-xa-hoi-hoc" },
  { id: "tinh-nguyen-vien", name: "Tình nguyện viên", vlu: ["S"], field: "Công tác xã hội", profile: "p-tinh-nguyen-vien" },
  { id: "suc-khoe-cong-dong", name: "Sức khỏe cộng đồng", vlu: ["S"], field: "Y tế", profile: "p-suc-khoe-cong-dong" },
  { id: "bac-si-chuyen-khoa", name: "Bác sĩ chuyên khoa", vlu: ["S"], field: "Y tế", profile: "p-bac-si-chuyen-khoa" },
  { id: "chuyen-gia-dinh-duong", name: "Chuyên gia dinh dưỡng", vlu: ["S"], field: "Y tế", profile: "p-chuyen-gia-dinh-duong" },
  { id: "tham-dinh-gia", name: "Thẩm định giá", vlu: ["S"], field: "Tài chính", profile: "p-tham-dinh-gia" },
  { id: "nhan-su", name: "Nhân sự", vlu: ["S"], field: "Nhân sự", profile: "p-nhan-su" },
  { id: "canh-sat", name: "Cảnh sát", vlu: ["S"], field: "An ninh", profile: "p-canh-sat" },

  // ===== Nhóm Quản lí =====
  { id: "quan-tri-kinh-doanh", name: "Quản trị kinh doanh", vlu: ["E"], field: "Kinh doanh", profile: "khoi-nghiep" },
  { id: "thuong-mai", name: "Thương mại", vlu: ["E"], field: "Kinh doanh", profile: "p-thuong-mai" },
  { id: "marketing", name: "Marketing", vlu: ["E"], field: "Kinh doanh", profile: "marketing" },
  { id: "kinh-te-doi-ngoai", name: "Kinh tế đối ngoại", vlu: ["E"], field: "Kinh doanh", profile: "doi-ngoai" },
  { id: "kinh-doanh-quoc-te", name: "Kinh doanh quốc tế", vlu: ["E"], field: "Kinh doanh", profile: "p-kinh-doanh-quoc-te" },
  { id: "nhan-vien-sales", name: "Nhân viên sales", vlu: ["E"], field: "Kinh doanh", profile: "ban-hang" },
  { id: "ke-toan-tai-chinh", name: "Kế toán – tài chính", vlu: ["E"], field: "Tài chính", profile: "p-ke-toan-tai-chinh" },
  { id: "tai-chinh-ngan-hang", name: "Tài chính – ngân hàng", vlu: ["E", "C"], field: "Tài chính", profile: "ngan-hang" },
  { id: "luat-su", name: "Luật sư", vlu: ["E"], field: "Pháp luật", profile: "luat-su" },
  { id: "dich-vu-khach-hang", name: "Dịch vụ khách hàng", vlu: ["E"], field: "Dịch vụ", profile: "p-dich-vu-khach-hang" },
  { id: "tiep-vien-hang-khong", name: "Tiếp viên hàng không", vlu: ["E"], field: "Dịch vụ", profile: "p-tiep-vien-hang-khong" },
  { id: "pha-che", name: "Pha chế rượu", vlu: ["E"], field: "Dịch vụ", profile: "p-pha-che" },
  { id: "quy-hoach-do-thi", name: "Quy hoạch đô thị", vlu: ["E"], field: "Quy hoạch", profile: "p-quy-hoach-do-thi" },

  // ===== Nhóm Nghiệp vụ =====
  { id: "chuoi-cung-ung", name: "Vận hành chuỗi cung ứng", vlu: ["C"], field: "Logistics", profile: "logistics" },
  { id: "quan-ly-hanh-chinh", name: "Quản lý hành chính", vlu: ["C"], field: "Hành chính", profile: "hanh-chinh" },
  { id: "kiem-duyet", name: "Kiểm duyệt", vlu: ["C"], field: "Hành chính", profile: "p-kiem-duyet" },
  { id: "thanh-tra-nganh", name: "Thanh tra ngành", vlu: ["C"], field: "Quản lý nhà nước", profile: "p-thanh-tra-nganh" },
  { id: "ke-toan", name: "Kế toán", vlu: ["C"], field: "Tài chính – kế toán", profile: "ke-toan" },
  { id: "kiem-toan", name: "Kiểm toán", vlu: ["C"], field: "Tài chính – kế toán", profile: "p-kiem-toan" },
  { id: "y-duoc", name: "Y dược", vlu: ["C"], field: "Y – dược", profile: "p-y-duoc" },
];

// ---------- Nghề dùng trong web ----------
export interface Career {
  id: string;
  name: string;
  field: string;
  /** Nhóm theo Trường ĐH Văn Lang */
  vlu: RiasecCode[];
  /** Mã Holland theo O*NET (1–3 nhóm, nhóm mạnh nhất đứng đầu), có khi đã ghép bằng script */
  onet?: { soc: string; title: string; codes: RiasecCode[] };
  /** Nhóm dùng để so với mã của học sinh: theo O*NET nếu có, không thì theo Văn Lang */
  codes: RiasecCode[];
  codeSource: "onet" | "vlu";
  /** Hồ sơ nghề tiêu biểu (mô tả, hoạt động trải nghiệm), có thể không có */
  profile?: CareerProfile;
  /** Hoạt động trải nghiệm: của hồ sơ nghề nếu có, không thì hoạt động chung theo nhóm chính của nghề */
  experience: Experience;
  experienceGeneric: boolean;
}

// ---------- Hoạt động trải nghiệm chung theo nhóm (dùng cho nghề chưa có hồ sơ riêng) ----------
// Hoạt động nhỏ, an toàn, làm được ở nhà hoặc ở trường.
const askFirst = (name: string) => `Hỏi người lớn, thầy cô hoặc hỏi AI: người làm nghề ${name.toLowerCase()} thường làm những việc gì trong một ngày?`;

const GROUP_EXPERIENCE: Record<RiasecCode, (name: string) => Experience> = {
  R: (name) => ({
    title: "Làm thử một việc bằng tay",
    goal: "Thử cảm giác thao tác với dụng cụ, đồ vật như người làm nghề kĩ thuật",
    steps: [
      askFirst(name),
      "Chọn một việc nhỏ, an toàn có thao tác tương tự (VD lắp ráp đồ chơi, sửa đồ dùng hỏng nhẹ, trồng một chậu cây), làm khi có người lớn bên cạnh",
      "Ghi lại từng bước em đã làm",
      "Chụp ảnh hoặc vẽ lại kết quả",
    ],
    minutes: 30,
    result: "Một sản phẩm nhỏ và bảng ghi các bước đã làm",
    reflect: REFLECT,
  }),
  I: (name) => ({
    title: "Tìm câu trả lời cho một câu hỏi",
    goal: "Thử cách làm việc của người nghiên cứu: đặt câu hỏi, tìm thông tin, rút ra kết luận",
    steps: [
      askFirst(name),
      "Đặt một câu hỏi em tò mò về lĩnh vực của nghề này",
      "Tìm thông tin từ ít nhất 2 nguồn (SGK, sách, trang tin chính thống) và ghi lại",
      "So sánh các nguồn rồi viết câu trả lời của em trong khoảng 5 câu",
    ],
    minutes: 40,
    result: "Một câu hỏi, các nguồn đã tìm và câu trả lời của em",
    reflect: REFLECT,
  }),
  A: (name) => ({
    title: "Tạo một sản phẩm sáng tạo nhỏ",
    goal: "Thử tự do sáng tạo và thể hiện ý tưởng của mình",
    steps: [
      askFirst(name),
      "Chọn một chủ đề gần gũi (trường lớp, gia đình, quê hương)",
      "Làm một sản phẩm nhỏ theo cách của nghề này: vẽ, viết, quay video ngắn, thiết kế hoặc biểu diễn",
      "Nhờ 2 người xem và góp ý, sau đó sửa lại một chỗ",
    ],
    minutes: 40,
    result: "Một sản phẩm sáng tạo và 2 lời góp ý",
    reflect: REFLECT,
  }),
  S: (name) => ({
    title: "Giúp đỡ hoặc hướng dẫn một người",
    goal: "Thử cảm giác lắng nghe và giúp đỡ người khác",
    steps: [
      askFirst(name),
      "Chọn một người (bạn bè, em nhỏ, ông bà) đang cần giúp một việc nhỏ",
      "Lắng nghe người đó cần gì, rồi giúp hoặc hướng dẫn cho họ",
      "Hỏi lại người đó thấy thế nào và ghi lại",
    ],
    minutes: 30,
    result: "Ghi chép ngắn về người em đã giúp và cảm nhận của họ",
    reflect: REFLECT,
  }),
  E: (name) => ({
    title: "Lên kế hoạch và thuyết phục",
    goal: "Thử dẫn dắt một ý tưởng và thuyết phục người khác cùng làm",
    steps: [
      askFirst(name),
      "Chọn một ý tưởng nhỏ (một buổi sinh hoạt lớp, một gian hàng hội chợ, một việc tốt cho trường)",
      "Lập kế hoạch: mục tiêu, việc cần làm, ai làm, khi nào xong",
      "Trình bày để thuyết phục 2–3 bạn tham gia và ghi lại ý kiến của các bạn",
    ],
    minutes: 40,
    result: "Một bản kế hoạch ngắn và ý kiến của các bạn",
    reflect: REFLECT,
  }),
  C: (name) => ({
    title: "Sắp xếp và quản lí thông tin",
    goal: "Thử làm việc cẩn thận với số liệu, giấy tờ theo quy trình",
    steps: [
      askFirst(name),
      "Chọn một bộ thông tin thật (chi tiêu trong tuần, sách trong tủ, lịch học)",
      "Lập bảng trên giấy hoặc Excel, có các cột rõ ràng",
      "Kiểm tra lại số liệu cho chính xác, rồi viết 2 nhận xét",
    ],
    minutes: 30,
    result: "Một bảng thông tin gọn gàng và 2 nhận xét",
    reflect: REFLECT,
  }),
};

const isCode = (x: string): x is RiasecCode => (RIASEC_ORDER as string[]).includes(x);

export const CAREERS: Career[] = NGHE.map((n) => {
  const o = ONET_CODES[n.id];
  const onetCodes = o ? o.codes.filter(isCode) : [];
  const onet = o && onetCodes.length ? { soc: o.soc, title: o.title, codes: onetCodes } : undefined;
  const codes = onet ? onet.codes : n.vlu;
  const profile = profileById(n.profile);
  return {
    id: n.id,
    name: n.name,
    field: n.field,
    vlu: n.vlu,
    onet,
    codes,
    codeSource: onet ? "onet" : "vlu",
    profile,
    experience: profile ? profile.experience : GROUP_EXPERIENCE[codes[0]](n.name),
    experienceGeneric: !profile,
  };
});

export const careerById = (id: string) => CAREERS.find((c) => c.id === id);

/** Viết thường chữ đầu tên nghề để ghép vào câu, giữ nguyên tên riêng (VD "Tiếng Anh", "PR") */
export const lowerFirst = (s: string) => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);

/** Nhóm chính của nghề: O*NET (nếu đã ghép) lấy nhóm đứng đầu; Văn Lang thì các nhóm ngang nhau */
export const mainGroups = (c: Career): RiasecCode[] => (c.codeSource === "onet" ? c.codes.slice(0, 1) : c.codes);

/** Các nghề khác cùng lĩnh vực (theo cột lĩnh vực ở trên) */
export const sameField = (c: Career) => CAREERS.filter((x) => x.id !== c.id && x.field === c.field);

/** Số dòng "nhóm – nghề" theo Văn Lang (nghề ở 2 nhóm tính 2 dòng) */
export const VLU_ROWS = NGHE.reduce((n, x) => n + x.vlu.length, 0);
export const ONET_MATCHED = CAREERS.filter((c) => c.onet).length;

// ---------- Nguồn ----------
export const SOURCES: { text: string; url?: string }[] = [
  { text: "Bộ sách Kết nối tri thức với cuộc sống. Công nghệ 9 – Định hướng nghề nghiệp, Bài 4, Hình 4.2: Sáu nhóm tính cách trong lí thuyết mật mã Holland. NXB Giáo dục Việt Nam." },
  { text: "Holland, J. L. (1997). Making Vocational Choices: A Theory of Vocational Personalities and Work Environments (3rd ed.). Psychological Assessment Resources." },
  {
    text: "Trung tâm Phát triển Năng lực, Trường Đại học Văn Lang (2021). Hướng nghiệp bằng Mật mã Holland.",
    url: "https://career.vlu.edu.vn/tai-nguyen-huong-nghiep/huong-nghiep-bang-mat-ma-holland-1209210926",
  },
  {
    text: "National Center for O*NET Development. O*NET 30.2 Database – Interests. U.S. Department of Labor, Employment and Training Administration.",
    url: "https://www.onetcenter.org/dictionary/30.2/excel/interests.html",
  },
];
export const ONET_LICENSE_URL = "https://creativecommons.org/licenses/by/4.0/";
export const ONET_ATTRIBUTION =
  "Mã Holland của nghề (khi có) lấy từ O*NET® 30.2 Database của Bộ Lao động Hoa Kỳ, Cục Việc làm và Đào tạo (USDOL/ETA), dùng theo giấy phép CC BY 4.0. Việc ghép nghề Việt Nam với nghề O*NET do nhóm nghiên cứu thực hiện; USDOL/ETA chưa duyệt hay xác nhận việc ghép này. O*NET® là nhãn hiệu của USDOL/ETA.";
