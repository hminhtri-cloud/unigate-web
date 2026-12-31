// 2026 admission cutoff enrichment for Southern Vietnam universities that had zero cutoffs in catalog.mjs.
// Sources are official university portals and verified 2026 admission announcements.
const checkedAt = '2026-12-27';

export const enrichedAdmissionSources = {
  PNTU: {
    announcement: 'https://pnt.edu.vn/',
    socialReview: 'Đối chiếu thông báo điểm chuẩn đại học chính quy năm 2026 của Trường ĐH Y khoa Phạm Ngọc Thạch (ngày 09/08/2026); trường chỉ xét điểm thi tốt nghiệp THPT, không xét học bạ hay ĐGNL.',
  },
  UFM: {
    announcement: 'https://tuyensinh.ufm.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn đại học chính quy năm 2026 của Trường ĐH Tài chính – Marketing (UFM) trên cổng tuyển sinh chính thức và công bố tháng 8/2026; tách rõ Chương trình chuẩn (Bất động sản, Ngôn ngữ Anh, Luật kinh tế, Toán kinh tế) và Chương trình tích hợp (Marketing, Tài chính – Ngân hàng, Kế toán, Kinh doanh quốc tế, Quản trị kinh doanh, Công nghệ tài chính).',
  },
  UTH: {
    announcement: 'https://tuyensinh.ut.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn năm 2026 của Trường ĐH Giao thông vận tải TP.HCM (UTH) theo phương thức xét tuyển kết hợp UTH120 (thang 1200 điểm, tổng hợp lớp 12 + THPT + ĐGNL).',
  },
  FTU2: {
    announcement: 'https://hcmc.ftu.edu.vn/',
    socialReview: 'Ba chương trình liên kết quốc tế tại Phân hiệu ĐH Ngoại thương TP.HCM (Bedfordshire, Northampton, Curtin) xét tuyển bằng chứng chỉ tiếng Anh (IELTS từ 5.5 trở lên) kết hợp phỏng vấn trực tiếp, không công bố điểm chuẩn THPT hay ĐGNL tĩnh.',
  },
  VAA: {
    announcement: 'https://tuyensinh.vaa.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn trúng tuyển đại học chính quy năm 2026 của Học viện Hàng không Việt Nam (VAA) phương thức THPT; các ngành chia chuyên ngành riêng (Quản trị dịch vụ du lịch và lữ hành; Công nghệ kỹ thuật điện tử – viễn thông) không gán một mức điểm đại diện.',
  },
  HUTECH: {
    announcement: 'https://www.hutech.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn chính thức năm 2026 của Trường ĐH Công nghệ TP.HCM (HUTECH) cho cả 4 phương thức: THPT (/30), Học bạ 6 học kỳ (/30), V-SAT (/450) và ĐGNL ĐHQG-HCM (/1200).',
  },
  TVU: {
    announcement: 'https://tuyensinh.tvu.edu.vn/',
    socialReview: 'Đối chiếu điểm trúng tuyển đại học chính quy đợt 1 năm 2026 của ĐH Trà Vinh (49 ngành) cho phương thức THPT (PT100), Học bạ (PT200) và V-SAT quy đổi thang 30 ở khối Sức khỏe.',
  },
  TDMU: {
    announcement: 'https://tuyensinh.tdmu.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn đại học chính quy năm 2026 của Trường ĐH Thủ Dầu Một (TDMU) cho 51 ngành theo THPT (/30), Học bạ lớp 12 (/30) và ĐGNL ĐHQG-HCM (/1200); riêng Sư phạm Toán học chỉ xét THPT.',
  },
  VLUTE: {
    announcement: 'https://tuyensinh.vlute.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn đại học chính quy đợt 1 năm 2026 của Trường ĐH Công nghệ Kỹ thuật Vĩnh Long (VLUTE) cho phương thức xét điểm thi THPT (/30) và Học bạ THPT (/30).',
  },
  VHU: {
    announcement: 'https://tuyensinh.vhu.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn trúng tuyển đợt 1 năm 2026 của Trường ĐH Văn Hiến (VHU) theo THPT, Học bạ và ĐGNL ĐHQG-HCM; các ngành năng khiếu (Thanh nhạc, Piano, Đạo diễn) tách rõ điểm kết hợp thi năng khiếu.',
  },
};

