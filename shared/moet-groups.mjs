// Danh mục Nhóm ngành đào tạo (Cấp III — mã 4 chữ số XXYY) chính thức của Bộ GD&ĐT
// theo Thông tư 09/2022/TT-BGDĐT (cập nhật Thông tư 74/2026/TT-BGDĐT).

export const MOET_GROUPS = {
  // 14 · Khoa học giáo dục và đào tạo giáo viên
  '1401': { code: '1401', field: '14', name: 'Khoa học giáo dục' },
  '1402': { code: '1402', field: '14', name: 'Đào tạo giáo viên (Sư phạm)' },

  // 21 · Nghệ thuật
  '2101': { code: '2101', field: '21', name: 'Mỹ thuật' },
  '2102': { code: '2102', field: '21', name: 'Nghệ thuật trình diễn' },
  '2103': { code: '2103', field: '21', name: 'Nghệ thuật nghe nhìn' },
  '2104': { code: '2104', field: '21', name: 'Mỹ thuật ứng dụng & Thiết kế' },

  // 22 · Nhân văn
  '2201': { code: '2201', field: '22', name: 'Ngôn ngữ, văn học & văn hóa Việt Nam' },
  '2202': { code: '2202', field: '22', name: 'Ngôn ngữ, văn học & văn hóa nước ngoài' },
  '2290': { code: '2290', field: '22', name: 'Nhân văn khác (Triết học, Lịch sử, Ngôn ngữ học)' },

  // 31 · Khoa học xã hội và hành vi
  '3101': { code: '3101', field: '31', name: 'Kinh tế học' },
  '3102': { code: '3102', field: '31', name: 'Khoa học chính trị & Quan hệ quốc tế' },
  '3103': { code: '3103', field: '31', name: 'Xã hội học & Nhân học' },
  '3104': { code: '3104', field: '31', name: 'Tâm lý học' },
  '3105': { code: '3105', field: '31', name: 'Địa lý học' },
  '3106': { code: '3106', field: '31', name: 'Khu vực học & Quốc tế học' },

  // 32 · Báo chí và thông tin
  '3201': { code: '3201', field: '32', name: 'Báo chí & Truyền thông' },
  '3202': { code: '3202', field: '32', name: 'Thông tin – Thư viện' },
  '3203': { code: '3203', field: '32', name: 'Văn thư – Lưu trữ – Bảo tàng' },
  '3204': { code: '3204', field: '32', name: 'Xuất bản – Phát hành' },
  '3290': { code: '3290', field: '32', name: 'Báo chí & Thông tin khác' },

  // 34 · Kinh doanh và quản lý
  '3401': { code: '3401', field: '34', name: 'Kinh doanh' },
  '3402': { code: '3402', field: '34', name: 'Tài chính – Ngân hàng – Bảo hiểm' },
  '3403': { code: '3403', field: '34', name: 'Kế toán – Kiểm toán' },
  '3404': { code: '3404', field: '34', name: 'Quản trị – Quản lý' },

  // 38 · Pháp luật
  '3801': { code: '3801', field: '38', name: 'Luật' },

  // 42 · Khoa học sự sống
  '4201': { code: '4201', field: '42', name: 'Sinh học' },
  '4202': { code: '4202', field: '42', name: 'Sinh học ứng dụng & Công nghệ sinh học' },

  // 44 · Khoa học tự nhiên
  '4401': { code: '4401', field: '44', name: 'Khoa học vật chất (Vật lý, Hóa học, Vật liệu)' },
  '4402': { code: '4402', field: '44', name: 'Khoa học trái đất (Địa chất, Khí tượng, Hải dương)' },
  '4403': { code: '4403', field: '44', name: 'Khoa học môi trường' },

  // 46 · Toán và thống kê
  '4601': { code: '4601', field: '46', name: 'Toán học & Khoa học dữ liệu' },
  '4602': { code: '4602', field: '46', name: 'Thống kê' },

  // 48 · Máy tính và công nghệ thông tin
  '4801': { code: '4801', field: '48', name: 'Máy tính (KHMT, KTPM, HTTT, Mạng, AI)' },
  '4802': { code: '4802', field: '48', name: 'Công nghệ thông tin & An toàn thông tin' },

  // 51 · Công nghệ kỹ thuật
  '5101': { code: '5101', field: '51', name: 'Công nghệ kỹ thuật kiến trúc & công trình xây dựng' },
  '5102': { code: '5102', field: '51', name: 'Công nghệ kỹ thuật cơ khí & ô tô' },
  '5103': { code: '5103', field: '51', name: 'Công nghệ kỹ thuật điện, điện tử & viễn thông' },
  '5104': { code: '5104', field: '51', name: 'Công nghệ kỹ thuật hóa học, vật liệu & môi trường' },
  '5106': { code: '5106', field: '51', name: 'Quản lý công nghiệp & Logistics' },
  '5107': { code: '5107', field: '51', name: 'Công nghệ dầu khí & khai thác' },
  '5190': { code: '5190', field: '51', name: 'Công nghệ kỹ thuật khác (Năng lượng, Nông nghiệp CNC)' },

  // 52 · Kỹ thuật
  '5201': { code: '5201', field: '52', name: 'Kỹ thuật cơ khí & cơ kỹ thuật' },
  '5202': { code: '5202', field: '52', name: 'Kỹ thuật điện, điện tử, viễn thông & vi mạch' },
  '5203': { code: '5203', field: '52', name: 'Kỹ thuật hóa học, vật liệu, luyện kim & môi trường' },
  '5204': { code: '5204', field: '52', name: 'Vật lý kỹ thuật & Kỹ thuật hạt nhân' },
  '5205': { code: '5205', field: '52', name: 'Kỹ thuật địa chất, địa vật lý & trắc địa' },
  '5206': { code: '5206', field: '52', name: 'Kỹ thuật mỏ & dầu khí' },

  // 54 · Sản xuất và chế biến
  '5401': { code: '5401', field: '54', name: 'Chế biến lương thực, thực phẩm & đồ uống' },
  '5402': { code: '5402', field: '54', name: 'Sản xuất & chế biến sợi, vải, giày da (Dệt may)' },
  '5403': { code: '5403', field: '54', name: 'Đảm bảo chất lượng & an toàn thực phẩm' },
  '5490': { code: '5490', field: '54', name: 'Sản xuất & chế biến khác (Lâm sản)' },

  // 58 · Kiến trúc và xây dựng
  '5801': { code: '5801', field: '58', name: 'Kiến trúc & Quy hoạch' },
  '5802': { code: '5802', field: '58', name: 'Kỹ thuật xây dựng' },
  '5803': { code: '5803', field: '58', name: 'Quản lý & Kinh tế xây dựng' },

  // 62 · Nông, lâm nghiệp và thủy sản
  '6201': { code: '6201', field: '62', name: 'Nông nghiệp (Cây trồng, Chăn nuôi, BVTV)' },
  '6202': { code: '6202', field: '62', name: 'Lâm nghiệp' },
  '6203': { code: '6203', field: '62', name: 'Thủy sản' },

  // 64 · Thú y
  '6401': { code: '6401', field: '64', name: 'Thú y' },

  // 72 · Sức khỏe
  '7201': { code: '7201', field: '72', name: 'Y học' },
  '7202': { code: '7202', field: '72', name: 'Dược học' },
  '7203': { code: '7203', field: '72', name: 'Điều dưỡng – Hộ sinh' },
  '7204': { code: '7204', field: '72', name: 'Dinh dưỡng' },
  '7205': { code: '7205', field: '72', name: 'Răng – Hàm – Mặt' },
  '7206': { code: '7206', field: '72', name: 'Kỹ thuật y học' },
  '7207': { code: '7207', field: '72', name: 'Y tế công cộng' },
  '7208': { code: '7208', field: '72', name: 'Quản lý y tế & bệnh viện' },
  '7290': { code: '7290', field: '72', name: 'Sức khỏe khác' },

  // 76 · Dịch vụ xã hội
  '7601': { code: '7601', field: '76', name: 'Công tác xã hội' },

  // 81 · Du lịch, khách sạn, thể thao và dịch vụ cá nhân
  '8101': { code: '8101', field: '81', name: 'Du lịch & Lữ hành' },
  '8102': { code: '8102', field: '81', name: 'Khách sạn, nhà hàng & ẩm thực' },
  '8103': { code: '8103', field: '81', name: 'Thể dục, thể thao' },
  '8104': { code: '8104', field: '81', name: 'Dịch vụ cá nhân & chăm sóc sắc đẹp' },

  // 84 · Dịch vụ vận tải
  '8401': { code: '8401', field: '84', name: 'Khai thác vận tải, Hàng hải & Hàng không' },

  // 85 · Môi trường và bảo vệ môi trường
  '8501': { code: '8501', field: '85', name: 'Quản lý tài nguyên & môi trường' },
  '8502': { code: '8502', field: '85', name: 'Dịch vụ an toàn & Bảo hộ lao động' },
  '8590': { code: '8590', field: '85', name: 'Môi trường & Cảnh quan khác' },

  // 86 · An ninh, quốc phòng
  '8601': { code: '8601', field: '86', name: 'An ninh & Trật tự xã hội (Công an)' },
  '8602': { code: '8602', field: '86', name: 'Quốc phòng & Quân sự (Quân đội)' },

  // 90 · Ngành thí điểm / liên ngành (đặt trong lĩnh vực liên quan)
  '9002': { code: '9002', field: '85', name: 'Đô thị thông minh & Di sản (Thí điểm 790)' },
};

