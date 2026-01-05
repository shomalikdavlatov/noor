'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, ClipboardCheck, Award, RefreshCw } from 'lucide-react';
import './test.css';

interface Question {
  id: number;
  question: string;
  options: string[];
}

const sampleQuestions: Question[] = [
  {
    id: 1,
    question: 'Which of the following best describes your problem-solving approach?',
    options: [
      'I analyze data and use logical reasoning',
      'I brainstorm creative solutions',
      'I collaborate with others to find answers',
      'I follow established procedures'
    ]
  },
  {
    id: 2,
    question: 'What type of work environment do you prefer?',
    options: [
      'Fast-paced and dynamic',
      'Structured and organized',
      'Creative and flexible',
      'Collaborative and social'
    ]
  },
  {
    id: 3,
    question: 'Which skill are you most confident in?',
    options: [
      'Technical and analytical skills',
      'Communication and interpersonal skills',
      'Creative and artistic abilities',
      'Leadership and management'
    ]
  },
  {
    id: 4,
    question: 'How do you handle challenges?',
    options: [
      'Research and learn new approaches',
      'Seek advice from mentors',
      'Try different creative solutions',
      'Break it down into smaller tasks'
    ]
  },
  {
    id: 5,
    question: 'What motivates you most in your work?',
    options: [
      'Solving complex problems',
      'Helping others succeed',
      'Creating something new',
      'Achieving measurable results'
    ]
  }
];

export default function CareerTestPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [score, setScore] = useState(0);

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex];
    setAnswers(newAnswers);

    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate score (simplified)
      const finalScore = Math.floor((newAnswers.length / sampleQuestions.length) * 100);
      setScore(finalScore);
      setShowResults(true);
    }
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResults(false);
    setScore(0);
  };

  const passed = score >= 70;

  if (showResults) {
    return (
      <main className="test-container">
        <div className="test-header">
          <button onClick={() => router.push('/dashboard')} className="back-btn">
            <ArrowLeft size={20} />
            <span>Back to Dashboard</span>
          </button>
        </div>

        <motion.div
          className="results-container"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className={`results-card ${passed ? 'passed' : 'retry'}`}>
            <div className="results-icon">
              {passed ? <Award size={64} /> : <RefreshCw size={64} />}
            </div>

            <h1>{passed ? 'Congratulations!' : 'Keep Learning!'}</h1>
            <p className="results-message">
              {passed
                ? "You've demonstrated excellent skills and understanding!"
                : "You're on the right path! Let's work together to strengthen your skills."}
            </p>

            <div className="score-display">
              <div className="score-circle">
                <span className="score-value">{score}%</span>
                <span className="score-label">Your Score</span>
              </div>
            </div>

            {passed ? (
              <div className="certificate-section">
                <div className="certificate-preview">
                  <Award size={48} />
                  <h3>Certificate of Completion</h3>
                  <p>This certifies that you have successfully completed the career readiness assessment</p>
                  <button className="btn btn-primary">Download Certificate</button>
                </div>
              </div>
            ) : (
              <div className="retry-section">
                <h3>AI Cho'lpon's Guidance</h3>
                <p className="ai-message">
                  Don't worry! Learning is a journey, not a race. I've identified some areas where we can work together:
                </p>
                <ul className="improvement-list">
                  <li>Review problem-solving techniques</li>
                  <li>Practice with more examples</li>
                  <li>Explore related career modules</li>
                </ul>
                <button className="btn btn-secondary" onClick={handleRetry}>
                  <RefreshCw size={20} />
                  Try Again
                </button>
              </div>
            )}

            <div className="results-actions">
              <button className="btn btn-secondary" onClick={() => router.push('/dashboard/careers')}>
                Explore Careers
              </button>
              {passed && (
                <button className="btn btn-primary" onClick={() => router.push('/dashboard/jobs')}>
                  Browse Jobs
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="test-container">
      <div className="test-header">
        <button onClick={() => router.push('/dashboard')} className="back-btn">
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </button>
        
        <div className="header-content">
          <h1>Career Readiness Test</h1>
          <p>Assess your skills and earn your certificate</p>
        </div>
      </div>

      <div className="test-content">
        {/* Progress Bar */}
        <div className="progress-container">
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${((currentQuestion + 1) / sampleQuestions.length) * 100}%` }}
            />
          </div>
          <span className="progress-text">
            Question {currentQuestion + 1} of {sampleQuestions.length}
          </span>
        </div>

        {/* Question Card */}
        <motion.div
          key={currentQuestion}
          className="question-card"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          <div className="question-number">Question {currentQuestion + 1}</div>
          <h2 className="question-text">{sampleQuestions[currentQuestion].question}</h2>

          <div className="options-grid">
            {sampleQuestions[currentQuestion].options.map((option, index) => (
              <motion.button
                key={index}
                className="option-btn"
                onClick={() => handleAnswer(index)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="option-letter">{String.fromCharCode(65 + index)}</span>
                <span className="option-text">{option}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* AI Cho'lpon Encouragement */}
        <motion.div
          className="encouragement-box"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <ClipboardCheck size={24} />
          <p>Take your time and choose the answer that best represents you. There are no wrong answers!</p>
        </motion.div>
      </div>
    </main>
  );
}