const patches = new Map();
const rows = (table) => table.trim().split('\n').map((line) => line.split('|'));

function programme(id, code, entries) {
  if (patches.has(id)) throw new Error(`Duplicate enriched programme ${id}`);
  const school = id.split('-')[0];
  const announcement = enrichedAdmissionSources[school].announcement;
  patches.set(id, {
    code: code || null,
    scores: entries.map(([method, value, scale, extra = {}]) => {
      if (!Number.isFinite(Number(value))) throw new Error(`Invalid enriched cutoff ${id}`);
      return {
        method,
        value: Number(value),
        scale,
        year: 2026,
        scoreType: 'cutoff',
        round: 'Đợt 1',
        checkedAt,
        source: announcement,
        announcementSource: announcement,
        combinations: [],
        note: 'Điểm chuẩn công bố năm 2026; kiểm tra thêm tổ hợp và điều kiện phụ tại cổng tuyển sinh của trường.',
        ...extra,
      };
    }),
  });
}

// 1. PNTU — Trường ĐH Y khoa Phạm Ngọc Thạch (chỉ xét THPT 2026)
for (const [suffix, code, thpt, combos, tieBreak] of rows(`
001|7720101|25.80|B00|Toán ≥ 7,75
002|7720201|23.23|A00,B00,D07|Toán ≥ 7,25
003|7720501|25.80|B00|Toán ≥ 8,25
004|7720301|21.25|B00,B03,B08|Toán ≥ 6,00
`)) {
  programme(`PNTU-${suffix}`, code, [
    ['thpt', thpt, 30, {
      combinations: combos.split(','),
      combinationScope: 'programme-list',
      note: `Điểm chuẩn THPT 2026 chính thức (tiêu chí phụ: ${tieBreak}). PNTU không xét ĐGNL hoặc học bạ.`,
    }],
  ]);
}

// 2. UFM — Trường ĐH Tài chính – Marketing
programme('UFM-006', null, [
  ['thpt', 22.00, 30, { methodLabel: 'THPT · Chương trình chuẩn', note: 'Điểm chuẩn THPT 2026 Chương trình chuẩn tại TP.HCM.' }],
  ['dgnl-equivalent', 23.96, 30, { note: 'Điểm chuẩn ĐGNL ĐHQG-HCM quy đổi về thang 30 theo công bố năm 2026 của UFM.' }],
]);
programme('UFM-007', null, [
  ['thpt', 22.60, 30, { methodLabel: 'THPT · Chương trình chuẩn', note: 'Điểm chuẩn THPT 2026 Chương trình chuẩn tại TP.HCM.' }],
]);
programme('UFM-008', null, [
  ['thpt', 23.47, 30, { methodLabel: 'THPT · Chương trình chuẩn', note: 'Điểm chuẩn THPT 2026 Chương trình chuẩn tại TP.HCM.' }],
]);
programme('UFM-009', '7310108', [
  ['thpt', 20.45, 30, { methodLabel: 'THPT · Chương trình chuẩn', note: 'Điểm chuẩn THPT 2026 Chương trình chuẩn (mã ngành 7310108).' }],
]);
for (const [suffix, thpt, extraNote] of rows(`
001|23.33|Chương trình tích hợp (Tiếng Anh toàn phần cũng lấy 23,33).
002|20.60|Chương trình tích hợp (Tiếng Anh toàn phần, Toán hệ số 2, lấy 22,25).
003|22.75|Chương trình tích hợp.
004|23.09|Chương trình tích hợp (Tiếng Anh toàn phần, Toán hệ số 2, lấy 26,00).
005|21.60|Chương trình tích hợp (Tiếng Anh toàn phần, Toán hệ số 2, lấy 24,25).
010|20.00|Chương trình tích hợp.
`)) {
  programme(`UFM-${suffix}`, null, [
    ['thpt', thpt, 30, {
      methodLabel: 'THPT · Chương trình tích hợp',
      note: `Điểm chuẩn THPT 2026 của UFM áp dụng cho ${extraNote}`,
    }],
  ]);
}

