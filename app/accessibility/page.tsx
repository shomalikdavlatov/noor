'use client';

import { motion } from 'framer-motion';
import { Shield, Sparkles, Accessibility as AccessibilityIcon, Mail, CheckCircle2 } from 'lucide-react';
import './accessibility-statement.css';

export default function AccessibilityStatementPage() {
  return (
    <main className="accessibility-page">
      <div className="container">
        <motion.header 
          className="page-header"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1>Accessibility Statement</h1>
          <p className="subtitle">Committed to digital inclusion for all learners</p>
        </motion.header>

        <div className="content-grid">
          <motion.section 
            className="card commitment-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="card-icon">
              <Shield size={32} />
            </div>
            <h2>Our Commitment</h2>
            <p>
              Noor is committed to ensuring digital accessibility for people with disabilities. 
              We are continually improving the user experience for everyone and applying the 
              relevant accessibility standards.
            </p>
            <p>
              We firmly believe that education should be accessible to all, regardless of ability 
              or disability. Our AI-powered companion, Cho'lpon, is designed to adapt to diverse 
              learning needs and styles.
            </p>
          </motion.section>

          <motion.section 
            className="card standards-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="card-icon">
              <CheckCircle2 size={32} />
            </div>
            <h2>Conformance Status</h2>
            <p>
              The Web Content Accessibility Guidelines (WCAG) defines requirements for designers 
              and developers to improve accessibility for people with disabilities. It defines 
              three levels of conformance: Level A, Level AA, and Level AAA.
            </p>
            <p>
              Noor is <strong>partially conformant</strong> with WCAG 2.1 level AA. Partially 
              conformant means that some parts of the content do not fully conform to the 
              accessibility standard, though we are actively working to address these gaps.
            </p>
          </motion.section>

          <motion.section 
            className="card features-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="card-icon">
              <AccessibilityIcon size={32} />
            </div>
            <h2>Accessibility Features</h2>
            <ul className="feature-list">
              <li>
                <strong>Visual Customization:</strong> Adjust text size up to 200%, toggle high contrast mode, and use dyslexia-friendly fonts.
              </li>
              <li>
                <strong>Keyboard Navigation:</strong> Full keyboard support with visible focus indicators and skip navigation links.
              </li>
              <li>
                <strong>Screen Reader Support:</strong> proper ARIA labels, landmarks, and meaningful document structure.
              </li>
              <li>
                <strong>Reduced Motion:</strong> Respects system preferences for reduced motion and provides a manual toggle.
              </li>
              <li>
                <strong>Adaptive AI:</strong> Cho'lpon adjusts communication style based on user needs.
              </li>
            </ul>
          </motion.section>

          <motion.section 
            className="card feedback-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="card-icon">
              <Mail size={32} />
            </div>
            <h2>Feedback & Contact</h2>
            <p>
              We welcome your feedback on the accessibility of Noor. Please let us know if you 
              encounter accessibility barriers on our platform:
            </p>
            <div className="contact-info">
              <p><strong>Email:</strong> accessibility@noor-edu.uz</p>
              <p><strong>Response Time:</strong> We try to respond to feedback within 2 business days.</p>
            </div>
          </motion.section>
        </div>

        <motion.footer 
          className="page-footer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p>
            This statement was created on January 6, 2026 using the W3C Accessibility Statement Generator Tool.
          </p>
        </motion.footer>
      </div>
    </main>
  );
}
