export const ROLE_LABELS = {
  student: 'Học sinh',
  counselor: 'Cố vấn THPT',
  admin: 'Quản trị viên',
};

export const COUNSELOR_STATUS_META = {
  pending: { label: 'Chưa xem', tone: 'neutral' },
  need_attention: { label: 'Cần bổ sung', tone: 'warn' },
  reviewed: { label: 'Đã góp ý', tone: 'info' },
  approved: { label: 'Kế hoạch ổn định', tone: 'good' },
};

export const APPOINTMENT_STATUS_META = {
  pending: { label: 'Chờ duyệt', tone: 'warn' },
  confirmed: { label: 'Đã xác nhận', tone: 'info' },
  completed: { label: 'Đã hoàn thành', tone: 'good' },
  cancelled: { label: 'Đã hủy', tone: 'neutral' },
};

export const QUICK_REPLIES = [
  'Em nên giữ 1–2 nguyện vọng mơ ước ở trên cùng, kèm 2 nguyện vọng cân bằng và 1–2 nguyện vọng an toàn thấp hơn điểm dự kiến 1,5–2 điểm.',
  'Cô đã xem bảng điểm của em. Em nhớ nhập thêm điểm Học bạ 3 năm trong mục Điểm & phương thức để hệ thống ước tính điểm tổng hợp chính xác hơn nhé.',
  'Với tổ hợp hiện tại, em nên so sánh thêm học phí 4 năm và vị trí cơ sở học trước khi chốt thứ tự nguyện vọng.',
  'Em đặt lịch hẹn tư vấn 1-1 trong tuần này (có thể mời thêm phụ huynh tham gia) để cô trao đổi kỹ hơn nhé!',
];

export const ALLOWED_IMPORT_METHODS = [
  'thpt',
  'thpt-equivalent',
  'dgnl',
  'dgnl-hn',
  'tsa',
  'composite',
  'combined',
  'hoc-ba',
];

export const BATCH_CUTOFF_SAMPLE_CSV = `majorId,year,method,value,scale,combinations,source
UIT-001,2027,thpt,27.5,30,A00|A01|D01,https://tuyensinh.uit.edu.vn/
HCMUT-106,2027,composite,84.5,100,A00|A01,https://tuyensinh.hcmut.edu.vn/
UEH-001,2027,thpt,26.8,30,A00|A01|D01,https://tuyensinh.ueh.edu.vn/`;

