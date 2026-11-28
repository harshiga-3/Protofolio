import Reveal from './Reveal.jsx';
import { aboutChips, socials, projects, profile } from '../data.js';

export default function About() {
  return (
    <section id="about">
      <Reveal className="section-header">
        <div className="section-label">Who I Am</div>
        <h2 className="section-title">About Me</h2>
        <div className="divider" />
      </Reveal>

      <div className="about-grid">
        <Reveal variant="reveal-left">
          <p className="about-bio">
            I'm <strong>{profile.name}</strong>, a <strong>Full Stack Developer</strong> who loves building clean,
            responsive and scalable web applications — from pixel-perfect interfaces to the backend systems behind them.
          </p>
          <p className="about-bio">
            I enjoy turning ideas into working products and I'm always learning new tools. I believe great software is
            as much about <strong>empathy</strong> as it is about engineering.
          </p>
          <div className="tech-chips">
            {aboutChips.map((c) => (
              <span key={c} className="chip">{c}</span>
            ))}
          </div>
        </Reveal>

        <Reveal variant="reveal-right" className="about-right">
          <div className="info-card">
            <div className="info-icon" style={{ background: 'rgba(167,139,250,.1)' }}>💻</div>
            <div>
              <div className="info-title">Role</div>
              <div className="info-val">{profile.role}</div>
            </div>
          </div>

          <div className="info-card about-links">
            {socials.map((s) => (
              <a key={s.label} className="soc" href={s.href} target="_blank" rel="noreferrer">
                <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: s.icon }} />
                {s.label}
              </a>
            ))}
          </div>

          <div className="info-card">
            <div className="info-icon" style={{ background: 'rgba(251,113,133,.1)' }}>🚀</div>
            <div>
              <div className="info-title">Projects Built</div>
              <div className="info-val">{projects.length} projects</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
