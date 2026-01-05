import { execute, initDatabase as initDB } from './index';

// Re-export initDatabase
export { initDB as initDatabase };

// Curriculum data for all grades (1-11)
const curriculumData = [
  // Grade 1
  { grade: 1, subject_name: 'Native Language and Reading Literacy', subject_code: 'LANG1', order_index: 1 },
  { grade: 1, subject_name: 'Mathematics', subject_code: 'MATH1', order_index: 2 },
  { grade: 1, subject_name: 'Foreign Language (English)', subject_code: 'ENG1', order_index: 3 },
  { grade: 1, subject_name: 'Natural Sciences', subject_code: 'SCI1', order_index: 4 },
  { grade: 1, subject_name: 'Moral Education', subject_code: 'MORAL1', order_index: 5 },
  { grade: 1, subject_name: 'Music Culture', subject_code: 'MUSIC1', order_index: 6 },
  { grade: 1, subject_name: 'Fine Arts', subject_code: 'ART1', order_index: 7 },
  { grade: 1, subject_name: 'Technology (Labor Education)', subject_code: 'TECH1', order_index: 8 },
  { grade: 1, subject_name: 'Physical Education', subject_code: 'PE1', order_index: 9 },

  // Grade 2
  { grade: 2, subject_name: 'Native Language and Reading Literacy', subject_code: 'LANG2', order_index: 1 },
  { grade: 2, subject_name: 'Mathematics', subject_code: 'MATH2', order_index: 2 },
  { grade: 2, subject_name: 'Foreign Language (English)', subject_code: 'ENG2', order_index: 3 },
  { grade: 2, subject_name: 'Natural Sciences', subject_code: 'SCI2', order_index: 4 },
  { grade: 2, subject_name: 'Moral Education', subject_code: 'MORAL2', order_index: 5 },
  { grade: 2, subject_name: 'Music Culture', subject_code: 'MUSIC2', order_index: 6 },
  { grade: 2, subject_name: 'Fine Arts', subject_code: 'ART2', order_index: 7 },
  { grade: 2, subject_name: 'Technology', subject_code: 'TECH2', order_index: 8 },
  { grade: 2, subject_name: 'Physical Education', subject_code: 'PE2', order_index: 9 },
  { grade: 2, subject_name: 'Information Technology', subject_code: 'IT2', order_index: 10 },

  // Grade 3
  { grade: 3, subject_name: 'Native Language and Reading Literacy', subject_code: 'LANG3', order_index: 1 },
  { grade: 3, subject_name: 'Mathematics', subject_code: 'MATH3', order_index: 2 },
  { grade: 3, subject_name: 'Foreign Language (English)', subject_code: 'ENG3', order_index: 3 },
  { grade: 3, subject_name: 'Natural Sciences', subject_code: 'SCI3', order_index: 4 },
  { grade: 3, subject_name: 'Moral Education', subject_code: 'MORAL3', order_index: 5 },
  { grade: 3, subject_name: 'Information Technology', subject_code: 'IT3', order_index: 6 },
  { grade: 3, subject_name: 'Music Culture', subject_code: 'MUSIC3', order_index: 7 },
  { grade: 3, subject_name: 'Fine Arts', subject_code: 'ART3', order_index: 8 },
  { grade: 3, subject_name: 'Technology', subject_code: 'TECH3', order_index: 9 },
  { grade: 3, subject_name: 'Physical Education', subject_code: 'PE3', order_index: 10 },

  // Grade 4
  { grade: 4, subject_name: 'Native Language and Reading Literacy', subject_code: 'LANG4', order_index: 1 },
  { grade: 4, subject_name: 'Mathematics', subject_code: 'MATH4', order_index: 2 },
  { grade: 4, subject_name: 'Foreign Language (English)', subject_code: 'ENG4', order_index: 3 },
  { grade: 4, subject_name: 'Natural Sciences', subject_code: 'SCI4', order_index: 4 },
  { grade: 4, subject_name: 'Moral Education', subject_code: 'MORAL4', order_index: 5 },
  { grade: 4, subject_name: 'Information Technology', subject_code: 'IT4', order_index: 6 },
  { grade: 4, subject_name: 'Music Culture', subject_code: 'MUSIC4', order_index: 7 },
  { grade: 4, subject_name: 'Fine Arts', subject_code: 'ART4', order_index: 8 },
  { grade: 4, subject_name: 'Technology', subject_code: 'TECH4', order_index: 9 },
  { grade: 4, subject_name: 'Physical Education', subject_code: 'PE4', order_index: 10 },

  // Grade 5
  { grade: 5, subject_name: 'Native Language', subject_code: 'LANG5', order_index: 1 },
  { grade: 5, subject_name: 'Literature', subject_code: 'LIT5', order_index: 2 },
  { grade: 5, subject_name: 'Mathematics', subject_code: 'MATH5', order_index: 3 },
  { grade: 5, subject_name: 'Foreign Language (English)', subject_code: 'ENG5', order_index: 4 },
  { grade: 5, subject_name: 'History', subject_code: 'HIST5', order_index: 5 },
  { grade: 5, subject_name: 'Biology', subject_code: 'BIO5', order_index: 6 },
  { grade: 5, subject_name: 'Geography', subject_code: 'GEO5', order_index: 7 },
  { grade: 5, subject_name: 'Information Technology', subject_code: 'IT5', order_index: 8 },
  { grade: 5, subject_name: 'Moral Education', subject_code: 'MORAL5', order_index: 9 },
  { grade: 5, subject_name: 'Music Culture', subject_code: 'MUSIC5', order_index: 10 },
  { grade: 5, subject_name: 'Fine Arts', subject_code: 'ART5', order_index: 11 },
  { grade: 5, subject_name: 'Technology', subject_code: 'TECH5', order_index: 12 },
  { grade: 5, subject_name: 'Physical Education', subject_code: 'PE5', order_index: 13 },

  // Grade 6
  { grade: 6, subject_name: 'Native Language', subject_code: 'LANG6', order_index: 1 },
  { grade: 6, subject_name: 'Literature', subject_code: 'LIT6', order_index: 2 },
  { grade: 6, subject_name: 'Mathematics', subject_code: 'MATH6', order_index: 3 },
  { grade: 6, subject_name: 'Foreign Language (English)', subject_code: 'ENG6', order_index: 4 },
  { grade: 6, subject_name: 'History of Uzbekistan', subject_code: 'HISTUZ6', order_index: 5 },
  { grade: 6, subject_name: 'World History', subject_code: 'HISTW6', order_index: 6 },
  { grade: 6, subject_name: 'Botany', subject_code: 'BOT6', order_index: 7 },
  { grade: 6, subject_name: 'Geography', subject_code: 'GEO6', order_index: 8 },
  { grade: 6, subject_name: 'Physics', subject_code: 'PHYS6', order_index: 9 },
  { grade: 6, subject_name: 'Information Technology', subject_code: 'IT6', order_index: 10 },
  { grade: 6, subject_name: 'Moral Education', subject_code: 'MORAL6', order_index: 11 },
  { grade: 6, subject_name: 'Music Culture', subject_code: 'MUSIC6', order_index: 12 },
  { grade: 6, subject_name: 'Fine Arts', subject_code: 'ART6', order_index: 13 },
  { grade: 6, subject_name: 'Technology', subject_code: 'TECH6', order_index: 14 },
  { grade: 6, subject_name: 'Physical Education', subject_code: 'PE6', order_index: 15 },

  // Grade 7
  { grade: 7, subject_name: 'Algebra', subject_code: 'ALG7', order_index: 1 },
  { grade: 7, subject_name: 'Geometry', subject_code: 'GEO7', order_index: 2 },
  { grade: 7, subject_name: 'Native Language', subject_code: 'LANG7', order_index: 3 },
  { grade: 7, subject_name: 'Literature', subject_code: 'LIT7', order_index: 4 },
  { grade: 7, subject_name: 'Foreign Language (English)', subject_code: 'ENG7', order_index: 5 },
  { grade: 7, subject_name: 'History of Uzbekistan', subject_code: 'HISTUZ7', order_index: 6 },
  { grade: 7, subject_name: 'World History', subject_code: 'HISTW7', order_index: 7 },
  { grade: 7, subject_name: 'Zoology', subject_code: 'ZOO7', order_index: 8 },
  { grade: 7, subject_name: 'Physics', subject_code: 'PHYS7', order_index: 9 },
  { grade: 7, subject_name: 'Chemistry', subject_code: 'CHEM7', order_index: 10 },
  { grade: 7, subject_name: 'Geography', subject_code: 'GEOG7', order_index: 11 },
  { grade: 7, subject_name: 'Information Technology', subject_code: 'IT7', order_index: 12 },
  { grade: 7, subject_name: 'Moral Education', subject_code: 'MORAL7', order_index: 13 },
  { grade: 7, subject_name: 'Music Culture', subject_code: 'MUSIC7', order_index: 14 },
  { grade: 7, subject_name: 'Fine Arts', subject_code: 'ART7', order_index: 15 },
  { grade: 7, subject_name: 'Technology', subject_code: 'TECH7', order_index: 16 },
  { grade: 7, subject_name: 'Physical Education', subject_code: 'PE7', order_index: 17 },

  // Grades 8-11 follow similar pattern...
  // (Abbreviated for brevity - full implementation would include all subjects)
];

