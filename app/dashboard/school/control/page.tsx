'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Users, BookOpen, TrendingUp, Award } from 'lucide-react';
import '../school.css';

interface StudentProgress {
  id: number;
  name: string;
  grade: number;
  assignments_completed: number;
  assignments_total: number;
  average_score: number;
}

export default function ControlPage() {
  const router = useRouter();
  const [students, setStudents] = useState<StudentProgress[]>([
    {
      id: 2,
      name: 'Demo Student',
      grade: 5,
      assignments_completed: 8,
      assignments_total: 10,
      average_score: 87
    },
    {
      id: 3,
      name: 'Sarah Johnson',
      grade: 5,
      assignments_completed: 10,
      assignments_total: 10,
      average_score: 95
    },
    {
      id: 4,
      name: 'Ahmed Ali',
      grade: 5,
      assignments_completed: 7,
      assignments_total: 10,
      average_score: 78
    }
  ]);

  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return '#43e97b';
    if (percentage >= 70) return '#4facfe';
    if (percentage >= 50) return '#fbbf24';
    return '#f87171';
  };

  const getGradeLetter = (score: number) => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
  };

  return (
    <main className="school-container">
      <div className="school-header">
        <button onClick={() => router.push('/dashboard/school')} className="back-btn">
          <ArrowLeft size={20} />
          <span>Back to School</span>
        </button>
        
        <div className="header-content">
          <h1>Academic Progress</h1>
          <p>Monitor student performance and track achievements</p>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="stats-grid">
        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="stat-icon" style={{ background: '#667eea' }}>
            <Users size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{students.length}</div>
            <div className="stat-label">Total Students</div>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="stat-icon" style={{ background: '#43e97b' }}>
            <BookOpen size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">
              {Math.round(students.reduce((acc, s) => acc + (s.assignments_completed / s.assignments_total * 100), 0) / students.length)}%
            </div>
            <div className="stat-label">Avg Completion</div>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="stat-icon" style={{ background: '#4facfe' }}>
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">
              {Math.round(students.reduce((acc, s) => acc + s.average_score, 0) / students.length)}%
            </div>
            <div className="stat-label">Class Average</div>
          </div>
        </motion.div>

        <motion.div
          className="stat-card"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="stat-icon" style={{ background: '#f093fb' }}>
            <Award size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{students.filter(s => s.average_score >= 90).length}</div>
            <div className="stat-label">Top Performers</div>
          </div>
        </motion.div>
      </div>

      {/* Student Progress Table */}
      <motion.div
        className="progress-table-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2>Student Progress</h2>
        <div className="progress-table">
          <div className="table-header">
            <div className="table-cell">Student Name</div>
            <div className="table-cell">Grade</div>
            <div className="table-cell">Completion</div>
            <div className="table-cell">Average Score</div>
            <div className="table-cell">Grade Letter</div>
            <div className="table-cell">Actions</div>
          </div>

          {students.map((student, index) => {
            const completionPercentage = (student.assignments_completed / student.assignments_total) * 100;
            
            return (
              <motion.div
                key={student.id}
                className="table-row"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <div className="table-cell">
                  <div className="student-info">
                    <div className="student-avatar">{student.name.charAt(0)}</div>
                    <span>{student.name}</span>
                  </div>
                </div>
                <div className="table-cell">{student.grade}</div>
                <div className="table-cell">
                  <div className="progress-bar-small">
                    <div 
                      className="progress-fill-small"
                      style={{ 
                        width: `${completionPercentage}%`,
                        background: getProgressColor(completionPercentage)
                      }}
                    />
                  </div>
                  <span className="progress-text-small">
                    {student.assignments_completed}/{student.assignments_total}
                  </span>
                </div>
                <div className="table-cell">
                  <span className="score-badge" style={{ background: getProgressColor(student.average_score) }}>
                    {student.average_score}%
                  </span>
                </div>
                <div className="table-cell">
                  <span className="grade-badge">{getGradeLetter(student.average_score)}</span>
                </div>
                <div className="table-cell">
                  <button className="btn-small btn-primary">View Details</button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </main>
  );
}