const SINGLE_GROUP_BY_FIELD = {
  '38': '3801',
  '64': '6401',
  '76': '7601',
  '84': '8401',
};

function normVi(text = '') {
  return String(text)
    .toLocaleLowerCase('vi')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

/**
 * Chuẩn hóa một mã chương trình thành mã ngành 7 ký tự chuẩn Bộ GD&ĐT (VD: 7480101, 75202A1, 6480201).
 */
export function extractCanonicalMoetCode(rawCode) {
  if (!rawCode) return null;
  const s = String(rawCode).trim().toUpperCase();
  const m = s.match(/^([67]\d{4}[0-9A-Z]{2})/);
  return m ? m[1] : null;
}

/**
 * Chọn mã ngành 7 ký tự đại diện cho 1 ngành chọn (ưu tiên mã ĐH 7xxxxxx khớp lĩnh vực & xuất hiện nhiều nhất).
 */
export function pickPrimaryMoetCode(programs = [], fieldCode = '') {
  const counts = new Map();
  for (const p of programs) {
    const code = extractCanonicalMoetCode(p?.code);
    if (!code) continue;
    const prefixField = code.slice(1, 3);
    const weight = (code.startsWith('7') ? 10 : 1) + (prefixField === fieldCode ? 5 : 0);
    counts.set(code, (counts.get(code) || 0) + weight);
  }
  if (!counts.size) return null;
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0][0];
}

