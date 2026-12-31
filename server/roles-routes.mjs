import { randomBytes, scrypt as scryptCallback } from 'node:crypto';
import { promisify } from 'node:util';
import { z } from 'zod';
import { query, pool, parseJson } from './db.mjs';
import { combinationScores, fields } from '../shared/domain.mjs';
import {
  applyCutoffPatchToMajor,
  generateJoinCode,
  normalizeCombinationsInput,
  parseBatchCutoffInput,
} from '../shared/roles-demo.mjs';
import { CURATED_EXAM_MATERIALS } from '../data/exam-materials.mjs';

const scrypt = promisify(scryptCallback);
const fail = (status, message) => Object.assign(new Error(message), { status });

async function hashPassword(password) {
  const salt = randomBytes(16).toString('hex');
  return `${salt}:${(await scrypt(password, salt, 64)).toString('hex')}`;
}

export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    const role = req.user?.role || 'student';
    if (!allowedRoles.includes(role)) {
      return next(fail(403, 'Tài khoản của bạn không có quyền truy cập khu vực này.'));
    }
    return next();
  };
}

async function logAudit(actorId, action, target, summary) {
  try {
    await query(
      'INSERT INTO audit_logs (actor_id, action, target, summary) VALUES (?, ?, ?, ?)',
      [actorId, action, String(target || '').slice(0, 120), String(summary || '').slice(0, 300)],
    );
  } catch {
    // Non-blocking audit logging
  }
}

export function registerPublicSettingsRoutes(app) {
  app.get('/api/settings/milestones', async (req, res) => {
    const rows = await query('SELECT data, updated_at FROM system_settings WHERE setting_key=?', ['milestones']);
    if (!rows.length) return res.json({ milestones: null, updatedAt: null });
    return res.json({ milestones: parseJson(rows[0].data), updatedAt: rows[0].updated_at });
  });
  app.get('/api/settings/custom-news', async (req, res) => {
    const rows = await query('SELECT data FROM system_settings WHERE setting_key=?', ['custom_news']);
    return res.json(rows.length ? parseJson(rows[0].data) : []);
  });
}

