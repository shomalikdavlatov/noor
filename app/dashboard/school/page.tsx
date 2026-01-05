'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { BookOpen, ClipboardList, BarChart3, ArrowLeft } from 'lucide-react';
import './school.css';

interface Lesson {
  id: number;
  title: string;
  subject: string;
  scheduled_date: string;
}

export default function SchoolPage() {
  const router = useRouter();
  const [todayLessons, setTodayLessons] = useState<Lesson[]>([]);
  const [pendingAssignments, setPendingAssignments] = useState(3);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const name = localStorage.getItem('userName') || 'Student';
    setUserName(name);

    // Fetch today's lessons
    fetch('/api/lessons')
      .then(res => res.json())
      .then(data => setTodayLessons(data.lessons || []))
      .catch(err => console.error('Error fetching lessons:', err));
  }, []);

  const sections = [
    {
      id: 'lessons',
      title: 'Lessons',
      description: 'View your daily schedule and lesson materials',
      icon: BookOpen,
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      path: '/dashboard/school/lessons',
      count: todayLessons.length,
      countLabel: 'Today',
    },
    {
      id: 'practice',
      title: 'Practice',
      description: 'Complete assignments and exercises',
      icon: ClipboardList,
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      path: '/dashboard/school/practice',
      count: pendingAssignments,
      countLabel: 'Pending',
    },
    {
      id: 'control',
      title: 'Progress',
      description: 'Track your academic performance',
      icon: BarChart3,
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      path: '/dashboard/school/control',
      count: '92%',
      countLabel: 'Overall',
    },
  ];

  return (
    <main className="school-container">
      <div className="school-header">
        <button onClick={() => router.push('/dashboard')} className="back-btn">
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </button>
        
        <div className="header-content">
          <h1>School</h1>
          <p>Welcome back, {userName}! Ready to learn today?</p>
        </div>
      </div>

      <div className="school-grid">
        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="school-card"
              onClick={() => router.push(section.path)}
              style={{ background: section.color }}
            >
              <div className="card-icon">
                <Icon size={40} strokeWidth={1.5} />
              </div>
              
              <div className="card-content">
                <h2>{section.title}</h2>
                <p>{section.description}</p>
              </div>

              <div className="card-badge">
                <div className="badge-count">{section.count}</div>
                <div className="badge-label">{section.countLabel}</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Overview */}
      <motion.div
        className="overview-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h3>Today's Schedule</h3>
        {todayLessons.length > 0 ? (
          <div className="lessons-list">
            {todayLessons.map((lesson) => (
              <div key={lesson.id} className="lesson-item">
                <div className="lesson-subject">{lesson.subject}</div>
                <div className="lesson-title">{lesson.title}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <BookOpen size={48} />
            <p>No lessons scheduled for today</p>
          </div>
        )}
      </motion.div>
    </main>
  );
}
