import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import './WelcomeScreen.css';

export default function WelcomeScreen({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    setTimeout(() => {
      onOpen();
    }, 680);
  };

  return (
    <section
      className={`welcome-screen ${isOpening ? 'welcome-screen--exiting' : ''}`}
      aria-label="Welcome"
    >
      <div className="welcome-glow welcome-glow--top" aria-hidden="true" />
      <div className="welcome-glow welcome-glow--bottom" aria-hidden="true" />

      <div className="glass-panel welcome-card">
        <div className="welcome-badge">
          <Heart size={14} className="welcome-badge-icon" />
          <span>A Digital Friendship Gift</span>
        </div>

        <h1 className="welcome-heading">Hey Akshi! ❤️</h1>

        <p className="welcome-lead">
          Someone has created a little world just for you...
        </p>

        <p className="welcome-quote">
          Some people enter our lives unexpectedly, but become a beautiful part of our story.
        </p>

        <div className="welcome-action">
          <button
            type="button"
            className={`glass-btn welcome-btn ${isOpening ? 'welcome-btn--glow' : ''}`}
            onClick={handleOpen}
          >
            <span>Open Your Surprise ✨</span>
            <Sparkles size={18} />
          </button>
        </div>

        <p className="welcome-caption">
          Made with care, gratitude and endless friendship.
        </p>
      </div>
    </section>
  );
}
