import React, { useState } from 'react';
import { Film, Play, Popcorn, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import './SeriesWorld.css';

const EPISODE_CARDS = [
  {
    id: 'ep1',
    tag: 'Season 1 • Episode 01',
    title: 'Just One More Episode',
    subtitle: 'Midnight marathon mode',
  },
  {
    id: 'ep2',
    tag: 'Autoplay Next',
    title: 'The Cliffhanger Trap',
    subtitle: '5 seconds until next episode...',
  },
  {
    id: 'ep3',
    tag: 'Binge Watch',
    title: 'Popcorn & Cozy Blanket',
    subtitle: 'Night full-ah non-stop vibes',
  },
  {
    id: 'ep4',
    tag: 'Endless Season',
    title: 'No Final Episode',
    subtitle: 'Tap to see a special note ❤️',
  },
];

export default function SeriesWorld() {
  const [selectedId, setSelectedId] = useState(null);
  const [sectionRef, isVisible] = useInView();

  return (
    <section
      id="series-world"
      ref={sectionRef}
      className="section-shell series-section"
      aria-labelledby="series-heading"
    >
      <div className="section-glow series-glow" aria-hidden="true" />

      <div className="section-container">
        <div className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-eyebrow">
            <Film size={14} />
            <span>Akshi&apos;s Series World</span>
          </div>
          <h2 id="series-heading" className="section-title">
            One More Episode? 🍿
          </h2>
          <p className="section-subtitle">
            One episode nu start panni... next next nu night full-ah poidum! 😂
          </p>
        </div>

        {/* Cinema Glass Banner */}
        <div
          className={`glass-panel series-cinema-bar reveal reveal-delay-1 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="series-cinema-left">
            <div className="series-play-badge" aria-hidden="true">
              <Play size={20} fill="currentColor" />
            </div>
            <div>
              <p className="series-cinema-label">Now Streaming • Akshi&apos;s Late-Night Queue</p>
              <p className="series-cinema-sub">
                Tap any episode card below for a special message
              </p>
            </div>
          </div>

          <div className="series-popcorn-badge" aria-hidden="true">
            <Popcorn size={24} />
          </div>
        </div>

        {/* Horizontal / Responsive Translucent Series Cards */}
        <div
          className={`series-rail reveal reveal-delay-2 ${isVisible ? 'is-visible' : ''}`}
        >
          {EPISODE_CARDS.map((card) => {
            const isSelected = selectedId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                className={`glass-panel glass-card-interactive series-card ${
                  isSelected ? 'is-selected' : ''
                }`}
                onClick={() => setSelectedId(card.id)}
                aria-pressed={isSelected}
              >
                <div className="series-card-poster glass-inner-layer">
                  <div className="series-card-play">
                    <Play size={22} fill="currentColor" />
                  </div>
                  <span className="series-card-tag">{card.tag}</span>
                </div>

                <div className="series-card-body">
                  <h3 className="series-card-title">{card.title}</h3>
                  <p className="series-card-sub">{card.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {selectedId && (
          <div className="glass-panel series-reveal-banner" role="status">
            <Sparkles size={18} className="series-reveal-icon" />
            <p className="series-reveal-text">
              Un favourite series-ku episodes irukkalam, but namma friendship-ku end card-e kedaiyadhu! ❤️
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