/**
 * Phân nhóm ngành Cấp III (4 chữ số XXYY) theo tên ngành khi trường không công bố mã 7 chữ số.
 */
function inferMoetGroupByName(name = '', fieldCode = '') {
  if (SINGLE_GROUP_BY_FIELD[fieldCode]) return SINGLE_GROUP_BY_FIELD[fieldCode];
  const n = normVi(name);

  if (fieldCode === '14') {
    if (/(su pham|giao duc mam non|giao duc tieu hoc|giao duc dac biet|giao duc the chat|giao duc chinh tri|giao duc quoc phong|huan luyen|day hoc|nuoi duong tre)/.test(n)) return '1402';
    return '1401';
  }
  if (fieldCode === '21') {
    if (/(thiet ke|do hoa|thoi trang|noi that|game|my thuat ung dung|tao dang)/.test(n)) return '2104';
    if (/(nhiep anh|dien anh|quay phim|nghe thuat thi giac|nghe nhin|phim)/.test(n)) return '2103';
    if (/(am nhac|thanh nhac|piano|nhac|bieu dien|dien vien|dao dien|san khau|mua|kich|cai luong|cheo|tuong|ca nhac)/.test(n)) return '2102';
    return '2101';
  }
  if (fieldCode === '22') {
    if (/(ngon ngu anh|ngon ngu trung|ngon ngu nhat|ngon ngu han|ngon ngu phap|ngon ngu duc|ngon ngu nga|ngon ngu|tieng anh|tieng trung|tieng nhat|tieng han|tieng phap|phien dich|bien dich)/.test(n)) return '2202';
    if (/(van hoc|tieng viet|han nom|van hoa viet nam|sang tac)/.test(n)) return '2201';
    return '2290';
  }
  if (fieldCode === '31') {
    if (/(tam ly)/.test(n)) return '3104';
    if (/(dia ly)/.test(n)) return '3105';
    if (/(xa hoi hoc|nhan hoc|gioi)/.test(n)) return '3103';
    if (/(dong phuong|han quoc|nhat ban|trung quoc|viet nam hoc|quoc te hoc|khu vuc|chau a|chau au|hoa ky)/.test(n)) return '3106';
    if (/(chinh tri|quan he quoc te|quan ly nha nuoc|xay dung dang|cong)/.test(n)) return '3102';
    return '3101';
  }
  if (fieldCode === '32') {
    if (/(thu vien|thong tin)/.test(n) && !/(truyen thong|bao chi|cong nghe)/.test(n)) return '3202';
    if (/(luu tru|bao tang|van thu)/.test(n)) return '3203';
    if (/(xuat ban|phat hanh)/.test(n)) return '3204';
    return '3201';
  }
  if (fieldCode === '34') {
    if (/(ke toan|kiem toan)/.test(n)) return '3403';
    if (/(tai chinh|ngan hang|bao hiem|fintech|dau tu|chung khoan)/.test(n)) return '3402';
    if (/(nhan luc|quan ly cong|van phong|he thong thong tin quan ly|khoa hoc quan ly|hanh chinh|quan tri van phong)/.test(n)) return '3404';
    return '3401';
  }
  if (fieldCode === '42') {
    if (/(cong nghe sinh hoc|ung dung|ky thuat sinh hoc|sinh duoc|hoa - thuc pham - sinh hoc)/.test(n)) return '4202';
    return '4201';
  }
  if (fieldCode === '44') {
    if (/(moi truong)/.test(n)) return '4403';
    if (/(dia chat|khi tuong|hai duong|khi hau|dia vat ly|trai dat)/.test(n)) return '4402';
    return '4401';
  }
  if (fieldCode === '46') {
    if (/(thong ke)/.test(n)) return '4602';
    return '4601';
  }
  if (fieldCode === '48') {
    if (/(khoa hoc may tinh|ky thuat phan mem|he thong thong tin|ky thuat may tinh|mang may tinh|tri tue nhan tao|robot|du lieu|may tinh)/.test(n) && !/(lap trinh may tinh|ung dung phan mem)/.test(n)) return '4801';
    return '4802';
  }
  if (fieldCode === '51') {
    if (/(logistics|chuoi cung ung|quan ly cong nghiep|he thong cong nghiep)/.test(n)) return '5106';
    if (/(xay dung|giao thong|cong trinh)/.test(n)) return '5101';
    if (/(co khi|o to|co dien tu|che tao|cat got|han|bao duong|bao tri|nhiet|lanh|robot)/.test(n)) return '5102';
    if (/(dien|dien tu|vien thong|tu dong hoa|ban dan|vi mach|nang luong)/.test(n)) return '5103';
    if (/(hoa|vat lieu|moi truong)/.test(n)) return '5104';
    if (/(dau khi)/.test(n)) return '5107';
    return '5190';
  }
  if (fieldCode === '52') {
    if (/(dien|dien tu|vien thong|tu dong hoa|vi mach|ban dan|y sinh|may tinh)/.test(n)) return '5202';
    if (/(hoa|vat lieu|moi truong|luyen kim)/.test(n)) return '5203';
    if (/(vat ly|hat nhan|nang luong)/.test(n)) return '5204';
    if (/(dia chat|trac dia|ban do)/.test(n)) return '5205';
    if (/(dau khi|mo|tuyen khoang)/.test(n)) return '5206';
    return '5201';
  }
  if (fieldCode === '54') {
    if (/(det|may|soi|vai|da giay)/.test(n)) return '5402';
    if (/(an toan thuc pham|dam bao chat luong)/.test(n)) return '5403';
    if (/(lam san|go|giay)/.test(n)) return '5490';
    return '5401';
  }
  if (fieldCode === '58') {
    if (/(kien truc|quy hoach|do thi|noi that|canh quan)/.test(n)) return '5801';
    if (/(kinh te xay dung|quan ly xay dung|quan ly du an)/.test(n)) return '5803';
    return '5802';
  }
  if (fieldCode === '62') {
    if (/(lam hoc|lam nghiep|lam sinh|rung)/.test(n)) return '6202';
    if (/(thuy san|ca|tom|nuoi trong)/.test(n)) return '6203';
    return '6201';
  }
  if (fieldCode === '72') {
    if (/(duoc|hoa duoc|thuoc)/.test(n)) return '7202';
    if (/(dieu duong|ho sinh)/.test(n)) return '7203';
    if (/(dinh duong|thuc pham)/.test(n)) return '7204';
    if (/(rang|ham|mat|nha khoa)/.test(n)) return '7205';
    if (/(xet nghiem|hinh anh|phuc hoi|khuc xa|ky thuat y)/.test(n)) return '7206';
    if (/(y te cong cong)/.test(n)) return '7207';
    if (/(quan ly benh vien|quan ly y te)/.test(n)) return '7208';
    return '7201';
  }
  if (fieldCode === '81') {
    if (/(khach san|nha hang|an uong|che bien mon an|dau bep|am thuc|pha che|lam banh)/.test(n)) return '8102';
    if (/(the thao|the duc|huan luyen)/.test(n)) return '8103';
    if (/(tham my|cham soc sac dep|spa|lam dep|toc|trang diem)/.test(n)) return '8104';
    return '8101';
  }
  if (fieldCode === '85') {
    if (/(bao ho|an toan lao dong)/.test(n)) return '8502';
    if (/(canh quan|hoa vien)/.test(n)) return '8590';
    return '8501';
  }
  if (fieldCode === '86') {
    if (/(quan su|chi huy|si quan|quoc phong|bien phong|hau can|trinh sat|phong khong|hai quan|phao binh|tang thiet giap|cong binh|thong tin|hoa hoc)/.test(n)) return '8602';
    return '8601';
  }

  // Fallback to first registered group in this field
  const fallback = Object.keys(MOET_GROUPS).find((k) => MOET_GROUPS[k].field === fieldCode);
  return fallback || `${fieldCode}01`;
}

