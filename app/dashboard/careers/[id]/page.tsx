'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Briefcase, Clock, TrendingUp, CheckCircle, Play } from 'lucide-react';
import '../careers.css';

interface Career {
  id: number;
  title: string;
  category: string;
  description: string;
  difficulty_level: string;
  duration_weeks: number;
  requirements?: string;
}

interface Module {
  id: number;
  title: string;
  completed: boolean;
}

export default function CareerDetailPage() {
  const router = useRouter();
  const params = useParams();
  const careerId = params.id;
  
  const [career, setCareer] = useState<Career | null>(null);
  const [loading, setLoading] = useState(true);

  // Sample modules (in production, fetch from API)
  const modules: Module[] = [
    { id: 1, title: 'Introduction to the Field', completed: false },
    { id: 2, title: 'Core Concepts and Fundamentals', completed: false },
    { id: 3, title: 'Practical Skills Development', completed: false },
    { id: 4, title: 'Advanced Techniques', completed: false },
    { id: 5, title: 'Real-world Projects', completed: false },
    { id: 6, title: 'Industry Best Practices', completed: false },
  ];

  useEffect(() => {
    fetch(`/api/careers/${careerId}`)
      .then(res => res.json())
      .then(data => {
        setCareer(data.career);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching career:', err);
        setLoading(false);
      });
  }, [careerId]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading career details...</p>
      </div>
    );
  }

  if (!career) {
    return (
      <div className="error-container">
        <h2>Career not found</h2>
        <button onClick={() => router.push('/dashboard/careers')} className="btn btn-primary">
          Back to Careers
        </button>
      </div>
    );
  }

  const getDifficultyColor = (level: string) => {
    switch (level) {
      case 'beginner': return '#43e97b';
      case 'intermediate': return '#4facfe';
      case 'advanced': return '#f093fb';
      default: return '#667eea';
    }
  };

  return (
    <main className="careers-container">
      <div className="careers-header">
        <button onClick={() => router.push('/dashboard/careers')} className="back-btn">
          <ArrowLeft size={20} />
          <span>Back to Careers</span>
        </button>
      </div>

      <div className="career-detail-container">
        {/* Header */}
        <motion.div
          className="career-detail-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="career-icon-large">
            <Briefcase size={48} />
          </div>
          <div className="career-detail-info">
            <div className="career-badges">
              <span 
                className="difficulty-badge"
                style={{ background: getDifficultyColor(career.difficulty_level) }}
              >
                {career.difficulty_level}
              </span>
              <span className="category-badge">{career.category}</span>
            </div>
            <h1>{career.title}</h1>
            <p className="career-detail-description">{career.description}</p>
            
            <div className="career-meta">
              <div className="meta-item">
                <Clock size={20} />
                <span>{career.duration_weeks} weeks</span>
              </div>
              <div className="meta-item">
                <TrendingUp size={20} />
                <span>High demand</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Learning Path */}
        <motion.div
          className="learning-path"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2>Learning Path</h2>
          <p className="section-description">
            Complete these modules to master {career.title}
          </p>

          <div className="modules-list">
            {modules.map((module, index) => (
              <motion.div
                key={module.id}
                className={`module-card ${module.completed ? 'completed' : ''}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="module-number">{index + 1}</div>
                <div className="module-content">
                  <h3>{module.title}</h3>
                  {module.completed ? (
                    <span className="module-status completed">
                      <CheckCircle size={16} />
                      Completed
                    </span>
                  ) : (
                    <span className="module-status">Not started</span>
                  )}
                </div>
                <button className="module-btn">
                  {module.completed ? 'Review' : 'Start'} <Play size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI Guidance */}
        <motion.div
          className="ai-guidance-box"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3>💡 AI Cho'lpon's Guidance</h3>
          <p>
            Based on your interests and abilities, this career path is a great fit for you! 
            I'll be here to help you every step of the way. Let's start with the fundamentals 
            and build your skills progressively.
          </p>
          <button className="btn btn-primary">Get Personalized Advice</button>
        </motion.div>

        {/* Action Buttons */}
        <div className="career-actions">
          <button className="btn btn-secondary" onClick={() => router.push('/dashboard/test')}>
            Take Assessment
          </button>
          <button className="btn btn-primary">
            Start Learning
          </button>
        </div>
      </div>
    </main>
  );
}
