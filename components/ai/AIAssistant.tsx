'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Mic } from 'lucide-react';
import { useAIAssistant } from './AIAssistantContext';
import { useAccessibility } from '@/lib/hooks/useAccessibility';
import './ai-assistant.css';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export default function AIAssistant() {
  const { isOpen, closeAssistant, toggleAssistant } = useAIAssistant();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [userName, setUserName] = useState('');
  const [mounted, setMounted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const name = localStorage.getItem('userName') || 'Student';
    setUserName(name);

    // Initial greeting when first opened
    if (isOpen && messages.length === 0) {
      setTimeout(() => {
        addAIMessage(`Hello, ${name}! I'm AI Cho'lpon, your compassionate learning companion. How can I help you today? 😊`);
      }, 500);
    }
  }, [isOpen, mounted]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const { preferences } = useAccessibility();

  // Voice Narration Effect
  useEffect(() => {
    if (preferences.voiceEnabled && messages.length > 0) {
      const lastMessage = messages[messages.length - 1];
      if (lastMessage.sender === 'ai') {
        // Cancel any current speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(lastMessage.text);
        // Try to find a good voice
        const voices = window.speechSynthesis.getVoices();
        // Prefer English or Uzbek if available (Uzbek TTS support varies)
        const preferredVoice = voices.find(v => v.lang.includes('en-US')) || voices[0];
        
        if (preferredVoice) utterance.voice = preferredVoice;
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        
        window.speechSynthesis.speak(utterance);
      }
    }
    
    // Cleanup on unmount
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [messages, preferences.voiceEnabled]);

  // Keyboard handler for Escape key to close assistant
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        closeAssistant();
      }
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, closeAssistant]);

  const addAIMessage = (text: string) => {
    setMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        text,
        sender: 'ai',
        timestamp: new Date(),
      },
    ]);
    setIsTyping(false);
  };

  const addUserMessage = (text: string) => {
    setMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        text,
        sender: 'user',
        timestamp: new Date(),
      },
    ]);
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue;
    setInputValue('');
    addUserMessage(userMessage);
    setIsTyping(true);

    // Simulate AI response (replace with actual API call)
    setTimeout(() => {
      const responses = getContextualResponse(userMessage);
      addAIMessage(responses);
    }, 1000 + Math.random() * 1000);
  };

  const getContextualResponse = (message: string): string => {
    const lowerMessage = message.toLowerCase();

    // Empathetic responses based on keywords
    if (lowerMessage.includes('help') || lowerMessage.includes('stuck') || lowerMessage.includes('difficult')) {
      return `I understand this can be challenging, ${userName}. Let's work through this together. Can you tell me which specific part you're finding difficult? I'm here to guide you, not give you the answer directly. 💪`;
    }

    if (lowerMessage.includes('lesson') || lowerMessage.includes('learn')) {
      return `Great question about learning! I can help you understand the concepts better. Would you like me to explain it in a different way, or would you prefer some practice exercises? 📚`;
    }

    if (lowerMessage.includes('assignment') || lowerMessage.includes('homework')) {
      return `I see you're working on an assignment. Remember, the goal is to learn and understand, not just to complete it. What part would you like guidance on? I'll help you think through it! ✨`;
    }

    if (lowerMessage.includes('career') || lowerMessage.includes('job')) {
      return `Career planning is exciting! Based on your interests and abilities, I can suggest some paths that might suit you. What subjects do you enjoy most? 🚀`;
    }

    if (lowerMessage.includes('thank')) {
      return `You're very welcome, ${userName}! I'm always here to support your learning journey. Keep up the great work! 🌟`;
    }

    // Default empathetic response
    return `That's a thoughtful question, ${userName}! I want to make sure I give you the best guidance. Could you tell me a bit more about what you're trying to understand or achieve? I'm here to help you learn and grow! 💡`;
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Don't render until mounted to prevent hydration mismatch
  if (!mounted) {
    return null;
  }

  return (
    <>
      {/* Floating Button with Cho'lpon Character */}
      <div className="ai-fab-container">
        <motion.div
          className="cholpon-character"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <img 
            src="/cholpon_character.png" 
            alt="Cho'lpon - Your AI Learning Companion"
          />
        </motion.div>
        
        <motion.button
          className="ai-fab"
          onClick={toggleAssistant}
          aria-label="AI Cho'lpon assistant"
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
          animate={{
            boxShadow: [
              '0 4px 20px rgba(240, 147, 251, 0.4)',
              '0 4px 30px rgba(245, 87, 108, 0.6)',
              '0 4px 20px rgba(240, 147, 251, 0.4)',
            ],
          }}
          transition={{
            boxShadow: {
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        >
          <Sparkles size={24} aria-hidden="true" />
        </motion.button>
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="ai-chat-window"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ai-chat-title"
            aria-describedby="ai-chat-description"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
          >
            {/* Header */}
            <div className="chat-header">
              <div className="header-info">
                <div className="ai-avatar">
                  <Sparkles size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 id="ai-chat-title">AI Cho'lpon</h3>
                  <p id="ai-chat-description">Your Learning Companion</p>
                </div>
              </div>
              <button 
                onClick={closeAssistant} 
                className="close-btn"
                aria-label="Close AI assistant"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <div 
              className="chat-messages"
              role="log"
              aria-live="polite"
              aria-atomic="false"
            >
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  className={`message ${message.sender}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="message-content">{message.text}</div>
                  <div className="message-time">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  className="message ai"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="chat-input-container">
              <button className="voice-btn" title="Voice input (coming soon)">
                <Mic size={20} />
              </button>
              <input
                type="text"
                className="chat-input"
                placeholder="Ask me anything..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button
                className="send-btn"
                onClick={handleSend}
                disabled={!inputValue.trim()}
              >
                <Send size={20} />
              </button>
            </div>

            {/* Quick Actions */}
            <div className="quick-actions">
              <button
                className="quick-action"
                onClick={() => {
                  setInputValue('Help me understand this lesson');
                }}
              >
                📚 Explain lesson
              </button>
              <button
                className="quick-action"
                onClick={() => {
                  setInputValue('I need help with my assignment');
                }}
              >
                ✏️ Assignment help
              </button>
              <button
                className="quick-action"
                onClick={() => {
                  setInputValue('What career should I explore?');
                }}
              >
                🚀 Career advice
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
