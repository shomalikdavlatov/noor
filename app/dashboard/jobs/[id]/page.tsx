'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Building2, MapPin, Briefcase, DollarSign, Clock, Send } from 'lucide-react';
import '../jobs.css';

interface Job {
  id: number;
  employer_name: string;
  employer_email: string;
  title: string;
  description: string;
  requirements: string;
  location: string;
  job_type: string;
  salary_range: string;
  posted_at: string;
}

export default function JobDetailPage() {
  const router = useRouter();
  const params = useParams();
  const jobId = params.id;
  
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');

  useEffect(() => {
    fetch(`/api/jobs/${jobId}`)
      .then(res => res.json())
      .then(data => {
        setJob(data.job);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching job:', err);
        setLoading(false);
      });
  }, [jobId]);

  const handleApply = async () => {
    const userId = localStorage.getItem('userId') || '2';
    
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          job_id: jobId,
          student_id: userId,
          cover_letter: coverLetter,
        }),
      });

      if (response.ok) {
        alert('Application submitted successfully! The employer will review your application.');
        router.push('/dashboard/jobs');
      }
    } catch (error) {
      console.error('Application error:', error);
      alert('Failed to submit application. Please try again.');
    }
  };

  const getDaysAgo = (dateString: string) => {
    const posted = new Date(dateString);
    const now = new Date();
    const days = Math.floor((now.getTime() - posted.getTime()) / (1000 * 60 * 60 * 24));
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    return `${days} days ago`;
  };

  const getJobTypeColor = (type: string) => {
    switch (type) {
      case 'full-time': return '#43e97b';
      case 'part-time': return '#4facfe';
      case 'internship': return '#f093fb';
      case 'remote': return '#fbbf24';
      default: return '#667eea';
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading job details...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="error-container">
        <h2>Job not found</h2>
        <button onClick={() => router.push('/dashboard/jobs')} className="btn btn-primary">
          Back to Jobs
        </button>
      </div>
    );
  }

  const requirements = job.requirements ? JSON.parse(job.requirements) : [];

  return (
    <main className="jobs-container">
      <div className="jobs-header">
        <button onClick={() => router.push('/dashboard/jobs')} className="back-btn">
          <ArrowLeft size={20} />
          <span>Back to Jobs</span>
        </button>
      </div>

      <div className="job-detail-container">
        {/* Job Header */}
        <motion.div
          className="job-detail-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="company-icon-large">
            <Building2 size={48} />
          </div>
          <div className="job-detail-info">
            <h1>{job.title}</h1>
            <p className="company-name-large">{job.employer_name}</p>
            
            <div className="job-detail-meta">
              <div className="meta-item">
                <MapPin size={18} />
                <span>{job.location}</span>
              </div>
              <div className="meta-item">
                <Briefcase size={18} />
                <span 
                  className="job-type-badge"
                  style={{ background: getJobTypeColor(job.job_type) }}
                >
                  {job.job_type}
                </span>
              </div>
              {job.salary_range && (
                <div className="meta-item">
                  <DollarSign size={18} />
                  <span>{job.salary_range}</span>
                </div>
              )}
              <div className="meta-item">
                <Clock size={18} />
                <span>Posted {getDaysAgo(job.posted_at)}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Job Description */}
        <motion.div
          className="job-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2>About this role</h2>
          <p className="job-full-description">{job.description}</p>
        </motion.div>

        {/* Requirements */}
        {requirements.length > 0 && (
          <motion.div
            className="job-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2>Requirements</h2>
            <ul className="requirements-list">
              {requirements.map((req: string, index: number) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* AI Assistance */}
        <motion.div
          className="ai-assistance-box"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3>💡 AI Cho'lpon's Application Tips</h3>
          <p>
            This position looks like a great match for your skills! When applying, highlight your 
            relevant experience and show enthusiasm for the role. I can help you craft a compelling 
            cover letter that showcases your strengths.
          </p>
        </motion.div>

        {/* Application Form */}
        {!showApplicationForm ? (
          <div className="apply-section">
            <button 
              className="btn btn-primary btn-lg"
              onClick={() => setShowApplicationForm(true)}
            >
              <Send size={20} />
              Apply for this position
            </button>
          </div>
        ) : (
          <motion.div
            className="application-form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
          >
            <h2>Submit Your Application</h2>
            <p className="form-description">
              Tell the employer why you're a great fit for this role
            </p>

            <div className="form-group">
              <label className="form-label">Cover Letter</label>
              <textarea
                className="form-textarea"
                placeholder="Explain why you're interested in this position and what makes you a good candidate..."
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows={8}
              />
            </div>

            <div className="form-actions">
              <button 
                className="btn btn-secondary"
                onClick={() => setShowApplicationForm(false)}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary"
                onClick={handleApply}
                disabled={!coverLetter.trim()}
              >
                <Send size={20} />
                Submit Application
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </main>
  );
}