export function generateJoinCode(prefix = 'UG') {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}-${suffix}`;
}

export function normalizeCombinationsInput(raw) {
  if (Array.isArray(raw)) return [...new Set(raw.map((c) => String(c).trim().toUpperCase()).filter(Boolean))];
  return [...new Set(String(raw || '').split(/[,;|\s]+/).map((c) => c.trim().toUpperCase()).filter(Boolean))];
}

export function applyCutoffPatchToMajor(major, row) {
  const existing = Array.isArray(major.admissionScores) ? [...major.admissionScores] : [];
  const combos = normalizeCombinationsInput(row.combinations);
  const nextEntry = {
    method: row.method,
    value: Number(row.value),
    scale: Number(row.scale),
    year: Number(row.year),
    ...(combos.length ? { combinations: combos } : {}),
    ...(row.source ? { source: String(row.source).trim() } : {}),
    ...(row.note ? { note: String(row.note).trim() } : {}),
  };
  const idx = existing.findIndex(
    (s) => s.method === nextEntry.method && Number(s.year) === nextEntry.year && Number(s.scale) === nextEntry.scale,
  );
  if (idx >= 0) existing[idx] = { ...existing[idx], ...nextEntry };
  else existing.unshift(nextEntry);
  existing.sort((a, b) => (Number(b.year) || 0) - (Number(a.year) || 0));
  return {
    ...major,
    admissionScores: existing,
    ...(row.source && !major.source ? { source: String(row.source).trim() } : {}),
  };
}

export function parseBatchCutoffInput(rawText, catalogMajors = []) {
  const text = String(rawText || '').trim();
  if (!text) return { validRows: [], errors: ['Chưa nhập dữ liệu CSV hoặc JSON.'] };

  const majorMap = new Map(catalogMajors.map((m) => [m.id, m]));
  let rawRows = [];

  if (text.startsWith('[') || text.startsWith('{')) {
    try {
      const parsed = JSON.parse(text);
      rawRows = Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return { validRows: [], errors: ['JSON không hợp lệ. Kiểm tra lại dấu ngoặc và dấu phẩy.'] };
    }
  } else {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2) {
      return { validRows: [], errors: ['CSV cần có dòng tiêu đề và ít nhất 1 dòng dữ liệu.'] };
    }
    const headers = lines[0].split(',').map((h) => h.trim());
    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',').map((c) => c.trim());
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = cols[idx] ?? '';
      });
      rawRows.push(obj);
    }
  }

  const validRows = [];
  const errors = [];

  rawRows.forEach((row, index) => {
    const lineNo = index + 1;
    const majorId = String(row.majorId || row.id || '').trim();
    const year = Number(row.year);
    const method = String(row.method || 'thpt').trim();
    const value = Number(row.value);
    const scale = Number(row.scale || (method === 'dgnl' ? 1200 : method === 'composite' ? 100 : 30));
    const combinations = normalizeCombinationsInput(row.combinations);
    const source = String(row.source || '').trim();

    if (!majorId) {
      errors.push(`Dòng ${lineNo}: thiếu mã chương trình (majorId).`);
      return;
    }
    const major = majorMap.get(majorId);
    if (!major) {
      errors.push(`Dòng ${lineNo}: không tìm thấy mã chương trình "${majorId}" trong danh mục.`);
      return;
    }
    if (!Number.isInteger(year) || year < 2020 || year > 2035) {
      errors.push(`Dòng ${lineNo} (${majorId}): năm "${row.year}" không hợp lệ (2020–2035).`);
      return;
    }
    if (!ALLOWED_IMPORT_METHODS.includes(method)) {
      errors.push(`Dòng ${lineNo} (${majorId}): phương thức "${method}" chưa được hỗ trợ.`);
      return;
    }
    if (!Number.isFinite(scale) || scale <= 0 || scale > 1500) {
      errors.push(`Dòng ${lineNo} (${majorId}): thang điểm "${row.scale}" không hợp lệ.`);
      return;
    }
    if (!Number.isFinite(value) || value <= 0 || value > scale) {
      errors.push(`Dòng ${lineNo} (${majorId}): điểm chuẩn "${row.value}" phải lớn hơn 0 và ≤ ${scale}.`);
      return;
    }
    if (source && !/^https?:\/\//i.test(source)) {
      errors.push(`Dòng ${lineNo} (${majorId}): nguồn đối chiếu phải bắt đầu bằng http:// hoặc https://.`);
      return;
    }

    validRows.push({
      majorId,
      majorName: major.name,
      universityId: major.universityId,
      year,
      method,
      value,
      scale,
      combinations,
      source,
    });
  });

  return { validRows, errors };
}

export function exportCohortToCsv(students) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const headers = ['Họ và tên', 'Lớp', 'Email', 'Mã sở thích', 'Tổ hợp cao nhất', 'Điểm THPT', 'ĐGNL', 'Số NV', 'Nguyện vọng 1', 'Trạng thái tư vấn'];
  const rows = students.map((s) => [
    s.name,
    s.className || '',
    s.email,
    s.hollandCode || 'Chưa làm',
    s.bestCombo || '',
    s.bestThpt ?? '',
    s.dgnl ?? '',
    s.wishes?.length || 0,
    s.wishes?.[0] ? `${s.wishes[0].universityId} - ${s.wishes[0].name}` : '',
    COUNSELOR_STATUS_META[s.reviewStatus]?.label || s.reviewStatus,
  ]);
  return [headers, ...rows].map((r) => r.map(esc).join(',')).join('\n');
}

export const DEMO_NOTES_KEY = 'unigate-demo-counselor-notes-v2';
export const DEMO_USERS_KEY = 'unigate-demo-users-v2';
export const DEMO_AUDIT_KEY = 'unigate-demo-audit-v2';
export const DEMO_CATALOG_OVERRIDES_KEY = 'unigate-demo-catalog-overrides-v2';
export const DEMO_UNI_OVERRIDES_KEY = 'unigate-demo-uni-overrides-v2';
export const DEMO_CLASSROOMS_KEY = 'unigate-demo-classrooms-v2';
export const DEMO_MESSAGES_KEY = 'unigate-demo-messages-v2';
export const DEMO_APPOINTMENTS_KEY = 'unigate-demo-appointments-v2';
export const DEMO_ANNOUNCEMENTS_KEY = 'unigate-demo-announcements-v2';
export const DEMO_CUSTOM_NEWS_KEY = 'unigate-demo-custom-news-v2';

