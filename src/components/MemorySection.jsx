import React, { useState } from 'react';
import { Camera, Heart, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import './MemorySection.css';

export default function MemorySection() {
  const [imgSrc, setImgSrc] = useState('/memory/akshi-friendship.jpeg');
  const [imgError, setImgError] = useState(false);
  const [sectionRef, isVisible] = useInView();

  const handleImgError = () => {
    if (imgSrc === '/memory/akshi-friendship.jpeg') {
      setImgSrc('/memory/akshi-friendship.jpg');
    } else {
      setImgError(true);
    }
  };

  return (
    <section
      id="memory"
      ref={sectionRef}
      className="section-shell memory-section"
      aria-labelledby="memory-heading"
    >
      <div className="section-glow memory-glow" aria-hidden="true" />

      <div className="section-container">
        <div className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-eyebrow">
            <Camera size={14} />
            <span>Our Little Memory</span>
          </div>
          <h2 id="memory-heading" className="section-title">
            One Picture. Countless Feelings.
          </h2>
          <p className="section-subtitle">
            Sometimes, one memory is enough to remind us how beautiful a friendship can be.
          </p>
        </div>

        <div
          className={`glass-panel memory-frame reveal reveal-delay-1 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          <div className="memory-media-box glass-inner-layer">
            {!imgError ? (
              <img
                src={imgSrc}
                alt="A cherished friendship memory"
                className="memory-photo"
                loading="lazy"
                onError={handleImgError}
              />
            ) : (
              <div className="memory-placeholder" role="img" aria-label="Friendship memory glass frame">
                <div className="memory-placeholder-orb" aria-hidden="true" />
                <div className="memory-placeholder-icon">
                  <Camera size={34} />
                </div>
                <p className="memory-placeholder-title">A Cherished Friendship Frame</p>
                <p className="memory-placeholder-sub">
                  Place your favourite photograph at <code>public/memory/akshi-friendship.jpg</code>
                </p>
              </div>
            )}
          </div>

          <div className="memory-caption-bar">
            <div className="memory-caption-badge">
              <Heart size={14} />
              <span>Held close in gratitude</span>
            </div>
            <p className="memory-caption-text">
              One Picture. Countless Feelings. — A quiet reminder of a bond that means the world.
            </p>
            <Sparkles size={16} className="memory-caption-sparkle" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
