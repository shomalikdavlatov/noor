'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, ClipboardCheck, Building2, Sparkles } from 'lucide-react';
import { useAIAssistant } from '@/components/ai/AIAssistantContext';
import './dashboard.css';

export default function DashboardPage() {
  const router = useRouter();
  const { openAssistant } = useAIAssistant();
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const name = localStorage.getItem('userName');
    if (!name) {
      router.push('/register');
    } else {
      setUserName(name);
    }
  }, [router]);

  const sections = [
    {
      id: 'school',
      title: 'School',
      description: 'Access your lessons, assignments, and academic progress',
      icon: GraduationCap,
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      path: '/dashboard/school',
    },
    {
      id: 'careers',
      title: 'Modern Careers',
      description: 'Explore professional paths and learn new skills',
      icon: Briefcase,
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      path: '/dashboard/careers',
    },
    {
      id: 'test',
      title: 'Career Test',
      description: 'Assess your skills and earn certificates',
      icon: ClipboardCheck,
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      path: '/dashboard/test',
    },
    {
      id: 'jobs',
      title: 'Job Market',
      description: 'Find opportunities and connect with employers',
      icon: Building2,
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      path: '/dashboard/jobs',
    },
  ];

  return (
    <main className="dashboard-container">
      {/* Header */}
      <motion.header
        className="dashboard-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="header-content">
          <div>
            <h1>Welcome back, {userName}!</h1>
            <p>What would you like to explore today?</p>
          </div>
          <button 
            className="ai-assistant-btn" 
            onClick={openAssistant}
            aria-label="Open AI Cho'lpon assistant"
          >
            <Sparkles size={20} aria-hidden="true" />
            <span>AI Cho'lpon</span>
          </button>
        </div>
      </motion.header>

      {/* Main Navigation Hub */}
      <nav aria-label="Main dashboard navigation" className="hub-container">
        <motion.div
          className="hub-grid"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <motion.button
                key={section.id}
                variants={{
                  hidden: { opacity: 0, scale: 0.8, y: 20 },
                  visible: { opacity: 1, scale: 1, y: 0 },
                }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.98 }}
                className="hub-card"
                onClick={() => router.push(section.path)}
                style={{ background: section.color }}
                aria-label={`Navigate to ${section.title}: ${section.description}`}
              >
                <div className="hub-card-content">
                  <div className="hub-icon">
                    <Icon size={48} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h2>{section.title}</h2>
                  <p>{section.description}</p>
                </div>

                {/* Animated background pattern */}
                <div className="hub-card-pattern" aria-hidden="true">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="pattern-circle"
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.2, 0.1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.5,
                      }}
                    />
                  ))}
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Central decoration */}
        <div className="hub-center-decoration">
          <motion.div
            className="center-circle"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <div className="circle-segment" />
            <div className="circle-segment" />
            <div className="circle-segment" />
            <div className="circle-segment" />
          </motion.div>
        </div>
      </nav>

      {/* Quick Stats */}
      <motion.div
        className="quick-stats"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="stat-card">
          <div className="stat-value">5</div>
          <div className="stat-label">Lessons Today</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">3</div>
          <div className="stat-label">Pending Assignments</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">92%</div>
          <div className="stat-label">Overall Progress</div>
        </div>
      </motion.div>
    </main>
  );
}