export function buildInitialDemoClassrooms() {
  return [
    {
      id: 'cls-12a1',
      name: 'Lớp 12A1 · Hướng nghiệp',
      schoolName: 'THPT Mẫu UniGate',
      academicYear: '2026-2027',
      joinCode: 'UG-12A1',
      isOpen: true,
      counselorName: 'Cô Trần Thảo Vy',
      counselorEmail: 'covan@thpt-mau.edu.vn',
      memberIds: ['demo', 'stu-bao', 'stu-tram', 'stu-linh'],
      createdAt: '2026-09-05T07:30:00Z',
    },
    {
      id: 'cls-12a2',
      name: 'Lớp 12A2 · Ban Tự nhiên',
      schoolName: 'THPT Mẫu UniGate',
      academicYear: '2026-2027',
      joinCode: 'UG-12A2',
      isOpen: true,
      counselorName: 'Cô Trần Thảo Vy',
      counselorEmail: 'covan@thpt-mau.edu.vn',
      memberIds: ['stu-han', 'stu-anh'],
      createdAt: '2026-09-05T08:00:00Z',
    },
  ];
}

export function buildInitialDemoNotes() {
  return {
    demo: [
      {
        id: 'note-demo-1',
        studentId: 'demo',
        counselorName: 'Cô Trần Thảo Vy',
        counselorSchool: 'THPT Mẫu UniGate',
        status: 'reviewed',
        content:
          'Nhóm IRA rất hợp với định hướng CNTT. Điểm A01 và ĐGNL 935 đang ở mức cạnh tranh tốt cho UIT/UTC2; em nên thêm 1 nguyện vọng an toàn có điểm chuẩn THPT khoảng 24–25 để dự phòng.',
        createdAt: '2026-12-16T08:30:00Z',
      },
    ],
    'stu-han': [
      {
        id: 'note-han-1',
        studentId: 'stu-han',
        counselorName: 'Cô Trần Thảo Vy',
        counselorSchool: 'THPT Mẫu UniGate',
        status: 'approved',
        content: 'Lộ trình khối B00 rõ ràng, đã cân đối giữa nhóm ngành Sức khỏe và Sinh học ứng dụng.',
        createdAt: '2026-12-15T14:10:00Z',
      },
    ],
    'stu-linh': [
      {
        id: 'note-linh-1',
        studentId: 'stu-linh',
        counselorName: 'Cô Trần Thảo Vy',
        counselorSchool: 'THPT Mẫu UniGate',
        status: 'need_attention',
        content: 'Em cần hoàn thành bài khám phá sở thích và nhập điểm thi thử học kỳ 1 trước thứ Sáu để cô hỗ trợ lọc trường.',
        createdAt: '2026-12-17T09:15:00Z',
      },
    ],
  };
}

export function buildInitialDemoMessages() {
  return [
    {
      id: 'msg-1',
      classroomId: 'cls-12a1',
      studentId: 'demo',
      senderRole: 'student',
      senderName: 'Nguyễn Minh Khôi',
      content: 'Cô ơi, với điểm ĐGNL 935 và IELTS 7.0 thì em nên xếp CNTT UIT ở NV1 hay Khoa học Máy tính HCMUT ạ?',
      isRead: true,
      createdAt: '2026-12-16T07:50:00Z',
    },
    {
      id: 'msg-2',
      classroomId: 'cls-12a1',
      studentId: 'demo',
      senderRole: 'counselor',
      senderName: 'Cô Trần Thảo Vy',
      content: 'Chào Khôi, cả hai trường đều rất mạnh. Em nên xem kỹ điểm tổng hợp ước tính ở mục Điểm & phương thức (nhớ nhập Học bạ thật), ngành nào em thích chương trình học hơn thì đặt lên NV1 nhé!',
      isRead: true,
      createdAt: '2026-12-16T08:15:00Z',
    },
    {
      id: 'msg-3',
      classroomId: 'cls-12a1',
      studentId: 'stu-tram',
      senderRole: 'student',
      senderName: 'Võ Ngọc Trâm',
      content: 'Cô ơi em đang phân vân giữa Truyền thông đa phương tiện và Luật Kinh tế, cuối tuần em hẹn gặp cô tư vấn được không ạ?',
      isRead: false,
      createdAt: '2026-12-17T19:20:00Z',
    },
  ];
}

