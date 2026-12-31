import { randomBytes, scrypt as scryptCallback } from "node:crypto";
import { promisify } from "node:util";
import { pool } from "./db.mjs";
import { migrate } from "./schema.mjs";
import { universities, majors } from "../data/catalog.mjs";
import { questions, questionVersion } from "../data/questions.mjs";

const scrypt = promisify(scryptCallback);
async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  return `${salt}:${(await scrypt(password, salt, 64)).toString("hex")}`;
}

await migrate();
const c = await pool.getConnection();
try {
  await c.beginTransaction();
  for (const university of universities)
    await c.execute(
      "INSERT INTO universities (id,data) VALUES (?,?) ON DUPLICATE KEY UPDATE data=VALUES(data)",
      [university.id, JSON.stringify(university)],
    );
  for (const major of majors)
    await c.execute(
      "INSERT INTO majors (id,university_id,data) VALUES (?,?,?) ON DUPLICATE KEY UPDATE data=VALUES(data)",
      [major.id, major.universityId, JSON.stringify(major)],
    );
  for (const q of questions)
    await c.execute(
      "INSERT INTO questions (id,group_code,content,version) VALUES (?,?,?,?) ON DUPLICATE KEY UPDATE group_code=VALUES(group_code),content=VALUES(content),version=VALUES(version)",
      [q.id, q.group, q.content, questionVersion],
    );
  const staffSeeds = [
    {
      email: "admin@unigate.vn",
      name: "Quản trị UniGate",
      password: process.env.ADMIN_SEED_PASSWORD || "UniGateAdmin@2027",
      school: "Hệ thống UniGate",
      grade: "other",
      role: "admin",
    },
    {
      email: "covan@thpt-mau.edu.vn",
      name: "Cô Trần Thảo Vy",
      password: process.env.COUNSELOR_SEED_PASSWORD || "UniGateCoVan@2027",
      school: "THPT Mẫu UniGate",
      grade: "other",
      role: "counselor",
    },
  ];
  for (const staff of staffSeeds) {
    const [existing] = await c.execute("SELECT id FROM users WHERE email=?", [staff.email]);
    if (!existing.length) {
      const hash = await hashPassword(staff.password);
      await c.execute(
        "INSERT INTO users (email,name,password_hash,school,grade,role) VALUES (?,?,?,?,?,?)",
        [staff.email, staff.name, hash, staff.school, staff.grade, staff.role],
      );
    }
  }
  const [counselorRows] = await c.execute("SELECT id, school FROM users WHERE email=?", ["covan@thpt-mau.edu.vn"]);
  if (counselorRows.length) {
    const [existingClass] = await c.execute("SELECT id FROM classrooms WHERE join_code=?", ["UG-12A1"]);
    if (!existingClass.length) {
      await c.execute(
        "INSERT INTO classrooms (counselor_id,name,school_name,academic_year,join_code,is_open) VALUES (?,?,?,?,?,TRUE)",
        [counselorRows[0].id, "Lớp 12A1 · Hướng nghiệp", counselorRows[0].school || "THPT Mẫu UniGate", "2026-2027", "UG-12A1"],
      );
    }
  }
  await c.commit();
  console.log(
    `Đã nạp ${universities.length} trường, ${majors.length} ngành/chương trình, ${questions.length} câu hỏi và tài khoản Admin/Cố vấn mặc định vào MySQL. Dữ liệu người dùng được giữ nguyên.`,
  );
} catch (error) {
  await c.rollback();
  throw error;
} finally {
  c.release();
  await pool.end();
}
