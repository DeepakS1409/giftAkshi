import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import './TimelineSection.css';

const MILESTONES = [
  {
    num: '01',
    title: 'The First Bench',
    text: 'Maybe andha first bench-la naan ukkaraama irundhirundha, namma friends-ah aagirukka chance kooda illa!',
  },
  {
    num: '02',
    title: 'A Beautiful Beginning',
    text: 'Oru simple friendship-ah start aana namma bond, konjam konjama special-ah maaruchu.',
  },
  {
    num: '03',
    title: 'Growing Closer',
    text: 'Poga poga oruthara oruthar nalla understand pannika aarambichom. Namma friendship-um stronger aagite pochu.',
  },
  {
    num: '04',
    title: 'Always By My Side',
    text: 'En life-la hard times vandhappo, nee en side-la ninnu support pannirukka. Adhu enakku romba precious.',
  },
  {
    num: '05',
    title: 'My Safe Space',
    text: 'En happiness, sadness, endless complaints ellathayum unkitta share panna mudiyura alavukku comfortable-ah feel panren.',
  },
  {
    num: '06',
    title: 'A Bond Like Family',
    text: 'Friend-ah start aana nee, ippo enakku second mother, good sister and oru pulla maadhiri aayitta.',
  },
  {
    num: '07',
    title: 'Stronger Every Day',
    text: 'Namma friendship-ku special reason enna-na, time pogapoga indha bond innum strong aagite irukku. And I hope it stays this way forever.',
  },
];

function TimelineItem({ item, index, isActive, onSelect }) {
  const [itemRef, isVisible] = useInView({ threshold: 0.18 });

  return (
    <div
      ref={itemRef}
      className={`timeline-item ${
        index % 2 === 0 ? 'timeline-item--left' : 'timeline-item--right'
      } reveal ${isVisible ? 'is-visible' : ''} ${isActive ? 'is-active' : ''}`}
    >
      <div className="timeline-node" aria-hidden="true">
        <span className="timeline-node-pulse" />
        <span className="timeline-node-core" />
      </div>

      <button
        type="button"
        className="glass-panel glass-card-interactive timeline-card"
        onClick={() => onSelect(item.num)}
        aria-pressed={isActive}
      >
        <span className="timeline-num">{item.num}</span>
        <h3 className="timeline-title">{item.title}</h3>
        <p className="timeline-text">{item.text}</p>
      </button>
    </div>
  );
}

export default function TimelineSection() {
  const [headerRef, headerVisible] = useInView();
  const [activeNum, setActiveNum] = useState(null);

  const handleSelect = (num) => {
    setActiveNum((prev) => (prev === num ? null : num));
  };

  return (
    <section
      id="journey"
      className="section-shell timeline-section"
      aria-labelledby="timeline-heading"
    >
      <div className="section-glow timeline-glow" aria-hidden="true" />

      <div className="section-container">
        <div
          ref={headerRef}
          className={`section-header reveal ${headerVisible ? 'is-visible' : ''}`}
        >
          <div className="section-eyebrow">
            <Sparkles size={14} />
            <span>Friendship Timeline</span>
          </div>
          <h2 id="timeline-heading" className="section-title">
            Our Bond Became Stronger ❤️
          </h2>
          <p className="section-subtitle">
            Every step along the way brought this friendship closer to family.
          </p>
        </div>

        <div className="timeline-track">
          <div className="timeline-line" aria-hidden="true" />
          {MILESTONES.map((item, idx) => (
            <TimelineItem
              key={item.num}
              item={item}
              index={idx}
              isActive={activeNum === item.num}
              onSelect={handleSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