export function buildInitialDemoAppointments() {
  return [
    {
      id: 'appt-1',
      classroomId: 'cls-12a1',
      studentId: 'demo',
      studentName: 'Nguyễn Minh Khôi',
      className: 'Lớp 12A1 · Hướng nghiệp',
      scheduledAt: '2026-12-22 15:30',
      mode: 'online',
      topic: 'Rà soát danh sách 4 nguyện vọng CNTT & chiến lược xét tổng hợp ĐHQG-HCM',
      status: 'confirmed',
      counselorNote: 'Đã xác nhận. Cô gửi link Google Meet trước buổi hẹn 15 phút.',
      createdAt: '2026-12-16T10:00:00Z',
    },
    {
      id: 'appt-2',
      classroomId: 'cls-12a1',
      studentId: 'stu-tram',
      studentName: 'Võ Ngọc Trâm',
      className: 'Lớp 12A1 · Hướng nghiệp',
      scheduledAt: '2026-12-24 09:00',
      mode: 'in-person',
      topic: 'Tư vấn chọn giữa Truyền thông và Luật cùng phụ huynh',
      status: 'pending',
      counselorNote: '',
      createdAt: '2026-12-17T19:25:00Z',
    },
  ];
}

export function buildInitialDemoAnnouncements() {
  return [
    {
      id: 'ann-1',
      classroomId: 'cls-12a1',
      className: 'Lớp 12A1 · Hướng nghiệp',
      counselorName: 'Cô Trần Thảo Vy',
      title: 'Hạn hoàn thiện hồ sơ điểm & nguyện vọng thử nghiệm đợt 1',
      content: 'Cả lớp hoàn thành bài khám phá sở thích, nhập điểm thi thử HK1 và lưu ít nhất 3 nguyện vọng trên UniGate trước 20h00 Chủ nhật tuần này để cô tổng hợp tư vấn.',
      createdAt: '2026-12-15T07:00:00Z',
    },
    {
      id: 'ann-2',
      classroomId: 'all',
      className: 'Toàn khối 12',
      counselorName: 'Cô Trần Thảo Vy',
      title: 'Ngày hội tư vấn tuyển sinh Khối 12 tại hội trường',
      content: 'Thứ Bảy tuần tới (8h00–11h00) nhà trường tổ chức buổi giải đáp phương thức xét tuyển 2027 cùng đại diện các trường ĐHQG-HCM và UEH.',
      createdAt: '2026-12-17T08:00:00Z',
    },
  ];
}

export function buildInitialDemoCustomNews() {
  return [
    {
      id: 'admin-news-1',
      title: 'Hướng dẫn kiểm tra tổ hợp môn & học bạ cho kỳ tuyển sinh 2027',
      category: 'tuyen-sinh',
      schoolId: '',
      summary: 'Thí sinh nên chuẩn bị đầy đủ bảng điểm học bạ 3 năm và chứng chỉ ngoại ngữ sớm để đối chiếu phương thức xét tuyển tổng hợp.',
      url: 'https://thisinh.thitotnghiepthpt.edu.vn/',
      publishedAt: '2026-12-16',
    },
  ];
}

