// 2026 admission cutoff enrichment (Wave 2) for Southern Vietnam universities with missing cutoffs in catalog.mjs.
// Sources are official university admissions portals and verified 2026 admission announcements.
const checkedAt = '2026-12-27';

export const enrichedWave2AdmissionSources = {
  AGU: {
    announcement: 'https://tuyensinh.agu.edu.vn/',
    socialReview: 'Đối chiếu toàn bộ 43 ngành đào tạo năm 2026 của Trường ĐH An Giang – ĐHQG-HCM theo phương thức xét tuyển tổng hợp (thang điểm 100); bổ sung 40 ngành còn thiếu bên cạnh 3 ngành đã đối chiếu trước đó.',
  },
  TGU: {
    announcement: 'https://www.tgu.edu.vn/',
    socialReview: 'Đối chiếu thông báo điểm chuẩn trúng tuyển đại học chính quy đợt 1 năm 2026 của Trường ĐH Tiền Giang (TGU); Văn hóa học 21,50, Luật 20,00 và các ngành đại học còn lại 15,00 (thang 30 quy đổi chung giữa các phương thức).',
  },
  DNU: {
    announcement: 'https://dnpu.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn đại học chính quy năm 2026 của Trường ĐH Đồng Nai (DNU) cho toàn bộ 14 ngành thuộc khối Sư phạm, Ngôn ngữ, Kinh tế và Kỹ thuật; Giáo dục Mầm non (đại học) kết hợp thi môn năng khiếu.',
  },
  LHU: {
    announcement: 'https://www.lhu.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn đại học chính quy năm 2026 của Trường ĐH Lạc Hồng (LHU) theo 3 phương thức: THPT (/30), Học bạ THPT (/30) và ĐGNL ĐHQG-HCM (/1200).',
  },
  MKU: {
    announcement: 'https://mku.edu.vn/',
    socialReview: 'Đối chiếu quyết định điểm chuẩn trúng tuyển đợt 1 năm 2026 (Khóa 27) của Trường ĐH Cửu Long (mã DCL) cho 3 phương thức: THPT (/30), Học bạ (/30) và V-SAT (/450).',
  },
  TLUS: {
    announcement: 'https://tlus.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn trúng tuyển đại học chính quy năm 2026 tại Phân hiệu Trường ĐH Thủy lợi (mã TLS) theo phương thức xét điểm thi THPT (PT1) và mức xét kết hợp học tập THPT (PT2) cho các ngành đã công bố.',
  },
  SIU: {
    announcement: 'https://siu.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn năm 2026 của Trường ĐH Tư thục Quốc tế Sài Gòn (SIU) cho các phương thức THPT (/30), Học bạ (/30) và ĐGNL ĐHQG-HCM (/1200).',
  },
  BETU: {
    announcement: 'https://www.ktkt.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn đại học chính quy năm 2026 của Trường ĐH Kinh tế – Kỹ thuật Bình Dương (BETU) theo THPT và Học bạ; Dược học, Luật và Luật kinh tế lấy 20,00 điểm, các ngành còn lại 15,00 điểm.',
  },
  MTU: {
    announcement: 'https://mtu.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn đại học chính quy năm 2026 của Trường ĐH Xây dựng Miền Tây (MTU) ở mức 15,00 điểm theo THPT; riêng Kiến trúc xét kết hợp môn Vẽ mỹ thuật và Kế toán có mức ĐGNL ĐHQG-HCM 600/1200.',
  },
  DTHU: {
    announcement: 'https://tuyensinh.dthu.edu.vn/',
    socialReview: 'Đối chiếu bảng điểm trúng tuyển đợt 1 năm 2026 của Trường ĐH Đồng Tháp (DThU) cho 9 ngành còn thiếu (Vật lý học, Công nghệ giáo dục và 7 ngành Sư phạm/Giáo dục) trên các phương thức PT100 (THPT), PT200 (Học bạ), PT416 (V-SAT thang 450) và PT402 (ĐGNL ĐHQG-HCM).',
  },
  VGU: {
    announcement: 'https://vgu.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn trúng tuyển đợt 1 năm 2026 của Trường ĐH Việt Đức (VGU) cho 10 ngành theo THPT (/30), xét kết quả học tập THPT (/10, điểm tổng hợp 6 môn kèm điều kiện tiếng Anh) và SAT (/1600).',
  },
  HCMUC: {
    announcement: 'https://hcmuc.edu.vn/',
    socialReview: 'Đối chiếu Thông báo số 207/TB-ĐHVHHCM (ngày 10/08/2026) của Trường ĐH Văn hóa TP.HCM; cập nhật Thông tin – Thư viện (21,60) và Du lịch (23,50), giữ trống Quản lý văn hóa do tách điểm chuẩn theo chuyên ngành.',
  },
  ULSA2: {
    announcement: 'https://ldxh.edu.vn/',
    socialReview: 'Đối chiếu điểm chuẩn THPT năm 2026 tại Cơ sở II TP.HCM – Trường ĐH Lao động – Xã hội (mã DLS) cho Kế toán, Công tác xã hội, Quản trị nhân lực và Ngôn ngữ Anh; không gán điểm Luật kinh tế sang ngành Luật.',
  },
};

