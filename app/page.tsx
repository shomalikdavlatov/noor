'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import './intro.css';

// Pre-generated positions to avoid hydration mismatch
const particlePositions = [
  { left: 29.93, top: 27.45 },
  { left: 51.76, top: 33.93 },
  { left: 36.78, top: 1.27 },
  { left: 91.42, top: 32.42 },
  { left: 25.98, top: 0.01 },
  { left: 43.02, top: 68.27 },
  { left: 10.36, top: 21.57 },
  { left: 77.56, top: 23.41 },
  { left: 15.69, top: 93.77 },
  { left: 5.63, top: 91.71 },
  { left: 50.75, top: 8.11 },
  { left: 21.84, top: 90.98 },
  { left: 5.00, top: 80.20 },
  { left: 30.65, top: 12.29 },
  { left: 32.18, top: 60.77 },
  { left: 32.67, top: 69.54 },
  { left: 79.93, top: 53.56 },
  { left: 2.63, top: 49.87 },
  { left: 55.34, top: 96.78 },
  { left: 44.72, top: 93.86 },
];

export default function IntroPage() {
  const router = useRouter();
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    // Animation completes after 2 seconds
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="intro-container">
      <div className="intro-content">
        <motion.div
          className="logo-container"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 260,
            damping: 20,
            duration: 1.5,
          }}
        >
          <motion.div
            className="logo-circle"
            animate={{
              boxShadow: [
                '0 0 20px rgba(59, 130, 246, 0.5)',
                '0 0 60px rgba(59, 130, 246, 0.8)',
                '0 0 20px rgba(59, 130, 246, 0.5)',
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <img src="/logo.png" alt="logo" />
          </motion.div>
        </motion.div>

        <motion.h1
          className="platform-name"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Noor
        </motion.h1>

        <motion.p
          className="slogan"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          Illuminating Every Student's Path to Success
        </motion.p>

        <motion.p
          className="subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        >
          Powered by AI Cho'lpon - Your Compassionate Learning Companion
        </motion.p>

        {!isAnimating && (
          <motion.div
            className="intro-actions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <button
              onClick={() => router.push('/login')}
              className="btn btn-primary btn-lg intro-btn"
              aria-label="Sign in to your Noor account"
            >
              Sign In
            </button>
            <button
              onClick={() => router.push('/register')}
              className="btn btn-secondary btn-lg intro-btn"
              aria-label="Create a new Noor account"
            >
              Create Account
            </button>
          </motion.div>
        )}
      </div>

      {/* Background decoration */}
      <div className="bg-decoration" aria-hidden="true">
        {particlePositions.map((pos, i) => (
          <motion.div
            key={i}
            className="floating-particle"
            style={{
              left: `${pos.left}%`,
              top: `${pos.top}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + (i % 3),
              repeat: Infinity,
              delay: (i % 5) * 0.4,
            }}
          />
        ))}
      </div>
    </main>
  );
}