/**
 * Xác định mã Nhóm ngành Cấp III (4 chữ số XXYY) + tên chính thức cho 1 lựa chọn ngành.
 */
export function resolveMoetGroup(choice, primaryCode = null) {
  const fieldCode = choice?.field || '';
  if (primaryCode) {
    const g4 = primaryCode.slice(1, 5);
    if (MOET_GROUPS[g4] && (MOET_GROUPS[g4].field === fieldCode || g4 === '9002')) {
      return MOET_GROUPS[g4];
    }
  }
  const inferred = inferMoetGroupByName(choice?.name || '', fieldCode);
  return (
    MOET_GROUPS[inferred] || {
      code: inferred,
      field: fieldCode,
      name: `Nhóm ngành ${inferred}`,
    }
  );
}

/**
 * Gom danh sách lựa chọn ngành trong 1 Lĩnh vực (Cấp II) thành các Nhóm ngành (Cấp III - 4 chữ số),
 * sắp xếp tăng dần theo mã Bộ GD&ĐT.
 */
export function groupChoicesByMoetGroup(choices = []) {
  const buckets = new Map();
  for (const choice of choices) {
    const group = choice.moetGroup || resolveMoetGroup(choice, choice.primaryCode);
    if (!buckets.has(group.code)) {
      buckets.set(group.code, {
        code: group.code,
        field: group.field,
        name: group.name,
        choices: [],
      });
    }
    buckets.get(group.code).choices.push(choice);
  }

  return [...buckets.values()]
    .map((bucket) => ({
      ...bucket,
      choices: [...bucket.choices].sort((a, b) => {
        const ca = a.primaryCode || '9999999';
        const cb = b.primaryCode || '9999999';
        if (ca !== cb) return ca.localeCompare(cb);
        return (b.schools?.length || 0) - (a.schools?.length || 0) || a.name.localeCompare(b.name, 'vi');
      }),
    }))
    .sort((a, b) => a.code.localeCompare(b.code));
}