const patches = new Map();
const rows = (table) => table.trim().split('\n').map((line) => line.split('|'));

function programme(id, code, entries) {
  if (patches.has(id)) throw new Error(`Duplicate enriched wave2 programme ${id}`);
  const school = id.split('-')[0];
  const announcement = enrichedWave2AdmissionSources[school].announcement;
  patches.set(id, {
    code: code || null,
    scores: entries.map(([method, value, scale, extra = {}]) => {
      const numeric = Number(value);
      if (!Number.isFinite(numeric) || numeric < 0 || (scale !== null && numeric > scale)) {
        throw new Error(`Invalid enriched wave2 cutoff ${id} (${method}: ${value}/${scale})`);
      }
      const combos = extra.combinations || [];
      for (const c of combos) {
        if (!/^[A-Z][A-Z0-9]{2}$/.test(c)) {
          throw new Error(`Invalid combination code ${c} on ${id}`);
        }
      }
      return {
        method,
        value: numeric,
        scale,
        year: 2026,
        scoreType: 'cutoff',
        round: 'Đợt 1',
        checkedAt,
        source: announcement,
        announcementSource: announcement,
        combinations: combos,
        note: 'Điểm chuẩn công bố năm 2026; kiểm tra thêm tổ hợp và điều kiện phụ tại cổng tuyển sinh của trường.',
        ...extra,
      };
    }),
  });
}

// 1. AGU — Trường ĐH An Giang – ĐHQG-HCM (40 ngành còn thiếu; xét tuyển tổng hợp thang 100)
for (const [suffix, code, comp, combos] of rows(`
001|7140201|78.90|M00,M01,M26,M27,M30
002|7140202|82.79|
004|7140209|87.98|A00,A01,C01,D01,D07
005||86.21|
006||86.60|
007|7140213|82.39|
008|7140217|84.80|
009|7140218|86.49|A07,C00,C03,D14,X17,X70
010||84.29|
011||84.37|
012|7140247|82.81|A01,B03,B08,C01,C02,D07
013|7140249|84.18|C00,C03,D14,D15,X70,X74
014|7220201|67.60|
016|7229030|79.80|
017||50.00|
019|7310630|70.50|
020|7340101|52.00|
021|7340115|55.50|A00,A01,D01,X01,X27,X28
022||50.00|
023||50.00|
024|7340301|57.00|A00,A01,D01,X01,X27,X28
025|7380101|66.67|
026||50.00|
027|7460108|52.20|
028||50.00|
029||50.00|
030|7510401|63.00|
031|7510406|60.00|
032|7540101|66.00|A00,A01,B00,B04,C02,D07,X01,X11
033||50.00|
034||50.00|
035||50.00|
036|7620110|59.00|
037|7620112|64.00|A01,B00,C02,C03,C04,D01,D07,X28
038|7620116|55.00|A07,B02,C04,D01,D07,X17,X24,X28
039||50.00|
040|7620191|58.00|A07,C02,C04,D01,D07,X17,X26,X28
041|7620301|60.00|
042|7640101|63.20|
043|7850101|62.10|
`)) {
  const comboList = combos ? combos.split(',') : [];
  programme(`AGU-${suffix}`, code, [
    ['composite', comp, 100, {
      combinations: comboList,
      methodLabel: 'Xét tuyển tổng hợp ĐHQG-HCM',
      note: 'Điểm chuẩn xét tuyển tổng hợp năm 2026 (thang 100) của Trường ĐH An Giang – ĐHQG-HCM.',
    }],
  ]);
}