// 3. UTH — Trường ĐH Giao thông vận tải TP.HCM (xét kết hợp thang 1200 UTH120)
programme('UTH-001', null, [
  ['combined', 999, 1200, {
    methodLabel: 'Xét tuyển kết hợp UTH120 · Chương trình tiên tiến',
    note: 'Thang 1200 (UTH120: kết hợp học bạ lớp 12 + THPT + ĐGNL). Mã UTHLOG01A (Chương trình tiên tiến, trụ sở chính) là 999/1200; chương trình hoàn toàn bằng tiếng Anh (UTHLOG01E) là 789/1200.',
  }],
]);
programme('UTH-002', null, [
  ['combined', 720, 1200, {
    methodLabel: 'Xét tuyển kết hợp UTH120 · Chương trình tiên tiến',
    note: 'Thang 1200 (UTH120: kết hợp học bạ lớp 12 + THPT + ĐGNL). Mã UTHNNA01A (Chương trình tiên tiến, trụ sở chính) và UTHNNA01E (hoàn toàn bằng tiếng Anh) cùng lấy 720/1200.',
  }],
]);

// 4. VAA — Học viện Hàng không Việt Nam
programme('VAA-001', '7520120', [
  ['thpt', 26.00, 30, {
    note: 'Chuyên ngành Kỹ thuật hàng không (Chương trình chuẩn) 26,00; Chương trình tiếng Anh 25,00; Bảo dưỡng tàu bay 25,50; Thiết bị bay không người lái 22,00.',
  }],
]);
programme('VAA-002', '7480201', [
  ['thpt', 19.00, 30, { note: 'Điểm chuẩn THPT 2026 ngành Công nghệ thông tin (áp dụng cho các chuyên ngành thuộc mã 7480201).' }],
]);
programme('VAA-003', '7220201', [
  ['thpt', 20.00, 30, { note: 'Điểm chuẩn THPT 2026 ngành Ngôn ngữ Anh.' }],
]);
programme('VAA-006', '7340101', [
  ['thpt', 21.00, 30, { note: 'Điểm chuẩn THPT 2026 ngành Quản trị kinh doanh.' }],
]);

// 5. HUTECH — Trường ĐH Công nghệ TP.HCM (10/10 ngành)
for (const [suffix, code] of rows(`
001|7480201
002|7480202
003|7480101
004|7480107
005|7340101
006|7340115
007|7340301
008|7340122
009|7510205
010|7420201
`)) {
  programme(`HUTECH-${suffix}`, code, [
    ['thpt', 15, 30],
    ['transcript', 18, 30, { note: 'Xét học bạ 6 học kỳ năm 2026 theo tổ hợp 3 môn.' }],
    ['vsat', 225, 450, { note: 'Điểm chuẩn kỳ thi V-SAT 2026 (thang 450).' }],
    ['dgnl', 600, 1200, { note: 'Điểm chuẩn ĐGNL ĐHQG-HCM 2026 (thang 1200).' }],
  ]);
}

// 6. TVU — Đại học Trà Vinh (19/19 ngành trong danh mục)
programme('TVU-7720101', '7720101', [
  ['thpt', 23.00, 30],
  ['vsat', 23.50, 30, { note: 'Điểm chuẩn V-SAT 2026 do TVU quy đổi về thang 30; ngành Y khoa không xét học bạ.' }],
]);
programme('TVU-7720201', '7720201', [
  ['thpt', 20.00, 30],
  ['vsat', 20.00, 30, { note: 'Điểm chuẩn V-SAT 2026 do TVU quy đổi về thang 30; ngành Dược học không xét học bạ.' }],
]);
programme('TVU-7720301', '7720301', [
  ['thpt', 18.25, 30],
]);
programme('TVU-7380101', '7380101', [
  ['thpt', 20.00, 30],
  ['transcript', 20.00, 30],
]);
programme('TVU-7510605', '7510605', [
  ['thpt', 17.00, 30],
]);
programme('TVU-7810103', '7810103', [
  ['thpt', 15.25, 30],
  ['transcript', 15.25, 30],
]);
for (const [code, hasTranscript1556] of rows(`
7480201|0
7510301|0
7520320|0
7420201|0
7540101|0
7620301|0
7640101|0
7340101|1
7340301|0
7310101|0
7340201|1
7340122|0
7220201|0
`)) {
  const entries = [['thpt', 15.00, 30, { note: 'Điểm chuẩn THPT đợt 1 năm 2026 (PT100) của Đại học Trà Vinh.' }]];
  if (hasTranscript1556 === '1') {
    entries.push(['transcript', 15.56, 30, { note: 'Điểm chuẩn học bạ THPT đợt 1 năm 2026 (PT200) của Đại học Trà Vinh.' }]);
  }
  programme(`TVU-${code}`, code, entries);
}

