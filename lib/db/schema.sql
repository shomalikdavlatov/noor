-- Noor Educational Platform Database Schema

-- Users table: stores student and teacher profiles
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  password TEXT, -- hashed password for authentication
  role TEXT NOT NULL DEFAULT 'student', -- 'student', 'teacher', 'admin'
  grade INTEGER, -- 1-11 for students
  school TEXT,
  disability_status TEXT, -- 'none', 'visual', 'hearing', 'motor', 'cognitive'
  control_preference TEXT NOT NULL DEFAULT 'touch', -- 'touch', 'voice', 'keyboard', 'eye-tracking'
  voice_enabled BOOLEAN DEFAULT 0,
  subtitles_enabled BOOLEAN DEFAULT 0,
  high_contrast BOOLEAN DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Curriculum table: defines subjects for each grade
CREATE TABLE IF NOT EXISTS curriculum (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  grade INTEGER NOT NULL,
  subject_name TEXT NOT NULL,
  subject_code TEXT NOT NULL,
  description TEXT,
  order_index INTEGER DEFAULT 0,
  UNIQUE(grade, subject_code)
);

-- Lessons table: stores lesson content
CREATE TABLE IF NOT EXISTS lessons (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  curriculum_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  content TEXT, -- HTML or markdown content
  video_url TEXT,
  file_urls TEXT, -- JSON array of file URLs
  teacher_id INTEGER,
  scheduled_date DATE,
  duration_minutes INTEGER DEFAULT 45,
  ai_generated_slides TEXT, -- JSON array of slide content
  ai_teaching_methods TEXT, -- JSON array of teaching suggestions
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (curriculum_id) REFERENCES curriculum(id),
  FOREIGN KEY (teacher_id) REFERENCES users(id)
);

-- Assignments table: practice tasks for students
CREATE TABLE IF NOT EXISTS assignments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lesson_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  questions TEXT, -- JSON array of questions
  due_date DATETIME,
  max_score INTEGER DEFAULT 100,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (lesson_id) REFERENCES lessons(id)
);

-- Submissions table: student assignment submissions
CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  assignment_id INTEGER NOT NULL,
  student_id INTEGER NOT NULL,
  answers TEXT, -- JSON array of answers
  submitted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  score INTEGER,
  feedback TEXT,
  graded_by INTEGER,
  graded_at DATETIME,
  FOREIGN KEY (assignment_id) REFERENCES assignments(id),
  FOREIGN KEY (student_id) REFERENCES users(id),
  FOREIGN KEY (graded_by) REFERENCES users(id)
);

-- Grades table: academic journal/gradebook
CREATE TABLE IF NOT EXISTS grades (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  curriculum_id INTEGER NOT NULL,
  teacher_id INTEGER NOT NULL,
  score INTEGER,
  grade_letter TEXT, -- 'A', 'B', 'C', 'D', 'F' or local equivalent
  notes TEXT,
  date DATE DEFAULT CURRENT_DATE,
  FOREIGN KEY (student_id) REFERENCES users(id),
  FOREIGN KEY (curriculum_id) REFERENCES curriculum(id),
  FOREIGN KEY (teacher_id) REFERENCES users(id)
);

-- Careers table: modern profession courses
CREATE TABLE IF NOT EXISTS careers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  category TEXT NOT NULL, -- 'technology', 'healthcare', 'business', etc.
  description TEXT,
  requirements TEXT, -- JSON array of prerequisites
  duration_weeks INTEGER,
  difficulty_level TEXT, -- 'beginner', 'intermediate', 'advanced'
  image_url TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Career Modules table: individual modules within career paths
CREATE TABLE IF NOT EXISTS career_modules (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  career_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  video_url TEXT,
  order_index INTEGER DEFAULT 0,
  FOREIGN KEY (career_id) REFERENCES careers(id)
);