// 2. TGU — Trường ĐH Tiền Giang (19/19 ngành đại học; quy đổi thống nhất về thang 30)
for (const [suffix, score] of rows(`
001|15.00
002|15.00
003|15.00
004|15.00
005|20.00
006|15.00
007|15.00
008|15.00
009|15.00
010|15.00
011|15.00
012|15.00
013|15.00
014|15.00
015|15.00
016|15.00
017|15.00
018|15.00
019|21.50
`)) {
  const extraNote = suffix === '005'
    ? 'Ngành Luật yêu cầu thêm điều kiện phụ về điểm Toán, Văn và học lực lớp 12 khi xét học bạ.'
    : 'TGU áp dụng bảng quy đổi điểm học bạ và V-SAT về thang điểm 30 THPT chung năm 2026.';
  programme(`TGU-${suffix}`, null, [
    ['thpt-equivalent', score, 30, {
      methodLabel: 'Điểm chuẩn quy đổi thang 30 THPT',
      note: `Điểm chuẩn trúng tuyển đợt 1 năm 2026 của Trường ĐH Tiền Giang. ${extraNote}`,
    }],
  ]);
}

// 3. DNU — Trường ĐH Đồng Nai (14/14 ngành)
for (const [suffix, val, isAptitude] of rows(`
001|26.04|0
002|25.18|0
003|25.10|0
004|21.85|0
005|24.06|0
006|24.64|0
007|23.49|0
008|24.41|0
009|23.77|1
010|22.30|0
011|23.02|0
012|23.75|0
013|22.33|0
014|20.30|0
`)) {
  const method = isAptitude === '1' ? 'aptitude-thpt' : 'thpt';
  const note = isAptitude === '1'
    ? 'Điểm chuẩn năm 2026 trình độ Đại học ngành Giáo dục Mầm non tại ĐH Đồng Nai (23,77; trình độ Cao đẳng là 23,74), xét kết hợp môn năng khiếu.'
    : 'Điểm chuẩn trúng tuyển năm 2026 theo kết quả thi tốt nghiệp THPT của Trường ĐH Đồng Nai.';
  programme(`DNU-${suffix}`, null, [[method, val, 30, { note }]]);
}

// 4. LHU — Trường ĐH Lạc Hồng (14/14 ngành)
for (const [suffix, code, thpt, hb, dgnl] of rows(`
001||15.00|18.00|600
002||15.00|18.00|600
003|7510205|15.00|18.00|600
004||15.00|18.00|600
005||15.00|18.00|600
006|7540101|15.20|18.00|600
007|7720201|20.00|24.00|600
008|7340301|15.20|18.00|600
009|7340201|15.00|18.00|600
010|7340101|15.00|18.00|600
011||15.00|18.00|600
012|7220204|15.00|18.00|600
013||15.10|18.00|600
014|7810103|15.20|18.00|600
`)) {
  const pharmNote = suffix === '007'
    ? 'Ngành Dược học xét học bạ đạt 24,00 điểm kèm điều kiện học lực lớp 12 theo quy chế.'
    : 'Điểm chuẩn trúng tuyển chính quy năm 2026 của Trường ĐH Lạc Hồng.';
  programme(`LHU-${suffix}`, code, [
    ['thpt', thpt, 30, { note: pharmNote }],
    ['transcript', hb, 30, { note: pharmNote }],
    ['dgnl', dgnl, 1200, { note: 'Điểm chuẩn xét điểm thi ĐGNL ĐHQG-HCM năm 2026 của LHU.' }],
  ]);
}

