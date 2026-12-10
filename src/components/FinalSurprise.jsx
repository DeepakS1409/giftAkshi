import React from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import './FinalSurprise.css';

const FINALE_LINES = [
  'Some people enter our lives unexpectedly...',
  'Some become our strongest support.',
  'Some become family without sharing our blood.',
  'And some make us believe in the real value of friendship.',
];

export default function FinalSurprise({ onRestart }) {
  const [sectionRef, isVisible] = useInView({ threshold: 0.12 });

  return (
    <section
      id="final-surprise"
      ref={sectionRef}
      className="section-shell finale-section"
      aria-labelledby="finale-heading"
    >
      <div className="finale-glow finale-glow--center" aria-hidden="true" />

      <div className="section-container">
        <div className={`glass-panel finale-card reveal ${isVisible ? 'is-visible' : ''}`}>
          {/* Glowing Glass Heart */}
          <div className="finale-heart-wrap" aria-hidden="true">
            <div className="finale-heart-ring" />
            <div className="finale-heart-core">
              <Heart size={34} fill="currentColor" />
            </div>
          </div>

          {/* Sequential Story Sentences */}
          <div className="finale-lines">
            {FINALE_LINES.map((line, idx) => (
              <p
                key={idx}
                className={`finale-line ${isVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${0.15 + idx * 0.22}s` }}
              >
                {line}
              </p>
            ))}
          </div>

          <div className="finale-divider" aria-hidden="true" />

          <h2 id="finale-heading" className="finale-thankyou">
            THANK YOU, AKSHI ❤️
          </h2>

          <p className="finale-subtitle">
            For being my second mother, my good sister and my precious little one.
          </p>

          <div className="finale-signature-block">
            <p className="finale-signature signature-hand">YOUR FOREVER FRIEND 🫂</p>
            <p className="finale-always">Always grateful. Always wishing you happiness.</p>
          </div>

          <button
            type="button"
            className="glass-btn finale-restart-btn"
            onClick={onRestart}
          >
            <RotateCcw size={16} />
            <span>Experience Our Story Again ✨</span>
          </button>
        </div>
      </div>
    </section>
  );
}
