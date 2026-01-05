'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Briefcase, TrendingUp, Star } from 'lucide-react';
import './careers.css';

interface Career {
  id: number;
  title: string;
  category: string;
  description: string;
  difficulty_level: string;
  duration_weeks: number;
}

export default function CareersPage() {
  const router = useRouter();
  const [careers, setCareers] = useState<Career[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/careers')
      .then(res => res.json())
      .then(data => {
        setCareers(data.careers || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching careers:', err);
        setLoading(false);
      });
  }, []);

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
        <button onClick={() => router.push('/dashboard')} className="back-btn">
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </button>
        
        <div className="header-content">
          <h1>Modern Careers</h1>
          <p>Explore professional paths and build skills for the future</p>
        </div>
      </div>

      <div className="careers-content">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading career paths...</p>
          </div>
        ) : careers.length > 0 ? (
          <div className="careers-grid">
            {careers.map((career, index) => (
              <motion.div
                key={career.id}
                className="career-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -5 }}
                onClick={() => router.push(`/dashboard/careers/${career.id}`)}
              >
                <div className="career-header">
                  <div className="career-icon">
                    <Briefcase size={32} />
                  </div>
                  <div 
                    className="difficulty-badge"
                    style={{ background: getDifficultyColor(career.difficulty_level) }}
                  >
                    {career.difficulty_level}
                  </div>
                </div>

                <h3 className="career-title">{career.title}</h3>
                <p className="career-category">{career.category}</p>
                <p className="career-description">{career.description}</p>

                <div className="career-footer">
                  <div className="career-info">
                    <TrendingUp size={16} />
                    <span>{career.duration_weeks} weeks</span>
                  </div>
                  <div className="career-info">
                    <Star size={16} />
                    <span>High demand</span>
                  </div>
                </div>

                <button className="career-btn">Explore Path →</button>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Briefcase size={64} />
            <h3>No career paths available</h3>
            <p>Check back soon for new opportunities</p>
          </div>
        )}
      </div>
    </main>
  );
}
