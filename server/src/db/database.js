import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = process.env.VERCEL ? '/tmp/veyra-data' : path.resolve(__dirname, '../../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = process.env.SQLITE_DB_PATH
  ? path.resolve(process.cwd(), process.env.SQLITE_DB_PATH)
  : path.join(dataDir, 'veyra.db');

export const db = new DatabaseSync(dbPath);
db.exec('PRAGMA foreign_keys = ON;');
db.exec('PRAGMA journal_mode = WAL;');

export function initializeSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      full_name TEXT NOT NULL,
      phone TEXT,
      role TEXT NOT NULL CHECK (role IN ('student', 'faculty', 'admin')),
      status TEXT NOT NULL DEFAULT 'pending_approval' CHECK (status IN ('pending_approval', 'approved', 'rejected', 'suspended')),
      email_verified INTEGER NOT NULL DEFAULT 0,
      email_verification_token TEXT,
      avatar_url TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS password_reset_tokens (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token TEXT UNIQUE NOT NULL,
      expires_at TEXT NOT NULL,
      used INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS departments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      code TEXT NOT NULL,
      name TEXT NOT NULL,
      short_name TEXT NOT NULL,
      hero_image TEXT NOT NULL,
      tagline TEXT,
      introduction TEXT NOT NULL,
      vision TEXT NOT NULL,
      mission TEXT NOT NULL DEFAULT '[]',
      peos TEXT NOT NULL DEFAULT '[]',
      pos TEXT NOT NULL DEFAULT '[]',
      learning_opportunities TEXT NOT NULL DEFAULT '[]',
      duration TEXT NOT NULL DEFAULT '4 Years (8 Semesters)',
      eligibility TEXT NOT NULL,
      admission_requirements TEXT NOT NULL,
      total_credits INTEGER NOT NULL DEFAULT 164,
      academic_calendar TEXT NOT NULL DEFAULT '[]',
      laboratories TEXT NOT NULL DEFAULT '[]',
      student_projects TEXT NOT NULL DEFAULT '[]',
      career_opportunities TEXT NOT NULL DEFAULT '{}',
      department_news TEXT NOT NULL DEFAULT '[]',
      placement_summary TEXT NOT NULL DEFAULT '{}',
      is_verified_program INTEGER NOT NULL DEFAULT 1,
      program_status_label TEXT NOT NULL DEFAULT 'Prototype Demonstration Curriculum',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
      code TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      degree_level TEXT NOT NULL DEFAULT 'B.Tech',
      duration_years INTEGER NOT NULL DEFAULT 4,
      intake INTEGER NOT NULL DEFAULT 120,
      tuition_per_year INTEGER NOT NULL DEFAULT 285000,
      is_verified_offering INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS semesters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
      semester_number INTEGER NOT NULL,
      title TEXT NOT NULL,
      total_credits INTEGER NOT NULL DEFAULT 20,
      UNIQUE(department_id, semester_number)
    );

    CREATE TABLE IF NOT EXISTS subjects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
      semester_number INTEGER NOT NULL,
      code TEXT NOT NULL,
      name TEXT NOT NULL,
      credits INTEGER NOT NULL DEFAULT 4,
      subject_type TEXT NOT NULL DEFAULT 'Core Theory',
      lab_hours INTEGER NOT NULL DEFAULT 0,
      description TEXT
    );

    CREATE TABLE IF NOT EXISTS student_profiles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      student_id TEXT UNIQUE NOT NULL,
      department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
      course_name TEXT NOT NULL DEFAULT 'B.Tech',
      academic_year TEXT NOT NULL DEFAULT '2026-27',
      semester INTEGER NOT NULL DEFAULT 1,
      cgpa REAL DEFAULT 8.75,
      attendance_percent REAL DEFAULT 91.5,
      fee_status TEXT DEFAULT 'Paid',
      fee_balance INTEGER DEFAULT 0,
      scholarship_name TEXT DEFAULT 'VEYRA Merit Excellence Grant (Demo)',
      advisor_name TEXT DEFAULT 'Dr. Vikramaditya Rao',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS faculty_profiles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER UNIQUE REFERENCES users(id) ON DELETE SET NULL,
      slug TEXT UNIQUE NOT NULL,
      employee_id TEXT UNIQUE,
      full_name TEXT NOT NULL,
      designation TEXT NOT NULL,
      department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
      photo_url TEXT NOT NULL,
      qualifications TEXT NOT NULL,
      experience_years INTEGER NOT NULL DEFAULT 10,
      specialisation TEXT NOT NULL,
      research_interests TEXT NOT NULL DEFAULT '[]',
      publications TEXT NOT NULL DEFAULT '[]',
      patents TEXT NOT NULL DEFAULT '[]',
      projects TEXT NOT NULL DEFAULT '[]',
      subjects_taught TEXT NOT NULL DEFAULT '[]',
      achievements TEXT NOT NULL DEFAULT '[]',
      biography TEXT NOT NULL,
      public_email TEXT,
      office_location TEXT,
      intro_video_title TEXT,
      research_video_title TEXT,
      is_demo_profile INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS attendance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      subject_code TEXT NOT NULL,
      subject_name TEXT NOT NULL,
      date TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('present', 'absent', 'late')),
      marked_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS assignments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      department_id INTEGER REFERENCES departments(id) ON DELETE CASCADE,
      semester INTEGER NOT NULL DEFAULT 1,
      subject_code TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      due_date TEXT NOT NULL,
      max_marks INTEGER NOT NULL DEFAULT 100,
      created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      semester INTEGER NOT NULL,
      subject_code TEXT NOT NULL,
      subject_name TEXT NOT NULL,
      credits INTEGER NOT NULL DEFAULT 4,
      grade TEXT NOT NULL,
      grade_points REAL NOT NULL,
      marks_obtained INTEGER NOT NULL,
      max_marks INTEGER NOT NULL DEFAULT 100
    );

    CREATE TABLE IF NOT EXISTS study_materials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      department_id INTEGER REFERENCES departments(id) ON DELETE CASCADE,
      semester INTEGER NOT NULL DEFAULT 1,
      subject_code TEXT NOT NULL,
      title TEXT NOT NULL,
      resource_type TEXT NOT NULL DEFAULT 'Lecture Notes',
      file_url TEXT,
      uploaded_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS admission_applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      application_number TEXT UNIQUE NOT NULL,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
      program_level TEXT NOT NULL DEFAULT 'B.Tech',
      previous_score TEXT,
      entrance_exam TEXT,
      statement_of_purpose TEXT,
      status TEXT NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'under_review', 'shortlisted', 'admitted', 'rejected')),
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS companies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      logo_text TEXT NOT NULL,
      industry TEXT NOT NULL,
      website_url TEXT,
      introduction TEXT NOT NULL,
      careers_info TEXT NOT NULL,
      departments_recruited TEXT NOT NULL DEFAULT '[]',
      recruitment_history TEXT NOT NULL DEFAULT '[]',
      internship_info TEXT,
      avg_package_lpa REAL DEFAULT 0,
      highest_package_lpa REAL DEFAULT 0,
      is_demo_company INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS placements (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      academic_year TEXT NOT NULL DEFAULT '2025-26',
      department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
      eligible_students INTEGER NOT NULL DEFAULT 100,
      students_placed INTEGER NOT NULL DEFAULT 92,
      placement_percentage REAL NOT NULL DEFAULT 92.0,
      average_package_lpa REAL NOT NULL DEFAULT 12.5,
      highest_package_lpa REAL NOT NULL DEFAULT 42.0,
      median_package_lpa REAL NOT NULL DEFAULT 10.8,
      internship_offers INTEGER NOT NULL DEFAULT 85,
      recruiting_companies_count INTEGER NOT NULL DEFAULT 48,
      is_verified_record INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS internships (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      company_id INTEGER REFERENCES companies(id) ON DELETE SET NULL,
      department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      stipend TEXT NOT NULL,
      duration TEXT NOT NULL,
      location TEXT NOT NULL,
      eligibility TEXT NOT NULL,
      deadline TEXT,
      status TEXT NOT NULL DEFAULT 'open'
    );

    CREATE TABLE IF NOT EXISTS research_projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      domain TEXT NOT NULL,
      department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
      lead_faculty TEXT NOT NULL,
      funding_agency TEXT,
      grant_amount TEXT,
      summary TEXT NOT NULL,
      image_url TEXT,
      status TEXT NOT NULL DEFAULT 'Ongoing'
    );

    CREATE TABLE IF NOT EXISTS publications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      faculty_id INTEGER REFERENCES faculty_profiles(id) ON DELETE CASCADE,
      department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
      title TEXT NOT NULL,
      journal TEXT NOT NULL,
      year INTEGER NOT NULL,
      doi TEXT
    );

    CREATE TABLE IF NOT EXISTS notices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'Academic',
      audience TEXT NOT NULL DEFAULT 'all' CHECK (audience IN ('all', 'student', 'faculty')),
      department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
      content TEXT NOT NULL,
      published_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      event_date TEXT NOT NULL,
      venue TEXT NOT NULL,
      department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
      image_url TEXT,
      summary TEXT NOT NULL,
      details TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS interviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      student_name TEXT NOT NULL,
      branch TEXT NOT NULL,
      year_label TEXT NOT NULL,
      quote TEXT NOT NULL,
      full_story TEXT NOT NULL,
      thumbnail_url TEXT NOT NULL,
      video_url TEXT,
      duration TEXT NOT NULL DEFAULT '2:45',
      highlights TEXT NOT NULL DEFAULT '[]',
      is_demo INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS videos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      thumbnail_url TEXT NOT NULL,
      video_url TEXT,
      duration TEXT NOT NULL DEFAULT '3:20',
      description TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS gallery (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      image_url TEXT NOT NULL,
      caption TEXT
    );

    CREATE TABLE IF NOT EXISTS contact_enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      department_slug TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      actor_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
      actor_email TEXT,
      action TEXT NOT NULL,
      target_type TEXT NOT NULL,
      target_id TEXT,
      details TEXT DEFAULT '{}',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}

export function parseJSON(value, fallback = []) {
  if (value === null || value === undefined) return fallback;
  if (typeof value !== 'string') return value;
  try {
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}