export function registerRoleRoutes(app) {
  // =========================================================================
  // 1. STUDENT: Classroom Join/Leave, Counselor Notes, 2-way Q&A, Appointments
  // =========================================================================
  app.get('/api/me/counselor-notes', async (req, res) => {
    const rows = await query(
      `SELECT n.id, n.status, n.content, n.created_at AS createdAt, u.name AS counselorName, u.school AS counselorSchool
       FROM counselor_notes n JOIN users u ON u.id = n.counselor_id
       WHERE n.student_id = ? ORDER BY n.created_at DESC, n.id DESC LIMIT 20`,
      [req.user.id],
    );
    res.json(rows);
  });

  app.get('/api/student/classroom', async (req, res) => {
    const memberships = await query(
      `SELECT c.id, c.name, c.school_name AS schoolName, c.academic_year AS academicYear, c.join_code AS joinCode, c.is_open AS isOpen,
              c.counselor_id AS counselorId, u.name AS counselorName, u.email AS counselorEmail, m.joined_at AS joinedAt
       FROM classroom_members m
       JOIN classrooms c ON c.id = m.classroom_id
       JOIN users u ON u.id = c.counselor_id
       WHERE m.student_id = ? ORDER BY m.joined_at DESC LIMIT 1`,
      [req.user.id],
    );
    if (!memberships.length) {
      return res.json({ classroom: null, messages: [], appointments: [], announcements: [] });
    }
    const cls = memberships[0];
    const [messages, appointments, announcements, customExams] = await Promise.all([
      query(
        `SELECT m.id, m.classroom_id AS classroomId, m.student_id AS studentId, m.sender_role AS senderRole,
                u.name AS senderName, m.content, m.is_read AS isRead, m.created_at AS createdAt
         FROM counselor_messages m JOIN users u ON u.id = m.sender_id
         WHERE m.classroom_id = ? AND m.student_id = ? ORDER BY m.created_at ASC, m.id ASC LIMIT 100`,
        [cls.id, req.user.id],
      ),
      query(
        `SELECT id, classroom_id AS classroomId, scheduled_at AS scheduledAt, mode, topic, status,
                counselor_note AS counselorNote, created_at AS createdAt
         FROM counselor_appointments WHERE classroom_id = ? AND student_id = ? ORDER BY created_at DESC LIMIT 20`,
        [cls.id, req.user.id],
      ),
      query(
        `SELECT a.id, a.title, a.content, a.created_at AS createdAt, u.name AS counselorName
         FROM classroom_announcements a JOIN users u ON u.id = a.counselor_id
         WHERE a.classroom_id = ? ORDER BY a.created_at DESC LIMIT 20`,
        [cls.id],
      ),
      query(
        `SELECT e.id, e.classroom_id AS classroomId, e.title, e.subject, e.exam_type AS examType, e.year,
                e.source_label AS sourceLabel, e.url, e.description, e.created_at AS createdAt, u.name AS createdBy
         FROM exam_materials e JOIN users u ON u.id = e.counselor_id
         WHERE e.counselor_id = ? AND (e.classroom_id IS NULL OR e.classroom_id = ?)
         ORDER BY e.year DESC, e.created_at DESC LIMIT 60`,
        [cls.counselorId, cls.id],
      ),
    ]);
    const examMaterials = [
      ...customExams.map((e) => ({ ...e, className: e.classroomId ? cls.name : 'Toàn khối 12', isSystem: false })),
      ...CURATED_EXAM_MATERIALS,
    ];
    res.json({ classroom: cls, messages, appointments, announcements, examMaterials });
  });

  app.post('/api/student/classroom/join', async (req, res) => {
    const { joinCode } = z.object({ joinCode: z.string().trim().min(3).max(20) }).parse(req.body);
    const normalized = joinCode.toUpperCase();
    const [cls] = await query('SELECT * FROM classrooms WHERE UPPER(join_code) = ?', [normalized]);
    if (!cls) throw fail(404, `Không tìm thấy lớp nào có mã "${normalized}".`);
    if (!cls.is_open) throw fail(403, 'Lớp học này hiện đã khóa mã tham gia. Liên hệ thầy/cô cố vấn để mở lại.');
    await query('INSERT IGNORE INTO classroom_members (classroom_id, student_id) VALUES (?, ?)', [cls.id, req.user.id]);
    res.status(201).json({ ok: true, classroomId: cls.id, name: cls.name, joinCode: cls.join_code });
  });

  app.post('/api/student/classroom/leave', async (req, res) => {
    await query('DELETE FROM classroom_members WHERE student_id = ?', [req.user.id]);
    res.json({ ok: true });
  });

  app.post('/api/student/messages', async (req, res) => {
    const { content } = z.object({ content: z.string().trim().min(1).max(1500) }).parse(req.body);
    const [mem] = await query('SELECT classroom_id FROM classroom_members WHERE student_id = ? LIMIT 1', [req.user.id]);
    if (!mem) throw fail(400, 'Bạn cần tham gia lớp bằng mã lớp trước khi nhắn tin cho cố vấn.');
    const ins = await query(
      "INSERT INTO counselor_messages (classroom_id, student_id, sender_id, sender_role, content, is_read) VALUES (?, ?, ?, 'student', ?, FALSE)",
      [mem.classroom_id, req.user.id, req.user.id, content],
    );
    res.status(201).json({ id: ins.insertId, classroomId: mem.classroom_id, studentId: req.user.id, senderRole: 'student', senderName: req.user.name, content, isRead: false, createdAt: new Date().toISOString() });
  });

  app.post('/api/student/appointments', async (req, res) => {
    const body = z.object({
      scheduledAt: z.string().trim().min(6).max(32),
      mode: z.enum(['online', 'in-person']),
      topic: z.string().trim().min(4).max(240),
    }).parse(req.body);
    const [mem] = await query(
      `SELECT m.classroom_id, c.counselor_id FROM classroom_members m JOIN classrooms c ON c.id = m.classroom_id WHERE m.student_id = ? LIMIT 1`,
      [req.user.id],
    );
    if (!mem) throw fail(400, 'Bạn cần tham gia lớp bằng mã lớp trước khi đặt lịch hẹn tư vấn.');
    const ins = await query(
      `INSERT INTO counselor_appointments (classroom_id, student_id, counselor_id, scheduled_at, mode, topic, status)
       VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
      [mem.classroom_id, req.user.id, mem.counselor_id, body.scheduledAt, body.mode, body.topic],
    );
    res.status(201).json({ id: ins.insertId, ...body, status: 'pending', counselorNote: '', createdAt: new Date().toISOString() });
  });

  // =========================================================================
  // 2. COUNSELOR: Classrooms & Join Codes, Cohort Roster, 2-way Q&A, Appts
  // =========================================================================
  app.get('/api/counselor/classrooms', requireRole('counselor', 'admin'), async (req, res) => {
    const rows = await query(
      `SELECT c.id, c.name, c.school_name AS schoolName, c.academic_year AS academicYear, c.join_code AS joinCode,
              c.is_open AS isOpen, c.created_at AS createdAt,
              (SELECT COUNT(*) FROM classroom_members m WHERE m.classroom_id = c.id) AS memberCount
       FROM classrooms c WHERE c.counselor_id = ? ORDER BY c.created_at DESC`,
      [req.user.id],
    );
    res.json(rows.map((r) => ({ ...r, isOpen: Boolean(r.isOpen), memberCount: Number(r.memberCount) })));
  });

  app.post('/api/counselor/classrooms', requireRole('counselor', 'admin'), async (req, res) => {
    const body = z.object({
      name: z.string().trim().min(2).max(100),
      schoolName: z.string().trim().max(120).optional(),
      academicYear: z.string().trim().max(20).optional().default('2026-2027'),
    }).parse(req.body);
    const joinCode = generateJoinCode('UG');
    const school = body.schoolName || req.user.school || 'Trường THPT';
    const ins = await query(
      'INSERT INTO classrooms (counselor_id, name, school_name, academic_year, join_code, is_open) VALUES (?, ?, ?, ?, ?, TRUE)',
      [req.user.id, body.name, school, body.academicYear, joinCode],
    );
    res.status(201).json({ id: ins.insertId, name: body.name, schoolName: school, academicYear: body.academicYear, joinCode, isOpen: true, memberCount: 0 });
  });

  app.put('/api/counselor/classrooms/:id', requireRole('counselor', 'admin'), async (req, res) => {
    const id = Number(req.params.id);
    const body = z.object({ name: z.string().trim().min(2).max(100).optional(), isOpen: z.boolean().optional() }).parse(req.body);
    const [cls] = await query('SELECT * FROM classrooms WHERE id = ? AND counselor_id = ?', [id, req.user.id]);
    if (!cls) throw fail(404, 'Không tìm thấy lớp học này.');
    await query('UPDATE classrooms SET name = ?, is_open = ? WHERE id = ?', [body.name ?? cls.name, body.isOpen ?? cls.is_open, id]);
    res.json({ ok: true, id, name: body.name ?? cls.name, isOpen: Boolean(body.isOpen ?? cls.is_open) });
  });

  app.delete('/api/counselor/classrooms/:id/members/:studentId', requireRole('counselor', 'admin'), async (req, res) => {
    const id = Number(req.params.id);
    const studentId = Number(req.params.studentId);
    const [cls] = await query('SELECT id FROM classrooms WHERE id = ? AND counselor_id = ?', [id, req.user.id]);
    if (!cls) throw fail(404, 'Không tìm thấy lớp học này.');
    await query('DELETE FROM classroom_members WHERE classroom_id = ? AND student_id = ?', [id, studentId]);
    res.json({ ok: true });
  });

  app.get('/api/counselor/overview', requireRole('counselor', 'admin'), async (req, res) => {
    const classrooms = await query(
      `SELECT id, name, school_name AS schoolName, academic_year AS academicYear, join_code AS joinCode, is_open AS isOpen
       FROM classrooms WHERE counselor_id = ? ORDER BY created_at DESC`,
      [req.user.id],
    );
    if (!classrooms.length) {
      return res.json({ classrooms: [], students: [], messages: [], appointments: [], announcements: [] });
    }
    const classIds = classrooms.map((c) => c.id);
    const cPh = classIds.map(() => '?').join(',');
    const memberRows = await query(
      `SELECT m.classroom_id AS classroomId, c.name AS className, u.id, u.name, u.email, u.school, u.grade
       FROM classroom_members m
       JOIN classrooms c ON c.id = m.classroom_id
       JOIN users u ON u.id = m.student_id
       WHERE m.classroom_id IN (${cPh}) ORDER BY u.name`,
      classIds,
    );

    let students = [];
    if (memberRows.length) {
      const sIds = [...new Set(memberRows.map((m) => m.id))];
      const sPh = sIds.map(() => '?').join(',');
      const [resultRows, scoreRows, wishRows, noteRows, majorRows] = await Promise.all([
        query(`SELECT user_id, code, scores FROM results WHERE user_id IN (${sPh}) ORDER BY id DESC`, sIds),
        query(`SELECT user_id, subjects, dgnl FROM scores WHERE user_id IN (${sPh})`, sIds),
        query(`SELECT user_id, major_id, position, note FROM wishes WHERE user_id IN (${sPh}) ORDER BY position`, sIds),
        query(
          `SELECT n.id, n.student_id, n.status, n.content, n.created_at AS createdAt, u.name AS counselorName, u.school AS counselorSchool
           FROM counselor_notes n JOIN users u ON u.id = n.counselor_id WHERE n.student_id IN (${sPh}) ORDER BY n.created_at DESC`,
          sIds,
        ),
        query('SELECT id, data FROM majors'),
      ]);
      const majorMap = new Map(majorRows.map((r) => [r.id, parseJson(r.data)]));
      const resMap = new Map();
      for (const r of resultRows) if (!resMap.has(r.user_id)) resMap.set(r.user_id, r);
      const scoreMap = new Map(scoreRows.map((s) => [s.user_id, s]));
      const wishMap = new Map();
      for (const w of wishRows) {
        const arr = wishMap.get(w.user_id) || [];
        const m = majorMap.get(w.major_id);
        arr.push({ majorId: w.major_id, name: m?.name || w.major_id, universityId: m?.universityId || '', field: m?.field || '', note: w.note || '' });
        wishMap.set(w.user_id, arr);
      }
      const noteMap = new Map();
      for (const n of noteRows) {
        const arr = noteMap.get(n.student_id) || [];
        arr.push(n);
        noteMap.set(n.student_id, arr);
      }
      students = memberRows.map((st) => {
        const rr = resMap.get(st.id);
        const sc = scoreMap.get(st.id);
        const combos = combinationScores(sc ? parseJson(sc.subjects) : {});
        const best = combos[0] || null;
        const wishes = wishMap.get(st.id) || [];
        const notes = noteMap.get(st.id) || [];
        const hollandCode = rr?.code || '';
        return {
          ...st,
          hollandCode,
          hollandScores: rr ? parseJson(rr.scores) : null,
          bestThpt: best ? best.total : null,
          bestCombo: best ? best.code : '',
          dgnl: sc?.dgnl == null ? null : Number(sc.dgnl),
          wishes,
          notes,
          reviewStatus: notes[0]?.status || (hollandCode && wishes.length ? 'pending' : 'need_attention'),
        };
      });
    }

    const [messages, appointments, announcements] = await Promise.all([
      query(
        `SELECT m.id, m.classroom_id AS classroomId, m.student_id AS studentId, m.sender_role AS senderRole,
                u.name AS senderName, m.content, m.is_read AS isRead, m.created_at AS createdAt
         FROM counselor_messages m JOIN users u ON u.id = m.sender_id
         WHERE m.classroom_id IN (${cPh}) ORDER BY m.created_at ASC, m.id ASC LIMIT 300`,
        classIds,
      ),
      query(
        `SELECT a.id, a.classroom_id AS classroomId, a.student_id AS studentId, u.name AS studentName,
                c.name AS className, a.scheduled_at AS scheduledAt, a.mode, a.topic, a.status,
                a.counselor_note AS counselorNote, a.created_at AS createdAt
         FROM counselor_appointments a JOIN users u ON u.id = a.student_id JOIN classrooms c ON c.id = a.classroom_id
         WHERE a.counselor_id = ? ORDER BY a.created_at DESC LIMIT 100`,
        [req.user.id],
      ),
      query(
        `SELECT a.id, a.classroom_id AS classroomId, c.name AS className, a.title, a.content, a.created_at AS createdAt, u.name AS counselorName
         FROM classroom_announcements a JOIN classrooms c ON c.id = a.classroom_id JOIN users u ON u.id = a.counselor_id
         WHERE a.counselor_id = ? ORDER BY a.created_at DESC LIMIT 50`,
        [req.user.id],
      ),
    ]);

    res.json({ classrooms, students, messages, appointments, announcements });
  });

  app.post('/api/counselor/students/:id/notes', requireRole('counselor', 'admin'), async (req, res) => {
    const studentId = Number(req.params.id);
    const body = z.object({
      status: z.enum(['need_attention', 'reviewed', 'approved']),
      content: z.string().trim().min(2).max(1500),
    }).parse(req.body);
    const [inClass] = await query(
      `SELECT m.student_id FROM classroom_members m JOIN classrooms c ON c.id = m.classroom_id WHERE m.student_id = ? AND c.counselor_id = ? LIMIT 1`,
      [studentId, req.user.id],
    );
    if (!inClass && req.user.role !== 'admin') throw fail(403, 'Học sinh này chưa tham gia lớp của bạn.');
    const inserted = await query(
      'INSERT INTO counselor_notes (student_id, counselor_id, status, content) VALUES (?, ?, ?, ?)',
      [studentId, req.user.id, body.status, body.content],
    );
    const [created] = await query(
      `SELECT n.id, n.status, n.content, n.created_at AS createdAt, u.name AS counselorName, u.school AS counselorSchool
       FROM counselor_notes n JOIN users u ON u.id = n.counselor_id WHERE n.id=?`,
      [inserted.insertId],
    );
    res.status(201).json(created);
  });

  app.post('/api/counselor/messages', requireRole('counselor', 'admin'), async (req, res) => {
    const body = z.object({ classroomId: z.number().int().positive(), studentId: z.number().int().positive(), content: z.string().trim().min(1).max(1500) }).parse(req.body);
    const [cls] = await query('SELECT id FROM classrooms WHERE id = ? AND counselor_id = ?', [body.classroomId, req.user.id]);
    if (!cls) throw fail(403, 'Bạn không quản lý lớp học này.');
    await query("UPDATE counselor_messages SET is_read = TRUE WHERE classroom_id = ? AND student_id = ? AND sender_role = 'student'", [body.classroomId, body.studentId]);
    const ins = await query(
      "INSERT INTO counselor_messages (classroom_id, student_id, sender_id, sender_role, content, is_read) VALUES (?, ?, ?, 'counselor', ?, TRUE)",
      [body.classroomId, body.studentId, req.user.id, body.content],
    );
    res.status(201).json({ id: ins.insertId, classroomId: body.classroomId, studentId: body.studentId, senderRole: 'counselor', senderName: req.user.name, content: body.content, isRead: true, createdAt: new Date().toISOString() });
  });

  app.put('/api/counselor/appointments/:id', requireRole('counselor', 'admin'), async (req, res) => {
    const id = Number(req.params.id);
    const body = z.object({
      status: z.enum(['pending', 'confirmed', 'completed', 'cancelled']),
      counselorNote: z.string().trim().max(500).optional().default(''),
    }).parse(req.body);
    const result = await query(
      'UPDATE counselor_appointments SET status = ?, counselor_note = ? WHERE id = ? AND counselor_id = ?',
      [body.status, body.counselorNote, id, req.user.id],
    );
    if (!result.affectedRows) throw fail(404, 'Không tìm thấy lịch hẹn này.');
    res.json({ ok: true, id, ...body });
  });

  app.post('/api/counselor/announcements', requireRole('counselor', 'admin'), async (req, res) => {
    const body = z.object({
      classroomId: z.number().int().positive(),
      title: z.string().trim().min(3).max(160),
      content: z.string().trim().min(3).max(2000),
    }).parse(req.body);
    const [cls] = await query('SELECT id, name FROM classrooms WHERE id = ? AND counselor_id = ?', [body.classroomId, req.user.id]);
    if (!cls) throw fail(403, 'Bạn không quản lý lớp học này.');
    const ins = await query(
      'INSERT INTO classroom_announcements (classroom_id, counselor_id, title, content) VALUES (?, ?, ?, ?)',
      [body.classroomId, req.user.id, body.title, body.content],
    );
    res.status(201).json({ id: ins.insertId, classroomId: body.classroomId, className: cls.name, title: body.title, content: body.content, counselorName: req.user.name, createdAt: new Date().toISOString() });
  });

  app.delete('/api/counselor/announcements/:id', requireRole('counselor', 'admin'), async (req, res) => {
    await query('DELETE FROM classroom_announcements WHERE id = ? AND counselor_id = ?', [Number(req.params.id), req.user.id]);
    res.json({ ok: true });
  });

  // Counselor Exam Materials Library (Curated + Custom)
  app.get('/api/counselor/exam-materials', requireRole('counselor', 'admin'), async (req, res) => {
    const custom = await query(
      `SELECT e.id, e.classroom_id AS classroomId, c.name AS className, e.title, e.subject, e.exam_type AS examType,
              e.year, e.source_label AS sourceLabel, e.url, e.description, e.created_at AS createdAt, u.name AS createdBy
       FROM exam_materials e
       LEFT JOIN classrooms c ON c.id = e.classroom_id
       JOIN users u ON u.id = e.counselor_id
       WHERE e.counselor_id = ?
       ORDER BY e.year DESC, e.created_at DESC LIMIT 100`,
      [req.user.id],
    );
    res.json([
      ...custom.map((item) => ({ ...item, className: item.className || 'Toàn khối 12', isSystem: false })),
      ...CURATED_EXAM_MATERIALS,
    ]);
  });

  app.post('/api/counselor/exam-materials', requireRole('counselor', 'admin'), async (req, res) => {
    const body = z.object({
      title: z.string().trim().min(3).max(200),
      subject: z.string().trim().min(2).max(32),
      examType: z.enum(['official', 'reference', 'mock', 'guide']).default('mock'),
      year: z.number().int().min(2018).max(2030).default(2026),
      sourceLabel: z.string().trim().max(120).optional().default(''),
      url: z.string().trim().max(500).optional().default(''),
      description: z.string().trim().max(1000).optional().default(''),
      classroomId: z.union([z.number().int().positive(), z.null()]).optional().default(null),
    }).parse(req.body);
    if (body.url && !/^https?:\/\//i.test(body.url)) throw fail(400, 'Liên kết tài liệu phải bắt đầu bằng http:// hoặc https://.');
    let className = 'Toàn khối 12';
    if (body.classroomId) {
      const [cls] = await query('SELECT name FROM classrooms WHERE id = ? AND counselor_id = ?', [body.classroomId, req.user.id]);
      if (!cls) throw fail(403, 'Bạn không quản lý lớp học này.');
      className = cls.name;
    }
    const ins = await query(
      `INSERT INTO exam_materials (counselor_id, classroom_id, title, subject, exam_type, year, source_label, url, description)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, body.classroomId, body.title, body.subject, body.examType, body.year, body.sourceLabel || 'Tài liệu cố vấn', body.url, body.description],
    );
    res.status(201).json({
      id: ins.insertId,
      ...body,
      sourceLabel: body.sourceLabel || 'Tài liệu cố vấn',
      className,
      createdBy: req.user.name,
      isSystem: false,
      createdAt: new Date().toISOString(),
    });
  });

  app.delete('/api/counselor/exam-materials/:id', requireRole('counselor', 'admin'), async (req, res) => {
    await query('DELETE FROM exam_materials WHERE id = ? AND counselor_id = ?', [Number(req.params.id), req.user.id]);
    res.json({ ok: true });
  });

  // =========================================================================
  // 3. ADMIN: Full CRUD Universities, Majors/Cutoffs/Combos, News, Users, Logs
  // =========================================================================
  app.get('/api/admin/overview', requireRole('admin'), async (req, res) => {
    const [userCounts, majorCount, uniCount, wishCount, resultCount, classCount, recentLogs] = await Promise.all([
      query('SELECT role, COUNT(*) AS cnt FROM users GROUP BY role'),
      query('SELECT COUNT(*) AS cnt FROM majors'),
      query('SELECT COUNT(*) AS cnt FROM universities'),
      query('SELECT COUNT(*) AS cnt FROM wishes'),
      query('SELECT COUNT(*) AS cnt FROM results'),
      query('SELECT COUNT(*) AS cnt FROM classrooms'),
      query(
        `SELECT l.id, l.action, l.target, l.summary, l.created_at AS createdAt, u.name AS actorName
         FROM audit_logs l LEFT JOIN users u ON u.id = l.actor_id ORDER BY l.created_at DESC, l.id DESC LIMIT 50`,
      ),
    ]);
    const roleMap = { student: 0, counselor: 0, admin: 0 };
    for (const row of userCounts) roleMap[row.role || 'student'] = Number(row.cnt);
    res.json({
      usersByRole: roleMap,
      totalUsers: roleMap.student + roleMap.counselor + roleMap.admin,
      totalUniversities: Number(uniCount[0]?.cnt || 0),
      totalMajors: Number(majorCount[0]?.cnt || 0),
      totalWishes: Number(wishCount[0]?.cnt || 0),
      totalResults: Number(resultCount[0]?.cnt || 0),
      totalClassrooms: Number(classCount[0]?.cnt || 0),
      auditLogs: recentLogs,
    });
  });

  // Universities CRUD
  const uniSchema = z.object({
    id: z.string().trim().min(2).max(20).regex(/^[A-Z0-9_-]+$/i),
    name: z.string().trim().min(3).max(160),
    code: z.string().trim().max(20).optional(),
    province: z.string().trim().min(2).max(80).default('TP. Hồ Chí Minh'),
    institutionType: z.enum(['public', 'private']).default('public'),
    educationLevel: z.enum(['university', 'college']).default('university'),
    description: z.string().trim().max(600).optional().default(''),
    website: z.string().trim().max(300).optional().default(''),
  });

  app.post('/api/admin/universities', requireRole('admin'), async (req, res) => {
    const body = uniSchema.parse(req.body);
    const id = body.id.toUpperCase();
    const record = { ...body, id, code: body.code || id };
    const [existing] = await query('SELECT id FROM universities WHERE id = ?', [id]);
    if (existing) throw fail(409, `Mã trường "${id}" đã tồn tại.`);
    await query('INSERT INTO universities (id, data) VALUES (?, ?)', [id, JSON.stringify(record)]);
    await logAudit(req.user.id, 'CREATE_UNIVERSITY', id, `Thêm trường ${record.name} (${record.province}).`);
    res.status(201).json(record);
  });

  app.put('/api/admin/universities/:id', requireRole('admin'), async (req, res) => {
    const id = String(req.params.id).trim().toUpperCase();
    const [row] = await query('SELECT data FROM universities WHERE id = ?', [id]);
    if (!row) throw fail(404, 'Không tìm thấy trường đại học.');
    const patch = uniSchema.omit({ id: true }).partial().parse(req.body);
    const updated = { ...parseJson(row.data), ...patch, id };
    await query('UPDATE universities SET data = ? WHERE id = ?', [JSON.stringify(updated), id]);
    await logAudit(req.user.id, 'UPDATE_UNIVERSITY', id, `Cập nhật thông tin trường ${updated.name}.`);
    res.json(updated);
  });

  app.delete('/api/admin/universities/:id', requireRole('admin'), async (req, res) => {
    const id = String(req.params.id).trim().toUpperCase();
    const [{ cnt }] = await query('SELECT COUNT(*) AS cnt FROM majors WHERE university_id = ?', [id]);
    if (Number(cnt) > 0) throw fail(400, `Trường ${id} đang có ${cnt} ngành/chương trình. Hãy xóa các ngành trước.`);
    await query('DELETE FROM universities WHERE id = ?', [id]);
    await logAudit(req.user.id, 'DELETE_UNIVERSITY', id, `Xóa trường ${id} khỏi danh mục.`);
    res.json({ ok: true });
  });

  // Majors CRUD
  app.post('/api/admin/majors', requireRole('admin'), async (req, res) => {
    const body = z.object({
      id: z.string().trim().min(3).max(80).regex(/^[A-Z0-9_-]+$/i),
      universityId: z.string().trim().min(2).max(20),
      name: z.string().trim().min(2).max(160),
      code: z.string().trim().max(40).optional().default(''),
      field: z.enum(Object.keys(fields)),
      tuition: z.object({ value: z.number().positive(), maxValue: z.number().positive().optional(), period: z.string().default('năm') }).optional(),
      combinations: z.union([z.array(z.string()), z.string()]).optional(),
      source: z.string().trim().max(400).optional().default(''),
      cutoffPatch: z.object({ year: z.number().int().min(2020).max(2035), method: z.string(), value: z.number().positive(), scale: z.number().positive(), combinations: z.union([z.array(z.string()), z.string()]).optional(), source: z.string().optional() }).optional(),
    }).parse(req.body);

    const id = body.id.toUpperCase();
    const uniId = body.universityId.toUpperCase();
    const [uni] = await query('SELECT id FROM universities WHERE id = ?', [uniId]);
    if (!uni) throw fail(404, `Không tìm thấy trường "${uniId}".`);
    const [existing] = await query('SELECT id FROM majors WHERE id = ?', [id]);
    if (existing) throw fail(409, `Mã chương trình "${id}" đã tồn tại.`);

    const combos = normalizeCombinationsInput(body.combinations);
    let record = {
      id,
      universityId: uniId,
      name: body.name,
      code: body.code,
      field: body.field,
      holland: fields[body.field]?.holland || 'IRC',
      combinations: combos,
      ...(body.tuition ? { tuition: body.tuition } : {}),
      ...(body.source ? { source: body.source } : {}),
      admissionScores: [],
    };
    if (body.cutoffPatch) record = applyCutoffPatchToMajor(record, body.cutoffPatch);
    await query('INSERT INTO majors (id, university_id, data) VALUES (?, ?, ?)', [id, uniId, JSON.stringify(record)]);
    await logAudit(req.user.id, 'CREATE_MAJOR', id, `Thêm ngành ${record.name} (${uniId}).`);
    res.status(201).json(record);
  });

  app.put('/api/admin/majors/:id', requireRole('admin'), async (req, res) => {
    const majorId = String(req.params.id || '').trim();
    const [row] = await query('SELECT id, university_id, data FROM majors WHERE id=?', [majorId]);
    if (!row) throw fail(404, 'Không tìm thấy ngành/chương trình này.');

    const body = z.object({
      name: z.string().trim().min(2).max(160).optional(),
      code: z.string().trim().max(40).optional(),
      field: z.enum(Object.keys(fields)).optional(),
      combinations: z.union([z.array(z.string()), z.string()]).optional(),
      tuition: z.object({ value: z.number().positive(), maxValue: z.number().positive().optional(), period: z.string().default('năm'), approximate: z.boolean().optional() }).optional(),
      source: z.string().trim().max(400).optional(),
      cutoffPatch: z.object({ year: z.number().int().min(2020).max(2035), method: z.string().min(2).max(40), value: z.number().positive().max(1500), scale: z.number().positive().max(1500), combinations: z.union([z.array(z.string()), z.string()]).optional(), source: z.string().trim().max(400).optional() }).optional(),
      removeCutoffIndex: z.number().int().min(0).optional(),
    }).parse(req.body);

    let updated = parseJson(row.data);
    if (body.name) updated.name = body.name;
    if (body.code !== undefined) updated.code = body.code;
    if (body.field) updated.field = body.field;
    if (body.combinations !== undefined) updated.combinations = normalizeCombinationsInput(body.combinations);
    if (body.tuition) updated.tuition = { ...(updated.tuition || {}), ...body.tuition };
    if (body.source !== undefined && body.source) updated.source = body.source;
    if (body.removeCutoffIndex !== undefined && Array.isArray(updated.admissionScores)) {
      updated.admissionScores = updated.admissionScores.filter((_, i) => i !== body.removeCutoffIndex);
    }
    if (body.cutoffPatch) updated = applyCutoffPatchToMajor(updated, body.cutoffPatch);

    await query('UPDATE majors SET data=? WHERE id=?', [JSON.stringify(updated), majorId]);
    await logAudit(req.user.id, 'UPDATE_MAJOR', majorId, `Cập nhật ngành ${updated.name}.`);
    res.json(updated);
  });

  app.delete('/api/admin/majors/:id', requireRole('admin'), async (req, res) => {
    const majorId = String(req.params.id || '').trim();
    await query('DELETE FROM wishes WHERE major_id = ?', [majorId]);
    const resDel = await query('DELETE FROM majors WHERE id = ?', [majorId]);
    if (!resDel.affectedRows) throw fail(404, 'Không tìm thấy ngành này.');
    await logAudit(req.user.id, 'DELETE_MAJOR', majorId, `Xóa chương trình ${majorId} khỏi danh mục.`);
    res.json({ ok: true });
  });

  app.post('/api/admin/majors/import', requireRole('admin'), async (req, res) => {
    const body = z.object({ rawText: z.string().min(1).max(200000), dryRun: z.boolean().optional().default(true) }).parse(req.body);
    const majorRows = await query('SELECT id, data FROM majors');
    const catalogMajors = majorRows.map((r) => parseJson(r.data));
    const { validRows, errors } = parseBatchCutoffInput(body.rawText, catalogMajors);

    if (body.dryRun || !validRows.length) {
      return res.json({ dryRun: true, validCount: validRows.length, errorCount: errors.length, validRows: validRows.slice(0, 100), errors: errors.slice(0, 50) });
    }

    const majorMap = new Map(catalogMajors.map((m) => [m.id, m]));
    const touchedIds = new Set();
    for (const row of validRows) {
      const current = majorMap.get(row.majorId);
      if (!current) continue;
      majorMap.set(row.majorId, applyCutoffPatchToMajor(current, row));
      touchedIds.add(row.majorId);
    }

    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      for (const id of touchedIds) await conn.execute('UPDATE majors SET data=? WHERE id=?', [JSON.stringify(majorMap.get(id)), id]);
      await conn.commit();
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }

    await logAudit(req.user.id, 'IMPORT_CUTOFFS', `${touchedIds.size} chương trình`, `Nhập hàng loạt ${validRows.length} bản ghi điểm chuẩn vào MySQL.`);
    res.json({ dryRun: false, applied: validRows.length, updatedMajors: touchedIds.size, errors });
  });

  // Users CRUD & Role Management
  app.get('/api/admin/users', requireRole('admin'), async (req, res) => {
    const rows = await query(
      `SELECT u.id, u.name, u.email, u.role, u.school, u.grade, u.is_active AS isActive, u.created_at AS createdAt,
              (SELECT COUNT(*) FROM wishes w WHERE w.user_id = u.id) AS wishesCount,
              (SELECT COUNT(*) FROM results r WHERE r.user_id = u.id) AS resultsCount
       FROM users u ORDER BY FIELD(u.role, 'admin', 'counselor', 'student'), u.created_at DESC LIMIT 300`,
    );
    res.json(rows.map((r) => ({ ...r, isActive: r.isActive !== 0, wishesCount: Number(r.wishesCount), hasHolland: Number(r.resultsCount) > 0 })));
  });

  app.post('/api/admin/users', requireRole('admin'), async (req, res) => {
    const body = z.object({
      name: z.string().trim().min(2).max(80),
      email: z.string().trim().toLowerCase().email().max(254),
      password: z.string().min(8).max(128),
      role: z.enum(['student', 'counselor', 'admin']),
      school: z.string().trim().max(120).optional().default(''),
    }).parse(req.body);
    const hash = await hashPassword(body.password);
    try {
      const ins = await query(
        'INSERT INTO users (name, email, password_hash, role, school, grade) VALUES (?, ?, ?, ?, ?, ?)',
        [body.name, body.email, hash, body.role, body.school, body.role === 'student' ? '12' : 'other'],
      );
      await logAudit(req.user.id, 'CREATE_USER', body.email, `Tạo tài khoản ${body.role} cho ${body.name}.`);
      res.status(201).json({ id: ins.insertId, name: body.name, email: body.email, role: body.role, school: body.school, isActive: true, wishesCount: 0, hasHolland: false });
    } catch (err) {
      if (err.code === 'ER_DUP_ENTRY') throw fail(409, 'Email này đã tồn tại.');
      throw err;
    }
  });

  app.put('/api/admin/users/:id/role', requireRole('admin'), async (req, res) => {
    const targetId = Number(req.params.id);
    const body = z.object({ role: z.enum(['student', 'counselor', 'admin']), school: z.string().trim().max(120).optional(), isActive: z.boolean().optional() }).parse(req.body);
    const [target] = await query('SELECT id, email, role, school, is_active FROM users WHERE id=?', [targetId]);
    if (!target) throw fail(404, 'Không tìm thấy tài khoản.');
    if (target.role === 'admin' && (body.role !== 'admin' || body.isActive === false)) {
      const [{ cnt }] = await query("SELECT COUNT(*) AS cnt FROM users WHERE role='admin' AND is_active=TRUE");
      if (Number(cnt) <= 1) throw fail(400, 'Cần giữ ít nhất 1 Quản trị viên đang hoạt động.');
    }
    const nextSchool = body.school !== undefined ? body.school : target.school;
    const nextActive = body.isActive !== undefined ? body.isActive : Boolean(target.is_active);
    await query('UPDATE users SET role=?, school=?, is_active=? WHERE id=?', [body.role, nextSchool, nextActive, targetId]);
    if (!nextActive) await query('DELETE FROM sessions WHERE user_id = ?', [targetId]);
    await logAudit(req.user.id, 'UPDATE_USER', target.email, `Quyền: ${body.role} · Trạng thái: ${nextActive ? 'Hoạt động' : 'Đã khóa'}.`);
    res.json({ ok: true, id: targetId, role: body.role, school: nextSchool, isActive: nextActive });
  });

  // Settings: Milestones & Custom News
  app.put('/api/admin/settings/milestones', requireRole('admin'), async (req, res) => {
    const milestoneSchema = z.object({
      id: z.string().min(1).max(40),
      title: z.string().trim().min(2).max(120),
      shortLabel: z.string().trim().min(1).max(40).optional(),
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      time: z.string().max(10).optional(),
      category: z.string().max(24).optional(),
      tentative: z.boolean().optional(),
      note: z.string().trim().max(300).optional(),
    });
    const body = z.object({ milestones: z.array(milestoneSchema).min(1).max(12) }).parse(req.body);
    await query(
      `INSERT INTO system_settings (setting_key, data, updated_by) VALUES ('milestones', ?, ?) ON DUPLICATE KEY UPDATE data=VALUES(data), updated_by=VALUES(updated_by)`,
      [JSON.stringify(body.milestones), req.user.id],
    );
    await logAudit(req.user.id, 'UPDATE_MILESTONES', 'Mốc mùa thi', `Cập nhật ${body.milestones.length} mốc tuyển sinh mặc định.`);
    res.json({ ok: true, milestones: body.milestones });
  });

  app.put('/api/admin/settings/custom-news', requireRole('admin'), async (req, res) => {
    const newsItem = z.object({
      id: z.string().min(1).max(60),
      title: z.string().trim().min(3).max(200),
      category: z.string().max(40).default('tuyen-sinh'),
      schoolId: z.string().max(20).optional().default(''),
      summary: z.string().trim().max(500).default(''),
      url: z.string().trim().max(400).optional().default(''),
      publishedAt: z.string().max(30).default('2026-12-18'),
    });
    const body = z.object({ items: z.array(newsItem).max(50) }).parse(req.body);
    await query(
      `INSERT INTO system_settings (setting_key, data, updated_by) VALUES ('custom_news', ?, ?) ON DUPLICATE KEY UPDATE data=VALUES(data), updated_by=VALUES(updated_by)`,
      [JSON.stringify(body.items), req.user.id],
    );
    await logAudit(req.user.id, 'UPDATE_NEWS', `${body.items.length} tin`, 'Cập nhật danh sách tin tuyển sinh quản trị.');
    res.json({ ok: true, items: body.items });
  });
}
