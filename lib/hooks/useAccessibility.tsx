'use client';

import { useState, useEffect, createContext, useContext, ReactNode } from 'react';

interface AccessibilityPreferences {
  fontSize: number;
  highContrast: boolean;
  reducedMotion: boolean;
  dyslexiaFont: boolean;
  voiceEnabled: boolean;
}

interface AccessibilityContextType {
  preferences: AccessibilityPreferences;
  updatePreference: (key: keyof AccessibilityPreferences, value: number | boolean) => void;
  resetPreferences: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

const defaultPreferences: AccessibilityPreferences = {
  fontSize: 100,
  highContrast: false,
  reducedMotion: false,
  dyslexiaFont: false,
  voiceEnabled: false,
};

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<AccessibilityPreferences>(defaultPreferences);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load preferences from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('accessibilityPreferences');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setPreferences({ ...defaultPreferences, ...parsed });
      } catch (e) {
        console.error('Failed to parse accessibility preferences', e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Apply preferences to document whenever they change
  useEffect(() => {
    if (!isLoaded) return;

    // Font size
    document.documentElement.style.fontSize = `${preferences.fontSize}%`;

    // High contrast
    if (preferences.highContrast) {
      document.documentElement.setAttribute('data-contrast', 'high');
    } else {
      document.documentElement.removeAttribute('data-contrast');
    }

    // Reduced motion
    if (preferences.reducedMotion) {
      document.documentElement.setAttribute('data-motion', 'reduced');
    } else {
      document.documentElement.removeAttribute('data-motion');
    }

    // Dyslexia font
    if (preferences.dyslexiaFont) {
      document.documentElement.setAttribute('data-font', 'dyslexia');
    } else {
      document.documentElement.removeAttribute('data-font');
    }

    // Save to localStorage
    localStorage.setItem('accessibilityPreferences', JSON.stringify(preferences));
  }, [preferences, isLoaded]);

  const updatePreference = (key: keyof AccessibilityPreferences, value: number | boolean) => {
    setPreferences(prev => ({ ...prev, [key]: value }));
  };

  const resetPreferences = () => {
    setPreferences(defaultPreferences);
  };

  return (
    <AccessibilityContext.Provider value={{ preferences, updatePreference, resetPreferences }}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
}
