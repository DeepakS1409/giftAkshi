import React from 'react';
import { HeartHandshake, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import './PromisesSection.css';

const PROMISES = [
  "You don't have to face everything alone.",
  'Whenever you need support, you can talk to me.',
  "I'll always wish the best for you.",
  "Don't keep your problems inside.",
  'Thank you for being part of my life.',
  'No matter what happens, I genuinely value this friendship.',
];

export default function PromisesSection() {
  const [sectionRef, isVisible] = useInView();

  return (
    <section
      id="promises"
      ref={sectionRef}
      className="section-shell promises-section"
      aria-labelledby="promises-heading"
    >
      <div className="section-glow promises-glow" aria-hidden="true" />

      <div className="section-container">
        <div className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-eyebrow">
            <HeartHandshake size={14} />
            <span>Friendship Promises</span>
          </div>
          <h2 id="promises-heading" className="section-title">
            Always Here For You 🫂
          </h2>
          <p className="section-subtitle">
            A few quiet promises from a friend who genuinely cares.
          </p>
        </div>

        <div className="promises-grid">
          {PROMISES.map((promise, idx) => (
            <div
              key={idx}
              className={`glass-panel glass-card-interactive promise-card reveal ${
                isVisible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 0.09}s` }}
            >
              <div className="promise-num">
                <Sparkles size={14} />
                <span>0{idx + 1}</span>
              </div>
              <p className="promise-text">{promise}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
