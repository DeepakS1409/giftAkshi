import React, { useState } from 'react';
import { Smartphone, Bell, Heart, Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import './PhoneCorner.css';

export default function PhoneCorner() {
  const [tapped, setTapped] = useState(false);
  const [sectionRef, isVisible] = useInView();

  return (
    <section
      id="phone-corner"
      ref={sectionRef}
      className="section-shell phone-section"
      aria-labelledby="phone-heading"
    >
      <div className="section-glow phone-glow" aria-hidden="true" />

      <div className="section-container">
        <div className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="section-eyebrow">
            <Smartphone size={14} />
            <span>Phone Corner</span>
          </div>
          <h2 id="phone-heading" className="section-title">
            Akshi + Phone = Unbreakable Bond 😂
          </h2>
          <p className="section-subtitle">
            Konjam phone-ah keela vechitu rest eduthuko ma! 😂❤️
          </p>
        </div>

        <div className={`phone-stage reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
          {/* Floating notification pills */}
          <div className="glass-inner-layer phone-notif phone-notif--left" aria-hidden="true">
            <Bell size={14} />
            <span>Screen time reminder</span>
          </div>
          <div className="glass-inner-layer phone-notif phone-notif--right" aria-hidden="true">
            <Heart size={14} />
            <span>Take a little break</span>
          </div>

          {/* Interactive Glass Smartphone */}
          <button
            type="button"
            className={`phone-device ${tapped ? 'is-tapped' : ''}`}
            onClick={() => setTapped((prev) => !prev)}
            aria-expanded={tapped}
            aria-label="Tap Akshi's phone"
          >
            <div className="phone-notch" aria-hidden="true" />
            <div className="phone-screen">
              <div className="phone-screen-glow" aria-hidden="true" />
              <div className="phone-screen-time">11:11</div>
              <div className="phone-screen-date">Forever Friend</div>

              <div className="phone-screen-card">
                <Sparkles size={18} className="phone-screen-icon" />
                <p className="phone-screen-msg">
                  {tapped
                    ? 'Phone-ku konjam break kudu... un health-um mukkiyam! 🫂'
                    : 'Tap the screen for a little reminder ✨'}
                </p>
              </div>
            </div>
            <div className="phone-home-bar" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="glass-btn glass-btn-secondary phone-action-btn"
            onClick={() => setTapped((prev) => !prev)}
          >
            <span>{tapped ? 'Got It, Taking A Break 🫂' : 'Tap Phone 📱'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