-- Career Progress table: tracks student progress in career paths
CREATE TABLE IF NOT EXISTS career_progress (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  career_id INTEGER NOT NULL,
  module_id INTEGER,
  completed BOOLEAN DEFAULT 0,
  completed_at DATETIME,
  FOREIGN KEY (student_id) REFERENCES users(id),
  FOREIGN KEY (career_id) REFERENCES careers(id),
  FOREIGN KEY (module_id) REFERENCES career_modules(id)
);

-- Career Tests table: assessments for career readiness
CREATE TABLE IF NOT EXISTS career_tests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  career_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  questions TEXT, -- JSON array of assessment questions
  passing_score INTEGER DEFAULT 70,
  FOREIGN KEY (career_id) REFERENCES careers(id)
);

-- Test Results table: stores test attempts and results
CREATE TABLE IF NOT EXISTS test_results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  test_id INTEGER NOT NULL,
  student_id INTEGER NOT NULL,
  answers TEXT, -- JSON array of answers
  score INTEGER,
  passed BOOLEAN DEFAULT 0,
  certificate_issued BOOLEAN DEFAULT 0,
  certificate_url TEXT,
  taken_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (test_id) REFERENCES career_tests(id),
  FOREIGN KEY (student_id) REFERENCES users(id)
);

-- Jobs table: job market listings
CREATE TABLE IF NOT EXISTS jobs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  employer_name TEXT NOT NULL,
  employer_email TEXT,
  title TEXT NOT NULL,
  description TEXT,
  requirements TEXT, -- JSON array of job requirements
  location TEXT,
  job_type TEXT, -- 'full-time', 'part-time', 'internship', 'remote'
  salary_range TEXT,
  career_id INTEGER, -- related career path
  posted_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME,
  active BOOLEAN DEFAULT 1,
  FOREIGN KEY (career_id) REFERENCES careers(id)
);

-- Applications table: student job applications
CREATE TABLE IF NOT EXISTS applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  job_id INTEGER NOT NULL,
  student_id INTEGER NOT NULL,
  cover_letter TEXT,
  resume_url TEXT,
  status TEXT DEFAULT 'pending', -- 'pending', 'reviewed', 'interview', 'accepted', 'rejected'
  applied_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (job_id) REFERENCES jobs(id),
  FOREIGN KEY (student_id) REFERENCES users(id)
);

-- AI Conversations table: stores chat history with AI Cho'lpon
CREATE TABLE IF NOT EXISTS ai_conversations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  message TEXT NOT NULL,
  sender TEXT NOT NULL, -- 'student' or 'ai'
  context TEXT, -- JSON object with page context, current lesson, etc.
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id)
);

-- Student Portfolio table: stores creative and academic works
CREATE TABLE IF NOT EXISTS student_portfolio (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  type TEXT NOT NULL, -- 'essay', 'project', 'artwork', 'research', 'code'
  content TEXT,
  file_url TEXT,
  description TEXT,
  consent_given BOOLEAN DEFAULT 0, -- student consent to store
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES users(id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_curriculum_grade ON curriculum(grade);
CREATE INDEX IF NOT EXISTS idx_lessons_curriculum ON lessons(curriculum_id);
CREATE INDEX IF NOT EXISTS idx_lessons_scheduled ON lessons(scheduled_date);
CREATE INDEX IF NOT EXISTS idx_assignments_lesson ON assignments(lesson_id);
CREATE INDEX IF NOT EXISTS idx_submissions_student ON submissions(student_id);
CREATE INDEX IF NOT EXISTS idx_submissions_assignment ON submissions(assignment_id);
CREATE INDEX IF NOT EXISTS idx_grades_student ON grades(student_id);
CREATE INDEX IF NOT EXISTS idx_careers_category ON careers(category);
CREATE INDEX IF NOT EXISTS idx_career_progress_student ON career_progress(student_id);
CREATE INDEX IF NOT EXISTS idx_jobs_active ON jobs(active);
CREATE INDEX IF NOT EXISTS idx_applications_student ON applications(student_id);
CREATE INDEX IF NOT EXISTS idx_ai_conversations_student ON ai_conversations(student_id);
CREATE INDEX IF NOT EXISTS idx_portfolio_student ON student_portfolio(student_id);