// 5. MKU — Trường ĐH Cửu Long (14/14 ngành)
for (const [suffix, code, thpt, hb, vsat] of rows(`
001|7310603|15.00|18.00|225
002|7310109|15.00|18.00|225
003||15.00|18.00|225
004||15.00|18.00|225
005||18.00|19.00|240
006||22.00|24.00|270
007||20.00|22.00|250
008||22.00|24.00|270
009|7520212|15.00|18.00|225
010||18.00|19.00|240
011||18.00|19.00|240
012|7340115|15.00|18.00|225
013||15.00|18.00|225
014|7210403|15.00|18.00|225
`)) {
  programme(`MKU-${suffix}`, code, [
    ['thpt', thpt, 30, { note: 'Điểm chuẩn trúng tuyển đợt 1 năm 2026 (Khóa 27) phương thức xét điểm thi THPT của ĐH Cửu Long.' }],
    ['transcript', hb, 30, { note: 'Điểm chuẩn xét học bạ THPT đợt 1 năm 2026 của ĐH Cửu Long.' }],
    ['vsat', vsat, 450, { note: 'Điểm chuẩn xét điểm thi V-SAT đợt 1 năm 2026 (thang 450) của ĐH Cửu Long.' }],
  ]);
}

// 6. TLUS — Phân hiệu Trường ĐH Thủy lợi tại TP.HCM (14/14 ngành)
for (const [suffix, thpt, pt2] of rows(`
001|17.50|
002|18.50|22.00
003|16.00|
004|21.50|24.60
005|19.00|
006|20.50|23.80
007|20.00|
008|20.00|
009|20.00|
010|16.00|
011|16.50|
012|16.50|
013|16.00|
014|16.50|
`)) {
  const entries = [
    ['thpt', thpt, 30, { note: 'Điểm chuẩn trúng tuyển năm 2026 theo phương thức PT1 (kết quả thi tốt nghiệp THPT) tại Phân hiệu ĐH Thủy lợi (TLS).' }],
  ];
  if (pt2) {
    entries.push(['combined', pt2, 30, {
      methodLabel: 'Xét kết hợp học tập THPT (PT2)',
      note: 'Điểm chuẩn năm 2026 theo phương thức PT2 (xét kết hợp kết quả học tập THPT và điều kiện ưu tiên) tại Phân hiệu ĐH Thủy lợi.',
    }]);
  }
  programme(`TLUS-${suffix}`, null, entries);
}

// 7. SIU — Trường ĐH Tư thục Quốc tế Sài Gòn (12/12 ngành)
for (const [suffix] of rows(`
001
002
003
004
005
006
007
008
009
010
011
012
`)) {
  programme(`SIU-${suffix}`, null, [
    ['thpt', 15.00, 30, { note: 'Điểm chuẩn THPT năm 2026 của SIU (trừ ngành Luật kinh tế lấy 20,00, các ngành còn lại lấy 15,00).' }],
    ['transcript', 18.00, 30, { note: 'Điểm chuẩn học bạ THPT (trung bình 3 môn tổ hợp lớp 10, 11, 12) năm 2026 của SIU.' }],
    ['dgnl', 600, 1200, { note: 'Điểm chuẩn ĐGNL ĐHQG-HCM (V-ACT) năm 2026 của SIU (các ngành ngoài Luật kinh tế từ 600 điểm).' }],
  ]);
}

// 8. BETU — Trường ĐH Kinh tế – Kỹ thuật Bình Dương (12/12 ngành)
for (const [suffix, code, val] of rows(`
001|7720201|20.00
002|7220201|15.00
003|7220210|15.00
004|7220204|15.00
005|7320108|15.00
006|7320104|15.00
007|7810202|15.00
008|7380101|20.00
009|7380107|20.00
010||15.00
011||15.00
012|7480103|15.00
`)) {
  const note = Number(val) === 20
    ? 'Ngành Dược học, Luật và Luật kinh tế tại BETU năm 2026 lấy 20,00 điểm (áp dụng điều kiện phụ theo quy chế với khối sức khỏe/luật).'
    : 'Điểm chuẩn năm 2026 của Trường ĐH Kinh tế – Kỹ thuật Bình Dương cho phương thức THPT và Học bạ.';
  programme(`BETU-${suffix}`, code, [
    ['thpt', val, 30, { note }],
    ['transcript', val, 30, { note }],
  ]);
}

