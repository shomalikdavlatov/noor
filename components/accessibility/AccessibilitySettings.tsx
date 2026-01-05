'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, X, Type, Eye, Zap, Check, Mic } from 'lucide-react';
import { useAccessibility } from '@/lib/hooks/useAccessibility';
import './accessibility-settings.css';

export default function AccessibilitySettings() {
  const [isOpen, setIsOpen] = useState(false);
  const { preferences, updatePreference, resetPreferences } = useAccessibility();

  const fontSizeOptions = [
    { value: 100, label: '100% (Default)' },
    { value: 125, label: '125% (Large)' },
    { value: 150, label: '150% (Larger)' },
    { value: 200, label: '200% (Largest)' },
  ];

  return (
    <>
      {/* Floating Settings Button */}
      <button
        className="accessibility-fab"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open accessibility settings"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
      >
        <Settings size={24} aria-hidden="true" />
      </button>

      {/* Settings Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="accessibility-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="accessibility-title"
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
          >
            {/* Header */}
            <div className="panel-header">
              <h2 id="accessibility-title">Accessibility Settings</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="panel-close-btn"
                aria-label="Close accessibility settings"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Settings */}
            <div className="panel-content">
              {/* Font Size */}
              <div className="setting-group">
                <div className="setting-header">
                  <Type size={20} aria-hidden="true" />
                  <h3>Font Size</h3>
                </div>
                <p className="setting-description">
                  Adjust text size for better readability
                </p>
                <div className="font-size-options" role="radiogroup" aria-label="Font size options">
                  {fontSizeOptions.map((option) => (
                    <button
                      key={option.value}
                      className={`font-size-option ${preferences.fontSize === option.value ? 'active' : ''}`}
                      onClick={() => updatePreference('fontSize', option.value)}
                      role="radio"
                      aria-checked={preferences.fontSize === option.value}
                      aria-label={option.label}
                    >
                      {option.label}
                      {preferences.fontSize === option.value && (
                        <Check size={16} aria-hidden="true" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* High Contrast */}
              <div className="setting-group">
                <div className="setting-header">
                  <Eye size={20} aria-hidden="true" />
                  <h3>High Contrast Mode</h3>
                </div>
                <p className="setting-description">
                  Increase contrast for better visibility
                </p>
                <button
                  className={`toggle-btn ${preferences.highContrast ? 'active' : ''}`}
                  onClick={() => updatePreference('highContrast', !preferences.highContrast)}
                  role="switch"
                  aria-checked={preferences.highContrast}
                  aria-label="Toggle high contrast mode"
                >
                  <span className="toggle-slider"></span>
                  <span className="toggle-label">
                    {preferences.highContrast ? 'On' : 'Off'}
                  </span>
                </button>
              </div>

              {/* Reduced Motion */}
              <div className="setting-group">
                <div className="setting-header">
                  <Zap size={20} aria-hidden="true" />
                  <h3>Reduced Motion</h3>
                </div>
                <p className="setting-description">
                  Minimize animations and transitions
                </p>
                <button
                  className={`toggle-btn ${preferences.reducedMotion ? 'active' : ''}`}
                  onClick={() => updatePreference('reducedMotion', !preferences.reducedMotion)}
                  role="switch"
                  aria-checked={preferences.reducedMotion}
                  aria-label="Toggle reduced motion"
                >
                  <span className="toggle-slider"></span>
                  <span className="toggle-label">
                    {preferences.reducedMotion ? 'On' : 'Off'}
                  </span>
                </button>
              </div>

              {/* Voice Narration */}
              <div className="setting-group">
                <div className="setting-header">
                  <Mic size={20} aria-hidden="true" />
                  <h3>Voice Narration</h3>
                </div>
                <p className="setting-description">
                  Read AI responses aloud
                </p>
                <button
                  className={`toggle-btn ${preferences.voiceEnabled ? 'active' : ''}`}
                  onClick={() => updatePreference('voiceEnabled', !preferences.voiceEnabled)}
                  role="switch"
                  aria-checked={preferences.voiceEnabled}
                  aria-label="Toggle voice narration"
                >
                  <span className="toggle-slider"></span>
                  <span className="toggle-label">
                    {preferences.voiceEnabled ? 'On' : 'Off'}
                  </span>
                </button>
              </div>

              {/* Dyslexia Font */}
              <div className="setting-group">
                <div className="setting-header">
                  <Type size={20} aria-hidden="true" />
                  <h3>Dyslexia-Friendly Font</h3>
                </div>
                <p className="setting-description">
                  Use OpenDyslexic font for easier reading
                </p>
                <button
                  className={`toggle-btn ${preferences.dyslexiaFont ? 'active' : ''}`}
                  onClick={() => updatePreference('dyslexiaFont', !preferences.dyslexiaFont)}
                  role="switch"
                  aria-checked={preferences.dyslexiaFont}
                  aria-label="Toggle dyslexia-friendly font"
                >
                  <span className="toggle-slider"></span>
                  <span className="toggle-label">
                    {preferences.dyslexiaFont ? 'On' : 'Off'}
                  </span>
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="panel-footer">
              <a href="/accessibility" className="accessibility-link">
                View Accessibility Statement
              </a>
              <button
                className="btn btn-secondary"
                onClick={resetPreferences}
                aria-label="Reset all accessibility settings to defaults"
              >
                Reset to Defaults
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
