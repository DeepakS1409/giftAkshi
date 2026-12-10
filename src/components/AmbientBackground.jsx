import React, { useMemo } from 'react';
import './AmbientBackground.css';

export default function AmbientBackground({ isRevealed }) {
  const stars = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 98}%`,
        top: `${(i * 53 + 7) % 96}%`,
        size: (i % 3) + 1.5,
        delay: `${(i % 7) * 0.65}s`,
        duration: `${3.2 + (i % 4) * 1.1}s`,
      })),
    []
  );

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 41 + 19) % 95}%`,
        top: `${30 + ((i * 29) % 65)}%`,
        size: (i % 3) + 2,
        delay: `${(i % 6) * 1.4}s`,
        duration: `${8 + (i % 5) * 2.2}s`,
      })),
    []
  );

  return (
    <div
      className={`ambient-bg ${isRevealed ? 'ambient-bg--revealed' : ''}`}
      aria-hidden="true"
    >
      {/* Deep base gradient */}
      <div className="ambient-gradient-base" />

      {/* Slowly moving emerald, aqua & champagne orbs */}
      <div className="ambient-orb ambient-orb--emerald-1" />
      <div className="ambient-orb ambient-orb--champagne-1" />
      <div className="ambient-orb ambient-orb--teal-2" />
      <div className="ambient-orb ambient-orb--aqua-2" />

      {/* Twinkling stars */}
      <div className="ambient-stars">
        {stars.map((star) => (
          <span
            key={star.id}
            className="ambient-star"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      {/* Subtle floating particles */}
      <div className="ambient-particles">
        {particles.map((p) => (
          <span
            key={p.id}
            className="ambient-particle"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>
    </div>
  );
}