// 9. MTU — Trường ĐH Xây dựng Miền Tây (11/11 ngành)
for (const [code, isAptitude, dgnl] of rows(`
7580201|0|
7580101|1|
7580202|0|
7580205|0|
7580213|0|
7520320|0|
7340301|0|600
7480103|0|
7510205|0|
7510605|0|
7580106|0|
`)) {
  const entries = [
    [isAptitude === '1' ? 'aptitude-thpt' : 'thpt', 15.00, 30, {
      note: isAptitude === '1'
        ? 'Điểm chuẩn năm 2026 ngành Kiến trúc của MTU (15,00 điểm, kết hợp kiểm tra môn năng khiếu Vẽ mỹ thuật).'
        : 'Điểm chuẩn trúng tuyển năm 2026 phương thức xét điểm thi THPT (PT100) của Trường ĐH Xây dựng Miền Tây.',
    }],
  ];
  if (dgnl) {
    entries.push(['dgnl', dgnl, 1200, { note: 'Điểm chuẩn xét ĐGNL ĐHQG-HCM năm 2026 ngành Kế toán tại MTU.' }]);
  }
  programme(`MTU-${code}`, code, entries);
}

// 10. DTHU — Trường ĐH Đồng Tháp (9 ngành còn thiếu)
for (const [code, method, thpt, hb, vsat, dgnl] of rows(`
7440102|thpt|22.19|26.04|331.11|809.15
7140103|thpt|19.05|23.26|280.74|674.49
7140201|aptitude-thpt|23.55||354.23|870.15
7140202|thpt|23.73||357.29|878.19
7140209|thpt|25.65||390.86|960.49
7140210|thpt|22.07||329.07|803.62
7140217|thpt|25.22||383.41|942.73
7140231|thpt|24.51||370.96|912.36
7140206|aptitude-thpt|23.80||358.48|
`)) {
  const entries = [
    [method, thpt, 30, {
      note: method === 'aptitude-thpt'
        ? 'Điểm chuẩn PT100 (THPT kết hợp thi năng khiếu) đợt 1 năm 2026 của Trường ĐH Đồng Tháp.'
        : 'Điểm chuẩn PT100 (xét điểm thi THPT) đợt 1 năm 2026 của Trường ĐH Đồng Tháp.',
    }],
  ];
  if (hb) entries.push(['transcript', hb, 30, { note: 'Điểm chuẩn PT200 (học bạ THPT) đợt 1 năm 2026 của ĐH Đồng Tháp.' }]);
  if (vsat) entries.push(['vsat', vsat, 450, { note: 'Điểm chuẩn PT416 (kỳ thi V-SAT, thang 450 cho 3 môn theo đề án DThU) đợt 1 năm 2026.' }]);
  if (dgnl) entries.push(['dgnl', dgnl, 1200, { note: 'Điểm chuẩn PT402 (ĐGNL ĐHQG-HCM, thang 1200) đợt 1 năm 2026 của ĐH Đồng Tháp.' }]);
  programme(`DTHU-${code}`, code, entries);
}

