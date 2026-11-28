import { useState } from 'react';
import Reveal from './Reveal.jsx';
import { certificates } from '../data.js';

export default function Certificates() {
  // order[0] is the card on top of the deck
  const [order, setOrder] = useState(certificates.map((c) => c.key));
  const [selected, setSelected] = useState(null); // nothing shown until a card is clicked
  const [zoomed, setZoomed] = useState(null);

  const pick = (key) => {
    const depth = order.indexOf(key);
    if (depth > 0) setOrder([...order.slice(depth), ...order.slice(0, depth)]);
    setSelected(key);
  };

  return (
    <section id="certifications">
      <Reveal className="section-header">
        <div className="section-label">Verified Badges</div>
        <h2 className="section-title">Certificates</h2>
        <div className="divider" />
        <p className="section-sub">Click a card to reveal the certificate and its details.</p>
      </Reveal>

      <div className="deck-layout-grid">
        <Reveal variant="reveal-left" className="deck-stack-canvas">
          {certificates.map((c) => (
            <div
              key={c.key}
              className="stack-card"
              data-depth={order.indexOf(c.key)}
              data-tech={c.key}
              onClick={() => pick(c.key)}
            >
              <span className="card-num">{c.num}</span>
              <div>
                <h3 className="card-name">{c.card}</h3>
                <div className="card-indicator-line" />
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal variant="reveal-right" className="deck-data-inspector">
          <div className={`inspect-pane ${selected === null ? 'active' : ''}`}>
            <div className="inspect-empty">
              <div style={{ fontSize: '2.4rem', marginBottom: '1rem' }}>🎓</div>
              <h3 className="inspect-title" style={{ fontSize: '1.5rem' }}>Select a certificate</h3>
              <p className="section-sub">Click a card on the left to view the certificate and its details.</p>
            </div>
          </div>

          {certificates.map((c) => (
            <div key={c.key} className={`inspect-pane ${selected === c.key ? 'active' : ''}`}>
              <h3 className="inspect-title" style={{ color: `var(--${c.color})` }}>{c.title}</h3>
              <div className="inspect-subtitle">{c.subtitle}</div>
              <div className="tech-pill-grid">
                {c.details.map(([head, value]) => (
                  <div className="tech-pill" key={head}>
                    <span className="pill-head">{head}</span>
                    <span className="pill-tag">{value}</span>
                  </div>
                ))}
              </div>
              <img className="cert-img" src={c.image} alt={`${c.title} certificate`} onClick={() => setZoomed(c.image)} />
              {c.link && (
                <a className="cert-link" href={c.link} target="_blank" rel="noreferrer">🔗 Verify on Credly</a>
              )}
            </div>
          ))}
        </Reveal>
      </div>

      <div
        className={`hud-overlay ${zoomed ? 'active' : ''}`}
        style={{ cursor: 'zoom-out' }}
        onClick={() => setZoomed(null)}
      >
        {zoomed && (
          <img
            src={zoomed}
            alt="Certificate"
            style={{ maxWidth: '92vw', maxHeight: '88vh', borderRadius: 10, boxShadow: '0 0 60px rgba(167,139,250,.35)', background: '#fff' }}
          />
        )}
      </div>
    </section>
  );
}