export function buildDemoCohort(catalog, demoStudentState, notesMap = {}, classrooms = []) {
  const majors = catalog?.majors || [];
  const pick = (uniId, field) =>
    majors.find((m) => m.universityId === uniId && (!field || m.field === field)) ||
    majors.find((m) => m.universityId === uniId) ||
    majors[0];

  const liveStudent = demoStudentState || {};
  const liveCombos = liveStudent.scores?.combinations || [];
  const liveBestThpt = liveCombos.length ? Math.max(...liveCombos.map((c) => c.total)) : 25.3;

  const findClassFor = (studentId) => {
    const cls = classrooms.find((c) => (c.memberIds || []).includes(studentId));
    return cls ? { classroomId: cls.id, className: cls.name } : { classroomId: null, className: 'Chưa vào lớp' };
  };

  const baseRoster = [
    {
      id: 'demo',
      name: liveStudent.user?.name || 'Nguyễn Minh Khôi',
      email: 'demo@unigate.local',
      grade: liveStudent.user?.grade || '12',
      school: liveStudent.user?.school || 'THPT Mẫu UniGate',
      hollandCode: liveStudent.results?.[0]?.code || 'IRA',
      hollandScores: liveStudent.results?.[0]?.scores || { R: 39, I: 44, A: 36, S: 30, E: 28, C: 31 },
      bestThpt: liveBestThpt,
      bestCombo: liveCombos[0]?.code || 'A01',
      dgnl: liveStudent.scores?.dgnl ?? 935,
      wishes: (liveStudent.wishes || []).map((w) => {
        const m = majors.find((x) => x.id === w.majorId);
        return { majorId: w.majorId, name: m?.name || w.majorId, universityId: m?.universityId || '', field: m?.field || '', note: w.note || '' };
      }),
    },
    {
      id: 'stu-han',
      name: 'Lê Gia Hân',
      email: 'giahan.12a2@thpt-mau.edu.vn',
      grade: '12',
      school: 'THPT Mẫu UniGate',
      hollandCode: 'SIA',
      hollandScores: { R: 24, I: 41, A: 35, S: 46, E: 29, C: 32 },
      bestThpt: 26.8,
      bestCombo: 'B00',
      dgnl: 910,
      wishes: [pick('UMP', '72'), pick('UHS', '72'), pick('HCMUS', '44')].filter(Boolean).map((m, idx) => ({
        majorId: m.id, name: m.name, universityId: m.universityId, field: m.field, note: idx === 0 ? 'Nguyện vọng mơ ước ngành Sức khỏe' : '',
      })),
    },
    {
      id: 'stu-bao',
      name: 'Phạm Quốc Bảo',
      email: 'quocbao.12a1@thpt-mau.edu.vn',
      grade: '12',
      school: 'THPT Mẫu UniGate',
      hollandCode: 'ESC',
      hollandScores: { R: 25, I: 30, A: 28, S: 38, E: 45, C: 40 },
      bestThpt: 25.4,
      bestCombo: 'D01',
      dgnl: 870,
      wishes: [pick('UEH', '34'), pick('UEL', '34'), pick('UFM', '34')].filter(Boolean).map((m) => ({
        majorId: m.id, name: m.name, universityId: m.universityId, field: m.field, note: '',
      })),
    },
    {
      id: 'stu-tram',
      name: 'Võ Ngọc Trâm',
      email: 'ngoctram.12a1@thpt-mau.edu.vn',
      grade: '12',
      school: 'THPT Mẫu UniGate',
      hollandCode: 'AES',
      hollandScores: { R: 21, I: 29, A: 44, S: 39, E: 41, C: 26 },
      bestThpt: 24.6,
      bestCombo: 'D01',
      dgnl: null,
      wishes: [pick('USSH', '31'), pick('ULAW', '38')].filter(Boolean).map((m) => ({
        majorId: m.id, name: m.name, universityId: m.universityId, field: m.field, note: 'Đang cân nhắc giữa Truyền thông và Luật',
      })),
    },
    {
      id: 'stu-anh',
      name: 'Trần Đức Anh',
      email: 'ducanh.12a2@thpt-mau.edu.vn',
      grade: '12',
      school: 'THPT Mẫu UniGate',
      hollandCode: 'RIC',
      hollandScores: { R: 45, I: 42, A: 22, S: 24, E: 27, C: 36 },
      bestThpt: 26.2,
      bestCombo: 'A00',
      dgnl: 960,
      wishes: [pick('HCMUT', '52'), pick('HCMUTE', '51'), pick('IUH', '51')].filter(Boolean).map((m) => ({
        majorId: m.id, name: m.name, universityId: m.universityId, field: m.field, note: '',
      })),
    },
    {
      id: 'stu-linh',
      name: 'Đặng Thùy Linh',
      email: 'thuylinh.12a1@thpt-mau.edu.vn',
      grade: '12',
      school: 'THPT Mẫu UniGate',
      hollandCode: '',
      hollandScores: null,
      bestThpt: null,
      bestCombo: '',
      dgnl: null,
      wishes: [],
    },
  ];

  const allMemberIds = new Set(classrooms.flatMap((c) => c.memberIds || []));
  return baseRoster
    .filter((st) => !classrooms.length || allMemberIds.has(st.id))
    .map((student) => {
      const notes = notesMap[student.id] || [];
      const latestNote = notes[0] || null;
      const clsInfo = findClassFor(student.id);
      return {
        ...student,
        ...clsInfo,
        notes,
        reviewStatus: latestNote?.status || (student.hollandCode && student.wishes.length ? 'pending' : 'need_attention'),
      };
    });
}

