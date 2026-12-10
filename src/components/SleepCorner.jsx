import React, { useState } from 'react';
import { Moon, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import './SleepCorner.css';

export default function SleepCorner() {
  const [revealed, setRevealed] = useState(false);
  const [sectionRef, isVisible] = useInView();

  return (
    <section
      id="sleep-corner"
      ref={sectionRef}
      className="section-shell sleep-section"
      aria-labelledby="sleep-heading"
    >
      <div className="section-glow sleep-glow" aria-hidden="true" />

      <div className="section-container">
        <div
          className={`glass-panel sleep-stage reveal ${isVisible ? 'is-visible' : ''} ${
            revealed ? 'is-dreaming' : ''
          }`}
        >
          {/* Nighttime Atmosphere */}
          <div className="sleep-sky" aria-hidden="true">
            <span className="sleep-star sleep-star--1" />
            <span className="sleep-star sleep-star--2" />
            <span className="sleep-star sleep-star--3" />
            <span className="sleep-star sleep-star--4" />
            <span className="sleep-star sleep-star--5" />
            <span className="sleep-star sleep-star--6" />

            <div className="sleep-moon-wrap">
              <div className="sleep-moon-halo" />
              <div className="sleep-moon" />
            </div>

            <div className="sleep-cloud sleep-cloud--1" />
            <div className="sleep-cloud sleep-cloud--2" />
          </div>

          <div className="sleep-content">
            <div className="section-eyebrow">
              <Moon size={14} />
              <span>Akshi&apos;s Sleep Corner</span>
            </div>

            <h2 id="sleep-heading" className="section-title">
              Akshi&apos;s Favourite World...
            </h2>

            <p className="sleep-quote">
              &ldquo;Thookam vandhutta world-ah kooda marandhuruva pola! 😂&rdquo;
            </p>

            {/* Cute Sleepy Character SVG */}
            <div className="sleep-character" aria-hidden="true">
              <svg viewBox="0 0 180 150" className="sleep-character-svg">
                <defs>
                  <linearGradient id="pillowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(117,185,167,0.45)" />
                    <stop offset="100%" stopColor="rgba(214,185,140,0.28)" />
                  </linearGradient>
                  <linearGradient id="faceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F3EDE2" />
                    <stop offset="100%" stopColor="#D3E4DF" />
                  </linearGradient>
                </defs>
                {/* Soft Glass Pillow */}
                <rect
                  x="24"
                  y="72"
                  width="132"
                  height="56"
                  rx="24"
                  fill="url(#pillowGrad)"
                  stroke="rgba(165,230,211,0.4)"
                  strokeWidth="1.5"
                />
                {/* Cute Sleepy Head */}
                <circle
                  cx="90"
                  cy="74"
                  r="34"
                  fill="url(#faceGrad)"
                  stroke="rgba(117,185,167,0.55)"
                  strokeWidth="1.5"
                />
                {/* Rosy cheeks */}
                <ellipse cx="72" cy="80" rx="6" ry="3.5" fill="rgba(214, 185, 140, 0.65)" />
                <ellipse cx="108" cy="80" rx="6" ry="3.5" fill="rgba(214, 185, 140, 0.65)" />
                {/* Peaceful closed eyes */}
                <path
                  d="M72 72 Q77 77 82 72"
                  fill="none"
                  stroke="#071C1B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M98 72 Q103 77 108 72"
                  fill="none"
                  stroke="#071C1B"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                {/* Gentle smile */}
                <path
                  d="M84 84 Q90 89 96 84"
                  fill="none"
                  stroke="#071C1B"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                {/* Floating Zzz */}
                <text x="128" y="42" fill="#A5E6D3" fontSize="16" fontWeight="600" className="sleep-z1">
                  z
                </text>
                <text x="142" y="28" fill="#D6B98C" fontSize="20" fontWeight="600" className="sleep-z2">
                  Z
                </text>
              </svg>
            </div>

            <button
              type="button"
              className="glass-btn sleep-btn"
              onClick={() => setRevealed((prev) => !prev)}
              aria-expanded={revealed}
            >
              <span>Good Night Akshi 🌙</span>
              <Sparkles size={16} />
            </button>

            {revealed && (
              <div className="glass-inner-layer sleep-reveal-card" role="status">
                <p className="sleep-reveal-text">
                  Rest well, smile well, and always remember that you are special! ❤️
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
