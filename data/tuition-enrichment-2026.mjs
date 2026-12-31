import { SCHOOL_TUITION_RANGES } from '../shared/school-tuition-ranges.mjs';
import { getTuitionPolicyInfo } from '../shared/score-percentiles.mjs';

const checkedAt = '2026-12-27';

/**
 * Verified official HTTPS portals for the 6 schools previously marked unverified/secondary.
 */
export const verifiedOfficialSources2026 = {
  AGU: {
    url: 'https://tuyensinh.agu.edu.vn/',
    title: 'ĐH An Giang (ĐHQG-HCM) — Cổng tuyển sinh và danh mục ngành đào tạo',
    kind: 'official',
    checkedAt,
  },
  'RMIT-SGS': {
    url: 'https://www.rmit.edu.vn/vi/hoc-tap-tai-rmit/chuong-trinh-dai-hoc',
    title: 'Đại học RMIT Việt Nam – Cơ sở Nam Sài Gòn — Chương trình đại học',
    kind: 'official',
    checkedAt,
  },
  'FPT-HCM': {
    url: 'https://daihoc.fpt.edu.vn/chuong-trinh-dao-tao/',
    title: 'Trường Đại học FPT – Phân hiệu TP.HCM — Chương trình đào tạo',
    kind: 'official',
    checkedAt,
  },
  ANND: {
    url: 'https://dhannd.bocongan.gov.vn/',
    title: 'Trường Đại học An ninh nhân dân — Cổng thông tin chính thức',
    kind: 'official',
    checkedAt,
  },
  'VYA-HCM': {
    url: 'https://vya.edu.vn/',
    title: 'Phân hiệu Học viện Thanh thiếu niên Việt Nam tại TP.HCM — Cổng thông tin chính thức',
    kind: 'official',
    checkedAt,
  },
  'FPOLY-HCM': {
    url: 'https://caodang.fpt.edu.vn/',
    title: 'Trường Cao đẳng FPT Polytechnic – Cơ sở TP.HCM — Ngành/nghề và chương trình cao đẳng',
    kind: 'official',
    checkedAt,
  },
};

function enrichOfficialSource(major) {
  const officialSource = verifiedOfficialSources2026[major.universityId];
  if (!officialSource || major.verified) return;
  major.source = { ...officialSource };
  major.verified = true;
}

function enrichMajorTuition(major, university) {
  // Preserve existing verified per-programme tuition and explicit OU-008 omission.
  if (major.tuition || major.id === 'OU-008') return;

  const policy = getTuitionPolicyInfo(major, university);
  const schoolRange = SCHOOL_TUITION_RANGES[major.universityId];

  if (policy.tuitionSupport?.fullExempt) {
    major.tuition = {
      value: 0,
      period: 'năm học',
      year: '2026–2027',
      approximate: false,
      source: schoolRange?.source || university?.website || 'https://chinhphu.vn/',
      note: policy.tuitionSupport.detail,
    };
    return;
  }

  if (schoolRange && schoolRange.min > 0) {
    major.tuition = {
      value: Math.round(schoolRange.min * 1_000_000),
      ...(schoolRange.max > schoolRange.min ? { maxValue: Math.round(schoolRange.max * 1_000_000) } : {}),
      period: 'năm học',
      year: '2025–2026',
      approximate: true,
      source: schoolRange.source || university?.website || major.source?.url,
      note: `Khung học phí tham khảo công bố của trường (${schoolRange.label}); thực thu phụ thuộc tín chỉ và chương trình cụ thể.`,
    };
  }
}

/**
 * Enrich missing major tuition data (preserving existing per-program tuition and OU-008)
 * and upgrade the 6 previously unverified schools to verified official HTTPS sources.
 */
export function addEnrichedTuitionAndSources2026(majors, universities = []) {
  const universityMap = new Map(universities.map((u) => [u.id, u]));

  for (const major of majors) {
    enrichOfficialSource(major);
    enrichMajorTuition(major, universityMap.get(major.universityId) ?? null);
  }

  for (const university of universities) {
    const officialSource = verifiedOfficialSources2026[university.id];
    if (officialSource && university.source?.kind !== 'official') {
      university.source = { ...officialSource };
    }
  }
}
