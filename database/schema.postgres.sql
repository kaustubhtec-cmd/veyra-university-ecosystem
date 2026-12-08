-- VEYRA University of Engineering & Technology
-- Production PostgreSQL / Supabase Relational Schema
-- Covers all 23+ core university tables, RBAC, and administrative audit logs.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Users & Authentication (RBAC + Approval Workflow)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(40),
  role VARCHAR(32) NOT NULL CHECK (role IN ('student', 'faculty', 'admin')),
  status VARCHAR(32) NOT NULL DEFAULT 'pending_approval' CHECK (status IN ('pending_approval', 'approved', 'rejected', 'suspended')),
  email_verified BOOLEAN NOT NULL DEFAULT FALSE,
  email_verification_token TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Departments (17 Engineering Branches)
CREATE TABLE IF NOT EXISTS departments (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(120) UNIQUE NOT NULL,
  code VARCHAR(20) NOT NULL,
  name VARCHAR(255) NOT NULL,
  short_name VARCHAR(80) NOT NULL,
  hero_image TEXT NOT NULL,
  tagline TEXT,
  introduction TEXT NOT NULL,
  vision TEXT NOT NULL,
  mission JSONB NOT NULL DEFAULT '[]',
  peos JSONB NOT NULL DEFAULT '[]',
  pos JSONB NOT NULL DEFAULT '[]',
  learning_opportunities JSONB NOT NULL DEFAULT '[]',
  duration VARCHAR(60) NOT NULL DEFAULT '4 Years (8 Semesters)',
  eligibility TEXT NOT NULL,
  admission_requirements TEXT NOT NULL,
  total_credits INTEGER NOT NULL DEFAULT 164,
  academic_calendar JSONB NOT NULL DEFAULT '[]',
  laboratories JSONB NOT NULL DEFAULT '[]',
  student_projects JSONB NOT NULL DEFAULT '[]',
  career_opportunities JSONB NOT NULL DEFAULT '{}',
  department_news JSONB NOT NULL DEFAULT '[]',
  placement_summary JSONB NOT NULL DEFAULT '{}',
  is_verified_program BOOLEAN NOT NULL DEFAULT TRUE,
  program_status_label VARCHAR(120) NOT NULL DEFAULT 'Prototype Demonstration Curriculum',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Courses
CREATE TABLE IF NOT EXISTS courses (
  id SERIAL PRIMARY KEY,
  department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  code VARCHAR(40) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  degree_level VARCHAR(60) NOT NULL DEFAULT 'B.Tech',
  duration_years INTEGER NOT NULL DEFAULT 4,
  intake INTEGER NOT NULL DEFAULT 120,
  tuition_per_year INTEGER NOT NULL DEFAULT 285000,
  is_verified_offering BOOLEAN NOT NULL DEFAULT TRUE
);

-- 4. Semesters
CREATE TABLE IF NOT EXISTS semesters (
  id SERIAL PRIMARY KEY,
  department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  semester_number INTEGER NOT NULL CHECK (semester_number BETWEEN 1 AND 8),
  title VARCHAR(120) NOT NULL,
  total_credits INTEGER NOT NULL DEFAULT 20,
  UNIQUE(department_id, semester_number)
);

-- 5. Subjects
CREATE TABLE IF NOT EXISTS subjects (
  id SERIAL PRIMARY KEY,
  department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  semester_number INTEGER NOT NULL CHECK (semester_number BETWEEN 1 AND 8),
  code VARCHAR(40) NOT NULL,
  name VARCHAR(255) NOT NULL,
  credits INTEGER NOT NULL DEFAULT 4,
  subject_type VARCHAR(40) NOT NULL DEFAULT 'Core Theory',
  lab_hours INTEGER NOT NULL DEFAULT 0,
  description TEXT
);

-- 6. Student Profiles
CREATE TABLE IF NOT EXISTS student_profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  student_id VARCHAR(64) UNIQUE NOT NULL,
  department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
  course_name VARCHAR(255) NOT NULL DEFAULT 'B.Tech',
  academic_year VARCHAR(32) NOT NULL DEFAULT '2026-27',
  semester INTEGER NOT NULL DEFAULT 1,
  cgpa NUMERIC(4,2) DEFAULT 0.00,
  attendance_percent NUMERIC(5,2) DEFAULT 0.00,
  fee_status VARCHAR(40) DEFAULT 'Paid',
  fee_balance INTEGER DEFAULT 0,
  scholarship_name VARCHAR(255),
  advisor_name VARCHAR(255),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Faculty Profiles
CREATE TABLE IF NOT EXISTS faculty_profiles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER UNIQUE REFERENCES users(id) ON DELETE SET NULL,
  slug VARCHAR(140) UNIQUE NOT NULL,
  employee_id VARCHAR(64) UNIQUE,
  full_name VARCHAR(255) NOT NULL,
  designation VARCHAR(120) NOT NULL,
  department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
  photo_url TEXT NOT NULL,
  qualifications TEXT NOT NULL,
  experience_years INTEGER NOT NULL DEFAULT 10,
  specialisation TEXT NOT NULL,
  research_interests JSONB NOT NULL DEFAULT '[]',
  publications JSONB NOT NULL DEFAULT '[]',
  patents JSONB NOT NULL DEFAULT '[]',
  projects JSONB NOT NULL DEFAULT '[]',
  subjects_taught JSONB NOT NULL DEFAULT '[]',
  achievements JSONB NOT NULL DEFAULT '[]',
  biography TEXT NOT NULL,
  public_email VARCHAR(255),
  office_location VARCHAR(120),
  intro_video_title VARCHAR(255),
  research_video_title VARCHAR(255),
  is_demo_profile BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. Attendance
CREATE TABLE IF NOT EXISTS attendance (
  id SERIAL PRIMARY KEY,
  student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject_code VARCHAR(40) NOT NULL,
  subject_name VARCHAR(255) NOT NULL,
  date DATE NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('present', 'absent', 'late')),
  marked_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. Assignments
CREATE TABLE IF NOT EXISTS assignments (
  id SERIAL PRIMARY KEY,
  department_id INTEGER REFERENCES departments(id) ON DELETE CASCADE,
  semester INTEGER NOT NULL DEFAULT 1,
  subject_code VARCHAR(40) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  due_date TIMESTAMPTZ NOT NULL,
  max_marks INTEGER NOT NULL DEFAULT 100,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 10. Results
CREATE TABLE IF NOT EXISTS results (
  id SERIAL PRIMARY KEY,
  student_user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  semester INTEGER NOT NULL,
  subject_code VARCHAR(40) NOT NULL,
  subject_name VARCHAR(255) NOT NULL,
  credits INTEGER NOT NULL DEFAULT 4,
  grade VARCHAR(8) NOT NULL,
  grade_points NUMERIC(4,2) NOT NULL,
  marks_obtained INTEGER NOT NULL,
  max_marks INTEGER NOT NULL DEFAULT 100
);

-- 11. Study Materials
CREATE TABLE IF NOT EXISTS study_materials (
  id SERIAL PRIMARY KEY,
  department_id INTEGER REFERENCES departments(id) ON DELETE CASCADE,
  semester INTEGER NOT NULL DEFAULT 1,
  subject_code VARCHAR(40) NOT NULL,
  title VARCHAR(255) NOT NULL,
  resource_type VARCHAR(60) NOT NULL DEFAULT 'Lecture Notes',
  file_url TEXT,
  uploaded_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 12. Admission Applications
CREATE TABLE IF NOT EXISTS admission_applications (
  id SERIAL PRIMARY KEY,
  application_number VARCHAR(64) UNIQUE NOT NULL,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
  program_level VARCHAR(60) NOT NULL DEFAULT 'B.Tech',
  previous_score VARCHAR(80),
  entrance_exam VARCHAR(120),
  statement_of_purpose TEXT,
  status VARCHAR(40) NOT NULL DEFAULT 'submitted' CHECK (status IN ('submitted', 'under_review', 'shortlisted', 'admitted', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 13. Companies (Demonstration Recruiters clearly labeled)
CREATE TABLE IF NOT EXISTS companies (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(120) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  logo_text VARCHAR(40) NOT NULL,
  industry VARCHAR(120) NOT NULL,
  website_url TEXT,
  introduction TEXT NOT NULL,
  careers_info TEXT NOT NULL,
  departments_recruited JSONB NOT NULL DEFAULT '[]',
  recruitment_history JSONB NOT NULL DEFAULT '[]',
  internship_info TEXT,
  avg_package_lpa NUMERIC(6,2) DEFAULT 0,
  highest_package_lpa NUMERIC(6,2) DEFAULT 0,
  is_demo_company BOOLEAN NOT NULL DEFAULT TRUE
);

-- 14. Placements (Department-wise verified/demo records)
CREATE TABLE IF NOT EXISTS placements (
  id SERIAL PRIMARY KEY,
  academic_year VARCHAR(32) NOT NULL DEFAULT '2025-26',
  department_id INTEGER NOT NULL REFERENCES departments(id) ON DELETE CASCADE,
  eligible_students INTEGER NOT NULL DEFAULT 100,
  students_placed INTEGER NOT NULL DEFAULT 92,
  placement_percentage NUMERIC(5,2) NOT NULL DEFAULT 92.00,
  average_package_lpa NUMERIC(6,2) NOT NULL DEFAULT 12.50,
  highest_package_lpa NUMERIC(6,2) NOT NULL DEFAULT 42.00,
  median_package_lpa NUMERIC(6,2) NOT NULL DEFAULT 10.80,
  internship_offers INTEGER NOT NULL DEFAULT 85,
  recruiting_companies_count INTEGER NOT NULL DEFAULT 48,
  is_verified_record BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 15. Internships
CREATE TABLE IF NOT EXISTS internships (
  id SERIAL PRIMARY KEY,
  company_id INTEGER REFERENCES companies(id) ON DELETE SET NULL,
  department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
  title VARCHAR(255) NOT NULL,
  stipend VARCHAR(80) NOT NULL,
  duration VARCHAR(80) NOT NULL,
  location VARCHAR(120) NOT NULL,
  eligibility TEXT NOT NULL,
  deadline DATE,
  status VARCHAR(32) NOT NULL DEFAULT 'open'
);

-- 16. Research Projects
CREATE TABLE IF NOT EXISTS research_projects (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(140) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  domain VARCHAR(120) NOT NULL,
  department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
  lead_faculty VARCHAR(255) NOT NULL,
  funding_agency VARCHAR(255),
  grant_amount VARCHAR(80),
  summary TEXT NOT NULL,
  image_url TEXT,
  status VARCHAR(40) NOT NULL DEFAULT 'Ongoing'
);

-- 17. Publications
CREATE TABLE IF NOT EXISTS publications (
  id SERIAL PRIMARY KEY,
  faculty_id INTEGER REFERENCES faculty_profiles(id) ON DELETE CASCADE,
  department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  journal VARCHAR(255) NOT NULL,
  year INTEGER NOT NULL,
  doi VARCHAR(120)
);

-- 18. Notices
CREATE TABLE IF NOT EXISTS notices (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(80) NOT NULL DEFAULT 'Academic',
  audience VARCHAR(40) NOT NULL DEFAULT 'all' CHECK (audience IN ('all', 'student', 'faculty')),
  department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
  content TEXT NOT NULL,
  published_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 19. Events
CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(140) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(80) NOT NULL,
  event_date VARCHAR(60) NOT NULL,
  venue VARCHAR(160) NOT NULL,
  department_id INTEGER REFERENCES departments(id) ON DELETE SET NULL,
  image_url TEXT,
  summary TEXT NOT NULL,
  details TEXT NOT NULL
);

-- 20. Student Interviews
CREATE TABLE IF NOT EXISTS interviews (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(140) UNIQUE NOT NULL,
  student_name VARCHAR(255) NOT NULL,
  branch VARCHAR(160) NOT NULL,
  year_label VARCHAR(60) NOT NULL,
  quote TEXT NOT NULL,
  full_story TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  video_url TEXT,
  duration VARCHAR(20) NOT NULL DEFAULT '2:45',
  highlights JSONB NOT NULL DEFAULT '[]',
  is_demo BOOLEAN NOT NULL DEFAULT TRUE
);

-- 21. Campus Videos
CREATE TABLE IF NOT EXISTS videos (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(140) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(80) NOT NULL,
  thumbnail_url TEXT NOT NULL,
  video_url TEXT,
  duration VARCHAR(20) NOT NULL DEFAULT '3:20',
  description TEXT NOT NULL
);

-- 22. Gallery
CREATE TABLE IF NOT EXISTS gallery (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  category VARCHAR(80) NOT NULL,
  image_url TEXT NOT NULL,
  caption TEXT
);

-- 23. Contact Enquiries
CREATE TABLE IF NOT EXISTS contact_enquiries (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(40),
  department_slug VARCHAR(120),
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 24. Administrative Audit Logs
CREATE TABLE IF NOT EXISTS audit_logs (
  id SERIAL PRIMARY KEY,
  actor_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  actor_email VARCHAR(255),
  action VARCHAR(120) NOT NULL,
  target_type VARCHAR(80) NOT NULL,
  target_id VARCHAR(80),
  details JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
