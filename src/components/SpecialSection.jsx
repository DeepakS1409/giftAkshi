import React, { useState } from 'react';
import { Heart, Users, ShieldCheck, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import './SpecialSection.css';

const SPECIAL_CARDS = [
  {
    id: 'mother',
    title: 'My Second Mother ❤️',
    description: 'Someone who cares and understands like family.',
    icon: Heart,
    accent: 'emerald',
  },
  {
    id: 'sister',
    title: 'My Good Sister 🫂',
    description: 'A bond that feels more precious than ordinary friendship.',
    icon: Users,
    accent: 'champagne',
  },
  {
    id: 'support',
    title: 'My Biggest Support 🤗',
    description: 'Someone who stayed beside me through my ups and downs.',
    icon: ShieldCheck,
    accent: 'emerald',
  },
  {
    id: 'little-one',
    title: 'My Precious Little One 🥹',
    description: 'A person whose presence makes difficult days easier.',
    icon: Sparkles,
    accent: 'champagne',
  },
];

export default function SpecialSection() {
  const [activeId, setActiveId] = useState(null);
  const [sectionRef, isVisible] = useInView();

  const toggleCard = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="why-special"
      ref={sectionRef}
      className="section-shell special-section"
      aria-labelledby="special-heading"
    >
      <div className="section-glow special-glow" aria-hidden="true" />

      <div className="section-container">
        <div className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-eyebrow">
            <Heart size={14} />
            <span>Why You Are Special</span>
          </div>
          <h2 id="special-heading" className="section-title">
            More Than Just A Friend
          </h2>
          <p className="section-subtitle">
            Tap or hover over each glass card to see what your presence means.
          </p>
        </div>

        <div className="special-grid">
          {SPECIAL_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isActive = activeId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                className={`glass-panel special-card special-card--${card.accent} reveal reveal-delay-${
                  (idx % 4) + 1
                } ${isVisible ? 'is-visible' : ''} ${isActive ? 'is-active' : ''}`}
                onClick={() => toggleCard(card.id)}
                aria-expanded={isActive}
              >
                <div className="special-card-reflection" aria-hidden="true" />

                <div className="special-card-top">
                  <span className="special-card-icon">
                    <Icon size={22} />
                  </span>
                  <span className="special-card-hint">
                    {isActive ? 'Close' : 'Reveal'}
                  </span>
                </div>

                <h3 className="special-card-title">{card.title}</h3>

                <div className="special-card-desc-wrap">
                  <p className="special-card-desc">{card.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