export function buildInitialDemoUsers() {
  return [
    { id: 'admin-1', name: 'Quản trị UniGate', email: 'admin@unigate.vn', role: 'admin', school: 'Hệ thống UniGate', grade: 'other', isActive: true, wishesCount: 0, hasHolland: false, createdAt: '2026-11-01T08:00:00Z' },
    { id: 'counselor-1', name: 'Cô Trần Thảo Vy', email: 'covan@thpt-mau.edu.vn', role: 'counselor', school: 'THPT Mẫu UniGate', grade: 'other', isActive: true, wishesCount: 0, hasHolland: false, createdAt: '2026-11-12T08:00:00Z' },
    { id: 'demo', name: 'Nguyễn Minh Khôi', email: 'demo@unigate.local', role: 'student', school: 'THPT Mẫu UniGate', grade: '12', isActive: true, wishesCount: 4, hasHolland: true, createdAt: '2026-12-01T09:00:00Z' },
    { id: 'stu-han', name: 'Lê Gia Hân', email: 'giahan.12a2@thpt-mau.edu.vn', role: 'student', school: 'THPT Mẫu UniGate', grade: '12', isActive: true, wishesCount: 3, hasHolland: true, createdAt: '2026-12-03T10:20:00Z' },
    { id: 'stu-bao', name: 'Phạm Quốc Bảo', email: 'quocbao.12a1@thpt-mau.edu.vn', role: 'student', school: 'THPT Mẫu UniGate', grade: '12', isActive: true, wishesCount: 3, hasHolland: true, createdAt: '2026-12-04T11:05:00Z' },
    { id: 'stu-tram', name: 'Võ Ngọc Trâm', email: 'ngoctram.12a1@thpt-mau.edu.vn', role: 'student', school: 'THPT Mẫu UniGate', grade: '12', isActive: true, wishesCount: 2, hasHolland: true, createdAt: '2026-12-05T13:40:00Z' },
    { id: 'stu-anh', name: 'Trần Đức Anh', email: 'ducanh.12a2@thpt-mau.edu.vn', role: 'student', school: 'THPT Mẫu UniGate', grade: '12', isActive: true, wishesCount: 3, hasHolland: true, createdAt: '2026-12-06T08:15:00Z' },
    { id: 'stu-linh', name: 'Đặng Thùy Linh', email: 'thuylinh.12a1@thpt-mau.edu.vn', role: 'student', school: 'THPT Mẫu UniGate', grade: '12', isActive: true, wishesCount: 0, hasHolland: false, createdAt: '2026-12-09T16:00:00Z' },
  ];
}

export function buildInitialDemoAuditLogs() {
  return [
    { id: 'log-1', actorName: 'Quản trị UniGate', action: 'IMPORT_CUTOFFS', target: 'ĐHQG-HCM · 2026', summary: 'Đối chiếu và xác nhận dữ liệu điểm chuẩn 2026 kèm nguồn công bố chính thức.', createdAt: '2026-12-12T09:15:00Z' },
    { id: 'log-2', actorName: 'Quản trị UniGate', action: 'UPDATE_TUITION', target: '44 trường phía Nam', summary: 'Cập nhật khung học phí tham khảo theo năm học cho 44 trường đại học khu vực phía Nam.', createdAt: '2026-12-14T14:20:00Z' },
    { id: 'log-3', actorName: 'Quản trị UniGate', action: 'GRANT_ROLE', target: 'covan@thpt-mau.edu.vn', summary: 'Cấp quyền Cố vấn THPT cho trường THPT Mẫu UniGate.', createdAt: '2026-12-15T10:05:00Z' },
  ];
}