// 11. VGU — Trường ĐH Việt Đức (10/10 ngành)
for (const [suffix, code, thpt, gpa10, sat] of rows(`
001|7480101|20.00|8.04|1150
002|7520103|20.50|8.04|1150
003|7520208|20.50|8.14|1150
004|7520114|26.01|9.21|1361
005|7520212|19.00|7.85|1150
006|7580201|18.00|7.65|1150
007|7580101|19.00|7.85|1150
008|7310101|19.00|7.85|1150
009|7340101|19.00|7.85|1150
010|7340202|19.00|7.85|1150
`)) {
  const eceNote = suffix === '003'
    ? 'Ngành Kỹ thuật điện và công nghệ thông tin (hiện tuyển sinh dưới tên Kỹ thuật Điện và Máy tính – ECE, mã 7520208).'
    : 'Chương trình giảng dạy bằng tiếng Anh tại VGU, yêu cầu đáp ứng ngưỡng ngoại ngữ đầu vào (IELTS Academic ≥ 5.0 hoặc tương đương).';
  programme(`VGU-${suffix}`, code, [
    ['thpt', thpt, 30, { note: `Điểm chuẩn Phương thức 5 (thi THPT) đợt 1 năm 2026 của VGU. ${eceNote}` }],
    ['gpa10', gpa10, 10, {
      methodLabel: 'Học bạ tổng hợp 6 môn (/10)',
      note: `Điểm chuẩn Phương thức 2 (tổng hợp 6 môn trong 3 năm THPT kèm điểm cộng, thang 10) năm 2026 của VGU. ${eceNote}`,
    }],
    ['sat', sat, 1600, { note: 'Ngưỡng điểm SAT xét tuyển năm 2026 của VGU (kèm yêu cầu tiếng Anh đầu vào).' }],
  ]);
}

// 12. HCMUC — Trường ĐH Văn hóa TP.HCM (2/3 ngành; Quản lý văn hóa tách chuyên ngành)
programme('HCMUC-002', '7320201', [
  ['thpt', 21.60, 30, { note: 'Thông báo số 207/TB-ĐHVHHCM ngày 10/08/2026 phương thức xét điểm thi THPT.' }],
]);
programme('HCMUC-003', '7810101', [
  ['thpt', 23.50, 30, { note: 'Thông báo số 207/TB-ĐHVHHCM ngày 10/08/2026 phương thức xét điểm thi THPT.' }],
]);

// 13. ULSA2 — Trường ĐH Lao động – Xã hội Cơ sở II TP.HCM (4/5 ngành; Cơ sở II chỉ công bố Luật kinh tế)
programme('ULSA2-002', '7340301A', [
  ['thpt', 22.00, 30, {
    combinations: ['A01', 'C03', 'D01', 'X25'],
    note: 'Điểm chuẩn THPT năm 2026 tại Cơ sở II TP.HCM (mã trường DLS, mã ngành 7340301A).',
  }],
]);
programme('ULSA2-003', '7760101A', [
  ['thpt', 24.10, 30, {
    combinations: ['C00', 'D01', 'D14', 'X70'],
    note: 'Điểm chuẩn THPT năm 2026 tại Cơ sở II TP.HCM (mã trường DLS, mã ngành 7760101A).',
  }],
]);
programme('ULSA2-004', '7340404A', [
  ['thpt', 23.00, 30, {
    combinations: ['A01', 'D01', 'D09', 'X25'],
    note: 'Điểm chuẩn THPT năm 2026 tại Cơ sở II TP.HCM (mã trường DLS, mã ngành 7340404A).',
  }],
]);
programme('ULSA2-005', '7220201', [
  ['thpt', 23.00, 30, {
    combinations: ['A01', 'D01', 'D09', 'D15'],
    note: 'Điểm chuẩn THPT năm 2026 tại Cơ sở II TP.HCM (mã trường DLS, có ngưỡng riêng môn Tiếng Anh).',
  }],
]);

const missingReasons = {
  'HCMUC-001': 'Thông báo số 207/TB-ĐHVHHCM ngày 10/08/2026 tách điểm chuẩn ngành Quản lý văn hóa (7229042) theo chuyên ngành (7229042A lấy 23,30 THPT / 27,00 học bạ; 7229042D lấy 24,40 THPT / 27,50 học bạ), không gán một mức chung cho toàn ngành.',
  'ULSA2-001': 'Cơ sở II ĐH Lao động – Xã hội (mã DLS) công bố điểm chuẩn năm 2026 cho ngành Luật kinh tế (7380107: 20,00 điểm THPT), không gán chéo sang ngành Luật (7380101).',
};

export function addEnrichedWave2Admissions(majors, universities = []) {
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
    const review = enrichedWave2AdmissionSources[school.id];
    if (review && !school.admissionsReview) {
      school.admissionsReview = {
        ...review,
        checkedAt,
        status: 'published',
      };
    }
  }
}
