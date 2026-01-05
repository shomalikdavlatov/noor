'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Building2, MapPin, Briefcase, DollarSign, Clock, Search } from 'lucide-react';
import './jobs.css';

interface Job {
  id: number;
  employer_name: string;
  title: string;
  description: string;
  location: string;
  job_type: string;
  salary_range: string;
  posted_at: string;
}

export default function JobsPage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/jobs')
      .then(res => res.json())
      .then(data => {
        setJobs(data.jobs || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching jobs:', err);
        setLoading(false);
      });
  }, []);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.employer_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || job.job_type === filterType;
    return matchesSearch && matchesType;
  });

  const getJobTypeColor = (type: string) => {
    switch (type) {
      case 'full-time': return '#43e97b';
      case 'part-time': return '#4facfe';
      case 'internship': return '#f093fb';
      case 'remote': return '#fbbf24';
      default: return '#667eea';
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

  return (
    <main className="jobs-container">
      <div className="jobs-header">
        <button onClick={() => router.push('/dashboard')} className="back-btn">
          <ArrowLeft size={20} />
          <span>Back to Dashboard</span>
        </button>
        
        <div className="header-content">
          <h1>Job Market</h1>
          <p>Find opportunities that match your skills and aspirations</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="search-section">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search jobs or companies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-buttons">
          {['all', 'full-time', 'part-time', 'internship', 'remote'].map(type => (
            <button
              key={type}
              className={`filter-btn ${filterType === type ? 'active' : ''}`}
              onClick={() => setFilterType(type)}
            >
              {type === 'all' ? 'All Jobs' : type.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </button>
          ))}
        </div>
      </div>

      <div className="jobs-content">
        {loading ? (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading job opportunities...</p>
          </div>
        ) : filteredJobs.length > 0 ? (
          <div className="jobs-grid">
            {filteredJobs.map((job, index) => (
              <motion.div
                key={job.id}
                className="job-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => router.push(`/dashboard/jobs/${job.id}`)}
              >
                <div className="job-header">
                  <div className="company-icon">
                    <Building2 size={32} />
                  </div>
                  <div className="job-meta">
                    <h3 className="job-title">{job.title}</h3>
                    <p className="company-name">{job.employer_name}</p>
                  </div>
                </div>

                <p className="job-description">{job.description}</p>

                <div className="job-details">
                  <div className="job-detail">
                    <MapPin size={16} />
                    <span>{job.location}</span>
                  </div>
                  <div className="job-detail">
                    <Briefcase size={16} />
                    <span 
                      className="job-type-badge"
                      style={{ background: getJobTypeColor(job.job_type) }}
                    >
                      {job.job_type}
                    </span>
                  </div>
                  {job.salary_range && (
                    <div className="job-detail">
                      <DollarSign size={16} />
                      <span>{job.salary_range}</span>
                    </div>
                  )}
                  <div className="job-detail">
                    <Clock size={16} />
                    <span>{getDaysAgo(job.posted_at)}</span>
                  </div>
                </div>

                <button className="apply-btn">View Details →</button>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Building2 size={64} />
            <h3>No jobs found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </main>
  );
}
