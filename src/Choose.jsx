import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronDown, Info, Layers, Search, Sparkles, X } from 'lucide-react';
import { MajorGuide } from './MajorGuide';
import { useApp } from './context';
import { normalize } from './api';
import { Button, Empty, Link, PageTitle } from './components';
import {
  fieldInterestFit,
  fields,
  groups,
  majorChoiceDiscovery,
  majorChoiceKey,
  sortMajorChoices,
} from '../shared/domain.mjs';
import { LEGACY_FIELD_TO_MOET } from '../shared/moet-fields.mjs';
import {
  groupChoicesByMoetGroup,
  pickPrimaryMoetCode,
  resolveMoetGroup,
} from '../shared/moet-groups.mjs';
import { getRecommendedHollandFields } from '../shared/smart-suggestions.mjs';
import { admissionProfileReady } from '../shared/admission-profile.mjs';
import { toggleMajorGroup } from '../shared/major-selection.mjs';
import { majorHasAptitudeExam } from '../shared/aptitude-exams.mjs';
import { getTuitionPolicyInfo } from '../shared/score-percentiles.mjs';
import './major-opt.css';
export { ChooseUniversities } from './ChooseUniversities';

/**
 * Bản đồ từ đồng nghĩa nghề nghiệp & từ khóa tự nhiên của học sinh THPT Việt Nam.
 * Mỗi nhóm định nghĩa các trigger đã chuẩn hóa (không dấu, chữ thường) và tập từ khóa mục tiêu
 * để đối chiếu với tên ngành / lĩnh vực thực tế trong danh mục.
 */
const CAREER_SYNONYM_RULES = [
  {
    triggers: ['ai', 'tri tue nhan tao', 'machine learning', 'deep learning', 'hoc may', 'data'],
    exactWordTriggers: ['ai'],
    targets: ['tri tue nhan tao', 'khoa hoc du lieu', 'khoa hoc may tinh', 'ky thuat du lieu', 'robot'],
  },
  {
    triggers: ['lap trinh', 'coder', 'dev', 'developer', 'phan mem', 'software', 'cntt', 'it', 'web', 'app', 'game'],
    exactWordTriggers: ['it', 'dev'],
    targets: [
      'cong nghe thong tin', 'ky thuat phan mem', 'khoa hoc may tinh', 'lap trinh',
      'phat trien phan mem', 'thiet ke trang web', 'ung dung phan mem', 'he thong thong tin',
      'thiet ke game', 'an toan thong tin', 'an ninh mang', 'mang may tinh',
    ],
  },
  {
    triggers: ['vi mach', 'ban dan', 'chip', 'ic'],
    exactWordTriggers: ['ic'],
    targets: ['vi mach', 'ban dan', 'ky thuat may tinh', 'dien tu'],
  },
  {
    triggers: ['bac si', 'nha si', 'nha khoa', 'y ta', 'y si', 'benh vien', 'chua benh'],
    targets: [
      'y khoa', 'y hoc co truyen', 'rang – ham – mat', 'rang - ham - mat', 'rang ham mat',
      'dieu duong', 'y hoc du phong', 'y te cong cong', 'ho sinh', 'xet nghiem y hoc',
      'hinh anh y hoc', 'phuc hoi chuc nang', 'quan ly benh vien',
    ],
  },
  {
    triggers: ['duoc', 'duoc si', 'thuoc', 'nha thuoc'],
    targets: ['duoc hoc', 'duoc', 'hoa duoc'],
  },
  {
    triggers: ['luat su', 'luat', 'toa an', 'kiem sat', 'phap che', 'phap ly'],
    targets: ['luat', 'quan tri – luat', 'quan tri - luat'],
  },
  {
    triggers: ['cong an', 'canh sat', 'an ninh', 'quan doi', 'si quan', 'quan su', 'bien phong', 'pccc', 'phong chay'],
    targets: [
      'nghiep vu an ninh', 'nghiep vu canh sat', 'dieu tra hinh su', 'an ninh mang',
      'phong chay', 'chua chay', 'chi huy', 'si quan', 'quan su', 'bien phong',
      'hinh su', 'trinh sat', 'ky thuat hinh su', 'hau can', 'chinh tri',
    ],
  },
  {
    triggers: ['kien truc su', 'kts', 'kien truc', 'noi that'],
    exactWordTriggers: ['kts'],
    targets: ['kien truc', 'thiet ke noi that', 'do thi hoc', 'quan ly do thi', 'ky thuat xay dung'],
  },
  {
    triggers: ['giao vien', 'thay co', 'nha giao', 'su pham', 'giang vien', 'day hoc', 'mam non', 'tieu hoc'],
    targets: ['su pham', 'giao duc', 'cham soc va nuoi duong tre'],
  },
  {
    triggers: ['mac', 'lenin', 'mac lenin', 'tu tuong', 'ho chi minh', 'triet'],
    exactWordTriggers: ['mac'],
    targets: ['triet hoc', 'chinh tri hoc', 'giao duc chinh tri', 'xay dung dang'],
  },
  {
    triggers: ['marketing', 'quang cao', 'pr', 'content', 'truyen thong', 'bao chi', 'digital'],
    exactWordTriggers: ['pr'],
    targets: [
      'marketing', 'truyen thong', 'quan he cong chung', 'bao chi',
      'thuong mai dien tu', 'cong nghe truyen thong',
    ],
  },
  {
    triggers: ['ke toan', 'kiem toan', 'tai chinh', 'ngan hang', 'fintech', 'chung khoan'],
    targets: ['ke toan', 'kiem toan', 'tai chinh', 'ngan hang', 'cong nghe tai chinh'],
  },
  {
    triggers: ['o to', 'oto', 'xe hoi', 'xe dien'],
    targets: ['o to', 'co khi', 'co dien tu'],
  },
  {
    triggers: ['logistics', 'xuat nhap khau', 'chuoi cung ung', 'van tai', 'hai quan'],
    targets: ['logistics', 'chuoi cung ung', 'xuat nhap khau', 'van tai', 'thu mua'],
  },
  {
    triggers: ['thiet ke', 'designer', 'do hoa', 'ui ux', 'thoi trang', 'my thuat'],
    targets: ['thiet ke', 'do hoa', 'my thuat', 'hoi hoa', 'dieu khac', 'arttech'],
  },
  {
    triggers: ['dau bep', 'nau an', 'am thuc', 'nha hang', 'khach san', 'du lich', 'huong dan vien'],
    targets: ['che bien mon an', 'nha hang', 'khach san', 'du lich', 'lu hanh'],
  },
  {
    triggers: ['tam ly', 'tham van', 'tri lieu'],
    targets: ['tam ly hoc', 'cong tac xa hoi'],
  },
  {
    triggers: ['phien dich', 'bien dich', 'ngoai ngu', 'tieng anh', 'tieng trung', 'tieng nhat', 'tieng han'],
    targets: ['ngon ngu', 'tieng anh', 'tieng trung', 'tieng nhat', 'tieng han', 'dong phuong', 'han quoc hoc', 'nhat ban hoc'],
  },
  {
    triggers: ['ca si', 'nhac si', 'am nhac', 'dien vien', 'dao dien', 'dien anh', 'nhiep anh'],
    targets: ['thanh nhac', 'piano', 'dien vien', 'dao dien', 'quay phim', 'nhiep anh', 'phim', 'san khau'],
  },
  {
    triggers: ['thu y', 'bac si thu y', 'nong nghiep', 'thuc pham'],
    targets: ['thu y', 'chan nuoi', 'thuc pham', 'nong nghiep', 'nong hoc', 'cay trong', 'thuy san'],
  },
  {
    triggers: ['nhan su', 'hr', 'quan tri', 'kinh doanh', 'bat dong san'],
    exactWordTriggers: ['hr'],
    targets: ['quan tri nhan luc', 'quan tri kinh doanh', 'kinh doanh', 'bat dong san'],
  },
  {
    triggers: ['xay dung', 'cau duong', 'co khi', 'tu dong hoa', 'robot', 'hang khong'],
    targets: ['xay dung', 'cau duong', 'co khi', 'tu dong hoa', 'robot', 'hang khong'],
  },
  {
    triggers: ['mien hoc phi', 'giam hoc phi', 'nd 116', 'nd 238', 'nghi dinh 116', 'nghi dinh 238'],
    matchChoice: (choice) => Boolean(choice.tuitionPolicy),
  },
];

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function queryTriggersRule(q, tokens, rule) {
  const exactSet = new Set(rule.exactWordTriggers || []);
  return rule.triggers.some((trigger) => {
    if (exactSet.has(trigger)) {
      return q === trigger || tokens.includes(trigger);
    }
    if (q === trigger || q.includes(trigger)) return true;
    // Allow prefix typing on multi-character career terms (e.g., "luat su" when typing "luat s")
    if (q.length >= 3 && trigger.startsWith(q)) return true;
    const re = new RegExp(`(?:^|\\s)${escapeRegExp(trigger)}(?:\\s|$)`);
    return re.test(q);
  });
}

