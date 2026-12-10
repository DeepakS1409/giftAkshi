import React, { useState } from 'react';
import { Heart, Users, ShieldCheck, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import './SpecialSection.css';

const SPECIAL_CARDS = [
  {
    id: 'mother',
    title: 'My Second Mother 🥹',
    description:
      'En difficult times-la enna understand panni, support panni, enakku strength-ah irundhavale.',
    icon: Heart,
    accent: 'emerald',
  },
  {
    id: 'sister',
    title: 'My Good Sister ❤️',
    description:
      'Oru sister maadhiri care pannura, understand pannura and always special-ah irukkura person.',
    icon: Users,
    accent: 'champagne',
  },
  {
    id: 'little-child',
    title: 'Our Little Child 😂❤️',
    description:
      'Engalukku nee oru kolandhai maadhiri! Un mela irukkura affection-um care-um words-la explain panna mudiyadhu. Eppavume engaloda chinna pulla dhaan nee!',
    icon: Sparkles,
    accent: 'child',
  },
  {
    id: 'support',
    title: 'My Biggest Support 🫂',
    description:
      'En life-la hard times vandhappo en side-la ninnu support pannina precious person.',
    icon: ShieldCheck,
    accent: 'emerald',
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
