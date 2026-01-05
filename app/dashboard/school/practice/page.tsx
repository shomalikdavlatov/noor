'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, ClipboardList, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import '../school.css';

interface Assignment {
  id: number;
  title: string;
  description: string;
  lesson_title: string;
  subject: string;
  due_date: string;
  max_score: number;
  submitted: boolean;
}

export default function PracticePage() {
  const router = useRouter();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem('userId') || '2';
    fetch(`/api/assignments?userId=${userId}`)
      .then(res => res.json())
      .then(data => {
        setAssignments(data.assignments || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching assignments:', err);
        setLoading(false);
      });
  }, []);

  const filteredAssignments = assignments.filter(assignment => {
    if (filter === 'pending') return !assignment.submitted;
    if (filter === 'completed') return assignment.submitted;
    return true;
  });

  const getDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate);
    const now = new Date();
    const diff = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  return (
    <main className="school-container">
      <div className="school-header">
        <button onClick={() => router.push('/dashboard/school')} className="back-btn">
          <ArrowLeft size={20} />
          <span>Back to School</span>
        </button>
        
        <div className="header-content">
          <h1>Practice & Assignments</h1>
          <p>Complete your assignments and track your progress</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        <button
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Assignments
        </button>
        <button
          className={`filter-tab ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button
          className={`filter-tab ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <div className="assignments-container">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading assignments...</p>
          </div>
        ) : filteredAssignments.length > 0 ? (
          <div className="assignments-grid">
            {filteredAssignments.map((assignment, index) => {
              const daysUntilDue = getDaysUntilDue(assignment.due_date);
              const isOverdue = daysUntilDue < 0 && !assignment.submitted;
              const isDueSoon = daysUntilDue <= 2 && daysUntilDue >= 0 && !assignment.submitted;

              return (
                <motion.div
                  key={assignment.id}
                  className={`assignment-card ${assignment.submitted ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={() => router.push(`/dashboard/school/practice/${assignment.id}`)}
                >
                  <div className="assignment-header">
                    <div className="assignment-icon">
                      {assignment.submitted ? (
                        <CheckCircle size={24} />
                      ) : (
                        <ClipboardList size={24} />
                      )}
                    </div>
                    <div className="assignment-meta">
                      <span className="assignment-subject">{assignment.subject}</span>
                      <span className="assignment-lesson">{assignment.lesson_title}</span>
                    </div>
                  </div>

                  <h3 className="assignment-title">{assignment.title}</h3>
                  <p className="assignment-description">{assignment.description}</p>

                  <div className="assignment-footer">
                    <div className="assignment-info">
                      <Clock size={16} />
                      {assignment.submitted ? (
                        <span className="status-submitted">Submitted</span>
                      ) : isOverdue ? (
                        <span className="status-overdue">Overdue</span>
                      ) : isDueSoon ? (
                        <span className="status-due-soon">Due in {daysUntilDue} day{daysUntilDue !== 1 ? 's' : ''}</span>
                      ) : (
                        <span>Due {new Date(assignment.due_date).toLocaleDateString()}</span>
                      )}
                    </div>
                    <div className="assignment-score">
                      {assignment.max_score} points
                    </div>
                  </div>

                  {!assignment.submitted && (
                    <button className="assignment-btn">
                      {isOverdue ? 'Submit Now' : 'Start Assignment'} →
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <ClipboardList size={64} />
            <h3>No {filter !== 'all' ? filter : ''} assignments</h3>
            <p>
              {filter === 'completed'
                ? "You haven't completed any assignments yet"
                : filter === 'pending'
                ? 'Great job! No pending assignments'
                : 'No assignments available'}
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