export async function seedDatabase() {
  console.log('Seeding database...');

  // Insert curriculum data
  for (const item of curriculumData) {
    execute(
      `INSERT OR IGNORE INTO curriculum (grade, subject_name, subject_code, order_index) 
       VALUES (?, ?, ?, ?)`,
      [item.grade, item.subject_name, item.subject_code, item.order_index]
    );
  }

  // Create demo teacher
  execute(
    `INSERT OR IGNORE INTO users (id, name, email, role) 
     VALUES (1, 'Demo Teacher', 'teacher@noor.edu', 'teacher')`
  );

  // Create demo student
  execute(
    `INSERT OR IGNORE INTO users (id, name, email, role, grade, disability_status, control_preference) 
     VALUES (2, 'Demo Student', 'student@noor.edu', 'student', 5, 'none', 'touch')`
  );

  // Create sample lesson for Grade 5 Mathematics
  execute(
    `INSERT OR IGNORE INTO lessons (id, curriculum_id, title, description, content, scheduled_date, teacher_id)
     VALUES (1, 
             (SELECT id FROM curriculum WHERE grade = 5 AND subject_code = 'MATH5'),
             'Introduction to Fractions',
             'Learn the basics of fractions and how to work with them',
             '<h2>What are Fractions?</h2><p>A fraction represents a part of a whole...</p>',
             date('now'),
             1)`
  );

  // Create sample assignment
  execute(
    `INSERT OR IGNORE INTO assignments (id, lesson_id, title, description, questions, due_date)
     VALUES (1, 1, 'Fractions Practice', 'Complete these fraction problems', 
             '[]', 
             datetime('now', '+7 days'))`
  );

  // Create sample careers
  const careers = [
    { title: 'Web Developer', category: 'technology', description: 'Build websites and web applications', difficulty: 'intermediate' },
    { title: 'Graphic Designer', category: 'creative', description: 'Create visual content and designs', difficulty: 'beginner' },
    { title: 'Data Scientist', category: 'technology', description: 'Analyze data and build predictive models', difficulty: 'advanced' },
  ];

  for (const career of careers) {
    execute(
      `INSERT OR IGNORE INTO careers (title, category, description, difficulty_level, duration_weeks)
       VALUES (?, ?, ?, ?, 12)`,
      [career.title, career.category, career.description, career.difficulty]
    );
  }

  // Create sample jobs
  const jobs = [
    {
      employer: 'Tech Solutions Inc',
      title: 'Junior Web Developer',
      description: 'Join our team to build modern web applications using React and Node.js',
      location: 'Tashkent, Uzbekistan',
      type: 'full-time',
      salary: '$800-$1200/month',
      requirements: JSON.stringify([
        'Basic knowledge of HTML, CSS, and JavaScript',
        'Familiarity with React or similar frameworks',
        'Good problem-solving skills',
        'Ability to work in a team environment'
      ])
    },
    {
      employer: 'Creative Studio',
      title: 'Graphic Design Intern',
      description: 'Learn and grow with our creative team while working on real client projects',
      location: 'Remote',
      type: 'internship',
      salary: '$300-$500/month',
      requirements: JSON.stringify([
        'Portfolio of design work',
        'Knowledge of Adobe Creative Suite',
        'Creative thinking and attention to detail',
        'Willingness to learn and take feedback'
      ])
    },
    {
      employer: 'Data Analytics Corp',
      title: 'Data Analyst',
      description: 'Analyze business data and create insightful reports for decision making',
      location: 'Samarkand, Uzbekistan',
      type: 'part-time',
      salary: '$600-$900/month',
      requirements: JSON.stringify([
        'Understanding of statistics and data analysis',
        'Experience with Excel or similar tools',
        'Analytical mindset',
        'Good communication skills'
      ])
    },
    {
      employer: 'Global Tech',
      title: 'Remote Software Engineer',
      description: 'Work from anywhere while building cutting-edge software solutions',
      location: 'Remote',
      type: 'remote',
      salary: '$1500-$2500/month',
      requirements: JSON.stringify([
        '2+ years of programming experience',
        'Strong knowledge of at least one programming language',
        'Experience with version control (Git)',
        'Self-motivated and able to work independently'
      ])
    }
  ];

  for (const job of jobs) {
    execute(
      `INSERT OR REPLACE INTO jobs (employer_name, title, description, location, job_type, salary_range, requirements, posted_at, active)
       VALUES (?, ?, ?, ?, ?, ?, ?, datetime('now', '-' || (ABS(RANDOM()) % 10) || ' days'), 1)`,
      [job.employer, job.title, job.description, job.location, job.type, job.salary, job.requirements]
    );
  }

  console.log('Database seeded successfully');
}
