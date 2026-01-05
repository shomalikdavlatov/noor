'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { User, GraduationCap, Accessibility, Settings, Lock } from 'lucide-react';
import './register.css';

type DisabilityStatus = 'none' | 'visual' | 'hearing' | 'motor' | 'cognitive';
type ControlPreference = 'touch' | 'voice' | 'keyboard' | 'eye-tracking';

interface FormData {
  name: string;
  email: string;
  password: string;
  grade: number;
  school: string;
  disabilityStatus: DisabilityStatus;
  controlPreference: ControlPreference;
  voiceEnabled: boolean;
  subtitlesEnabled: boolean;
  highContrast: boolean;
}

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    grade: 5,
    school: '',
    disabilityStatus: 'none',
    controlPreference: 'touch',
    voiceEnabled: false,
    subtitlesEnabled: false,
    highContrast: false,
  });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        // Store user session
        localStorage.setItem('userId', data.userId);
        localStorage.setItem('userName', formData.name);
        router.push('/dashboard');
      }
    } catch (error) {
      console.error('Registration error:', error);
    }
  };

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  // Auto-enable accessibility features based on disability status
  const handleDisabilityChange = (status: DisabilityStatus) => {
    const updates: Partial<FormData> = { disabilityStatus: status };
    
    if (status === 'visual') {
      updates.voiceEnabled = true;
      updates.controlPreference = 'voice';
    } else if (status === 'hearing') {
      updates.subtitlesEnabled = true;
    } else if (status === 'motor') {
      updates.controlPreference = 'voice';
    }
    
    updateFormData(updates);
  };

  return (
    <main className="register-container">
      <div className="register-card">
        <div className="register-header">
          <h1>Welcome to Noor</h1>
          <p>Let's personalize your learning experience</p>
          
          {/* Progress indicator */}
          <div className="progress-bar">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`progress-step ${s <= step ? 'active' : ''} ${s < step ? 'completed' : ''}`}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="form-step"
            >
              <div className="step-icon">
                <User size={48} />
              </div>
              <h2>Personal Information</h2>
              
              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => updateFormData({ name: e.target.value })}
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  autoFocus
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  className="form-input"
                  value={formData.email}
                  onChange={(e) => updateFormData({ email: e.target.value })}
                  placeholder="your.email@example.com"
                  autoComplete="email"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  className="form-input"
                  value={formData.password}
                  onChange={(e) => updateFormData({ password: e.target.value })}
                  placeholder="Create a secure password"
                  autoComplete="new-password"
                  required
                  minLength={6}
                  aria-describedby="password-hint"
                />
                <p id="password-hint" className="form-hint">At least 6 characters</p>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label" htmlFor="grade">Grade</label>
                  <select
                    id="grade"
                    className="form-select"
                    value={formData.grade}
                    onChange={(e) => updateFormData({ grade: parseInt(e.target.value) })}
                  >
                    {[...Array(11)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        Grade {i + 1}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="school">School</label>
                  <input
                    id="school"
                    type="text"
                    className="form-input"
                    value={formData.school}
                    onChange={(e) => updateFormData({ school: e.target.value })}
                    placeholder="School name"
                    autoComplete="organization"
                  />
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="form-step"
            >
              <div className="step-icon">
                <Accessibility size={48} />
              </div>
              <h2>Accessibility Needs</h2>
              <p className="step-description">
                We want to ensure Noor works perfectly for you
              </p>

              <div className="form-group">
                <label className="form-label">Do you have any accessibility needs?</label>
                <div className="radio-group">
                  {[
                    { value: 'none', label: 'No special needs' },
                    { value: 'visual', label: 'Visual impairment' },
                    { value: 'hearing', label: 'Hearing impairment' },
                    { value: 'motor', label: 'Motor impairment' },
                    { value: 'cognitive', label: 'Cognitive support needed' },
                  ].map((option) => (
                    <label key={option.value} className="radio-label">
                      <input
                        type="radio"
                        name="disability"
                        value={option.value}
                        checked={formData.disabilityStatus === option.value}
                        onChange={() => handleDisabilityChange(option.value as DisabilityStatus)}
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {formData.disabilityStatus !== 'none' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="accessibility-info"
                >
                  <p>
                    ✓ We've automatically configured features to support your needs.
                    You can customize these in the next step.
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="form-step"
            >
              <div className="step-icon">
                <Settings size={48} />
              </div>
              <h2>Control Preferences</h2>
              <p className="step-description">
                Choose how you'd like to interact with Noor
              </p>

              <div className="form-group">
                <label className="form-label">Preferred Control Method</label>
                <div className="radio-group">
                  {[
                    { value: 'touch', label: 'Touch/Mouse (Standard)' },
                    { value: 'voice', label: 'Voice Commands' },
                    { value: 'keyboard', label: 'Keyboard Navigation' },
                    { value: 'eye-tracking', label: 'Eye Tracking (Experimental)' },
                  ].map((option) => (
                    <label key={option.value} className="radio-label">
                      <input
                        type="radio"
                        name="control"
                        value={option.value}
                        checked={formData.controlPreference === option.value}
                        onChange={() => updateFormData({ controlPreference: option.value as ControlPreference })}
                      />
                      <span>{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Additional Features</label>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.voiceEnabled}
                      onChange={(e) => updateFormData({ voiceEnabled: e.target.checked })}
                    />
                    <span>Enable voice narration</span>
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.subtitlesEnabled}
                      onChange={(e) => updateFormData({ subtitlesEnabled: e.target.checked })}
                    />
                    <span>Enable subtitles for videos</span>
                  </label>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={formData.highContrast}
                      onChange={(e) => updateFormData({ highContrast: e.target.checked })}
                    />
                    <span>High contrast mode</span>
                  </label>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="form-actions">
          {step > 1 && (
            <button onClick={handleBack} className="btn btn-secondary">
              Back
            </button>
          )}
          
          {step < 3 ? (
            <button
              onClick={handleNext}
              className="btn btn-primary"
              disabled={step === 1 && (!formData.name || !formData.email || !formData.password)}
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="btn btn-primary"
              disabled={!formData.name || !formData.email || !formData.password}
            >
              Complete Registration
            </button>
          )}
        </div>

        <div className="login-link">
          <p>Already have an account?</p>
          <Link href="/login" className="link-primary">
            Sign in here
          </Link>
        </div>
      </div>
    </main>
  );
}
