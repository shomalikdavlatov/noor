'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Clock, Calendar } from 'lucide-react';
import '../school.css';

interface Lesson {
  id: number;
  title: string;
  description: string;
  subject: string;
  grade: number;
  scheduled_date: string;
  duration_minutes: number;
}

export default function LessonsPage() {
  const router = useRouter();
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/lessons')
      .then(res => res.json())
      .then(data => {
        setLessons(data.lessons || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching lessons:', err);
        setLoading(false);
      });
  }, []);

  return (
    <main className="school-container">
      <div className="school-header">
        <button onClick={() => router.push('/dashboard/school')} className="back-btn">
          <ArrowLeft size={20} />
          <span>Back to School</span>
        </button>
        
        <div className="header-content">
          <h1>Today's Lessons</h1>
          <p>Your personalized learning schedule</p>
        </div>
      </div>

      <div className="lessons-container">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading your lessons...</p>
          </div>
        ) : lessons.length > 0 ? (
          <div className="lessons-grid">
            {lessons.map((lesson, index) => (
              <motion.div
                key={lesson.id}
                className="lesson-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => router.push(`/dashboard/school/lessons/${lesson.id}`)}
              >
                <div className="lesson-header">
                  <div className="lesson-icon">
                    <BookOpen size={24} />
                  </div>
                  <div className="lesson-meta">
                    <span className="lesson-subject">{lesson.subject}</span>
                    <span className="lesson-grade">Grade {lesson.grade}</span>
                  </div>
                </div>

                <h3 className="lesson-title">{lesson.title}</h3>
                <p className="lesson-description">{lesson.description}</p>

                <div className="lesson-footer">
                  <div className="lesson-info">
                    <Calendar size={16} />
                    <span>{new Date(lesson.scheduled_date).toLocaleDateString()}</span>
                  </div>
                  <div className="lesson-info">
                    <Clock size={16} />
                    <span>{lesson.duration_minutes} min</span>
                  </div>
                </div>

                <button className="lesson-btn">Start Lesson →</button>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <BookOpen size={64} />
            <h3>No lessons scheduled for today</h3>
            <p>Check back tomorrow or explore other sections</p>
            <button 
              className="btn btn-primary"
              onClick={() => router.push('/dashboard')}
            >
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