function formatCutoff(val) {
  return val.toLocaleString('vi-VN', { maximumFractionDigits: 2 });
}

export function ChooseMajors({ params = new URLSearchParams() }) {
  const { catalog, results, scores, selectedMajors, updateSelectedMajors } = useApp();
  const hasScores = admissionProfileReady(scores);
  const latest = results[0];

  const [search, setSearch] = useState('');
  const [stem, setStem] = useState(false);
  const [tuitionSupportOnly, setTuitionSupportOnly] = useState(false);
  const [aptitudeOnly, setAptitudeOnly] = useState(false);
  const [onlySelected, setOnlySelected] = useState(false);
  const [guideChoice, setGuideChoice] = useState(null);
  const [expandedGroups, setExpandedGroups] = useState({});
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileDrawerOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileDrawerOpen]);

  const { aptitudeChoiceKeys, tuitionPolicyByKey, codesByKey, primaryCodeByKey } = useMemo(() => {
    const univMap = new Map(catalog.universities.map((u) => [u.id, u]));
    const statsByKey = new Map();
    const codeMap = new Map();
    const programsByKey = new Map();

    const policyRank = (id) => {
      if (id === 'teacher-free') return 3;
      if (id === 'exempt-100') return 2;
      if (id === 'reduce-70' || id === 'reduce-70-college') return 1;
      return 0;
    };

    for (const m of catalog.majors) {
      const key = majorChoiceKey(m);
      if (!programsByKey.has(key)) programsByKey.set(key, []);
      programsByKey.get(key).push(m);
      if (!statsByKey.has(key)) {
        statsByKey.set(key, {
          schools: new Set(),
          aptSchools: new Set(),
          exemptSchools: new Set(),
          reduceSchools: new Set(),
          bestExempt: null,
          bestReduce: null,
        });
      }
      const stat = statsByKey.get(key);
      stat.schools.add(m.universityId);
      if (majorHasAptitudeExam(m)) stat.aptSchools.add(m.universityId);

      if (m.code) {
        if (!codeMap.has(key)) codeMap.set(key, new Set());
        codeMap.get(key).add(String(m.code));
      }

      const info = getTuitionPolicyInfo(m, univMap.get(m.universityId));
      if (info.isTuitionSupport && info.tuitionSupport) {
        const ts = info.tuitionSupport;
        const isFullExempt = ts.id === 'teacher-free' || ts.id === 'exempt-100';
        if (isFullExempt) {
          stat.exemptSchools.add(m.universityId);
          if (!stat.bestExempt || policyRank(ts.id) > policyRank(stat.bestExempt.id)) {
            stat.bestExempt = ts;
          }
        } else {
          stat.reduceSchools.add(m.universityId);
          if (!stat.bestReduce || policyRank(ts.id) > policyRank(stat.bestReduce.id)) {
            stat.bestReduce = ts;
          }
        }
      }
    }

    // Chỉ gắn nhãn cấp ngành (Miễn HP / Giảm 70% / Thi NK) khi đa số trường (>50%) đào tạo ngành đó
    // đều áp dụng; tránh gây hiểu nhầm khi chỉ 1 trường quân đội/cao đẳng đặc thù trong hàng chục trường có chính sách.
    const aptKeys = new Set();
    const policyMap = new Map();
    const primaryCodeMap = new Map();
    for (const [key, progs] of programsByKey.entries()) {
      const fieldCode = key.split('|')[0];
      const primary = pickPrimaryMoetCode(progs, fieldCode);
      if (primary) primaryCodeMap.set(key, primary);
    }
    for (const [key, stat] of statsByKey.entries()) {
      const total = stat.schools.size;
      if (!total) continue;
      if (stat.aptSchools.size * 2 > total) aptKeys.add(key);

      if (stat.exemptSchools.size * 2 > total && stat.bestExempt) {
        const ts = stat.bestExempt;
        policyMap.set(key, {
          id: ts.id,
          isFullExempt: true,
          badgeLabel: 'Miễn HP',
          shortLabel: ts.shortLabel,
          detail: ts.detail,
          searchTerms: ts.searchTerms || '',
        });
      } else if (stat.reduceSchools.size * 2 > total && stat.bestReduce) {
        const ts = stat.bestReduce;
        policyMap.set(key, {
          id: ts.id,
          isFullExempt: false,
          badgeLabel: 'Giảm 70%',
          shortLabel: ts.shortLabel,
          detail: ts.detail,
          searchTerms: ts.searchTerms || '',
        });
      }
    }

    return {
      aptitudeChoiceKeys: aptKeys,
      tuitionPolicyByKey: policyMap,
      codesByKey: codeMap,
      primaryCodeByKey: primaryCodeMap,
    };
  }, [catalog.majors, catalog.universities]);

  const discovery = useMemo(
    () => majorChoiceDiscovery(catalog.majors, catalog.universities),
    [catalog.majors, catalog.universities],
  );

  const choices = useMemo(
    () =>
      discovery.map((choice) => {
        const tuitionPolicy = tuitionPolicyByKey.get(choice.key) || null;
        const codes = [...(codesByKey.get(choice.key) || [])];
        const primaryCode = primaryCodeByKey.get(choice.key) || null;
        const moetGroup = resolveMoetGroup(choice, primaryCode);
        const normName = normalize(choice.name);
        const normAllNames = normalize(choice.names.join(' '));
        const fieldMeta = fields[choice.field];
        const normField = normalize(
          `${choice.field} ${fieldMeta.name} ${fieldMeta.shortHint || ''} ${moetGroup.code} ${moetGroup.name}`,
        );
        const normSchools = normalize(choice.schools.map((s) => `${s.id} ${s.name}`).join(' '));
        const normCodes = normalize(`${primaryCode || ''} ${moetGroup.code} ${codes.join(' ')}`);
        const normPolicy = normalize(
          tuitionPolicy ? `${tuitionPolicy.shortLabel} ${tuitionPolicy.detail} ${tuitionPolicy.searchTerms}` : '',
        );

        return {
          ...choice,
          fit: fieldInterestFit(latest?.scores, choice.field),
          hasAptitude: aptitudeChoiceKeys.has(choice.key),
          tuitionPolicy,
          codes,
          primaryCode,
          moetGroup,
          _search: {
            normName,
            normAllNames,
            normField,
            normSchools,
            normCodes,
            normPolicy,
            full: `${normName} ${normAllNames} ${normField} ${normSchools} ${normCodes} ${normPolicy}`,
          },
        };
      }),
    [discovery, latest, aptitudeChoiceKeys, tuitionPolicyByKey, codesByKey, primaryCodeByKey],
  );

  const matchesActivePills = useMemo(() => {
    return (c) => {
      if (stem && !fields[c.field].stem) return false;
      if (tuitionSupportOnly && !c.tuitionPolicy) return false;
      if (aptitudeOnly && !c.hasAptitude) return false;
      if (onlySelected && !selectedMajors.includes(c.key)) return false;
      return true;
    };
  }, [stem, tuitionSupportOnly, aptitudeOnly, onlySelected, selectedMajors]);

  // Smart Holland preset: fit >= 75%, auto-expand to >= 75 choices (floorFit 60%), soft cap 150 choices
  const hollandPreset = useMemo(() => {
    if (!latest?.scores) {
      return { groups: [], fieldIdSet: new Set(), choices: [], allSelected: false, supplemented: false };
    }
    const choicesByField = {};
    for (const c of choices) choicesByField[c.field] = (choicesByField[c.field] || 0) + 1;
    const rec = getRecommendedHollandFields(latest.scores, { choicesByField });
    const pickedGroups = rec.pickedFields.map((f) => ({
      key: f.id,
      name: f.name,
      fit: f.fit,
      choices: choices.filter((c) => c.field === f.id),
    }));
    const presetChoices = pickedGroups.flatMap((g) => g.choices);
    const allSelected =
      presetChoices.length > 0 && presetChoices.every((c) => selectedMajors.includes(c.key));
    return {
      groups: pickedGroups,
      fieldIdSet: new Set(rec.defaultFieldIds),
      choices: presetChoices,
      allSelected,
      supplemented: rec.supplemented,
    };
  }, [latest, choices, selectedMajors]);

  const orderedGroups = useMemo(
    () =>
      Object.entries(fields)
        .map(([key, value]) => {
          const groupChoices = sortMajorChoices(
            choices.filter((c) => c.field === key && matchesActivePills(c)),
            'schools',
          );
          const total = groupChoices.length;
          const exemptCount = groupChoices.filter((c) => c.tuitionPolicy?.isFullExempt).length;
          const reduceCount = groupChoices.filter((c) => c.tuitionPolicy && !c.tuitionPolicy.isFullExempt).length;
          const aptCount = groupChoices.filter((c) => c.hasAptitude).length;
          const majorityExempt = total > 0 && exemptCount * 2 > total;
          const majorityReduce = !majorityExempt && total > 0 && reduceCount * 2 > total;
          const majorityAptitude = total > 0 && aptCount * 2 > total;

          return {
            key,
            ...value,
            fit: fieldInterestFit(latest?.scores, key),
            color: groups[value.holland?.[0]]?.color || 'var(--ug-accent)',
            choices: groupChoices,
            majorityExempt,
            majorityReduce,
            majorityAptitude,
            hasAnyTuitionSupport: exemptCount + reduceCount > 0,
          };
        })
        .filter((g) => g.choices.length > 0)
        .sort((a, b) => (b.fit ?? -1) - (a.fit ?? -1) || a.name.localeCompare(b.name, 'vi')),
    [latest, choices, matchesActivePills],
  );

  const rawInitialField = params.get('field');
  const initialField = rawInitialField ? (LEGACY_FIELD_TO_MOET[rawInitialField] || rawInitialField) : '';
  const [activeFieldKey, setActiveFieldKey] = useState(initialField);
  const activeGroup = orderedGroups.find((g) => g.key === activeFieldKey) || orderedGroups[0] || null;

  const isSearching = search.trim().length > 0;
  const searchMatches = useMemo(() => {
    if (!isSearching) return [];
    const q = normalize(search.trim());
    const tokens = q.split(/\s+/).filter(Boolean);
    const activeRules = CAREER_SYNONYM_RULES.filter((rule) => queryTriggersRule(q, tokens, rule));

    const scored = [];
    for (const c of choices) {
      if (!matchesActivePills(c)) continue;
      const s = c._search;
      let rank = 0;

      if (s.normName === q) rank = 5;
      else if (s.normName.includes(q)) rank = 4;
      else if (s.normAllNames.includes(q) || s.normCodes.includes(q)) rank = 3;
      else if (activeRules.length > 0) {
        const matchedRule = activeRules.some((rule) => {
          if (rule.matchChoice && rule.matchChoice(c)) return true;
          return (rule.targets || []).some(
            (t) => s.normName.includes(t) || s.normAllNames.includes(t) || s.normField.includes(t),
          );
        });
        if (matchedRule) rank = 3;
      }

      if (rank === 0) {
        if (s.normField.includes(q) || s.normPolicy.includes(q)) rank = 2;
        else if (s.normSchools.includes(q)) rank = 1;
        else if (tokens.length > 1 && tokens.every((tok) => s.full.includes(tok))) rank = 1;
      }

      if (rank > 0) scored.push({ choice: c, rank });
    }

    const baseSorted = sortMajorChoices(
      scored.map((x) => x.choice),
      'schools',
    );
    const rankByKey = new Map(scored.map((x) => [x.choice.key, x.rank]));
    const orderByKey = new Map(baseSorted.map((c, idx) => [c.key, idx]));

    return baseSorted.sort(
      (a, b) => rankByKey.get(b.key) - rankByKey.get(a.key) || orderByKey.get(a.key) - orderByKey.get(b.key),
    );
  }, [choices, isSearching, search, matchesActivePills]);

  const selectedViewChoices = useMemo(() => {
    if (!onlySelected || isSearching) return [];
    return sortMajorChoices(choices.filter(matchesActivePills), 'schools');
  }, [onlySelected, isSearching, choices, matchesActivePills]);

  function toggle(key) {
    updateSelectedMajors(
      selectedMajors.includes(key) ? selectedMajors.filter((item) => item !== key) : [...selectedMajors, key],
    );
  }

  function resetAllFilters() {
    setSearch('');
    setStem(false);
    setTuitionSupportOnly(false);
    setAptitudeOnly(false);
    setOnlySelected(false);
  }

  const hasAnyFilter = stem || tuitionSupportOnly || aptitudeOnly || onlySelected || isSearching;
  const displayedChoices = isSearching
    ? searchMatches
    : onlySelected
      ? selectedViewChoices
      : activeGroup?.choices || [];

  const activeGroupSelectedCount = activeGroup
    ? activeGroup.choices.filter((c) => selectedMajors.includes(c.key)).length
    : 0;
  const activeGroupAllSelected = activeGroup
    ? activeGroupSelectedCount === activeGroup.choices.length && activeGroup.choices.length > 0
    : false;

  const activeSubGroups = useMemo(
    () => (activeGroup ? groupChoicesByMoetGroup(activeGroup.choices) : []),
    [activeGroup],
  );

  function isSubGroupOpen(code) {
    if (expandedGroups[code] !== undefined) return expandedGroups[code];
    return activeSubGroups.length === 1;
  }

  function toggleSubGroupOpen(code) {
    setExpandedGroups((prev) => ({
      ...prev,
      [code]: !(prev[code] !== undefined ? prev[code] : activeSubGroups.length === 1),
    }));
  }

  const allSubGroupsOpen =
    activeSubGroups.length > 0 && activeSubGroups.every((sg) => isSubGroupOpen(sg.code));

  function toggleAllSubGroups() {
    const nextOpen = !allSubGroupsOpen;
    setExpandedGroups((prev) => {
      const copy = { ...prev };
      for (const sg of activeSubGroups) copy[sg.code] = nextOpen;
      return copy;
    });
  }

  function renderMajorRow(choice, { showBreadcrumb = false } = {}) {
    const picked = selectedMajors.includes(choice.key);
    return (
      <div key={choice.key} className={`ug-major-row ${picked ? 'selected' : ''}`}>
        <button
          type="button"
          className="ug-major-row-main"
          aria-pressed={picked}
          onClick={() => toggle(choice.key)}
        >
          <span className={`ug-row-checkbox ${picked ? 'checked' : ''}`}>
            {picked && <Check size={12} />}
          </span>
          <span className="ug-major-row-text">
            <strong className="ug-major-row-title">
              <span>{choice.name}</span>
              {choice.hasAptitude && (
                <span className="ug-tag-apt" title="Đa số trường đào tạo ngành này có thi năng khiếu">
                  Thi NK
                </span>
              )}
              {choice.tuitionPolicy && (
                <span
                  className={`ug-tag-tuition ${choice.tuitionPolicy.isFullExempt ? 'full' : 'partial'}`}
                  title={choice.tuitionPolicy.detail}
                >
                  {choice.tuitionPolicy.badgeLabel}
                </span>
              )}
            </strong>
            <small className="ug-row-meta">
              {choice.primaryCode && (
                <>
                  <span className="ug-meta-code" title={`Mã ngành Bộ GD&ĐT: ${choice.primaryCode}`}>
                    Mã {choice.primaryCode}
                  </span>
                  <span className="ug-meta-dot">·</span>
                </>
              )}
              {showBreadcrumb && (
                <>
                  <span>
                    Lĩnh vực {choice.field} · {fields[choice.field].name}
                  </span>
                  <span className="ug-meta-dot">·</span>
                </>
              )}
              <span>{choice.schools.length} trường</span>
              {choice.highestThpt && (
                <>
                  <span className="ug-meta-dot">·</span>
                  <span
                    className="ug-cutoff-hint"
                    title={`Điểm chuẩn THPT 2026 cao nhất (${choice.highestThpt.universityId}): ${formatCutoff(choice.highestThpt.value)}/30`}
                  >
                    {formatCutoff(choice.highestThpt.value)}đ
                  </span>
                </>
              )}
            </small>
          </span>
        </button>
        <button
          type="button"
          className="icon-button ug-major-info-btn"
          aria-label={`Thông tin ngành ${choice.name}`}
          title="Tìm hiểu ngành"
          onClick={() => setGuideChoice(choice)}
        >
          <Info size={15} />
        </button>
      </div>
    );
  }

  function renderFieldRailItems({ closeDrawer = false } = {}) {
    return orderedGroups.map((g) => {
      const pickedCount = g.choices.filter((c) => selectedMajors.includes(c.key)).length;
      const allPicked = pickedCount === g.choices.length;
      const partial = pickedCount > 0 && !allPicked;
      const isFocused = !isSearching && !onlySelected && activeGroup?.key === g.key;
      const isRecommended = Boolean(latest) && hollandPreset.fieldIdSet.has(g.key);

      return (
        <div
          key={g.key}
          className={`ug-rail-item ${isFocused ? 'active' : ''} ${pickedCount > 0 ? 'has-selection' : ''}`}
        >
          <button
            type="button"
            className={`ug-rail-check ${allPicked ? 'checked' : partial ? 'partial' : ''}`}
            aria-label={`${allPicked ? 'Bỏ chọn' : 'Chọn'} cả lĩnh vực ${g.name}`}
            aria-pressed={allPicked}
            title={allPicked ? 'Bỏ chọn cả lĩnh vực' : 'Chọn cả lĩnh vực'}
            onClick={() => updateSelectedMajors(toggleMajorGroup(selectedMajors, g.choices))}
          >
            {allPicked ? <Check size={12} /> : partial ? <span className="ug-dash-dot" /> : null}
          </button>

          <button
            type="button"
            className="ug-rail-select"
            title={g.shortHint ? `Mã ${g.key} · ${g.shortHint}` : `Mã lĩnh vực ${g.key}`}
            onClick={() => {
              setSearch('');
              setOnlySelected(false);
              setActiveFieldKey(g.key);
              if (closeDrawer) setMobileDrawerOpen(false);
            }}
          >
            <span className="ug-rail-copy">
              <span className="ug-rail-title">{g.name}</span>
              <span className="ug-rail-sub">
                <span>Mã {g.key}</span>
                <span className="ug-meta-dot">·</span>
                <span>{g.choices.length} ngành</span>
                {g.stem && (
                  <>
                    <span className="ug-meta-dot">·</span>
                    <span className="ug-rail-tag tag-stem" title="Lĩnh vực STEM theo QĐ 29/2025/QĐ-TTg">
                      STEM
                    </span>
                  </>
                )}
                {g.majorityExempt && (
                  <>
                    <span className="ug-meta-dot">·</span>
                    <span className="ug-rail-tag tag-tuition" title="Đa số ngành thuộc diện miễn học phí của Nhà nước">
                      Miễn HP
                    </span>
                  </>
                )}
                {g.majorityReduce && (
                  <>
                    <span className="ug-meta-dot">·</span>
                    <span className="ug-rail-tag tag-reduce" title="Đa số ngành được giảm 70% học phí (NĐ 238/2025)">
                      Giảm 70%
                    </span>
                  </>
                )}
                {g.majorityAptitude && (
                  <>
                    <span className="ug-meta-dot">·</span>
                    <span className="ug-rail-tag tag-apt" title="Đa số ngành xét tổ hợp thi năng khiếu">
                      Thi NK
                    </span>
                  </>
                )}
                {pickedCount > 0 && (
                  <>
                    <span className="ug-meta-dot">·</span>
                    <span className="ug-rail-sub-picked">
                      chọn {pickedCount}/{g.choices.length}
                    </span>
                  </>
                )}
              </span>
            </span>
            {g.fit != null && (
              <span className={`ug-rail-fit ${isRecommended ? 'is-top' : ''}`}>
                {g.fit}%
              </span>
            )}
          </button>
        </div>
      );
    });
  }

  return (
    <div className="ug-choose-master">
      <PageTitle
        title="Chọn ngành"
        action={
          <div className="button-row">
            {selectedMajors.length > 0 && (
              <Button type="button" onClick={() => updateSelectedMajors([])}>
                <X size={14} /> Bỏ chọn ({selectedMajors.length})
              </Button>
            )}
            {hasScores && selectedMajors.length > 0 ? (
              <Link to="suggestions?mode=majors" className="button primary">
                Gợi ý trường ({selectedMajors.length}) <ArrowRight size={15} />
              </Link>
            ) : (
              <Link to="admission-scores" className="button primary">
                Tiếp: Nhập điểm {selectedMajors.length ? `(${selectedMajors.length})` : ''}{' '}
                <ArrowRight size={15} />
              </Link>
            )}
          </div>
        }
      />

      {/* Single flat toolbar: Smart career search + 4 high-signal filter pills */}
      <div className="ug-choose-toolbar">
        <div className="search-input ug-choose-search">
          <Search size={15} />
          <input
            aria-label="Tìm ngành"
            placeholder="Tìm theo tên ngành, mã ngành (7480101, 4801), nghề nghiệp hoặc trường…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              className="ug-search-clear"
              aria-label="Xóa từ khóa tìm kiếm"
              onClick={() => setSearch('')}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="ug-filter-pills" role="group" aria-label="Bộ lọc nhanh ngành học">
          <button
            type="button"
            className={`ug-filter-pill ${stem ? 'active' : ''}`}
            aria-pressed={stem}
            title="Nhóm ngành Khoa học – Công nghệ – Kỹ thuật – Toán (QĐ 29/2025/QĐ-TTg)"
            onClick={() => setStem((v) => !v)}
          >
            Chỉ STEM
          </button>

          <button
            type="button"
            className={`ug-filter-pill pill-tuition ${tuitionSupportOnly ? 'active' : ''}`}
            aria-pressed={tuitionSupportOnly}
            title="Sư phạm miễn HP + 3,63tr/th (NĐ 116 & NĐ 60/2025); Công an, Mác–Lênin miễn 100% HP & Nghệ thuật, CĐ kỹ thuật giảm 70% HP (NĐ 238/2025)"
            onClick={() => setTuitionSupportOnly((v) => !v)}
          >
            Miễn / Giảm HP
          </button>

          <button
            type="button"
            className={`ug-filter-pill pill-aptitude ${aptitudeOnly ? 'active' : ''}`}
            aria-pressed={aptitudeOnly}
            title="Ngành có tổ hợp thi năng khiếu (Khối V, H, M, T, N, S, R)"
            onClick={() => setAptitudeOnly((v) => !v)}
          >
            Có thi năng khiếu
          </button>

          <button
            type="button"
            className={`ug-filter-pill pill-selected ${onlySelected ? 'active' : ''}`}
            aria-pressed={onlySelected}
            title="Xem nhanh và rà soát các ngành bạn đã chọn"
            onClick={() => setOnlySelected((v) => !v)}
          >
            Đã chọn
            <span className="ug-filter-pill-count">{selectedMajors.length}</span>
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Compact Field Switcher (replaces tall 23-row rail on <= 900px) */}
      {!isSearching && !onlySelected && orderedGroups.length > 0 && (
        <div className="ug-mobile-field-bar" aria-label="Chọn nhanh lĩnh vực đào tạo">
          <div className="ug-mobile-field-top">
            <button
              type="button"
              className="ug-mobile-drawer-btn"
              aria-expanded={mobileDrawerOpen}
              onClick={() => setMobileDrawerOpen(true)}
            >
              <Layers size={15} />
              <span className="ug-mobile-drawer-copy">
                <strong>{activeGroup?.name || 'Chọn lĩnh vực'}</strong>
                <small>
                  Mã {activeGroup?.key}
                  {activeGroup?.fit != null ? ` · Hợp ${activeGroup.fit}%` : ''} · {orderedGroups.length} lĩnh vực
                </small>
              </span>
              <span className="ug-mobile-drawer-action">
                Đổi <ChevronDown size={14} />
              </span>
            </button>
            {latest && hollandPreset.choices.length > 0 && (
              <button
                type="button"
                className={`ug-mobile-top3-btn ${hollandPreset.allSelected ? 'active' : ''}`}
                aria-pressed={hollandPreset.allSelected}
                title={`Chọn nhanh ${hollandPreset.groups.length} lĩnh vực hợp ${latest.code} (${hollandPreset.choices.length} ngành): ưu tiên ≥ 75% và đảm bảo tối thiểu 75 ngành`}
                onClick={() => updateSelectedMajors(toggleMajorGroup(selectedMajors, hollandPreset.choices))}
              >
                {hollandPreset.allSelected ? <Check size={13} /> : <Sparkles size={13} />}
                <span>Hợp {latest.code} ({hollandPreset.groups.length})</span>
              </button>
            )}
          </div>

          <div className="ug-mobile-field-chips" role="tablist" aria-label="23 lĩnh vực Bộ GD&ĐT">
            {orderedGroups.map((g) => {
              const isFocused = activeGroup?.key === g.key;
              const pickedCount = g.choices.filter((c) => selectedMajors.includes(c.key)).length;
              const isRec = hollandPreset.fieldIdSet.has(g.key);
              return (
                <button
                  key={g.key}
                  type="button"
                  role="tab"
                  aria-selected={isFocused}
                  className={`ug-mobile-chip ${isFocused ? 'active' : ''} ${pickedCount > 0 ? 'has-selection' : ''}`}
                  onClick={() => setActiveFieldKey(g.key)}
                >
                  <span className="ug-mobile-chip-code">{g.key}</span>
                  <span>{g.name}</span>
                  {pickedCount > 0 ? (
                    <span className="ug-mobile-chip-badge">{pickedCount}</span>
                  ) : g.fit != null ? (
                    <span className={`ug-mobile-chip-fit ${isRec ? 'is-top' : ''}`}>{g.fit}%</span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Master-Detail Split Layout */}
      <div className="ug-split-picker">
        {/* Left (Desktop): Clean Sticky Scrollable 23-Field Rail */}
        <aside className="ug-group-rail" aria-label="Danh sách 23 lĩnh vực Bộ GD&ĐT">
          <div className="ug-rail-head-block">
            <div className="ug-rail-head">
              <span className="ug-rail-head-title">Lĩnh vực ({orderedGroups.length})</span>
              {latest && <span className="ug-rail-head-badge">Xếp theo {latest.code}</span>}
            </div>
            {latest && hollandPreset.choices.length > 0 && (
              <div className="ug-holland-preset-wrap">
                <button
                  type="button"
                  className={`ug-holland-preset-btn ${hollandPreset.allSelected ? 'active' : ''}`}
                  aria-pressed={hollandPreset.allSelected}
                  title={`Gợi ý ${hollandPreset.groups.length} lĩnh vực hợp ${latest.code} (${hollandPreset.choices.length} ngành — ưu tiên ≥ 75%, bù đủ ≥ 75 ngành, trần mềm 150 ngành): ${hollandPreset.groups.map((g) => `${g.name} (${g.fit}%)`).join(', ')}`}
                  onClick={() =>
                    updateSelectedMajors(toggleMajorGroup(selectedMajors, hollandPreset.choices))
                  }
                >
                  {hollandPreset.allSelected ? <Check size={13} /> : <Sparkles size={13} />}
                  {hollandPreset.allSelected
                    ? `Đã chọn ${hollandPreset.groups.length} lĩnh vực hợp ${latest.code}`
                    : `Chọn ${hollandPreset.groups.length} lĩnh vực hợp ${latest.code}`}
                </button>
              </div>
            )}
          </div>

          <div className="ug-rail-list">
            {renderFieldRailItems()}
            {orderedGroups.length === 0 && (
              <p className="ug-pane-sub" style={{ padding: '12px 10px' }}>
                Không có lĩnh vực khớp bộ lọc.
              </p>
            )}
          </div>
        </aside>

        {/* Right: Cấp 2 (4-digit MOET groups) -> collapsible Cấp 3 (7-digit majors), or flat search/selected */}
        <section className="ug-major-pane" aria-label="Danh sách nhóm ngành và ngành đào tạo">
          <div className="ug-pane-head">
            <div>
              <h2>
                {isSearching
                  ? `Kết quả cho “${search.trim()}” (${displayedChoices.length})`
                  : onlySelected
                    ? `Ngành đã chọn (${displayedChoices.length})`
                    : activeGroup?.name || 'Chọn lĩnh vực'}
              </h2>
              {!isSearching && !onlySelected && activeGroup && (
                <p className="ug-pane-sub">
                  Mã lĩnh vực {activeGroup.key} · {activeSubGroups.length} nhóm ngành · {activeGroup.choices.length} ngành
                  {activeGroup.stem && (
                    <>
                      {' · '}
                      <span className="ug-rail-tag tag-stem">STEM</span>
                    </>
                  )}
                  {activeGroup.majorityExempt && (
                    <>
                      {' · '}
                      <span className="ug-rail-tag tag-tuition">Miễn HP</span>
                    </>
                  )}
                  {activeGroup.majorityAptitude && (
                    <>
                      {' · '}
                      <span className="ug-rail-tag tag-apt">Thi NK</span>
                    </>
                  )}
                </p>
              )}
              {onlySelected && !isSearching && (
                <p className="ug-pane-sub">Bấm vào từng ngành để bỏ chọn hoặc xem chi tiết.</p>
              )}
            </div>

            <div className="ug-pane-head-actions">
              {onlySelected ? (
                <Button type="button" onClick={() => setOnlySelected(false)}>
                  Xem tất cả ngành
                </Button>
              ) : !isSearching && activeGroup ? (
                <>
                  {activeSubGroups.length > 1 && (
                    <Button type="button" onClick={toggleAllSubGroups}>
                      {allSubGroupsOpen ? 'Thu gọn tất cả' : 'Mở rộng tất cả'}
                    </Button>
                  )}
                  <Button
                    type="button"
                    className={activeGroupAllSelected ? 'selected-button' : ''}
                    aria-pressed={activeGroupAllSelected}
                    onClick={() => updateSelectedMajors(toggleMajorGroup(selectedMajors, activeGroup.choices))}
                  >
                    {activeGroupAllSelected ? (
                      <>
                        <Check size={14} /> Đã chọn cả lĩnh vực
                      </>
                    ) : (
                      `Chọn cả lĩnh vực (${activeGroup.choices.length})`
                    )}
                  </Button>
                </>
              ) : null}
            </div>
          </div>

          {displayedChoices.length > 0 ? (
            isSearching || onlySelected ? (
              <div className="ug-major-list">
                {displayedChoices.map((choice) => renderMajorRow(choice, { showBreadcrumb: true }))}
              </div>
            ) : (
              <div className="ug-moet-group-list">
                {activeSubGroups.map((sg) => {
                  const open = isSubGroupOpen(sg.code);
                  const pickedInSg = sg.choices.filter((c) => selectedMajors.includes(c.key)).length;
                  const allInSg = pickedInSg === sg.choices.length && sg.choices.length > 0;
                  const partialInSg = pickedInSg > 0 && !allInSg;
                  const sgTotal = sg.choices.length;
                  const sgExempt = sgTotal > 0 && sg.choices.filter((c) => c.tuitionPolicy?.isFullExempt).length * 2 > sgTotal;
                  const sgReduce = !sgExempt && sgTotal > 0 && sg.choices.filter((c) => c.tuitionPolicy && !c.tuitionPolicy.isFullExempt).length * 2 > sgTotal;
                  const sgApt = sgTotal > 0 && sg.choices.filter((c) => c.hasAptitude).length * 2 > sgTotal;

                  return (
                    <div
                      key={sg.code}
                      className={`ug-moet-group-card ${open ? 'is-open' : ''} ${pickedInSg > 0 ? 'has-selection' : ''}`}
                    >
                      <div className="ug-moet-group-head">
                        <button
                          type="button"
                          className={`ug-rail-check ${allInSg ? 'checked' : partialInSg ? 'partial' : ''}`}
                          aria-label={`${allInSg ? 'Bỏ chọn' : 'Chọn'} cả nhóm ${sg.code} ${sg.name}`}
                          aria-pressed={allInSg}
                          title={allInSg ? 'Bỏ chọn cả nhóm ngành' : 'Chọn cả nhóm ngành'}
                          onClick={() => updateSelectedMajors(toggleMajorGroup(selectedMajors, sg.choices))}
                        >
                          {allInSg ? <Check size={12} /> : partialInSg ? <span className="ug-dash-dot" /> : null}
                        </button>

                        <button
                          type="button"
                          className="ug-moet-group-toggle"
                          aria-expanded={open}
                          onClick={() => toggleSubGroupOpen(sg.code)}
                        >
                          <span className="ug-moet-group-main">
                            <strong className="ug-moet-group-name">{sg.name}</strong>
                            <small className="ug-moet-group-meta">
                              <span className="ug-meta-code">Nhóm ngành {sg.code}</span>
                              <span className="ug-meta-dot">·</span>
                              <span>{sg.choices.length} ngành</span>
                              {sgExempt && (
                                <>
                                  <span className="ug-meta-dot">·</span>
                                  <span className="ug-rail-tag tag-tuition">Miễn HP</span>
                                </>
                              )}
                              {sgReduce && (
                                <>
                                  <span className="ug-meta-dot">·</span>
                                  <span className="ug-rail-tag tag-reduce">Giảm 70%</span>
                                </>
                              )}
                              {sgApt && (
                                <>
                                  <span className="ug-meta-dot">·</span>
                                  <span className="ug-rail-tag tag-apt">Thi NK</span>
                                </>
                              )}
                              {pickedInSg > 0 && (
                                <>
                                  <span className="ug-meta-dot">·</span>
                                  <span className="ug-moet-group-picked">
                                    đã chọn {pickedInSg}/{sg.choices.length}
                                  </span>
                                </>
                              )}
                            </small>
                          </span>
                          <span
                            className={`ug-moet-chevron-btn ${open ? 'open' : ''}`}
                            aria-hidden="true"
                          >
                            <ChevronDown size={16} />
                          </span>
                        </button>
                      </div>

                      {open && (
                        <div className="ug-moet-group-body">
                          <div className="ug-major-list">
                            {sg.choices.map((choice) => renderMajorRow(choice, { showBreadcrumb: false }))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            <Empty
              title={onlySelected && selectedMajors.length === 0 ? 'Chưa có ngành nào được chọn' : 'Không tìm thấy ngành phù hợp'}
              action={
                hasAnyFilter && (
                  <Button type="button" className="ug-empty-reset" onClick={resetAllFilters}>
                    Xóa bộ lọc
                  </Button>
                )
              }
            >
              {onlySelected && selectedMajors.length === 0
                ? 'Chọn một vài ngành hoặc bấm chọn nhanh theo nhóm Holland ở cột trái.'
                : 'Thử từ khóa nghề nghiệp khác (VD: AI, bác sĩ, luật sư, ô tô) hoặc tắt bớt bộ lọc.'}
            </Empty>
          )}
        </section>
      </div>

      {/* Mobile/Tablet Bottom Sheet Drawer for all 23 MOET fields */}
      {mobileDrawerOpen && (
        <div
          className="ug-sheet-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Chọn lĩnh vực đào tạo"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileDrawerOpen(false);
          }}
        >
          <div className="ug-sheet-panel">
            <div className="ug-sheet-head">
              <div>
                <strong>23 lĩnh vực đào tạo Bộ GD&ĐT</strong>
                {latest && <small>Đang xếp theo độ hợp mã {latest.code}</small>}
              </div>
              <button
                type="button"
                className="icon-button"
                aria-label="Đóng danh sách lĩnh vực"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <div className="ug-sheet-body">
              <div className="ug-rail-list">{renderFieldRailItems({ closeDrawer: true })}</div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Bar so users don't scroll back up to continue */}
      {selectedMajors.length > 0 && (
        <div className="ug-mobile-sticky-cta" role="region" aria-label="Tiếp tục với ngành đã chọn">
          <button
            type="button"
            className="ug-mobile-cta-count"
            onClick={() => setOnlySelected((v) => !v)}
          >
            <strong>{selectedMajors.length} ngành</strong>
            <span>{onlySelected ? 'Xem tất cả' : 'Xem đã chọn'}</span>
          </button>
          {hasScores ? (
            <Link to="suggestions?mode=majors" className="button primary">
              Gợi ý trường <ArrowRight size={15} />
            </Link>
          ) : (
            <Link to="admission-scores" className="button primary">
              Tiếp: Nhập điểm <ArrowRight size={15} />
            </Link>
          )}
        </div>
      )}

      {guideChoice && (
        <MajorGuide
          key={guideChoice.key}
          choice={guideChoice}
          catalog={catalog}
          selected={selectedMajors.includes(guideChoice.key)}
          onToggle={() => toggle(guideChoice.key)}
          onClose={() => setGuideChoice(null)}
        />
      )}
    </div>
  );
}