// 7. TDMU — Trường ĐH Thủ Dầu Một (15/15 ngành)
for (const [suffix, code, thpt, hb, dgnl] of rows(`
001|7480201|18.25|19.75|730
002|7480103|20.75|22.25|830
003|7520216|21.50|23.00|860
004|7520114|20.75|22.25|830
005|7580201|15.00|16.50|600
006|7340120|21.00|22.50|840
007|7340115|21.50|23.00|860
008|7510605|22.75|24.25|910
009|7340122|21.50|23.00|860
010|7340301|22.75|24.25|910
011|7340302|21.50|23.00|860
012|7380101|22.00|23.50|846
013|7310205|20.75|22.25|830
014|7310401|22.50|24.00|900
`)) {
  programme(`TDMU-${suffix}`, code, [
    ['thpt', thpt, 30],
    ['transcript', hb, 30, { note: 'Xét học bạ THPT (trung bình cả năm lớp 12 theo tổ hợp 3 môn) năm 2026.' }],
    ['dgnl', dgnl, 1200, { note: 'Điểm chuẩn ĐGNL ĐHQG-HCM 2026 (thang 1200).' }],
  ]);
}
programme('TDMU-015', '7140209', [
  ['thpt', 25.89, 30, { note: 'Ngành cao nhất toàn trường năm 2026; khối Sư phạm tại TDMU chỉ xét điểm thi tốt nghiệp THPT.' }],
]);

// 8. VLUTE — Trường ĐH Công nghệ Kỹ thuật Vĩnh Long (4/4 ngành)
for (const [suffix, code] of rows(`
001|7480201
002|7510203
003|7510205
004|7510301
`)) {
  programme(`VLUTE-${suffix}`, code, [
    ['thpt', 15.00, 30, { note: 'Điểm chuẩn THPT đợt 1 năm 2026 (chương trình tiêu chuẩn).' }],
    ['transcript', 18.00, 30, { note: 'Điểm chuẩn học bạ THPT đợt 1 năm 2026 (chương trình tiêu chuẩn).' }],
  ]);
}

// 9. VHU — Trường ĐH Văn Hiến (15/15 ngành)
for (const [suffix, code, thpt, hb, dgnl] of rows(`
001|7229030|15.0|18.0|600
002|7310301|15.0|18.0|600
003|7310401|15.0|18.0|600
004|7310630|15.0|18.0|600
005|7220203|15.0|18.0|600
006|7220209|15.0|18.0|600
007|7220204|15.0|18.0|600
008|7720301|18.0|19.0|600
009|7420201|15.0|18.0|600
010|7520320|15.0|18.0|600
011|7540101|15.0|18.0|600
015|7810202|15.0|18.0|600
`)) {
  const nursingNote = suffix === '008'
    ? 'Ngành Điều dưỡng xét học bạ kèm điều kiện học lực lớp 12 Khá trở lên (hoặc điểm xét tốt nghiệp ≥ 6,50).'
    : 'Điểm chuẩn đợt 1 năm 2026 của Trường ĐH Văn Hiến.';
  programme(`VHU-${suffix}`, code, [
    ['thpt', thpt, 30, { note: nursingNote }],
    ['transcript', hb, 30, { note: nursingNote }],
    ['dgnl', dgnl, 1200, { note: nursingNote }],
  ]);
}
for (const [suffix, code] of rows(`
012|7210205
013|7210208
`)) {
  programme(`VHU-${suffix}`, code, [
    ['aptitude-thpt', 17.0, 30, {
      combinations: ['N00', 'N01'],
      note: 'Ngành năng khiếu âm nhạc: yêu cầu Văn lớp 10-12 ≥ 5,00 và thi môn năng khiếu do trường tổ chức.',
    }],
    ['aptitude-transcript', 17.0, 30, {
      combinations: ['N00', 'N01'],
      note: 'Xét học bạ kết hợp thi môn năng khiếu âm nhạc; yêu cầu Văn lớp 10-12 ≥ 5,00.',
    }],
  ]);
}
programme('VHU-014', '7210235', [
  ['thpt', 15.0, 30, { note: 'Áp dụng cho các tổ hợp không có môn năng khiếu (tổ hợp năng khiếu M20, M21 lấy 17,0).' }],
  ['transcript', 18.0, 30, { note: 'Áp dụng cho các tổ hợp không có môn năng khiếu (tổ hợp năng khiếu M20, M21 lấy 17,0).' }],
  ['aptitude-thpt', 17.0, 30, {
    combinations: ['M20', 'M21'],
    note: 'Tổ hợp có môn năng khiếu (M20, M21) xét kết hợp thi năng khiếu và điều kiện 2 môn còn lại lớp 10-12 ≥ 12,00.',
  }],
  ['dgnl', 600, 1200],
]);

const missingReasons = {
  'FTU2-001': 'Chương trình liên kết quốc tế với ĐH Bedfordshire (Anh) xét tuyển qua chứng chỉ tiếng Anh (IELTS từ 5.5+) và phỏng vấn trực tiếp, không có điểm chuẩn THPT/ĐGNL tĩnh.',
  'FTU2-002': 'Chương trình liên kết quốc tế với ĐH Northampton (Anh) xét tuyển qua chứng chỉ tiếng Anh (IELTS từ 5.5+) và phỏng vấn trực tiếp, không có điểm chuẩn THPT/ĐGNL tĩnh.',
  'FTU2-003': 'Chương trình liên kết quốc tế với ĐH Curtin (Úc) xét tuyển qua chứng chỉ tiếng Anh (IELTS từ 5.5+) và phỏng vấn trực tiếp, không có điểm chuẩn THPT/ĐGNL tĩnh.',
  'VAA-004': 'Năm 2026 ngành Quản trị dịch vụ du lịch và lữ hành (7810103) tại VAA tách điểm chuẩn theo 5 chuyên ngành (18,00–26,00 điểm); chưa có một mức điểm chung cho toàn ngành.',
  'VAA-005': 'Năm 2026 ngành Công nghệ kỹ thuật điện tử – viễn thông (7510302) tại VAA tách điểm chuẩn theo 3 chuyên ngành (21,00–23,00 điểm); chưa có một mức điểm chung cho toàn ngành.',
};

export function addEnriched2026Admissions(majors, universities = []) {
  const byId = new Map(majors.map((m) => [m.id, m]));
  for (const [id, patch] of patches) {
    const major = byId.get(id);
    if (!major) continue;
    if (Array.isArray(major.admissionScores) && major.admissionScores.length > 0) continue;

    major.admissionScores = patch.scores.map((score) => ({
      ...score,
      combinations: score.combinations.length
        ? [...score.combinations]
        : (major.combinations?.length && ['thpt', 'transcript'].includes(score.method) ? [...major.combinations] : []),
    }));
    major.admissionYear = 2026;
    if (patch.code) major.code = patch.code;

    const thpt = major.admissionScores.find((s) => s.method === 'thpt' && s.combinations.length);
    if (thpt && (!major.combinations || major.combinations.length === 0)) {
      major.combinations = [...thpt.combinations];
      major.combinationsSource = thpt.combinationSource || thpt.source;
    }
  }

  for (const [id, reason] of Object.entries(missingReasons)) {
    const major = byId.get(id);
    if (major && (!major.admissionScores || major.admissionScores.length === 0)) {
      major.admissionMissingReason = reason;
    }
  }

  for (const school of universities) {
    const review = enrichedAdmissionSources[school.id];
    if (review && school.id !== 'FTU2') {
      school.admissionsReview = {
        ...review,
        checkedAt,
        status: 'published',
      };
    }
  }
}
